---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07-L04
title: "Shelving Work: stash"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 4
tags: "git-stash,unfinished-work,stash-apply,stash-pop,untracked-files"
---

# Shelving Work: stash

## Why this matters

You are halfway through a change when a teammate asks you to inspect an urgent bug on another branch. Your current work is not ready to commit, but you need to switch tasks without mixing the two changes.

Imagine putting the papers from your current task into a labelled folder, clearing your desk, and taking the folder out again when you return. Git's **stash** does something similar: it saves selected local changes temporarily so that you can return to a clean working tree and restore the changes later.

A stash is useful for short interruptions. It is not a replacement for a commit, a backup or a shared branch. Stashed work is local to your repository and should be restored and verified rather than treated as permanent storage.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what Git stash saves and why it is useful.
- Save tracked working-tree and staged changes with a descriptive message.
- List and inspect saved stashes.
- Apply a stash while keeping it in the stash list.
- Pop a stash and understand when Git removes it.
- Include untracked files when needed and recognise the risks of including ignored files.
- Restore the staged state when applying a stash.
- Handle stash conflicts and clean up only after verifying the restored work.
- Choose between a stash and a temporary commit.

## Prerequisites

You should understand the working tree, staging area, branches and commits. The previous lessons explained restore, reset, revert and reflog. Stash adds a way to pause work that has not yet been committed.

## What does stash do?

A **stash** is a saved snapshot of local changes that you can reapply later. The basic command is:

~~~bash
git stash push
~~~

It records relevant tracked changes in the working tree and index, then restores the working tree to match the current commit. The resulting worktree is generally clean, so you can switch branches or perform another task.

You can provide a description:

~~~bash
git stash push -m "WIP: update report filter"
~~~

The message helps you recognise why the stash exists. It is much more useful than a list of entries all labelled "WIP".

By default, untracked files are not included. If you created a new file and want it stashed too, use the include-untracked option described below.

![The stash workflow saves local changes, lets the developer switch tasks, and later reapplies the saved work for verification.](./stash-pause-resume-work.svg)

## Save your current work

Start by inspecting the current state:

~~~bash
git status
git diff
git diff --staged
~~~

These checks help you understand what is about to be saved. Then create a stash with a message:

~~~bash
git stash push -m "WIP: finish attendance filter"
~~~

Check the result:

~~~bash
git status
git stash list
~~~

The working tree should now be clean for the tracked changes that were stashed. Your stash list should include a new entry with the message you used.

A stash is not a commit on your current branch in the ordinary history. It is stored in Git's stash references and can be selected by its list entry.

## List and inspect stashes

Show the available stash entries:

~~~bash
git stash list
~~~

You may see something like:

~~~text
stash@{0}: On feature/attendance: WIP: finish attendance filter
stash@{1}: On main: WIP: update README
~~~

The newest entry is normally `stash@{0}`. Older entries have larger numbers. The list is illustrative; your entries and messages will differ.

Inspect the most recent stash summary:

~~~bash
git stash show stash@{0}
~~~

For a full patch:

~~~bash
git stash show --patch stash@{0}
~~~

In PowerShell, quote the stash selector so the shell passes it to Git as one argument:

~~~powershell
git stash show --patch "stash@{0}"
~~~

The patch helps you identify which files and changes were saved before restoring them.

## Apply or pop: two different choices

Git offers two common ways to restore a stash.

### Apply: restore it and keep the stash entry

~~~bash
git stash apply "stash@{0}"
~~~

This reapplies the selected changes to your current working tree but leaves the stash entry in the list. Use apply when you want to inspect the result first, when you may need to try the same stash again, or when you are being cautious.

After applying, inspect:

~~~bash
git status
git diff
git diff --staged
~~~

The changes may appear as unstaged after an ordinary apply. If preserving the previous staged state is important, read the `--index` option below.

### Pop: restore it and remove the entry after success

~~~bash
git stash pop "stash@{0}"
~~~

Pop applies the stash and removes that entry from the stash list when the application succeeds. If applying causes conflicts, Git does not drop the stash automatically. The entry remains so you can finish resolving the conflict and decide what to do next.

For a cautious workflow, start with `apply), verify the result and then drop the entry yourself. Use `pop) when you are confident that the stash is no longer needed after it is successfully restored.

## Preserve the staged state with --index

A stash can contain both staged and unstaged changes. By default, applying a stash does not always restore the original staging arrangement. If you want Git to try to reinstate that staged state, use:

~~~bash
git stash apply --index "stash@{0}"
~~~

Or:

~~~bash
git stash pop --index "stash@{0}"
~~~

The application can fail if the current working tree or index no longer allows the saved state to be applied cleanly. Do not assume the index will always be restored exactly; inspect `git status` and the diff afterwards.

## Include untracked files

A new file is untracked until you add it to the staging area. The default stash does not include untracked files.

To include untracked files:

~~~bash
git stash push --include-untracked -m "WIP: add export draft"
~~~

The short option is:

~~~bash
git stash push -u -m "WIP: add export draft"
~~~

This is useful when your unfinished work includes newly created source files or tests.

Ignored files are different. Git ignores files according to rules such as `.gitignore). To include ignored files as well, the `--all) option exists:

~~~bash
git stash push --all -m "WIP: include ignored build output"
~~~

Use `--all` with caution. It can include large build folders, caches, local configuration or files that should never be copied into a stash. Never use it as a casual way to collect everything, and do not intentionally stash private secrets into a repository object store.

## Work through a complete example

Use a disposable practice repository:

~~~bash
git init stash-practice
cd stash-practice

echo "Attendance report" > report.txt
git add report.txt
git commit -m "Add attendance report"
~~~

Start an unfinished change:

~~~bash
echo "Filter: all classes" >> report.txt
git add report.txt
echo "Temporary note for the filter" > filter-notes.txt
git status
~~~

The report has a staged change and the new note file is untracked. To save both, use:

~~~bash
git stash push --include-untracked -m "WIP: attendance filter"
~~~

Check that the worktree is clean and that the stash exists:

~~~bash
git status
git stash list
git stash show --patch "stash@{0}"
~~~

Now simulate an interruption by creating and switching to another branch:

~~~bash
git switch -c urgent/report-label
~~~

Make a small separate change and commit it:

~~~bash
echo "Urgent label checked" > urgent.txt
git add urgent.txt
git commit -m "Add urgent report label"
~~~

Return to the branch where you started the unfinished work:

~~~bash
git switch -
~~~

Reapply the stash without deleting it:

~~~bash
git stash apply "stash@{0}"
git status
git diff
~~~

Check that the report change and untracked notes file have returned. After verifying the content and deciding it is safe, you may remove the entry:

~~~bash
git stash drop "stash@{0}"
git stash list
~~~

Do not run `drop` before confirming that the work you need has been restored and saved. In a real project, you may choose to commit the resumed work instead of dropping the stash immediately.

## Apply a stash to a different branch

A stash can be applied on a branch other than the branch where it was created, but the result may conflict with changes made since the stash's starting point.

If the stash should be restored on a new branch based on the commit where the stash was originally created, Git offers:

~~~bash
git stash branch recover/attendance-filter "stash@{0}"
~~~

This creates and switches to the new branch, then applies the stash. It can be useful when you forgot which branch contained the unfinished work or the original branch has moved.

The command may remove the stash after a successful application. Confirm the result with `git status`, inspect the files and check the stash list. Use a clear branch name and do not assume this operation will be conflict-free.

## Handle stash conflicts

A stash may not apply cleanly when the current files have changed in ways that overlap the saved work. Git can report conflicts, just as it does during a merge.

When this happens:

1. Stop and read `git status`.
2. Inspect each conflicted file.
3. Compare the current branch's version with the saved changes.
4. Edit the file to produce the correct combined result.
5. Remove conflict markers and run relevant tests.
6. Stage the resolved files if appropriate.
7. Confirm the stash entry still exists before deciding whether to drop it.

When applying a stash with `git stash apply), the stash is retained even if conflicts occur. With `pop), Git also retains the stash when the application does not complete successfully. This gives you a chance to resolve the work without losing the saved entry.

Do not blindly choose "ours" or "theirs". A stash application is a three-way operation, and the correct result depends on the changes you want to keep.

## Inspect, branch or clean up stashes

Use:

~~~bash
git stash list
git stash show --stat "stash@{0}"
git stash show --patch "stash@{0}"
~~~

To remove one stash after you have verified it is no longer needed:

~~~bash
git stash drop "stash@{0}"
~~~

To remove all stash entries, Git provides:

~~~bash
git stash clear
~~~

This is destructive. Do not use it as a routine cleanup command, and do not run it while you are still learning which entries contain useful work. Review the list and drop only entries that you understand.

## When a temporary commit is better

Stash is designed for temporary local parking. It is not ideal for work that must be shared, preserved for a long time or reviewed by another developer.

A temporary commit or a dedicated work branch may be better when:

- You need to move to another computer.
- A teammate must review or continue your work.
- The task will take several days.
- You need a durable checkpoint.
- You want the work to be visible in a remote backup.

A stash is not normally pushed with a branch and does not appear in ordinary shared project history. For important work, create a branch and commit a coherent checkpoint. You can amend or clean up your own unpublished commits later, following the team's history policy.

## Practical exercise: pause and resume a task

In a disposable repository:

1. Create a tracked file and make a commit.
2. Modify the tracked file without staging it.
3. Make another edit and stage it.
4. Create one new untracked file.
5. Use `git stash push -u -m "WIP: practice pause"`.
6. Verify the worktree is clean and inspect the stash patch.
7. Switch branches, make and commit a separate change.
8. Return to the original branch.
9. Use `git stash apply --index "stash@{0}"`.
10. Inspect staged, unstaged and untracked state.
11. Run a relevant test or inspect the saved content.
12. Drop the stash only after confirming that the restored work is safe.

### Answer guidance

The stash should contain the tracked edits and, because `-u) was used, the untracked file. The new branch should not receive those changes when you switch away after the stash. When you return and apply the stash with `--index), Git should attempt to restore the original staged arrangement as well as the working-tree content.

If the current branch has changed the same lines, a conflict may occur. Resolve it carefully, verify the work and confirm the stash remains in the list before removing it.

## Common mistakes

- **Assuming stash includes untracked files by default.** Use `-u) or `--include-untracked) when you need new files included.
- **Using `--all` without understanding ignored files.** It can include caches, build output and local configuration.
- **Choosing pop before inspecting.** Apply is safer when you want to retain the stash until verification.
- **Dropping a stash too early.** Confirm the restored work is present and saved first.
- **Applying to a different branch without checking context.** The saved changes may conflict with the new branch.
- **Assuming the staged state always returns.** Use `--index) when appropriate and verify with `git status).
- **Treating a stash as a long-term backup.** Use a branch and commit for important work that needs to be preserved or shared.
- **Forgetting that stash is local.** Another clone will not automatically receive your stash list.
- **Running `git stash clear` to remove one entry.** Drop the specific stash instead.

## Summary

Stash temporarily saves local tracked changes so you can return to a clean working tree and resume later. Give each stash a useful message, inspect the list and patch, and choose between apply and pop deliberately. Use `-u) to include untracked files; use `--all) only when you understand the ignored files that may be included.

Apply with `--index` when you want Git to try to restore the previous staging arrangement. Resolve conflicts carefully and remove a stash only after verifying that the work is safe. For long-term, shared or important work, create a branch and commit instead.

## Key terminology

| Term | Meaning |
|---|---|
| Stash | A temporary local save of selected working-tree and index changes. |
| `git stash push` | Save changes into a new stash entry and clean the working tree for the saved paths. |
| `git stash list` | Display saved stash entries. |
| `git stash show` | Inspect the summary or patch of a stash. |
| Apply | Reapply a stash while keeping its entry in the stash list. |
| Pop | Reapply a stash and remove its entry after successful application. |
| Untracked file | A new file that Git is not currently tracking. |
| Ignored file | A path excluded from normal tracking by ignore rules. |
| Stash conflict | A conflict that occurs when saved changes cannot be applied cleanly. |
| Drop | Remove one stash entry from the list. |
| Temporary commit | A normal Git commit used as a checkpoint for work that is not yet finished. |

## Knowledge check

1. What problem does `git stash push` solve?
2. Which changes does the default stash include?
3. How do you include untracked files?
4. What is the difference between apply and pop?
5. How can you inspect the patch stored in the newest stash?
6. What does the `--index` option attempt to restore?
7. Why should you be cautious with `--all`?
8. What happens when a stash application conflicts?
9. Why is a stash not a long-term backup?
10. When might a temporary commit or work branch be better?

### Expected answers

1. It temporarily saves local changes and returns the working tree to a clean state for the saved paths.
2. Tracked changes in the working tree and index; untracked files are not included by default.
3. Use `git stash push -u) or `--include-untracked).
4. Apply keeps the stash entry; pop removes it after successful application.
5. Use `git stash show --patch "stash@{0}"`.
6. It tries to restore the original staged arrangement as well as the saved work.
7. It can include ignored files such as caches and local configuration.
8. Git reports the conflicts, and the stash is retained so the user can resolve and verify the changes.
9. Stashes are local and temporary, and they are not normally shared by pushing a branch.
10. When work must be shared, preserved over time, reviewed or moved to another computer.

## Further reading

- [Git documentation — git stash](https://git-scm.com/docs/git-stash)
- [Pro Git — Stashing and Cleaning](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning)
- [Git documentation — git status](https://git-scm.com/docs/git-status)
- [Git documentation — git switch](https://git-scm.com/docs/git-switch)
