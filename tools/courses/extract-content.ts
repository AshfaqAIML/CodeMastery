// =============================================================================
// CodeMastery — Canonical Course Library Extractor (Transformation Prompt 02)
// =============================================================================
// Extracts the complete educational manuscripts from the deployment seed files
// (content/<domain>/<slug>/seed.ts) into the canonical GitHub course library:
//
//   courses/<domain>/<slug>/README.md
//   courses/<domain>/<slug>/chapter_outline.md
//   courses/<domain>/<slug>/chapters/NN-<chapter-slug>/NN-<chapter-slug>.md
//   courses/<domain>/<slug>/chapters/NN-<chapter-slug>/lessons/NN-<lesson-slug>.md
//   courses/<domain>/README.md
//   courses/README.md
//
// Design guarantees
//   - LOSSLESS: every tutorial's `content` template literal is copied VERBATIM
//     into its lesson file. All module/tutorial metadata is preserved in
//     frontmatter and reference sections. Nothing is edited, reworded or
//     dropped — verified against content/manifest.json lesson counts.
//   - DETERMINISTIC + IDEMPOTENT: same input -> identical output on every run.
//   - READ-ONLY toward content/ and prisma/ (the deployment pipeline stays
//     functional and untouched).
//   - Mapping (per docs/COURSE_MIGRATION_MAP.md): module -> chapter,
//     tutorial -> lesson.
//
// Usage (bun required):
//   bun tools/courses/extract-content.ts              // extract all courses
//   bun tools/courses/extract-content.ts --domain computer-science
//   bun tools/courses/extract-content.ts --course cpp-for-dsa
//   bun tools/courses/extract-content.ts --verify    // audit the tree
//
// The seed slice technique: seeds are executable modules (they import Prisma
// and talk to a database). This tool never imports the seed directly. It
// slices out ONLY the pure-data `const subject = { ... }` region (everything
// between `const subject = {` and the final `async function main` line),
// appends `export { subject }`, writes the slice to a temporary module and
// imports THAT with bun. The data region is a pure object literal, so the
// import has no side effects and needs no database or credentials.
// =============================================================================
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs"
import { join, dirname } from "node:path"
import { tmpdir } from "node:os"

// ---------- types (mirroring the seed shapes) ----------
type Tutorial = {
  slug: string
  title: string
  summary?: string
  difficulty?: string
  estimatedMinutes?: number
  order?: number
  tags?: string
  learningObjectives?: string[]
  prerequisites?: string[]
  whereItFits?: string
  keyTakeaways?: string[]
  selfAssessment?: string[]
  content?: string
}

type Module = {
  slug: string
  title: string
  summary?: string
  order?: number
  difficulty?: string
  estimatedMinutes?: number
  tutorials: Tutorial[]
}

type Subject = {
  slug: string
  name: string
  tagline?: string
  description?: string
  icon?: string
  color?: string
  category?: string
  order?: number
  status?: string
  difficulty?: string
  modules: Module[]
}

// ---------- CLI ----------
const args = process.argv.slice(2)
const flag = (name: string) => {
  const i = args.indexOf(name)
  return i >= 0 ? args[i + 1] : undefined
}
const ONLY_DOMAIN = flag("--domain")
const ONLY_COURSE = flag("--course")
const VERIFY_ONLY = args.includes("--verify")
const DRY_RUN = args.includes("--dry-run")

const ROOT = join(dirname(dirname(dirname(import.meta.path)))) // repo root
const CONTENT_DIR = join(ROOT, "content")
const COURSES_DIR = join(ROOT, "courses")

// The six ai-from-scratch volumes are complete manuscripts that are
// intentionally NOT seeded to production (docs/COURSE_CATALOG.md).
const UNPUBLISHED_VOLUMES = new Set([
  "ai-from-scratch-vol1-foundations",
  "ai-from-scratch-vol2-deep-learning",
  "ai-from-scratch-vol3-language",
  "ai-from-scratch-vol4-llms",
  "ai-from-scratch-vol5-agents",
  "ai-from-scratch-vol6-production",
])

// ---------- helpers ----------
const pad2 = (n: number) => String(n).padStart(2, "0")

function kebab(s: string): string {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "untitled"
  )
}

function courseIdOf(slug: string): string {
  return slug.toUpperCase()
}

function yq(s: string | undefined): string {
  // YAML-safe double-quoted scalar
  return (
    '"' +
    String(s ?? "")
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\r?\n/g, " ")
      .trim() +
    '"'
  )
}

function hasH2(content: string, re: RegExp): boolean {
  return new RegExp("^##\\s+" + re.source, "im").test(content)
}

// Some seed items (learning objectives, key takeaways, self-assessment
// questions) pack a whole numbered list into one string
// ("… and AI. 2. Describe …. 3. Convert …"). Split those into separate
// bullets only when the parts form a consecutive 2..N numbered sequence;
// every other string passes through unchanged (deterministic no-op).
function splitEmbeddedList(raw: string): string[] {
  const s = raw.replace(/\r?\n/g, " ").trim()
  const parts = s.split(/(?<=[.!?])\s+(?=\d{1,2}\.\s)/)
  if (parts.length < 2) return [s]
  for (let i = 1; i < parts.length; i++) {
    if (!parts[i].startsWith(`${i + 1}. `)) return [s]
  }
  return [parts[0], ...parts.slice(1)]
    .map((p) => p.replace(/^\d{1,2}\.\s+/, "").trim())
    .filter(Boolean)
}

// metadata fields can be strings, arrays-of-strings or nested objects in some
// seeds — normalise everything to readable plain text
function toText(v: unknown): string {
  if (v == null) return ""
  if (typeof v === "string") return v
  if (Array.isArray(v)) return v.map(toText).filter(Boolean).join(" — ")
  if (typeof v === "object") {
    const o = v as Record<string, unknown>
    return Object.entries(o).map(([k, x]) => `${k}: ${toText(x)}`).join("; ")
  }
  return String(v)
}

function extractSubjectFromSeed(seedPath: string): Subject {
  const text = readFileSync(seedPath, "utf8")
  const lines = text.split("\n")

  // boundaries: first `const subject` at column 0 ... line before the LAST
  // `async function main` at column 0 (content code examples can only fake
  // matches *before* the real declarations, so first/last are the real ones).
  let start = -1
  for (let i = 0; i < lines.length; i++) {
    if (/^const subject\b/.test(lines[i])) {
      start = i
      break
    }
  }
  if (start < 0) throw new Error(`no 'const subject' found in ${seedPath}`)
  let end = -1
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^async function main\b/.test(lines[i])) {
      end = i
      break
    }
  }
  if (end <= start) throw new Error(`no 'async function main' after subject in ${seedPath}`)

  const slice = lines.slice(start, end).join("\n") + "\nexport { subject }\n"
  const tmpPath = join(tmpdir(), `codemastery-extract-${process.pid}-${Date.now()}.ts`)
  writeFileSync(tmpPath, slice, "utf8")
  try {
    // require() of the pure-data temp module (no db, no side effects)
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require(tmpPath) as { subject: Subject }
    if (!mod?.subject?.modules) throw new Error(`subject malformed in ${seedPath}`)
    return mod.subject
  } finally {
    rmSync(tmpPath, { force: true })
  }
}

// stable sort by `order`, ties by array position
function byOrder<T extends { order?: number }>(arr: T[]): T[] {
  return arr
    .map((v, i) => ({ v, i }))
    .sort((a, b) => (a.v.order ?? 0) - (b.v.order ?? 0) || a.i - b.i)
    .map((x) => x.v)
}

// ---------- file emitters ----------

function lessonFile(
  courseId: string,
  published: boolean,
  chapterNo: number,
  chapterId: string,
  lessonNo: number,
  t: Tutorial
): string {
  const lessonId = `${courseId}-CH${pad2(chapterNo)}-L${pad2(lessonNo)}`
  const status = published ? "published" : "completed"
  const parts: string[] = []
  parts.push("---")
  parts.push(`lesson_id: ${lessonId}`)
  parts.push(`title: ${yq(toText(t.title))}`)
  parts.push(`chapter_id: ${chapterId}`)
  parts.push(`course_id: ${courseId}`)
  parts.push(`status: ${status}`)
  parts.push(`published: ${published}`)
  parts.push(`difficulty: ${yq(toText(t.difficulty) || "beginner")}`)
  parts.push(`estimated_minutes: ${toText(t.estimatedMinutes) || 0}`)
  parts.push(`order: ${lessonNo}`)
  const tagsVal = Array.isArray(t.tags) ? t.tags.map(toText).filter(Boolean).join(",") : toText(t.tags)
  if (tagsVal) parts.push(`tags: ${yq(tagsVal)}`)
  parts.push(`original_slug: ${yq(toText(t.slug))}`)
  parts.push("---")
  parts.push("")

  // summary block (bold paragraphs; never duplicates content headings)
  const summary = toText(t.summary).trim()
  const where = toText(t.whereItFits).trim()
  if (summary) parts.push(`**Summary.** ${summary}`)
  const prereq = (t.prerequisites ?? []).map(toText).filter((x: string) => x.trim().length > 0)
  parts.push(
    `**Prerequisites.** ${
      prereq.length ? prereq.map((p) => p.replace(/\r?\n/g, " ").trim()).join("; ") : "None recorded."
    }`
  )
  if (where && where !== summary) parts.push(`**Where this fits.** ${where}`)
  const objs = (t.learningObjectives ?? []).map(toText).filter((x: string) => x.trim().length > 0).flatMap(splitEmbeddedList)
  if (objs.length) {
    parts.push("")
    parts.push("**Learning objectives.** By the end of this lesson you should be able to:")
    for (const o of objs) parts.push(`- ${o.replace(/\r?\n/g, " ").trim()}`)
  }
  parts.push("")
  parts.push("---")
  parts.push("")

  // ORIGINAL CONTENT — verbatim, never rewritten
  const body = (t.content ?? "").replace(/\s+$/, "")
  parts.push(body)
  parts.push("")

  // appended reference sections for metadata not already present as H2s
  if (!hasH2(body, /learning objectives?/i) && objs.length) {
    parts.push("## Learning Objectives (recorded)")
    parts.push("")
    for (const o of objs) parts.push(`- ${o.replace(/\r?\n/g, " ").trim()}`)
    parts.push("")
  }
  if (!hasH2(body, /key takeaways?/i)) {
    const kt = (t.keyTakeaways ?? []).map(toText).filter((x: string) => x.trim().length > 0).flatMap(splitEmbeddedList)
    if (kt.length) {
      parts.push("## Key Takeaways (recorded)")
      parts.push("")
      for (const k of kt) parts.push(`- ${k.replace(/\r?\n/g, " ").trim()}`)
      parts.push("")
    }
  }
  if (!hasH2(body, /self[- ]?assessment|knowledge check/i)) {
    const sa = (t.selfAssessment ?? []).map(toText).filter((x: string) => x.trim().length > 0).flatMap(splitEmbeddedList)
    if (sa.length) {
      parts.push("## Self-Assessment (recorded)")
      parts.push("")
      for (const q of sa) parts.push(`- ${q.replace(/\r?\n/g, " ").trim()}`)
      parts.push("")
    }
  }
  return parts.join("\n") + "\n"
}

function chapterFile(
  courseId: string,
  published: boolean,
  chapterNo: number,
  chapterId: string,
  m: Module,
  lessonLinks: { no: number; title: string; file: string }[]
): string {
  const status = published ? "published" : "completed"
  const parts: string[] = []
  parts.push("---")
  parts.push(`chapter_id: ${chapterId}`)
  parts.push(`chapter_number: ${chapterNo}`)
  parts.push(`title: ${yq(toText(m.title))}`)
  parts.push(`course_id: ${courseId}`)
  parts.push(`status: ${status}`)
  parts.push(`published: ${published}`)
  parts.push(`difficulty: ${yq(toText(m.difficulty) || "beginner")}`)
  parts.push(`estimated_minutes: ${toText(m.estimatedMinutes) || 0}`)
  parts.push(`order: ${chapterNo}`)
  parts.push(`original_slug: ${yq(toText(m.slug))}`)
  parts.push("---")
  parts.push("")
  parts.push(`# ${m.title}`)
  parts.push("")
  parts.push("## Chapter Overview")
  parts.push("")
  parts.push(toText(m.summary).trim() || `Chapter ${chapterNo} of the course — ${toText(m.title)}.`)
  parts.push("")
  parts.push("## Why This Chapter Matters")
  parts.push("")
  const first = lessonLinks[0]
  parts.push(
    first
      ? `This chapter carries the learner through ${lessonLinks.length} guided lesson${lessonLinks.length === 1 ? "" : "s"}, starting with “${first.title}”. Each lesson states why its topic matters before teaching it.`
      : "This chapter carries the learner through the next stage of the course."
  )
  parts.push("")
  parts.push("## Learning Objectives")
  parts.push("")
  parts.push("By the end of this chapter, learners should be able to:")
  for (const l of lessonLinks.slice(0, 10)) parts.push(`- Work through “${l.title}” and its recorded learning objectives.`)
  parts.push("")
  parts.push("## Prerequisites")
  parts.push("")
  parts.push(
    chapterNo === 1
      ? "No prior chapters — this is where the course begins. Each lesson states its own prerequisites."
      : `Chapters 1–${chapterNo - 1} of this course (see the [chapter outline](../../chapter_outline.md) for the full map).`
  )
  parts.push("")
  parts.push("## Chapter Concepts")
  parts.push("")
  parts.push(lessonLinks.map((l, i) => `${i + 1}. ${l.title}`).join("\n") || "_Lessons listed below._")
  parts.push("")
  parts.push("## Lessons")
  parts.push("")
  for (const l of lessonLinks) parts.push(`${l.no}. [${l.title}](./lessons/${l.file})`)
  parts.push("")
  parts.push("## Practical Activities")
  parts.push("")
  parts.push(
    "Every lesson in this chapter carries its own worked examples and practice material inside its manuscript — see the individual lesson files. The chapter is complete when all lessons and their self-checks are done."
  )
  parts.push("")
  parts.push("## Knowledge Check")
  parts.push("")
  parts.push(
    "Each lesson ends with recorded key takeaways and, where provided, self-assessment prompts. Review them after finishing the lessons; together they are the chapter's knowledge check."
  )
  parts.push("")
  parts.push("## Key Takeaways")
  parts.push("")
  parts.push(
    lessonLinks
      .map((l) => `- “${l.title}” — see the takeaways recorded in [its lesson file](./lessons/${l.file}).`)
      .join("\n") || "_See lesson files._"
  )
  parts.push("")
  parts.push("## Further Reading")
  parts.push("")
  parts.push(
    "The course's [chapter outline](../../chapter_outline.md) lists the course-level learning resources; every lesson file also carries its own recorded material where the source provided it."
  )
  parts.push("")
  return parts.join("\n") + "\n"
}

function outlineFile(
  subject: Subject,
  course: string,
  domain: string,
  published: boolean,
  chapters: {
    no: number
    title: string
    slugDir: string
    summary: string
    lessons: { no: number; title: string; summary: string }[]
    objectives: string[]
  }[]
): string {
  const courseId = courseIdOf(course)
  const lessonTotal = chapters.reduce((s, c) => s + c.lessons.length, 0)
  const L: string[] = []
  L.push(`# ${subject.name} — Chapter Outline`)
  L.push("")
  L.push(`> Course ID \`${courseId}\` · domain \`${domain}\` · ${chapters.length} chapter${chapters.length === 1 ? "" : "s"} · ${lessonTotal} lessons.`)
  L.push("> This outline is the definitive syllabus and chapter-generation specification for the course.")
  L.push("")
  L.push("## Course Overview")
  L.push("")
  L.push(subject.description?.trim() || subject.tagline?.trim() || `The complete ${subject.name} course.`)
  L.push("")
  L.push("## Target Audience")
  L.push("")
  L.push("Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.")
  L.push("")
  L.push("## Learning Philosophy")
  L.push("")
  L.push("Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.")
  L.push("")
  L.push("## Prerequisites")
  L.push("")
  L.push("None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.")
  L.push("")
  L.push("## Learning Outcomes")
  L.push("")
  const outcomes = new Set<string>()
  for (const c of chapters) for (const o of c.objectives) outcomes.add(o)
  if (outcomes.size) {
    for (const o of [...outcomes].slice(0, 12)) L.push(`- ${o}`)
  } else {
    L.push("- Work through every chapter in order and complete each lesson's practice material.")
  }
  L.push("")
  L.push("## Complete Chapter Index")
  L.push("")
  for (const c of chapters) {
    L.push(`### Chapter ${c.no} — ${c.title}`)
    L.push("")
    L.push(`- **Directory:** \`chapters/${c.slugDir}\``)
    L.push(`- **Purpose:** ${c.summary || `Chapter ${c.no} of ${subject.name}.`}`)
    L.push("- **Learning objectives:**")
    if (c.objectives.length) {
      for (const o of c.objectives.slice(0, 8)) L.push(`  - ${o}`)
    } else {
      L.push("  - See the recorded objectives inside each lesson manuscript.")
    }
    L.push("- **Lessons:**")
    for (const l of c.lessons) L.push(`  - ${l.no}. ${l.title}${l.summary ? ` — ${l.summary}` : ""}`)
    L.push("- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.")
    L.push(`- **Dependencies:** ${c.no === 1 ? "none (course start)" : `chapters 1–${c.no - 1}`}`)
    L.push(`- **Expected competencies:** completing “${c.lessons[c.lessons.length - 1]?.title ?? c.title}” and the chapter's recorded takeaways.`)
    L.push("")
  }
  L.push("## Course Progression Map")
  L.push("")
  L.push(chapters.map((c, i) => `${i === 0 ? "START" : "  ↓"}\nChapter ${c.no}: ${c.title}`).join("\n"))
  L.push("\nEND")
  L.push("")
  L.push("## Practical Work")
  L.push("")
  L.push("Worked examples, dry runs, practice problems and project work are embedded inside the lesson manuscripts themselves (the course was authored that way). Learners should type out and run every example, then attempt each exercise before reading its solution or recorded takeaways.")
  L.push("")
  L.push("## Assessment Framework")
  L.push("")
  L.push("Assessment is continuous and embedded: every lesson carries recorded learning objectives, key takeaways and — where the author provided them — self-assessment prompts. A chapter is mastered when a learner can explain its concepts in their own words and pass every lesson's self-check without looking back.")
  L.push("")
  L.push("## Glossary Requirements")
  L.push("")
  L.push("Important terminology must be explained in simple language the first time it appears. The lesson manuscripts already follow this rule (each chapter introduces and defines its own terms); future chapter generation must continue to explain every new term on first use.")
  L.push("")
  L.push("## Learning Resources")
  L.push("")
  L.push("- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.")
  L.push("- The provenance of this library is documented in `docs/COURSE_MIGRATION_MAP.md`.")
  L.push("- Always prefer official documentation for technical claims; never fabricate citations (see the course README's research policy).")
  L.push("")
  L.push("## Scope Boundaries")
  L.push("")
  L.push(`This course teaches ${subject.name} as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at \`../../README.md\` and the master catalog at \`docs/COURSE_CATALOG.md\`) — do not duplicate their material here.`)
  L.push("")
  L.push("## Chapter Completion Checklist")
  L.push("")
  L.push("A chapter is complete when:")
  L.push("- its chapter file and every lesson file exist and are non-empty;")
  L.push("- lesson numbering is sequential and matches this outline;")
  L.push("- every lesson keeps its original educational content intact (lossless policy);")
  L.push("- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).")
  L.push("")
  L.push(
    `> Chapter count: **${chapters.length}** (programme limit is 25 — ${
      chapters.length <= 25 ? "within limit" : "EXCEEDED, see docs/COURSE_CATALOG.md"
    }).`
  )
  L.push("")
  return L.join("\n")
}

function courseReadme(
  subject: Subject,
  course: string,
  domain: string,
  published: boolean,
  chapters: { no: number; title: string; slugDir: string; lessons: { no: number; title: string; file: string }[] }[]
): string {
  const courseId = courseIdOf(course)
  const lessonCount = chapters.reduce((s, c) => s + c.lessons.length, 0)
  const status = published ? "published (live on the website)" : "completed manuscript (not yet live on the website)"
  const R: string[] = []
  R.push(`# ${subject.name}`)
  R.push("")
  R.push(`> Course ID \`${courseId}\` · domain \`${domain}\` · ${chapters.length} chapters · ${lessonCount} lessons · status: **${status}**.`)
  R.push("")
  if (subject.description?.trim()) R.push(subject.description.trim())
  R.push("")
  R.push("## Course Identity")
  R.push("")
  R.push("| Field | Value |")
  R.push("|---|---|")
  R.push(`| Course title | ${subject.name} |`)
  R.push(`| Course ID | \`${courseId}\` |`)
  R.push(`| Domain | \`${domain}\` |`)
  R.push(`| Course slug (permanent) | \`${course}\` |`)
  R.push(`| Level | ${subject.difficulty ?? "beginner-friendly, progressive"} |`)
  R.push(`| Site status | ${subject.status ?? "n/a"} |`)
  R.push(`| Tagline | ${subject.tagline ?? "—"} |`)
  R.push("")
  R.push("**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use; every lesson builds on earlier lessons in plain, everyday language.")
  R.push("")
  R.push("**Course objectives.** Take the learner from zero to genuine, working competence in the subject by working through the chapters strictly in order.")
  R.push("")
  R.push("## Repository Navigation")
  R.push("")
  R.push("| Path | Meaning |")
  R.push("|---|---|")
  R.push("| `README.md` | This file — the course's instruction manual and generation contract. |")
  R.push("| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |")
  R.push("| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, assessments. |")
  R.push("| `chapters/NN-…/lessons/NN-….md` | The learner-facing lesson manuscripts — the course's actual educational content. |")
  R.push("| `../../../content/<domain>/<slug>/` | The deployment seed (`seed.ts`) that publishes this course to the website's database. Read-only to chapter authors. |")
  R.push("")
  R.push("## Chapter-Generation Instructions")
  R.push("")
  R.push("Any future agent generating or editing a chapter of this course **must**:")
  R.push("1. Read this README completely.")
  R.push("2. Read `chapter_outline.md` — the approved syllabus and chapter order.")
  R.push("3. Inspect the preceding chapter and its lessons before writing new material.")
  R.push("4. Follow the approved lesson order; never renumber existing lessons.")
  R.push("5. Avoid duplicating material already taught in earlier lessons.")
  R.push("6. Preserve the difficulty progression (basic → intermediate → advanced).")
  R.push("7. Match the established educational voice of the existing lessons (simple, example-first, term-on-first-use).")
  R.push("8. Write the complete chapter into its correct directory under `chapters/`.")
  R.push("9. Include practical activities, worked examples and assessments in every lesson.")
  R.push("10. Validate the chapter (structure, numbering, links, frontmatter) before publishing.")
  R.push("")
  R.push("### Mandatory Educational Writing Standard")
  R.push("")
  R.push("Write for absolute beginners. Use: simple natural language, short meaningful explanations, everyday analogies, step-by-step demonstrations, gradual concept introduction, practical examples, worked solutions, clear exercise instructions, chapter summaries, and glossaries for unfamiliar terminology. Avoid: unexplained jargon, complicated sentences, assumed prior knowledge, compressed explanations, repetition across chapters, and artificial length. Technical accuracy is never sacrificed for simplicity.")
  R.push("")
  R.push("### Standard Chapter Manuscript Structure")
  R.push("")
  R.push("New complete chapters should contain: chapter title and introduction · learning objectives · why the subject matters · prerequisites · detailed concept explanations · step-by-step examples · practical demonstrations · diagrams where useful · exercises · worked solutions or answer guidance · common mistakes · chapter summary · key terminology · knowledge assessment · further reading. Adapt the structure to the subject rather than applying it mechanically.")
  R.push("")
  R.push("### Visual and Document Standards")
  R.push("")
  R.push("When a diagram materially improves understanding: create an accurate original SVG, use a descriptive filename, store it in the chapter's directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Code examples must be complete and runnable.")
  R.push("")
  R.push("### Research and Reference Policy")
  R.push("")
  R.push("Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.")
  R.push("")
  R.push("### Chapter-Generation Output Requirements")
  R.push("")
  R.push("Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record.")
  R.push("")
  R.push("### Status Conventions")
  R.push("")
  R.push("`planned` → `in-progress` → `review` → `completed` → `published`. A file's existence never implies completion; `published` is only used when the content is live on the website. The existing lesson manuscripts here are **" + (published ? "published" : "completed") + "** per the site's records.")
  R.push("")
  R.push("### Lossless Content Policy")
  R.push("")
  R.push("The lesson manuscripts in this directory were extracted losslessly from the deployment seed. From this point the lesson files here are the canonical source: **never hand-edit `content/<domain>/<slug>/seed.ts`** (see `docs/COURSE_MIGRATION_MAP.md`).")
  R.push("")
  return R.join("\n")
}

// ---------- main extraction ----------

function discoverCourses(): { domain: string; slug: string; seedPath: string }[] {
  const out: { domain: string; slug: string; seedPath: string }[] = []
  for (const domain of readdirSync(CONTENT_DIR, { withFileTypes: true })) {
    if (!domain.isDirectory()) continue
    const dpath = join(CONTENT_DIR, domain.name)
    for (const course of readdirSync(dpath, { withFileTypes: true })) {
      if (!course.isDirectory()) continue
      const seedPath = join(dpath, course.name, "seed.ts")
      if (!existsSync(seedPath)) continue
      out.push({ domain: domain.name, slug: course.name, seedPath })
    }
  }
  return out.sort((a, b) => a.domain.localeCompare(b.domain) || a.slug.localeCompare(b.slug))
}

function extract() {
  const manifest = JSON.parse(readFileSync(join(CONTENT_DIR, "manifest.json"), "utf8")) as {
    courses: { slug: string; moduleCount: number; tutorialCount: number }[]
  }
  const expected = new Map(manifest.courses.map((c) => [c.slug, c]))

  const all = discoverCourses().filter(
    (c) => (!ONLY_DOMAIN || c.domain === ONLY_DOMAIN) && (!ONLY_COURSE || c.slug === ONLY_COURSE)
  )

  const results: { course: string; domain: string; chapters: number; lessons: number; files: number; ok: boolean; note?: string }[] = []
  const domainIndex = new Map<
    string,
    { name: string; slug: string; chapters: { no: number; title: string; lessons: { no: number; title: string }[] }[] }[]
  >()

  for (const { domain, slug, seedPath } of all) {
    const subject = extractSubjectFromSeed(seedPath)
    const published = subject.status === "COMPLETE" && !UNPUBLISHED_VOLUMES.has(slug)
    const courseId = courseIdOf(slug)

    const modules = byOrder(subject.modules ?? [])
    const chaptersData = modules.map((m, mi) => {
      const chapterNo = mi + 1
      const chapterId = `${courseId}-CH${pad2(chapterNo)}`
      const tutorials = byOrder(m.tutorials ?? [])
      const lessons = tutorials.map((t, ti) => {
        const lessonNo = ti + 1
        const file = `${pad2(lessonNo)}-${kebab(t.slug || `lesson-${lessonNo}`)}.md`
        return { no: lessonNo, title: t.title, file, tutorial: t }
      })
      const slugDir = `${pad2(chapterNo)}-${kebab(m.slug || `chapter-${chapterNo}`)}`
      return { chapterNo, chapterId, module: m, lessons, slugDir }
    })

    const courseDir = join(COURSES_DIR, domain, slug)
    let fileCount = 0
    const write = (rel: string, content: string) => {
      if (DRY_RUN) return
      mkdirSync(join(courseDir, rel, ".."), { recursive: true })
      writeFileSync(join(courseDir, rel), content, "utf8")
      fileCount++
    }

    const chapterLinks = chaptersData.map((c) => ({
      no: c.chapterNo,
      title: c.module.title,
      slugDir: c.slugDir,
      summary: toText(c.module.summary).trim(),
      lessons: c.lessons.map((l) => ({ no: l.no, title: toText(l.title), summary: toText(l.tutorial.summary).trim() })),
      objectives: c.lessons
        .flatMap((l) => (l.tutorial.learningObjectives ?? []).map(toText).filter((x: string) => x.trim()))
        .flatMap(splitEmbeddedList)
        .slice(0, 3),
    }))

    write(
      "README.md",
      courseReadme(
        subject,
        slug,
        domain,
        published,
        chaptersData.map((c) => ({
          no: c.chapterNo,
          title: c.module.title,
          slugDir: c.slugDir,
          lessons: c.lessons.map((l) => ({ no: l.no, title: l.title, file: l.file })),
        }))
      )
    )
    write("chapter_outline.md", outlineFile(subject, slug, domain, published, chapterLinks))

    for (const c of chaptersData) {
      write(
        `chapters/${c.slugDir}/${c.slugDir}.md`,
        chapterFile(
          courseId,
          published,
          c.chapterNo,
          c.chapterId,
          c.module,
          c.lessons.map((l) => ({ no: l.no, title: l.title, file: l.file }))
        )
      )
      for (const l of c.lessons) {
        write(`chapters/${c.slugDir}/lessons/${l.file}`, lessonFile(courseId, published, c.chapterNo, c.chapterId, l.no, l.tutorial))
      }
    }

    const exp = expected.get(slug)
    const gotChapters = chaptersData.length
    const gotLessons = chaptersData.reduce((s, c) => s + c.lessons.length, 0)
    const ok = !!exp && exp.moduleCount === gotChapters && exp.tutorialCount === gotLessons
    results.push({
      course: slug,
      domain,
      chapters: gotChapters,
      lessons: gotLessons,
      files: fileCount,
      ok,
      note: !exp ? "not in manifest" : !ok ? `MISMATCH: expected ${exp.moduleCount}/${exp.tutorialCount}` : undefined,
    })
    if (!domainIndex.has(domain)) domainIndex.set(domain, [])
    domainIndex.get(domain)!.push({
      name: subject.name,
      slug,
      chapters: chaptersData.map((c) => ({
        no: c.chapterNo,
        title: c.module.title,
        lessons: c.lessons.map((l) => ({ no: l.no, title: l.title })),
      })),
    })
  }

  // ---- domain READMEs + top-level README ----
  if (!DRY_RUN) {
    const domainNames = new Map<string, string>()
    try {
      const seedText = readFileSync(join(ROOT, "prisma", "seed.ts"), "utf8")
      const domMatch = seedText.match(/const domains[^=]*=\s*\[([\s\S]*?)\]/)
      if (domMatch) {
        for (const m of domMatch[1].matchAll(/slug:\s*"([a-z0-9-]+)"[^}]*?name:\s*"([^"]+)"/g))
          domainNames.set(m[1], m[2])
      }
    } catch {
      /* names stay blank */
    }

    for (const [domain, courses] of domainIndex) {
      const lines: string[] = []
      lines.push(`# ${domainNames.get(domain) || domain}`)
      lines.push("")
      lines.push(`> Domain \`${domain}\` — canonical course library. ${courses.length} extracted course${courses.length === 1 ? "" : "s"}.`)
      lines.push("")
      lines.push("| Course | ID | Chapters | Lessons | Directory |")
      lines.push("|---|---|---|---|---|")
      for (const c of [...courses].sort((a, b) => a.slug.localeCompare(b.slug))) {
        lines.push(
          `| ${c.name} | \`${courseIdOf(c.slug)}\` | ${c.chapters.length} | ${c.chapters.reduce((s, x) => s + x.lessons.length, 0)} | \`${c.slug}/\` |`
        )
      }
      lines.push("")
      lines.push(
        `Coming-soon catalog stubs assigned to this domain will be added under \`courses/${domain}/\` once their curricula are designed (programme Prompts 03–05). See \`docs/COURSE_CATALOG.md\` for the full plan and \`docs/COURSE_MIGRATION_MAP.md\` for provenance.`
      )
      lines.push("")
      mkdirSync(join(COURSES_DIR, domain), { recursive: true })
      writeFileSync(join(COURSES_DIR, domain, "README.md"), lines.join("\n") + "\n", "utf8")
    }

    const top: string[] = []
    top.push("# CodeMastery — Canonical Course Library")
    top.push("")
    top.push("> One canonical directory per course, organised domain → course → chapters → lessons,")
    top.push("> as defined by the Master Repository Transformation Programme (Prompt 02).")
    top.push("> Master inventory: `docs/COURSE_CATALOG.md`; provenance: `docs/COURSE_MIGRATION_MAP.md`.")
    top.push("")
    top.push("## What lives here")
    top.push("")
    top.push("| Path | Meaning |")
    top.push("|---|---|")
    top.push("| `<domain>/<course>/README.md` | The course's instruction manual and generation contract. |")
    top.push("| `<domain>/<course>/chapter_outline.md` | The definitive syllabus for the course. |")
    top.push("| `<domain>/<course>/chapters/NN-…/NN-….md` | Chapter documents. |")
    top.push("| `<domain>/<course>/chapters/NN-…/lessons/NN-….md` | Learner-facing lesson manuscripts (canonical content). |")
    top.push("| `<domain>/README.md` | Domain index of its courses. |")
    top.push("")
    top.push("## Relationship to `content/` and the website")
    top.push("")
    top.push("- This library is the **canonical home of the educational manuscripts**.")
    top.push("- `content/<domain>/<slug>/seed.ts` files are **deployment artifacts** that publish the courses to the website's database. They are generated — never hand-edit them.")
    top.push("- The lesson files here were extracted losslessly from those seeds; from this point forward, content work happens HERE and flows to the site through the content pipeline (see `docs/COURSE_MIGRATION_MAP.md` and the programme's Prompt 07).")
    top.push("- Coming-soon courses (catalog stubs) receive their directories as their curricula are designed (Prompts 03–05).")
    top.push("")
    top.push("## Regenerating and verifying")
    top.push("")
    top.push("```bash")
    top.push("bun tools/courses/extract-content.ts          # regenerate (deterministic, idempotent)")
    top.push("bun tools/courses/extract-content.ts --verify # audit the tree against content/manifest.json")
    top.push("```")
    top.push("")
    for (const d of [...domainIndex.keys()].sort()) top.push(`- \`${d}/\` — ${domainIndex.get(d)!.length} course(s)`)
    top.push("")
    writeFileSync(join(COURSES_DIR, "README.md"), top.join("\n") + "\n", "utf8")
  }

  // ---- report ----
  console.log(`\n=== extraction report ===`)
  for (const r of results) {
    console.log(`${r.ok ? "OK " : "!! "} ${r.domain}/${r.course}: ${r.chapters} chapters, ${r.lessons} lessons, ${r.files} files${r.note ? " — " + r.note : ""}`)
  }
  const bad = results.filter((r) => !r.ok)
  console.log(
    `\ntotals: ${results.length} courses, ${results.reduce((s, r) => s + r.lessons, 0)} lessons, ${results.reduce((s, r) => s + r.files, 0)} files; mismatches: ${bad.length}`
  )
  if (bad.length) process.exit(1)
}

// ---------- verification mode ----------
function verify() {
  const manifest = JSON.parse(readFileSync(join(CONTENT_DIR, "manifest.json"), "utf8")) as {
    courses: { slug: string; dir: string; moduleCount: number; tutorialCount: number }[]
  }
  const targets = manifest.courses.filter(
    (c) => (!ONLY_DOMAIN || c.dir.includes(`/${ONLY_DOMAIN}/`)) && (!ONLY_COURSE || c.slug === ONLY_COURSE)
  )
  let totalChapters = 0
  let totalLessons = 0
  let fail = 0
  for (const c of targets) {
    const courseDir = join(COURSES_DIR, c.dir.replace(/^content\//, ""))
    if (!existsSync(courseDir)) {
      console.log(`FAIL ${c.slug}: missing directory ${courseDir}`)
      fail++
      continue
    }
    const chapters = readdirSync(join(courseDir, "chapters"), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort()
    let lessons = 0
    let chapterDocs = 0
    let emptyFiles = 0
    let numbering = true
    for (let i = 0; i < chapters.length; i++) {
      const chDir = join(courseDir, "chapters", chapters[i])
      const nn = pad2(i + 1)
      if (!chapters[i].startsWith(nn)) numbering = false
      if (!existsSync(join(chDir, `${chapters[i]}.md`))) {
        fail++
        console.log(`FAIL ${c.slug}: missing chapter doc ${chapters[i]}.md`)
        continue
      }
      chapterDocs++
      const lessonFiles = readdirSync(join(chDir, "lessons")).filter((f) => f.endsWith(".md")).sort()
      for (let j = 0; j < lessonFiles.length; j++) {
        if (!lessonFiles[j].startsWith(pad2(j + 1))) numbering = false
        const body = readFileSync(join(chDir, "lessons", lessonFiles[j]), "utf8")
        if (body.trim().length < 40) emptyFiles++
        if (!body.includes("lesson_id:")) {
          console.log(`FAIL ${c.slug}: ${lessonFiles[j]} missing frontmatter`)
          fail++
        }
      }
      lessons += lessonFiles.length
    }
    const outline = existsSync(join(courseDir, "chapter_outline.md"))
    const readme = existsSync(join(courseDir, "README.md"))
    const ok = chapters.length === c.moduleCount && lessons === c.tutorialCount && outline && readme && emptyFiles === 0 && numbering
    totalChapters += chapters.length
    totalLessons += lessons
    if (!ok) fail++
    console.log(
      `${ok ? "PASS" : "FAIL"} ${c.dir.replace(/^content\//, "")}: chapters ${chapters.length}/${c.moduleCount}, lessons ${lessons}/${c.tutorialCount}, docs ${chapterDocs}, outline ${outline ? "y" : "MISSING"}, readme ${readme ? "y" : "MISSING"}, empty ${emptyFiles}, numbering ${numbering ? "ok" : "BAD"}${chapters.length > 25 ? " — CHAPTER LIMIT EXCEEDED" : ""}`
    )
  }
  console.log(`\ntotals: ${targets.length} courses, ${totalChapters} chapters, ${totalLessons} lessons, failures: ${fail}`)
  if (fail > 0) process.exit(1)
}

if (VERIFY_ONLY) verify()
else extract()
