/**
 * scripts/seed-course-outlines.ts — publish the designed chapter structure of
 * the coming-soon catalog stubs to the website database as a live preview.
 *
 * What "outline preview" means:
 *   For every professionally designed coming-soon course (source of truth:
 *   tools/courses/curricula/*.ts), this script publishes the full chapter and
 *   lesson structure — real chapter titles, real lesson titles, each planned
 *   lesson's objective — but NOT the full educational manuscripts. Each
 *   planned lesson gets a short, honest "coming soon" page instead. Already
 *   published intro lessons are preserved verbatim and are never rewritten.
 *
 * Per designed course the script:
 *   1. Creates or refreshes one module per designed chapter:
 *      slug "chapter-01"…, title "Chapter N — <Chapter Title>",
 *      summary = the chapter's purpose, difficulty following the same
 *      progression curve as tools/courses/plan-stub-courses.ts.
 *   2. Moves each already-published intro lesson into the module of the
 *      chapter it belongs to (updates moduleId + order ONLY — content, slug,
 *      quizzes and progress records are never touched).
 *   3. Upserts a "preview" tutorial for every planned lesson: the real lesson
 *      title, its objective sentence, and an honest coming-soon note.
 *   4. Deletes the superseded stub modules (e.g. "fundamentals") once they
 *      are empty, so each course page shows one clean, ordered chapter list.
 *
 * Idempotent and self-healing:
 *   Safe to re-run at any time. If prisma/seed.ts (base catalog) is re-run
 *   afterwards it re-creates the old stub modules and re-points the published
 *   lessons at them; running this script again restores the chapter outline.
 *   Fresh-database run order:
 *
 *     bun run db:seed            # 1. base catalog (domains, subjects, intro lessons)
 *     bun run db:seed:courses    # 2. complete courses from content/
 *     bun run db:seed:outlines   # 3. this script — chapter previews for stubs
 *
 * Usage:
 *   bun scripts/seed-course-outlines.ts                 # seed all designed stubs
 *   bun scripts/seed-course-outlines.ts --only sql,devops
 *   bun scripts/seed-course-outlines.ts --dry-run       # plan + safety checks, no writes
 *   bun scripts/seed-course-outlines.ts --verify        # audit the seeded structure
 *
 * Database support:
 *   - PostgreSQL (DATABASE_URL=postgresql://…) via the PrismaPg adapter,
 *     identical to the other deployment seeds — this is the production path.
 *   - Neon serverless Postgres via the PrismaNeon adapter (mirrors
 *     src/lib/db.ts) when the URL points at neon.tech.
 *   - Local SQLite (DATABASE_URL=file:…) via a plain PrismaClient, so the
 *     script can be exercised against prisma/schema.sqlite.prisma in dev.
 */

import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaNeon } from "@prisma/adapter-neon"
import { existsSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import "dotenv/config"
import { subjectsPart1 } from "../prisma/seed-subjects-1"
import { subjectsPart2 } from "../prisma/seed-subjects-2"
import { subjectsPart3 } from "../prisma/seed-subjects-3"
import { subjectsPart4 } from "../prisma/seed-subjects-4"
import type { PlannedCourse, PlannedChapter, PlannedLesson } from "../tools/courses/curricula/types"
import { artificialIntelligence } from "../tools/courses/curricula/artificial-intelligence"
import { backendSystems } from "../tools/courses/curricula/backend-systems"
import { cloudDevops } from "../tools/courses/curricula/cloud-devops"
import { computerScience } from "../tools/courses/curricula/computer-science"
import { cybersecurity } from "../tools/courses/curricula/cybersecurity"
import { dataEngineering } from "../tools/courses/curricula/data-engineering"
import { dataScience } from "../tools/courses/curricula/data-science"
import { interviewPreparation } from "../tools/courses/curricula/interview-preparation"
import { softwareEngineering } from "../tools/courses/curricula/software-engineering"
import { webDevelopment } from "../tools/courses/curricula/web-development"

// ---------------------------------------------------------------------------
// Registry of the designed curricula (single source of truth, mirrors
// tools/courses/plan-stub-courses.ts).
// ---------------------------------------------------------------------------
const DOMAIN_DESIGN: Record<string, PlannedCourse[]> = {
  "artificial-intelligence": artificialIntelligence,
  "backend-systems": backendSystems,
  "cloud-devops": cloudDevops,
  "computer-science": computerScience,
  cybersecurity,
  "data-engineering": dataEngineering,
  "data-science": dataScience,
  "interview-preparation": interviewPreparation,
  "software-engineering": softwareEngineering,
  "web-development": webDevelopment,
}

// Full canonical publication packages own their complete manuscripts. The
// outline-preview tool must never replace them with short Coming Soon pages.
const CONTENT_ROOT = resolve(import.meta.dir, "../content")
function hasCompletePublicationPackage(course: PlannedCourse): boolean {
  const domain = Object.entries(DOMAIN_DESIGN).find(([, courses]) => courses.some((item) => item.slug === course.slug))?.[0]
  if (!domain) return false
  const dir = join(CONTENT_ROOT, domain, course.slug)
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

// ---------------------------------------------------------------------------
// Published intro lessons per stub (from the base-catalog seed data — the only
// lessons of these courses that exist in the database before this script
// runs). Used to match designed lessons to existing rows by exact title and
// to prove their content is never modified.
// ---------------------------------------------------------------------------
type SeedTutorial = { slug: string; title: string; content: string }
type SeedModule = { slug: string; title: string; tutorials: SeedTutorial[] }
type SeedSubject = { slug: string; name: string; modules: SeedModule[] }

const allSeeds = [...subjectsPart1, ...subjectsPart2, ...subjectsPart3, ...subjectsPart4] as unknown as SeedSubject[]
const publishedLessonsBySlug = new Map<string, SeedTutorial[]>(
  allSeeds.map((s) => [
    s.slug,
    s.modules.flatMap((m) => m.tutorials.map((t) => ({ slug: t.slug, title: t.title, content: t.content }))),
  ])
)

// ---------------------------------------------------------------------------
// Shared helpers — identical to the plan-stub-courses conventions so slugs
// and difficulty curves agree with the courses/ library.
// ---------------------------------------------------------------------------
const pad2 = (n: number) => String(n).padStart(2, "0")
const kebab = (s: string) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const chapterModuleSlug = (chapterNo: number) => `chapter-${pad2(chapterNo)}`
const chapterModuleTitle = (chapterNo: number, title: string) => `Chapter ${chapterNo} — ${title}`
const isChapterModule = (slug: string) => /^chapter-\d{2}$/.test(slug)
const PREVIEW_MARKER = "**Coming soon**"

function difficultyFor(chapterNo: number, total: number): "beginner" | "intermediate" | "advanced" {
  const frac = chapterNo / Math.max(total, 1)
  if (frac < 0.45) return "beginner"
  if (frac < 0.85) return "intermediate"
  return "advanced"
}

/** Honest, brief "coming soon" page for a planned lesson — never a fake
 *  educational manuscript. */
function previewContent(
  courseName: string,
  chapter: PlannedChapter,
  chapterNo: number,
  lesson: PlannedLesson,
  lessonNo: number
): string {
  return `> **Coming soon** — this lesson is part of the planned ${courseName} curriculum. The full lesson is being written and will be published here.

## What this lesson will cover

${lesson.s}

## Where this lesson fits

This is lesson ${lessonNo} of ${chapter.lessons.length} in **Chapter ${chapterNo} — ${chapter.title}**. ${chapter.purpose}

## While you wait

Chapters of this course are published in order as they are completed. The lessons that are already available in this course are fully written — start reading them today, and check back here as new chapters go live.`
}

function resolveLessonSlug(title: string, used: Set<string>): string {
  let slug = kebab(title) || "lesson"
  while (used.has(slug)) slug = `${slug.replace(/-\d+$/, "")}-${used.size + 1}`
  return slug
}

// ---------------------------------------------------------------------------
// Database client — PostgreSQL (production) or SQLite (local dev).
// ---------------------------------------------------------------------------
function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? ""
  if (url.startsWith("file:")) return new PrismaClient() // local SQLite dev
  // Neon serverless Postgres — mirror the production client (src/lib/db.ts)
  // so pooled endpoints and TLS behave identically.
  if (url.startsWith("neon://") || /neon\.tech/.test(url)) {
    return new PrismaClient({ adapter: new PrismaNeon({ connectionString: url }) })
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}

const db = createClient()

// ---------------------------------------------------------------------------
// CLI arguments
// ---------------------------------------------------------------------------
const args = process.argv.slice(2)
const dryRun = args.includes("--dry-run")
const verifyOnly = args.includes("--verify")
const onlyIdx = args.indexOf("--only")
const only =
  onlyIdx !== -1
    ? (args[onlyIdx + 1] ?? "").split(",").map((s) => s.trim()).filter(Boolean)
    : null

type ExistingTutorial = { id: string; slug: string; title: string; moduleId: string | null }

// ---------------------------------------------------------------------------
// Seeding
// ---------------------------------------------------------------------------
async function seedCourse(course: PlannedCourse) {
  const subject = await db.subject.findUnique({ where: { slug: course.slug } })
  if (!subject) {
    console.log(`  ⊘ ${course.slug}: subject not in database — skipped (run bun run db:seed first)`)
    return null
  }

  const publishedList = publishedLessonsBySlug.get(course.slug) ?? []
  const publishedSlugs = new Set(publishedList.map((t) => t.slug))
  const existing = await db.tutorial.findMany({
    where: { subjectId: subject.id },
    select: { id: true, slug: true, title: true, moduleId: true, content: true },
  })
  const existingByTitle = new Map<string, typeof existing>()
  for (const t of existing) {
    const arr = existingByTitle.get(t.title) ?? []
    arr.push(t)
    existingByTitle.set(t.title, arr)
  }
  const usedSlugs = new Set(existing.map((t) => t.slug))

  let preserved = 0, previews = 0
  const total = course.chapters.length

  for (const [ci, ch] of course.chapters.entries()) {
    const chapterNo = ci + 1
    const moduleSlug = chapterModuleSlug(chapterNo)
    const difficulty = difficultyFor(chapterNo, total)
    const moduleRec = await db.module.upsert({
      where: { subjectId_slug: { subjectId: subject.id, slug: moduleSlug } },
      create: {
        subjectId: subject.id,
        slug: moduleSlug,
        title: chapterModuleTitle(chapterNo, ch.title),
        summary: ch.purpose,
        order: chapterNo,
        difficulty,
        estimatedMinutes: ch.lessons.length * 15,
      },
      update: {
        title: chapterModuleTitle(chapterNo, ch.title),
        summary: ch.purpose,
        order: chapterNo,
        difficulty,
        estimatedMinutes: ch.lessons.length * 15,
      },
    })

    for (const [li, lesson] of ch.lessons.entries()) {
      const candidates = existingByTitle.get(lesson.t) ?? []
      const preservedMatch =
        candidates.find((c) => publishedSlugs.has(c.slug)) ??
        candidates.find((c) => !c.content.includes(PREVIEW_MARKER))

      if (preservedMatch) {
        // Preserve existing authored content, not only base-catalog introductions.
        // This prevents a later outline-seed run from replacing full lesson
        // manuscripts with previews or creating duplicate lesson rows.
        await db.tutorial.update({
          where: { id: preservedMatch.id },
          data: { moduleId: moduleRec.id, order: li + 1 },
        })
        preserved++
        continue
      }
      const ours = candidates.find((c) => c.content.includes(PREVIEW_MARKER))
      const slug = ours ? ours.slug : resolveLessonSlug(lesson.t, usedSlugs)
      usedSlugs.add(slug)
      const content = previewContent(subject.name, ch, chapterNo, lesson, li + 1)
      const whereItFits = `Lesson ${li + 1} of ${ch.lessons.length} in Chapter ${chapterNo} — ${ch.title} of the ${subject.name} course.`

      await db.tutorial.upsert({
        where: { subjectId_slug: { subjectId: subject.id, slug } },
        create: {
          subjectId: subject.id,
          moduleId: moduleRec.id,
          slug,
          title: lesson.t,
          summary: lesson.s,
          content,
          difficulty,
          estimatedMinutes: 15,
          tags: course.slug,
          order: li + 1,
          published: true,
          learningObjectives: JSON.stringify([lesson.s]),
          prerequisites: "",
          whereItFits,
          keyTakeaways: "",
          selfAssessment: "",
        },
        update: {
          moduleId: moduleRec.id,
          title: lesson.t,
          summary: lesson.s,
          content,
          difficulty,
          estimatedMinutes: 15,
          tags: course.slug,
          order: li + 1,
          learningObjectives: JSON.stringify([lesson.s]),
          whereItFits,
          keyTakeaways: "",
          selfAssessment: "",
        },
      })
      previews++
    }
  }

  // Cleanup: delete superseded stub modules that no longer hold lessons.
  let deleted = 0
  const modules = await db.module.findMany({
    where: { subjectId: subject.id },
    select: { id: true, slug: true, title: true, tutorials: { select: { id: true } } },
  })
  for (const m of modules) {
    if (isChapterModule(m.slug)) continue
    if (m.tutorials.length === 0) {
      await db.module.delete({ where: { id: m.id } })
      deleted++
    } else {
      console.warn(`    ! ${course.slug}: module "${m.title}" still holds ${m.tutorials.length} lesson(s) — left untouched`)
    }
  }

  console.log(
    `  ✓ ${course.slug}: ${total} chapters, ${preserved} existing lesson(s) preserved/placed, ${previews} preview lesson(s), ${deleted} stub module(s) removed`
  )
  return { preserved, previews, chapters: total, deleted }
}

// ---------------------------------------------------------------------------
// Dry-run planning (read-only)
// ---------------------------------------------------------------------------
async function planCourse(course: PlannedCourse) {
  const subject = await db.subject.findUnique({ where: { slug: course.slug } })
  if (!subject) {
    console.log(`  ⊘ ${course.slug}: subject not in database (run bun run db:seed first)`)
    return null
  }

  const publishedList = publishedLessonsBySlug.get(course.slug) ?? []
  const publishedBySlug = new Map(publishedList.map((t) => [t.slug, t]))
  const existing = await db.tutorial.findMany({
    where: { subjectId: subject.id },
    select: { id: true, slug: true, title: true, moduleId: true, content: true },
  })
  const existingByTitle = new Map<string, typeof existing>()
  for (const t of existing) {
    const arr = existingByTitle.get(t.title) ?? []
    arr.push(t)
    existingByTitle.set(t.title, arr)
  }
  const modules = await db.module.findMany({
    where: { subjectId: subject.id },
    select: { id: true, slug: true, title: true, tutorials: { select: { id: true } } },
  })
  const moduleById = new Map(modules.map((m) => [m.id, m]))

  let move = 0, previews = 0, mismatches = 0, foreign = 0
  for (const [ci, ch] of course.chapters.entries()) {
    for (const lesson of ch.lessons) {
      const candidates = existingByTitle.get(lesson.t) ?? []
      const preservedMatch =
        candidates.find((c) => publishedBySlug.has(c.slug)) ??
        candidates.find((c) => !c.content.includes(PREVIEW_MARKER))
      if (preservedMatch) {
        const mod = preservedMatch.moduleId ? moduleById.get(preservedMatch.moduleId) : undefined
        if (!mod || mod.slug !== chapterModuleSlug(ci + 1)) move++
        const source = publishedBySlug.get(preservedMatch.slug)
        if (source && source.content !== preservedMatch.content) mismatches++
      } else if (candidates.length) {
        if (candidates.some((c) => c.content.includes(PREVIEW_MARKER))) previews++
        else foreign++
      } else {
        previews++
      }
    }
  }
  const deletable = modules.filter(
    (m) =>
      !isChapterModule(m.slug) &&
      m.tutorials.every((t) => {
        const lesson = existing.find((e) => e.id === t.id)
        return Boolean(lesson && (publishedBySlug.has(lesson.slug) || !lesson.content.includes(PREVIEW_MARKER)))
      })
  )
  const emptyStubs = modules.filter((m) => !isChapterModule(m.slug) && m.tutorials.length === 0)

  console.log(
    `  · ${course.slug}: ${course.chapters.length} chapters | ${previews} preview lesson(s) | ${move} existing lesson move(s) | ${deletable.length + emptyStubs.length} stub module(s) deletable` +
      (mismatches ? ` | ⚠ ${mismatches} legacy published lesson(s) differ from base seed content` : "") +
      (foreign ? ` | ⚠ ${foreign} unrecognized lesson(s) with matching title — will be skipped` : "")
  )
  return { previews, move, mismatches, foreign }
}

// ---------------------------------------------------------------------------
// Verify — audit the seeded outline against the design + content preservation.
// ---------------------------------------------------------------------------
async function verifyCourse(course: PlannedCourse): Promise<string[]> {
  const problems: string[] = []
  const subject = await db.subject.findUnique({ where: { slug: course.slug } })
  if (!subject) return [`${course.slug}: subject missing from database`]

  const publishedList = publishedLessonsBySlug.get(course.slug) ?? []
  const publishedByTitle = new Map(publishedList.map((t) => [t.title, t]))

  const modules = await db.module.findMany({
    where: { subjectId: subject.id },
    select: {
      slug: true, title: true, order: true,
      tutorials: { select: { slug: true, title: true, order: true, content: true } },
    },
    orderBy: { order: "asc" },
  })

  if (modules.length !== course.chapters.length)
    problems.push(`${course.slug}: ${modules.length} modules in database, expected ${course.chapters.length}`)

  for (const [ci, ch] of course.chapters.entries()) {
    const m = modules.find((x) => x.slug === chapterModuleSlug(ci + 1))
    if (!m) {
      problems.push(`${course.slug}: missing module ${chapterModuleSlug(ci + 1)}`)
      continue
    }
    if (m.title !== chapterModuleTitle(ci + 1, ch.title))
      problems.push(`${course.slug}: module ${m.slug} title "${m.title}" does not match the design`)
    if (m.tutorials.length !== ch.lessons.length)
      problems.push(`${course.slug}: module ${m.slug} holds ${m.tutorials.length} lessons, expected ${ch.lessons.length}`)

    const sorted = [...m.tutorials].sort((a, b) => a.order - b.order)
    for (const [li, lesson] of ch.lessons.entries()) {
      const t = sorted[li]
      if (!t) { problems.push(`${course.slug}: ${m.slug} lesson ${li + 1} missing`); continue }
      if (t.title !== lesson.t)
        problems.push(`${course.slug}: ${m.slug} position ${li + 1} is "${t.title}", expected "${lesson.t}"`)
      const published = publishedByTitle.get(lesson.t)
      if (published) {
        if (t.content !== published.content)
          problems.push(`${course.slug}: PUBLISHED lesson "${lesson.t}" — content was modified!`)
        if (t.slug !== published.slug)
          problems.push(`${course.slug}: published lesson "${lesson.t}" slug changed (${t.slug} ≠ ${published.slug})`)
      } else if (!t.content.trim()) {
        problems.push(`${course.slug}: lesson "${lesson.t}" has empty content`)
      }
    }
  }

  for (const m of modules) {
    if (isChapterModule(m.slug)) continue
    if (m.tutorials.length === 0) problems.push(`${course.slug}: leftover empty stub module "${m.title}"`)
    else problems.push(`${course.slug}: leftover stub module "${m.title}" still holds ${m.tutorials.length} lesson(s)`)
  }
  return problems
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const work: PlannedCourse[] = Object.values(DOMAIN_DESIGN).flat()
  const requested = only ? work.filter((c) => only.includes(c.slug)) : work
  if (requested.length === 0) {
    console.error("No designed courses matched. Use --only with slugs from tools/courses/curricula/.")
    process.exit(1)
  }

  const protectedCourses = requested.filter(hasCompletePublicationPackage)
  for (const course of protectedCourses) {
    console.log(`  ⤷ ${course.slug}: skipped — complete canonical publication package exists; use its full-course seed, not the Coming Soon preview.`)
  }
  const filtered = requested.filter((course) => !protectedCourses.includes(course))
  if (filtered.length === 0) {
    console.log("\\nNo Coming Soon outlines to process; complete publication packages were left untouched.\\n")
    return
  }

  console.log(`\\nCourse outline preview seed — ${filtered.length} designed course(s)\\n`)

  if (verifyOnly) {
    let failed = 0
    for (const course of filtered) {
      const problems = await verifyCourse(course)
      if (problems.length) {
        failed++
        console.log(`  ✗ ${course.slug}:`)
        for (const p of problems) console.log(`      - ${p}`)
      } else {
        console.log(`  ✓ ${course.slug}: outline intact, existing authored content preserved`)
      }
    }
    console.log(`\nVerify: ${filtered.length - failed}/${filtered.length} course(s) pass.\n`)
    process.exit(failed ? 1 : 0)
  }

  if (dryRun) {
    let previews = 0, moves = 0, mismatches = 0, foreign = 0
    for (const course of filtered) {
      const r = await planCourse(course)
      if (!r) continue
      previews += r.previews
      moves += r.move
      mismatches += r.mismatches
      foreign += r.foreign
    }
    console.log(
      `\nDry run (no writes): ~${previews} preview lesson(s), ~${moves} existing lesson move(s).`
    )
    console.log(
      `Existing-content safety: ${mismatches} mismatch(es) with seed content, ${foreign} unrecognized lesson(s) — authored lesson bodies are preserved.\n`
    )
    return
  }

  let preserved = 0, previews = 0, chapters = 0, deleted = 0, done = 0
  for (const course of filtered) {
    const r = await seedCourse(course)
    if (r) {
      done++
      preserved += r.preserved
      previews += r.previews
      chapters += r.chapters
      deleted += r.deleted
    }
  }

  console.log(
    `\nSeed complete: ${done} course outline(s) — ${chapters} chapters, ${preserved} existing lesson(s) preserved/placed, ${previews} preview lesson(s), ${deleted} stub module(s) removed.\n`
  )
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())
