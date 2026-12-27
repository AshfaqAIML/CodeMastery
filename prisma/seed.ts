/**
 * CodeMastery content seed.
 *
 * Real, technically-accurate Computer Science content. Idempotent via upsert.
 * Run with: bun run prisma/seed.ts
 *
 * This is the portable content — it can also be exported via /api/admin/export
 * and imported elsewhere.
 */
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import type { SubjectInput } from "./seed-types"
import { subjectsPart1 } from "./seed-subjects-1"
import { subjectsPart2 } from "./seed-subjects-2"
import { subjectsPart3 } from "./seed-subjects-3"
import { subjectsPart4 } from "./seed-subjects-4"

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })



// ============================================================
// DOMAINS — top of the content hierarchy
// ============================================================

const domains = [
  {
    slug: "computer-science",
    name: "Computer Science",
    tagline: "The foundations of computing — languages, systems, and algorithms.",
    description:
      "Master the core of computer science: programming languages, data structures, algorithms, operating systems, computer architecture, and networks. This domain covers everything from writing your first program to understanding how the hardware executes it.",
    icon: "Cpu",
    color: "oklch(0.62 0.15 162)",
    order: 1,
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    tagline: "Machine learning, deep learning, and large language models.",
    description:
      "Build intelligent systems. This domain covers the full AI stack — from classical machine learning algorithms through deep neural networks to modern large language models, prompt engineering, and retrieval-augmented generation.",
    icon: "BrainCircuit",
    color: "oklch(0.65 0.2 305)",
    order: 2,
  },
  {
    slug: "data-science",
    name: "Data Science",
    tagline: "Working with data — storage, querying, and modelling.",
    description:
      "Learn how to store, query, model, and manage data at scale. This domain covers SQL, database design, normalization, transactions, indexing, and the data engineering foundations that every backend and data professional needs.",
    icon: "Database",
    color: "oklch(0.7 0.13 200)",
    order: 3,
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    tagline: "Building, scaling, and shipping production software.",
    description:
      "The engineering practices behind real-world software. This domain covers web development, software engineering practices (Git, testing), system design, and technical interview preparation — the skills that turn code into shipped products.",
    icon: "Workflow",
    color: "oklch(0.75 0.16 85)",
    order: 4,
  },
  // --- Domains added from the live site audit (2026-12-27): these existed in
  // --- the production database but were missing from this seed, which left
  // --- freshly seeded databases without them (courses got domainId: null).
  {
    slug: "backend-systems",
    name: "Backend Systems",
    tagline: "Backend Systems",
    description: "Backend Systems",
    icon: "Server",
    color: "oklch(0.62 0.13 200)",
    order: 0,
  },
  {
    slug: "web-development",
    name: "Web Development",
    tagline: "HTML, CSS, JavaScript, and modern web frameworks.",
    description: "HTML, CSS, JavaScript, and modern web frameworks.",
    icon: "Globe",
    color: "oklch(0.8 0.16 75)",
    order: 0,
  },
  {
    slug: "interview-preparation",
    name: "Interview Preparation",
    tagline: "Land your dream job — interview prep, communication, and career skills.",
    description:
      "Courses focused on interview preparation, career readiness, communication skills, and landing your dream job.",
    icon: "Trophy",
    color: "oklch(0.75 0.16 85)",
    order: 0,
  },
  {
    slug: "data-engineering",
    name: "Data Engineering",
    tagline: "Data Engineering",
    description: "Data Engineering",
    icon: "Database",
    color: "oklch(0.7 0.13 200)",
    order: 0,
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    tagline: "Cloud & DevOps",
    description: "Cloud & DevOps",
    icon: "Cloud",
    color: "oklch(0.7 0.13 220)",
    order: 0,
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    tagline: "Cybersecurity",
    description: "Cybersecurity",
    icon: "Shield",
    color: "oklch(0.68 0.2 30)",
    order: 0,
  },
  {
    slug: "mobile-development",
    name: "Mobile Development",
    tagline: "Mobile Development",
    description: "Mobile Development",
    icon: "Smartphone",
    color: "oklch(0.65 0.2 305)",
    order: 0,
  },
  {
    slug: "completed",
    name: "Completed",
    tagline: "Courses that are fully built and ready to learn.",
    description: "All completed courses with 10+ tutorials, ready for students.",
    icon: "CheckCircle",
    color: "oklch(0.65 0.18 145)",
    order: 99,
  },
]

// Mapping from subject slug → domain slug. Keeps each Subject block
// unchanged while attaching it to the correct Domain.
const subjectDomain: Record<string, string> = {
  "c-programming": "computer-science",
  "data-structures": "computer-science",
  "algorithms": "computer-science",
  "cpp": "computer-science",
  "java": "computer-science",
  "typescript": "computer-science",
  "computer-architecture": "computer-science",
  "operating-systems": "computer-science",
  "machine-learning": "artificial-intelligence",
  "deep-learning": "artificial-intelligence",
  "llms": "artificial-intelligence",
  "sql": "data-science",
  "dbms": "data-science",
  "system-design": "software-engineering",
  "software-engineering": "software-engineering",
  "interview-prep": "interview-preparation",

  // --- NEW SUBJECTS — added in ADD-COURSES-1 ---
  // computer-science domain
  "programming": "computer-science",
  "object-oriented-programming": "computer-science",
  "mathematics-for-computing-and-ai": "computer-science",
  "programming-language-theory": "computer-science",
  "compiler-design": "computer-science",
  "parallel-and-high-performance-computing": "computer-science",
  "embedded-systems-and-iot": "computer-science",

  // software-engineering domain
  "backend-development": "backend-systems",
  "frontend-development": "web-development",
  "mobile-development": "software-engineering",
  "cloud-computing": "cloud-devops",
  "devops": "cloud-devops",
  "devsecops": "cybersecurity",
  "software-architecture": "backend-systems",
  "testing-and-quality-engineering": "software-engineering",
  "git-github-and-developer-tools": "software-engineering",
  "distributed-systems": "backend-systems",
  "ui-ux-and-product-engineering": "software-engineering",
  "projects-and-practical-engineering": "software-engineering",
  "blockchain-and-web3": "software-engineering",
  "cybersecurity": "cybersecurity",

  // artificial-intelligence domain
  "computer-vision": "artificial-intelligence",
  "natural-language-processing": "artificial-intelligence",
  "generative-ai": "artificial-intelligence",
  "ai-agents": "artificial-intelligence",
  "agentic-ai": "artificial-intelligence",
  "mlops": "data-engineering",

  // data-science domain
  "data-science": "data-science",
  "data-engineering": "data-engineering",
  "big-data": "data-engineering",
}

// ============================================================
// SUBJECTS + MODULES + TUTORIALS
// ============================================================

const subjects: SubjectInput[] = [
  ...subjectsPart1,
  ...subjectsPart2,
  ...subjectsPart3,
  ...subjectsPart4,
]

// ============================================================
// ACHIEVEMENTS
// ============================================================

const achievements = [
  { slug: "first-steps", title: "First Steps", description: "Complete your first tutorial.", icon: "Footprints", color: "oklch(0.62 0.15 162)", category: "learning", xpReward: 50, threshold: 1, metric: "tutorials_completed" },
  { slug: "quick-learner", title: "Quick Learner", description: "Complete 5 tutorials.", icon: "Zap", color: "oklch(0.75 0.16 85)", category: "learning", xpReward: 100, threshold: 5, metric: "tutorials_completed" },
  { slug: "dedicated-scholar", title: "Dedicated Scholar", description: "Complete 10 tutorials.", icon: "BookOpen", color: "oklch(0.7 0.13 200)", category: "learning", xpReward: 200, threshold: 10, metric: "tutorials_completed" },
  { slug: "knowledge-seeker", title: "Knowledge Seeker", description: "Complete 25 tutorials.", icon: "GraduationCap", color: "oklch(0.68 0.2 305)", category: "learning", xpReward: 500, threshold: 25, metric: "tutorials_completed" },
  { slug: "quiz-novice", title: "Quiz Novice", description: "Pass your first quiz.", icon: "ClipboardCheck", color: "oklch(0.62 0.15 162)", category: "skill", xpReward: 50, threshold: 1, metric: "quizzes_passed" },
  { slug: "quiz-master", title: "Quiz Master", description: "Pass 10 quizzes.", icon: "Award", color: "oklch(0.75 0.16 85)", category: "skill", xpReward: 200, threshold: 10, metric: "quizzes_passed" },
  { slug: "quiz-champion", title: "Quiz Champion", description: "Pass 25 quizzes.", icon: "Trophy", color: "oklch(0.68 0.2 30)", category: "skill", xpReward: 500, threshold: 25, metric: "quizzes_passed" },
  { slug: "on-fire", title: "On Fire", description: "Maintain a 3-day streak.", icon: "Flame", color: "oklch(0.68 0.2 30)", category: "streak", xpReward: 75, threshold: 3, metric: "streak_days" },
  { slug: "week-warrior", title: "Week Warrior", description: "7-day streak.", icon: "Calendar", color: "oklch(0.75 0.16 85)", category: "streak", xpReward: 150, threshold: 7, metric: "streak_days" },
  { slug: "fortnight", title: "Fortnight", description: "14-day streak.", icon: "CalendarDays", color: "oklch(0.7 0.13 200)", category: "streak", xpReward: 300, threshold: 14, metric: "streak_days" },
  { slug: "unstoppable", title: "Unstoppable", description: "30-day streak.", icon: "Rocket", color: "oklch(0.68 0.2 305)", category: "streak", xpReward: 750, threshold: 30, metric: "streak_days" },
  { slug: "rising-star", title: "Rising Star", description: "Earn 1,000 XP.", icon: "Star", color: "oklch(0.75 0.16 85)", category: "milestone", xpReward: 100, threshold: 1000, metric: "xp" },
  { slug: "xp-hunter", title: "XP Hunter", description: "Earn 5,000 XP.", icon: "Target", color: "oklch(0.62 0.15 162)", category: "milestone", xpReward: 250, threshold: 5000, metric: "xp" },
  { slug: "grandmaster", title: "Grandmaster", description: "Earn 25,000 XP.", icon: "Crown", color: "oklch(0.68 0.2 305)", category: "milestone", xpReward: 1000, threshold: 25000, metric: "xp" },
  { slug: "note-taker", title: "Note Taker", description: "Create 5 notes.", icon: "StickyNote", color: "oklch(0.7 0.13 200)", category: "learning", xpReward: 50, threshold: 5, metric: "notes_created" },
  { slug: "path-pioneer", title: "Path Pioneer", description: "Enroll in a learning path.", icon: "Route", color: "oklch(0.65 0.2 305)", category: "milestone", xpReward: 100, threshold: 1, metric: "paths_enrolled" },
]

// ============================================================
// LEARNING PATHS
// ============================================================

const paths = [
  {
    slug: "beginner-to-programmer",
    title: "Beginner to Programmer",
    tagline: "Go from zero to writing real code.",
    description: "Start with Python fundamentals, then learn data structures to think like a programmer.",
    icon: "Route",
    color: "oklch(0.62 0.15 162)",
    difficulty: "beginner",
    estimatedHours: 30,
    published: true,
    steps: [
      { subjectSlug: "python-engineering", title: "Python Fundamentals", subtitle: "Complete Python — syntax, types, control flow, functions", order: 0 },
      { subjectSlug: "data-structures", title: "Data Structures Essentials", subtitle: "Arrays, lists, stacks, trees", order: 1 },
      { subjectSlug: "algorithms", title: "Algorithm Thinking", subtitle: "Complexity, sorting, searching", order: 2 },
    ],
  },
  {
    slug: "ai-ml-engineer",
    title: "AI/ML Engineer Track",
    tagline: "Build intelligent systems.",
    description: "From Python to deep learning to LLMs — the full path to becoming an ML engineer.",
    icon: "Brain",
    color: "oklch(0.65 0.2 305)",
    difficulty: "advanced",
    estimatedHours: 120,
    published: true,
    steps: [
      { subjectSlug: "python-engineering", title: "Python Mastery", subtitle: "Complete Python — functions, data structures", order: 0 },
      { subjectSlug: "machine-learning", title: "Machine Learning", subtitle: "Regression, classification, evaluation", order: 1 },
      { subjectSlug: "deep-learning", title: "Deep Learning", subtitle: "Neural networks, training", order: 2 },
      { subjectSlug: "llms", title: "LLMs & RAG", subtitle: "Prompting, retrieval, applications", order: 3 },
    ],
  },
  {
    slug: "interview-ready",
    title: "Interview Ready Engineer",
    tagline: "Crack the coding & system design interview.",
    description: "Master DSA patterns and system design to land offers at top tech companies.",
    icon: "Trophy",
    color: "oklch(0.75 0.16 85)",
    difficulty: "intermediate",
    estimatedHours: 80,
    published: true,
    steps: [
      { subjectSlug: "data-structures", title: "DSA Foundations", subtitle: "Arrays, lists, trees, graphs", order: 0 },
      { subjectSlug: "algorithms", title: "Algorithms", subtitle: "Complexity, sorting, DP", order: 1 },
      { subjectSlug: "system-design", title: "System Design", subtitle: "Scaling, caching, sharding", order: 2 },
      { subjectSlug: "interview-prep", title: "Interview Patterns", subtitle: "The 15 patterns + strategy", order: 3 },
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    tagline: "Build complete web apps.",
    description: "Master HTML/CSS, JavaScript, and backend systems to ship full web applications.",
    icon: "Globe",
    color: "oklch(0.8 0.16 75)",
    difficulty: "intermediate",
    estimatedHours: 90,
    published: true,
    steps: [
      { subjectSlug: "html-foundations", title: "Web Fundamentals", subtitle: "HTML, CSS, layout", order: 0 },
      { subjectSlug: "javascript-mastery", title: "JavaScript", subtitle: "Functions, async, DOM", order: 1 },
      { subjectSlug: "typescript", title: "TypeScript", subtitle: "Static types for safer code", order: 2 },
      { subjectSlug: "dbms", title: "Databases", subtitle: "Normalization, indexing, transactions", order: 3 },
    ],
  },
  {
    slug: "systems-engineer",
    title: "Systems Engineer",
    tagline: "Understand the machine, end to end.",
    description: "Operating systems, networks, and architecture — the foundation of all software.",
    icon: "Cpu",
    color: "oklch(0.72 0.16 162)",
    difficulty: "advanced",
    estimatedHours: 100,
    published: true,
    steps: [
      { subjectSlug: "computer-architecture", title: "Computer Architecture", subtitle: "Memory hierarchy, CPU", order: 0 },
      { subjectSlug: "operating-systems", title: "Operating Systems", subtitle: "Processes, memory, scheduling", order: 1 },
      { subjectSlug: "computer-networking", title: "Computer Networks", subtitle: "OSI, TCP/IP, HTTP", order: 2 },
      { subjectSlug: "dbms", title: "Database Systems", subtitle: "Design, transactions, indexing", order: 3 },
    ],
  },
]

// ============================================================
// SEED EXECUTION
// ============================================================

async function main() {
  console.log("🌱 Seeding CodeMastery content...")

  // --- Domains (top of hierarchy) ---
  const domainMap: Record<string, string> = {}
  for (const d of domains) {
    const dom = await db.domain.upsert({
      where: { slug: d.slug },
      create: {
        slug: d.slug, name: d.name, tagline: d.tagline, description: d.description,
        icon: d.icon, color: d.color, order: d.order, published: true,
      },
      update: {
        name: d.name, tagline: d.tagline, description: d.description,
        icon: d.icon, color: d.color, order: d.order,
      },
    })
    domainMap[d.slug] = dom.id
  }
  console.log(`  ✓ ${domains.length} domains`)

  // Subjects + modules + tutorials + quizzes
  for (const s of subjects) {
    const domainId = subjectDomain[s.slug] ? domainMap[subjectDomain[s.slug]] : null
    const subject = await db.subject.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug, name: s.name, tagline: s.tagline, description: s.description,
        icon: s.icon, color: s.color, category: s.category, order: s.order, published: true,
        domainId,
      },
      update: {
        name: s.name, tagline: s.tagline, description: s.description,
        icon: s.icon, color: s.color, category: s.category, order: s.order,
        domainId,
      },
    })
    console.log(`  ✓ Subject: ${subject.name}`)

    for (const m of s.modules) {
      const moduleRec = await db.module.upsert({
        where: { subjectId_slug: { subjectId: subject.id, slug: m.slug } },
        create: {
          subjectId: subject.id, slug: m.slug, title: m.title, summary: m.summary,
          order: m.order, difficulty: m.difficulty, estimatedMinutes: m.estimatedMinutes,
        },
        update: { title: m.title, summary: m.summary, order: m.order, difficulty: m.difficulty, estimatedMinutes: m.estimatedMinutes },
      })

      for (const t of m.tutorials) {
        const tut = await db.tutorial.upsert({
          where: { subjectId_slug: { subjectId: subject.id, slug: t.slug } },
          create: {
            subjectId: subject.id, moduleId: moduleRec.id, slug: t.slug, title: t.title, summary: t.summary,
            content: t.content, difficulty: t.difficulty, estimatedMinutes: t.estimatedMinutes,
            tags: t.tags, order: t.order, published: true,
            learningObjectives: t.learningObjectives ? JSON.stringify(t.learningObjectives) : "",
            prerequisites: t.prerequisites ? JSON.stringify(t.prerequisites) : "",
            whereItFits: t.whereItFits ?? "",
            keyTakeaways: t.keyTakeaways ? JSON.stringify(t.keyTakeaways) : "",
            selfAssessment: t.selfAssessment ? JSON.stringify(t.selfAssessment) : "",
          },
          update: {
            title: t.title, summary: t.summary, content: t.content, difficulty: t.difficulty,
            estimatedMinutes: t.estimatedMinutes, tags: t.tags, order: t.order, moduleId: moduleRec.id,
            learningObjectives: t.learningObjectives ? JSON.stringify(t.learningObjectives) : "",
            prerequisites: t.prerequisites ? JSON.stringify(t.prerequisites) : "",
            whereItFits: t.whereItFits ?? "",
            keyTakeaways: t.keyTakeaways ? JSON.stringify(t.keyTakeaways) : "",
            selfAssessment: t.selfAssessment ? JSON.stringify(t.selfAssessment) : "",
          },
        })
        // Idempotency: wipe existing quizzes for this tutorial before
        // re-creating them. Without this, every re-seed duplicates quizzes
        // (quiz + question rows have no natural unique key per tutorial).
        if (t.quizzes && t.quizzes.length > 0) {
          await db.quiz.deleteMany({ where: { tutorialId: tut.id } })
        }
        for (const q of t.quizzes ?? []) {
          const quiz = await db.quiz.create({
            data: {
              tutorialId: tut.id, title: q.title, description: q.description,
              passingScore: q.passingScore, xpReward: q.xpReward,
            },
          })
          for (const qq of q.questions) {
            await db.quizQuestion.create({
              data: {
                quizId: quiz.id, prompt: qq.prompt, options: JSON.stringify(qq.options),
                answerIndex: qq.answerIndex, explanation: qq.explanation ?? null, order: qq.order,
              },
            })
          }
        }
      }
    }
  }

  // Achievements
  for (const a of achievements) {
    await db.achievement.upsert({
      where: { slug: a.slug },
      create: a,
      update: a,
    })
  }
  console.log(`  ✓ ${achievements.length} achievements`)

  // Learning paths
  for (const p of paths) {
    const path = await db.learningPath.upsert({
      where: { slug: p.slug },
      create: {
        slug: p.slug, title: p.title, tagline: p.tagline, description: p.description,
        icon: p.icon, color: p.color, difficulty: p.difficulty,
        estimatedHours: p.estimatedHours, published: p.published,
      },
      update: {
        title: p.title, tagline: p.tagline, description: p.description,
        icon: p.icon, color: p.color, difficulty: p.difficulty, estimatedHours: p.estimatedHours,
      },
    })
    // Recreate steps (delete existing first for idempotency)
    await db.learningPathStep.deleteMany({ where: { pathId: path.id } })
    for (const st of p.steps) {
      const subject = await db.subject.findUnique({ where: { slug: st.subjectSlug } })
      await db.learningPathStep.create({
        data: {
          pathId: path.id, subjectId: subject?.id ?? null, tutorialId: null,
          title: st.title, subtitle: st.subtitle ?? null, order: st.order,
        },
      })
    }
  }
  console.log(`  ✓ ${paths.length} learning paths`)

  // Bootstrap an admin user ONLY when SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD are provided.
  // Never print or hardcode the password — set SEED_ADMIN_PASSWORD locally via env.
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  if (adminEmail) {
    const existingAdmin = await db.user.findUnique({ where: { email: adminEmail } })
    if (!existingAdmin) {
      const adminPassword = process.env.SEED_ADMIN_PASSWORD
      if (!adminPassword) {
        console.warn(`  ! SEED_ADMIN_EMAIL is set but SEED_ADMIN_PASSWORD is missing — skipping admin bootstrap.`)
      } else {
        const { scryptSync, randomBytes } = await import("crypto")
        const salt = randomBytes(16).toString("hex")
        const hash = scryptSync(adminPassword, salt, 64).toString("hex")
        await db.user.create({
          data: {
            email: adminEmail, name: "Admin", username: "admin",
            passwordHash: `scrypt:${salt}:${hash}`, role: "ADMIN", onboarded: true,
          },
        })
        console.log(`  ✓ Admin user created (email: ${adminEmail}) — password withheld`)
      }
    }
  } else {
    console.log("  - No SEED_ADMIN_EMAIL set; skipping admin bootstrap.")
  }

  const counts = {
    subjects: await db.subject.count(),
    modules: await db.module.count(),
    tutorials: await db.tutorial.count(),
    quizzes: await db.quiz.count(),
    questions: await db.quizQuestion.count(),
    achievements: await db.achievement.count(),
    paths: await db.learningPath.count(),
  }
  console.log("🎉 Seed complete:", counts)
}

main()
  .catch((e) => {
    console.error("Seed failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })

