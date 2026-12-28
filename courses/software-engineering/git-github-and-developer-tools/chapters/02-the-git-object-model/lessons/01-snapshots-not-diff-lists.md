---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02-L01
title: "Snapshots, Not Diff Lists"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 1
tags: "git-internals,snapshots,objects,version-control"
---

# Snapshots, Not Diff Lists

## Why this matters

In Chapter 1, you learned why keeping folders named `final`, `final-new` and `final-really-final` is unreliable. Git gives a project a recorded history. Before you can understand commands such as `git add`, `git commit` and `git log), it helps to know what Git is recording.

The central idea is this: **Git treats each commit as a saved picture of the project at a particular moment.** It does not define the main history model as one long list of instructions saying, “Add this line, remove that line, then change this word.”

A saved picture is called a **snapshot**. Think of taking a photograph of a room. The photograph shows the arrangement of the room at that moment. A later photograph can be compared with it to see what changed. The photographs are the recorded states; the comparison is something we calculate from them.

## Learning objectives

![Diagram of two Git commit snapshots. Both reuse the same README blob, while a changed app.py points to a new blob; a diff compares the saved states.](./01-snapshot-objects.svg)


By the end of this lesson, you should be able to:

- Explain what Git means by a project snapshot.
- Distinguish a saved project state from a difference calculated between two states.
- Explain the roles of blob, tree and commit objects at a beginner level.
- Describe why unchanged file content does not need to be stored as a brand-new copy in every commit.
- Inspect a commit's top-level file structure with Git.

## The snapshot idea

Imagine a small website with three files:

- `index.html` — the home page.
- `style.css` — the page's appearance.
- `about.html` — the About page.

You finish the first version and commit it. Later, you change only `style.css` and commit again.

A simple picture of the two project states looks like this:

| File | First commit | Second commit |
|---|---|---|
| `index.html` | Home page version 1 | Same content |
| `style.css` | Blue heading | Green heading |
| `about.html` | About page version 1 | Same content |

The second commit represents the whole project state, not merely the sentence “change the heading from blue to green.” Git can compare the two saved states and show that only the stylesheet changed.

This is useful because a project can contain additions, removals, renames, binary files, folders and many other changes. A complete project state gives Git a consistent point to compare, restore or build on.

## What does Git save?

Git organises information using objects. An **object** is a stored piece of information with an object ID that lets Git find it again.

Three object types are especially important in this lesson.

### Blob: the file content

A **blob** stores the contents of a file. Blob is short for “binary large object”, but you do not need to think of it as something complicated. Imagine a sealed envelope containing the contents of one file. The envelope records the content, not the filename or the folder where the file lives.

For example, the text inside `README.md` can be stored as a blob. The same content can be referred to from more than one project snapshot.

A blob does not, by itself, tell you that the content belongs to a file named `README.md`. The surrounding tree provides that context.

### Tree: the folder structure

A **tree** records a directory's entries: names, file modes, object types and the IDs of the objects they point to. Think of a tree as a folder's contents list.

A tree can point to blobs for files and to other trees for subfolders. A large project is therefore represented by a hierarchy of trees and blobs.

A simplified example:

~~~text
Project tree
├── README.md  ──> blob object
├── index.html ──> blob object
└── assets/    ──> another tree
    └── logo.svg ──> blob object
~~~

The tree gives Git the names and arrangement that the blobs alone do not provide.

### Commit: a saved project checkpoint

A **commit** is a record that identifies a project tree and connects it to the project's history. It normally includes:

- the ID of the top-level tree for the project snapshot;
- the ID of its parent commit or parent commits;
- author and committer information;
- timestamps and a commit message.

Think of a commit as a dated cover sheet attached to a complete folder inventory. The tree describes the project state. The parent link connects that state to earlier history.

The next lesson explains how the staging area helps Git prepare the tree that a commit will record.

## Why the phrase “snapshot, not diff list” matters

Suppose you make three commits:

1. Add a README.
2. Add a Python file.
3. Improve the README.

When you inspect history, Git can show the project state at each commit. When you ask for a diff, Git compares two states and calculates the changes between them.

That distinction matters:

- A **snapshot** answers: “What did the project look like at this checkpoint?”
- A **diff** answers: “What is different between these two versions?”

A diff is a comparison report. It is not the only thing that makes the history meaningful.

Git also avoids treating every commit as a completely independent duplicate of every file. If a file's content has not changed, a later tree can reuse the existing blob object ID. This is one reason the snapshot model is practical.

### An important storage nuance

“Git stores snapshots” describes Git's logical model. It does not mean every commit always writes a separate full physical copy of every file. Git stores objects in an object database and can later group and compress them into **packfiles**. Packfiles may use delta compression to reduce repeated data.

So both statements can be true:

- The history is modelled as snapshots connected by commits.
- Git may use compression techniques internally to save disk space.

Do not confuse the logical model with every low-level storage optimisation.

## Worked example: inspect a saved snapshot

Use the small repository you created in Chapter 1, or create a new practice repository. Make sure it contains at least one commit.

First, check that Git recognises the folder:

~~~bash
git status
~~~

Then display the latest commit:

~~~bash
git log -1 --oneline
~~~

Ask Git to list the files and objects at the latest commit:

~~~bash
git ls-tree HEAD
~~~

The output contains entries such as a file mode, an object type, an object ID and a filename. The exact IDs and filenames depend on your repository.

You may see entries whose type is `blob` for files and `tree` for folders. This is the snapshot's directory structure.

Now compare two commits, when your repository has at least two:

~~~bash
git log --oneline
git diff HEAD~1 HEAD
~~~

The first command lists recent commits. The second calculates the differences between the latest commit and its parent. Notice the distinction: `git ls-tree` inspects the saved tree, while `git diff` calculates a comparison.

If your repository has only one commit, `HEAD~1` does not exist yet. Make another commit first, or use the inspection commands without the comparison.

## A second example: a file that does not change

Imagine that you commit a project with `README.md` and `app.py`. In your next commit, you only change `app.py`.

The new commit points to a tree describing the new project state. The tree can point to the same README blob as before because the README content is unchanged, while it points to a different blob for the changed Python file.

You should take away two ideas:

1. A commit describes the whole project state.
2. Git can reuse stored content when it is identical.

This is more precise than imagining that Git copies every file into a separate folder each time you commit.

## Practical exercise: draw the snapshots

Create a small project with these files:

~~~text
snapshot-practice/
├── README.md
└── notes.txt
~~~

Complete the following steps:

1. Put a short sentence in each file.
2. Initialise Git and make a first commit.
3. Change only `notes.txt`, then make a second commit.
4. Add a third file named `todo.txt`, then make a third commit.
5. Run `git log --oneline`.
6. Run `git ls-tree HEAD`.
7. Run `git diff HEAD~1 HEAD`.

Before looking at the guidance below, draw three boxes representing the three commits. Inside each box, list the files that exist at that point. Circle the file whose content changed between the first and second commits.

### Answer guidance

Your drawing should show that the first snapshot contains the README and notes file. The second contains those same two paths, but the notes content is different. The third contains all three files.

The diff between the second and third commits should show the addition of `todo.txt`. The tree listing for the third commit should show the project entries at that checkpoint. Your exact object IDs will be different from another learner's.

## Common mistakes

- **Thinking a commit is only a list of changed lines.** A commit points to a tree representing the saved project state.
- **Thinking every snapshot physically duplicates every file.** Unchanged content can be reused, and packfiles can compress storage.
- **Thinking a blob contains the filename.** A blob stores file content; the tree records names and connections.
- **Thinking a diff is the history itself.** A diff is a calculated comparison between versions.
- **Assuming object IDs are human-friendly labels.** They are identifiers generated from object data; use Git commands to inspect them instead of trying to memorise them.

## Summary

Git represents a committed project state through a commit and its tree. Trees describe folders and connect paths to blobs. Blobs hold file content. Commits connect snapshots into a history through parent links.

Git can reuse unchanged content, and it can compress stored objects. The snapshot model explains what a commit represents; it does not require Git to store wasteful full copies of every file.

## Key terminology

| Term | Meaning |
|---|---|
| Snapshot | A representation of the project's files and folders at a particular commit. |
| Object | A stored Git data item identified by an object ID. |
| Blob | An object that stores file content. |
| Tree | An object that records directory entries and points to blobs or other trees. |
| Commit | A history record that points to a project tree and its parent commit or commits. |
| Diff | A comparison showing differences between two states. |
| Object database | The part of a Git repository that stores Git objects. |
| Packfile | A storage format that groups and compresses Git objects. |

## Knowledge check

1. In your own words, what is a snapshot?
2. What does a blob store?
3. Which object records the names and arrangement of files and folders?
4. What does a commit connect to?
5. Why is a diff not the same thing as a saved project snapshot?
6. How can Git represent an unchanged file in a later snapshot without creating a new copy of its content?
7. Does the snapshot model mean Git never uses delta compression?

### Expected answers

1. A representation of the project's state at a particular checkpoint.
2. File content.
3. A tree object.
4. A top-level tree and its parent commit or commits, along with metadata.
5. A diff is a comparison calculated between states; a snapshot represents one saved state.
6. The later tree can reuse the same blob object ID.
7. No. Git can use delta compression in packfiles even though its logical history model is snapshot-based.

## Further reading

- [Pro Git — Git Internals: Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects)
- [Git documentation — Git's core data model](https://git-scm.com/docs/gitdatamodel)
- [Pro Git — What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git)

