import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { readFileSync, existsSync } from "node:fs"
import { resolve, posix } from "node:path"
import { subjectsPart4 } from "../../../prisma/seed-subjects-4"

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

const REPO_ROOT = process.cwd()
const SOURCE_BRANCH = "main"
const RAW_BASE = "https://raw.githubusercontent.com/AshfaqAIML/CodeMastery/" + SOURCE_BRANCH + "/"

// Keep this subject object static. build-content-manifest.ts reads it without importing
// this database-backed seed, so do not replace it with runtime filesystem discovery.
const subject = {
  "slug": "git-github-and-developer-tools",
  "name": "Git, GitHub & Developer Tools",
  "tagline": "Version control and the modern dev toolkit.",
  "description": "A complete beginner-to-professional Git and GitHub course covering version control, the Git object model, daily workflow, branches, remotes, pull requests, code review, recovery, history conventions, developer tooling and a practical capstone. Includes 10 chapters and 39 lessons.",
  "icon": "GitBranch",
  "color": "oklch(0.75 0.16 85)",
  "category": "Career",
  "order": 72,
  "status": "COMPLETE",
  "modules": [
    {
      "slug": "chapter-01",
      "title": "Chapter 1 — Why Version Control Exists",
      "summary": "Feel the problems of folder-copy chaos, lost work and unclear changes, then install Git and make your first repository.",
      "order": 1,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "introduction-to-git-github-and-developer-tools",
          "title": "Introduction to Git, GitHub & Developer Tools",
          "summary": "Introduction to Git, GitHub & Developer Tools — part of Chapter 1: Why Version Control Exists.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "legacySlug": "introduction-to-git-github-and-developer-tools"
        },
        {
          "slug": "the-problem-you-already-have",
          "title": "The Problem You Already Have",
          "summary": "The Problem You Already Have — part of Chapter 1: Why Version Control Exists.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/01-why-version-control-exists/lessons/02-the-problem-you-already-have.md"
        },
        {
          "slug": "what-version-control-actually-gives-you",
          "title": "What Version Control Actually Gives You",
          "summary": "What Version Control Actually Gives You — part of Chapter 1: Why Version Control Exists.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/01-why-version-control-exists/lessons/03-what-version-control-actually-gives-you.md"
        },
        {
          "slug": "installing-and-identifying-yourself",
          "title": "Installing and Identifying Yourself",
          "summary": "Installing and Identifying Yourself — part of Chapter 1: Why Version Control Exists.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/01-why-version-control-exists/lessons/04-installing-and-identifying-yourself.md"
        }
      ]
    },
    {
      "slug": "chapter-02",
      "title": "Chapter 2 — The Git Object Model",
      "summary": "Understand snapshots, hashes and the three areas every Git command moves work between.",
      "order": 2,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "snapshots-not-diff-lists",
          "title": "Snapshots, Not Diff Lists",
          "summary": "Snapshots, Not Diff Lists — part of Chapter 2: The Git Object Model.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/02-the-git-object-model/lessons/01-snapshots-not-diff-lists.md"
        },
        {
          "slug": "the-three-areas",
          "title": "The Three Areas",
          "summary": "The Three Areas — part of Chapter 2: The Git Object Model.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/02-the-git-object-model/lessons/02-the-three-areas.md"
        },
        {
          "slug": "commits-are-hashes-with-parents",
          "title": "Commits Are Hashes with Parents",
          "summary": "Commits Are Hashes with Parents — part of Chapter 2: The Git Object Model.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/02-the-git-object-model/lessons/03-commits-are-hashes-with-parents.md"
        },
        {
          "slug": "looking-inside-git",
          "title": "Looking Inside .git",
          "summary": "Looking Inside .git — part of Chapter 2: The Git Object Model.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/02-the-git-object-model/lessons/04-looking-inside-git.md"
        }
      ]
    },
    {
      "slug": "chapter-03",
      "title": "Chapter 3 — Daily Git",
      "summary": "Build the everyday status, add, commit, log and diff workflow with readable commit messages.",
      "order": 3,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "the-core-loop-status-add-commit",
          "title": "The Core Loop: status, add, commit",
          "summary": "The Core Loop: status, add, commit — part of Chapter 3: Daily Git.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/03-daily-git/lessons/01-the-core-loop-status-add-commit.md"
        },
        {
          "slug": "reading-history-with-log-and-diff",
          "title": "Reading History with log and diff",
          "summary": "Reading History with log and diff — part of Chapter 3: Daily Git.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/03-daily-git/lessons/02-reading-history-with-log-and-diff.md"
        },
        {
          "slug": "commit-messages-worth-reading",
          "title": "Commit Messages Worth Reading",
          "summary": "Commit Messages Worth Reading — part of Chapter 3: Daily Git.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/03-daily-git/lessons/03-commit-messages-worth-reading.md"
        },
        {
          "slug": "what-not-to-track-gitignore",
          "title": "What Not to Track: .gitignore",
          "summary": "What Not to Track: .gitignore — part of Chapter 3: Daily Git.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/03-daily-git/lessons/04-what-not-to-track-gitignore.md"
        }
      ]
    },
    {
      "slug": "chapter-04",
      "title": "Chapter 4 — Branching and Merging",
      "summary": "Work in parallel branches, understand merge shapes and resolve conflicts without losing required changes.",
      "order": 4,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "what-a-branch-really-is",
          "title": "What a Branch Really Is",
          "summary": "What a Branch Really Is — part of Chapter 4: Branching and Merging.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/04-branching-and-merging/lessons/01-what-a-branch-really-is.md"
        },
        {
          "slug": "creating-and-switching-branches",
          "title": "Creating and Switching Branches",
          "summary": "Creating and Switching Branches — part of Chapter 4: Branching and Merging.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/04-branching-and-merging/lessons/02-creating-and-switching-branches.md"
        },
        {
          "slug": "merging",
          "title": "Merging",
          "summary": "Merging — part of Chapter 4: Branching and Merging.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/04-branching-and-merging/lessons/03-merging.md"
        },
        {
          "slug": "resolving-conflicts-without-fear",
          "title": "Resolving Conflicts without Fear",
          "summary": "Resolving Conflicts without Fear — part of Chapter 4: Branching and Merging.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/04-branching-and-merging/lessons/04-resolving-conflicts-without-fear.md"
        }
      ]
    },
    {
      "slug": "chapter-05",
      "title": "Chapter 5 — Remote Work and GitHub",
      "summary": "Connect local repositories to remotes and use clone, push, pull, forks and upstream workflows.",
      "order": 5,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "what-a-remote-is",
          "title": "What a Remote Is",
          "summary": "What a Remote Is — part of Chapter 5: Remote Work and GitHub.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/05-remote-work-and-github/lessons/01-what-a-remote-is.md"
        },
        {
          "slug": "clone-push-pull",
          "title": "clone, push, pull",
          "summary": "clone, push, pull — part of Chapter 5: Remote Work and GitHub.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/05-remote-work-and-github/lessons/02-clone-push-pull.md"
        },
        {
          "slug": "fork-and-upstream",
          "title": "Fork and Upstream",
          "summary": "Fork and Upstream — part of Chapter 5: Remote Work and GitHub.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/05-remote-work-and-github/lessons/03-fork-and-upstream.md"
        },
        {
          "slug": "when-remotes-disagree",
          "title": "When Remotes Disagree",
          "summary": "When Remotes Disagree — part of Chapter 5: Remote Work and GitHub.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/05-remote-work-and-github/lessons/04-when-remotes-disagree.md"
        }
      ]
    },
    {
      "slug": "chapter-06",
      "title": "Chapter 6 — Pull Requests and Code Review",
      "summary": "Describe work with issues, open pull requests, review changes professionally and keep contributions small.",
      "order": 6,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "issues-where-work-is-described",
          "title": "Issues: Where Work Is Described",
          "summary": "Issues: Where Work Is Described — part of Chapter 6: Pull Requests and Code Review.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/06-pull-requests-and-code-review/lessons/01-issues-where-work-is-described.md"
        },
        {
          "slug": "pull-requests-where-work-is-judged",
          "title": "Pull Requests: Where Work Is Judged",
          "summary": "Pull Requests: Where Work Is Judged — part of Chapter 6: Pull Requests and Code Review.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/06-pull-requests-and-code-review/lessons/02-pull-requests-where-work-is-judged.md"
        },
        {
          "slug": "reviewing-code-like-a-professional",
          "title": "Reviewing Code like a Professional",
          "summary": "Reviewing Code like a Professional — part of Chapter 6: Pull Requests and Code Review.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/06-pull-requests-and-code-review/lessons/03-reviewing-code-like-a-professional.md"
        },
        {
          "slug": "keeping-changes-small",
          "title": "Keeping Changes Small",
          "summary": "Keeping Changes Small — part of Chapter 6: Pull Requests and Code Review.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/06-pull-requests-and-code-review/lessons/04-keeping-changes-small.md"
        }
      ]
    },
    {
      "slug": "chapter-07",
      "title": "Chapter 7 — Fixing Mistakes",
      "summary": "Use restore, reset, revert, reflog and stash to recover from common Git mistakes safely.",
      "order": 7,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "unstaging-and-unmodifying",
          "title": "Unstaging and Unmodifying",
          "summary": "Unstaging and Unmodifying — part of Chapter 7: Fixing Mistakes.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/07-fixing-mistakes/lessons/01-unstaging-and-unmodifying.md"
        },
        {
          "slug": "undoing-commits-reset-and-revert",
          "title": "Undoing Commits: reset and revert",
          "summary": "Undoing Commits: reset and revert — part of Chapter 7: Fixing Mistakes.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/07-fixing-mistakes/lessons/02-undoing-commits-reset-and-revert.md"
        },
        {
          "slug": "the-safety-net-reflog",
          "title": "The Safety Net: reflog",
          "summary": "The Safety Net: reflog — part of Chapter 7: Fixing Mistakes.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/07-fixing-mistakes/lessons/03-the-safety-net-reflog.md"
        },
        {
          "slug": "shelving-work-stash",
          "title": "Shelving Work: stash",
          "summary": "Shelving Work: stash — part of Chapter 7: Fixing Mistakes.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/07-fixing-mistakes/lessons/04-shelving-work-stash.md"
        }
      ]
    },
    {
      "slug": "chapter-08",
      "title": "Chapter 8 — History Craft",
      "summary": "Rebase private work safely, clean unpublished commits, tag releases and agree on team history conventions.",
      "order": 8,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "rebasing-safely",
          "title": "Rebasing, Safely",
          "summary": "Rebasing, Safely — part of Chapter 8: History Craft.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/08-history-craft/lessons/01-rebasing-safely.md"
        },
        {
          "slug": "rewriting-your-own-mess",
          "title": "Rewriting Your Own Mess",
          "summary": "Rewriting Your Own Mess — part of Chapter 8: History Craft.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/08-history-craft/lessons/02-rewriting-your-own-mess.md"
        },
        {
          "slug": "tagging-releases",
          "title": "Tagging Releases",
          "summary": "Tagging Releases — part of Chapter 8: History Craft.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/08-history-craft/lessons/03-tagging-releases.md"
        },
        {
          "slug": "choosing-team-conventions",
          "title": "Choosing Team Conventions",
          "summary": "Choosing Team Conventions — part of Chapter 8: History Craft.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/08-history-craft/lessons/04-choosing-team-conventions.md"
        }
      ]
    },
    {
      "slug": "chapter-09",
      "title": "Chapter 9 — The Professional Toolbelt",
      "summary": "Build fluency with terminals, editors, search tools and a small reproducible developer toolchain.",
      "order": 9,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "the-terminal-without-terror",
          "title": "The Terminal without Terror",
          "summary": "The Terminal without Terror — part of Chapter 9: The Professional Toolbelt.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/09-the-professional-toolbelt/lessons/01-the-terminal-without-terror.md"
        },
        {
          "slug": "your-editor-mastered",
          "title": "Your Editor, Mastered",
          "summary": "Your Editor, Mastered — part of Chapter 9: The Professional Toolbelt.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/09-the-professional-toolbelt/lessons/02-your-editor-mastered.md"
        },
        {
          "slug": "finding-things-search-tools",
          "title": "Finding Things: search tools",
          "summary": "Finding Things: search tools — part of Chapter 9: The Professional Toolbelt.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/09-the-professional-toolbelt/lessons/03-finding-things-search-tools.md"
        },
        {
          "slug": "tools-of-the-trade",
          "title": "Tools of the Trade",
          "summary": "Tools of the Trade — part of Chapter 9: The Professional Toolbelt.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/09-the-professional-toolbelt/lessons/04-tools-of-the-trade.md"
        }
      ]
    },
    {
      "slug": "chapter-10",
      "title": "Chapter 10 — Capstone and Final Assessment",
      "summary": "Demonstrate the complete workflow in a team collaboration capstone, a controlled recovery drill and a final assessment.",
      "order": 10,
      "difficulty": "advanced",
      "estimatedMinutes": 60,
      "tutorials": [
        {
          "slug": "the-collaboration-exercise",
          "title": "The Collaboration Exercise",
          "summary": "The Collaboration Exercise — part of Chapter 10: Capstone and Final Assessment.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/10-capstone-and-final-assessment/lessons/01-the-collaboration-exercise.md"
        },
        {
          "slug": "recovery-under-pressure",
          "title": "Recovery Under Pressure",
          "summary": "Recovery Under Pressure — part of Chapter 10: Capstone and Final Assessment.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/10-capstone-and-final-assessment/lessons/02-recovery-under-pressure.md"
        },
        {
          "slug": "final-assessment-and-next-steps",
          "title": "Final Assessment and Next Steps",
          "summary": "Final Assessment and Next Steps — part of Chapter 10: Capstone and Final Assessment.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/software-engineering/git-github-and-developer-tools/chapters/10-capstone-and-final-assessment/lessons/03-final-assessment-and-next-steps.md"
        }
      ]
    }
  ]
}

function parseFrontmatter(markdown: string): { meta: Record<string,string>; body: string } {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error("Lesson is missing YAML frontmatter.")
  const meta: Record<string,string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1,-1)
    }
    meta[pair[1]] = value
  }
  return { meta, body: markdown.slice(match[0].length) }
}

function sectionItems(markdown: string, headings: string[]): string[] {
  const wanted = new Set(headings.map(heading => heading.toLowerCase()))
  const lines = markdown.split("\n")
  for (let i=0;i<lines.length;i++) {
    const heading = lines[i].match(/^#{2,3}\s+(.+?)\s*$/)
    if (!heading || !wanted.has(heading[1].trim().toLowerCase())) continue
    const items: string[] = []
    for (let j=i+1;j<lines.length;j++) {
      if (/^#{1,3}\s+/.test(lines[j])) break
      const item = lines[j].match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/)?.[1]?.trim()
      if (item) items.push(item)
    }
    return items
  }
  return []
}

function firstLessonParagraph(markdown: string): string {
  const heading = markdown.match(/^#{2,3}\s+(?:Lesson Overview|Introduction|Overview)\s*\n+([\s\S]*?)(?=^#{2,3}\s+|^!\[|$)/im)
  if (heading) return heading[1].trim().split(/\n\s*\n/)[0].replace(/\s+/g," ").slice(0,420)
  const paragraph = markdown.match(/^(?!#|!|\|)([^\n].*(?:\n(?!\n|#|!|\|)[^\n].*)*)/m)
  return paragraph?.[1]?.trim().replace(/\s+/g," ").slice(0,420) || ""
}

function summaryFromMarkdown(markdown: string, fallback: string): string {
  const summary = markdown.match(/^\*\*Summary\.\*\*\s*(.+)$/im)
  return summary?.[1]?.trim() || firstLessonParagraph(markdown) || fallback
}

function rewriteLocalImages(markdown: string, sourcePath: string): string {
  const sourceDir = posix.dirname(sourcePath)
  return markdown.replace(/(!\[[^\]]*\]\()((?:\.\.?\/)?[^)\s]+\.(?:svg|png|jpe?g|webp|gif))(\))/gi,
    (_whole, before: string, relative: string, after: string) => {
      const assetPath = posix.normalize(posix.join(sourceDir,relative))
      if (!assetPath.startsWith("courses/software-engineering/git-github-and-developer-tools/")) {
        throw new Error("Diagram reference escapes the Git course: " + sourcePath + " -> " + relative)
      }
      const absolutePath = resolve(REPO_ROOT,assetPath)
      if (!existsSync(absolutePath)) throw new Error("Missing lesson image: " + assetPath)
      return before + RAW_BASE + assetPath + after
    })
}

const baseSubject = subjectsPart4.find(item => item.slug === subject.slug)
if (!baseSubject) throw new Error("The original Git, GitHub & Developer Tools catalog subject was not found in prisma/seed-subjects-4.ts")
const legacyLessons = new Map(baseSubject.modules.flatMap(module => module.tutorials).map(tutorial => [tutorial.slug,tutorial] as const))

function loadLesson(lesson: any, chapterNumber: number, chapterTitle: string) {
  if (lesson.legacySlug) {
    const legacy = legacyLessons.get(lesson.legacySlug)
    if (!legacy) throw new Error("Missing legacy fallback lesson: " + lesson.legacySlug)
    return {
      title:legacy.title,
      summary:legacy.summary,
      content:legacy.content,
      difficulty:legacy.difficulty || "beginner",
      estimatedMinutes:legacy.estimatedMinutes || 15,
      tags:legacy.tags || "git,github,developer-tools",
      learningObjectives:legacy.learningObjectives || [],
      prerequisites:legacy.prerequisites || [],
      whereItFits:"Chapter 1 — Why Version Control Exists; preserved from the original published introduction.",
      keyTakeaways:legacy.keyTakeaways || [],
      selfAssessment:legacy.selfAssessment || []
    }
  }

  const sourcePath = lesson.sourcePath as string
  const absolutePath = resolve(REPO_ROOT,sourcePath)
  if (!existsSync(absolutePath)) throw new Error("Missing canonical lesson: " + sourcePath)
  const raw = readFileSync(absolutePath,"utf8")
  const parsed = parseFrontmatter(raw)
  const meta = parsed.meta
  const expectedLessonId = `GIT-GITHUB-AND-DEVELOPER-TOOLS-CH${String(chapterNumber).padStart(2,"0")}-L${String(lesson.order).padStart(2,"0")}`
  if (meta.course_id !== "GIT-GITHUB-AND-DEVELOPER-TOOLS") throw new Error(sourcePath + ": course_id mismatch.")
  if (meta.chapter_id !== `GIT-GITHUB-AND-DEVELOPER-TOOLS-CH${String(chapterNumber).padStart(2,"0")}`) throw new Error(sourcePath + ": chapter_id mismatch.")
  if (meta.lesson_id !== expectedLessonId) throw new Error(sourcePath + ": lesson_id mismatch; expected " + expectedLessonId)
  if (meta.status !== "completed") throw new Error(sourcePath + ": non-legacy lesson must have completed manuscript status.")
  if (meta.title && meta.title !== lesson.title) throw new Error(sourcePath + ": frontmatter title mismatch.")
  const body = rewriteLocalImages(parsed.body.trim(),sourcePath)
  const minutes = Number.parseInt(meta.estimated_minutes || meta.estimatedMinutes || String(lesson.estimatedMinutes || 20),10)
  return {
    title:meta.title || lesson.title,
    summary:summaryFromMarkdown(body,lesson.summary),
    content:body,
    difficulty:meta.difficulty || lesson.difficulty || "beginner",
    estimatedMinutes:Number.isFinite(minutes) && minutes>0 ? minutes : 20,
    tags:meta.tags || "git,github,developer-tools",
    learningObjectives:sectionItems(body,["Learning Objectives","Learning objectives"]),
    prerequisites:sectionItems(body,["Prerequisites","Prerequisites and Safety"]),
    whereItFits:`Chapter ${chapterNumber} — ${chapterTitle}.`,
    keyTakeaways:sectionItems(body,["Key Takeaways","Key takeaways"]),
    selfAssessment:sectionItems(body,["Knowledge Check","Knowledge check","Knowledge Assessment","Knowledge assessment"])
  }
}

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required to seed Git, GitHub & Developer Tools.")
  const domain = await db.domain.findUnique({ where:{ slug:"software-engineering" } })
  if (!domain) throw new Error("Software Engineering domain is missing; run the base catalog seed first.")

  const subjectRecord = await db.subject.upsert({
    where:{ slug:subject.slug },
    create:{
      slug:subject.slug,name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    },
    update:{
      name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    }
  })

  let preservedExisting = 0
  let restoredLegacyFallbacks = 0
  let insertedOrUpdated = 0
  let expectedLessons = 0

  for (const [chapterIndex,module] of subject.modules.entries()) {
    const chapterNumber = chapterIndex + 1
    const chapterTitle = module.title.replace(/^Chapter \d+ — /,"")
    const moduleRecord = await db.module.upsert({
      where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:module.slug } },
      create:{
        subjectId:subjectRecord.id,slug:module.slug,title:module.title,summary:module.summary,
        order:module.order,difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      },
      update:{
        title:module.title,summary:module.summary,order:module.order,
        difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      }
    })

    for (const lesson of module.tutorials) {
      expectedLessons++
      const existing = await db.tutorial.findUnique({
        where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:lesson.slug } },
        select:{ id:true }
      })

      if (lesson.legacySlug && existing) {
        // Preserve the live introduction, quizzes and learner progress. Only move its placement.
        await db.tutorial.update({
          where:{ id:existing.id },
          data:{ moduleId:moduleRecord.id,order:lesson.order,published:true }
        })
        preservedExisting++
        continue
      }

      const content = loadLesson(lesson,chapterNumber,chapterTitle)
      await db.tutorial.upsert({
        where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:lesson.slug } },
        create:{
          subjectId:subjectRecord.id,moduleId:moduleRecord.id,slug:lesson.slug,
          title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,
          order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        },
        update:{
          moduleId:moduleRecord.id,title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,
          order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        }
      })
      insertedOrUpdated++
      if (lesson.legacySlug) restoredLegacyFallbacks++
    }
  }

  // Remove only the obsolete fundamentals module after its legacy introduction has moved.
  const oldModule = await db.module.findUnique({
    where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:"fundamentals" } }
  })
  if (oldModule) {
    const remaining = await db.tutorial.count({ where:{ moduleId:oldModule.id } })
    if (remaining === 0) await db.module.delete({ where:{ id:oldModule.id } })
    else console.warn("Legacy fundamentals module retained; it still contains " + remaining + " lesson(s).")
  }

  const publishedCount = await db.tutorial.count({ where:{ subjectId:subjectRecord.id,published:true } })
  const chapterCount = await db.module.count({ where:{ subjectId:subjectRecord.id } })
  if (expectedLessons !== 39 || chapterCount < 10 || publishedCount < 39) {
    throw new Error("Publication verification failed: expected 39 lessons in 10 chapters; found " + publishedCount + " published lessons in " + chapterCount + " modules.")
  }

  console.log("Git, GitHub & Developer Tools publication seed completed.")
  console.log({ course:subject.slug,chapters:chapterCount,expectedLessons,publishedLessons:publishedCount,preservedExisting,restoredLegacyFallbacks,insertedOrUpdated })
}

main()
  .catch(error => {
    console.error("Git, GitHub & Developer Tools seed failed:",error)
    process.exitCode = 1
  })
  .finally(async () => { await db.$disconnect() })
