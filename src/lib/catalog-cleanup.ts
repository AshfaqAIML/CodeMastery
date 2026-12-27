import type { PrismaClient } from "@prisma/client"

/**
 * catalog-cleanup.ts — retired stub subjects + learning-path step rewiring.
 *
 * Background (2026-12-27): five COMING_SOON stub subjects were retired from the
 * catalog (see content/catalog.md). A fresh database seeded from prisma/seed.ts
 * never creates them, but the production database still contains the rows.
 *
 * Two mechanisms live here:
 *
 *   1. rewirePathSteps(db) — base learning-path steps that used to link a
 *      retired stub (or, on a freshly seeded database, could not be linked at
 *      all because course seeds run after the base seed) are pointed at the
 *      real replacement course. The step keeps its title/subtitle; only the
 *      linked subject changes. Idempotent: re-running is a no-op.
 *
 *   2. runCatalogCleanup(db) — brings an existing database fully in line with
 *      the repository:
 *        a. rewirePathSteps (above)
 *        b. quizzes attached to the stubs' tutorials are deleted (their
 *           questions/attempts/answers cascade; without this the Quiz rows
 *           would linger with tutorialId = null — Quiz.tutorial is SetNull)
 *        c. the stub subjects are deleted. Prisma cascades remove their
 *           modules, tutorials, tutorial progress, bookmarks, notes, ratings.
 *
 * Idempotent and guarded: a PlatformSetting flag makes the cleanup run exactly
 * once per environment (unless called with { force: true }). It runs on the
 * first server cold start via src/instrumentation.ts and can be re-run by hand
 * with scripts/catalog-cleanup.ts. scripts/seed-all-courses.ts calls
 * rewirePathSteps at the end so fresh databases are correct without the guard.
 */

export interface RetiredStub {
  slug: string
  name: string
  /** Number of lessons the stub card showed (audit signature used to pick it). */
  lessons: number
  /** Real course that inherits this stub's learning-path steps, if any. */
  redirectTo?: string
  redirectName?: string
}

export const RETIRED_STUBS: RetiredStub[] = [
  {
    slug: "computer-fundamentals",
    name: "Computer Fundamentals",
    lessons: 1,
    // kept: "Computer Science Foundations" (36 lessons) — different course
  },
  {
    slug: "python",
    name: "Python",
    lessons: 5,
    redirectTo: "python-engineering",
    redirectName: "Complete Python",
    // kept: Advanced Python, Python DSA, Python Backend Development/Foundation, Complete Python
  },
  {
    slug: "javascript",
    name: "JavaScript",
    lessons: 3,
    redirectTo: "javascript-mastery",
    redirectName: "JavaScript (web-development domain)",
    // kept: Complete JavaScript for Absolute Beginners (62), JavaScript mastery (54), Master Book (35)
  },
  {
    slug: "computer-networks",
    name: "Computer Networks",
    lessons: 3,
    redirectTo: "computer-networking",
    redirectName: "Computer Networking",
    // kept: "Computer Networking" (18 lessons) — different course
  },
  {
    slug: "web-development",
    name: "Web Development",
    lessons: 1,
    redirectTo: "html-foundations",
    redirectName: "HTML",
    // SE-domain stub whose only lesson was "HTML & CSS Basics";
    // the real HTML (37) and CSS (51) courses live in the web-development domain
  },
]

export interface PathStepRewire {
  /** LearningPath slug owning the step. */
  pathSlug: string
  /** Exact step title (steps are identified by path + title — slugs are not stored on steps). */
  stepTitle: string
  /** Real subject the step must link to. */
  subjectSlug: string
}

export const PATH_STEP_REWIRES: PathStepRewire[] = [
  { pathSlug: "beginner-to-programmer", stepTitle: "Python Fundamentals", subjectSlug: "python-engineering" },
  { pathSlug: "ai-ml-engineer", stepTitle: "Python Mastery", subjectSlug: "python-engineering" },
  { pathSlug: "full-stack-developer", stepTitle: "Web Fundamentals", subjectSlug: "html-foundations" },
  { pathSlug: "full-stack-developer", stepTitle: "JavaScript", subjectSlug: "javascript-mastery" },
  { pathSlug: "systems-engineer", stepTitle: "Computer Networks", subjectSlug: "computer-networking" },
]

/**
 * Point the affected base-path steps at the real replacement courses.
 * Works in every state: steps currently linked to a retired stub, steps that
 * were left unlinked by a fresh base seed, or steps already rewired (no-op).
 */
export async function rewirePathSteps(db: PrismaClient): Promise<number> {
  let rewired = 0
  for (const spec of PATH_STEP_REWIRES) {
    try {
      const step = await db.learningPathStep.findFirst({
        where: { path: { slug: spec.pathSlug }, title: spec.stepTitle },
      })
      if (!step) {
        console.warn(
          `[catalog-cleanup] path "${spec.pathSlug}" has no step "${spec.stepTitle}" — skipping`
        )
        continue
      }
      const target = await db.subject.findUnique({ where: { slug: spec.subjectSlug } })
      if (!target) {
        console.warn(
          `[catalog-cleanup] subject "${spec.subjectSlug}" not found — ` +
            `step "${spec.stepTitle}" left as-is`
        )
        continue
      }
      if (step.subjectId === target.id) continue // already correct
      await db.learningPathStep.update({
        where: { id: step.id },
        data: { subjectId: target.id },
      })
      rewired++
      console.log(
        `[catalog-cleanup] step "${spec.stepTitle}" (${spec.pathSlug}) → ${spec.subjectSlug}`
      )
    } catch (err) {
      console.error(
        `[catalog-cleanup] rewire failed for "${spec.stepTitle}": ${err instanceof Error ? err.message : err}`
      )
    }
  }
  return rewired
}

export const CLEANUP_GUARD_KEY = "catalog.cleanup.retiredStubs.v1"

export interface StubOutcome {
  slug: string
  name: string
  present: boolean
  removed: boolean
  quizzesDeleted: number
  error?: string
}

export interface CleanupResult {
  skipped: boolean
  reason?: string
  stepsRewired: number
  outcomes: StubOutcome[]
  guardSet: boolean
}

export async function runCatalogCleanup(
  db: PrismaClient,
  opts: { force?: boolean } = {}
): Promise<CleanupResult> {
  const guard = await db.platformSetting.findUnique({
    where: { key: CLEANUP_GUARD_KEY },
  })
  if (guard && !opts.force) {
    return {
      skipped: true,
      reason: "cleanup already applied",
      stepsRewired: 0,
      outcomes: [],
      guardSet: false,
    }
  }

  // 1. Rewire the affected learning-path steps to the real courses.
  const stepsRewired = await rewirePathSteps(db)

  // 2. Delete the retired stub subjects (and their quizzes).
  const outcomes: StubOutcome[] = []

  for (const stub of RETIRED_STUBS) {
    const outcome: StubOutcome = {
      slug: stub.slug,
      name: stub.name,
      present: false,
      removed: false,
      quizzesDeleted: 0,
    }
    try {
      const subject = await db.subject.findUnique({ where: { slug: stub.slug } })
      if (!subject) {
        // Fresh seed from the updated repository — stub never existed here.
        outcomes.push(outcome)
        continue
      }
      outcome.present = true

      // Quizzes attached to this subject's tutorials must be deleted
      // explicitly (Quiz.tutorialId is onDelete: SetNull → orphan rows).
      const quizRes = await db.quiz.deleteMany({
        where: { tutorial: { subjectId: subject.id } },
      })
      outcome.quizzesDeleted = quizRes.count

      // deleteMany keeps this idempotent under concurrent cold starts.
      // Cascades: modules, tutorials, progress, bookmarks, notes, ratings.
      // Certificates are SetNull; path steps were rewired above.
      const delRes = await db.subject.deleteMany({ where: { id: subject.id } })
      outcome.removed = delRes.count > 0
      if (outcome.removed) {
        console.log(
          `[catalog-cleanup] removed "${stub.name}" (${stub.slug}) — ${outcome.quizzesDeleted} quiz(es) deleted`
        )
      }
    } catch (err) {
      outcome.error = err instanceof Error ? err.message : String(err)
      console.error(`[catalog-cleanup] failed on "${stub.slug}": ${outcome.error}`)
    }
    outcomes.push(outcome)
  }

  const failed = outcomes.some((o) => o.error)
  if (!failed) {
    try {
      await db.platformSetting.upsert({
        where: { key: CLEANUP_GUARD_KEY },
        create: {
          key: CLEANUP_GUARD_KEY,
          value: new Date().toISOString(),
          valueType: "string",
          group: "general",
          updatedBy: "catalog-cleanup",
        },
        update: { value: new Date().toISOString(), updatedBy: "catalog-cleanup" },
      })
    } catch (err) {
      // Concurrent instance already set the guard — treat as success.
      console.warn(
        `[catalog-cleanup] guard upsert skipped: ${err instanceof Error ? err.message : err}`
      )
    }
  }

  return { skipped: false, stepsRewired, outcomes, guardSet: !failed }
}
