---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07-L01
title: "Unstaging and Unmodifying"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 35
order: 1
tags: "git-restore,git-reset,unstage,discard-changes,working-tree,index"
---

# Unstaging and Unmodifying

## Why this matters

You are preparing a change for a commit. You type `git add .`, then notice that you included a file you did not mean to commit. Or you edit a file, decide the experiment was wrong, and want to return to the version you had before editing.

These are ordinary mistakes. They do not mean you need to delete the repository or start again. Git provides focused commands for moving changes out of the staging area and restoring tracked files.

Think of editing a report before sending it to your manager. You may have selected some paragraphs for the final version. You can remove a paragraph from that selected set without deleting your draft. You can also replace a paragraph in the draft with the last saved version. Git's staging area and working tree give you similar choices.

This lesson uses the three areas introduced in Chapter 2: the working tree, the staging area (also called the index), and the committed repository history. Before running a recovery command, learn to identify which area contains the change.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify whether a change is unstaged, staged or committed.
- Inspect the working tree and staging area before recovery.
- Unstage a file without deleting its edits.
- Discard unstaged changes to a tracked file when that is truly intended.
- Restore both the staged and working-tree versions of a file from `HEAD`.
- Use interactive restore for selected parts of a file.
- Explain the difference between `git restore` and path-based `git reset`.
- Protect valuable work before using a command that discards it.

## Prerequisites

You should understand the working tree, staging area, commits, `git status`, `git add` and `git diff`. Chapter 3 introduced the daily Git cycle; Chapter 4 introduced branches and commits.

## Start with the repository's state

Git does not treat every change as the same kind of change. It can be useful to imagine three trays:

- **Working tree:** the files you are currently editing.
- **Staging area (index):** the exact version of changes you have selected for the next commit.
- **Repository history:** the commits already recorded.

![The three areas of Git show where uncommitted changes live and which restore command changes the index or working tree.](./unstaging-and-unmodifying-areas.svg)

A change may exist only in the working tree, only as a staged snapshot, or in both places when you have staged a version and then edited the file again. A commit records the staged version, not every later edit in the working tree.

Before recovery, run:

~~~bash
git status --short
git diff
git diff --staged
~~~

These commands answer different questions:

- `git status --short` gives a compact list of changed, staged and untracked paths.
- `git diff` shows changes in tracked files that are not staged.
- `git diff --staged` shows the changes currently selected for the next commit.

Do not guess which command to use. Inspect the state first.

## Unstage a file but keep its edits

Suppose you changed two files and staged both:

~~~bash
git add README.md src/search.py
git status
~~~

Then you realise that only `src/search.py` belongs in the next commit. You want to remove `README.md` from the staging area but keep its edited contents in your working tree.

Use:

~~~bash
git restore --staged README.md
~~~

This restores the staged copy of `README.md` from the current commit (`HEAD`). It does not remove the edits from the working tree. After the command, the file remains modified, but it is no longer staged.

Check:

~~~bash
git status
git diff -- README.md
git diff --staged
~~~

The README change should appear in the ordinary `git diff`, while the intended search change remains in the staged diff.

An older command for the same path-based unstaging operation is:

~~~bash
git reset HEAD -- README.md
~~~

This form of `git reset` updates the index for the selected path; it does not move the current branch or change the commit history. For new learners, `git restore --staged` states the intention more clearly.

## A newly created file that was staged by mistake

Suppose you created `notes-draft.txt`, staged it and then decided it should not be part of the next commit:

~~~bash
git add notes-draft.txt
git restore --staged notes-draft.txt
~~~

The file is removed from the staging area. Because the file does not exist in `HEAD`, it remains in your working directory as an untracked file. This is exactly what you want when you intend to keep the draft but not include it in the next commit.

Confirm the result with:

~~~bash
git status --short
~~~

You should see the file listed as untracked. Do not confuse "untracked" with "deleted": Git is simply no longer preparing that file for the next commit.

## Discard unstaged edits to a tracked file

Now imagine you made an experimental change to a tracked file, but you decide you do not want any of those unstaged edits. To replace the working-tree version with the version currently staged, run:

~~~bash
git restore src/search.py
~~~

When no source is specified, `git restore` uses the index as the source for the working-tree copy. If the file has unstaged edits, those edits are discarded.

**Important:** this command can permanently remove the unstaged work you are replacing. Git does not ask you to confirm each line. Before using it, inspect the change:

~~~bash
git diff -- src/search.py
~~~

If the file contains anything valuable, save it first by copying it elsewhere, creating a patch, committing it on a safe branch or using a stash. The later lessons explain additional recovery options, but prevention is safer than recovery.

### Staged and unstaged edits in the same file

This is a common source of confusion:

1. You edit `src/search.py`.
2. You stage the first version with `git add src/search.py`.
3. You edit the file again.

Now the index contains the first version, and the working tree contains the later version. Running `git restore src/search.py` replaces the working tree with the staged version. It discards only the later unstaged edits; the staged version remains ready for the next commit.

Run the two diff commands to see the distinction:

~~~bash
git diff -- src/search.py
git diff --staged -- src/search.py
~~~

The first shows the difference between the working tree and the index. The second shows the difference between the index and the last commit.

## Restore both the index and working tree from the current commit

Sometimes you want to remove all tracked changes to a particular file, whether staged or unstaged, and return it to the version in `HEAD`.

Use both options:

~~~bash
git restore --source=HEAD --staged --worktree -- src/search.py
~~~

This tells Git to take the file content from the current commit and put it into both the index and the working tree. Any staged and unstaged changes to that path are replaced.

Review the command carefully before running it. It is destructive for that path. It does not create a backup commit.

You can use the command for more than one named path:

~~~bash
git restore --source=HEAD --staged --worktree -- README.md src/search.py
~~~

Prefer naming the files you intend to restore. A broad command can affect more work than you expect.

## Restore selected pieces interactively

You do not always need to discard an entire file. Git can show changes in small pieces called **hunks**. A hunk is a group of nearby changed lines shown together in a diff.

To interactively choose which unstaged changes to discard from a file, run:

~~~bash
git restore --patch -- src/search.py
~~~

Git displays a hunk and asks what you want to do. Read the prompt and choose only when you understand the effect. The interactive mode is useful when one part of a file is an unwanted experiment but another part should remain.

The patch mode may present a hunk that contains several lines. You can split a hunk when Git offers that option. If you are not confident, stop without accepting a hunk and use a safer manual edit instead.

To interactively unstage selected parts of a file, use:

~~~bash
git restore --staged --patch -- src/search.py
~~~

This changes which parts are staged; it does not discard those edits from the working tree.

## Understand the source of a restore

The `--source` option lets you name the version from which Git should restore a path. For example, to place an earlier committed version of a file in the working tree:

~~~bash
git restore --source=HEAD~1 --worktree -- src/search.py
~~~

This does not move the current branch back one commit. It copies that file's content from the previous commit into the working tree. You still need to inspect and stage the result if you want it included in a future commit.

Be precise: restoring one file from an older commit is different from resetting the whole branch to that commit. The former changes a path; the latter moves the branch's current commit pointer.

## A safe worked example

Use a disposable practice repository. Create a file and make two commits:

~~~bash
git init restore-practice
cd restore-practice

echo "Title" > report.txt
echo "First paragraph" >> report.txt
git add report.txt
git commit -m "Add first report draft"
~~~

Append a second paragraph and stage it:

~~~bash
echo "Second paragraph" >> report.txt
git add report.txt
~~~

Now append a private reminder that should not be in the next commit:

~~~bash
echo "Remember to verify the numbers" >> report.txt
git status
git diff
git diff --staged
~~~

The staged diff should contain the second paragraph. The ordinary diff should contain the reminder. Restore the working tree from the index:

~~~bash
git restore report.txt
git diff
git diff --staged
~~~

The reminder is gone from the working tree, while the staged paragraph remains selected. This is a deliberate discard, so do it only because the file is a disposable exercise.

Next, unstage the paragraph but keep it:

~~~bash
git restore --staged report.txt
git status
git diff
git diff --staged
~~~

The paragraph is now an unstaged edit. You have moved it out of the next commit without deleting it.

## A second example: remove one file from a planned commit

Imagine your next commit contains a bug fix and an unrelated spelling correction in the project README. You have staged both files. The bug fix should be committed now, while the README correction belongs in a separate documentation commit.

Run:

~~~bash
git status
git restore --staged README.md
git diff -- README.md
git diff --staged
~~~

The bug fix remains staged. The README edit remains in the working tree. You can finish the bug-fix commit, then stage the README change separately.

This is safer than discarding the README change or trying to rewrite the whole repository state.

## Practical exercise: recover a staging mistake

In a practice repository, create two tracked files and one new file. Make edits to all three.

1. Stage all three files.
2. Use `git status --short` to record the state.
3. Unstage one tracked file and verify its edit remains.
4. Unstage the new file and verify it becomes untracked rather than disappearing.
5. Edit the first tracked file again after staging it.
6. Compare `git diff` with `git diff --staged`.
7. Use `git restore --patch` on a disposable edit and discard only one hunk.
8. In a separate disposable file, use `git restore --source=HEAD --staged --worktree -- FILE` to return it to the committed version.
9. Confirm the final state with `git status`.

### Answer guidance

After unstaging a tracked file, it should remain modified in the working tree. After unstaging a newly created file, it should appear as untracked. When a file is staged and then edited again, `git diff` should show the later unstaged changes and `git diff --staged` should show the earlier staged version.

The final restore command should leave the named tracked file matching `HEAD` in both the index and working tree. Other paths should not change. If the command affected a path you did not intend, stop and inspect rather than running more recovery commands.

## Common mistakes

- **Using `git restore FILE` when you meant to unstage.** That restores the working tree from the index and can discard unstaged edits. Use `git restore --staged FILE` to unstage.
- **Assuming unstage deletes a new file.** It usually remains in the working directory as an untracked file.
- **Confusing `git diff` with `git diff --staged`.** They compare different areas.
- **Running a restore command without inspecting the diff.** Check what will be discarded first.
- **Restoring an entire file when only one hunk is unwanted.** Try patch mode or edit the file manually.
- **Thinking `git restore --source=HEAD~1 FILE` moves the branch.** It restores a path from another commit; it does not move `HEAD`.
- **Using `git clean` to solve a tracked-file problem.** `git clean` affects untracked files and is a separate, potentially destructive operation.
- **Believing every local change can be recovered.** Uncommitted edits discarded by restore are not guaranteed to be recoverable.

## Summary

Start by checking `git status`, `git diff` and `git diff --staged`. Use `git restore --staged FILE` to remove a path from the next commit while keeping its edits. Use `git restore FILE` to replace unstaged working-tree edits with the index version. Use both `--staged` and `--worktree` with `--source=HEAD` when you intentionally want both areas to match the current commit.

Use interactive patch mode when only selected pieces should be restored. Always inspect the affected path first and protect valuable edits before running a command that discards them.

## Key terminology

| Term | Meaning |
|---|---|
| Working tree | The checked-out files currently visible in your project folder. |
| Staging area / index | The snapshot of changes selected for the next commit. |
| Unstaged change | A tracked-file change in the working tree that is not in the index. |
| Staged change | A change currently selected in the index for the next commit. |
| Unstage | Remove a change from the index without necessarily removing it from the working tree. |
| Restore | Replace selected file content in the working tree or index from a chosen source. |
| Hunk | A group of nearby changed lines displayed together in a diff. |
| `HEAD` | The commit currently checked out; usually the tip of the current branch. |
| Untracked file | A file Git is not currently tracking in the repository. |
| Patch mode | An interactive way to select individual changes for staging or restoration. |

## Knowledge check

1. Which three areas should you distinguish before recovering a file?
2. What does `git restore --staged README.md` do?
3. Does unstaging a newly created file delete the file?
4. What is the difference between `git diff` and `git diff --staged`?
5. What does `git restore src/app.py` normally replace the file from?
6. What does `git restore --source=HEAD --staged --worktree -- file` do?
7. Does restoring a file from `HEAD~1` move the branch pointer?
8. When is patch mode useful?
9. Why should you inspect a diff before discarding changes?
10. Are discarded uncommitted edits guaranteed to be recoverable?

### Expected answers

1. Working tree, staging area/index and committed repository history.
2. It restores the index copy from `HEAD`, so the file is unstaged while its working-tree edits remain.
3. No. It normally becomes untracked and remains in the project folder.
4. The first shows unstaged differences between working tree and index; the second shows staged differences between index and `HEAD`.
5. From the index, replacing the working-tree copy.
6. It restores both the index and working-tree versions of that path from the current commit.
7. No. It restores a path's content but does not move the current branch pointer.
8. When you want to choose individual hunks rather than discard or unstage a whole file.
9. To identify valuable work and the precise changes that will be affected.
10. No. Once discarded, uncommitted edits may not be recoverable.

## Further reading

- [Git documentation — git restore](https://git-scm.com/docs/git-restore)
- [Git documentation — git reset](https://git-scm.com/docs/git-reset)
- [Git documentation — git diff](https://git-scm.com/docs/git-diff)
- [GitHub Docs — About Git](https://docs.github.com/en/get-started/using-git/about-git)
