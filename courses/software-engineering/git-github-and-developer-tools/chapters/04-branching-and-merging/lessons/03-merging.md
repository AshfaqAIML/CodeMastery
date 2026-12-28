---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04-L03
title: "Merging"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 3
tags: "git-merge,fast-forward,three-way-merge,merge-commit"
---

# Merging

## Why this matters

A branch lets you work separately. But most features are not meant to remain separate forever. When the work is ready, you usually need to bring it into another branch.

This is called a **merge**. A merge combines the histories of two branches so that the destination branch can include the work from the source branch.

Imagine two people preparing sections of one report. They begin from the same earlier draft, work on different sections and later combine their work into one document. Git provides a structured way to do this with project history.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a merge does.
- Identify the destination branch and source branch in a merge command.
- Perform a fast-forward merge.
- Perform a three-way merge when two branches have diverged.
- Explain the role of the common ancestor.
- Inspect the history after a merge.
- Prepare a repository safely before merging.

## What does git merge do?

The command `git merge` combines another branch into the branch you currently have checked out.

The syntax is:

~~~bash
git merge source-branch
~~~

The branch you are currently on is the **destination** (the branch receiving the changes). The branch name in the command is the **source** (the branch whose work is being brought in).

For example:

~~~bash
git switch main
git merge feature/search
~~~

This means: switch to main, then merge the work from feature/search into main.

The order matters. If you are still on feature/search and run `git merge main`, you are asking Git to bring main into feature/search instead.

## Prepare before a merge

Before merging, use:

~~~bash
git status
git branch --show-current
git log --oneline --decorate --graph --all
~~~

Check that:

- you are on the branch that should receive the work;
- your intended changes are committed or safely preserved;
- you understand which branch is being merged;
- the source branch contains the work you expect.

For beginner practice, use a clean working tree before merging. Git stops many merges when local changes would be overwritten, but relying on that safeguard is not a replacement for checking your work.

## Fast-forward merge

![Comparison of a fast-forward merge moving main from C to D and a three-way merge combining diverged branches through merge commit M with two parents.](./03-fast-forward-vs-three-way.svg)

A **fast-forward merge** is possible when the destination branch has not moved beyond the commit where the source branch started. In other words, the destination tip is an ancestor of the source tip.

Picture this history:

~~~text
A --- B --- C --- D
      main        feature/search
~~~

More clearly, before merging both labels could look like this:

~~~text
A --- B --- C --- D
            ^     ^
           main  feature/search
~~~

The source branch has commits that main does not have, and main has no separate commits after C. Git does not need to create a new merge commit. It can simply move main forward from C to D.

After a fast-forward:

~~~text
A --- B --- C --- D
                  ^
          main    feature/search
~~~

The two branch names now point to the same commit.

### Worked example: fast-forward

Use a disposable practice repository with a main branch and at least one commit.

Create a feature branch:

~~~bash
git switch -c feature/faq
~~~

Add a file named `faq.md` and commit it:

~~~bash
git add faq.md
git commit -m "Add frequently asked questions"
~~~

Now return to main:

~~~bash
git switch main
git log --oneline --decorate --graph --all
~~~

You should see main at the older commit and feature/faq at the new commit.

Merge the feature branch into main:

~~~bash
git merge feature/faq
~~~

Git should report a fast-forward if main has not acquired new commits since the feature branch was created. Confirm the result:

~~~bash
git status
git log --oneline --decorate --graph --all
~~~

The main pointer has advanced to include the feature commit. Git did not need a separate merge commit for this operation.

## Three-way merge

A **three-way merge** is used when both branches have moved forward from a shared earlier commit.

Imagine main and a feature branch both begin from commit C:

~~~text
             D  feature/search
            /
A --- B --- C
            \
             E  main
~~~

There are three important snapshots:

1. The common ancestor C — where the branches last shared history.
2. The source branch tip D — the latest state on feature/search.
3. The destination branch tip E — the latest state on main.

Git compares the changes made on each side since the common ancestor and tries to combine them.

If the changes can be combined, Git creates a new **merge commit**. The merge commit normally has two parents: one from the destination line and one from the source line.

~~~text
             D --------
            /           \
A --- B --- C             M  main
            \           /
             E ---------
~~~

The new commit M records the combined project state and connects both histories.

The exact shape of a real graph depends on the commits and branches involved, but the key idea is that a three-way merge creates a commit linking both lines of development.

## Worked example: three-way merge

Use a new disposable repository or reset the practice setup so you can create a clean history.

Create a first commit on main containing a README.md file. Then create a feature branch:

~~~bash
git switch -c feature/about-page
~~~

On feature/about-page, add an `about.md` file and commit it:

~~~bash
git add about.md
git commit -m "Add about page"
~~~

Now return to main:

~~~bash
git switch main
~~~

Make a different change on main, such as adding a `contact.md` file, and commit it:

~~~bash
git add contact.md
git commit -m "Add contact information"
~~~

Now both branches have one new commit beyond their shared starting point.

Inspect the graph:

~~~bash
git log --oneline --decorate --graph --all
~~~

Merge the feature branch into main:

~~~bash
git merge feature/about-page
~~~

If the changes are independent, Git should combine them without a content conflict and create a merge commit.

Inspect the result:

~~~bash
git status
git log --oneline --decorate --graph --all
git show --stat HEAD
~~~

The merge commit should have both branch tips as parents. You can inspect it with:

~~~bash
git cat-file -p HEAD
~~~

Look for two `parent` lines. This is a three-way merge commit.

## The common ancestor

The **common ancestor** is a commit that belongs to the history of both branches. Git uses an appropriate best common ancestor (often called the merge base) as the starting point for a three-way merge.

You can ask Git to show the merge base between two branch names:

~~~bash
git merge-base main feature/about-page
~~~

The command prints the commit ID of the common ancestor selected for the two references. In more complicated histories there can be more than one best common ancestor, but the basic exercise uses a simple history with one.

Understanding the merge base is useful because Git is not simply comparing the two folders and choosing the newest file. It considers what changed on each side since the branches shared history.

## Fast-forward versus three-way merge

| Detail | Fast-forward | Three-way merge |
|---|---|---|
| History shape | Destination branch is an ancestor of source | Both sides have moved forward from a shared ancestor |
| New merge commit | No new merge commit is required | A merge commit normally records the combined history |
| Main operation | Move the destination branch pointer forward | Combine three snapshots and connect both histories |
| Can conflicts occur? | No three-way content combination is needed | Yes, when changes cannot be combined automatically |

Git can be asked to create a merge commit even when a fast-forward is possible, using options such as `--no-ff`. This is a workflow choice some teams use to preserve a visible feature-branch boundary. Follow the policy of the repository you are working in; the course's basic exercises use the default behaviour.

## A second example: merging does not delete the source branch

After a merge, the feature branch name normally remains. A merge combines history; it does not automatically delete the source branch.

You can check the branch names with:

~~~bash
git branch
~~~

When the work is integrated and you are sure the branch is no longer needed, you may delete the local branch using:

~~~bash
git branch -d feature/about-page
~~~

Git checks whether the branch has been merged before allowing the normal deletion. Branch deletion is optional and is a separate action from merging.

## Practical exercise: practise both merge shapes

Create a disposable repository and complete the following sequence.

**Part A — Fast-forward**

1. Create a README and commit it on main.
2. Create and switch to `feature/fast-forward`.
3. Add a new file and commit it.
4. Switch to main.
5. Inspect the graph.
6. Merge feature/fast-forward into main.
7. Inspect the graph again and describe how the main pointer moved.

**Part B — Three-way merge**

1. Create a new branch called `feature/three-way` from the current main branch.
2. Add a feature file and commit it.
3. Switch back to main.
4. Add a different file and commit it.
5. Inspect the graph and identify the shared starting commit.
6. Merge feature/three-way into main.
7. Inspect the merge commit with `git cat-file -p HEAD`.

### Answer guidance

Part A should produce a fast-forward: main moves to the feature commit, and no new merge commit is necessary. Part B should produce diverged branches and then a merge commit with two parent lines. Exact commit IDs and messages depend on your work.

## Common mistakes

- **Merging in the wrong direction.** The current branch receives the branch named in `git merge`.
- **Forgetting to switch to the destination branch.** Check `git branch --show-current` before merging.
- **Assuming every merge creates a merge commit.** Fast-forward merges simply move the destination pointer.
- **Assuming every merge is fast-forward.** Diverged histories normally require a true merge commit.
- **Thinking a merge automatically deletes the feature branch.** Branch cleanup is a separate action.
- **Merging with important uncommitted work.** Check status and preserve changes first.
- **Assuming different files can never conflict.** Renames, directory/file conflicts and other structural changes can also cause conflicts; Lesson 4 explores resolution.
- **Treating a successful merge as proof the software works.** Run tests and inspect the combined code.

## Summary

A merge brings changes from a source branch into the branch currently checked out. A fast-forward merge moves the destination pointer when it can simply advance along the source's history. A three-way merge combines changes made on both sides since a shared ancestor and normally creates a merge commit with two parents.

Always confirm the current branch, review the status and inspect the resulting history. A merge is a history operation; tests and review are still needed to verify the software.

## Key terminology

| Term | Meaning |
|---|---|
| Merge | Combining histories from another branch into the current branch. |
| Destination branch | The branch currently checked out and receiving the merged work. |
| Source branch | The branch named in the merge command. |
| Fast-forward | A merge that can be completed by moving the destination branch pointer forward. |
| Three-way merge | A merge based on the common ancestor and the two branch tips. |
| Common ancestor | A commit that belongs to the history of both branches. |
| Merge base | The best common ancestor Git selects for a merge. |
| Merge commit | A commit that records a combined history and normally has two parents. |

## Knowledge check

1. Which branch receives the work when you run `git merge feature/search`?
2. What must be true for a fast-forward merge?
3. Does a fast-forward merge create a new merge commit?
4. Which three snapshots are considered in a basic three-way merge?
5. What does the merge commit record?
6. Does merging delete the source branch?
7. Which command can show the common ancestor of two branches?
8. Why should you inspect the graph after merging?

### Expected answers

1. The branch currently checked out.
2. The destination branch tip must be an ancestor of the source branch tip.
3. No. It moves the destination pointer forward.
4. The common ancestor, the destination tip and the source tip.
5. The combined project state and parent links to both lines of history.
6. No. Deletion is a separate operation.
7. `git merge-base branch-a branch-b`.
8. To confirm the expected history and branch relationships.

## Further reading

- [Git documentation — git merge](https://git-scm.com/docs/git-merge)
- [Pro Git — Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git documentation — git merge-base](https://git-scm.com/docs/git-merge-base)
- [Git documentation — git log](https://git-scm.com/docs/git-log)
