/**
 * seed-types.ts — input shapes for the base-catalog seed data.
 *
 * Shared between prisma/seed.ts (orchestrator) and the
 * prisma/seed-subjects-*.ts data files so the catalog subject blocks stay
 * fully typed while living in smaller, reviewable units.
 */

export type SubjectInput = {
  slug: string
  name: string
  tagline: string
  description: string
  icon: string
  color: string
  category: string
  order: number
  modules: {
    slug: string
    title: string
    summary: string
    order: number
    difficulty: string
    estimatedMinutes: number
    tutorials: TutorialInput[]
  }[]
}

export type TutorialInput = {
  slug: string
  title: string
  summary: string
  content: string
  difficulty: string
  estimatedMinutes: number
  tags: string
  order: number
  // --- Pedagogical metadata (curriculum-aware architecture) ---
  learningObjectives?: string[]
  prerequisites?: { label: string; subjectSlug?: string; tutorialSlug?: string }[]
  whereItFits?: string
  keyTakeaways?: string[]
  selfAssessment?: string[]
  quizzes?: {
    title: string
    description: string
    passingScore: number
    xpReward: number
    questions: {
      prompt: string
      options: string[]
      answerIndex: number
      explanation?: string
      order: number
    }[]
  }[]
}
