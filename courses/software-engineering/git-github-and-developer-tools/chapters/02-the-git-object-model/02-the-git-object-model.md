---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
chapter_number: 2
title: "The Git Object Model"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
order: 2
---

# Chapter 2 — The Git Object Model

## Chapter Overview

This chapter explains how Git represents a project's saved history. Learners move from the snapshot model to the three areas, then inspect commit identity, parent links and the repository's internal layout. The goal is to replace the impression that Git is magic with a practical mental model of the data it records and the commands that move changes.

The four lessons use one small practice repository throughout. Every command is paired with an explanation of what it compares, reads or changes.

## Why This Chapter Matters

Daily Git commands are easier to use safely when learners know what they are doing. Understanding snapshots helps explain commits. Understanding the index helps explain why `git add` is separate from `git commit`. Understanding parent links helps explain history and branches. Looking inside `.git` connects the visible commands to the data Git stores.

These ideas are prerequisites for the daily workflow, branching, merging, remote collaboration and safe recovery covered later in the course.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain how Git represents project states through commits, trees and blobs.
- Distinguish a logical snapshot from a diff calculated between snapshots.
- Explain the working tree, staging area (index) and local repository.
- Predict what `git add`, `git commit`, `git diff` and `git diff --staged` do.
- Explain object IDs, commit metadata, parent links and commit ancestry.
- Inspect commits, trees, references and the repository directory using read-only Git commands.
- Explain why repository internals should not be edited manually.

## Prerequisites

Chapter 1 (Why Version Control Exists). Learners should have Git installed, a configured commit identity and access to a practice repository with at least one commit.

## Chapter Concepts

1. Snapshots, trees, blobs and diffs.
2. Working tree, staging area and repository.
3. Object IDs, commits, parent links and history graphs.
4. The `.git` directory, object database, references, HEAD and index.

## Lessons

1. [Snapshots, Not Diff Lists](./lessons/01-snapshots-not-diff-lists.md) — **completed**.
2. [The Three Areas](./lessons/02-the-three-areas.md) — **completed**.
3. [Commits Are Hashes with Parents](./lessons/03-commits-are-hashes-with-parents.md) — **completed**.
4. [Looking Inside .git](./lessons/04-looking-inside-git.md) — **completed**.

All four lessons now contain complete learner-facing manuscripts. They are marked `completed`, not `published`; publication status changes only after the content is actually live on the website.

## Practical Activities

Learners:

- Create several commits and draw the project snapshot represented by each one.
- Compare two commits with `git diff` and inspect the saved tree with `git ls-tree`.
- Move changes through the working tree, index and local repository, checking each state with `git status`, `git diff` and `git diff --staged`.
- Inspect a commit with `git cat-file -p HEAD`, identify its tree and parent, and trace one parent commit.
- Locate the Git directory and inspect its objects, index and references with read-only commands.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Explain why Git's logical history model is snapshot-based even though storage may use compression.
- Explain the difference between a blob, tree and commit.
- Predict which file version is staged after a file is edited more than once.
- Explain what the normal `git add` and `git commit` sequence does.
- Distinguish unstaged and staged differences.
- Identify the tree and parent fields in a commit object.
- Explain why a branch is a reference rather than a field stored inside a commit.
- Identify the roles of `objects`, `refs`, `HEAD`, `index` and `config`.
- Inspect repository internals without modifying them.

## Key Takeaways

- A commit represents a saved project state by pointing to a tree.
- Trees describe names and directory structure; blobs hold file content.
- Git can reuse unchanged content and compress stored objects.
- The working tree is where files are edited; the index is the staged selection; the repository contains saved history.
- `git add` updates the index, and `git commit` records the staged snapshot.
- Commit objects contain tree and parent links plus metadata and a message.
- Branch names are movable references to commits.
- The `.git` directory stores Git's internal data; inspect it with Git commands rather than editing it directly.

## Visual Assets

Original SVG teaching diagrams are stored beside the lesson manuscripts:

- [Snapshot objects diagram](./lessons/01-snapshot-objects.svg) — shows two project snapshots reusing unchanged file content.
- [Three areas workflow diagram](./lessons/02-three-areas-flow.svg) — shows the working tree, index and repository, with the two main diff comparisons.
- [Commit parent graph](./lessons/03-commit-parent-graph.svg) — shows an ordinary parent chain and a merge commit with two parents.
- [Git directory map](./lessons/04-git-directory-map.svg) — maps common internal files and folders within `.git`.

The diagrams are embedded in their corresponding lessons with descriptive alt text. They are original, static SVG assets suitable for Markdown, website rendering and document export.

## Further Reading

- [Pro Git — Git Internals: Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects)
- [Pro Git — What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git)
- [Git documentation — Git's core data model](https://git-scm.com/docs/gitdatamodel)
- [Git documentation — git add](https://git-scm.com/docs/git-add)
- [Git documentation — Repository layout](https://git-scm.com/docs/gitrepository-layout)
- [Git documentation — git cat-file](https://git-scm.com/docs/git-cat-file)

## Status

Chapter 2 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` while the remaining chapters are still being written and the publication process is incomplete.
