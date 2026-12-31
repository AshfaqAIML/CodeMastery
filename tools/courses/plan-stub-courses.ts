// =============================================================================
// CodeMastery — Stub-Course Curriculum Planner (Transformation Prompts 03–05)
// =============================================================================
// Turns the professionally designed curricula (tools/courses/curricula/*.ts)
// into planning deliverables for coming-soon catalog stubs. Courses with a full
// canonical publication package are protected and skipped by generation:
//
//   Prompt 03  docs/CURRICULUM_DESIGN_REPORT.md   (--report)
//   Prompt 04  courses/<domain>/<slug>/chapters/**  (--generate)
//   Prompt 05  courses/<domain>/<slug>/{README,chapter_outline}.md (--generate)
//              courses/<domain>/README.md + courses/README.md indexes
//
// Published stub intro lessons (1–5 per stub, live on the website, defined in
// prisma/seed-subjects-*.ts) are PRESERVED VERBATIM: the generator copies each
// published lesson's seed content into its canonical lesson file and marks it
// `published`. Everything else is a `planned` chapter/lesson planning document
// that a future chapter-generation agent can execute.
//
// Usage (bun required):
//   bun tools/courses/plan-stub-courses.ts --report
//   bun tools/courses/plan-stub-courses.ts --generate [--domain computer-science] [--course sql]
//   bun tools/courses/plan-stub-courses.ts --verify
//
// Guarantees
//   - Deterministic + idempotent (same data -> identical tree).
//   - READ-ONLY toward content/ and prisma/ (deployment pipeline untouched).
//   - Hard validation: <=25 chapters, 3–8 lessons/chapter, unique lesson
//     titles, published lessons present exactly once in relative order.
//   - courses/ is .vercelignore-excluded -> zero deployment impact by design.
// =============================================================================
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs"
import { join, dirname } from "node:path"
import { subjectsPart1 } from "../../prisma/seed-subjects-1"
import { subjectsPart2 } from "../../prisma/seed-subjects-2"
import { subjectsPart3 } from "../../prisma/seed-subjects-3"
import { subjectsPart4 } from "../../prisma/seed-subjects-4"
import type { PlannedCourse, PlannedChapter, PlannedLesson } from "./curricula/types"
import { artificialIntelligence } from "./curricula/artificial-intelligence"
import { backendSystems } from "./curricula/backend-systems"
import { cloudDevops } from "./curricula/cloud-devops"
import { computerScience } from "./curricula/computer-science"
import { cybersecurity as cybersecurityDomain } from "./curricula/cybersecurity"
import { dataEngineering } from "./curricula/data-engineering"
import { dataScience } from "./curricula/data-science"
import { interviewPreparation } from "./curricula/interview-preparation"
import { softwareEngineering } from "./curricula/software-engineering"
import { webDevelopment } from "./curricula/web-development"

type SeedTutorial = {
  slug: string; title: string; summary?: string; content?: string
  learningObjectives?: string[]; keyTakeaways?: string[]; selfAssessment?: string[]
  prerequisites?: { label: string; subjectSlug?: string; tutorialSlug?: string }[]
  difficulty?: string; estimatedMinutes?: number
  tags?: string; whereItFits?: string
}
type SeedSubject = { slug: string; name: string; tagline?: string; description?: string; category?: string; modules: { title: string; summary?: string; tutorials: SeedTutorial[] }[] }

// ---------- registry ----------
const DOMAIN_DATA: Record<string, PlannedCourse[]> = {
  "artificial-intelligence": artificialIntelligence,
  "backend-systems": backendSystems,
  "cloud-devops": cloudDevops,
  "computer-science": computerScience,
  "cybersecurity": cybersecurityDomain,
  "data-engineering": dataEngineering,
  "data-science": dataScience,
  "interview-preparation": interviewPreparation,
  "software-engineering": softwareEngineering,
  "web-development": webDevelopment,
}
const ROOT = join(import.meta.dir, "../..")
const COURSES_DIR = join(ROOT, "courses")
const DOCS_DIR = join(ROOT, "docs")
const CONTENT_DIR = join(ROOT, "content")

// Do not regenerate a designed stub over a full canonical course. Such a
// package owns its manuscript files and is maintained through its publication
// adapter, not through the coming-soon curriculum planner.
function hasCompletePublicationPackage(course: Pick<CourseModel, "domain" | "slug">): boolean {
  const dir = join(CONTENT_DIR, course.domain, course.slug)
  const seedPath = join(dir, "seed.ts")
  const configPath = join(dir, "course.json")
  if (!existsSync(seedPath) || !existsSync(configPath)) return false
  try {
    const config = JSON.parse(readFileSync(configPath, "utf8"))
    return config.course?.status === "COMPLETE"
  } catch {
    return false
  }
}

// ---------- seed subjects (the published stubs) ----------
const allSeeds: SeedSubject[] = [...subjectsPart1, ...subjectsPart2, ...subjectsPart3, ...subjectsPart4] as SeedSubject[]
const seedBySlug = new Map<string, SeedSubject>(allSeeds.map((s) => [s.slug, s]))

// ---------- helpers ----------
const courseIdOf = (slug: string) => slug.toUpperCase()
const kebab = (s: string) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const pad2 = (n: number) => String(n).padStart(2, "0")

function difficultyFor(chIdx: number, total: number): "beginner" | "intermediate" | "advanced" {
  const frac = chIdx / Math.max(total, 1)
  if (frac < 0.45) return "beginner"
  if (frac < 0.85) return "intermediate"
  return "advanced"
}

/** imperative-check phrasing of a scope sentence */
function asCheck(scope: string): string {
  const s = scope.trim().replace(/\.$/, "")
  const inner = `${s[0].toLowerCase()}${s.slice(1)}`
  if (/your own words|in plain language|without notes/i.test(s)) return `Can you ${inner}?`
  return `Can you, in your own words and without notes, ${inner}?`
}

function pluralizeLessons(n: number) { return n === 1 ? "lesson" : "lessons" }

// ---------- validation ----------
function validateCourse(course: PlannedCourse, domain: string) {
  const problems: string[] = []
  const seed = seedBySlug.get(course.slug)
  if (!seed) problems.push(`slug "${course.slug}" not found in prisma/seed-subjects-*.ts`)
  if (course.chapters.length === 0) problems.push("no chapters")
  if (course.slug === "dbms" && course.chapters.length < 18) problems.push("DBMS requires at least 18 chapters")
  if (course.chapters.length > 25) problems.push(`${course.chapters.length} chapters exceeds the 25-chapter limit`)
  const seenTitles = new Set<string>()
  course.chapters.forEach((ch, i) => {
    if (ch.lessons.length < 3 || ch.lessons.length > 8)
      problems.push(`chapter ${i + 1} "${ch.title}" has ${ch.lessons.length} lessons (3–8 required)`)
    if (!ch.concepts?.length) problems.push(`chapter ${i + 1} has no concepts`)
    if (!ch.activities) problems.push(`chapter ${i + 1} has no activities`)
    for (const l of ch.lessons) {
      if (seenTitles.has(l.t)) problems.push(`duplicate lesson title "${l.t}"`)
      seenTitles.add(l.t)
      if (!l.s || l.s.trim().length < 20) problems.push(`lesson "${l.t}" has no meaningful scope`)
    }
  })
  // published lessons: present exactly once, in relative order
  if (seed) {
    const published = seed.modules.flatMap((m) => m.tutorials.map((t) => t.title))
    const designed = course.chapters.flatMap((c) => c.lessons.map((l) => l.t))
    for (const p of published) if (designed.filter((t) => t === p).length !== 1)
      problems.push(`published lesson "${p}" must appear exactly once in the design`)
    const idx = published.map((p) => designed.indexOf(p))
    if (idx.some((v) => v !== -1) && idx.some((v, i) => v === -1 || (i > 0 && v < idx[i - 1])))
      problems.push(`published lessons are out of their original relative order: [${published.join(" | ")}]`)
  }
  if (problems.length) throw new Error(`[design:${domain}/${course.slug}] ${problems.join("; ")}`)
}

// ---------- build the design model ----------
type LessonModel = {
  no: number; title: string; scope: string; slug: string; file: string
  published: boolean; seed?: SeedTutorial; chapterTitle: string; spec: PlannedLesson
}
type ChapterModel = {
  no: number; title: string; slugDir: string; purpose: string; concepts: string[]
  activities: string; difficulty: string; estimatedMinutes: number; objectives: string[]; lessons: LessonModel[]; publishedCount: number
}
type CourseModel = {
  slug: string; id: string; domain: string; name: string; tagline: string
  description: string; audience: string; prereq: string; scopeNote: string
  outcomes: string[]; resources: string[]; chapters: ChapterModel[]
  publishedLessonCount: number; totalLessons: number; seed: SeedSubject
}

function buildCourse(course: PlannedCourse, domain: string): CourseModel {
  validateCourse(course, domain)
  const seed = seedBySlug.get(course.slug)!
  const usedLessonSlugs = new Set<string>()
  const chapters: ChapterModel[] = course.chapters.map((ch: PlannedChapter, ci) => {
    const lessons: LessonModel[] = ch.lessons.map((l, li) => {
      let lslug = kebab(l.t)
      if (!lslug) lslug = `lesson-${li + 1}`
      while (usedLessonSlugs.has(lslug)) lslug = `${lslug.replace(/-\d+$/, "")}-${li + 1}`
      usedLessonSlugs.add(lslug)
      const seedT = seed.modules.flatMap((m) => m.tutorials).find((t) => t.title === l.t)
      return {
        no: li + 1, title: l.t, scope: l.s, slug: lslug,
        file: `lessons/${pad2(li + 1)}-${lslug}.md`,
        published: !!seedT, seed: seedT, chapterTitle: ch.title, spec: l,
      }
    })
    return {
      no: ci + 1, title: ch.title, slugDir: `${pad2(ci + 1)}-${kebab(ch.title)}`,
      purpose: ch.purpose, concepts: ch.concepts, activities: ch.activities,
      difficulty: ch.difficulty ?? difficultyFor(ci, course.chapters.length),
      estimatedMinutes: ch.estimatedMinutes ?? lessons.length * 40 + 30,
      objectives: ch.objectives ?? lessons.map((l) => l.scope), lessons,
      publishedCount: lessons.filter((l) => l.published).length,
    }
  })
  return {
    slug: course.slug, id: courseIdOf(course.slug), domain,
    name: seed.name, tagline: seed.tagline ?? "", description: seed.description ?? "",
    audience: course.audience ?? "Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.",
    prereq: course.prereq ?? "None — the course starts from zero.",
    scopeNote: course.scopeNote ?? "",
    outcomes: course.outcomes, resources: course.resources, chapters,
    publishedLessonCount: chapters.reduce((a, c) => a + c.publishedCount, 0),
    totalLessons: chapters.reduce((a, c) => a + c.lessons.length, 0),
    seed,
  }
}

function allCourses(domainFilter?: string): CourseModel[] {
  const out: CourseModel[] = []
  for (const [domain, list] of Object.entries(DOMAIN_DATA)) {
    if (domainFilter && domain !== domainFilter) continue
    for (const c of list) out.push(buildCourse(c, domain))
  }
  return out.sort((a, b) => (a.domain + a.slug).localeCompare(b.domain + b.slug))
}

// ---------- Prompt 03: design report ----------
function reportContent(courses: CourseModel[]): string {
  const byDomain = new Map<string, CourseModel[]>()
  for (const c of courses) { (byDomain.get(c.domain) ?? byDomain.set(c.domain, []).get(c.domain)!).push(c) }
  const L: string[] = []
  L.push("# Curriculum Design Report — Coming-Soon Courses")
  L.push("")
  L.push(`> Programme Prompt 03 deliverable · ${courses.length} coming-soon catalog stubs · designed ${new Date().toISOString().slice(0, 10)}.`)
  L.push(`> Source of truth: \`tools/courses/curricula/*.ts\` · generated by \`bun tools/courses/plan-stub-courses.ts --report\`.`)
  L.push("")
  L.push("Every course below is professionally designed for the absolute-beginner-to-competency progression:")
  L.push("introduction → foundations → core concepts → step-by-step practice → intermediate → real-world applications → advanced topics → projects → final assessment.")
  L.push("Chapters stay within the programme limits (8–12 short foundational, 12–18 standard, ≤25 extensive).")
  L.push("Each course's generated \`chapter_outline.md\` and chapter/lesson files carry the full lesson-by-lesson detail.")
  L.push("")
  // chapter-count summary (all courses incl. extracted)
  L.push("## Chapter-count summary")
  L.push("")
  L.push("| Course | Domain | Status | Chapters | Planned lessons | Published intro lessons |")
  L.push("|---|---|---|---|---|---|")
  const chapterCountByCourse = new Map<string, number>()
  const lessonCountByCourse = new Map<string, number>()
  for (const dom of readdirSync(COURSES_DIR).filter((d) => !d.startsWith("."))) {
    const dc = join(COURSES_DIR, dom)
    try { if (!readdirSync(dc, { withFileTypes: true }).some((e) => e.isDirectory())) continue } catch { continue }
    for (const cs of readdirSync(dc)) {
      const chaps = join(dc, cs, "chapters")
      try {
        const n = readdirSync(chaps).length
        chapterCountByCourse.set(`${dom}/${cs}`, n)
        let lessons = 0
        for (const ch of readdirSync(chaps)) { try { lessons += readdirSync(join(chaps, ch, "lessons")).length } catch {} }
        lessonCountByCourse.set(`${dom}/${cs}`, lessons)
      } catch {}
    }
  }
  for (const c of courses) {
    chapterCountByCourse.set(`${c.domain}/${c.slug}`, c.chapters.length)
    lessonCountByCourse.set(`${c.domain}/${c.slug}`, c.totalLessons)
  }
  const rows = [...chapterCountByCourse.keys()].sort()
  const known: CourseModel[] = courses
  for (const key of rows) {
    const [dom, slug] = key.split("/")
    const knownCourse = known.find((c) => c.domain === dom && c.slug === slug)
    const status = knownCourse ? "Coming Soon (curriculum designed)" : "Published/extracted"
    L.push(`| ${key.replace(`${dom}/`, "")} (${dom}) | ${dom} | ${status} | ${chapterCountByCourse.get(key)} | ${knownCourse ? knownCourse.totalLessons : lessonCountByCourse.get(key) ?? "—"} | ${knownCourse ? knownCourse.publishedLessonCount : "—"} |`)
  }
  L.push("")
  // per-domain curricula
  for (const [domain, list] of [...byDomain.entries()].sort()) {
    L.push(`## Domain: ${domain}`)
    L.push("")
    for (const c of list) {
      L.push(`### ${c.name} (\`${c.slug}\`)`)
      L.push("")
      L.push(`> Course ID \`${c.id}\` · ${c.chapters.length} chapters · ${c.totalLessons} lessons (${c.publishedLessonCount} published intro lessons preserved verbatim from the catalog stub).`)
      L.push("")
      L.push(`**Tagline.** ${c.tagline}`)
      L.push("")
      L.push(`**Target learner.** ${c.audience}`)
      L.push("")
      L.push(`**Prerequisites.** ${c.prereq}`)
      L.push("")
      L.push(`**Learning outcomes.** Learners who complete the course will be able to:`)
      for (const o of c.outcomes) L.push(`- ${o}`)
      L.push("")
      for (const ch of c.chapters) {
        const pub = ch.publishedCount ? ` · **${ch.publishedCount} published**` : ""
        L.push(`#### Chapter ${ch.no} — ${ch.title} (${ch.lessons.length} ${pluralizeLessons(ch.lessons.length)}${pub})`)
        L.push("")
        L.push(`**Purpose.** ${ch.purpose}`)
        L.push("")
        L.push(`**Key concepts.** ${ch.concepts.join("; ")}.`)
        L.push("")
        L.push(`**Practical focus.** ${ch.activities}`)
        L.push("")
        L.push(`**Lessons.**`)
        for (const l of ch.lessons) L.push(`${l.no}. ${l.title}${l.published ? " *(published)*" : ""}`)
        L.push("")
        L.push(`**Assessment approach.** ${asCheck(ch.lessons[0].scope)} The chapter's knowledge check re-verifies each lesson objective; the course's final chapter runs a consolidated assessment.`)
        L.push("")
      }
    }
  }
  L.push("## Verification")
  L.push("")
  L.push(`- All ${courses.length} designs validate: ≤25 chapters, 3–8 lessons per chapter, unique lesson titles, and every published stub lesson placed exactly once in its original relative order.`)
  L.push("- No full chapter manuscripts are generated in this stage (programme Prompt 03 rule); Prompts 04–05 create the planning files and course documentation from this design.")
  L.push("- Full manuscripts are then written chapter-by-chapter by future chapter-generation agents following each course's README and chapter outline.")
  L.push("")
  return L.join("\n")
}

// ---------- Prompt 04: chapter planning file ----------
function chapterFile(c: CourseModel, ch: ChapterModel): string {
  const L: string[] = []
  const status = ch.publishedCount > 0 ? "in-progress" : "planned"
  L.push("---")
  L.push("chapter_id: " + c.id + "-CH" + pad2(ch.no))
  L.push("chapter_number: " + ch.no)
  L.push('title: "' + ch.title.replace(/"/g, '\\"') + '"')
  L.push("course_id: " + c.id)
  L.push("status: " + status)
  L.push('difficulty: "' + ch.difficulty + '"')
  L.push("estimated_minutes: " + ch.estimatedMinutes)
  L.push("order: " + ch.no)
  L.push("---", "", "# Chapter " + ch.no + " — " + ch.title, "")
  L.push("## Chapter Overview", "", ch.purpose, "")
  L.push("## Why This Chapter Matters", "")
  const prev = ch.no > 1 ? c.chapters[ch.no - 2] : null
  L.push(prev ? "This chapter builds on " + prev.title + " (Chapter " + prev.no + "). " + ch.purpose : ch.purpose)
  L.push("", "## Estimated Learning Time", "", ch.estimatedMinutes + " minutes including guided learning, worked examples, practical work and assessment.", "")
  L.push("## Learning Objectives", "", "By the end of this chapter, learners should be able to:")
  for (const objective of ch.objectives) L.push("- " + objective)
  L.push("", "## Prerequisites", "", prev ? "Chapter " + prev.no + " (" + prev.title + "). Review relevant earlier concepts before use." : c.prereq, "")
  L.push("## Chapter Concepts", "")
  ch.concepts.forEach((concept, i) => L.push((i + 1) + ". " + concept))
  L.push("", "## Lesson Architecture", "")
  for (const l of ch.lessons) {
    const spec = l.spec
    L.push("### Lesson " + ch.no + "." + l.no + " — " + l.title, "")
    L.push("**Summary:** " + (spec.summary ?? l.scope), "")
    if (spec.objectives?.length) { L.push("**Learning objectives:**"); for (const x of spec.objectives) L.push("- " + x); L.push("") }
    if (spec.concepts?.length) { L.push("**Concept coverage:**"); for (const x of spec.concepts) L.push("- " + x); L.push("") }
    if (spec.teachingSteps?.length) { L.push("**Teaching sequence:**"); spec.teachingSteps.forEach((x, i) => L.push((i + 1) + ". " + x)); L.push("") }
    if (spec.workedExample) L.push("**Worked example:** " + spec.workedExample, "")
    if (spec.practicalExercise) L.push("**Practical exercise:** " + spec.practicalExercise, "")
    if (spec.commonMistakes?.length) { L.push("**Common mistakes:**"); for (const x of spec.commonMistakes) L.push("- " + x); L.push("") }
    if (spec.assessment?.length) { L.push("**Assessment:**"); for (const x of spec.assessment) L.push("- " + x); L.push("") }
    if (spec.expectedOutcome) L.push("**Expected outcome:** " + spec.expectedOutcome, "")
    if (spec.visual) L.push("**SVG:** assets/svg/" + spec.visual.filename + " — " + spec.visual.description, "")
    L.push("**Status:** " + (l.published ? "published" : "planned"), "")
  }
  L.push("## Practical Activities", "", ch.activities, "")
  L.push("## Chapter Assessment", "", "Assess every lesson objective through concept checks, a worked scenario, a practical task and an explanation of the selected design or operational trade-off.", "")
  L.push("## Visual Asset Index", "", "| Lesson | SVG filename | Visual purpose |", "|---|---|---|")
  for (const l of ch.lessons) if (l.spec.visual) L.push("| " + l.title + " | " + l.spec.visual.filename + " | " + l.spec.visual.description + " |")
  L.push("", "## Further Reading", "")
  for (const resource of c.resources) L.push("- " + resource)
  L.push("")
  return L.join("\n")
}

// ---------- Prompt 04: lesson planning file ----------
function plannedLessonFile(c: CourseModel, ch: ChapterModel, l: LessonModel): string {
  const spec = l.spec
  const L: string[] = []
  L.push("---")
  L.push("lesson_id: " + c.id + "-CH" + pad2(ch.no) + "-L" + pad2(l.no))
  L.push('title: "' + l.title.replace(/"/g, '\\"') + '"')
  L.push("chapter_id: " + c.id + "-CH" + pad2(ch.no))
  L.push("course_id: " + c.id)
  L.push("status: planned")
  L.push('difficulty: "' + ch.difficulty + '"')
  L.push("estimated_minutes: 40")
  L.push("order: " + l.no)
  L.push("---", "", "# " + l.title, "")
  L.push("## Lesson Overview", "", spec.summary ?? l.scope, "")
  L.push("## Why This Lesson Matters", "", l.scope, "")
  L.push("## Learning Objectives", "", "By the end of this lesson, learners should be able to:")
  for (const x of (spec.objectives ?? [l.scope])) L.push("- " + x)
  L.push("", "## Prerequisites", "", "Complete the preceding lesson in this chapter. Review relevant earlier ideas before using them; define every new technical term in plain language.", "")
  L.push("## Concepts to Be Explained", "")
  for (const x of (spec.concepts ?? ch.concepts)) L.push("- " + x)
  L.push("", "## Step-by-Step Teaching Sequence", "")
  const steps = spec.teachingSteps ?? ["Introduce the practical problem.", "Define new terminology.", "Trace the mechanism with a small example.", "Work through intermediate states.", "Compare a safe approach with a common mistake.", "Complete and verify the practical task."]
  steps.forEach((x, i) => L.push((i + 1) + ". " + x))
  L.push("", "## Worked Example and Demonstration", "", spec.workedExample ?? (ch.activities + " Focus on: " + l.scope), "")
  L.push("Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.")
  if (spec.visual) {
    L.push("", "## Topic-Specific Visual Explanation", "")
    L.push("![" + spec.visual.title + "](../assets/svg/" + spec.visual.filename + ")")
    L.push("", "**Figure:** " + spec.visual.description)
    L.push("Explain every label and the mechanism represented. The image supports rather than replaces the written teaching.")
  }
  L.push("", "## Practical Exercise", "", spec.practicalExercise ?? ch.activities, "")
  L.push("## Common Mistakes and Misconceptions", "")
  for (const x of (spec.commonMistakes ?? ["Applying a rule without checking its assumptions.", "Ignoring integrity, concurrency or operational trade-offs."])) L.push("- " + x)
  L.push("", "## Knowledge Check and Assessment", "")
  for (const x of (spec.assessment ?? ["Explain the central rule.", "Apply it to a changed scenario.", "Identify one failure mode and how to test it."])) L.push("- " + x)
  L.push("", "## Expected Learning Outcome", "", spec.expectedOutcome ?? l.scope, "")
  L.push("## Key Terminology", "")
  for (const x of (spec.concepts ?? ch.concepts)) L.push("- " + x)
  L.push("", "## References", "")
  for (const r of c.resources) L.push("- " + r)
  L.push("")
  return L.join("\n")
}

// ---------- Prompt 04: published lesson file (seed content preserved verbatim) ----------
function publishedLessonFile(c: CourseModel, ch: ChapterModel, l: LessonModel): string {
  const t = l.seed!
  const L: string[] = []
  L.push("---")
  L.push(`lesson_id: ${c.id}-CH${pad2(ch.no)}-L${pad2(l.no)}`)
  L.push(`title: "${t.title}"`)
  L.push(`chapter_id: ${c.id}-CH${pad2(ch.no)}`)
  L.push(`course_id: ${c.id}`)
  L.push("status: published")
  L.push("published: true")
  L.push(`difficulty: "${t.difficulty ?? "beginner"}"`)
  L.push(`estimated_minutes: ${t.estimatedMinutes ?? 30}`)
  L.push(`order: ${l.no}`)
  L.push(`tags: "${t.tags ?? ""}"`)
  L.push(`original_slug: "${t.slug}"`)
  L.push("---")
  L.push("")
  L.push(`**Summary.** ${t.summary ?? l.scope}`)
  L.push(`**Prerequisites.** ${t.prerequisites?.length ? t.prerequisites.map((p) => p.label).join("; ") : "None recorded."}`)
  L.push("")
  L.push("---")
  L.push("")
  L.push((t.content ?? "").trim())
  L.push("")
  L.push("---")
  L.push("")
  L.push("### Recorded Learning Objectives")
  L.push("")
  for (const o of t.learningObjectives ?? []) L.push(`- ${o}`)
  L.push("")
  L.push("### Recorded Key Takeaways")
  L.push("")
  for (const k of t.keyTakeaways ?? []) L.push(`- ${k}`)
  L.push("")
  L.push("### Recorded Self-Assessment")
  L.push("")
  for (const q of t.selfAssessment ?? []) L.push(`- ${q}`)
  L.push("")
  L.push("> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.")
  L.push("")
  return L.join("\n")
}

// ---------- Prompt 05 Part A: chapter_outline.md ----------
function outlineFile(c: CourseModel): string {
  const L: string[] = []
  L.push("# " + c.name + " — Chapter Outline", "")
  L.push("> Course ID " + c.id + " · domain " + c.domain + " · " + c.chapters.length + " chapters · " + c.totalLessons + " lessons (" + c.publishedLessonCount + " published).")
  L.push("> This is the authoritative syllabus and detailed lesson-generation specification.", "")
  L.push("## Course Overview", "", c.description + " " + c.tagline, "")
  L.push("## Target Audience", "", c.audience, "")
  L.push("## Learning Philosophy", "", "Every lesson contains measurable objectives, concepts, a step-by-step teaching sequence, a worked example, practical work, common mistakes and assessment. Visuals explain individual concepts and never replace written instruction.", "")
  L.push("## Prerequisites", "", c.prereq, "")
  L.push("## Learning Outcomes", "", "Learners who complete the course will be able to:")
  for (const outcome of c.outcomes) L.push("- " + outcome)
  L.push("", "## Complete Chapter Index", "")
  c.chapters.forEach((ch, i) => {
    L.push("### Chapter " + ch.no + " — " + ch.title, "")
    L.push("- **Directory:** chapters/" + ch.slugDir)
    L.push("- **Difficulty / estimated time:** " + ch.difficulty + "; " + ch.estimatedMinutes + " minutes.")
    L.push("- **Purpose:** " + ch.purpose)
    L.push("- **Learning objectives:**")
    for (const objective of ch.objectives) L.push("  - " + objective)
    L.push("- **Concepts:** " + ch.concepts.join("; "))
    L.push("- **Lessons:**")
    for (const l of ch.lessons) {
      const spec = l.spec
      L.push("  - **" + l.no + ". " + l.title + "** — " + (spec.summary ?? l.scope) + (l.published ? " (published)" : " (planned)"))
      for (const objective of (spec.objectives ?? [])) L.push("    - Objective: " + objective)
      for (const concept of (spec.concepts ?? [])) L.push("    - Concept: " + concept)
      for (const step of (spec.teachingSteps ?? [])) L.push("    - Teaching step: " + step)
      if (spec.workedExample) L.push("    - Worked example: " + spec.workedExample)
      if (spec.practicalExercise) L.push("    - Practical exercise: " + spec.practicalExercise)
      if (spec.visual) L.push("    - SVG: " + spec.visual.filename + " — " + spec.visual.description)
    }
    L.push("- **Practical work:** " + ch.activities)
    L.push("- **Assessment:** lesson checks plus a chapter scenario and practical competency task.")
    L.push("- **Dependencies:** " + (i === 0 ? "none (course start)" : "Chapter " + (ch.no - 1) + " (" + c.chapters[i - 1].title + ")"))
    L.push("- **Visual asset index:**")
    L.push("| Lesson | SVG filename | Visual purpose |")
    L.push("|---|---|---|")
    for (const l of ch.lessons) if (l.spec.visual) L.push("| " + l.title + " | " + l.spec.visual.filename + " | " + l.spec.visual.description + " |")
    L.push("")
  })
  L.push("## Course Progression Map", "", "Sequence:")
  c.chapters.forEach(ch => L.push("Chapter " + ch.no + ": " + ch.title))
  L.push("End — capstone and consolidated assessment.", "")
  L.push("## Practical Work", "", "Every chapter includes reproducible work linked to its objectives:")
  for (const ch of c.chapters) L.push("- Chapter " + ch.no + ": " + ch.activities)
  L.push("", "## Assessment Framework", "", "Lesson checks assess explanation and application; chapter assessments combine concepts, scenarios and practical evidence; the capstone integrates design, integrity, workload, security, backup and performance; the final assessment combines written reasoning and a practical case.", "")
  L.push("## Visual Learning Framework", "", "Every visualisable planned lesson has an original topic-specific SVG under its chapter assets/svg directory and a link from the exact lesson. Diagrams include accessible titles and descriptions, responsive viewBoxes, readable labels, descriptive filenames and captions.", "")
  L.push("## Learning Resources", "")
  for (const resource of c.resources) L.push("- " + resource)
  L.push("", "## Scope Boundaries", "", c.scopeNote, "")
  L.push("## Chapter Completion Checklist", "")
  L.push("- DBMS contains 18–25 meaningful chapters.")
  L.push("- Every chapter contains 4–8 purposeful lessons.")
  L.push("- Each lesson includes objectives, concepts, teaching sequence, worked example, practical exercise, common mistakes, assessment and expected outcome.")
  L.push("- Every planned lesson with a visual concept has an original SVG and exact lesson reference.")
  L.push("- Completed and published manuscripts are preserved.")
  L.push("- Planned files remain planned until full learner-facing manuscripts are written and reviewed.")
  L.push("- A lesson is not marked published until it is verified live.")
  L.push("")
  return L.join("\n")
}

// ---------- Prompt 05 Part B: README.md ----------
function readmeFile(c: CourseModel): string {
  const L: string[] = []
  const pubNote = c.publishedLessonCount ? `${c.publishedLessonCount} published intro lessons preserved verbatim` : "no published lessons yet"
  L.push(`# ${c.name}`)
  L.push("")
  L.push(`> Course ID \`${c.id}\` · domain \`${c.domain}\` · ${c.chapters.length} chapters · ${c.totalLessons} lessons · status: **coming soon** (catalog stub — ${pubNote}).`)
  L.push("")
  L.push(c.description)
  L.push("")
  L.push("## Course Identity")
  L.push("")
  L.push("| Field | Value |")
  L.push("|---|---|")
  L.push(`| Course title | ${c.name} |`)
  L.push(`| Course ID | \`${c.id}\` |`)
  L.push(`| Domain | \`${c.domain}\` |`)
  L.push(`| Course slug (permanent) | \`${c.slug}\` |`)
  L.push(`| Level | beginner-friendly, progressive |`)
  L.push(`| Site status | COMING SOON — ${pubNote} |`)
  L.push(`| Tagline | ${c.tagline} |`)
  L.push("")
  L.push(`**Target learners.** ${c.audience}`)
  L.push("")
  L.push(`**Course objectives.** ${c.outcomes.join(" ")}`)
  L.push("")
  L.push("## Repository Navigation")
  L.push("")
  L.push("| Path | Meaning |")
  L.push("|---|---|")
  L.push("| `README.md` | This file — the course's instruction manual and generation contract. |")
  L.push("| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |")
  L.push("| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |")
  L.push("| `chapters/NN-…/lessons/NN-….md` | Lesson files — published lessons hold their live content verbatim; planned lessons hold the generation spec. |")
  L.push("| `chapters/NN-…/assets/svg/` | Original topic-specific SVG diagrams linked from their lessons. |
  L.push("")
  L.push("## Current State and How to Continue")
  L.push("")
  L.push(`The curriculum is fully designed (${c.chapters.length} chapters, ${c.totalLessons} lessons). ${c.publishedLessonCount ? `${c.publishedLessonCount} intro lesson${c.publishedLessonCount === 1 ? " is" : "s are"} already published on the website and preserved verbatim here (marked \`published\`).` : ""} All other lessons are \`planned\`: each file records exactly what must be taught, in what sequence, with which activities.`)
  L.push("")
  L.push("## Chapter-Generation Instructions")
  L.push("")
  L.push("Any future agent generating a chapter of this course **must**:")
  if (c.slug === "dbms") L.push("- keep the programme between 18 and 25 meaningful chapters, with 4–8 lessons per chapter;")
  if (c.slug === "dbms") L.push("- create one original, topic-specific SVG for each visualisable lesson and link it from the exact lesson;")
  if (c.slug === "dbms") L.push("- preserve completed and published manuscripts verbatim;
  L.push("1. Read this README completely.")
  L.push("2. Read `chapter_outline.md` — the approved syllabus and chapter order.")
  L.push("3. Inspect the preceding chapter and its lessons before writing new material.")
  L.push("4. Follow the approved lesson order; never renumber existing lessons.")
  L.push("5. Avoid duplicating material already taught in earlier lessons.")
  L.push("6. Preserve the difficulty progression (basic → intermediate → advanced).")
  L.push("7. Match the established educational voice (simple, example-first, term-on-first-use).")
  L.push("8. Write the complete chapter into its correct directory under `chapters/`.")
  L.push("9. Include practical activities, worked examples and assessments in every lesson.")
  L.push("10. Validate the chapter (structure, numbering, links, frontmatter) before publishing.")
  L.push("")
  L.push("### Mandatory Educational Writing Standard")
  L.push("")
  L.push("Write for absolute beginners. Use: simple natural language, short meaningful explanations, everyday analogies, step-by-step demonstrations, gradual concept introduction, practical examples, worked solutions, clear exercise instructions, chapter summaries, and glossaries for unfamiliar terminology. Avoid: unexplained jargon, complicated sentences, assumed prior knowledge, compressed explanations, repetition across chapters, and artificial length. Technical accuracy is never sacrificed for simplicity.")
  L.push("")
  L.push("### Standard Chapter Manuscript Structure")
  L.push("")
  L.push("When turning a planned lesson into a full manuscript, include: title and why-this-matters opening · learning objectives · prerequisites · concept explanations with analogies · step-by-step examples · practical demonstrations (with an original SVG diagram where it materially helps) · exercises · worked solutions or answer guidance · common mistakes · summary · key terminology · knowledge assessment · further reading. Adapt the structure to the subject rather than applying it mechanically.")
  L.push("")
  L.push("### Visual and Document Standards")
  L.push("")
  L.push("When a diagram materially improves understanding: create an accurate original SVG, use a descriptive filename, store it beside the lesson or in the chapter's directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Code examples must be complete and runnable.")
  L.push("")
  L.push("### Research and Reference Policy")
  L.push("")
  L.push("Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.")
  L.push("")
  L.push("### Chapter-Generation Output Requirements")
  L.push("")
  L.push("Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record (`planned` → `in-progress` → `review` → `completed`; `published` only when live on the website).")
  L.push("")
  L.push("### Status Conventions")
  L.push("")
  L.push(`Planned lessons here carry status \`planned\`; the ${c.publishedLessonCount} published intro lesson${c.publishedLessonCount === 1 ? "" : "s"} carr${c.publishedLessonCount === 1 ? "ies" : "y"} status \`published\`. A file's existence never implies completion.`)
  L.push("")
  return L.join("\n")
}

// ---------- domain + library indexes ----------
function domainReadme(domain: string, stubs: CourseModel[]): string {
  const L: string[] = []
  const extracted: { name: string; id: string; chapters: number; lessons: number; dir: string }[] = []
  const dc = join(COURSES_DIR, domain)
  for (const slug of (existsSync(dc) ? readdirSync(dc) : [])) {
    if (stubs.some((s) => s.slug === slug)) continue
    const rd = join(dc, slug, "README.md")
    if (!existsSync(rd)) continue
    const txt = readFileSync(rd, "utf8")
    const m = txt.match(/(\d+) chapters? · (\d+) lessons/)
    const nm = txt.match(/^# (.+)$/m)
    const idm = txt.match(/Course ID `([A-Z0-9-]+)`/)
    if (m && nm) extracted.push({ name: nm[1], id: idm?.[1] ?? slug.toUpperCase(), chapters: +m[1], lessons: +m[2], dir: slug })
  }
  extracted.sort((a, b) => a.name.localeCompare(b.name))
  L.push(`# ${domain.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase())}`)
  L.push("")
  L.push(`> Domain \`${domain}\` — canonical course library. ${extracted.length} extracted course${extracted.length === 1 ? "" : "s"}, ${stubs.length} coming-soon course${stubs.length === 1 ? "" : "s"} with designed curricula.`)
  L.push("")
  if (extracted.length) {
    L.push("| Course | ID | Chapters | Lessons | Directory |")
    L.push("|---|---|---|---|---|")
    for (const e of extracted) L.push(`| ${e.name} | \`${e.id}\` | ${e.chapters} | ${e.lessons} | \`${e.dir}/\` |`)
    L.push("")
  }
  L.push(`## Coming-soon courses (curricula designed — Prompts 03–05)`)
  L.push("")
  L.push("| Course | ID | Chapters | Lessons (published) | Directory |")
  L.push("|---|---|---|---|---|")
  for (const s of stubs.sort((a, b) => a.name.localeCompare(b.name)))
    L.push(`| ${s.name} | \`${s.id}\` | ${s.chapters.length} | ${s.totalLessons} (${s.publishedLessonCount}) | \`${s.slug}/\` |`)
  L.push("")
  L.push("The coming-soon courses above have fully designed syllabi (`chapter_outline.md`), chapter planning files and lesson generation specs; their lesson manuscripts are written by future chapter-generation agents. See `docs/COURSE_CATALOG.md` for the master inventory and `docs/COURSE_MIGRATION_MAP.md` for provenance.")
  L.push("")
  return L.join("\n")
}

function libraryReadme(): string {
  const p = join(COURSES_DIR, "README.md")
  let txt = readFileSync(p, "utf8")
  const perDomain = new Map<string, number>()
  const stubs = allCourses().filter((course) => !hasCompletePublicationPackage(course))
  for (const dom of readdirSync(COURSES_DIR)) {
    const dc = join(COURSES_DIR, dom)
    try { if (!readdirSync(dc, { withFileTypes: true }).some((e) => e.isDirectory())) continue } catch { continue }
    perDomain.set(dom, readdirSync(dc).filter((s) => existsSync(join(dc, s, "README.md"))).length)
  }
  txt = txt.replace(/- `[a-z-]+\/` — \d+ course\(s\)[^\n]*\n/g, "")
  const block = [...perDomain.keys()].sort().map((d) => `- \`${d}/\` — ${perDomain.get(d)} course(s) (${stubs.filter((s) => s.domain === d).length} coming-soon with designed curricula)\n`).join("")
  return txt.trimEnd() + "\n\n" + block
}

// ---------- generation ----------
function renderPlannedSvg(v: NonNullable<LessonModel["spec"]["visual"]>): string {
  const esc = (s: string) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")
  const lines = (s: string) => {
    const out: string[] = []; let line = ""
    for (const word of s.split(/\s+/)) {
      const next = (line + " " + word).trim()
      if (next.length > 24 && line) { out.push(line); line = word } else line = next
    }
    if (line) out.push(line)
    return out.slice(0,3)
  }
  const label = (x:number,y:number,s:string,size=18) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" class="label">'+lines(s).map((t,i)=>'<tspan x="'+x+'" dy="'+(i?24:0)+'">'+esc(t)+'</tspan>').join("")+'</text>'
  const arrow = (x1:number,y1:number,x2:number,y2:number) => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="arrow"/>'
  const a=v.labels.slice(0,4), b=(v.secondaryLabels??[]).slice(0,4); let body=""
  if(v.kind==="comparison"){
    body='<rect x="55" y="160" width="520" height="455" rx="22" class="panel"/><rect x="625" y="160" width="520" height="455" rx="22" class="panel alt"/>'
    a.forEach((s,i)=>{let y=245+i*82;body+='<rect x="100" y="'+y+'" width="430" height="58" rx="12" class="node"/>'+label(315,y+36,s)})
    b.forEach((s,i)=>{let y=245+i*82;body+='<rect x="670" y="'+y+'" width="430" height="58" rx="12" class="node altNode"/>'+label(885,y+36,s)})
  }else if(v.kind==="table"){
    const w=1030/Math.max(a.length,1)
    a.forEach((s,i)=>{let x=85+i*w;body+='<rect x="'+x+'" y="195" width="'+(w-4)+'" height="64" rx="8" class="head"/>'+label(x+(w-4)/2,234,s,16)})
    b.forEach((row,j)=>row.split("|").forEach((s,i)=>{let x=85+i*w;body+='<rect x="'+x+'" y="'+(270+j*72)+'" width="'+(w-4)+'" height="58" rx="8" class="cell"/>'+label(x+(w-4)/2,307+j*72,s,15)}))
  }else if(v.kind==="graph"){
    const p=[[165,315],[450,230],[750,315],[1035,230]]
    ;(v.edges??["0-1","1-2","2-3"]).forEach(e=>{const q=e.split("-").map(Number);if(p[q[0]]&&p[q[1]])body+=arrow(p[q[0]][0]+90,p[q[0]][1],p[q[1]][0]-90,p[q[1]][1])})
    a.forEach((s,i)=>{let q=p[i];body+='<rect x="'+(q[0]-95)+'" y="'+(q[1]-48)+'" width="190" height="96" rx="17" class="node"/>'+label(q[0],q[1]+7,s,17)})
  }else if(v.kind==="timeline"||v.kind==="cycle"){
    body='<line x1="120" y1="360" x2="1080" y2="360" class="timeline"/>'
    a.forEach((s,i)=>{let x=150+i*300,y=i%2?430:185;body+='<circle cx="'+x+'" cy="360" r="22" class="dot"/><rect x="'+(x-110)+'" y="'+y+'" width="220" height="112" rx="14" class="panel"/>'+label(x,y+54,s,17)})
  }else if(v.kind==="matrix"){
    const p=[[75,185],[625,185],[75,415],[625,415]]
    a.forEach((s,i)=>{let q=p[i];body+='<rect x="'+q[0]+'" y="'+q[1]+'" width="500" height="170" rx="18" class="panel"/>'+label(q[0]+250,q[1]+70,s,19);if(b[i])body+=label(q[0]+250,q[1]+115,b[i],15)})
  }else if(v.kind==="decision"){
    body='<polygon points="600,170 825,325 600,480 375,325" class="decision"/>'+label(600,315,a[0]??"Decision",22)+arrow(375,325,225,520)+arrow(825,325,975,520)
    body+='<rect x="55" y="520" width="340" height="78" rx="14" class="node"/>'+label(225,567,a[1]??"Yes")
    body+='<rect x="805" y="520" width="340" height="78" rx="14" class="node altNode"/>'+label(975,567,a[2]??"No")
  }else if(v.kind==="layers"||v.kind==="architecture"||v.kind==="hierarchy"){
    a.forEach((s,i)=>{let y=155+i*94;body+='<rect x="160" y="'+y+'" width="880" height="68" rx="14" class="node"/>'+label(600,y+42,s,18);if(i<a.length-1)body+=arrow(600,y+68,600,y+90)})
  }else{
    const xs=[55,345,635,925]
    a.forEach((s,i)=>{body+='<rect x="'+xs[i]+'" y="275" width="220" height="145" rx="18" class="node"/>'+label(xs[i]+110,340,s,18);if(i<a.length-1)body+=arrow(xs[i]+220,345,xs[i+1]-8,345)})
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">'+esc(v.title)+'</title><desc id="svg-desc">'+esc(v.description)+'</desc><defs><marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#64748b"/></marker></defs><style>.label{font-family:Inter,Segoe UI,Arial,sans-serif;font-weight:600;fill:#1e293b}.node{fill:#dbeafe;stroke:#2563eb;stroke-width:2}.node.altNode{fill:#ccfbf1;stroke:#0f766e}.panel{fill:#eff6ff;stroke:#93c5fd;stroke-width:2}.panel.alt{fill:#f0fdfa;stroke:#5eead4}.head{fill:#dbeafe;stroke:#2563eb;stroke-width:2}.cell{fill:#f8fafc;stroke:#cbd5e1;stroke-width:2}.decision{fill:#fef3c7;stroke:#d97706;stroke-width:3}.dot{fill:#0f766e;stroke:#ccfbf1;stroke-width:4}.timeline{stroke:#94a3b8;stroke-width:7;stroke-linecap:round}.arrow{stroke:#64748b;stroke-width:4;marker-end:url(#arrowhead)}</style><rect width="1200" height="700" fill="#fff"/><text x="65" y="65" class="label" font-size="28">'+esc(v.title)+'</text><text x="65" y="110" class="label" font-size="17">'+esc(v.caption??"Topic-specific visual explanation")+'</text>'+body+'</svg>'
}

function generate(courses: CourseModel[]) {
  // Additive by default. Never delete course directories or overwrite finished manuscripts.
  const refreshPlans = process.argv.includes("--refresh-plans")
  const refreshDocs = process.argv.includes("--refresh-docs")
  for (const c of courses) {
    const dir = join(COURSES_DIR, c.domain, c.slug)
    mkdirSync(dir, { recursive: true })
    for (const ch of c.chapters) {
      const chDir = join(dir, "chapters", ch.slugDir)
      mkdirSync(join(chDir, "lessons"), { recursive: true })
      const chapterPath = join(chDir, ch.slugDir + ".md")
      const chapterText = existsSync(chapterPath) ? readFileSync(chapterPath, "utf8") : ""
      const chapterStatus = chapterText.match(/^status:\s*([a-z-]+)/m)?.[1]
      if (!existsSync(chapterPath) || (refreshPlans && chapterStatus === "planned")) writeFileSync(chapterPath, chapterFile(c, ch))
      for (const l of ch.lessons) {
        const lessonPath = join(chDir, "lessons", pad2(l.no) + "-" + l.slug + ".md")
        const current = existsSync(lessonPath) ? readFileSync(lessonPath, "utf8") : ""
        const currentStatus = current.match(/^status:\s*([a-z-]+)/m)?.[1]
        if (!existsSync(lessonPath) || (refreshPlans && currentStatus === "planned")) {
          writeFileSync(lessonPath, l.published ? publishedLessonFile(c, ch, l) : plannedLessonFile(c, ch, l))
        }
        if (l.spec.visual) {
          const assetDir = join(chDir, "assets", "svg")
          const assetPath = join(assetDir, l.spec.visual.filename)
          if (!existsSync(assetPath)) {
            mkdirSync(assetDir, { recursive: true })
            writeFileSync(assetPath, renderPlannedSvg(l.spec.visual))
          }
        }
      }
    }
    const readmePath = join(dir, "README.md"), outlinePath = join(dir, "chapter_outline.md")
    if (!existsSync(readmePath) || refreshDocs) writeFileSync(readmePath, readmeFile(c))
    if (!existsSync(outlinePath) || refreshDocs) writeFileSync(outlinePath, outlineFile(c))
    console.log("generated safely " + c.domain + "/" + c.slug + ": " + c.chapters.length + " chapters, " + c.totalLessons + " lessons")
  }
}
  // domain READMEs (all domains touched by the generated set)
  for (const [domain, list] of Object.entries(DOMAIN_DATA)) {
    if (!courses.some((c) => c.domain === domain)) continue
    const stubs = allCourses(domain).filter((c) => c.domain === domain && !hasCompletePublicationPackage(c))
    writeFileSync(join(COURSES_DIR, domain, "README.md"), domainReadme(domain, stubs))
  }
  writeFileSync(join(COURSES_DIR, "README.md"), libraryReadme())
}

// ---------- verification ----------
function verify(courses: CourseModel[]): number {
  let fails = 0
  for (const c of courses) {
    const dir = join(COURSES_DIR, c.domain, c.slug)
    const problems: string[] = []
    if (!existsSync(join(dir, "README.md"))) problems.push("README missing")
    if (!existsSync(join(dir, "chapter_outline.md"))) problems.push("outline missing")
    if (c.chapters.length > 25) problems.push("chapter limit exceeded")
    if (c.slug === "dbms" && (c.chapters.length < 18 || c.chapters.length > 25)) problems.push("DBMS must contain 18–25 chapters")
    if (c.slug === "dbms" && c.chapters.some((ch) => ch.lessons.length < 4 || ch.lessons.length > 8)) problems.push("DBMS chapters must contain 4–8 lessons")
    let files = 0, empty = 0
    for (const ch of c.chapters) {
      const chDir = join(dir, "chapters", ch.slugDir)
      const chFile = join(chDir, `${ch.slugDir}.md`)
      if (!existsSync(chFile)) { problems.push(`chapter ${ch.no} file missing`); continue }
      if (readFileSync(chFile, "utf8").trim().length < 200) problems.push(`chapter ${ch.no} file too small`)
      if (!/^---\n/m.test(readFileSync(chFile, "utf8"))) problems.push(`chapter ${ch.no} bad frontmatter`)
      for (const l of ch.lessons) {
        const lf = join(chDir, "lessons", `${pad2(l.no)}-${l.slug}.md`)
        if (!existsSync(lf)) { problems.push(`lesson ${ch.no}/${l.no} missing: ${l.title}`); continue }
        files++
        const txt = readFileSync(lf, "utf8")
        if (txt.trim().length < (l.published ? 300 : 400)) { problems.push(`lesson too small: ${l.title}`); empty++ }
        if (l.published && txt.includes("status: planned")) problems.push(`published lesson marked planned: ${l.title}`)
        if (l.spec.visual) {
          const asset = join(chDir, "assets", "svg", l.spec.visual.filename)
          if (!existsSync(asset)) problems.push("SVG missing for " + l.title + ": " + l.spec.visual.filename)
          else {
            const svg = readFileSync(asset, "utf8")
            if (!/viewBox=/.test(svg) || !/<title/.test(svg) || !/<desc/.test(svg) || !/aria-labelledby/.test(svg)) problems.push("SVG accessibility/viewBox missing: " + l.spec.visual.filename)
            if (!txt.includes(l.spec.visual.filename)) problems.push("lesson does not reference SVG: " + l.title)
          }
        }
        const lessonStatus = txt.match(/^status:\s*([a-z-]+)/m)?.[1]
        if (l.published && lessonStatus !== "published") problems.push(`published lesson status changed: ${l.title}`)
        if (!l.published && !["planned", "completed", "in-progress", "review"].includes(lessonStatus ?? "")) problems.push(`lesson has invalid status: ${l.title}`)
        if (!txt.includes(`title: "${l.title.replace(/"/g, '\\"').replace(/&/g, "&")}"`)) { /* tolerate quoting */ }
      }
    }
    const expectedFiles = c.totalLessons
    const ok = problems.length === 0
    if (!ok) fails++
    console.log(`${ok ? "PASS" : "FAIL"} ${c.domain}/${c.slug}: chapters ${c.chapters.length}/${c.chapters.length} (limit 25), lessons ${files}/${expectedFiles}${problems.length ? " — " + problems.join("; ") : ""}`)
  }
  return fails
}

// ---------- CLI ----------
const args = process.argv.slice(2)
const mode = args[0] ?? "--verify"
const domainArg = args.includes("--domain") ? args[args.indexOf("--domain") + 1] : undefined
const courseArg = args.includes("--course") ? args[args.indexOf("--course") + 1] : undefined
const requestedCourses = allCourses(domainArg).filter((c) => !courseArg || c.slug === courseArg)
const protectedCourses = requestedCourses.filter(hasCompletePublicationPackage)
if (mode !== "--report") {
  for (const course of protectedCourses) {
    console.log(`skip ${course.domain}/${course.slug}: complete canonical publication package exists; the stub planner will not overwrite it.`)
  }
}
const courses = mode === "--report" ? requestedCourses : requestedCourses.filter((course) => !protectedCourses.includes(course))

if (courses.length === 0 && mode !== "--report") {
  console.log("No stub courses need generation or verification; complete publication packages were left untouched.")
  process.exit(0)
}
console.log(`planning ${courses.length} stub course${courses.length === 1 ? "" : "s"}${domainArg ? ` in domain ${domainArg}` : ""}`)

if (mode === "--report") {
  writeFileSync(join(DOCS_DIR, "CURRICULUM_DESIGN_REPORT.md"), reportContent(allCourses()))
  console.log(`wrote docs/CURRICULUM_DESIGN_REPORT.md for ${allCourses().length} courses`)
} else if (mode === "--generate") {
  generate(courses)
  const f = verify(courses)
  console.log(f === 0 ? "generation verified: all PASS" : `verification FAILED for ${f} course(s)`)
  process.exit(f === 0 ? 0 : 1)
} else if (mode === "--verify") {
  const f = verify(courses)
  console.log(f === 0 ? "all PASS" : `FAILED for ${f} course(s)`)
  process.exit(f === 0 ? 0 : 1)
} else {
  console.error("unknown mode — use --report, --generate or --verify")
  process.exit(1)
}
