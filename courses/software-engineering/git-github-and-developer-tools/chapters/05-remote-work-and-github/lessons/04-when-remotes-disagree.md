---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05-L04
title: "When Remotes Disagree"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 50
order: 4
tags: "git-divergence,git-pull-strategy,non-fast-forward,pull-rebase,pull-merge"
---

# When Remotes Disagree

## Why this matters

You have learned how to clone a repository, push your commits and pull remote changes. In a simple situation, your local branch is just behind the remote. Git can move it forward without difficulty.

Real collaboration is not always that simple.

Imagine you and a teammate both start from the same version of a document. You make a local change and your teammate makes a different change on the shared copy. Now both versions contain useful work that is not present in the other. Git must combine the histories instead of replacing one with the other.

This is called **divergence**. Understanding why it happens will help you respond calmly when a push is rejected or a pull reports that the branches have diverged.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what it means for a local branch and its remote branch to diverge.
- Inspect the relationship between local and remote-tracking branches.
- Fetch before choosing an integration strategy.
- Distinguish fast-forward, merge and rebase pull strategies.
- Explain when a merge or rebase may be appropriate.
- Respond safely to a non-fast-forward push rejection.
- Set or inspect an upstream branch.
- Avoid destructive force-push shortcuts when histories disagree.

## What does it mean when branches disagree?

![Local and remote histories diverge after a shared base; fast-forward-only refuses, merge preserves both histories, and rebase replays local work as a new commit.](./04-diverged-history-strategies.svg)

Imagine that you cloned a repository. Your local branch `main` and the remote-tracking branch `origin/main` initially point to the same commit.

A teammate pushes a new commit to GitHub. You make a different commit locally before fetching.

The histories now look like this:

~~~text
          L  local main
         /
A --- B
         \
          R  origin/main
~~~

The branches share commits A and B. After that point, each side has a different commit:

- L exists in your local branch.
- R exists in the remote-tracking branch.

Neither branch contains the other's latest commit. This is a diverged history.

A **non-fast-forward update** is an update that cannot be completed by simply moving one branch pointer forward. Git protects the existing remote history rather than silently replacing commits that it has not been asked to integrate.

## Start by inspecting, not guessing

When you see a push rejection or a pull warning, do not immediately use force options. First inspect the state.

Check the current branch and working tree:

~~~bash
git status
git branch --show-current
git branch -vv
~~~

If you have an upstream configured, status may show that the local branch is ahead of or behind its upstream. The `branch -vv` output shows the tracking relationship and can display the ahead/behind counts when Git has current tracking information.

Fetch the latest remote data:

~~~bash
git fetch origin
~~~

Fetching updates remote-tracking references such as `origin/main`. It does not merge those commits into your current local branch.

Now inspect both sides:

~~~bash
git log --oneline --left-right --graph HEAD...origin/main
~~~

Replace `origin/main` with the correct remote-tracking branch for your repository. The left and right markers help you distinguish commits reachable from one side but not the other.

You can also inspect the relationship in more detail:

~~~bash
git log --oneline --graph --decorate --all
~~~

The graph helps you see whether your local branch is simply behind, ahead, or has diverged.

## Three common states

| State | Meaning | Typical next step |
|---|---|---|
| Up to date | Local and remote-tracking branches point to the same commit. | Continue working. |
| Behind | The remote-tracking branch has commits your local branch does not have. | Fetch, then fast-forward if safe. |
| Ahead | Your local branch has commits not yet on the remote. | Review and push, if the remote has not moved and you have permission. |
| Diverged | Both sides have commits the other side does not have. | Inspect and integrate using an intentional strategy. |

These labels depend on the remote-tracking data being current. Fetch before making decisions from ahead/behind information.

## Strategy 1: fast-forward only

A **fast-forward update** is possible when your local branch has no separate commits that would make the histories diverge. The remote branch is simply ahead.

You can ask Git to update only when a fast-forward is possible:

~~~bash
git pull --ff-only
~~~

If the histories have diverged, Git refuses instead of creating a merge commit or rewriting your local commits.

This is a useful cautious strategy when you expect the remote to have new commits but you do not expect to have created separate local commits on that branch.

Example situation:

~~~text
A --- B --- C  origin/main
      ^
     main
~~~

After a successful fast-forward pull, local main moves from B to C.

If Git refuses with a message that the branches have diverged, stop and inspect the graph. The command is protecting you from an integration choice you have not made.

## Strategy 2: merge the remote branch

A **merge strategy** combines the local and remote histories. It preserves both sets of commits and, when histories have diverged, normally creates a merge commit.

You can explicitly fetch and merge:

~~~bash
git fetch origin
git merge origin/main
~~~

This assumes you are on local `main` and want to integrate `origin/main` into it.

The result may look like:

~~~text
          L --------
         /           \
A --- B               M  main
         \           /
          R ---------
~~~

The merge commit M connects both histories.

You can ask pull to use a merge rather than rebase:

~~~bash
git pull --no-rebase
~~~

This uses the configured upstream of the current branch, or a repository and branch you specify. It fetches and then integrates with a merge.

Use a merge approach when you want to preserve the existing local commit identities and explicitly record the point where the histories were combined. It is also a familiar choice for teams that prefer merge commits.

## Strategy 3: rebase local commits

A **rebase** moves your local commits onto a newer base by creating replacement commits. It can make the resulting history look more linear.

Imagine this history:

~~~text
          L  local main
         /
A --- B
         \
          R  origin/main
~~~

Rebase takes the local change represented by L and replays it on top of R. Conceptually, the result is:

~~~text
A --- B --- R --- L'
~~~

L' is a new commit created by replaying the change. It is not the original L commit; its parent and object identity are different.

You can ask pull to use rebase:

~~~bash
git pull --rebase
~~~

This is commonly used when your local commits have not been shared with other people and the team prefers a linear history.

Rebase changes commit identities for the commits it recreates. Do not rebase commits that other people may already be relying on unless your team has agreed to that workflow. Advanced rebase safety and history rewriting are covered in Chapter 8.

For this beginner course, use explicit strategies and do not change a shared branch's history simply to make the graph look tidy.

## Pull behaviour can be configured

Git can be configured to choose a pull strategy. The behaviour may depend on your command options and repository or user configuration.

To inspect the relevant settings, run:

~~~bash
git config --show-origin --get pull.rebase
git config --show-origin --get pull.ff
~~~

If a value is not configured, Git may print nothing and return a non-zero status for that particular query. That does not mean your repository is damaged.

The important habit is to understand which strategy is being used. You can choose the strategy on a specific command with options such as `--ff-only`, `--no-rebase` or `--rebase`, rather than changing global settings without understanding the consequences.

## Worked example: recover from a rejected push

Use a disposable repository that you can access from two separate working copies, or a practice repository shared with a second account. Do not use important work.

### Step 1 — Start with the same history

Clone the repository into two separate folders or computers:

~~~bash
git clone REPOSITORY_URL copy-one
git clone REPOSITORY_URL copy-two
~~~

The examples use the same remote repository for both clones. In each folder, create a local branch from the default branch.

### Step 2 — Create a local-only commit in copy one

In `copy-one`, edit a file and commit it:

~~~bash
git add README.md
git commit -m "Add local practice note"
~~~

Do not push yet.

### Step 3 — Create and push a different commit in copy two

In `copy-two`, make a different change and commit it:

~~~bash
git add README.md
git commit -m "Add remote practice note"
git push
~~~

The shared remote now contains a commit that copy one's local branch does not yet include.

### Step 4 — Try the push in copy one

Return to `copy-one` and run:

~~~bash
git push
~~~

Git should reject the push because the remote branch has advanced and copy one's local branch does not contain that remote commit.

Do not force it.

### Step 5 — Fetch and inspect

Run:

~~~bash
git fetch origin
git status -sb
git log --oneline --left-right --graph HEAD...origin/main
~~~

Replace `main` if your repository uses another branch name. You should be able to identify one local-only commit and one remote-only commit.

### Step 6 — Choose an integration strategy

For this exercise, use a merge:

~~~bash
git merge origin/main
~~~

If both changes edited the same line, Git may report a conflict. Resolve it using the procedure from Chapter 4. If the changes can be combined automatically, Git may create a merge commit without pausing.

### Step 7 — Push the integrated history

After the merge is complete and the working tree is in a good state, run:

~~~bash
git status
git log --oneline --graph --decorate --all
git push
~~~

The push should now be able to advance the remote branch because your local history includes the remote commit as well as your own change.

## What if there is no upstream branch?

A newly created local branch may not have a tracking relationship with a remote branch. In that case, a plain `git pull` may report that there is no tracking information.

To publish a new branch and set its upstream:

~~~bash
git push -u origin feature/my-work
~~~

To set the upstream for an existing local branch when the corresponding remote branch already exists, use:

~~~bash
git branch --set-upstream-to=origin/main main
~~~

Replace the branch names with the actual local and remote branch names. Check the result with:

~~~bash
git branch -vv
~~~

Do not set a tracking relationship to a branch simply because its name looks familiar. Confirm that it is the remote branch you intend to follow.

## A second example: the remote is ahead but your local branch is clean

Suppose you have not made any local commits since the last pull. A teammate pushes a new commit. Your local branch is simply behind.

You can use:

~~~bash
git status
git fetch origin
git status -sb
git pull --ff-only
~~~

Git can fast-forward your local branch. No merge commit is necessary because there are no separate local commits to combine.

This is the simplest remote update scenario. The previous worked example showed the more complicated case where both sides had their own commit.

## Practical exercise: resolve a diverged remote safely

Use a disposable GitHub repository or a practice repository that you can clone into two different folders. Do not use important work.

1. Clone the same remote repository into `copy-one` and `copy-two`.
2. In `copy-one`, edit a file and create a local commit, but do not push it.
3. In `copy-two`, make a different change, commit it and push it to the remote.
4. Return to `copy-one` and try `git push`. Observe the non-fast-forward rejection.
5. Run `git fetch origin`.
6. Run `git status -sb` and `git log --oneline --left-right --graph HEAD...origin/main`. Replace `main` if the repository uses another branch name.
7. Explain which commit is local-only and which one is remote-only.
8. Merge the remote-tracking branch into the current local branch.
9. Resolve a conflict if the two changes overlap.
10. Verify the history and push the integrated branch.
11. Repeat the comparison on paper, explaining what would be different if you used a rebase strategy instead.

### Answer guidance

The push in copy-one should be rejected because the remote has a commit that copy-one does not contain. Fetch updates `origin/main` but does not move the checked-out local branch. The history graph should reveal the local-only and remote-only commits. Merging the remote-tracking branch preserves both histories and creates a merge commit when they have diverged. Once the merge is complete and the working tree is ready, the push should be able to advance the remote. A rebase would replay the local-only change on top of the remote commit and create a replacement commit with a different identity.

## Common mistakes

- **Pushing again and again after a non-fast-forward rejection.** Fetch and inspect before trying another push.
- **Using force push to overwrite the remote.** This can remove commits other people have pushed.
- **Assuming fetch integrates changes.** Fetch updates remote-tracking references; it does not move your current branch.
- **Assuming pull always uses the same strategy.** Options and configuration can select fast-forward, merge or rebase.
- **Rebasing commits that others already use.** Rebase creates replacement commits and changes history.
- **Pulling with uncommitted work and ignoring the warning.** Check status and preserve local changes before integrating.
- **Ignoring the branch name in the command.** Confirm the current branch and the remote-tracking branch you intend to integrate.
- **Confusing authentication with divergence.** Permission or login failures require an authentication or access fix, not a merge strategy.
- **Using the wrong upstream reference.** Inspect `git branch -vv` and remote names before setting tracking.
- **Assuming a successful push means your pull request is merged.** A push sends commits to a remote branch; review and integration are separate collaboration steps.

## Summary

A local and remote branch diverge when each has commits that the other does not contain. Fetch first, inspect both histories and choose an integration strategy deliberately.

Fast-forward only is suitable when the local branch can simply move forward. Merge preserves both histories and normally creates a merge commit when they have diverged. Rebase replays local commits on top of the remote history and creates replacement commits, so it requires care when work has been shared.

Never respond to a normal push rejection by blindly forcing the remote to accept your local history. Inspect, integrate and then push.

## Key terminology

| Term | Meaning |
|---|---|
| Diverged history | A situation where local and remote branches have different commits after a common ancestor. |
| Ahead | The local branch contains commits not present in the tracked remote branch. |
| Behind | The tracked remote branch contains commits not present in the local branch. |
| Fast-forward | Moving a branch pointer forward when its current commit is an ancestor of the new commit. |
| Merge pull | Fetching and integrating remote commits by merging them into the current branch. |
| Rebase pull | Fetching and replaying local commits on top of the updated remote branch. |
| Non-fast-forward rejection | A push refusal because the remote branch cannot safely be advanced directly from the local branch tip. |
| Tracking relationship | The configuration that pairs a local branch with a remote branch. |
| Force push | A push that attempts to update a remote reference without the normal fast-forward safety rule. |

## Knowledge check

1. What does it mean for local and remote branches to diverge?
2. Why should you fetch before inspecting a remote branch?
3. What does `git pull --ff-only` allow?
4. What happens if the branches have diverged and you use `--ff-only`?
5. How does a merge strategy preserve the two histories?
6. What does rebase do to local commits?
7. Why should you be careful about rebasing commits that have already been shared?
8. What does a non-fast-forward push rejection usually mean?
9. What command can set the upstream for the first push of a new branch?
10. Why is force push not a safe first response to a rejected push?

### Expected answers

1. Both sides contain commits the other does not have.
2. Fetch updates remote-tracking references so you can inspect current remote history.
3. It integrates only when Git can fast-forward the current branch.
4. Git refuses instead of choosing a merge or rebase strategy.
5. A merge commit connects the destination and source histories, normally with two parent links.
6. It replays local changes and creates replacement commits on top of the new base.
7. Other people may rely on the original commit identities and history.
8. The remote contains history that the local branch does not include.
9. `git push -u origin branch-name`.
10. It may overwrite commits on the remote that other people depend on.

## Further reading

- [Git documentation — git pull](https://git-scm.com/docs/git-pull)
- [Git documentation — git fetch](https://git-scm.com/docs/git-fetch)
- [Git documentation — git push](https://git-scm.com/docs/git-push)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [Pro Git — Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows)
- [Pro Git — Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing)
