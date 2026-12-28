---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02-L03
title: "Commits Are Hashes with Parents"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH02
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 32
order: 3
tags: "git-commits,hashes,history,object-ids"
---

# Commits Are Hashes with Parents

## Why this matters

You have learned that Git builds commits from the staging area. A commit is more than a message such as “fixed the homepage”. It is a stored object that identifies a project snapshot and connects that snapshot to earlier history.

This lesson answers three questions:

- How does Git identify a commit?
- How does Git know which commit came before another?
- Why does changing a commit usually create a different identity?

Understanding these ideas will make Git history, branches and later recovery tools much less mysterious.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a Git object ID at a beginner level.
- Describe the main information stored in a commit object.
- Explain a parent link and how commits form history.
- Explain why changing a commit's contents or metadata normally changes its object ID.
- Inspect a commit and its recent ancestry.

## A commit is a record, not just a label

Imagine a notebook in which every completed page has:

- a copy of the work being recorded;
- a reference to the previous page;
- the date and name of the person who recorded it;
- a short explanation of the change.

That is a useful first picture of a Git commit.

A commit points to a tree that describes the project snapshot. It also normally points to its parent commit. The parent link connects one saved state to the earlier state from which it was created.

A first commit has no parent because the repository has no earlier commit. An ordinary later commit normally has one parent. A merge commit can have two or more parents because it brings together lines of history.

## What is a hash and an object ID?

A **hash function** takes input data and calculates a fixed-length result. Think of it as a fingerprint calculated from the data. If the input changes, the calculated result will normally change.

Git uses cryptographic hash algorithms to identify stored objects. The resulting identifier is called an **object ID**, sometimes shortened to OID. In many existing repositories, you will commonly see a 40-character hexadecimal object ID. The exact object format depends on how the repository was created; Git supports more than one hash format.

The important beginner-level idea is not to memorise a hash algorithm. Remember this:

**A Git object ID is calculated from the object's type and content, not chosen as a friendly name by the user.**

Git objects are designed to be immutable: once an object has been created, Git does not edit that object in place. A new version is represented by a new object.

Do not confuse this content-derived identifier with a password, a login token or a guarantee that two arbitrary objects can never have a hash collision. It is an identifier used by Git's object model.

## What information is inside a commit?

A typical commit object contains:

- a `tree` line identifying the project's top-level tree;
- one or more `parent` lines identifying earlier commit objects;
- an `author` line;
- a `committer` line;
- a blank separator;
- the commit message.

The author is the person credited with originally writing the change. The committer is the person or process that created this particular commit. They are often the same person, but not always.

The author and committer fields are metadata. They are not proof of a person's real-world identity. A configured Git name and email can be typed by the user; verified signatures are a separate topic.

The tree and parent IDs are the structural links that matter for this lesson.

## How parent links form history

![Commit graph showing a normal parent chain and two diverging histories joining in a merge commit with two parent links.](./03-commit-parent-graph.svg)


Imagine these commits:

~~~text
A  First project snapshot
|
v
B  Add a README
|
v
C  Add a Python script
|
v
D  Fix a typo
~~~

The drawing is simplified: each commit points to its parent, so the history is a chain. In Git's actual history, the parent link is stored inside the commit object.

If you inspect commit D, you can find the ID of C as its parent. If you inspect C, you can find B, and so on. Git can walk these links to show a history.

A merge creates a different shape:

~~~text
       B ---- C
      /        A ---            M
              /
       D ---- E
~~~

The merge commit M can record both earlier lines as parents. This is why a commit is not necessarily connected to only one parent.

Branches are named pointers to commits. A branch name such as `main` moves forward when you create a new commit on that branch. The commit object itself does not need to contain the branch name. This distinction becomes essential in Chapter 4.

## Worked example: inspect your latest commit

Open one of your practice repositories from the previous lesson. Make sure it contains at least two commits.

### Step 1 — Display the current commit ID

Run:

~~~bash
git rev-parse HEAD
~~~

Git prints the object ID of the commit currently checked out. `HEAD` is a reference to the current position in your checked-out history.

You do not need to copy or memorise the identifier. It is a precise way for Git to refer to that object.

### Step 2 — Inspect the commit record

Run:

~~~bash
git cat-file -p HEAD
~~~

The output shows the raw commit object in a readable form. Look for:

- `tree` — the project tree ID;
- `parent` — the previous commit ID, if there is one;
- `author` — the author metadata;
- `committer` — the committer metadata;
- the commit message after the blank line.

Your names, timestamps, parent IDs and message will differ from the example.

### Step 3 — View several commits

Run:

~~~bash
git log --oneline --decorate --graph --all
~~~

This command presents a compact history graph. The graph is a visual summary constructed from the commit relationships. It is not a separate file containing the whole story.

For a more detailed view of the latest commit, run:

~~~bash
git show --no-patch --format=fuller HEAD
~~~

This displays the commit metadata without printing the file patch.

### Step 4 — Compare a commit with its parent

When the current commit has a parent, run:

~~~bash
git diff HEAD~1 HEAD
~~~

This calculates the file differences between the previous commit and the current one. It is a comparison of two saved project states.

If you have only one commit, there is no parent to compare with. Create another commit first.

## Why does editing history change IDs?

Suppose you create a commit with this message:

~~~text
Add project overview
~~~

The commit object includes the tree, parent information, author and committer metadata, and message. Git calculates the commit's object ID from its object data.

Now imagine creating a replacement commit with the message:

~~~text
Add initial project overview
~~~

The message is different, so the commit data is different. Its object ID will normally be different too. Because later commits refer to earlier commits through parent IDs, replacing one commit can also require new IDs for commits that descend from it.

This is the basis of history rewriting. Tools such as rebase can create replacement commits rather than editing the old objects in place. The practical safety rules for rewriting history will be covered later in the course.

## A second example: two people, two parent histories

Imagine two developers start from commit A.

- Developer 1 creates commit B on a feature branch.
- Developer 2 creates commit C on another branch.
- The branches are later combined in commit M.

The merge commit can name both B and C as parents. The history graph therefore records that both lines contributed to the combined project state.

This model helps explain why Git can show branches and merges without storing the entire story inside a single branch name.

## Practical exercise: trace the parent chain

In a practice repository:

1. Create and commit a file.
2. Edit it and make a second commit.
3. Add another file and make a third commit.
4. Run `git log --oneline --graph`.
5. Run `git rev-parse HEAD`.
6. Run `git cat-file -p HEAD`.
7. Find the parent ID in the output.
8. Inspect that parent with `git cat-file -p PARENT_ID`, replacing the placeholder with the actual ID.

Write down the tree ID and parent ID for the latest commit. Then explain how the parent connects the latest snapshot to the earlier one.

### Answer guidance

The latest commit should contain a tree ID and, if it is not the initial commit, a parent ID. The parent ID should match the object ID of the preceding commit in the current line of history. The tree ID identifies the snapshot description for the latest commit.

Do not expect another learner to have the same IDs. The content, metadata and history of your practice repository determine them.

## Common mistakes

- **Thinking the commit message is the commit.** The message is only one part of a commit object.
- **Thinking a branch name is stored inside each commit.** A branch is a reference that points to a commit and can move.
- **Thinking every commit has exactly one parent.** The initial commit has no parent; merge commits can have multiple parents.
- **Thinking the author email proves identity.** It is commit metadata, not an identity-verification system.
- **Expecting a commit ID to stay the same after changing its data.** A different commit object normally produces a different object ID.
- **Thinking Git edits old objects in place.** Git creates new objects; history-rewriting operations construct replacement commits and update references.
- **Trying to memorise object IDs.** Use commands such as `git log`, `git rev-parse` and `git cat-file`.

## Summary

A commit is a Git object that points to a project tree and records history links and metadata. Its object ID is calculated from its object data. Parent links connect commits into a history graph. Most ordinary commits have one parent, an initial commit has none, and a merge commit can have multiple parents.

A branch is a movable reference to a commit, not the commit itself. Because commit IDs depend on commit data, changing a commit normally creates a new ID. This is why rewriting one part of history can affect the IDs of later commits.

## Key terminology

| Term | Meaning |
|---|---|
| Hash function | A function that calculates a fixed-length result from input data. |
| Object ID (OID) | Git's identifier for a stored object. |
| Commit object | An object containing a tree ID, parent ID or IDs, metadata and a message. |
| Parent commit | An earlier commit referenced by a later commit. |
| Ancestry | The earlier commits reachable by following parent links. |
| Author | The person credited with writing the change. |
| Committer | The person or process that created the commit object. |
| Reference (ref) | A named pointer to an object, commonly a commit. |
| History rewriting | Replacing commits and updating references to point to the new history. |

## Knowledge check

1. What does a Git object ID identify?
2. Which information does a commit object usually contain?
3. What is a parent commit?
4. How many parents can a normal commit have?
5. How many parents can a merge commit have?
6. Is a branch name part of the commit object?
7. Why does changing a commit message normally change the commit ID?
8. Does an author email in a commit prove that the author owns that email address?

### Expected answers

1. A stored Git object, identified from its type and content using the repository's object format.
2. A tree ID, parent ID or IDs, author and committer metadata, and a message.
3. The earlier commit from which the current commit descends.
4. Usually one; the initial commit has none.
5. Two or more.
6. No. A branch is a reference pointing to a commit.
7. The message is part of the commit data used to calculate the ID.
8. No. It is metadata and can be configured by the user.

## Further reading

- [Git documentation — Git's core data model](https://git-scm.com/docs/gitdatamodel)
- [Pro Git — Git Internals: Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects)
- [Git documentation — git cat-file](https://git-scm.com/docs/git-cat-file)
- [Git documentation — git log](https://git-scm.com/docs/git-log)

