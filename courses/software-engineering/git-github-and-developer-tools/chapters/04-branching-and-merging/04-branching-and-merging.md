---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04
chapter_number: 4
title: "Branching and Merging"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
order: 4
---

# Chapter 4 — Branching and Merging

## Chapter Overview

This chapter teaches learners how to develop work on separate lines and bring it together safely. It begins with the branch model: a branch is a movable name pointing to a commit, not a separate copy of the project. Learners then create and switch branches, inspect the commit graph, perform fast-forward and three-way merges, and resolve conflicts deliberately.

The practical work uses disposable repositories so learners can experiment without risking important project history.

## Why This Chapter Matters

A software project changes in many directions. Developers may work on a new feature, correct a bug or improve documentation while the primary development line continues to move. Branches make those separate lines of work possible.

Merging brings the work together. Understanding fast-forward and three-way merges helps learners predict what Git will do. Understanding conflicts helps them resolve ambiguous changes without losing important work or blindly accepting one side.

These skills prepare learners for remote collaboration, pull requests and code review in the next chapters.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain a Git branch as a named pointer to a commit.
- Describe how branch pointers move when commits are created.
- Create, list, switch, rename and safely delete local branches.
- Use clear branch names for features, fixes, tests and documentation.
- Explain the roles of the current branch and source branch in a merge.
- Identify and perform fast-forward and three-way merges.
- Explain the role of the common ancestor and merge commit.
- Recognise content, add/add and delete/modify conflicts.
- Resolve conflicted files, stage the result and complete or abort a merge.
- Verify the final history and test the combined project.

## Prerequisites

Chapter 3 (Daily Git). Learners should know how to inspect repository status, create commits, read history and use a disposable practice repository. Git should be installed and the commit identity configured.

## Chapter Concepts

1. Branches as movable references to commits.
2. Creating, switching, naming, renaming and deleting local branches.
3. Fast-forward and three-way merges.
4. Merge conflicts, conflict markers, safe resolution and verification.

## Lessons

1. [What a Branch Really Is](./lessons/01-what-a-branch-really-is.md) — **completed**.
2. [Creating and Switching Branches](./lessons/02-creating-and-switching-branches.md) — **completed**.
3. [Merging](./lessons/03-merging.md) — **completed**.
4. [Resolving Conflicts without Fear](./lessons/04-resolving-conflicts-without-fear.md) — **completed**.

All four lessons contain complete learner-facing manuscripts with worked command examples, exercises, answer guidance, common mistakes, summaries, key terminology and knowledge checks. They are marked `completed`, not `published`; publication status changes only after the content is actually live on the website.

## Practical Activities

Learners:

- Draw a commit graph and show two branch labels pointing to a shared commit.
- Create two feature branches from a common starting point and make separate commits.
- Switch between branches and compare the checked-out project states.
- Perform a fast-forward merge and explain why Git did not need a merge commit.
- Create diverged histories and perform a three-way merge, then inspect the merge commit's two parent links.
- Deliberately create and resolve a same-line content conflict.
- Practise add/add and delete/modify conflicts in separate disposable repositories.
- Use `git status` to identify unresolved paths, stage the final result and complete or abort the merge.
- Review the final history and run relevant tests or checks.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Explain the difference between a branch, commit and working tree.
- Explain why creating a branch does not copy all project files or create a commit.
- Use `git switch -c`, `git switch` and `git branch` correctly.
- Describe why clean or safely preserved working-tree changes matter before switching or merging.
- Identify which branch receives changes during `git merge source`.
- Explain when Git can fast-forward and when it needs a three-way merge.
- Identify the common ancestor and two branch tips used in a simple three-way merge.
- Recognise a merge commit by its parent links.
- Read conflict markers and explain HEAD versus the incoming side.
- Resolve and stage conflicting files, complete a merge and verify the result.
- Abort an in-progress merge when necessary and explain why a clean pre-merge state is safer.
- Run tests or other checks after a successful merge.

## Key Takeaways

- A branch is a named pointer to a commit; it is not a second project folder.
- Creating a branch adds a pointer at an existing commit.
- A commit normally advances the branch currently checked out.
- `git switch -c name` creates and switches to a new branch.
- The current branch receives the changes from the branch named in `git merge source`.
- A fast-forward merge moves the destination pointer forward without creating a merge commit.
- A three-way merge combines changes from the common ancestor and both branch tips, normally creating a merge commit with two parents.
- A conflict means Git needs a human decision; it does not mean the work is lost.
- Resolve conflicts by editing the intended final content, staging it and completing the merge.
- A completed merge must still be reviewed and tested.

## Visual Assets

Original SVG teaching diagrams are stored beside the lesson manuscripts:

- [Branch pointer graph](./lessons/01-branch-pointer-graph.svg) — shows shared history and a feature branch advancing independently of main.
- [Branch workflow](./lessons/02-branch-workflow.svg) — shows creating and switching to a feature branch and inspecting its history.
- [Fast-forward versus three-way merge](./lessons/03-fast-forward-vs-three-way.svg) — compares pointer movement with a merge commit that records two parent histories.
- [Merge conflict resolution](./lessons/04-merge-conflict-resolution.svg) — shows inspection, editing, staging, merge continuation and verification, with an abort path.

Each diagram is embedded in its corresponding lesson with descriptive alt text. These original static SVG assets are intended for Markdown, website rendering and document export.

## Further Reading

- [Pro Git — Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Pro Git — Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Pro Git — Basic Merge Conflicts](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git documentation — git switch](https://git-scm.com/docs/git-switch)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [Git documentation — git merge](https://git-scm.com/docs/git-merge)
- [Git documentation — git merge-base](https://git-scm.com/docs/git-merge-base)
- [Git documentation — git status](https://git-scm.com/docs/git-status)

## Status

Chapter 4 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` while the remaining chapters are still being written and the publication process is incomplete.
