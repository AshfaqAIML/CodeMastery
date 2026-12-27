---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH01-L09
title: "Git Fundamentals"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH01
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-9-git-fundamentals"
---

**Summary.** Git is one of the most important tools for software developers, data scientists, AI/ML engineers, and MLOps engineers.
**Prerequisites.** None recorded.

---

# Git Fundamentals

Git is one of the most important tools for software developers, data scientists, AI/ML engineers, and MLOps engineers.

Almost every interview asks questions about Git because it is used to manage source code and collaborate with teams.

### Interviewers frequently ask:

- What is Git?

- Why is Git used?

- What is Version Control?

- What is a Repository?

- What is a Commit?

- What is a Branch?

- What is a Merge?

- Common Git Commands?

- Difference between Git and GitHub?

## What is Git?

## Definition

Git is a distributed version control system used to track changes in files and source code.

### Developed by:

### Linus Torvalds

in 2005.

## Why It Is Used

### Git helps developers:

- Track code changes

- Collaborate with teams

- Maintain project history

- Revert mistakes

## Easy Example

### Without Git:

### project_final.pyproject_final_v2.pyproject_final_latest.pyproject_final_final_final.py

Confusing.

### With Git:

### Project History↓Version Tracking

## Important Interview Questions

- What is Git?

- Why is Git used?

## Short Interview Answer

Git is a distributed version control system used to track and manage changes in source code.

## Quick Revision Sheet

### Git↓Version Control System

## What is Version Control?

## Definition

Version Control is a system that records changes made to files over time.

## Why It Is Used

### Allows developers to:

- Track history

- Compare versions

- Restore old versions

## Easy Example

### Version 1↓Version 2↓Version 3

Git stores all versions.

## Important Interview Questions

- What is Version Control?

## Short Interview Answer

Version Control is a method of tracking and managing file changes over time.

## Quick Revision Sheet

### Changes↓History↓Recovery

## Why is Git Important for AI/ML Engineers?

## Uses

### Track Model Code

### Track Experiments

### Collaborate with Teams

### Manage Deployments

### Maintain Project History

## Example

### AI Project:

### Training CodeData ProcessingModel DeploymentDocumentation

managed using Git.

## Important Interview Questions

- Why should AI/ML engineers learn Git?

## Short Interview Answer

Git helps AI/ML engineers manage code, experiments, and collaboration efficiently.

## Git Architecture

## Definition

Git maintains project history through snapshots.

## Workflow

### Working Directory↓Staging Area↓Repository

## Components

### Working Directory

Current project files.

### Staging Area

Prepared changes.

### Repository

Permanent Git history.

## Important Interview Questions

- Explain Git architecture.

## Short Interview Answer

Git uses a working directory, staging area, and repository to manage changes.

## Quick Revision Sheet

### Working Directory↓Staging↓Repository

## What is a Repository?

## Definition

A Repository (Repo) is a storage location containing project files and Git history.

## Types

### Local Repository

Stored on your computer.

### Remote Repository

Stored online.

## Examples

- GitHub

- GitLab

- Bitbucket

## Important Interview Questions

- What is a Git repository?

## Short Interview Answer

A repository is a storage location that contains project files and version history.

## Quick Revision Sheet

### Repository↓Project + History

## What is a Commit?

## Definition

A Commit is a saved snapshot of project changes.

## Why It Is Used

Allows tracking project progress.

## Example

### Commit Message:

### Added Login Feature

### Git records:

- What changed

- When it changed

- Who changed it

## Important Interview Questions

- What is a Commit?

## Short Interview Answer

A Commit is a recorded snapshot of project changes.

## Quick Revision Sheet

### Changes↓Commit↓Saved Snapshot

## What is a Branch?

## Definition

A Branch is an independent line of development.

## Why It Is Used

Developers can work on new features without affecting the main code.

## Easy Example

### main├── login-feature├── payment-feature└── dashboard-feature

## Important Interview Questions

- What is a Branch?

## Short Interview Answer

A Branch is a separate development path used for new features or experiments.

## Quick Revision Sheet

### Main Branch↓Feature Branch

## What is Merging?

## Definition

Merging combines changes from one branch into another.

## Example

### login-feature↓Merge↓main

## Why It Is Used

Combines completed work into the primary codebase.

## Important Interview Questions

- What is Merging?

## Short Interview Answer

Merging integrates changes from one branch into another.

## Quick Revision Sheet

### Branch↓Merge↓Main

## What is Git Clone?

## Definition

Copies a remote repository to a local machine.

## Command

### git clone repository_url

## Example

```py
git clone https://github.com/user/project.git
```

## Important Interview Questions

- What does git clone do?

## Short Interview Answer

Git clone creates a local copy of a remote repository.

## Quick Revision Sheet

### Remote Repo↓Local Copy

## What is Git Pull?

## Definition

Downloads latest changes from a remote repository.

## Command

### git pull

## Important Interview Questions

- What is git pull?

## Short Interview Answer

Git pull retrieves and merges changes from a remote repository.

## Quick Revision Sheet

### Remote Updates↓Local Repository

## What is Git Push?

## Definition

Uploads local commits to a remote repository.

## Command

### git push

## Important Interview Questions

- What is git push?

## Short Interview Answer

Git push sends local commits to a remote repository.

## Quick Revision Sheet

### Local Changes↓Remote Repository

## Common Git Commands

## Initialize Repository

### git init

## Check Status

### git status

## Add Files

git add .

## Create Commit

### git commit -m "message"

## View History

### git log

## Create Branch

### git branch branch_name

## Switch Branch

### git checkout branch_name

## Merge Branch

### git merge branch_name

## Important Interview Questions

- Name some common Git commands.

## Short Interview Answer

Common Git commands include git init, git add, git commit, git status, git branch, git merge, git push, and git pull.

## Git vs GitHub

A very common interview question.

## Important Interview Questions

- Difference between Git and GitHub?

## Short Interview Answer

Git is a version control system, while GitHub is a platform for hosting Git repositories.

## Quick Revision Sheet

### Git↓Version ControlGitHub↓Repository Hosting

## Real-World AI/ML Workflow

### Write Code↓git add↓git commit↓git push↓GitHub↓Team Collaboration

## Advantages of Git

## Definition

Benefits of Git.

### Version Tracking

### Collaboration

### Branching

### Backup

### History Management

## Important Interview Questions

- Advantages of Git?

## Short Interview Answer

Git provides version tracking, collaboration, branching, and project history management.

## Quick Revision Sheet

### ✓ Track Changes✓ Collaboration✓ History

## Limitations of Git

## Definition

Challenges of Git.

### Learning Curve

### Merge Conflicts

### Command Complexity

## Important Interview Questions

- Limitations of Git?

## Short Interview Answer

Git can be complex for beginners and may produce merge conflicts.

## Quick Revision Sheet

### ✗ Learning Curve✗ Merge Conflicts

## Frequently Asked Interview Questions

## Q1. What is Git?

### Answer

A distributed version control system for tracking code changes.

## Q2. What is Version Control?

### Answer

A system that tracks file changes over time.

## Q3. What is a Repository?

### Answer

A storage location containing project files and history.

## Q4. What is a Commit?

### Answer

A saved snapshot of project changes.

## Q5. What is a Branch?

### Answer

An independent line of development.

## Q6. What is Merging?

### Answer

Combining changes from one branch into another.

## Q7. What is git clone?

### Answer

Creates a local copy of a remote repository.

## Q8. What is git pull?

### Answer

Downloads changes from a remote repository.

## Q9. What is git push?

### Answer

Uploads local commits to a remote repository.

## Q10. Difference between Git and GitHub?

### Answer

Git tracks changes, while GitHub hosts repositories.

## Chapter 10.1 Quick Revision Sheet

Git↓Version ControlKey Concepts:RepositoryCommitBranchMergeArchitecture:Working Directory↓Staging Area↓RepositoryImportant Commands:git initgit addgit commitgit statusgit pushgit pullGit vs GitHub:Git:Track ChangesGitHub:Host Repositories

## Ultimate Interview Cheat Sheet

GitDefinition:Distributed Version Control SystemPurpose:Track Code ChangesComponents:RepositoryCommitBranchMergeWorkflow:Code↓git add↓git commit↓git pushImportant Commands:git initgit statusgit addgit commitgit branchgit mergegit pushgit pullGit:Version ControlGitHub:Cloud Repository HostingInterview Tip:Commit=Snapshot Of Changes

## Top Interview Questions from Chapter 10.1

- What is Git?

- What is Version Control?

- What is a Repository?

- What is a Commit?

- What is a Branch?

- What is Merging?

- What does git clone do?

- What does git pull do?

- What does git push do?

- Difference between Git and GitHub?

### Model Answer

### What is a Commit in Git?

A Commit is a saved snapshot of changes made to a project. It records what changed, when it changed, and allows developers to track project history over time.

### Progress Check

### ✓ Chapter 10.1 Git Fundamentals

