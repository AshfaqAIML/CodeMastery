---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03-L02
title: "Reading History with log and diff"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 2
tags: "git-log,git-diff,history,inspection"
---

# Reading History with log and diff

## Why this matters

A repository is useful not only because it stores checkpoints, but because you can ask questions about them.

You might need to know:

- Which changes were recorded yesterday?
- Who wrote a particular commit?
- What did a commit change?
- When did a line disappear?
- How is the current version different from the previous one?

Git gives you commands for answering these questions without opening every historical copy of every file.

Think of a project history as a notebook. The log is its list of dated entries. A diff is a side-by-side comparison that helps you see what changed between two entries.

## Learning objectives

By the end of this lesson, you should be able to:

- Read the recent commit history with git log.
- Choose a useful log format for a quick overview or detailed inspection.
- Inspect the files and changes recorded by a commit with git show.
- Compare working-tree changes, staged changes and committed versions with git diff.
- Compare two commits using their references.
- Understand the limits of a history search.

## The history list: git log

![Timeline of three commits showing git log as a list, git show inspecting one commit and git diff comparing two saved states.](./02-reading-history-timeline.svg)


The simplest history command is:

~~~bash
git log
~~~

It shows commits reachable from the current history position, newest first. Each entry normally includes a commit ID, author information, date and message.

For a compact list, use:

~~~bash
git log --oneline
~~~

Each commit appears on one short line. This is often the easiest way to identify a recent commit.

A useful graph view is:

~~~bash
git log --oneline --graph --decorate
~~~

It draws a compact representation of the history relationships and shows reference labels where available. Later, when you learn branches, this graph becomes especially useful.

To include all local references in the graph, you can use:

~~~bash
git log --oneline --graph --decorate --all
~~~

For now, remember that log is showing the commits Git can reach from the references included in the command. It is not a universal record of every commit that ever existed in every clone.

## Ask for more detail

### Show the files changed by each commit

~~~bash
git log --stat
~~~

This shows a summary of changed paths and line counts. It is useful when you want to identify which commits touched a particular part of the project.

### Show the actual patches

~~~bash
git log -p
~~~

The -p option includes patches, so you can read the changes recorded in each commit. A large repository can produce a lot of output. Use it with a limited range when necessary:

~~~bash
git log -p -3
~~~

This asks for the patches from the three most recent commits reachable from the current history position.

### Search by a word in commit messages

~~~bash
git log --oneline --grep="documentation"
~~~

This searches commit messages for the given text. It does not search every line of every source file.

### Inspect one commit

Copy a commit ID from git log and run:

~~~bash
git show COMMIT_ID
~~~

Replace COMMIT_ID with the real identifier. Git shows the commit details and the patch introduced by that commit.

You can also use HEAD to inspect the currently checked-out commit:

~~~bash
git show HEAD
git show --stat HEAD
~~~

The first shows the commit and its changes. The second gives a shorter summary.

## What is a diff?

A **diff** is a report of differences between two versions. It is not a commit and does not change your files.

You already learned the two comparisons used during everyday work:

~~~bash
git diff
git diff --staged
~~~

- git diff compares the working tree with the index, showing unstaged changes.
- git diff --staged compares the index with the current commit, showing what is prepared for the next commit.

You can also compare two saved commits.

If the current commit has a parent, run:

~~~bash
git diff HEAD~1 HEAD
~~~

This compares the parent of HEAD with HEAD. It helps answer: “What changed in the latest commit?”

The notation HEAD~1 means the first parent of the current commit. It is not a date or a file number. If your repository has only one commit, HEAD~1 does not exist.

## Worked example: answer three history questions

Use the daily-git-practice repository from the previous lesson, or another practice repository with at least three commits.

### Question 1 — What are the latest commits?

Run:

~~~bash
git log --oneline
~~~

Read the list from top to bottom. The top entry is the latest commit in the current history.

For a compact graph, run:

~~~bash
git log --oneline --graph --decorate
~~~

### Question 2 — What did the latest commit change?

Run:

~~~bash
git show --stat HEAD
git show HEAD
~~~

The first command gives a summary. The second displays the patch.

Read the added and removed lines. A line beginning with a plus sign is an addition; a line beginning with a minus sign is a removal. The surrounding context helps you understand where the change occurred.

### Question 3 — What changed between the previous checkpoint and the latest one?

Run:

~~~bash
git diff HEAD~1 HEAD
~~~

Compare the result with git show HEAD. Both can show the file changes introduced by the latest commit, although show also includes commit metadata. This gives you two views of the same change.

If you want only the names of changed files between two commits, use:

~~~bash
git diff --name-only HEAD~1 HEAD
~~~

## Comparing versions of one file

Sometimes you only care about a single file.

To compare that file between two commits:

~~~bash
git diff HEAD~1 HEAD -- README.md
~~~

The double dash separates revision arguments from the path. This makes the command easier to read and avoids ambiguity when a path has a name that could be confused with an option or revision.

To inspect the version of a file stored in a particular commit:

~~~bash
git show HEAD:README.md
~~~

This displays the contents of README.md as stored in the commit referred to by HEAD. It does not overwrite the working file.

You can use another commit ID instead of HEAD to inspect an earlier version.

## A second example: find when a file changed

Suppose you want a short history for README.md. Run:

~~~bash
git log --oneline -- README.md
~~~

This limits the history display to commits that changed that path, according to Git's path history rules.

For a file that has been renamed, Git may detect the rename based on similarity, but path history can be more complicated. The option below asks Git to follow a single file across detected renames:

~~~bash
git log --follow --oneline -- README.md
~~~

This is useful for many ordinary file-renaming cases. It is not a guarantee that every complicated copy, split or rewrite can be traced as one simple file lineage.

## Reading diff output

A patch commonly uses these symbols:

| Symbol | General meaning |
|---|---|
| A line beginning with + | Added line. |
| A line beginning with - | Removed line. |
| A line beginning with a space | Context line shown to help locate the change. |
| @@ | A hunk header describing the location of the displayed section. |

For example:

~~~diff
-Status: Planning
+Status: In progress
~~~

This tells you that the old line was removed and a new line was added. It does not mean that Git stores the whole history as a simple text list of these plus and minus lines. Chapter 2 explained the snapshot model; diff is the comparison Git calculates for you.

## Useful inspection options

| Command | What it helps you answer |
|---|---|
| git log --oneline | What are the recent commits? |
| git log --graph --decorate --all --oneline | How are reachable commits connected? |
| git log --stat | Which files changed, and how much? |
| git log -p -3 | What patches were recorded in the three latest commits? |
| git log --grep="text" | Which commit messages contain this text? |
| git show HEAD | What does the current commit contain, and what patch did it introduce? |
| git diff | What tracked changes are not staged? |
| git diff --staged | What changes are staged for the next commit? |
| git diff HEAD~1 HEAD | What changed between the latest commit and its parent? |

## Practical exercise: investigate a small history

In a practice repository with at least four commits:

1. Run git log --oneline.
2. Run git log --stat -3.
3. Run git log -p -1.
4. Inspect the latest commit with git show HEAD.
5. Compare the latest commit with its parent using git diff HEAD~1 HEAD.
6. List changed paths using git diff --name-only HEAD~1 HEAD.
7. Limit the log to README.md with git log --oneline -- README.md.
8. Write down one question each command helped you answer.

### Answer guidance

Your output will depend on the work you committed. You should be able to identify the latest commit, its message, the files changed, the line-level patch and the difference between the latest commit and its parent. The path-limited log should only show commits that affected README.md.

## Common mistakes

- **Expecting git log to show unstaged work.** Log displays recorded history, not unsaved edits.
- **Confusing git show with git status.** Show inspects an object or commit; status describes the current working tree and index.
- **Using HEAD~1 before there is a parent.** Make a second commit before comparing with the first parent.
- **Reading plus and minus lines as the complete storage model.** A diff is a comparison, not Git's underlying snapshot model.
- **Assuming --all means every commit ever created anywhere.** It includes commits reachable from the references Git considers for that repository.
- **Opening an unlimited patch history in a large repository.** Limit the number of commits with options such as -3 or inspect one commit at a time.
- **Forgetting the path separator.** Use -- before a path when comparing specific files.

## Summary

Use git log to read the commit list, git show to inspect one commit and git diff to compare versions. Add options such as --oneline, --stat, -p and --graph when they answer a specific question.

Use the right comparison for the task: unstaged changes, staged changes, two commits or a particular file. Git history is valuable because you can ask focused questions rather than browsing copied project folders.

## Key terminology

| Term | Meaning |
|---|---|
| Log | A view of commits reachable from selected history references. |
| Diff | A calculated report of differences between two versions or states. |
| Patch | A text representation of changes, often shown as added and removed lines. |
| Hunk | A section of a patch showing a group of nearby changes. |
| HEAD | The current checkout position in the repository. |
| Revision | A way to identify a commit or other point in Git history. |
| Path-limited history | A log view restricted to changes involving a particular file or path. |
| Rename detection | Git's attempt to recognise that content moved from one path to another. |

## Knowledge check

1. What does git log display?
2. Which command gives a one-line summary of commits?
3. What does git show HEAD inspect?
4. What does git diff compare by default?
5. What does git diff --staged compare?
6. What does HEAD~1 refer to?
7. How can you show only changed file names between two commits?
8. Does a diff command modify your repository?

### Expected answers

1. Commits reachable from the selected history references, newest first.
2. git log --oneline.
3. The current commit object and, by default, its change relative to its parent.
4. The working tree against the index.
5. The index against the current commit.
6. The first parent of the current commit.
7. Use git diff --name-only with two commit references.
8. No. It calculates and displays differences.

## Further reading

- [Git documentation — git log](https://git-scm.com/docs/git-log)
- [Git documentation — git show](https://git-scm.com/docs/git-show)
- [Git documentation — git diff](https://git-scm.com/docs/git-diff)
- [Pro Git — Viewing the Commit History](https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History)
