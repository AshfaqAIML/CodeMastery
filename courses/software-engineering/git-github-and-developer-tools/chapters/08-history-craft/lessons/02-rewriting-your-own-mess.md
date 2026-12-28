---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08-L02
title: "Rewriting Your Own Mess"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 45
order: 2
tags: "interactive-rebase,squash,fixup,reword,commit-history"
---

# Rewriting Your Own Mess

## Why this matters

You are preparing a feature branch for review. It has six commits: "start work", "fix typo", "try another way", "fix the test", "oops", and "finish". The work may be correct, but the commit sequence does not tell a useful story.

A reviewer may want to understand the reason for each meaningful step. A tidy history helps a future developer see which change introduced a behaviour, where a fix belongs and why a decision was made.

An **interactive rebase** lets you review a list of commits and choose what to do with each one. You can keep commits, change their messages, reorder them, combine them or remove them from the rewritten sequence. It is like editing the order and grouping of chapters in a draft before publishing it.

Use it mainly on your own unpublished work. Interactive rebase rewrites commits, so the resulting commit IDs normally change. Do not use it to rewrite shared history without explicit coordination.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what interactive rebase changes and why it rewrites commit identities.
- Create a safety reference before rewriting a private branch.
- Start an interactive rebase for a known range of commits.
- Use pick, reword, edit, squash, fixup and drop correctly.
- Reorder commits when their dependencies allow it.
- Combine fix-up commits with autosquash.
- Inspect the new history and run tests after rewriting.
- Recover from an unsuccessful rebase by aborting or using a saved reference.

## Prerequisites

You should understand commit ancestry and safe rebasing from Lesson 1. You should have a disposable repository for the practical examples and know how to inspect the history with `git log`).

## Before editing history: protect the work

First confirm the branch and working-tree state:

~~~bash
git status
git branch --show-current
git log --oneline --decorate -8
~~~

Do not start an interactive rebase with unrelated uncommitted edits. Commit or stash them first.

Create a backup branch at the current tip:

~~~bash
git branch backup/before-cleanup
~~~

This is a safety reference. It does not copy the files into a separate folder; it creates another branch name pointing to the same commit. If you later need the original sequence, you can still inspect it through that reference.

A backup branch is not a substitute for understanding the command. It simply makes it easier to compare the original and rewritten history during practice.

![An interactive rebase todo list uses instructions such as pick, reword, squash and fixup to control how commits are rewritten.](./interactive-rebase-todo.svg)

## Start an interactive rebase

Suppose you want to review the last four commits on your current feature branch. Run:

~~~bash
git rebase -i HEAD~4
~~~

Git opens a text editor showing a todo list. Each line normally begins with a command such as `pick`) followed by the commit identifier and message.

A simplified example:

~~~text
pick 31aa111 Add report data model
pick 52bb222 Add report export endpoint
pick 63cc333 Fix endpoint validation
pick 74dd444 Correct export test
~~~

The list is ordered from the oldest selected commit at the top to the newest at the bottom. The first commit shown is replayed first.

Do not delete the commit identifier or edit its hash. Change the action word or reorder complete lines according to the intended result. Save and close the editor to begin the operation.

The range matters. `HEAD~4`) means the parent of the oldest commit in the selected four-commit sequence. If you choose the wrong boundary, you may rewrite too much or too little. Inspect the history first and practise with a disposable branch.

## Understand the todo commands

Interactive rebase uses a small set of instructions.

| Instruction | Meaning |
|---|---|
| `pick`) | Keep the commit as a commit in the rewritten sequence. |
| `reword`) | Keep the change but edit its commit message. |
| `edit`) | Stop after applying the commit so you can amend it or change its contents. |
| `squash`) | Combine the commit with the previous picked commit and allow the combined message to be edited. |
| `fixup`) | Combine the commit with the previous commit and discard the fix-up commit's message. |
| `drop`) | Remove the commit's patch from the rewritten sequence. |

These instructions affect the commits selected for the rebase. They do not mean that Git has erased every copy of an old commit object immediately, but you should never rely on old objects as permanent storage.

## Reword a commit message

A commit message should explain the meaningful change. If a commit message is vague, use `reword`):

~~~text
pick 31aa111 Add report data model
reword 52bb222 updates
pick 63cc333 Fix endpoint validation
pick 74dd444 Correct export test
~~~

When the rebase reaches the reworded commit, the editor opens so you can enter a better message:

~~~text
Add CSV export endpoint for attendance reports
~~~

The code change is retained; only the message is changed. Since the commit metadata changes, the commit ID changes as well.

## Squash several commits into one

**Squashing** combines multiple commits into one. Suppose a feature branch has a meaningful implementation commit followed by a small correction:

~~~text
pick 31aa111 Add report export endpoint
squash 52bb222 Correct export response header
pick 63cc333 Add export endpoint tests
~~~

The squash instruction combines the second commit with the previous commit. Git opens a message editor so you can produce one useful message for the combined result.

A good combined message could be:

~~~text
Add attendance report export endpoint
~~~

Use squash when the commits belong to one coherent change and their separate history is not useful to keep. Do not squash unrelated changes simply to reduce the number of commits.

## Fixup: combine without keeping the second message

A **fixup commit** is a small correction that belongs inside an earlier commit. If you have a typo fix or a missing assertion for the same change, you may not need a second message in the final history.

For example:

~~~text
pick 31aa111 Add report export endpoint
fixup 52bb222 Fix response header typo
pick 63cc333 Add export endpoint tests
~~~

Fixup combines the correction with the preceding commit and uses the earlier commit's message. This keeps the final history concise.

You can create a fixup commit with:

~~~bash
git commit --fixup 31aa111
~~~

This creates a commit whose message is marked for the target commit. Later, use autosquash during interactive rebase:

~~~bash
git rebase -i --autosquash HEAD~4
~~~

Git moves recognised fixup commits next to their target and changes their todo instruction accordingly. Review the todo list before continuing; do not assume autosquash will make every decision correctly.

## Reorder commits carefully

You can move complete lines in the interactive todo list to change the order in which commits are replayed.

This can make a feature branch easier to follow, but only if the commits remain valid in the new order. For example, a test commit may depend on a function created by an earlier commit. Moving the test before the implementation may cause the intermediate history to fail or conflict.

Before reordering, ask:

- Does the later commit depend on a file or function introduced by the earlier one?
- Can each commit still be understood?
- Would a reviewer learn more from the new sequence?
- Do tests pass at the meaningful checkpoints?

Do not reorder commits simply because the messages look nicer alphabetically.

## Edit or split a commit

The `edit`) instruction tells Git to stop after replaying a commit. You can then change the files or the commit message and amend the commit.

A simple sequence is:

~~~bash
git rebase -i HEAD~3
# Change one todo instruction from pick to edit.
# Save and close the editor.
~~~

When Git stops, inspect the state:

~~~bash
git status
~~~

Make the intended file changes, stage them and amend:

~~~bash
git add path/to/file
git commit --amend
git rebase --continue
~~~

Splitting a commit requires more care. One common method is to stop at the commit, reset the index to the commit's parent while keeping the files in the working tree, then stage and commit the pieces separately. This is an advanced operation; practise it in a disposable repository and preserve the backup branch until the result has been verified.

Do not split a commit if the smaller pieces would leave the project in a misleading or broken state.

## Drop a commit

The `drop`) instruction removes a selected commit from the rewritten sequence. Use it only when you are certain that the change is not needed or has been superseded.

Dropping a commit can also remove changes that later commits depend on. Inspect the patch before choosing this action:

~~~bash
git show --stat 52bb222
git show 52bb222
~~~

If you are uncertain, keep the commit or create a safer follow-up change. A clean history is not worth silently losing required behaviour.

## Handle conflicts and stop safely

Interactive rebase replays changes and can conflict just like an ordinary rebase.

Inspect the conflict:

~~~bash
git status
~~~

Edit the affected files, remove conflict markers, stage the resolution and continue:

~~~bash
git add path/to/resolved-file
git rebase --continue
~~~

If you need to cancel the entire rebase:

~~~bash
git rebase --abort
~~~

The abort operation returns the branch and working tree to the state before the current rebase began. If the rebase has already finished, abort is no longer available as a way to undo it; use the backup branch or reflog to inspect the earlier history and recover deliberately.

## Verify the rewritten history

After the operation finishes:

~~~bash
git status
git log --oneline --decorate --graph -10
git diff backup/before-cleanup..HEAD
~~~

The last command compares the original backup tip with the rewritten branch tip. Since the history has been rewritten, this comparison may show differences in commit graph and file state. Review the resulting files and use the correct base comparison for the branch's purpose.

Run relevant tests and inspect the final commit messages. Confirm that:

- Every intended change is still present.
- No required commit was dropped.
- The order is understandable.
- Each commit message explains the change.
- The branch is based on the intended starting point.

Do not delete the backup reference until you have verified the result and no longer need it.

## Worked example: clean a messy private branch

Use a disposable repository:

~~~bash
git init history-cleanup
cd history-cleanup

echo "Report title" > report.txt
git add report.txt
git commit -m "Add report file"

echo "Summary section" >> report.txt
git add report.txt
git commit -m "WIP"

echo "Details section" >> report.txt
git add report.txt
git commit -m "Add report details"

echo "More detail" >> report.txt
git add report.txt
git commit -m "small fix"

git log --oneline
git branch backup/before-cleanup
~~~

Start an interactive rebase for the last three commits:

~~~bash
git rebase -i HEAD~3
~~~

A sensible todo might be:

~~~text
pick <hash-1> Add summary section
reword <hash-2> Add report details
fixup <hash-3> small fix
~~~

The actual hashes will differ. Edit the message when Git asks. The final history should have a clear commit for the summary and a combined details change with a meaningful message. Inspect the file to ensure both sections remain.

## Practical exercise: organise your own commit sequence

Create a disposable repository and make at least five commits:

- One commit with a clear message.
- One commit with a vague message.
- One small correction to an earlier change.
- One test commit.
- One commit that is independent of the others.

Then:

1. Create a backup branch.
2. Run `git log --oneline`) and identify the commit range.
3. Use interactive rebase to reword the vague message.
4. Squash one related correction.
5. Use fixup for a small follow-up correction.
6. Reorder the independent commit only if the sequence remains valid.
7. Inspect the todo list and complete the rebase.
8. Compare the new history with the backup branch.
9. Run the tests or verify the final files.
10. Explain why this operation should not be run on commits already shared with teammates.

### Answer guidance

The final history should contain fewer meaningless commits, clear messages and no lost feature behaviour. A fix-up change should be combined with the commit it corrects. The independent commit may be moved only if doing so does not break dependencies. The backup branch should still identify the original commit sequence for comparison.

A correct explanation notes that interactive rebase creates rewritten commits with new IDs. Teammates may have based work on the old IDs, so rewriting shared history requires coordination and should not be done casually.

## Common mistakes

- **Choosing the wrong range.** Inspect the commit graph before running interactive rebase.
- **Deleting or editing the commit hash in the todo file.** Change the action or line order, not the commit identifier.
- **Squashing unrelated work.** Combine commits only when they belong to one coherent change.
- **Using fixup when the second message contains important context.** Fixup discards that message.
- **Reordering dependent commits.** A reordered sequence may fail or become misleading.
- **Dropping a commit without inspecting its patch.** Later commits may depend on it.
- **Assuming abort can undo a completed rebase.** Keep a backup reference and use reflog when necessary.
- **Rewriting shared commits.** The resulting history may disrupt teammates.
- **Skipping tests after cleanup.** A cleaner-looking graph can still contain broken code.

## Summary

Interactive rebase lets you edit a private commit sequence before it is shared. You can keep commits, reword messages, edit content, squash related commits, fix up corrections, reorder independent work or drop changes that are no longer required.

Create a backup branch first, inspect the exact range, review the todo list and verify the rewritten branch with tests and diffs. Use these tools on your own unpublished work. Do not rewrite shared history just to make the commit list look tidy.

## Key terminology

| Term | Meaning |
|---|---|
| Interactive rebase | A rebase that lets the user edit the sequence and treatment of selected commits. |
| Todo list | The instruction list Git opens during interactive rebase. |
| Pick | Keep a commit in the rewritten sequence. |
| Reword | Keep a commit's change but edit its message. |
| Edit | Stop at a commit to amend its content or message. |
| Squash | Combine a commit with the previous commit and edit the combined message. |
| Fixup | Combine a commit with the previous one while discarding the fix-up message. |
| Drop | Remove a commit's patch from the rewritten sequence. |
| Autosquash | Arrange recognised fixup and squash commits next to their target during interactive rebase. |
| Backup branch | An additional branch reference kept so the original commit sequence remains easy to inspect. |

## Knowledge check

1. What does interactive rebase allow you to change?
2. Why should you create a backup branch before a complex rewrite?
3. What does `pick`) mean in the todo list?
4. What is the difference between squash and fixup?
5. When should you use reword?
6. Why can reordering commits cause problems?
7. What does the edit instruction do?
8. What does drop do, and why should you inspect the commit first?
9. What is autosquash used for?
10. Why should you avoid rewriting commits already shared with teammates?

### Expected answers

1. It lets you reorder, combine, reword, edit or remove selected commits.
2. It preserves a reference to the original sequence so you can compare or recover it.
3. Keep and replay the commit in the new sequence.
4. Squash combines commits and lets you edit their combined message; fixup combines them and discards the fix-up message.
5. When the change is correct but its commit message is vague or inaccurate.
6. A later commit may depend on code introduced by an earlier one.
7. It stops after applying that commit so you can amend content or message.
8. It removes that commit's patch from the rewritten sequence; the patch may contain required work.
9. It automatically places recognised fixup or squash commits next to their target in the todo list.
10. Others may depend on the old commit IDs, so rewriting can disrupt their branches and pushes.

## Further reading

- [Git documentation — git rebase](https://git-scm.com/docs/git-rebase)
- [Pro Git — Rewriting History](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History)
- [Git documentation — git commit](https://git-scm.com/docs/git-commit)
