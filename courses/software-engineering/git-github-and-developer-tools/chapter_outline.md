# Git, GitHub & Developer Tools — Chapter Outline

> Course ID `GIT-GITHUB-AND-DEVELOPER-TOOLS` · domain `software-engineering` · 10 chapters · 39 lessons (1 published; 38 completed manuscripts).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master Git, GitHub, and the developer toolchain — branching, merging, pull requests, code review, and the tools that make modern engineering collaboration possible. Version control and the modern dev toolkit. The course is designed as a complete beginner-to-competency journey: Why Version Control Exists → The Git Object Model → Daily Git → Branching and Merging → Remote Work and GitHub → Pull Requests and Code Review → Fixing Mistakes → History Craft → The Professional Toolbelt → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain Git's object model and use it confidently: commits, branches, merges and recovery from mistakes.
- Collaborate on GitHub professionally: pull requests, reviews, issues and conflict resolution.
- Master the everyday professional toolkit: the terminal, editors, debugging tools and a productive personal workflow.
- Keep a clean, reviewable history and rescue lost work with reflog, revert and rebase used safely.

## Complete Chapter Index

### Chapter 1 — Why Version Control Exists

- **Directory:** `chapters/01-why-version-control-exists`
- **Purpose:** Feel the pain Git solves — folder-naming, lost work, mystery changes — then install the tools and commit something real in the first hour.
- **Learning objectives:**
  - Explain what version control is and why it is non-negotiable in modern software.
  - Recognise folder-copy chaos and mystery changes in your own habits.
  - Explain history, rollback, branching and collaboration as concrete abilities.
  - Install Git, configure your identity and make a repository say hello.
- **Concepts:** the problem: file chaos; what version control gives you; installation.
- **Lessons:**
  - 1. Introduction to Git, GitHub & Developer Tools *(published)*
  - 2. The Problem You Already Have *(completed)*
  - 3. What Version Control Actually Gives You *(completed)*
  - 4. Installing and Identifying Yourself *(completed)*
- **Practical work:** Learners attempt to merge two zip-file 'project versions' by hand, then install Git and commit a file, feeling the difference.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what version control is and why it is non-negotiable in modern software?

### Chapter 2 — The Git Object Model

- **Directory:** `chapters/02-the-git-object-model`
- **Purpose:** Replace magic with mechanism: snapshots, hashes, and the three areas every command actually moves work between.
- **Learning objectives:**
  - Explain how Git stores your project as linked snapshots.
  - Explain working directory, staging area and repository and where each command moves a change.
  - Explain commit identity, ancestry and why history cannot quietly change.
  - Open the repository's internals and connect each object to what you typed.
- **Concepts:** snapshots not diffs; commits and hashes; working directory, staging area, repository; the .git folder.
- **Lessons:**
  - 1. Snapshots, Not Diff Lists *(completed)*
  - 2. The Three Areas *(completed)*
  - 3. Commits Are Hashes with Parents *(completed)*
  - 4. Looking Inside .git *(completed)*
- **Practical work:** Learners run every command twice — once for real, once mapping each change onto a drawn diagram of the three areas.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (Why Version Control Exists)
- **Expected competencies:** Can you, in your own words and without notes, explain how Git stores your project as linked snapshots?

### Chapter 3 — Daily Git

- **Directory:** `chapters/03-daily-git`
- **Purpose:** Build the everyday muscle memory: status, add, commit, log and diff, with messages a future reviewer can follow.
- **Learning objectives:**
  - Run the daily cycle and predict the repository state after each step.
  - Answer 'what changed and when' without leaving the terminal.
  - Write messages that explain why, and read the difference in a real history.
  - Decide what belongs in history and keep the rest out deliberately.
- **Concepts:** status, add, commit; log and diff; commit messages; ignoring files.
- **Lessons:**
  - 1. The Core Loop: status, add, commit *(completed)*
  - 2. Reading History with log and diff *(completed)*
  - 3. Commit Messages Worth Reading *(completed)*
  - 4. What Not to Track: .gitignore *(completed)*
- **Practical work:** Learners run a timed daily workflow drill: make changes, inspect, commit with a proper message, verify the history reads like a story.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (The Git Object Model)
- **Expected competencies:** Can you, in your own words and without notes, run the daily cycle and predict the repository state after each step?

### Chapter 4 — Branching and Merging

- **Directory:** `chapters/04-branching-and-merging`
- **Purpose:** Unlock the workflow that makes Git powerful: parallel lines of work, safe merges and honest conflict resolution.
- **Learning objectives:**
  - Explain a branch as a movable label and prove it with a diagram.
  - Run parallel workstreams and inspect the commit graph.
  - Combine branches in the fast-forward and three-way shapes.
  - Understand conflict markers, resolve real conflicts and verify the merge.
- **Concepts:** branches; merge; merge conflicts; branch naming.
- **Lessons:**
  - 1. What a Branch Really Is *(completed)*
  - 2. Creating and Switching Branches *(completed)*
  - 3. Merging *(completed)*
  - 4. Resolving Conflicts without Fear *(completed)*
- **Practical work:** Learners branch, diverge and merge a real project, then deliberately create and resolve three conflicts of different shapes.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Daily Git)
- **Expected competencies:** Can you, in your own words and without notes, explain a branch as a movable label and prove it with a diagram?

### Chapter 5 — Remote Work and GitHub

- **Directory:** `chapters/05-remote-work-and-github`
- **Purpose:** Put the repository where collaboration happens: remotes, pushes, pulls and the forking model GitHub popularised.
- **Learning objectives:**
  - Explain origin and tracking branches, and where your work actually lives.
  - Move work between local and remote and explain the fetch-merge distinction.
  - Explain the fork workflow and keep a fork synced with its parent project.
  - Resolve divergent histories with pull strategies chosen on purpose.
- **Concepts:** remotes; clone, push, pull; fork and upstream; origin tracking.
- **Lessons:**
  - 1. What a Remote Is *(completed)*
  - 2. clone, push, pull *(completed)*
  - 3. Fork and Upstream *(completed)*
  - 4. When Remotes Disagree *(completed)*
- **Practical work:** Learners clone, fork, sync with upstream and keep two clones of the same repo consistent after divergent changes.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Branching and Merging)
- **Expected competencies:** Can you, in your own words and without notes, explain origin and tracking branches, and where your work actually lives?

### Chapter 6 — Pull Requests and Code Review

- **Directory:** `chapters/06-pull-requests-and-code-review`
- **Purpose:** Learn the collaboration layer the industry runs on: issues, pull requests, reviews and the social protocol of good changes.
- **Learning objectives:**
  - Write issues that explain the problem, the evidence and the expected result.
  - Open PRs with the context a reviewer needs, and size them for sanity.
  - Give kind, specific, technical reviews and respond to them gracefully.
  - Split work into reviewable PRs deliberately rather than by accident.
- **Concepts:** issues; pull requests; review etiquette; small changes.
- **Lessons:**
  - 1. Issues: Where Work Is Described *(completed)*
  - 2. Pull Requests: Where Work Is Judged *(completed)*
  - 3. Reviewing Code like a Professional *(completed)*
  - 4. Keeping Changes Small *(completed)*
- **Practical work:** Learners exchange three real pull requests and reviews on a shared sandbox project, with review checklists.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Remote Work and GitHub)
- **Expected competencies:** Can you, in your own words and without notes, write issues that explain the problem, the evidence and the expected result?

### Chapter 7 — Fixing Mistakes

- **Directory:** `chapters/07-fixing-mistakes`
- **Purpose:** Remove the fear: the recovery tools for every common disaster — staged mistakes, bad commits, lost work — with a calm drill for each.
- **Learning objectives:**
  - Undo staging-area and working-directory mistakes without touching history.
  - Choose between reset and revert from whether the commit has been shared.
  - Recover 'lost' commits and branches and prove Git almost never forgets.
  - Park half-finished work safely and restore it later.
- **Concepts:** restore and reset; revert; reflog; stash.
- **Lessons:**
  - 1. Unstaging and Unmodifying *(completed)*
  - 2. Undoing Commits: reset and revert *(completed)*
  - 3. The Safety Net: reflog *(completed)*
  - 4. Shelving Work: stash *(completed)*
- **Practical work:** Learners complete a staged recovery sequence using restore, reset, revert, reflog and stash in disposable repositories, then explain the risks and verify each recovered state.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Pull Requests and Code Review)
- **Expected competencies:** Can you, in your own words and without notes, undo staging-area and working-directory mistakes without touching history?

### Chapter 8 — History Craft

- **Directory:** `chapters/08-history-craft`
- **Purpose:** Keep a readable history at team scale: interactive rebases used safely, tags, and the convention debates settled by policy.
- **Learning objectives:**
  - Rebase a branch and state the rule that keeps public history trustworthy.
  - Squash and reorder unpushed commits with an interactive rebase.
  - Mark versions and explain tags versus branches.
  - Compare history policies and adopt one with written reasons.
- **Concepts:** interactive rebase; safe rebase rules; tagging; history conventions.
- **Lessons:**
  - 1. Rebasing, Safely *(completed)*
  - 2. Rewriting Your Own Mess *(completed)*
  - 3. Tagging Releases *(completed)*
  - 4. Choosing Team Conventions *(completed)*
- **Practical work:** Learners rebase and clean a private feature branch on a scratch repo, compare history shapes, tag an approved practice release commit and write a team policy for shared history and release conventions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Fixing Mistakes)
- **Expected competencies:** Can you, in your own words and without notes, rebase a branch and state the rule that keeps public history trustworthy?

### Chapter 9 — The Professional Toolbelt

- **Directory:** `chapters/09-the-professional-toolbelt`
- **Purpose:** Round out the developer's everyday kit: the terminal, editor mastery, search and the debugging tools every team expects.
- **Learning objectives:**
  - Navigate, inspect and control a machine fluently from the command line.
  - Configure an editor for navigation, multi-cursor edits and Git integration.
  - Locate code and log evidence fast with structured search.
  - Build a small personal toolkit and document your own workflow.
- **Concepts:** terminal fluency; editor mastery; searching with grep; developer tooling.
- **Lessons:**
  - 1. The Terminal without Terror *(completed)*
  - 2. Your Editor, Mastered *(completed)*
  - 3. Finding Things: search tools *(completed)*
  - 4. Tools of the Trade *(completed)*
- **Practical work:** Learners complete a terminal navigation and inspection drill, customise an editor workspace, search source and logs with appropriate filters, and document a reproducible project toolchain.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (History Craft)
- **Expected competencies:** Can you, in your own words and without notes, navigate, inspect and control a machine fluently from the command line?

### Chapter 10 — Capstone and Final Assessment

- **Directory:** `chapters/10-capstone-and-final-assessment`
- **Purpose:** Demonstrate the complete Git and GitHub workflow through a reviewed multi-PR project, a safe recovery drill and a consolidated assessment.
- **Learning objectives:**
  - Contribute three focused, reviewed pull requests to a shared project with a clean history.
  - Review another person's work, respond to feedback and resolve a conflict deliberately.
  - Pass a scripted disaster drill using the course's recovery tools and verify the result.
  - Complete a course-wide assessment and choose a next specialisation using evidence.
- **Concepts:** collaboration exercise; workflow ownership; controlled recovery; assessment rubric; evidence portfolio; next specialisation.
- **Lessons:**
  - 1. The Collaboration Exercise *(completed)*
  - 2. Recovery Under Pressure *(completed)*
  - 3. Final Assessment and Next Steps *(completed)*
- **Practical work:** Learners prepare a permitted shared project, contribute three scoped PRs, conduct independent reviews, resolve a conflict, verify the integrated target branch and create or document a practice release tag. In a disposable local repository, they complete selected recovery incidents covering staging, reset/revert, reflog, stash and conflict handling.
- **Assessment:** 100 points — course knowledge (20), collaboration capstone (40), recovery drill (20) and professional practice/evidence (20). Recommended pass: 70/100, plus at least 10/20 knowledge, 24/40 collaboration and 12/20 recovery.
- **Dependencies:** Chapter 9 (The Professional Toolbelt)
- **Expected competencies:** Can you demonstrate a reviewed team contribution, safely recover controlled mistakes and explain the evidence behind your next learning direction?
## Course Progression Map

```text
START
  ↓ 1. Why Version Control Exists
  ↓ 2. The Git Object Model
  ↓ 3. Daily Git
  ↓ 4. Branching and Merging
  ↓ 5. Remote Work and GitHub
  ↓ 6. Pull Requests and Code Review
  ↓ 7. Fixing Mistakes
  ↓ 8. History Craft
  ↓ 9. The Professional Toolbelt
  ↓ 10. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners attempt to merge two zip-file 'project versions' by hand, then install Git and commit a file, feeling the difference.
- Chapter 2: Learners run every command twice — once for real, once mapping each change onto a drawn diagram of the three areas.
- Chapter 3: Learners run a timed daily workflow drill: make changes, inspect, commit with a proper message, verify the history reads like a story.
- Chapter 4: Learners branch, diverge and merge a real project, then deliberately create and resolve three conflicts of different shapes.
- Chapter 5: Learners clone, fork, sync with upstream and keep two clones of the same repo consistent after divergent changes.
- Chapter 6: Learners exchange three real pull requests and reviews on a shared sandbox project, with review checklists.
- Chapter 7: Learners survive a gauntlet of six scripted disasters using restore, reset, revert, reflog and stash, timed.
- Chapter 8: Learners clean a messy feature branch with an interactive rebase on a scratch repo and discuss exactly when it was safe.
- Chapter 9: Learners complete a timed terminal drill: navigate, search, inspect logs and edit a config, then customise their editor.
- Chapter 10: Learners complete three focused and reviewed PRs, resolve a conflict, verify integration and record a practice release; then run a controlled recovery drill and submit the 100-point final assessment portfolio.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a 100-point consolidated assessment: course knowledge (20), collaboration capstone (40), recovery drill (20) and professional practice/evidence (20). The recommended pass is 70/100, with minimums of 10/20 in knowledge, 24/40 in collaboration and 12/20 in recovery. A chapter is mastered when a learner can explain its concepts and demonstrate its practical outcomes.

## Glossary Requirements

Important Git, GitHub & Developer Tools terminology (for example: the problem: file chaos, what version control gives you, installation, snapshots not diffs, commits and hashes, working directory, staging area, repository, the .git folder, status, add, commit) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Pro Git, 2nd edition (git-scm.com/book) — free online, the official book.
- The Git man pages and git help <command> — the authoritative reference.
- GitHub's official documentation and skills (docs.github.com, skills.github.com).
- Oh Shit, Git!?! (ohshitgit.com) — the classic emergency recovery reference.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches version control and the professional toolbelt. Platform-specific CI/CD pipelines belong to the DevOps course, and open-source project management at scale belongs to the Projects course — this course owns the fundamentals they assume.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
