/**
 * seed-all-courses.ts — run every course seed in the content library.
 *
 * Usage:
 *   bun scripts/seed-all-courses.ts             # seed all courses (content/<domain>/<slug>/seed.ts)
 *   bun scripts/seed-all-courses.ts --list      # list the seeds it would run
 *   bun scripts/seed-all-courses.ts --only agentic-ai,system-design
 *
 * Each seed is an idempotent upsert script (subject → modules → tutorials,
 * plus its own learning path). Run the base catalog first so domains exist:
 *
 *   bun run db:seed             # prisma/seed.ts — domains, catalog subjects, base paths
 *   bun run db:seed:courses     # this script — all complete courses
 */
import { readdirSync, statSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { spawnSync } from "node:child_process"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..")
const CONTENT = join(REPO, "content")

interface CourseSeed {
  domain: string
  slug: string
  path: string
}

function discoverSeeds(): CourseSeed[] {
  const out: CourseSeed[] = []
  for (const domain of readdirSync(CONTENT).sort()) {
    const dpath = join(CONTENT, domain)
    if (!statSync(dpath).isDirectory()) continue
    for (const slug of readdirSync(dpath).sort()) {
      const spath = join(dpath, slug, "seed.ts")
      if (existsSync(spath)) out.push({ domain, slug, path: spath })
    }
  }
  return out
}

const args = process.argv.slice(2)
const listOnly = args.includes("--list")
const onlyIdx = args.indexOf("--only")
const only = onlyIdx !== -1 ? args[onlyIdx + 1]?.split(",").map((s) => s.trim()).filter(Boolean) : null

const seeds = discoverSeeds().filter((s) => !only || only.includes(s.slug))

console.log(`\nCourse seeds found: ${seeds.length}${only ? ` (filtered: ${only.join(", ")})` : ""}\n`)

if (listOnly) {
  for (const s of seeds) console.log(`  ${s.domain}/${s.slug}/seed.ts`)
  process.exit(0)
}

if (seeds.length === 0) {
  console.error("No course seeds found under content/<domain>/<slug>/seed.ts")
  process.exit(1)
}

let failed: string[] = []
let done = 0
for (const s of seeds) {
  console.log(`\n━━━ ${s.domain}/${s.slug} ━━━`)
  const r = spawnSync("bun", [s.path], { stdio: "inherit", cwd: REPO })
  if (r.status === 0) done++
  else failed.push(`${s.domain}/${s.slug}`)
}

console.log(`\n━━━ Summary ━━━`)
console.log(`  seeded: ${done}/${seeds.length}`)
if (failed.length > 0) {
  console.log(`  FAILED: ${failed.join(", ")}`)
  process.exit(1)
}
console.log("  all course seeds applied ✓")

// Final pass: point the affected base-path steps (prisma/seed.ts) at the
// real replacement courses. The base seed runs before the course seeds, so
// steps that reference course-only subjects (python-engineering,
// html-foundations, javascript-mastery, computer-networking) can only be
// linked now that all subjects exist. Idempotent — see src/lib/catalog-cleanup.ts.
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set — skipping learning-path step rewiring")
  process.exit(1)
}
{
  const { PrismaClient } = await import("@prisma/client")
  const { PrismaPg } = await import("@prisma/adapter-pg")
  const { rewirePathSteps } = await import("../src/lib/catalog-cleanup")
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })
  try {
    const rewired = await rewirePathSteps(db)
    console.log(`  learning-path steps rewired: ${rewired}`)
  } finally {
    await db.$disconnect()
  }
}
