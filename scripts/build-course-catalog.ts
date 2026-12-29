// Build docs/COURSE_CATALOG.md + docs/course_catalog.json from content/manifest.json
// and prisma/seed.ts (subjectDomain map). Run: bun scripts/build-course-catalog.ts
//
// The catalog is the master course inventory required by the Master Repository
// Transformation Programme (Prompt 01). It reconciles the live platform
// (https://code-mastery-inky.vercel.app) with this repository.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { join, dirname } from "node:path"

type ManifestCourse = {
  slug: string
  name: string
  tagline: string
  category: string
  order: number
  status: string
  moduleCount: number
  tutorialCount: number
  dir: string
  source: string | null
  sourceType: string
  readme: string
}

type ManifestCatalogSubject = {
  slug: string
  name: string
  category: string
  order: number
  moduleCount: number
  tutorialCount: number
}

type Manifest = {
  version: number
  generatedAt: string
  domains: { slug: string; name: string }[]
  domainDirs: string[]
  courseCount: number
  catalogSubjectCount: number
  totalLessons: number
  courses: ManifestCourse[]
  catalogSubjects: ManifestCatalogSubject[]
}

const ROOT = dirname(import.meta.dir) // repo root from scripts/
const manifest: Manifest = JSON.parse(
  readFileSync(join(ROOT, "content", "manifest.json"), "utf8")
)

// ---- subjectDomain map from prisma/seed.ts (stub slug -> domain slug) ----
const seedText = readFileSync(join(ROOT, "prisma", "seed.ts"), "utf8")
const mapMatch = seedText.match(
  /const subjectDomain[^=]*=\s*\{([\s\S]*?)\}/
)
if (!mapMatch) throw new Error("subjectDomain map not found in prisma/seed.ts")
const subjectDomain: Record<string, string> = {}
for (const line of mapMatch[1].split("\n")) {
  const m = line.match(/^\s*"([a-z0-9-]+)":\s*"([a-z0-9-]+)"/)
  if (m) subjectDomain[m[1]] = m[2]
}

// ---- live-site publication state (verified 2026-12-29) ----
// 73 live subjects = 32 COMPLETE + 41 coming-soon. Data Structures, SQL,
// Git/GitHub/DevTools and Machine Learning were published to the production
// database by the build-time publication step (PR #61 + PR #62) on
// 2026-12-29. The 6 "AI From Scratch" volumes are complete seeds in this
// repo but are deliberately NOT seeded into production.
const UNPUBLISHED_COURSES = new Set([
  "ai-from-scratch-vol1-foundations",
  "ai-from-scratch-vol2-deep-learning",
  "ai-from-scratch-vol3-language",
  "ai-from-scratch-vol4-llms",
  "ai-from-scratch-vol5-agents",
  "ai-from-scratch-vol6-production",
])

// Courses whose seeds were prepared but not yet applied to the database.
// Kept as a mechanism for future publications; empty since 2026-12-29 after
// the four pending courses went live through the deployment pipeline.
const PENDING_PUBLICATION_COURSES = new Set<string>([])

const SITE = "https://code-mastery-inky.vercel.app"

const courseIds: Record<string, string> = {}
const courseId = (slug: string) =>
  (courseIds[slug] ??= slug.toUpperCase().replace(/-/g, "-"))

type Row = {
  courseId: string
  domain: string
  name: string
  slug: string
  status: string
  siteStatus: string
  websiteUrl: string
  apiRef: string
  existingPath: string
  chapters: number
  lessons: number
  contentAvailability: string
  proposedPath: string
}

const rows: Row[] = []

for (const c of manifest.courses) {
  const domain = c.dir.split("/")[1]
  const unpublished = UNPUBLISHED_COURSES.has(c.slug)
  const pendingPublication = PENDING_PUBLICATION_COURSES.has(c.slug)
  rows.push({
    courseId: courseId(c.slug),
    domain,
    name: c.name,
    slug: c.slug,
    status: pendingPublication
      ? "Ready for publication (complete seed prepared; database seed pending)"
      : unpublished
        ? "Coming Soon (unpublished volume; complete manuscript in repo)"
        : c.status === "COMPLETE"
          ? "Completed"
          : "In Progress",
    siteStatus: pendingPublication ? "COMING_SOON (awaiting database seed)" : unpublished ? "not on site (intentionally not seeded)" : c.status,
    websiteUrl: `/?s=${c.slug}`,
    apiRef: `/api/subjects/${c.slug}`,
    existingPath: c.dir,
    chapters: c.moduleCount,
    lessons: c.tutorialCount,
    contentAvailability: pendingPublication
      ? `Complete canonical Markdown course (${c.moduleCount} chapters, ${c.tutorialCount} lessons); seed prepared but not yet run against the intended database`
      : c.sourceType === "codverse-book" || c.sourceType === "live-site-export"
        ? `Complete (${c.sourceType}; seed + source)`
        : c.sourceType === "canonical-markdown"
          ? "Complete (canonical Markdown + idempotent database seed)"
          : "Complete (seed only; DOCX source not committed)",
    proposedPath: `courses/${domain}/${c.slug}`,
  })
}

const courseSlugs = new Set(manifest.courses.map((c) => c.slug))
let stubNo = 0
for (const s of manifest.catalogSubjects) {
  // Stubs that are superseded by a full course get their entry from the
  // courses array; skip them here to avoid double rows (documented separately).
  if (courseSlugs.has(s.slug)) continue
  stubNo++
  const domain = subjectDomain[s.slug] ?? "computer-science"
  rows.push({
    courseId: courseId(s.slug),
    domain,
    name: s.name,
    slug: s.slug,
    status: "Coming Soon",
    siteStatus: "COMING_SOON",
    websiteUrl: `/?s=${s.slug}`,
    apiRef: `/api/subjects/${s.slug}`,
    existingPath: "prisma/seed-subjects-*.ts (base catalog)",
    chapters: s.moduleCount,
    lessons: s.tutorialCount,
    contentAvailability: `Intro stub only (${s.tutorialCount} intro lesson${s.tutorialCount === 1 ? "" : "s"}); full curriculum pending`,
    proposedPath: `courses/${domain}/${s.slug}`,
  })
}

// ---- summary numbers ----
const totalCourses = manifest.courses.length
const completedCourses = manifest.courses.filter((c) => c.status === "COMPLETE" && !PENDING_PUBLICATION_COURSES.has(c.slug) && !UNPUBLISHED_COURSES.has(c.slug)).length
const pendingPublicationCourses = manifest.courses.filter((c) => PENDING_PUBLICATION_COURSES.has(c.slug)).length
const unpublishedVolumes = manifest.courses.filter((c) => UNPUBLISHED_COURSES.has(c.slug)).length
const pureStubs = rows.length - totalCourses
const domains = [...new Set(rows.map((r) => r.domain))].sort()

const md: string[] = []
md.push("# CodeMastery Master Course Catalog")
md.push("")
md.push("> Master inventory of every course on the CodeMastery platform and in this")
md.push("> repository, as required by the Master Repository Transformation Programme")
md.push("> (Prompt 01). Machine-readable version: [`docs/course_catalog.json`](./course_catalog.json).")
md.push(`> Generated from \`content/manifest.json\` (${manifest.generatedAt}) with`)
md.push("> `bun scripts/build-course-catalog.ts`. Live-site state verified 2026-12-29.")
md.push("")
md.push("**Live site:** 73 subjects (32 COMPLETE / 41 coming-soon); Data Structures, SQL, Git/GitHub/DevTools and Machine Learning are live with their full lesson content (published 2026-12-29).")
md.push(`**Repository:** ${totalCourses} course directories (${completedCourses} completed on site + ${pendingPublicationCourses} ready for publication + 3 coming-soon courses with real content + ${unpublishedVolumes} unpublished volumes),`)
md.push(`+ ${manifest.catalogSubjectCount} base-catalog entries (${pendingPublicationCourses + 4} overlaps with complete course seeds; ${pureStubs} pure stubs).`)
md.push(`**Totals:** ${rows.length} catalog rows · ${domains.length} domains · ${manifest.totalLessons} lessons in course seeds.`)
md.push("")
md.push("## Identification conventions")
md.push("")
md.push("- **Course ID** — stable, derived from the permanent subject slug (e.g. `cpp-for-dsa` → `CPP-FOR-DSA`).")
md.push("  Chapter IDs append `-CHnn` (e.g. `CPP-FOR-DSA-CH01`); lesson IDs append `-Lnn`.")
md.push("- **Slug** — the subject slug exactly as used by the live API (`/api/subjects/<slug>`); never re-spelled.")
md.push("- **Website URL** — relative to the site base `https://code-mastery-inky.vercel.app`:")
md.push("  the site is a single-page app; deep links use `/?s=<slug>` (+ `&t=<tutorial-slug>` for a lesson)")
md.push("- **Status** — `Completed` (seeded and published on the live site), `Coming Soon` (catalog stub), or `Coming Soon (unpublished volume)` (full manuscript intentionally not seeded).")
md.push("- **Chapters/Lessons** — today the platform models content as subject → modules → tutorials.")
md.push("  In the canonical `courses/` architecture a module maps to a chapter and a tutorial to a lesson.")
md.push("")
md.push("## Course inventory")
md.push("")
md.push("| Course ID | Course | Domain | Slug | Status | Chapters | Lessons | Content | Website | Repo path (source) | Proposed path |")
md.push("|---|---|---|---|---|---|---|---|---|---|---|")
for (const r of [...rows].sort((a, b) => a.domain.localeCompare(b.domain) || a.slug.localeCompare(b.slug))) {
  md.push(
    `| \`${r.courseId}\` | ${r.name} | ${r.domain} | \`${r.slug}\` | ${r.status} | ${r.chapters} | ${r.lessons} | ${r.contentAvailability} | \`${r.websiteUrl}\` · \`${r.apiRef}\` | \`${r.existingPath}\` | \`${r.proposedPath}\` |`
  )
}
md.push("")
md.push("Website paths resolve against the site base `https://code-mastery-inky.vercel.app`.")
md.push("")
const completedRows = rows.filter((r) => r.status === "Completed")
md.push(`## Complete courses (${completedRows.length}, published on the live site)`)
md.push("")
for (const r of completedRows.slice().sort((a, b) => a.domain.localeCompare(b.domain) || a.slug.localeCompare(b.slug))) {
  md.push(`- **${r.name}** (${r.domain}, ${r.chapters} chapter${r.chapters === 1 ? "" : "s"} / ${r.lessons} lessons) — \`${r.slug}\``)
}
md.push("")
const readyRows = rows.filter((r) => r.status.startsWith("Ready for publication"))
md.push(`## Ready for publication (${readyRows.length}, seed prepared but not yet applied to the live database)`)
md.push("")
for (const r of readyRows) md.push("- **" + r.name + "** (" + r.domain + ", " + r.chapters + " chapters / " + r.lessons + " lessons) — `" + r.slug + "`; existing live introduction records are preserved by the seed.")
md.push("")
md.push("## Unpublished volumes (6, complete manuscripts kept in the repository)")
md.push("")
for (const r of rows.filter((r) => r.status.startsWith("Coming Soon (unpublished"))) {
  md.push(`- **${r.name}** (${r.domain}, ${r.chapters} chapter${r.chapters === 1 ? "" : "s"} / ${r.lessons} lessons) — \`${r.slug}\``)
}
md.push("")
md.push("The live site instead shows the condensed single `ai-from-scratch` course (17 lessons).")
md.push("The volume seeds are preserved so the content is not lost. See `content/catalog.md`.")
md.push("")
md.push(`## Coming-soon catalog stubs (${pureStubs} pure stubs)`)
md.push("")
md.push("Each stub shows on the live site as a coming-soon card with 1–5 introductory lessons;")
md.push("full curricula are designed per Prompt 03 of the transformation programme.")
md.push("")
md.push("| Course ID | Course | Domain | Slug | Intro lessons | Proposed path |")
md.push("|---|---|---|---|---|---|")
for (const r of rows.filter((r) => r.status === "Coming Soon" && r.existingPath.includes("seed-subjects")).sort((a, b) => a.domain.localeCompare(b.domain) || a.slug.localeCompare(b.slug))) {
  md.push(`| \`${r.courseId}\` | ${r.name} | ${r.domain} | \`${r.slug}\` | ${r.lessons} | \`${r.proposedPath}\` |`)
}
md.push("")
md.push("## Reconciliation report (website vs repository, 2026-12-27)")
md.push("")
md.push("1. **No website-only courses.** All 73 live subjects have a repo-side source:")
md.push("   31 published course seeds under `content/<domain>/<slug>/` and 42 stub subjects in")
md.push("   `prisma/seed-subjects-1..4.ts`. Verified via the public API (cache-busted) and")
md.push("   `content/manifest.json`.")
md.push("2. **Repository-only courses.** The six `ai-from-scratch-vol1..6` volumes (403 lessons")
md.push("   combined) exist as ready-to-run seeds but are not seeded into production.")
md.push("3. **Slug overlap (by design).** Seven subjects share a catalog stub and a complete course seed:")
md.push("   `operating-systems`, `system-design`, `software-engineering`, `agentic-ai`, `data-structures`, `sql` and `git-github-and-developer-tools`.")
md.push("   The first four are already seeded and their full courses replace or extend the stub content.")
md.push("   `agentic-ai` keeps its base-catalog intro lesson (30+1). `data-structures`, `sql` and Git")
md.push("   are prepared but remain live Coming Soon stubs until their dedicated database seeds are run.")
md.push("4. **Retired stub subjects (2026-12-27).** Five stubs were removed from site and repo,")
md.push("   identified by lesson counts (near-duplicate names exist): `computer-fundamentals` (1),")
md.push("   `python` (5), `javascript` (3), `computer-networks` (3) — computer-science domain — and")
md.push("   the software-engineering `web-development` stub (1, \"HTML & CSS Basics\"; real HTML/CSS")
md.push("   courses live in web-development). Commits: PR #1 (`58f5d26`), `3a8c39c` (PR #2), `746ed8a`.")
md.push("5. **Status consistency.** COMPLETE requires >10 published tutorials and is declared in")
md.push("   every seed. Three seeded courses carry COMING_SOON although they hold real content:")
md.push("   `machine-learning-foundations` (7 lessons), `english` (5) and `python-backend-foundation` (10).")
md.push("   Statuses follow the seed declarations — completion claims are not changed here.")
md.push("6. **Chapter-count risk.** `logic-building-cpp` has exactly 25 modules — at the programme's")
md.push("   hard 25-chapter ceiling. `aiml-engineer` has 9 modules of ~11 lessons and")
md.push("   `backend-engineering-to-ai-systems` 7 modules of ~12 lessons; the preferred chapter size is")
md.push("   3–8 lessons — recorded in each course's `chapter_outline.md` consolidation plan.")
md.push("7. **Content-quality artifacts (book imports).** `backend-engineering-to-ai-systems` includes")
md.push("   a `CONTENTS` divider tutorial and one placeholder (`chapter-41`, \"Tell me when to continue")
md.push("   to Chapter 3.\"). They are preserved losslessly and flagged for future editorial cleanup.")
md.push("8. **Production-data quirks.** The production DB still contains an empty `fundamentals` module")
md.push("   (\"Engineering Practices\", 0 lessons) under Software Engineering and an unused `completed`")
md.push("   domain; a fresh seed does not recreate them (documented in `content/catalog.md`.")
md.push("9. **Quiz answer keys.** Answer keys live only in the database (the API never exposes them);")
md.push("   `logic-building-cpp` recovery therefore lacks answer keys — documented limitation.")
md.push("")
md.push("## Domain directory")
md.push("")
md.push("| Domain | Courses | Pure stubs | Repo domain dir |")
md.push("|---|---|---|---|")
for (const d of domains) {
  const courses = rows.filter((r) => r.domain === d && !r.existingPath.includes("seed-subjects")).length
  const stubs = rows.filter((r) => r.domain === d && r.existingPath.includes("seed-subjects")).length
  const hasDir = manifest.domainDirs.includes(d)
  md.push(`| ${d} | ${courses} | ${stubs} | ${hasDir ? `\`content/${d}/\`` : "*(seed only — no content dir)*"} |`)
}
md.push("")
md.push("Stub-only domains (`data-science`, `data-engineering`, `cloud-devops`, `cybersecurity`)")
md.push("have no `content/` directory yet; the `courses/` architecture creates them per Prompt 02.")
md.push("The `mobile-development` and `completed` domains currently hold no subjects at all — the")
md.push("Mobile Development stub is assigned to `software-engineering` — and stay unused by the")
md.push("new architecture unless content is added there.")
md.push("")

mkdirSync(join(ROOT, "docs"), { recursive: true })
writeFileSync(join(ROOT, "docs", "COURSE_CATALOG.md"), md.join("\n") + "\n")

const json = {
  version: 1,
  generatedAt: manifest.generatedAt,
  source: "content/manifest.json + prisma/seed.ts subjectDomain map",
  regeneration: "bun scripts/build-course-catalog.ts",
  site: SITE,
  idConvention: {
    courseId: "<SLUG-UPPERCASE>",
    chapterId: "<COURSE-ID>-CHnn",
    lessonId: "<COURSE-ID>-CHnn-Lnn",
  },
  totals: {
    catalogRows: rows.length,
    domains: domains.length,
    completeCourses: completedCourses,
    pendingPublicationCourses,
    unpublishedVolumes,
    pureStubs,
    seedLessons: manifest.totalLessons,
  },
  domains: manifest.domains.map((d) => d.slug),
  courses: rows,
}
// Compact-but-readable JSON: header pretty-printed, one line per course row
// keeps the file diffable and small while remaining valid JSON.
const header = JSON.stringify(
  { ...json, courses: undefined },
  (k, v) => (k === "courses" ? undefined : v),
  2
).replace(/\n\}$/, ",")
const rowsText = json.courses
  .map((c: Row) => "    " + JSON.stringify(c))
  .join(",\n")
writeFileSync(
  join(ROOT, "docs", "course_catalog.json"),
  header + "\n  \"courses\": [\n" + rowsText + "\n  ]\n}\n"
)

console.log(`docs/COURSE_CATALOG.md + docs/course_catalog.json written`)
console.log(`rows=${rows.length} completed=${completedCourses} volumes=${unpublishedVolumes} stubs=${pureStubs} domains=${domains.length}`)
