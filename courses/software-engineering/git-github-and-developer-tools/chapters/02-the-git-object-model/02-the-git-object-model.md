---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
chapter_number: 2
title: "The Git Object Model"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — The Git Object Model

## Chapter Overview

Replace magic with mechanism: snapshots, hashes, and the three areas every command actually moves work between.

## Why This Chapter Matters

This chapter builds directly on Why Version Control Exists (Chapter 1). Replace magic with mechanism: snapshots, hashes, and the three areas every command actually moves work between. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how Git stores your project as linked snapshots.
- Explain working directory, staging area and repository and where each command moves a change.
- Explain commit identity, ancestry and why history cannot quietly change.
- Open the repository's internals and connect each object to what you typed.

## Prerequisites

Chapter 1 (Why Version Control Exists). Each lesson below states its own starting point.

## Chapter Concepts

1. snapshots not diffs
2. commits and hashes
3. working directory, staging area, repository
4. the .git folder

## Lessons

1. [Snapshots, Not Diff Lists](./lessons/01-snapshots-not-diff-lists.md) — status: planned
2. [The Three Areas](./lessons/02-the-three-areas.md) — status: planned
3. [Commits Are Hashes with Parents](./lessons/03-commits-are-hashes-with-parents.md) — status: planned
4. [Looking Inside .git](./lessons/04-looking-inside-git.md) — status: planned

## Practical Activities

Learners run every command twice — once for real, once mapping each change onto a drawn diagram of the three areas.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how Git stores your project as linked snapshots?
- Can you, in your own words and without notes, explain working directory, staging area and repository and where each command moves a change?
- Can you, in your own words and without notes, explain commit identity, ancestry and why history cannot quietly change?
- Can you, in your own words and without notes, open the repository's internals and connect each object to what you typed?

## Key Takeaways

- snapshots not diffs — taught, practised and checked in this chapter.
- commits and hashes — taught, practised and checked in this chapter.
- working directory, staging area, repository — taught, practised and checked in this chapter.
- the .git folder — taught, practised and checked in this chapter.

## Further Reading

- Pro Git, 2nd edition (git-scm.com/book) — free online, the official book.
- The Git man pages and git help <command> — the authoritative reference.
- GitHub's official documentation and skills (docs.github.com, skills.github.com).
- Oh Shit, Git!?! (ohshitgit.com) — the classic emergency recovery reference.
