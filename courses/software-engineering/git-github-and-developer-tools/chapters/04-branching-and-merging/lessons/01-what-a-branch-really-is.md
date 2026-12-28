---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04-L01
title: "What a Branch Really Is"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 1
tags: "git-branches,branch-pointers,parallel-development,git-history"
---

# What a Branch Really Is

## Why this matters

Imagine you have a working website. You want to redesign the navigation, but the current version must remain usable while you experiment. You could copy the entire project into a new folder, but then you would have to keep the copies organised and later combine the work by hand.

Git offers a safer idea: a **branch**. A branch lets you create a separate line of development while keeping the existing line available. You can experiment, commit changes and later decide how to combine the work.

The surprising part is that a Git branch is not a complete copy of your project. It is a small named pointer to a commit. The project files and history are already stored by Git; the branch name helps you identify a particular line of work.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a branch as a named pointer to a commit.
- Describe how a branch moves when a new commit is created.
- Distinguish a branch from a commit and from a separate project copy.
- Explain why two branches can share earlier history and later diverge.
- Inspect branches and their commit relationships using Git commands.

## A branch is a movable label

![Commit graph showing commits A, B and C shared by main and feature/navigation, then commit D advancing only the feature branch pointer.](./01-branch-pointer-graph.svg)

In Chapter 2, you learned that a commit points to a saved project snapshot and normally has a parent commit. Think of the commit history as a sequence of saved checkpoints.

A **branch** is a name that points to one commit in that history. The branch name is a convenient label for the latest commit in a particular line of work.

Imagine a bookmark inside a book. The bookmark tells you where you are, but it is not a second copy of the book. A branch works in a similar way: it points to a commit; it does not duplicate all the project files.

A common branch is named `main`. It usually represents the project's primary development line. Teams may also use names such as `develop`, `release` or feature-specific names. The naming policy depends on the project.

## What happens when you create a branch?

Suppose your repository has three commits:

~~~text
A --- B --- C
            ^
           main
~~~

The name `main` points to commit C.

If you create a branch called `feature/navigation` at this point, Git adds another name pointing to the same commit:

~~~text
A --- B --- C
            ^ 
       main |
            +--- feature/navigation
~~~

No new commit has been created yet. Both branch names currently point to the same saved project state.

Now you switch to `feature/navigation`, edit a file and create a commit D:

~~~text
A --- B --- C --- D
            ^     ^
           main  feature/navigation
~~~

The new commit advances the branch you are currently working on. The `main` branch remains at C.

If you later switch to `main` and create another commit E, the history may look like this:

~~~text
             D  feature/navigation
            /
A --- B --- C
            \
             E  main
~~~

The two branches share commits A, B and C. After that point, they have different new commits. This is called **diverging history**: two lines of development have moved forward from a shared point.

The lines can later be brought together with a merge. That process is covered in Lesson 3.

## Branch, commit and working tree are different things

These three terms are related but they do not mean the same thing.

| Item | What it represents |
|---|---|
| Commit | A saved project snapshot and its history information. |
| Branch | A named pointer to a commit. |
| Working tree | The files currently checked out on your computer. |

When you switch branches, Git updates the working tree to match the commit at the branch you selected, subject to the safety checks described in the next lesson.

A branch is not a folder containing a full copy of your project. It is also not a second version of the Git repository. Git can reuse the same stored objects for commits that are shared between branches.

## HEAD: the position you are working from

Git uses a special name called `HEAD` to represent the current checkout position.

In the usual case, `HEAD` refers to the branch you currently have checked out. For example:

~~~text
HEAD -> feature/navigation -> commit D
~~~

This means:

- `HEAD` identifies the current checkout position.
- `feature/navigation` is the current branch name.
- The branch points to commit D.

When you create a new commit while attached to a branch, the branch pointer normally moves forward to that new commit.

There is also a state called **detached HEAD**. In that state, HEAD points directly to a commit rather than symbolically referring to a branch. You may encounter it when inspecting an older commit. It is useful, but creating work there requires extra care so that the new commit does not become difficult to find. We will return to safe recovery and history management later.

## Worked example: inspect the current branch

Open a practice repository that contains at least one commit. Run:

~~~bash
git branch --show-current
~~~

This prints the name of the current branch when HEAD is attached to a local branch.

Now list local branches:

~~~bash
git branch
~~~

Git marks the current branch with an asterisk. The other names are branches you can switch to.

See the commit at the tip of each local branch:

~~~bash
git branch -v
~~~

For a graph view of history and local references, run:

~~~bash
git log --oneline --decorate --graph --all
~~~

The output depends on your repository. In a simple repository with one branch, the graph may be a straight line. After creating more branches and commits, you will see several labels pointing at different commits.

You can also ask Git for the current commit:

~~~bash
git rev-parse HEAD
~~~

The result is the object ID of the commit at the current checkout position. If you create a branch at this point, its pointer will initially refer to this same commit.

## A second example: branches do not copy files

Suppose a project has a `main` branch pointing to commit A. You create a `feature/search` branch at A.

At first, both branch names point to the same commit. There is no duplicated project directory. When you add a commit to the feature branch, Git records the new project state and moves the feature pointer. The main pointer stays where it was.

This means you can work on the search feature while the main branch continues to identify the stable checkpoint. The actual workflow for creating and switching between these branches comes next.

## Practical exercise: draw the pointer movement

Use a practice repository with one commit.

1. Run `git branch --show-current`.
2. Run `git branch -v`.
3. Record the output of `git rev-parse HEAD`.
4. Create a second branch at the current commit using a command you will learn in the next lesson, or use the following command now:

~~~bash
git branch feature/branch-diagram
~~~

5. Run `git branch -v` again.
6. Run `git log --oneline --decorate --graph --all`.

Draw the commit and place both branch names beside it. At this stage, both names should point to the same commit.

### Answer guidance

The new branch points to the same commit as the branch you were previously using. The command creates a branch pointer; it does not create a commit or copy the project files. You should see both branch names in the output of `git branch -v`.

## Common mistakes

- **Thinking a branch is a complete copy of the repository.** It is a named pointer to a commit.
- **Thinking creating a branch creates a new commit.** It creates a branch reference at an existing commit.
- **Thinking every branch has a separate copy of every file.** Git uses the commit and object model to represent shared history efficiently.
- **Thinking HEAD and the branch name are identical.** HEAD usually refers to the current branch, while the branch points to a commit.
- **Thinking a branch name is permanently attached to one commit.** The pointer normally moves when you create new commits on that branch.
- **Assuming the word `main` has special powers.** It is a conventional branch name, not a different kind of Git object.

## Summary

A Git branch is a named pointer to a commit. Creating a branch adds another name at an existing checkpoint. When you commit on that branch, its pointer normally advances, leaving other branches where they were. This allows lines of work to share earlier history and later diverge.

The working tree is the files you currently have checked out. HEAD identifies your current checkout position, usually through the branch you are working on.

## Key terminology

| Term | Meaning |
|---|---|
| Branch | A named reference that points to a commit. |
| Branch pointer | The reference updated as new commits are made on that branch. |
| HEAD | The current checkout position in the repository. |
| Main branch | A conventional name for the primary line of development. |
| Diverging history | Two lines of development that share earlier commits and then gain different commits. |
| Shared history | Commits that are ancestors of more than one branch tip. |
| Detached HEAD | A state in which HEAD points directly to a commit instead of a branch name. |
| Reference (ref) | A named pointer to a Git object, commonly a commit. |

## Knowledge check

1. What does a Git branch point to?
2. Does creating a branch create a new commit?
3. Why is a branch not a complete copy of the project?
4. What normally happens to the current branch pointer when you commit?
5. What is the relationship between HEAD and the current branch?
6. What does it mean for two branches to diverge?
7. Which command lists local branches?
8. Is `main` a special object type in Git?

### Expected answers

1. A commit.
2. No. It creates a reference at an existing commit.
3. The branch is a named pointer; Git stores and reuses the repository's commits and objects.
4. The branch pointer advances to the new commit.
5. HEAD normally refers to the current branch, which points to a commit.
6. The branches share earlier history but have different later commits.
7. `git branch`.
8. No. It is a conventional branch name.

## Further reading

- [Pro Git — Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [Git documentation — git symbolic-ref](https://git-scm.com/docs/git-symbolic-ref)
- [Git documentation — git rev-parse](https://git-scm.com/docs/git-rev-parse)
