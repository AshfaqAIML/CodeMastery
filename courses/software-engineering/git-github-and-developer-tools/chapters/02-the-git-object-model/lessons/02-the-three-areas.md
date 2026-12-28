---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02-L02
title: "The Three Areas"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 2
tags: "git-workflow,working-tree,index,staging,commit"
---

# The Three Areas

## Why this matters

You now know that a commit represents a project snapshot. The next question is practical: when you edit a file, how does Git decide which version belongs in the next snapshot?

Git gives you control through three areas:

1. **Working tree** — the files you are currently viewing and editing.
2. **Staging area** — the exact file versions you have selected for the next commit.
3. **Repository** — the saved Git history and object database.

Think of preparing a parcel. Your desk is where you work on items. A packing table is where you place only the items you intend to send. The dispatch record is the saved record of what was sent. The three areas serve different purposes, and Git commands move information between them.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the working tree, staging area and repository.
- Predict what `git add` and `git commit` do.
- Distinguish staged changes from unstaged changes.
- Use `git status`, `git diff` and `git diff --staged` to inspect the three areas.
- Explain why staging lets you choose exactly what enters a commit.

## The three areas

![Workflow diagram showing edits in the working tree, git add moving selected content into the staging area, and git commit recording it in the local repository.](./02-three-areas-flow.svg)


### Working tree: your current workspace

The **working tree** is the ordinary project folder on your computer: the files you open in VS Code or another editor. When you type, delete text or create a new file, you change the working tree.

The working tree is like the workbench on which you are currently making changes. Git can notice the differences between the current files and the versions it already knows about.

A change in the working tree is not automatically part of the next commit.

### Staging area: the selection for your next commit

The **staging area**, also called the **index**, is where Git prepares the file versions selected for the next commit.

It is like placing finished items on a packing table before sealing a parcel. You can decide which changes belong together.

The command `git add` takes the current contents of the path you specify and updates the index with that version. It does not create a commit. You can run `git add` more than once as you prepare a commit.

A subtle but important detail: `git add` stages the file content as it exists when the command runs. If you edit the file again afterwards, the newer edit is in the working tree; it does not automatically replace the version already staged. Run `git add` again when you want the new edit included.

### Repository: the saved history

In everyday language, the **repository** is the Git-managed history for your project. Technically, Git stores objects and metadata in its Git directory, normally the `.git` folder in a standard non-bare repository.

When you run `git commit`, Git creates a commit using the content prepared in the staging area. The commit becomes part of your local repository history.

A commit is local unless you later send it to a remote repository. Staging and committing do not, by themselves, upload anything to GitHub.

## Follow the movement

The normal sequence is:

~~~text
EDIT FILES
    |
    v
WORKING TREE
    |
    | git add
    v
STAGING AREA (INDEX)
    |
    | git commit
    v
LOCAL REPOSITORY HISTORY
~~~

This diagram is a learning model. Git also lets you stage selected parts of a file, remove items from the staging area and use more advanced workflows. Those techniques will be introduced in later lessons.

## Worked example: stage, inspect and commit

We will make a repository with one file and observe each stage. Use a new practice folder so that you do not accidentally change an important project.

### Step 1 — Create the repository

Open a terminal and run:

~~~bash
mkdir three-areas-practice
cd three-areas-practice
git init
~~~

Configure a practice identity for this repository. Replace the example values with a name and email you are comfortable recording in a local practice commit:

~~~bash
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
~~~

Create a file named `plan.txt` in the folder using your text editor. Put this content inside:

~~~text
Task: Build a small website
Status: Planning
~~~

Save the file.

### Step 2 — Make the first commit

Check the state:

~~~bash
git status
~~~

Git should report that `plan.txt` is untracked. This means the file exists in the working tree but is not yet tracked in the next snapshot.

Stage it:

~~~bash
git add plan.txt
git status
~~~

The file should now appear under changes to be committed. The working-tree version has been selected in the index.

Create the first commit:

~~~bash
git commit -m "Add initial project plan"
~~~

At this point, Git has recorded the staged content in a commit. Run:

~~~bash
git status
git log -1 --oneline
~~~

The first command should report a clean working tree. The second displays the saved checkpoint.

### Step 3 — Change the working tree

Open `plan.txt` and change it to:

~~~text
Task: Build a small website
Status: In progress
Owner: Sam
~~~

Save the file and run:

~~~bash
git status --short
git diff
~~~

The modified file is in the working tree. The `git diff` command shows the difference between the working-tree version and the index. You have not staged these new changes yet.

### Step 4 — Stage the change

Now run:

~~~bash
git add plan.txt
git status
git diff --staged
~~~

The file is staged. The `git diff --staged` command shows what is different between the staged content and the current commit (usually `HEAD`).

At this moment, the selected version includes the new status and owner lines.

### Step 5 — Make another edit after staging

This step reveals why the index matters.

Without running `git add` again, change the file to:

~~~text
Task: Build a small website
Status: In progress
Owner: Sam
Review: Not started
~~~

Save it, then run:

~~~bash
git status
git diff
git diff --staged
~~~

You now have two different comparisons:

- `git diff` shows the extra Review line that exists in the working tree but has not been staged.
- `git diff --staged` shows the version already selected for the next commit compared with the last commit.

This is not an error. It is Git preserving your choice. If you want the Review line in the next commit, stage the file again:

~~~bash
git add plan.txt
git diff --staged
~~~

Now the index contains the latest version.

### Step 6 — Commit the selected version

Run:

~~~bash
git commit -m "Update project plan status"
git status
git log --oneline
~~~

You have created a second commit. It records the version that was staged immediately before the commit.

## Understanding the comparison commands

| Command | What it compares or reports |
|---|---|
| `git status` | Summarises the relationship between the working tree, index and current commit. |
| `git diff` | Shows unstaged changes: working tree compared with the index. |
| `git diff --staged` | Shows staged changes: index compared with the current commit. |
| `git diff HEAD` | Compares the working tree with the current commit, including staged and unstaged tracked-file changes. |
| `git add file-name` | Updates the index with the current contents of the selected path. |
| `git commit -m "message"` | Creates a commit from the staged selection. |

For a newly created file, `git diff` may not display its contents until it is staged because Git does not yet track it as an ordinary tracked-file difference. `git status` still reports it as untracked.

## A second example: commit only one file

Imagine you are working on a small application and change both `README.md` and `app.py`. You want one commit for the README update and another later for the Python change.

You can stage only the README:

~~~bash
git add README.md
git status
git diff --staged
~~~

The staged selection includes the README. The Python file remains outside that selection. When you commit, Git records the staged selection, not every unsaved or unstaged change in the folder.

This is why staging is useful: it lets you prepare a clear, focused commit even when several files are changing.

## Practical exercise: draw the three areas

Create a repository with two files: `README.md` and `tasks.txt`.

1. Commit both files.
2. Edit both files.
3. Stage only `README.md`.
4. Run `git status`.
5. Run `git diff`.
6. Run `git diff --staged`.
7. Edit `README.md` again without staging it.
8. Run the two diff commands again.
9. Stage the README one more time.
10. Commit and inspect the history.

After each command, draw three boxes: Working Tree, Staging Area and Repository. Write down which version of each file belongs in each box.

### Answer guidance

After the first edit, both files differ in the working tree. After staging only the README, its changed version is in the index, while the tasks file remains unstaged. If you edit the README again after staging, the index still contains the earlier staged version and the working tree contains the newer version. Staging the README again updates the index. The next commit records the staged versions.

## Common mistakes

- **Assuming `git add` means “save a commit”.** It only prepares the index.
- **Assuming every file change is automatically staged.** You select changes with `git add`.
- **Forgetting to add again after another edit.** The index contains the content from the last time you staged that path.
- **Thinking a commit uploads to GitHub.** A commit is saved in your local repository. Remote transfer is taught in Chapter 5.
- **Using `git diff` and expecting it to show staged changes.** Use `git diff --staged` to review the staged selection.
- **Committing without reviewing.** Use `git status` and `git diff --staged` so you know what will enter the commit.

## Summary

The working tree is where you edit files. The staging area, or index, is where you prepare the exact content for the next commit. The repository stores the saved history. `git add` updates the index; `git commit` records the staged snapshot.

Remember that Git compares the areas in different ways. `git diff` shows unstaged changes, and `git diff --staged` reviews the changes selected for the next commit.

## Key terminology

| Term | Meaning |
|---|---|
| Working tree | The project files and folders currently checked out on your computer. |
| Staging area | The selection of file content prepared for the next commit. |
| Index | Git's technical name for the staging area. |
| Repository | The Git-managed project history and stored data. |
| Untracked file | A file Git has not yet begun tracking in the index/history. |
| Staged change | Content selected in the index for a future commit. |
| Unstaged change | A working-tree change not yet selected in the index. |
| HEAD | A name Git uses for the commit currently checked out. |

## Knowledge check

1. What is the working tree?
2. What is another name for the staging area?
3. What does `git add` do?
4. What does `git commit` do?
5. What does `git diff` show by default?
6. What does `git diff --staged` show?
7. You stage a file and then edit it again. Which version is staged?
8. Does a local commit automatically appear on GitHub?

### Expected answers

1. The files and folders you currently work with.
2. The index.
3. It updates the index with the current contents of the selected path.
4. It creates a commit from the staged selection.
5. Unstaged differences between the working tree and index.
6. Staged differences between the index and current commit.
7. The version that existed when you last ran `git add`.
8. No. A local commit stays in the local repository until you push it to a remote.

## Further reading

- [Pro Git — The Three States](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git)
- [Git documentation — git add](https://git-scm.com/docs/git-add)
- [Git documentation — git status](https://git-scm.com/docs/git-status)
- [Git documentation — git diff](https://git-scm.com/docs/git-diff)
- [Git documentation — git commit](https://git-scm.com/docs/git-commit)

