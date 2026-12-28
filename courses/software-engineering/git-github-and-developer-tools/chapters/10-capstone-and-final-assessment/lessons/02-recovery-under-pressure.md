---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10-L02
title: "Recovery Under Pressure"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
order: 2
---

# Recovery Under Pressure

![A safe Git recovery ladder: stop, inspect, preserve, choose a recovery tool, verify and document.](./recovery-response-ladder.svg)

## Why This Matters

A mistake feels larger when you are in a hurry. You may stage the wrong file, overwrite a useful edit, commit to the wrong branch, lose sight of a commit after moving a branch pointer or discover that a faulty change has already reached a shared branch. Under pressure, the temptation is to run the first command someone suggests.

That is exactly when you should slow down.

Git has several recovery tools, but they solve different problems. The restore command changes files or the staging area. Reset moves the current branch reference and can change the index or working tree depending on its options. Revert adds a new commit that reverses an earlier commit. Reflog records recent movements of local references. Stash stores unfinished changes so you can return to them later. Using the wrong tool can make a recoverable situation harder to understand.

This lesson turns those tools into a calm response process. You will practise in a disposable repository, record what happened, select the smallest safe action and verify the result. The objective is not to memorise a magic command. It is to know what state you are in before you change it.

## Learning Objectives

By the end of this lesson, you should be able to:

- Apply a consistent stop-inspect-preserve-recover-verify routine.
- Distinguish a working-tree problem from an index or commit-history problem.
- Unstage selected files without discarding their edits.
- Restore an earlier file version only after checking what would be lost.
- Choose between reset and revert based on whether a commit has been shared.
- Use a rescue branch and reflog to recover a commit that is no longer visible on the current branch.
- Stash unfinished work safely and restore it without overwriting newer changes.
- Diagnose a merge conflict and continue or abort deliberately.
- Document the recovery and confirm the repository is in the intended state.

## Prerequisites and Safety

You should understand the daily Git workflow, the working tree and staging area, branches, commits, remotes and the recovery commands introduced in Chapter 7. Read the command examples before running them. Every destructive exercise in this lesson belongs in the disposable local repository created in Step 2. Do not use a real project containing work you need to keep.

## The First Rule: Stop Before You Type

When a problem appears, stop making additional changes. Do not close the terminal, delete the repository, run a clean-up script or paste a destructive command from a chat message. If you are unsure what happened, preserve the current state first.

Use this recovery ladder:

1. **Stop:** pause commands that could overwrite or discard work.
2. **Inspect:** read the current branch, status, recent history and diff.
3. **Preserve:** make a copy or rescue reference when useful.
4. **Choose:** select the tool that matches the specific problem.
5. **Verify:** inspect status, content and history after the action.
6. **Document:** record what happened and why the chosen recovery was appropriate.

A workshop analogy helps. If a shelf falls, you do not immediately throw every object away. You first stop people walking through the area, examine what fell, move fragile items to safety and then repair the shelf. Git recovery follows the same logic.

## Step 1 — Inspect the Repository

Begin with commands that observe the current state:

~~~bash
git status --short --branch
git branch --show-current
git log --oneline --decorate -8
git diff
git diff --staged
git reflog -8
~~~

Each command answers a different question:

- **git status** shows the branch and whether files are modified, staged, untracked or conflicted.
- **git branch --show-current** identifies the current branch.
- **git log** shows recent commits reachable from the current history.
- **git diff** shows unstaged changes.
- **git diff --staged** shows changes prepared for the next commit.
- **git reflog** shows recent local movements of branch and HEAD references.

These commands inspect state; they do not repair it. That is useful. Start with observation before mutation.

If the repository may contain important uncommitted work, make a separate filesystem copy before attempting recovery. On Windows, use File Explorer or a careful copy operation to copy the entire practice repository to a different folder. On macOS or Linux, a copy can be made with the file manager or a suitable copy command. Do not copy a repository into a subfolder inside itself. A separate copy is a practical safeguard, not a replacement for Git history or backups.

## Step 2 — Create a Safe Practice Repository

All exercises in this lesson should be performed in a disposable repository. The commands below create a small local sandbox. The repository does not need a GitHub remote.

~~~bash
mkdir git-recovery-lab
cd git-recovery-lab
git init
git config user.name "Practice Learner"
git config user.email "learner@example.invalid"
printf "Pantry stock\n" > README.md
git add README.md
git commit -m "docs: add initial pantry note"
~~~

On Windows PowerShell, create the first file with:

~~~powershell
New-Item -ItemType Directory -Path git-recovery-lab
Set-Location git-recovery-lab
git init
git config user.name "Practice Learner"
git config user.email "learner@example.invalid"
"Pantry stock" | Set-Content README.md
git add README.md
git commit -m "docs: add initial pantry note"
~~~

The example identity is local to this practice repository. It does not change your global Git identity. An address ending in .invalid is a reserved example domain, not an inbox.

Create a second file and commit it:

~~~bash
printf "Rice: 10\n" > stock.txt
git add stock.txt
git commit -m "data: record sample rice stock"
git status
git log --oneline
~~~

You now have a safe place to create mistakes deliberately. Never copy destructive drill commands into a valuable working repository without understanding their effect.

## Step 3 — Recover from an Incorrectly Staged File

Suppose you edit both the README and stock data, but only the README belongs in the next commit.

~~~bash
printf "Setup notes\n" >> README.md
printf "Rice: 12\n" > stock.txt
git add README.md stock.txt
git status --short
~~~

Both files are staged. You notice the mistake before committing. The correct action is to unstage the stock file while preserving its edit:

~~~bash
git restore --staged stock.txt
git status --short
git diff
git diff --staged
~~~

The stock file should now appear as modified but not staged. The README should remain staged. The important distinction is that the staged restore option changes the index; it does not discard the working-tree edit.

You can also unstage all staged changes with **git restore --staged .**, but doing that without checking the result may remove files that were intentionally staged. Prefer the exact path when you know which file was staged by mistake.

Commit the intended README change, then inspect the remaining stock edit:

~~~bash
git commit -m "docs: add setup notes"
git status --short
git diff
~~~

The stock change is still present. Decide whether it should become a later commit or be discarded. Do not mistake “unstaged” for “deleted.”

## Step 4 — Decide Whether a Working-Tree Edit Should Be Discarded

Now suppose that the sample stock edit was accidental and you have confirmed that you do not need it. First inspect the exact file:

~~~bash
git diff -- stock.txt
git status --short
~~~

If you are certain the edit should be removed, restore the tracked file from the current commit:

~~~bash
git restore --worktree -- stock.txt
git status --short
~~~

The working-tree version is now replaced with the committed version. This action discards the uncommitted edit to that tracked file. It is not a general “undo” button.

If both staged and unstaged changes should be removed, inspect both diffs, then use the appropriate restore operation for the exact path. Remember that restoring a file from the index and restoring a file from a commit are different operations. Do not use a broad path such as a single dot until you have checked every affected file and understand the result.

For an untracked file, Git has no previous committed version to restore. If the file may contain useful work, open it or copy it elsewhere before deleting it. A command that deletes untracked files is particularly risky because those files may be the only copy.

## Step 5 — Choose Between Reset and Revert

Suppose you make a commit that changes a message incorrectly. The first question is not “which command is faster?” It is “has this commit been shared?”

### A private commit that has not been shared

If the commit exists only on your local feature branch and the team allows rewriting that private history, reset may be appropriate. First create a rescue branch so the original commit remains easy to find:

~~~bash
git branch rescue/before-reset
git log --oneline -3
~~~

You can move the current branch back one commit while keeping the changes staged:

~~~bash
git reset --soft HEAD~1
git status
git diff --staged
~~~

The branch pointer moved to the parent commit, but the removed commit's changes are still staged. You can edit and recommit them. The rescue branch still points to the old commit.

A mixed reset is the default behavior:

~~~bash
git reset --mixed HEAD~1
~~~

It moves the branch pointer and resets the index, while leaving the file changes in the working tree. Use it only when that is the state you want.

A hard reset also changes the working tree:

~~~bash
git reset --hard HEAD~1
~~~

This command can discard staged and unstaged tracked-file changes. It is deliberately excluded from the normal drill. Only study it in a disposable repository after creating a recovery reference and understanding exactly which commit and files it will affect. Never run it as a guess, especially when uncommitted work matters.

### A commit that has already been shared

When a faulty commit is already on a shared branch, prefer a revert unless the maintainers explicitly direct another procedure. Revert records a new commit that applies the inverse change:

~~~bash
git log --oneline -5
git revert <commit-id>
git status
git log --oneline -3
~~~

Replace the commit identifier with the exact value after inspecting the history. Git may open an editor for the revert message. Resolve any conflict according to the team's instructions, then verify the new commit.

Reset and revert are not interchangeable. Reset moves a branch reference; revert adds a new commit. On a shared branch, rewriting history can make other people's local copies confusing or cause them to lose work. A new corrective commit gives the team a visible record of the repair.

## Step 6 — Recover a Commit with Reflog

Imagine that you accidentally move a local branch backwards. The commit seems to have disappeared from the normal log. It may still be available in the local reflog because reflog records recent reference movements.

In the practice repository, create a new commit:

~~~bash
printf "Beans: 4\n" >> stock.txt
git add stock.txt
git commit -m "data: add sample bean stock"
git log --oneline -3
~~~

Record the newest commit identifier. Create another rescue reference and move the practice branch back:

~~~bash
git branch rescue/before-rewind
git reset --hard HEAD~1
git log --oneline -3
git reflog -8
~~~

This destructive command is used here only in the isolated lab after a rescue branch was created. The reflog should show a recent reference movement and the prior commit. Your commit identifier and reflog text will differ.

Once you identify the correct entry, create a new branch pointing to it:

~~~bash
git branch rescue/recovered <commit-id>
git show --stat rescue/recovered
git log --oneline rescue/recovered -3
~~~

Do not assume the first reflog entry is the lost commit. Read the action, time and commit details. Use **git show** to confirm that the candidate contains the expected work. A rescue branch is safer than immediately moving the current branch again because it preserves the recovered commit under a readable name.

The reflog is local. It is not a remote backup and it is not a permanent archive. Entries can expire, and objects that are no longer reachable may eventually be removed by Git's maintenance. Use it promptly when recovery is needed. For important work, push a legitimate backup branch or maintain a separate backup process according to project policy.

## Step 7 — Put Unfinished Work Aside with Stash

You are editing one feature when an urgent issue arrives. You are not ready to commit, but you need to change branches. Stash can temporarily store modifications.

First inspect what will be stashed:

~~~bash
git status --short
git diff
git diff --staged
~~~

Store tracked working-tree and staged changes with a clear message:

~~~bash
git stash push -m "wip: pantry validation"
git stash list
git status
~~~

Stash does not automatically include every untracked or ignored file. When necessary, use the untracked option after inspecting what those files are:

~~~bash
git stash push -u -m "wip: include new test file"
~~~

The -u option includes untracked files. It does not include ignored files. Avoid stashing secrets or files that should never be in a Git-managed workflow.

Return to the task branch and inspect before restoring:

~~~bash
git switch feature/quantity-validation
git stash list
git stash show --stat stash@{0}
git stash apply stash@{0}
git status
~~~

The apply form keeps the stash entry, giving you a chance to verify the result. After confirming that the changes are restored and safe, you may remove the entry:

~~~bash
git stash drop stash@{0}
git stash list
~~~

The pop form applies and then removes a stash entry when successful. In a recovery drill, prefer apply first so the stored copy remains while you verify. A stash is a temporary shelf, not a long-term backup or a substitute for a well-formed commit.

## Step 8 — Handle a Merge Conflict Without Guessing

During a merge or rebase, Git may stop because it cannot combine overlapping changes automatically. Inspect the state:

~~~bash
git status
git diff
~~~

Open every conflicted file. Read the surrounding code, compare both contributions and use the task requirements to determine the correct result. Remove conflict markers from the final file, but do not simply accept one side because it is easier.

Run the relevant tests and inspect the diff:

~~~bash
git diff --check
git status
~~~

For a merge, stage the resolved files and complete the merge commit when Git asks for it:

~~~bash
git add <resolved-file>
git status
git commit
~~~

If you discover that you started the wrong operation or cannot safely resolve it, abort the in-progress merge or rebase using the matching abort command:

~~~bash
git merge --abort
~~~

For a rebase, the corresponding action is **git rebase --abort**. Do not run an abort command after the operation has already completed. Check status first. Aborting returns the repository to the state before the operation began; it does not mean the original feature work should be discarded.

## The Recovery Decision Table

| What happened? | First safe action | Typical tool | Main caution |
|---|---|---|---|
| Wrong file staged | Inspect staged diff | git restore --staged path | Keeps the edit in the working tree |
| Tracked edit should be discarded | Inspect file diff | git restore --worktree path | Discards uncommitted file content |
| Private local commit needs adjustment | Create rescue branch, inspect log | git reset with chosen mode | Moves branch history |
| Faulty shared commit | Inspect exact commit and branch | git revert id | Revert may itself conflict |
| Commit no longer visible after local rewind | Inspect reflog and candidate commit | git reflog, rescue branch | Reflog is local and temporary |
| Unfinished changes need a pause | Inspect status and stash list | git stash push / apply | Stash is not long-term backup |
| Merge cannot continue automatically | Read conflicts and status | resolve, or git merge --abort | Never choose a side blindly |

## Practical Disaster Drill

Use the disposable repository from Step 2. Complete the following incidents without looking at the answer guidance first.

**Incident A — Wrong staging**
- Modify two tracked files.
- Stage both.
- Discover that one file should not be included.
- Unstage only that file.
- Prove with git diff and git diff --staged that the intended file remains staged and the other edit is still present.

**Incident B — Accidental private commit**
- Create a commit with an incorrect message or small deliberate mistake.
- Create a rescue branch.
- Use a soft or mixed reset to return to the previous commit.
- Correct the change and create a replacement commit.
- Show that the rescue branch still points to the original commit.

**Incident C — Simulated lost commit**
- Create a new commit and record its identifier.
- Create a rescue branch.
- Move the lab branch backwards using the exact command shown in Step 6.
- Find the commit in reflog and create a recovery branch.
- Prove the recovered branch contains the expected file change.

**Incident D — Shared-history correction**
- In a second disposable clone or a simulated branch, create a commit representing a faulty shared change.
- Use git revert to create a visible correction.
- Explain why a reset would be inappropriate for a shared branch.

**Incident E — Interrupted task**
- Make a tracked change and create a new untracked test file.
- Stash the work with the untracked option.
- Switch branches, return and apply the stash.
- Verify both files before dropping the stash entry.

**Incident F — Conflict**
- Create two branches that edit the same paragraph differently.
- Merge one into the other to cause a conflict.
- Resolve the file by preserving both required pieces of information.
- Run a check, complete the merge and explain the final result.

Record a short transcript or screenshots of the status, diff, reflog and final histories. Do not include credentials, private file contents or personal account information.

## Worked Recovery Example

Imagine a real team member tells you: “I committed a change to the shared integration branch, but it introduced a bug. I want the branch to look as though the commit never happened.”

Do not immediately run reset. First inspect the repository and confirm that the commit is present on the shared branch. Ask whether other developers may already have pulled it. If it is shared, use revert under the team's process. The branch history will show both the original commit and the corrective commit. The bug is reversed without silently changing the history other contributors may already have.

Now change the scenario: the commit is only on your private feature branch and no one else has based work on it. After inspecting status and making a rescue branch, reset may be acceptable if the project permits rewriting private branch history. These two scenarios look similar, but the collaboration risk is different. That is why the question “has this been shared?” matters.

## Answer Guidance and Evidence

You have passed the drill when you can explain each incident in a sentence before running a command, select the correct recovery operation, preserve the work that should remain and show evidence that the final state is correct.

For Incident A, the expected result is one staged path and one modified-but-unstaged path. For Incident B, the rescue branch should still reference the original commit while the working branch contains the corrected replacement. For Incident C, the recovered branch should point to the expected commit and show the lost file change. For Incident D, the shared branch should gain a new revert commit rather than have its old history silently rewritten. For Incident E, both tracked and untracked changes should return after stash apply. For Incident F, the final file should contain the agreed combination and the merge should be complete.

Useful verification evidence includes:

~~~bash
git status --short --branch
git diff
git diff --staged
git log --oneline --graph --decorate --all
git show --stat <commit-id>
git reflog -8
git stash list
~~~

A clean working tree is not proof that the correct recovery occurred. The relevant content and history must also be correct. Conversely, a modified working tree is not automatically a failure if the task deliberately leaves a change uncommitted. Explain the expected state for each exercise.

## Common Mistakes

- **Typing a recovery command before checking status:** inspect the branch, index and working tree first.
- **Using reset on a shared branch:** prefer revert unless the maintainers coordinate a history rewrite.
- **Assuming restore always preserves work:** the staged option unstages; worktree restore discards the tracked edit it replaces.
- **Treating reflog as an online backup:** reflog is local and entries are not permanent.
- **Running hard reset in a valuable repository:** keep it inside the disposable lab unless the exact loss is understood and protected by a verified backup.
- **Using stash without a message:** named entries are easier to identify when several are present.
- **Assuming stash includes ignored or untracked files:** know which options include which files and inspect the result.
- **Dropping a stash before checking the restored files:** apply first, verify and then drop.
- **Accepting one side of a conflict without reading it:** inspect both contributions and the task requirements.
- **Confusing a successful command with a successful recovery:** verify file contents, commit history and repository state.

## Summary

A calm recovery begins with observation. Stop, inspect, preserve, choose the smallest suitable tool, verify and document. Restore is useful for file and staging-area changes. Reset moves a branch reference and can change the index or working tree. Revert adds a corrective commit and is usually the safer choice for shared history. Reflog helps find recent local reference movements. Stash temporarily shelves work. Merge and rebase conflicts require a deliberate decision or a deliberate abort.

The most important skill is not memorising every option. It is understanding what would be changed or lost before running the command.

## Key Terminology

- **Working tree:** the checked-out files you can edit.
- **Index:** the staging area that records what will go into the next commit.
- **Reset:** an operation that moves the current branch reference and, depending on mode, changes the index or working tree.
- **Revert:** a new commit that reverses the changes introduced by an earlier commit.
- **Reflog:** a local record of recent movements of references such as HEAD and branch tips.
- **Rescue branch:** a named branch created to keep an important commit easy to find.
- **Stash:** a temporary storage area for unfinished working changes.
- **Untracked file:** a file not currently tracked by Git.
- **Conflict:** a situation in which Git cannot automatically combine changes.
- **Abort:** stop an in-progress merge or rebase and return to the pre-operation state.

## Knowledge Check

1. What should you inspect before running a command intended to undo work?
2. How can you unstage a file without discarding its edit?
3. What is the practical difference between soft, mixed and hard reset?
4. Why is revert usually preferable for a faulty commit on a shared branch?
5. What is a rescue branch, and when might you create one?
6. What does reflog record, and what limitation should you remember?
7. Why is stash apply useful during a cautious recovery?
8. What should you do if you cannot safely resolve a merge conflict?

### Suggested Answers

1. Check status, current branch, unstaged diff, staged diff and recent history; preserve important work before making changes.
2. Use git restore --staged with the affected path and verify that the edit remains in the working tree.
3. Soft reset moves the branch pointer and keeps changes staged; mixed reset moves the pointer and resets the index while keeping working-tree edits; hard reset also replaces tracked working-tree content and can discard work.
4. Revert adds a corrective commit without rewriting history that teammates may already have.
5. A rescue branch is a named reference to a commit; create one before a risky local history operation or when recovering a hard-to-find commit.
6. It records recent local reference movements. It is local and temporary, not a permanent remote backup.
7. It restores changes while leaving the stash entry available until the result has been checked.
8. Inspect status and use the matching abort operation if the work should be cancelled; otherwise ask for help and resolve based on the actual requirements.

## Further Reading

- [Pro Git — Undoing Things](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things)
- [Git documentation — git restore](https://git-scm.com/docs/git-restore)
- [Git documentation — git reset](https://git-scm.com/docs/git-reset)
- [Git documentation — git revert](https://git-scm.com/docs/git-revert)
- [Git documentation — git reflog](https://git-scm.com/docs/git-reflog)
- [Git documentation — git stash](https://git-scm.com/docs/git-stash)
- [GitHub Docs — Resolving a merge conflict](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts)
