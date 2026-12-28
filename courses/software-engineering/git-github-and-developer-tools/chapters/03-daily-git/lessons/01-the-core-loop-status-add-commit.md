---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03-L01
title: "The Core Loop: status, add, commit"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 1
tags: "git-status,git-add,git-commit,daily-workflow"
---

# The Core Loop: status, add, commit

## Why this matters

You now understand Git's three areas: the working tree, the staging area and the local repository. This lesson turns that mental model into a repeatable habit.

Most everyday Git work follows a simple cycle:

1. Inspect what has changed.
2. Choose the changes that belong together.
3. Review the selection.
4. Record it as a commit.
5. Check the result.

Think of this like preparing a short report. First you look over the pages on your desk, then select the pages that belong in this report, check the selection, submit it and confirm it was recorded. Git gives you a reliable way to perform those steps for a software project.

The goal is not to memorise commands without understanding them. The goal is to know what each command sees and changes.

## Learning objectives

![Six-step Git routine: inspect status, inspect differences, stage selected files, review staged differences, commit and verify the result.](./01-core-loop-flow.svg)


By the end of this lesson, you should be able to:

- Run the everyday Git cycle in the correct order.
- Explain what status, add and commit each do.
- Stage one file or a deliberate group of changes.
- Inspect staged and unstaged changes before recording a commit.
- Recognise common status messages such as modified, untracked and clean.
- Verify that a commit was created successfully.

## Before starting

You need Git installed and a commit name and email configured, as explained in Chapter 1. Work in a practice repository, not in an important project with uncommitted work.

Open a terminal in the practice folder. If you are using VS Code, choose Terminal → New Terminal. On Windows, Command Prompt, PowerShell or Git Bash can run the Git commands in this lesson. On macOS and Linux, use Terminal.

Check that you are inside the intended repository:

~~~bash
git rev-parse --show-toplevel
git status
~~~

The first command prints the repository root. The second summarises its current state. If Git says that the current folder is not a repository, move into the correct project directory before continuing.

## The daily loop

![A six-step Git routine: inspect status, inspect changes, stage selected files, review the staged diff, commit, and verify the result.](./01-core-loop-flow.svg)

### Inspect: git status

The command:

~~~bash
git status
~~~

asks Git to explain the current state of the working tree and staging area in relation to the current commit.

It can report:

- **Untracked files:** new files that Git has not yet started tracking.
- **Changes not staged for commit:** tracked files that have changed in the working tree but have not been added to the index.
- **Changes to be committed:** staged content that will be included in the next commit.
- **Nothing to commit, working tree clean:** no tracked differences and no untracked files that Git is reporting.

A useful compact version is:

~~~bash
git status --short
~~~

This produces shorter status codes. For example, a line beginning with two question marks means the path is untracked. In a two-column status code, the first position describes the index and the second describes the working tree. You do not need to memorise every code now; use the full git status output when anything is unclear.

### Inspect the actual changes

For tracked files, use:

~~~bash
git diff
~~~

This shows changes that are in the working tree but have not been staged. It is like reading the edits on your desk before putting them into the report.

After you stage changes, use:

~~~bash
git diff --staged
~~~

This shows what is selected in the index compared with the current commit. It is the most important review step before you commit.

New untracked files may not appear in git diff before they are staged. git status still tells you they exist.

### Select: git add

The command git add places the current contents of a selected path into the staging area.

To stage one file:

~~~bash
git add README.md
~~~

To stage two specific files:

~~~bash
git add README.md app.py
~~~

To stage all changes under the current repository working tree, including new files, modifications and deletions:

~~~bash
git add -A
~~~

Use the broad form only after you have checked the repository state and know which changes are present. In a large project, it is often safer to stage specific files rather than everything at once.

Important: git add does not create a commit. It updates the staging area. If you edit the same file again after staging it, the newer edit is not automatically staged. Run git add for that path again when you want to include the latest content.

### Record: git commit

A **commit** is a saved checkpoint in your local repository history. To create one with a short message, run:

~~~bash
git commit -m "Add project overview"
~~~

The words inside the quotation marks describe the change. Use a message that will make sense when you read the history later.

If the command reports that there is nothing to commit, inspect the status. You may not have staged any changes, or the staged content may be identical to the current commit.

A successful commit normally prints a summary containing the new commit identifier, the message and a count of changed files or lines. It is now recorded in your local repository. It has not automatically been uploaded to GitHub.

### Verify: return to git status

After committing, run:

~~~bash
git status
git log -1 --oneline
~~~

The status command should normally report a clean working tree if you committed all intended changes. The log command should show the new commit at the top of the history.

Do not skip this final check. It catches forgotten files and confirms that the commit exists.

## Worked example: keep a project diary

Create a new practice folder and initialise it:

~~~bash
mkdir daily-git-practice
cd daily-git-practice
git init
~~~

Create a file called README.md using your editor. Add this text and save the file:

~~~text
# Reading Tracker

A small project for recording books I want to read.
~~~

Now follow the cycle.

**Inspect the state**

~~~bash
git status
~~~

Git should report README.md as untracked.

**Stage the file**

~~~bash
git add README.md
git status
~~~

The file should now appear under changes to be committed.

**Review what you selected**

~~~bash
git diff --staged
~~~

Read the displayed lines. Confirm that the heading and description are exactly what you intended to record.

**Create the commit**

~~~bash
git commit -m "Add reading tracker overview"
~~~

**Verify the result**

~~~bash
git status
git log -1 --oneline
~~~

You have recorded the first checkpoint.

Now edit README.md and add a sentence explaining the project's goal. Save the file and run git status followed by git diff. Stage the file again, inspect git diff --staged, and create a second commit:

~~~bash
git add README.md
git diff --staged
git commit -m "Explain the reading tracker goal"
git status
~~~

You have now repeated the same process. This is the everyday Git habit.

## A second example: stage a deliberate selection

Imagine that you changed README.md and app.py, but these changes belong to separate tasks. You want the README update in one commit and the application change in a later commit.

Use:

~~~bash
git status
git add README.md
git diff --staged
git commit -m "Clarify setup instructions"
git status
~~~

The first commit includes the staged README change. The unstaged app.py change remains in your working tree. You can inspect it, test it and stage it later.

This is one reason staging exists: it lets you build a commit around a clear piece of work instead of recording every change at once.

## Choosing between git add file and git add -A

| Command | Use it when |
|---|---|
| git add README.md | You want to stage one named file. |
| git add README.md app.py | You want to stage a deliberate set of files. |
| git add -A | You have reviewed the whole repository and want to stage all additions, modifications and deletions. |

There is no universal rule that you must always use one form. Choose the smallest selection that matches the commit you intend to create.

## Practical exercise: three small commits

Create a repository named daily-loop-exercise. Add a README.md file describing a pretend task manager.

1. Run git status before adding the file.
2. Stage README.md and inspect git status.
3. Review the staged change with git diff --staged.
4. Create a commit with a clear message.
5. Add a second file named tasks.txt.
6. Stage only tasks.txt and make a second commit.
7. Modify README.md and tasks.txt.
8. Stage README.md only and make a third commit.
9. Confirm tasks.txt still has an unstaged change.
10. Stage and commit tasks.txt.
11. Finish with git status and git log --oneline.

### Answer guidance

You should create at least four commits: the initial README, the tasks file, the README edit and the later tasks edit. At the third commit, tasks.txt should still appear as a change not staged for commit. The final status should be clean if every intended change was committed.

Your commit IDs will differ from anyone else's. The important result is that each commit records the staged selection, not every change that happens to exist in the folder.

## Common mistakes

- **Running git commit before staging.** Inspect git status and add the intended changes first.
- **Using git add -A without checking what changed.** Review the status before staging a large selection.
- **Editing a file again after staging and forgetting to stage it again.** The newer edit is not in the index until you add it.
- **Skipping git diff --staged.** You may commit something you did not intend.
- **Assuming a successful commit is on GitHub.** A commit is local until you send it to a remote in a later chapter.
- **Ignoring an unexpected file deletion.** git status reports deletions too; inspect them before using a broad add command.
- **Treating a clean status as proof that the program works.** Git status reports repository state, not software correctness. Run your tests separately.

## Summary

The everyday Git cycle is inspect, select, review, commit and verify. Use git status to understand the current state, git diff to inspect unstaged changes, git add to update the index, git diff --staged to review the next commit and git commit to record it.

Repeat the cycle in small, understandable steps. A clean status tells you there are no remaining changes Git is reporting; it does not replace tests or code review.

## Key terminology

| Term | Meaning |
|---|---|
| Daily Git loop | The repeated process of inspecting, staging, committing and verifying changes. |
| Untracked file | A new file Git has not yet begun tracking. |
| Modified file | A tracked file whose current contents differ from a recorded version. |
| Staged change | A change selected in the index for the next commit. |
| Unstaged change | A working-tree change not yet selected in the index. |
| Clean working tree | A state with no remaining tracked or untracked changes reported by Git. |
| Commit | A saved checkpoint in local repository history. |

## Knowledge check

1. What does git status tell you?
2. What does git add do?
3. Does git add create a commit?
4. What does git diff show by default?
5. Why should you inspect git diff --staged before committing?
6. What is the difference between staging one file and using git add -A?
7. What should you check after a successful commit?
8. Does a local commit automatically appear on GitHub?

### Expected answers

1. It summarises the relationship between the working tree, index and current commit.
2. It updates the staging area with the current contents of the selected path.
3. No. It prepares content in the index.
4. Unstaged differences between the working tree and index.
5. It confirms exactly what is selected for the next commit.
6. One-file staging selects a specific path; git add -A stages additions, modifications and deletions across the working tree scope.
7. Run git status and inspect the latest entry with git log.
8. No. Sending commits to a remote is taught later.

## Further reading

- [Git documentation — git status](https://git-scm.com/docs/git-status)
- [Git documentation — git add](https://git-scm.com/docs/git-add)
- [Git documentation — git commit](https://git-scm.com/docs/git-commit)
- [Pro Git — Recording Changes to the Repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
