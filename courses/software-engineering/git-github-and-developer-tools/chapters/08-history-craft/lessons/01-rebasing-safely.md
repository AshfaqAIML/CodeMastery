---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08-L01
title: "Rebasing, Safely"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 1
tags: "git-rebase,rebase-safety,branch-history,conflicts,shared-history"
---

# Rebasing, Safely

## Why this matters

You started a feature branch last week. Since then, other developers have merged useful work into the main branch. Your branch still works from the older starting point, but the team would like you to bring it up to date before review.

You can merge the newer main branch into your feature branch, or you can rebase your feature work onto the updated main branch. Both approaches can integrate the newer base, but they produce different histories.

Imagine writing a new chapter for a book while an editor is improving the previous chapters. You can attach your chapter to the earlier draft and show the combined changes, or you can place your chapter after the editor's latest version. Rebasing is like placing your work on top of the newer draft.

**Rebasing** takes commits from one line of development and replays them on top of another starting point. It can make a branch's history look like the work began from the newer base. The important safety rule is simple: normally rebase commits that only you control. Do not rewrite commits that teammates may already have based their work on unless the team explicitly coordinates that change.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what rebase does and how it differs from merge.
- Explain why replayed commits receive new commit identities.
- Update a topic branch using fetch and rebase.
- Resolve a rebase conflict and continue or abort the operation.
- Recognise when rebasing is safe and when it can disrupt a team.
- Verify the result after a rebase.
- Explain why force-pushing is not a normal part of every rebase.

## Prerequisites

You should understand commits, branches, remotes, merging and conflict resolution. Chapter 4 introduced merging; Chapter 5 introduced fetch and remote-tracking branches; Chapter 7 covered reset, revert and reflog.

## What does rebase change?

A branch is a movable name pointing to a commit. A commit records a snapshot and its parent commit. When another branch moves forward, your topic branch may share an older base with it.

Suppose the history looks like this:

~~~text
A---B---C  main
     \
      D---E  feature/report
~~~

Commits D and E were made on the feature branch after it split from B. Meanwhile main advanced to C.

Rebasing the feature branch onto main replays the changes introduced by D and E after C:

~~~text
A---B---C  main
         \
          D'---E'  feature/report
~~~

D' and E' are new commits. They may contain equivalent changes to D and E, but their parent relationships differ. Because a commit ID is based on the commit's content and metadata, including its parent, replayed commits normally have different IDs.

![A rebase replays feature commits on top of the latest base, producing new commit identities while preserving the original line of work.](./rebase-history-shapes.svg)

The original commits may remain temporarily accessible through reflogs or other references, but the feature branch now points to the newly replayed sequence.

## Rebase and merge compared

Both merge and rebase can bring newer base-branch work into a topic branch.

A merge joins histories. If the branches have diverged, a merge commit may record the joining point. The original commits remain where they were.

A rebase replays the topic commits on top of the new base. It normally creates a more linear history, but changes the identities of the replayed commits.

| Question | Merge | Rebase |
|---|---|---|
| What happens to the topic commits? | Existing commits remain in the graph. | Commits are replayed and usually receive new IDs. |
| Does it preserve the visible branch divergence? | Yes; a merge commit may record the join. | It normally creates a linear sequence. |
| Can conflicts occur? | Yes. | Yes, during replay. |
| Is it safe to rewrite shared commits? | Merge does not rewrite existing commits. | Rebasing shared commits can disrupt collaborators. |
| When is it commonly useful? | When preserving the actual integration history matters. | When updating private topic work or preparing a clean sequence for review. |

Neither approach is universally correct. Follow the project's history policy.

## The safety rule: do not rewrite shared history casually

A **private branch** is a line of work whose commits only you control. A **shared branch** is one whose commits another developer may already have fetched, based work on or published elsewhere.

A useful default rule is:

- Rebase your own unpublished topic commits when you need to update their base or prepare them for review.
- Do not rebase commits on a shared branch such as the team's main branch.
- Do not rewrite a teammate's branch without coordination and explicit agreement.
- If a branch has been pushed but only you use it, check the team's policy before rewriting it.
- If a branch is shared, use the team's agreed integration process or coordinate a deliberate rewrite with everyone affected.

A commit is not safe to rewrite merely because it is on a feature branch. The important question is whether anyone else may depend on its current identity.

## Update a feature branch safely

Start by checking the working tree and branch:

~~~bash
git status
git branch --show-current
git log --oneline --decorate --graph -8
~~~

Do not begin a rebase with valuable uncommitted changes. Commit them, protect them on another branch or stash them first.

Fetch the latest remote information:

~~~bash
git fetch origin
~~~

This updates remote-tracking references such as `origin/main`), but does not merge them into your current branch.

Switch to your feature branch:

~~~bash
git switch feature/report
~~~

Rebase it onto the latest main branch:

~~~bash
git rebase origin/main
~~~

Git identifies the topic commits that are not already in the new base and replays them in order. When the operation finishes, inspect the graph and working tree:

~~~bash
git status
git log --oneline --decorate --graph --all
git diff origin/main...HEAD
~~~

The three-dot diff is useful for reviewing the changes introduced by the topic branch relative to its merge base with the base branch. The exact comparison you need depends on your project workflow.

Run the project's relevant tests and inspect the changed files before pushing or opening a pull request.

## Resolve a rebase conflict

A **rebase conflict** happens when Git cannot replay a commit automatically because the same area was changed in a way that needs a decision.

When Git stops, read the message and inspect the state:

~~~bash
git status
~~~

Git identifies the files that need attention. Open each file and decide what the final content should be. The correct result may keep the feature's intent, the new base's change, or a combination of both.

After editing the file and removing conflict markers, stage the resolution:

~~~bash
git add path/to/resolved-file
git rebase --continue
~~~

Git then continues replaying the remaining commits. Another conflict may occur, so repeat the inspect, resolve, stage and continue process as needed.

If you realise that you started the wrong rebase or cannot safely resolve it, stop the operation:

~~~bash
git rebase --abort
~~~

Abort returns the branch and working tree to the state before that rebase began. Confirm the result with `git status) and `git log).

There is also a command called `git rebase --skip`). It skips the current patch being replayed. This can omit the actual change from your branch. Do not use it as a shortcut for getting past a conflict; use it only when you have confirmed that the commit's change is unnecessary or has already been applied another way.

## What about pushing after a rebase?

If the branch has never been pushed, or the rebased commits have never been shared, a normal first push can publish it:

~~~bash
git push -u origin feature/report
~~~

If the branch already exists on a remote, a rebase changes the commit IDs. A normal push may be rejected because the remote branch has history that the rewritten local branch no longer follows.

Do not respond by blindly using `git push --force`). Force-push can remove commits from the remote branch and disrupt anyone depending on them.

For a branch that only you control, and only when the project permits rewriting that branch, `--force-with-lease` is safer than plain force because it checks that the remote reference has not changed since the remote-tracking value used for the lease was recorded:

~~~bash
git fetch origin
git log --oneline --left-right feature/report...origin/feature/report
~~~

Inspect the comparison before deciding whether a rewrite is appropriate. If the remote branch contains commits that are not in your local branch, stop and integrate or discuss those changes; do not overwrite them. If the remote has not moved since the reference you inspected, and you are authorised to rewrite this private branch, the push can be:

~~~bash
git push --force-with-lease origin feature/report
~~~

The lease protects against an unobserved remote update after the reference used for comparison was recorded. It does not decide whether already-fetched remote commits are safe to discard. This is not a blanket permission to rewrite a shared branch. For a shared branch, coordinate with the team and use the agreed recovery plan.

## A worked example in a disposable repository

Create a practice repository with a main branch and a feature branch:

~~~bash
git init -b main rebase-practice
cd rebase-practice

echo "Project notes" > notes.txt
git add notes.txt
git commit -m "Add project notes"

git switch -c feature/summary
echo "Feature summary" >> notes.txt
git add notes.txt
git commit -m "Add summary section"

git switch main
echo "Team guidance" >> notes.txt
git add notes.txt
git commit -m "Add team guidance"

git switch feature/summary
git log --oneline --decorate --graph --all
~~~

Main and feature now have different commits after their shared starting point. Rebase the feature branch onto main:

~~~bash
git rebase main
git log --oneline --decorate --graph --all
~~~

If Git reports a conflict, inspect and resolve it instead of copying commands blindly. In this particular example both commits append to the same file, so the resolution may require combining the two lines in the intended order.

After a successful rebase, inspect the file and test the result:

~~~bash
git status
git diff main...HEAD
cat notes.txt
~~~

On PowerShell, use `Get-Content notes.txt) instead of `type) if you prefer. The point is to inspect the resulting file and confirm that both intended pieces of information are present.

## A second example: a team branch that others use

Imagine a developer has pushed commits to `feature/payment-flow`), and two teammates have already based their work on that branch. A new change lands on main.

Even if rebasing the feature branch would create a cleaner-looking graph, rewriting the branch now changes its commit identities. The teammates may need to repair their own branches, and their next pushes may be rejected or duplicate work.

In this case, follow the team's workflow. A merge of main into the feature branch may be preferable because it preserves the existing commits. Alternatively, the team may agree to a carefully coordinated rebase and ask everyone to update their local branches. The key is that the decision is explicit and understood by everyone affected.

## Practical exercise: rebase a private topic branch

Use a disposable repository:

1. Create a main branch with an initial commit.
2. Create a topic branch and make two commits.
3. Switch to main and make another commit.
4. Return to the topic branch and inspect the graph.
5. Rebase the topic branch onto main.
6. Inspect the new graph and compare commit identifiers.
7. Run a diff and verify that both topic changes remain.
8. Create a conflict in a second practice run and resolve it with `git rebase --continue`).
9. In another disposable run, practise `git rebase --abort`).
10. Write down whether you would rebase a branch that three teammates have already fetched, and explain why.

### Answer guidance

After rebasing, the topic commits should appear after the new base commit and normally have new hashes. The intended changes should remain present. If a conflict occurs, the final file should contain the correct combined behaviour, not simply one side chosen without inspection.

For a branch used by three teammates, the safe default is not to rewrite it without coordination. Use a merge or another workflow agreed by the team. A clean graph is not worth surprising collaborators or losing their work.

## Common mistakes

- **Thinking rebase and merge are identical.** They integrate work differently and produce different history shapes.
- **Rebasing a shared branch without asking.** Other developers may depend on the original commit IDs.
- **Assuming a pushed branch is automatically private.** A remote branch may already be used by teammates.
- **Forgetting that replayed commits get new IDs.** Their parent relationship changes, so the hashes normally change.
- **Rebasing with valuable uncommitted changes.** Inspect and protect the working tree first.
- **Using `--skip`) to silence a conflict.** It skips a commit's patch and may remove required work.
- **Using `--force`) after every rebase.** A rejected push is a reason to inspect, not blindly overwrite.
- **Treating `--force-with-lease`) as harmless.** It is safer than plain force, but still rewrites remote history.
- **Skipping tests after rebase.** Replayed code can conflict or behave differently on the new base.

## Summary

Rebase replays topic commits on a new base and normally creates new commit identities. It can make a private feature branch easier to review, but rewriting commits that teammates may already use can disrupt their work.

Fetch before rebasing, inspect the current branch, protect uncommitted work and verify the result. Resolve conflicts carefully with `git rebase --continue), or return to the pre-rebase state with `git rebase --abort). Treat force-pushing as an exceptional coordinated action, not a routine finish to every rebase.

## Key terminology

| Term | Meaning |
|---|---|
| Rebase | Replay commits from one branch on top of another starting point. |
| Upstream/base | The branch or commit that provides the new starting point for a rebase. |
| Replay | Apply a commit's change again on top of a different parent commit. |
| Commit identity | The commit hash that identifies a commit object and its metadata. |
| Private branch | A branch whose commits are controlled by one developer and not relied on by others. |
| Shared history | Commits other developers may already have fetched or used as a base. |
| Rebase conflict | A conflict Git cannot resolve automatically while replaying a commit. |
| Force-push | A push that updates a remote reference outside normal fast-forward rules. |
| Force-with-lease | A force push that checks the remote reference has not changed unexpectedly. |
| Abort | Cancel an in-progress rebase and return to its starting state. |

## Knowledge check

1. What does rebase do?
2. Why do replayed commits normally receive new hashes?
3. How does a rebase differ from a merge?
4. Which branch should you normally rebase: a private topic branch or a shared main branch?
5. What does `git fetch origin`) do before a rebase?
6. How do you continue after resolving a rebase conflict?
7. How do you cancel an in-progress rebase?
8. Why should `git rebase --skip`) not be used simply to get past a conflict?
9. Why is plain force-push dangerous after rebasing a branch that others may use?
10. What protection does `--force-with-lease`) add, and why is it not permission to rewrite shared history?

### Expected answers

1. It replays the topic commits on top of another base commit.
2. Their parent relationship changes, and the commit hash includes parent and metadata information.
3. Merge joins the existing histories; rebase replays commits and normally creates a linear sequence.
4. A private topic branch whose commits are under your control.
5. It updates remote-tracking information without integrating changes into the current branch.
6. Stage the resolved files and run `git rebase --continue`).
7. Run `git rebase --abort`).
8. It omits the current commit's patch and could remove needed work.
9. It can remove commits that teammates depend on and cause their branches to diverge.
10. It checks that the remote has not moved unexpectedly, but it still rewrites remote history and requires coordination.

## Further reading

- [Git documentation — git rebase](https://git-scm.com/docs/git-rebase)
- [Git documentation — git push](https://git-scm.com/docs/git-push)
- [Pro Git — Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing)
