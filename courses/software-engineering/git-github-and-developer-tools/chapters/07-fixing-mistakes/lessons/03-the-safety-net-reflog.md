---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07-L03
title: "The Safety Net: reflog"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 3
tags: "git-reflog,recover-commits,recover-branch,head,reference-history"
---

# The Safety Net: reflog

## Why this matters

You create a branch, make several commits and later delete the branch because you think the work is no longer needed. A day later, you realise that one of those commits contained the only copy of an important change. Or you run a reset and move your branch farther back than you intended.

The commits may still exist inside your local Git repository even though the branch name no longer points to them. Git records a local history of where references have pointed. That record is called the **reflog**.

Think of a navigation app that remembers the recent routes you took. If you leave the current road, the record can help you identify where you were a few turns ago. It does not mean every place you ever visited is stored forever, but it gives you a useful trail of recent movements.

The reflog is a recovery tool for commits and branch positions. It is not a backup of every file edit, and it cannot guarantee recovery of work that was never committed.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a reflog records and how it differs from ordinary commit history.
- Inspect the reflog for `HEAD` and other local references.
- Read reflog entries and identify a previous commit identifier.
- Recover a commit after an accidental reset by creating a rescue branch.
- Recover recent work after deleting or moving a local branch reference when a commit is still reachable through a reflog.
- Explain why reflog entries are local and temporary.
- Use a cautious recovery sequence that inspects before moving branch pointers.

## Prerequisites

You should understand commits, branches, `HEAD`, reset and revert. Lesson 2 showed that reset can move a branch pointer. This lesson explains how to find a previous position when that movement was accidental.

## What is a reflog?

A **reference log**, usually shortened to **reflog**, records updates to local Git references. A reference is a name that points to a commit, such as a branch name or `HEAD`.

The main reflog for `HEAD) records recent movements of the currently checked-out position. These movements can include committing, switching branches, resetting and other operations that update `HEAD). Individual local branches can also have their own reflogs when enabled.

Unlike `git log`, which displays commits reachable from the selected history, the reflog can show where a local reference pointed before it moved. That is why it can reveal a commit that is no longer reachable from the current branch tip.

![The reflog records earlier HEAD positions so a learner can find an old commit and create a rescue branch without immediately resetting the current branch.](./reflog-recovery-path.svg)

The reflog is local to your repository. It is not uploaded as part of a normal push and is not a shared GitHub timeline. Another clone has its own reflog.

## Inspect the reflog

Start with:

~~~bash
git reflog
~~~

Git normally displays recent movements of `HEAD`. Each entry includes an abbreviated commit identifier and a description of the action that moved the reference.

For a clearer timestamp, use:

~~~bash
git reflog --date=local
~~~

To inspect the reflog for all references that have logs, use:

~~~bash
git reflog show --all
~~~

You can also inspect a named branch:

~~~bash
git reflog show main
~~~

The exact number of entries and their age depend on your repository configuration and maintenance history. Do not assume that every action from years ago will still be present.

### Read an example entry

A simplified example might look like:

~~~text
a1b2c3d HEAD@{0}: commit: Fix search ordering
d4e5f6a HEAD@{1}: reset: moving to HEAD~1
9a8b7c6 HEAD@{2}: commit: Add search ordering
~~~

The newest entry is at the top. In this example:

- `HEAD@{0}` is the current reflog position.
- `HEAD@{1}` is the previous recorded position.
- `HEAD@{2}` is an older recorded position.

The abbreviations and messages above are illustrative. Your actual output will have different identifiers and descriptions.

A selector such as `HEAD@{2}` means the position of HEAD two reflog movements ago. It does not mean "two commits before HEAD". A commit can be created, a branch can be switched, or a reset can move HEAD, and each operation can add a reflog entry.

Because the list changes as you perform more operations, copy the full commit hash from the entry you intend to recover. Use that hash in the recovery command rather than relying on an entry number that could change.

## Recover after an accidental reset

Imagine you committed a change, then accidentally moved the branch back one commit. The commit no longer appears in the normal current history.

First, inspect the current state:

~~~bash
git status
git log --oneline --decorate -5
~~~

Now inspect the reflog:

~~~bash
git reflog --date=local
~~~

Find the entry showing the branch position before the mistaken reset. Copy the commit hash from that entry. Before doing anything else, inspect the candidate:

~~~bash
git show --stat <commit-id>
git show --oneline --no-patch <commit-id>
~~~

Replace `<commit-id>` with the actual hash. Confirm that the date, message and changed files match the work you want.

The safest first recovery action is to create a new branch pointing to that commit:

~~~bash
git branch rescue/previous-work <commit-id>
~~~

This creates a new branch name at the recovered commit. It does not move your current branch or change the current working tree. Verify it:

~~~bash
git branch --list
git log --oneline --decorate --all -10
~~~

Then switch to the rescue branch:

~~~bash
git switch rescue/previous-work
~~~

You have recovered a named reference to the commit. You can compare it with your original branch, copy selected changes, or continue work from the rescue branch.

Do not reset the current branch to the candidate until you understand the difference between the two histories. Creating a rescue branch is safer because it preserves the candidate without changing the branch you are currently using.

## Recover a branch that was deleted

A branch name is a reference, not the commit itself. Deleting a local branch removes the name, but recent commits may still be recorded in reflog entries.

Suppose a feature branch called `feature/report-export` was deleted. Start by checking:

~~~bash
git reflog --date=local
git reflog show --all
~~~

Look for the commit messages created while working on that branch, or for the point at which HEAD switched away from it. When you identify the final commit that contains the work, inspect it:

~~~bash
git show --stat <commit-id>
~~~

If it is the correct commit, recreate the branch:

~~~bash
git branch feature/report-export-recovered <commit-id>
git log --oneline --decorate feature/report-export-recovered -5
~~~

You can use a clearer recovery name first and rename it later after the team decides how to proceed. Never reuse a branch name blindly if another branch with the same name already exists.

If you cannot find the commit in the available reflogs, stop before trying random resets. Ask whether another local clone, remote branch, pull request or backup contains the work. Recovery is not guaranteed.

## A complete safe recovery example

Use a disposable practice repository so you can reproduce the mistake without risking real work:

~~~bash
git init reflog-practice
cd reflog-practice

echo "Original note" > notes.txt
git add notes.txt
git commit -m "Add original note"

echo "Important second line" >> notes.txt
git add notes.txt
git commit -m "Add important second line"

git log --oneline --decorate -3
~~~

Copy the identifier of the newest commit. Now simulate an accidental reset:

~~~bash
git reset --hard HEAD~1
git log --oneline --decorate -3
~~~

The latest commit is no longer reachable from the current branch tip. In this disposable repository, find it:

~~~bash
git reflog --date=local
~~~

Copy the hash associated with the commit message "Add important second line". Inspect and recover it:

~~~bash
git show --stat <commit-id>
git branch rescue/important-note <commit-id>
git log --oneline --decorate --all -5
git switch rescue/important-note
type notes.txt (Windows Command Prompt) or Get-Content notes.txt (PowerShell), or open the file in an editor
~~~

On Windows Command Prompt, use `type notes.txt`; in PowerShell, use `Get-Content notes.txt`, or open the file in an editor. The important point is that the rescue branch now points to the old commit, so the content is accessible again.

The command `git reset --hard` in this example is deliberately dangerous and is used only to simulate a mistake in a disposable repository. Do not repeat it in a real project to test your understanding.

## What the reflog cannot recover

The reflog is helpful, but it has limits.

- **It is local.** A normal push does not publish your reflog entries to GitHub or another remote.
- **It records reference movement, not every keystroke.** Uncommitted edits that were discarded may not appear in any reflog.
- **It is not permanent.** Entries can expire according to repository settings, and unreachable objects can eventually be pruned by Git maintenance.
- **It does not replace a backup.** A disk failure, deleted repository folder or expired unreachable commit may leave no local reflog to consult.
- **It may not contain the exact reference you expect.** A deleted branch's own reflog may be gone, even when its commits appear in the HEAD reflog.

If the work was committed and pushed, another clone or remote branch may hold it. If it was never committed, check editor local history, operating-system backups or other approved recovery tools. Do not promise that Git can recover every lost file.

## How to avoid making recovery worse

When you suspect a commit is lost:

1. Stop making new commits and avoid more resets.
2. Do not run cleanup or garbage-collection commands manually.
3. Inspect `git status), `git log) and `git reflog`.
4. Identify the candidate commit by its message and content.
5. Create a rescue branch at the candidate hash.
6. Verify the recovered files and compare histories.
7. Only then decide whether to merge, cherry-pick, reset or copy the recovered work.

A rescue branch gives the commit a reachable name. It buys you time to choose the next action without moving your current branch.

## Practical exercise: recover a lost commit

In a disposable repository:

1. Make three meaningful commits.
2. Record the hash of the latest commit.
3. Perform a hard reset to the previous commit.
4. Confirm that the latest commit is no longer in ordinary `git log`.
5. Inspect `git reflog --date=local`.
6. Find the commit using its message and hash.
7. Use `git show --stat HASH` to verify the candidate.
8. Create a branch named `rescue/lost-commit` at the hash.
9. Switch to that branch and confirm the recovered file contents.
10. Explain why creating a rescue branch is safer than immediately resetting the current branch.

### Answer guidance

The reflog should show the commit position before the reset. The candidate's commit message and changed files should match the work you want to recover. The rescue branch should point to that exact hash. Switching to it should make the recovered files available.

A correct explanation notes that the rescue branch creates a new reference to the commit but leaves the current branch unchanged. If the candidate is wrong, you can delete the rescue branch and inspect another entry without having overwritten the current branch position.

## Common mistakes

- **Thinking reflog is the same as commit history.** Reflog records reference movements; ordinary log displays reachable commit history.
- **Assuming `HEAD@{2}` means two commits back.** It means two reflog movements back.
- **Using an entry number after more commands have run.** Re-read the reflog and use the candidate's full hash.
- **Resetting immediately to a guessed hash.** Inspect the candidate and create a rescue branch first.
- **Assuming GitHub contains your local reflog.** Reflog is local to each repository.
- **Expecting reflog to recover unsaved or discarded edits.** It primarily helps recover commits and reference positions.
- **Assuming reflog entries never expire.** Entries and unreachable objects can eventually be removed.
- **Running `git gc` or cleanup while trying to recover work.** Avoid maintenance operations until you have recovered or backed up the needed commit.
- **Believing a rescue branch merges the commit automatically.** It only gives the commit a name; you still decide how to integrate it.

## Summary

The reflog records recent movements of local references such as HEAD and branches. It can help locate a commit that disappeared from the current branch after a reset, branch deletion or other reference movement.

Inspect with `git reflog), verify a candidate with `git show), and create a rescue branch at the confirmed commit hash. Do not immediately reset the current branch. Reflog entries are local, temporary and do not record every uncommitted edit, so they are a recovery aid rather than a backup system.

## Key terminology

| Term | Meaning |
|---|---|
| Reflog | A local record of recent updates to Git references. |
| Reference | A name, such as a branch or HEAD, that points to a commit. |
| `HEAD` | The current checked-out commit or symbolic reference to the current branch. |
| `HEAD@{n}` | A reflog selector for a prior HEAD position, counted by reference movements. |
| Unreachable commit | A commit that cannot be reached from the repository's current references. |
| Rescue branch | A new branch name created to keep a recovered commit reachable. |
| Object | A Git-stored object such as a commit, tree or blob. |
| Expiration | The process by which old reflog entries are removed according to repository settings. |
| Garbage collection | Git maintenance that can eventually remove unreachable objects no longer retained. |

## Knowledge check

1. What does the reflog record?
2. How is `git reflog) different from `git log)?
3. What does `HEAD@{2}` mean?
4. Why should you use a commit hash rather than an old reflog index after further commands?
5. How can you inspect a candidate commit before recovering it?
6. What command creates a rescue branch at a known commit?
7. Does creating a rescue branch move the current branch?
8. Is the reflog shared automatically with GitHub?
9. Can reflog normally recover edits that were never committed and were discarded?
10. Why should you avoid cleanup commands while trying to recover a lost commit?

### Expected answers

1. Recent updates to local references such as HEAD and branches.
2. Log shows commits reachable from the selected history; reflog shows recent movements of local references.
3. A HEAD position two reflog movements ago, not necessarily two commits ago.
4. Reflog indexes can change as new entries are recorded; a commit hash identifies the candidate object.
5. Use `git show --stat HASH` and inspect its message and content.
6. `git branch rescue/name HASH`.
7. No. It creates another reference to the commit.
8. No. Reflogs are local to each repository.
9. Usually not. Reflog records reference movements, not every uncommitted file edit.
10. Cleanup may remove unreachable objects that could otherwise still be recovered.

## Further reading

- [Git documentation — git reflog](https://git-scm.com/docs/git-reflog)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [Git documentation — git show](https://git-scm.com/docs/git-show)
- [Pro Git — Maintenance and Data Recovery](https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery)
