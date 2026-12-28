---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01
chapter_number: 1
title: "Why Version Control Exists"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
order: 1
---

# Chapter 1 — Why Version Control Exists

## Chapter Overview

This chapter introduces the problem that version control solves. Learners first recognise the confusion caused by manual project copies, mystery changes and overwritten work. They then understand the practical benefits of version control and install Git, configure their commit identity and create a first local repository.

The chapter starts from zero. No programming language, Git knowledge, GitHub account or terminal experience is assumed.

## Why This Chapter Matters

Software projects change constantly. Without a reliable way to record those changes, developers can lose working code, overwrite useful work, forget why a file was edited or struggle to combine contributions from different people. Version control provides a structured way to manage a project's history.

The ideas in this chapter prepare learners for the Git object model, daily commands, branching, remote collaboration and professional developer tools taught later in the course.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain what version control is and why it is useful in software development.
- Recognise the weaknesses of manually copied project folders.
- Describe history, rollback, branching, comparison and collaboration as practical capabilities.
- Distinguish Git from GitHub.
- Install Git on Windows, macOS or Linux and verify that it works.
- Configure a commit name and email address.
- Create a local repository and record a first commit.

## Prerequisites

None. Learners need only a computer, permission to install software, a text editor and a basic ability to open a terminal. Every new technical term is explained in its lesson.

## Chapter Concepts

1. The problem: file chaos, mystery changes and accidental overwrites.
2. What version control provides: history, checkpoints, rollback, branches and collaboration.
3. Git installation, commit identity and a first local repository.

## Lessons

1. [Introduction to Git, GitHub & Developer Tools](./lessons/01-introduction-to-git-github-developer-tools.md) — **published** (preserved verbatim).
2. [The Problem You Already Have](./lessons/02-the-problem-you-already-have.md) — **completed**.
3. [What Version Control Actually Gives You](./lessons/03-what-version-control-actually-gives-you.md) — **completed**.
4. [Installing and Identifying Yourself](./lessons/04-installing-and-identifying-yourself.md) — **completed**.

The first lesson remains the original live introduction. The other three are complete learner-facing manuscripts and are not marked published until they have actually been deployed to the website.

## Practical Activities

Learners:

- Create multiple manual copies of a sample project and identify the confusion they create.
- Combine two small sets of changes by hand, then discuss what becomes difficult when two people edit the same line.
- Map history, rollback, branching and collaboration to a project they know.
- Install Git, configure their author identity, create a local repository and record a first commit.
- Verify the repository with `git status` and `git log -1 --oneline`.

## Knowledge Check

A learner has mastered this chapter when they can:

- Explain why manual copies do not provide a dependable project history.
- Identify mystery changes, overwrites and collaboration risks.
- Explain what a version-control system contributes.
- Distinguish Git from GitHub.
- Install Git and confirm its availability from a terminal.
- Configure `user.name` and `user.email` without confusing them with account passwords.
- Initialise a repository and record a first local commit.

## Key Takeaways

- Manual folder copies are easy to start but difficult to manage as a project grows.
- A project history helps developers understand what changed and why.
- Version control supports comparison, recovery, branching and collaboration.
- Git is the version-control system; GitHub hosts Git repositories and adds collaboration services.
- A local Git commit is not automatically uploaded to GitHub.
- Good history does not replace tests, communication or secure credential handling.

## Visual Assets

Original SVG diagrams included in the learner-facing lessons:

- `02-folder-copy-chaos.svg` — illustrates the confusion caused by manually copied project folders.
- `03-version-control-history.svg` — illustrates useful project checkpoints.
- `03-version-control-collaboration.svg` — illustrates separate work, review and combination.
- `04-git-installation-flow.svg` — shows the installation and configuration sequence.
- `04-first-local-commit.svg` — shows the first local repository checkpoint.

All diagrams are embedded with descriptive alt text and stored beside their lesson manuscripts for GitHub, DOCX and website use.

## Further Reading

- [Pro Git — Getting Started: About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [Git official installation instructions](https://git-scm.com/install)
- [GitHub Docs — About Git](https://docs.github.com/en/get-started/using-git/about-git)
- [GitHub Docs — What is GitHub?](https://docs.github.com/en/get-started/start-your-journey/what-is-github)
- [GitHub Docs — Set up Git](https://docs.github.com/en/get-started/git-basics/set-up-git)

## Status

Chapter 1 is manuscript-complete. Its published introductory lesson remains unchanged; its other three lessons are marked `completed`. The chapter is ready for editorial review and publication preparation.
