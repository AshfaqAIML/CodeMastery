---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02-L04
title: "Looking Inside .git"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 4
tags: "git-internals,dot-git,object-database,repository-layout"
---

# Looking Inside .git

## Why this matters

You have learned that Git commits point to trees, trees point to blobs or other trees, and parent links connect commits into history. You have also learned how the working tree, staging area and repository fit together.

Now we will look at where Git keeps this information on your computer.

In a normal repository, there is a hidden folder named `.git` at the root of your project. It is the control centre for the repository: it contains Git's object database, references, configuration and other internal information.

You will inspect it using safe, read-only commands. **Do not edit or delete files inside `.git` by hand.** Git commands should manage Git's internal data.

## Learning objectives

By the end of this lesson, you should be able to:

- Locate the Git directory for the current repository.
- Recognise the purpose of objects, refs, HEAD, index and config.
- Inspect commit and tree objects using Git commands.
- Explain why the `.git` directory should not be manually edited.
- Recognise that some repository setups use a `.git` file rather than a `.git` directory.

## What is the .git directory?


![Map of a normal project directory and its .git folder, showing objects, refs, HEAD, index, config, logs and hooks.](./04-git-directory-map.svg)

The **Git directory** is the place where Git stores the repository's internal data. In an ordinary project created with `git init`, it is usually the hidden `.git` folder next to your project files.

A simplified layout might look like this:

~~~text
my-project/
├── README.md
├── app.py
└── .git/
    ├── HEAD
    ├── config
    ├── index
    ├── objects/
    ├── refs/
    ├── logs/
    └── hooks/
~~~

Your real `.git` folder can contain additional files and folders. Some parts may be missing, packed, or organised differently depending on your repository and Git version.

### Objects: the stored information

The `objects` area is Git's object database. It contains the objects discussed earlier:

- blobs for file contents;
- trees for directory structure;
- commits for snapshots and history links;
- annotated tag objects when such tags are created.

Git can store objects as individual loose objects or group them into packfiles. Do not assume every object will appear as a separate file with an obvious filename.

### Refs: named pointers

A **reference**, often shortened to **ref**, is a name that points to an object, commonly a commit.

For example, a branch called `main` is a reference to the commit at the tip of that branch. When you create a new commit while on that branch, Git moves the branch reference forward.

References may be stored as individual files under `refs` or collected in a file named `packed-refs`. You should use commands such as `git branch` and `git show-ref` instead of editing reference files yourself.

### HEAD: where you currently are

The file named `HEAD` tells Git what is currently checked out.

In a common situation, `HEAD` symbolically refers to a branch such as `refs/heads/main`. In a detached HEAD state, it can point directly to a commit ID instead of a branch. You will study branches in Chapter 4.

Use:

~~~bash
git status
git branch --show-current
git rev-parse HEAD
~~~

These commands tell you the current repository state, the current branch name (when attached to a branch), and the current commit ID.

### index: the staging area

The `index` is Git's technical name for the staging area. It records the paths and versions of content selected for the next commit.

It is not intended to be edited in a text editor. Use `git add`, `git status` and other Git commands to work with it.

To inspect tracked entries in the index, run:

~~~bash
git ls-files --stage
~~~

The output includes a file mode, object ID, stage number and path. The object ID helps connect the index entry to stored content.

### config: repository settings

The `config` file stores configuration for this repository. It can contain settings such as the remote repository URL, branch-related settings and repository-specific options.

Git also has system-level and user-level configuration. The command `git config --list --show-origin` helps show configuration values and where they came from.

Do not place passwords, personal access tokens or other secrets in a repository configuration that may be shared. Use secure credential-management tools when authentication is needed.

### logs and hooks

The `logs` area can contain **reflogs**, which record recent movements of references. Reflogs are useful for certain recovery tasks, which will be covered in the later recovery chapter.

The `hooks` folder can contain scripts that Git runs at certain points in its workflow. Example hook files are commonly provided with a `.sample` suffix and are disabled until configured.

You do not need to modify either area for the exercises in this lesson.

## Worked example: find and inspect your repository

Use a practice repository you created in earlier lessons.

### Step 1 — Ask Git for its directory

Run:

~~~bash
git rev-parse --git-dir
~~~

Git prints the path to the Git directory. In a simple repository, this is usually `.git`.

To print the root of the working tree, run:

~~~bash
git rev-parse --show-toplevel
~~~

These commands are more reliable than guessing your current folder or manually searching for a hidden directory.

### Step 2 — List the top-level internal files

On Windows Command Prompt, run:

~~~bat
dir /a .git
~~~

In PowerShell, run:

~~~powershell
Get-ChildItem -Force .git
~~~

On macOS or Linux, run:

~~~bash
ls -la .git
~~~

The `-Force` option in PowerShell and the `/a` option in Command Prompt make hidden entries visible. Your listing may differ from the simplified diagram.

### Step 3 — Inspect the current commit

Run:

~~~bash
git cat-file -p HEAD
~~~

Find the `tree` line and copy the object ID that follows it. Inspect that tree:

~~~bash
git cat-file -p TREE_OBJECT_ID
~~~

Replace `TREE_OBJECT_ID` with the actual value from your output. You should see entries containing modes, object types, IDs and names.

If an entry is a blob, copy its object ID and ask Git for its type:

~~~bash
git cat-file -t BLOB_OBJECT_ID
~~~

Then inspect the content:

~~~bash
git cat-file -p BLOB_OBJECT_ID
~~~

Use the actual object ID from your repository. Do not type the placeholder literally.

### Step 4 — Inspect the index

Run:

~~~bash
git ls-files --stage
~~~

This shows the paths currently recorded in the index. After you stage a change, the relevant entry can refer to the staged version's blob ID.

Remember that the index is a structured internal file. The command displays its information in a readable form without asking you to edit it.

### Step 5 — Inspect references

Run:

~~~bash
git show-ref
git branch --list
~~~

The first command displays available references. The second lists local branches. A small repository may have only one local branch, and a repository with no commits may not yet have a branch reference that points to a commit.

## A second example: the .git folder is not always a folder

In a straightforward repository, `.git` is a directory. But some valid Git setups use a plain text `.git` file containing a pointer to the real Git directory.

This can happen with linked worktrees and submodules. A **worktree** is another working folder connected to a Git repository. A **submodule** is a repository used inside another repository.

That is why this command is preferable to assuming that `.git` is always a directory:

~~~bash
git rev-parse --git-dir
~~~

Let Git resolve the correct location. The goal of this lesson is to understand the layout, not to manually change it.

## Practical exercise: repository inspection checklist

In a practice repository that has at least two commits:

1. Run `git rev-parse --show-toplevel`.
2. Run `git rev-parse --git-dir`.
3. Display the latest commit with `git cat-file -p HEAD`.
4. Copy its tree ID and inspect it with `git cat-file -p TREE_OBJECT_ID`.
5. Run `git ls-files --stage`.
6. Run `git show-ref`.
7. List the top-level `.git` entries using the command for your operating system.
8. Write one sentence explaining the role of each of these: `objects`, `refs`, `HEAD`, `index` and `config`.

Do not change, move or delete anything inside `.git`.

### Answer guidance

You should be able to locate the Git directory with `git rev-parse`. The commit inspection should show a tree reference and, for a later commit, parent reference or references. The tree inspection should list file and folder entries. The index listing shows the files and staged object IDs known to the index. The references list shows named pointers, while the branch listing shows local branches.

## Common mistakes

- **Assuming `.git` must always be a directory.** Some valid setups use a `.git` file that points elsewhere.
- **Editing files inside `.git` manually.** Use Git commands; direct edits can corrupt repository state.
- **Assuming every object appears as a separate file.** Git can pack objects together.
- **Thinking `HEAD` is the same thing as a branch.** It commonly refers to a branch, but it can point directly to a commit in detached HEAD state.
- **Treating the index as an ordinary text file.** It is a structured file managed by Git.
- **Sharing secrets in `.git/config`.** Remote URLs and settings may be visible to collaborators; credentials belong in secure credential storage.
- **Expecting every repository to have the same internal layout.** Git's layout varies with repository options, worktrees, packing and version.

## Summary

The `.git` directory is the normal repository's internal control centre. It stores objects, references, the index and configuration, among other information. Objects represent file contents, directory structures and commits. References name important points in history. `HEAD` tells Git what is checked out, and the index records the staged selection.

Inspect internal data with Git commands such as `git rev-parse`, `git cat-file`, `git ls-files` and `git show-ref`. Do not manually edit or delete repository internals.

## Key terminology

| Term | Meaning |
|---|---|
| Git directory | The internal directory where Git stores repository data. |
| Object database | Storage for commits, trees, blobs and tag objects. |
| Reference (ref) | A named pointer to a Git object. |
| HEAD | The reference or commit identifying the current checkout position. |
| Index | The structured file used as the staging area. |
| Config | Repository or user settings read by Git. |
| Reflog | A record of recent changes to references. |
| Hook | A script that can run at a defined point in a Git operation. |
| Worktree | A working directory connected to a Git repository. |
| Submodule | A repository included as a component within another repository. |
| Packfile | A file that stores multiple Git objects in a compressed form. |

## Knowledge check

1. What does the `.git` directory normally contain?
2. Which command asks Git for the Git directory path?
3. What are the `objects` used for?
4. What is a reference?
5. What does `HEAD` identify?
6. What is the index?
7. Why should you avoid editing `.git` files manually?
8. Can `.git` ever be a file rather than a directory?
9. Which command can inspect a commit object?
10. Which command lists entries in the index?

### Expected answers

1. Repository objects, references, the index, configuration and other internal information.
2. `git rev-parse --git-dir`.
3. Storing file content, directory structure, commits and tag objects.
4. A named pointer to a Git object, commonly a commit.
5. The current checkout position, commonly through a reference to a branch.
6. Git's structured staging area.
7. Direct edits can break or corrupt repository state; Git commands should manage it.
8. Yes. Some worktree and submodule setups use a text file pointing to the real Git directory.
9. `git cat-file -p HEAD`.
10. `git ls-files --stage`.

## Further reading

- [Git documentation — Repository layout](https://git-scm.com/docs/gitrepository-layout)
- [Git documentation — Git's core data model](https://git-scm.com/docs/gitdatamodel)
- [Git documentation — git rev-parse](https://git-scm.com/docs/git-rev-parse)
- [Git documentation — git cat-file](https://git-scm.com/docs/git-cat-file)
- [Git documentation — git ls-files](https://git-scm.com/docs/git-ls-files)

