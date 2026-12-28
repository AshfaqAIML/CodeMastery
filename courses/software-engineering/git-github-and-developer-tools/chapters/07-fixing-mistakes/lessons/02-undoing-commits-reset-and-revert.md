---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07-L02
title: "Undoing Commits: reset and revert"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH07
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 45
order: 2
tags: "git-reset,git-revert,undo-commit,shared-history,history-safety"
---

# Undoing Commits: reset and revert

## Why this matters

You make a commit and then notice that it contains the wrong files. Or a commit has already been pushed to GitHub and your teammate has started working from it. Both situations involve an unwanted commit, but the safest response is different.

Think of a shared notebook. If you have written the last page but have not handed the notebook to anyone, you can remove that page and rewrite it. If several people have already copied the page, secretly removing it from the original notebook creates confusion. A better approach is to add a new page that clearly corrects the earlier one.

Git offers two important ways to undo commits:

- **Reset** moves the current branch to an earlier commit. Depending on the mode, it also changes the staging area and working tree.
- **Revert** creates a new commit that reverses the changes introduced by an earlier commit.

The main decision is whether you are changing private, unpublished history or correcting history that other people may already have.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain how `git reset` changes the branch pointer, index and working tree.
- Distinguish `--soft`, `--mixed` and `--hard` reset modes.
- Undo a recent local commit while preserving its content.
- Use `git revert` to reverse a commit without removing it from history.
- Choose a safer operation for a commit that has already been shared.
- Resolve or abort a revert conflict.
- Inspect commits and protect uncommitted work before recovery.
- Avoid using force-push as a routine undo operation.

## Prerequisites

You should understand commits and the relationship between `HEAD`, the staging area and the working tree. Lesson 1 explained how to recover uncommitted file changes. This lesson moves from file state to commit history.

## Understand what is being changed

A **commit** is a saved snapshot with an identifier and a place in the history graph. A branch is a movable name pointing to a commit. `HEAD` identifies the commit or branch currently checked out.

When you undo a commit, ask which of these you need to change:

- The branch pointer: which commit the current branch considers its tip.
- The index: what is selected for the next commit.
- The working tree: the files you see and edit.

![Reset moves a branch pointer and can change the index and working tree, while revert adds a new commit that reverses an earlier change.](./reset-vs-revert-history.svg)

A reset changes where the current branch points. A revert does not erase or move the old commit; it adds another commit whose patch reverses the selected earlier patch. That difference matters when a commit is already visible to collaborators.

## Inspect before undoing

First, check what branch you are on and whether the working tree is clean:

~~~bash
git status
git branch --show-current
git log --oneline --decorate -5
~~~

If the working tree contains valuable uncommitted changes, protect them before starting a commit-recovery operation. You can make a separate commit, create a backup branch or use the stash workflow from Lesson 4. Do not combine a history undo with unrelated uncommitted work unless you understand exactly how the command will affect it.

Use the actual commit identifier shown by your history. In examples, `HEAD~1` means the first parent of the current commit, usually the commit immediately before it on a normal linear branch.

## The three reset modes

The command shape is:

~~~bash
git reset [--soft | --mixed | --hard] <commit>
~~~

If you omit the mode, Git uses `--mixed`.

### Soft reset: move the branch, keep everything staged

~~~bash
git reset --soft HEAD~1
~~~

This moves the current branch pointer back one commit. The index and working tree are left unchanged.

Use this when you want to undo a local commit but keep all of its changes staged so you can adjust the message or create a different commit.

For example, you accidentally committed two related files together but now want to create two separate commits. A soft reset moves the branch back while keeping the selected snapshot ready to recommit.

### Mixed reset: move the branch and unstage the changes

~~~bash
git reset --mixed HEAD~1
~~~

This moves the branch pointer and updates the index to match the target commit. The working tree is left unchanged.

The former commit's changes therefore appear as unstaged working-tree edits. You can review them, edit individual files and stage only what belongs in the replacement commit.

Because mixed is the default, the shorter command does the same thing:

~~~bash
git reset HEAD~1
~~~

### Hard reset: move the branch and replace tracked files

~~~bash
git reset --hard HEAD~1
~~~

This moves the branch pointer, resets the index and replaces tracked working-tree files to match the target commit. Changes made after that target can be discarded. It can also overwrite untracked files or directories that obstruct tracked paths.

This is a destructive command. Do not use it casually, and do not run it simply because a tutorial says it is the next step. Before using it, confirm the target commit, inspect the worktree and make a backup of anything valuable. If you are not completely certain, choose a non-destructive option.

A useful comparison:

| Mode | Branch pointer | Index | Working tree |
|---|---|---|---|
| `--soft` | Moves to target | Kept as-is | Kept as-is |
| `--mixed` | Moves to target | Matches target | Kept as-is |
| `--hard` | Moves to target | Matches target | Tracked files match target; local work may be lost |

## Undo an unpublished local commit

Suppose you made a commit on a personal feature branch. You have not pushed it and nobody else is using it. You want to edit the commit's contents and message.

Inspect the history:

~~~bash
git log --oneline -3
git status
~~~

If the worktree is clean and the last commit is the one you want to undo, you can use:

~~~bash
git reset --soft HEAD~1
~~~

The commit is no longer the branch tip, but its changes remain staged. You can now adjust the files:

~~~bash
git diff --staged
git restore --staged README.md
~~~

After making your changes, stage the intended content and create a new commit:

~~~bash
git add src
git diff --staged
git commit -m "Fix search result ordering"
~~~

If you want the changes unstaged instead, use `git reset --mixed HEAD~1) or `git reset HEAD~1). Choose the mode based on where you want the changes to remain.

This is appropriate for private local history. It is not the default recommendation for a commit already pushed to a shared branch.

## Use revert for a commit that has been shared

A commit that has been pushed to a team branch may already be in someone else's local history. Removing it by resetting and force-pushing rewrites the shared branch. Teammates may have to repair their local history and can accidentally reintroduce changes.

For a shared commit, the safer usual choice is to create a new commit that reverses its change:

~~~bash
git revert <commit-id>
~~~

Replace `<commit-id>` with the real commit hash. Git prepares an inverse change and records it as a new commit. The original commit remains visible in history.

Inspect the result:

~~~bash
git log --oneline -5
git show --stat HEAD
git status
~~~

For example, if commit `a1b2c3d) introduced a faulty text change, `git revert a1b2c3d) creates a new commit that removes that change. The history tells the story: first the original commit, then the correction.

Revert normally requires a clean working tree so that it can apply the inverse patch safely. Commit or protect unrelated work before starting.

## Revert can have conflicts

Sometimes later commits have changed the same lines as the commit you want to reverse. Git may not be able to apply the inverse change automatically.

When a revert stops with conflicts:

1. Run `git status` to see the files needing attention.
2. Open each conflicted file and inspect the conflict markers.
3. Decide what the correct final content should be. Do not automatically delete one side.
4. Edit the files to remove conflict markers and create the intended result.
5. Stage the resolved files.
6. Continue the revert.

Commands:

~~~bash
git status
# Edit and resolve the conflicted files.
git add path/to/resolved-file
git revert --continue
~~~

If you decide the revert was the wrong action and want to stop the operation:

~~~bash
git revert --abort
~~~

The abort command returns the repository to the state before the revert operation began. Always read the status output so you know whether a revert is currently in progress.

## A decision guide

Use this practical guide:

| Situation | Safer starting point |
|---|---|
| A file is staged by mistake | `git restore --staged FILE` |
| Unstaged edits to a tracked file should be discarded | `git restore FILE`, after inspecting and backing up if needed |
| A local, unpublished commit should be adjusted | `git reset --soft` or `--mixed`, depending on where changes should remain |
| A published or shared commit should be reversed | `git revert COMMIT` |
| You are unsure what happened to a branch or commit | Inspect `git reflog` before moving references again |
| You need to pause unfinished work | Consider `git stash` or a temporary commit |

This table is a starting point, not a substitute for checking the repository state. A branch's publication status and team workflow can change the safest decision.

## A safe worked example

Create a disposable repository:

~~~bash
git init undo-practice
cd undo-practice
echo "Version one" > notes.txt
git add notes.txt
git commit -m "Add notes"
~~~

Make a second commit:

~~~bash
echo "Temporary wording" >> notes.txt
git add notes.txt
git commit -m "Add temporary wording"
git log --oneline -3
~~~

The latest commit is a local experiment. Undo it while keeping the work staged:

~~~bash
git reset --soft HEAD~1
git status
git diff --staged
~~~

The line "Temporary wording" should still be staged. Remove it from the file, then create a replacement commit:

~~~bash
# Edit notes.txt and remove the temporary line.
git add notes.txt
git commit -m "Clarify notes wording"
~~~

Now make a third commit that you will reverse:

~~~bash
echo "Published example" >> notes.txt
git add notes.txt
git commit -m "Add published example"
git log --oneline -3
~~~

Copy the hash of the latest commit and revert it:

~~~bash
git revert <commit-id>
git log --oneline -4
~~~

You should see the original commit and a new revert commit. The file no longer contains the line introduced by the reverted commit, but the history still records both operations.

This is a practice repository. Do not run destructive resets against a real shared branch just to reproduce the example.

## A second example: a faulty commit already on GitHub

Imagine a team member pushed a commit that changes the wrong default setting. Other developers may have fetched or based work on it.

The responsible sequence is:

1. Identify the exact commit and affected branch.
2. Check the current state and discuss the impact with the team.
3. Make sure your working tree is clean.
4. Run `git revert COMMIT-ID`.
5. Inspect the new commit and run relevant tests.
6. Push the new revert commit through the normal review workflow.
7. Explain in the PR why the earlier change is being reversed.

Do not reset the shared branch and force-push as the routine fix. If a team deliberately chooses to rewrite history, that should be a coordinated, exceptional operation with explicit permission and a recovery plan.

## Practical exercise: reset or revert?

Use a disposable repository.

1. Create three commits on a local branch and inspect the history.
2. Undo the most recent unpublished commit with `git reset --soft HEAD~1`.
3. Confirm that the change remains staged.
4. Recommit it with a more accurate message.
5. Create another commit and copy its hash.
6. Use `git revert HASH` to reverse it.
7. Inspect the history to identify the original and revert commits.
8. Start a revert that creates a conflict in a deliberately designed practice example, resolve it with `git add) and `git revert --continue).
9. In a separate run, use `git revert --abort` to practise stopping safely.
10. Write one sentence explaining why you would not normally reset a shared branch.

### Answer guidance

The soft reset should move the branch back while leaving the former commit's content staged. The replacement commit should record the intended message or adjusted content. Revert should add a new commit whose effect cancels the selected earlier change. The original commit remains visible in history.

A shared branch should normally be corrected with a new revert commit because that does not remove commits other people may already have. If a revert conflict occurs, resolve the file to the desired final state, stage it and continue. Abort only when you want to cancel the revert operation entirely.

## Common mistakes

- **Thinking reset and revert are synonyms.** Reset moves the branch pointer; revert adds a new commit that reverses an earlier change.
- **Using hard reset as the first option.** It can discard tracked work and overwrite untracked paths. Inspect and back up first.
- **Resetting a commit already shared with teammates.** This rewrites history and can disrupt other clones. Prefer revert.
- **Assuming soft reset deletes the content.** It leaves the index and working tree as they were.
- **Assuming mixed reset changes the files.** It moves the branch and updates the index but leaves the working tree content.
- **Forgetting that mixed is the default.** `git reset COMMIT` is not the same as a hard reset.
- **Running revert with unrelated uncommitted edits.** Protect or commit them first.
- **Resolving a revert conflict by blindly choosing one side.** Inspect the intended final behaviour.
- **Force-pushing to hide an unwanted commit.** This is not a normal correction workflow for shared history.

## Summary

Reset and revert solve different problems. Reset moves the current branch to another commit; its mode determines whether the index and working tree are preserved or replaced. Soft preserves both, mixed resets the index but preserves the working tree, and hard resets the index and tracked files as well.

Use reset mainly for private, unpublished history that you intend to adjust. Use revert for a commit that has been shared: it creates a new commit that reverses the earlier change while keeping the shared history intact. Inspect your state, protect uncommitted work and verify the final history after either operation.

## Key terminology

| Term | Meaning |
|---|---|
| Reset | Move the current branch pointer to a selected commit, with effects determined by the mode. |
| Revert | Create a new commit that reverses the changes made by an earlier commit. |
| Soft reset | Move the branch pointer but leave the index and working tree unchanged. |
| Mixed reset | Move the branch pointer and update the index while leaving the working tree unchanged. |
| Hard reset | Move the branch pointer, index and tracked working tree to the target commit. |
| Shared history | Commits that may already be present in another developer's repository. |
| Force-push | A push that updates a remote reference in a way a normal fast-forward push would reject. |
| Revert conflict | A conflict that occurs when Git cannot automatically apply the inverse of a commit. |
| Target commit | The commit to which a reset moves the branch or whose changes are being reverted. |

## Knowledge check

1. What does `git reset` change?
2. What does a soft reset preserve?
3. What happens to the index after a mixed reset?
4. Why is `git reset --hard` dangerous?
5. What does `git revert` create?
6. Why is revert usually safer for a commit already pushed to a shared branch?
7. Which reset mode is used when no mode is specified?
8. What should you do with valuable uncommitted work before a reset or revert?
9. How do you continue a revert after resolving conflicts?
10. Why should force-push not be the routine way to undo a shared commit?

### Expected answers

1. It moves the current branch pointer, and depending on the mode updates the index and working tree.
2. The index and working tree remain unchanged while the branch pointer moves.
3. It is updated to match the target commit; the working tree stays as it was.
4. It replaces tracked working-tree files and can discard work or overwrite untracked paths.
5. A new commit that reverses the selected earlier commit's changes.
6. The old commit remains in history and collaborators do not need to repair a rewritten shared branch.
7. Mixed.
8. Inspect, protect, commit separately, back up or stash the changes first.
9. Stage the resolved files and run `git revert --continue`.
10. It rewrites shared history and may disrupt other developers' local branches.

## Further reading

- [Git documentation — git reset](https://git-scm.com/docs/git-reset)
- [Git documentation — git revert](https://git-scm.com/docs/git-revert)
- [Git documentation — Reset, restore and revert](https://git-scm.com/docs/git)
- [Pro Git — Undoing Things](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things)
