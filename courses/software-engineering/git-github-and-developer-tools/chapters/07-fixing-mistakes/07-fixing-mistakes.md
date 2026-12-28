---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07
chapter_number: 7
title: "Fixing Mistakes"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Fixing Mistakes

## Chapter Overview

This chapter teaches learners to recover from everyday Git mistakes in a deliberate, low-risk way. It starts with file changes that have not been committed, moves to commits and shared history, then introduces the reflog as a way to locate previous local reference positions. It finishes with stash, which lets developers pause temporary work and resume it later.

The central rule is to inspect before acting. Learners identify whether work is in the working tree, staging area or commit history, then choose a command that changes only the state they intend to change. Destructive commands are clearly identified and practised only in disposable repositories.

## Why This Chapter Matters

Every developer makes mistakes: staging the wrong file, discarding a useful edit, committing too early, moving a branch to the wrong commit or needing to switch tasks with unfinished work. The danger is not making a mistake; it is reacting without understanding which part of the repository a command will change.

Chapter 6 taught how to review and merge proposed work. Chapter 7 focuses on recovery after work has gone wrong. Learners practise safe file-level correction, distinguish reset from revert, use reflog to locate lost commits and stash temporary changes without confusing a local stash with a backup.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Inspect the working tree, staging area and repository history before recovery.
- Unstage tracked or newly created files without deleting their working copies.
- Restore a tracked file from the index or from a chosen commit.
- Use patch mode to restore selected portions of a file.
- Explain how soft, mixed and hard reset affect the branch pointer, index and working tree.
- Undo private, unpublished commits with an appropriate reset mode.
- Reverse a shared commit with a new revert commit.
- Resolve or abort a revert operation when conflicts occur.
- Inspect local reflogs and identify a previous commit position.
- Create a rescue branch before attempting more disruptive recovery.
- Explain the limitations of reflog and why it is not a backup.
- Save, inspect, apply, pop and drop stashes safely.
- Include untracked files when needed and handle stash conflicts.
- Choose between stash and a temporary branch commit based on how long the work must be preserved or shared.

## Prerequisites

Chapter 6 (Pull Requests and Code Review). Learners should understand commits, branches, the working tree, the staging area, pull requests and the difference between private and shared work. Git should be installed, and all risky exercises must use disposable repositories rather than important project folders.

## Chapter Concepts

1. **Unstaging and unmodifying:** use restore to change the index or working tree without moving commit history.
2. **Reset and revert:** understand when to move a local branch pointer and when to add a corrective commit.
3. **Reflog:** find previous local reference positions and preserve a candidate commit with a rescue branch.
4. **Stash:** temporarily save local changes, switch tasks and restore the work safely.

## Lessons

1. [Unstaging and Unmodifying](./lessons/01-unstaging-and-unmodifying.md) — **completed**.
2. [Undoing Commits: reset and revert](./lessons/02-undoing-commits-reset-and-revert.md) — **completed**.
3. [The Safety Net: reflog](./lessons/03-the-safety-net-reflog.md) — **completed**.
4. [Shelving Work: stash](./lessons/04-shelving-work-stash.md) — **completed**.

All four lessons contain full learner-facing manuscripts with explanations, step-by-step commands, safe worked examples, practical exercises, answer guidance, common mistakes, summaries, key terminology, knowledge checks and official references. Each lesson is marked `completed`, not `published`; publication status changes only after the content is live on the website.

## Practical Activities

Use a disposable practice repository for each recovery drill.

- **Staging mistake:** stage several changes, unstage one tracked file and one new file, then confirm the edits remain available.
- **Working-tree mistake:** compare `git diff` and `git diff --staged), then restore one named file from the index and inspect the result.
- **Selective recovery:** use `git restore --patch` on a disposable edit to choose which hunk to discard.
- **Local commit mistake:** make a small commit, undo it with a soft or mixed reset and recommit the intended change.
- **Shared-history correction:** create a commit and reverse it using `git revert), then inspect the original and corrective commits.
- **Revert conflict:** practise resolving a conflict, staging the result and continuing or aborting the revert.
- **Lost commit:** move a disposable branch backwards, locate the former commit in the reflog and create a rescue branch at the verified hash.
- **Pause and resume:** create staged, unstaged and untracked changes; stash them with a message, switch branches, return and apply the stash.
- **Conflict and cleanup:** practise applying a stash when the target branch has changed, inspect the conflict, verify the restored work and only then drop the entry.

The chapter's recovery drills should be performed in test repositories. Do not use `git reset --hard`, broad restore commands, stash clearing or manual cleanup against valuable work as a learning exercise.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Identify which Git area contains a change and select the correct restore command.
- Explain the difference between unstaging a file and discarding its working-tree edits.
- Compare soft, mixed and hard reset accurately.
- Choose reset for appropriate unpublished history and revert for shared commits.
- Explain what happens to history after a revert.
- Resolve a revert conflict or abort the operation.
- Find and verify a previous commit using the reflog.
- Recover a commit by creating a rescue branch without immediately moving the current branch.
- Explain what reflog cannot recover and why it is temporary and local.
- Save and inspect stashes, distinguish apply from pop and include untracked files deliberately.
- Handle stash conflicts and verify restored changes before dropping a stash.
- Choose a temporary branch commit rather than stash when work must be shared or preserved long term.

## Key Takeaways

- Inspect `git status), `git diff) and `git diff --staged) before changing repository state.
- `git restore --staged FILE) unstages a file while preserving its working-tree edits.
- `git restore FILE) replaces unstaged working-tree edits with the index version.
- Reset moves the current branch pointer; soft, mixed and hard reset have different effects on the index and working tree.
- Revert adds a new commit that reverses an earlier commit, so it is usually safer for shared history.
- The reflog records local reference movements and can help recover commits no longer visible from the current branch.
- A rescue branch preserves a candidate commit before more recovery operations are attempted.
- Reflog is not a backup and does not normally recover uncommitted edits that were discarded.
- Stash temporarily saves local changes; apply keeps the stash entry, while pop removes it after successful application.
- Include untracked files explicitly with `-u), and be cautious with ignored files.
- Important or shared work is usually better preserved on a branch with commits than in a temporary stash.

## Visual Assets

Original SVG diagrams are stored beside the lesson manuscripts:

- [Unstaging and unmodifying areas](./lessons/unstaging-and-unmodifying-areas.svg) — maps committed history, the index and the working tree to the restore commands that affect them.
- [Reset versus revert](./lessons/reset-vs-revert-history.svg) — compares moving a branch pointer with adding a corrective commit.
- [Reflog recovery path](./lessons/reflog-recovery-path.svg) — shows how to inspect, verify and preserve a lost commit using a rescue branch.
- [Stash pause and resume](./lessons/stash-pause-resume-work.svg) — shows the sequence for saving, switching tasks, restoring and verifying unfinished work.

Each diagram is embedded in its corresponding lesson with descriptive alt text. The static SVGs are portable for Markdown, website rendering and document export.

## Further Reading

- [Git documentation — git restore](https://git-scm.com/docs/git-restore)
- [Git documentation — git reset](https://git-scm.com/docs/git-reset)
- [Git documentation — git revert](https://git-scm.com/docs/git-revert)
- [Git documentation — git reflog](https://git-scm.com/docs/git-reflog)
- [Git documentation — git stash](https://git-scm.com/docs/git-stash)
- [Pro Git — Undoing Things](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things)
- [Pro Git — Stashing and Cleaning](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning)
- [Pro Git — Maintenance and Data Recovery](https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery)

## Status

Chapter 7 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` because later chapters and the publication process are still incomplete.
