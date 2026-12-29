/**
 * scripts/publish-pending-courses.ts — publish complete courses whose
 * idempotent database seeds are prepared but not yet applied to the
 * website's production database.
 *
 * Pending courses (docs/course_catalog.json rows marked "Ready for
 * publication", plus the Machine Learning publication adapter):
 *   - data-structures                 14 chapters / 59 lessons
 *   - sql                             12 chapters / 47 lessons
 *   - git-github-and-developer-tools  10 chapters / 39 lessons
 *   - machine-learning                12 chapters / 48 lessons
 *
 * What it does, per course:
 *   1. Statically parses the course seed (no DB connection) to confirm it
 *      declares status COMPLETE and to read its declared lesson slugs —
 *      the same balanced scanner used by scripts/build-content-manifest.ts.
 *   2. Removes superseded outline-preview placeholders from the database:
 *      tutorial rows that still carry the "Coming soon" preview marker
 *      written by scripts/seed-course-outlines.ts and whose slug is NOT
 *      part of the incoming seed. Preview rows whose slug matches a seed
 *      lesson are left in place — the seed upsert overwrites them with the
 *      real manuscript. Preserved legacy introductions never contain the
 *      marker and are never touched here.
 *   3. Runs the course seed with Bun. Each seed is an idempotent upsert
 *      that preserves the subject's original live introduction records and
 *      verifies its own final module/lesson counts.
 *   4. Verifies that no preview rows remain under the subject and reports
 *      the published lesson count.
 *
 * The six "AI From Scratch" volumes are deliberately not published here —
 * they are complete manuscripts kept intentionally unpublished; see
 * docs/COURSE_CATALOG.md ("Unpublished volumes").
 *
 * Usage:
 *   bun scripts/publish-pending-courses.ts            # publish all pending
 *   bun scripts/publish-pending-courses.ts --list     # show what would run
 *   bun scripts/publish-pending-courses.ts --only sql # publish one course
 *
 * Environment:
 *   DATABASE_URL selects the target database (production Neon serverless
 *   Postgres when run from the deployment pipeline). Without DATABASE_URL
 *   the script prints a note and exits 0, so CI/build environments without
 *   database access stay green while the seeds stay unapplied.
 *
 * Exit codes: 0 = published (or cleanly skipped); 1 = a seed failed or a
 * post-publication verification did not pass.
 */
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { join, dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import "dotenv/config"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..")

// Outline-preview marker from scripts/seed-course-outlines.ts (previewContent):
// "> **Coming soon** — this lesson is part of the planned <course> curriculum."
// The long substring avoids matching ordinary lesson prose.
const PREVIEW_MARKER = "this lesson is part of the planned"

interface PendingCourse {
  slug: string
  seedPath: string
}

const PENDING: PendingCourse[] = [
  { slug: "data-structures", seedPath: "content/computer-science/data-structures/seed.ts" },
  { slug: "sql", seedPath: "content/data-science/sql/seed.ts" },
  { slug: "git-github-and-developer-tools", seedPath: "content/software-engineering/git-github-and-developer-tools/seed.ts" },
  { slug: "machine-learning", seedPath: "content/artificial-intelligence/machine-learning/seed.ts" },
]

// ---------------------------------------------------------------------------
// Static seed parsing (no DB) — mirrors scripts/build-content-manifest.ts
// ---------------------------------------------------------------------------
function extractBalanced(src: string, marker: string, openChar: string, closeChar: string): string | null {
  const re = new RegExp(`${marker}\\s*(?::[^=]*)?=\\s*\\${openChar}`)
  const m = re.exec(src)
  if (!m) return null
  const start = m.index + m[0].length - 1
  let depth = 0
  let state: "code" | "sq" | "dq" | "tpl" | "lc" | "bc" | "tplExpr" = "code"
  let tplDepth = 0
  let k = start
  while (k < src.length) {
    const c = src[k]
    const escaped = k > start && src[k - 1] === "\\" && (k < 2 || src[k - 2] !== "\\")
    if (state === "code") {
      if (c === "'") state = "sq"
      else if (c === '"') state = "dq"
      else if (c === "`") state = "tpl"
      else if (c === "/" && src[k + 1] === "/") { state = "lc"; k++ }
      else if (c === "/" && src[k + 1] === "*") { state = "bc"; k++ }
      else if (c === openChar) depth++
      else if (c === closeChar) { depth--; if (depth === 0) return src.slice(start, k + 1) }
    } else if (state === "sq") {
      if (c === "'" && !escaped) state = "code"
    } else if (state === "dq") {
      if (c === '"' && !escaped) state = "code"
    } else if (state === "tpl") {
      if (c === "`" && !escaped) state = "code"
      else if (c === "$" && src[k + 1] === "{" && !escaped) { state = "tplExpr"; tplDepth = 1; k++ }
    } else if (state === "tplExpr") {
      if (c === "{") tplDepth++
      else if (c === "}") { tplDepth--; if (tplDepth === 0) state = "tpl" }
    } else if (state === "lc") {
      if (c === "\n") state = "code"
    } else if (state === "bc") {
      if (c === "*" && src[k + 1] === "/") { state = "code"; k++ }
    }
    k++
  }
  return null
}

function parseCourseSeed(seedPath: string) {
  const src = readFileSync(seedPath, "utf8")
  const body = extractBalanced(src, "const subject", "{", "}")
  if (!body) throw new Error(`no subject object found in ${seedPath}`)
  // eslint-disable-next-line no-eval
  const subject = eval(`(${body})`)
  const tutorials = ((subject.modules ?? []) as any[]).flatMap((m) => m.tutorials ?? [])
  return {
    slug: subject.slug as string,
    status: (subject.status ?? "COMING_SOON") as string,
    lessonSlugs: tutorials.map((t) => t.slug as string),
    lessonCount: tutorials.length,
  }
}

// ---------------------------------------------------------------------------
// Database client — same adapter selection as scripts/seed-course-outlines.ts
// ---------------------------------------------------------------------------
async function createClient() {
  const { PrismaClient } = await import("@prisma/client")
  const url = process.env.DATABASE_URL ?? ""
  if (url.startsWith("file:")) return new PrismaClient() // local SQLite dev
  if (url.startsWith("neon://") || /neon\.tech/.test(url)) {
    const { PrismaNeon } = await import("@prisma/adapter-neon")
    return new PrismaClient({ adapter: new PrismaNeon({ connectionString: url }) })
  }
  const { PrismaPg } = await import("@prisma/adapter-pg")
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const args = process.argv.slice(2)
  const listOnly = args.includes("--list")
  const onlyIdx = args.indexOf("--only")
  const only = onlyIdx !== -1 ? (args[onlyIdx + 1] ?? "").split(",").map((s) => s.trim()).filter(Boolean) : null

  const work = PENDING.filter((c) => !only || only.includes(c.slug))
  if (work.length === 0) {
    console.error("No pending courses matched. Use --only with: " + PENDING.map((c) => c.slug).join(", "))
    process.exit(1)
  }

  if (listOnly) {
    console.log("\nPending course publications:")
    for (const c of work) {
      const parsed = parseCourseSeed(resolve(REPO, c.seedPath))
      console.log(`  ${c.slug}: ${parsed.lessonCount} lessons, seed declares ${parsed.status} -> ${c.seedPath}`)
    }
    console.log("")
    return
  }

  if (!process.env.DATABASE_URL) {
    console.log("DATABASE_URL is not set — pending course publication skipped (no database selected).")
    console.log("In the deployment pipeline this step publishes complete courses to the website database.")
    return
  }

  const db = await createClient()
  const failures: string[] = []

  try {
    for (const course of work) {
      console.log(`\n━━━ ${course.slug} ━━━`)
      const seedAbs = resolve(REPO, course.seedPath)
      const parsed = parseCourseSeed(seedAbs)

      if (parsed.slug !== course.slug) {
        failures.push(`${course.slug}: seed declares subject slug "${parsed.slug}" — refusing to publish`)
        continue
      }
      if (parsed.status !== "COMPLETE") {
        failures.push(`${course.slug}: seed declares status ${parsed.status}, expected COMPLETE — refusing to publish`)
        continue
      }

      // 1. Remove superseded outline previews that the seed will not overwrite.
      const subjectRow = await db.subject.findUnique({ where: { slug: course.slug }, select: { id: true } })
      if (subjectRow) {
        const removed = await db.tutorial.deleteMany({
          where: {
            subjectId: subjectRow.id,
            content: { contains: PREVIEW_MARKER },
            NOT: { slug: { in: parsed.lessonSlugs } },
          },
        })
        if (removed.count > 0)
          console.log(`  removed ${removed.count} superseded outline-preview placeholder(s) not owned by the seed`)
      } else {
        console.log("  subject not yet in database — the seed will create it")
      }

      // 2. Run the seed (idempotent upsert; verifies its own final counts).
      const run = spawnSync("bun", [seedAbs], { stdio: "inherit", cwd: REPO })
      if (run.status !== 0) {
        failures.push(`${course.slug}: seed exited with status ${run.status}`)
        continue
      }

      // 3. Post-verify: no preview rows may remain under this subject.
      const subjectAfter = await db.subject.findUnique({ where: { slug: course.slug }, select: { id: true } })
      if (!subjectAfter) {
        failures.push(`${course.slug}: subject missing after publication`)
        continue
      }
      const previewsLeft = await db.tutorial.count({
        where: { subjectId: subjectAfter.id, content: { contains: PREVIEW_MARKER } },
      })
      if (previewsLeft > 0) {
        failures.push(`${course.slug}: ${previewsLeft} outline-preview placeholder(s) still present after publication`)
        continue
      }
      const published = await db.tutorial.count({
        where: { subjectId: subjectAfter.id, published: true },
      })
      console.log(`  ✓ published lessons: ${published} (seed declares ${parsed.lessonCount})`)
      if (published !== parsed.lessonCount) {
        failures.push(`${course.slug}: ${published} published lessons, seed declares ${parsed.lessonCount}`)
      }
    }
  } finally {
    await db.$disconnect()
  }

  console.log("\n━━━ Summary ━━━")
  if (failures.length) {
    for (const f of failures) console.log(`  ✗ ${f}`)
    process.exit(1)
  }
  console.log("  all pending course publications applied ✓")
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
