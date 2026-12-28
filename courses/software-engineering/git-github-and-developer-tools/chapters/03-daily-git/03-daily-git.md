---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03
chapter_number: 3
title: "Daily Git"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
order: 3
---

# Chapter 3 — Daily Git

## Chapter Overview

This chapter turns the object model from Chapter 2 into a repeatable daily workflow. Learners practise inspecting the repository, staging deliberate changes, reviewing the next commit and recording a clear checkpoint. They then learn to investigate project history, compare versions, write useful commit messages and keep generated or private files out of shared history.

The emphasis is on developing reliable habits rather than memorising commands without understanding their effect.

## Why This Chapter Matters

A developer uses Git repeatedly while building and maintaining software. A dependable daily process prevents accidental commits, makes changes easier to investigate and leaves a history that other people can understand.

The chapter also establishes an important boundary: Git should track the files needed to build, test and maintain a project, not every temporary or private file created on one computer. These habits prepare learners for branching, collaboration and code review in later chapters.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Run the everyday inspect, stage, review, commit and verify cycle.
- Explain and use `git status`, `git add`, `git commit`, `git log`, `git show` and `git diff`.
- Distinguish unstaged changes, staged changes and recorded history.
- Compare commits and inspect the history of a particular file.
- Write focused commit subjects and add explanatory bodies when useful.
- Recognise Conventional Commits as an optional team convention.
- Create and test project-wide ignore rules.
- Explain why `.gitignore` does not untrack existing files or remove secrets from old commits.

## Prerequisites

Chapter 2 (The Git Object Model). Learners should understand the working tree, index, commit, parent link and basic repository layout. Git should be installed and configured, and exercises should be performed in a disposable practice repository.

## Chapter Concepts

1. The daily core loop: status, add, review and commit.
2. Reading history and comparing changes with log, show and diff.
3. Writing clear, focused commit messages.
4. Keeping generated, local and private files out of project history with `.gitignore`.

## Lessons

1. [The Core Loop: status, add, commit](./lessons/01-the-core-loop-status-add-commit.md) — **completed**.
2. [Reading History with log and diff](./lessons/02-reading-history-with-log-and-diff.md) — **completed**.
3. [Commit Messages Worth Reading](./lessons/03-commit-messages-worth-reading.md) — **completed**.
4. [What Not to Track: .gitignore](./lessons/04-what-not-to-track-gitignore.md) — **completed**.

All four lessons contain complete learner-facing manuscripts with practical demonstrations, exercises, answer guidance, common mistakes, summaries, key terminology and knowledge checks. They are marked `completed`, not `published`; publication status changes only after the content is actually live on the website.

## Practical Activities

Learners:

- Complete a multi-commit practice project using the inspect, stage, review, commit and verify cycle.
- Stage only selected files while leaving unrelated work unstaged.
- Inspect recent history, the files changed by a commit and the patch between two commits.
- Compare the latest commit with its parent and investigate the history of a selected file.
- Rewrite vague commit subjects into clear messages and practise adding a body when context is needed.
- Create a `.gitignore` for cache folders, dependencies, logs and local environment values.
- Test ignore behaviour with `git check-ignore -v` and distinguish ignored files from already tracked files.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Explain what each step in the daily Git loop does.
- Inspect a repository before staging changes.
- Review the staged diff before committing.
- Explain why `git add -A` should be used only after checking the working tree.
- Use log, show and diff to answer specific history questions.
- Explain the difference between a saved commit and a calculated diff.
- Write concise commit subjects that communicate the change accurately.
- Explain when a longer commit body is useful.
- Explain the role and limits of `.gitignore`.
- Identify what to do if a secret has already been committed.

## Key Takeaways

- Inspect before staging; review the staged changes before committing.
- A commit records the staged selection, not every modification automatically.
- Use `git log` to list history, `git show` to inspect a commit and `git diff` to compare states.
- A clear commit message helps future readers understand the purpose of a change.
- Focused commits make a project's history easier to review and understand.
- `.gitignore` applies to matching untracked paths; it does not remove tracked files or erase old commits.
- Never commit real credentials. If a secret has been committed, revoke or rotate it and follow the repository's history-cleanup procedure.

## Visual Assets

Original SVG teaching diagrams are stored beside the lesson manuscripts:

- [Core loop flow](./lessons/01-core-loop-flow.svg) — shows the inspect, select, review, commit and verify routine.
- [History timeline](./lessons/02-reading-history-timeline.svg) — shows how log, show and diff answer different history questions.
- [Commit message anatomy](./lessons/03-commit-message-anatomy.svg) — shows the subject, blank line and optional explanatory body.
- [Git ignore pattern map](./lessons/04-gitignore-pattern-map.svg) — illustrates ignored files, safe exceptions and the difference between untracked and already tracked files.

Each diagram is embedded in its lesson with descriptive alt text. These original static SVG assets are designed for Markdown, website rendering and document export.

## Further Reading

- [Git documentation — git status](https://git-scm.com/docs/git-status)
- [Git documentation — git log](https://git-scm.com/docs/git-log)
- [Git documentation — git diff](https://git-scm.com/docs/git-diff)
- [Git documentation — gitignore](https://git-scm.com/docs/gitignore)
- [Git documentation — git check-ignore](https://git-scm.com/docs/git-check-ignore)
- [Git User Manual — Creating good commit messages](https://git-scm.com/docs/user-manual)
- [Conventional Commits — Specification](https://www.conventionalcommits.org/en/v1.0.0/)

## Status

Chapter 3 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` while the remaining chapters are still being written and the publication process is incomplete.
