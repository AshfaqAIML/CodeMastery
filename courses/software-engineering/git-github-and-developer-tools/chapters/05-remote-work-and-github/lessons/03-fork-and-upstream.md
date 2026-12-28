---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05-L03
title: "Fork and Upstream"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 3
tags: "github-fork,upstream,origin,open-source,contribution-workflow"
---

# Fork and Upstream

## Why this matters

Imagine you discover a useful open-source project on GitHub. You want to improve its documentation or fix a small bug, but you do not have permission to push directly into the project owner's repository.

GitHub provides a collaboration workflow called **forking**. You create a separate repository under your own account, make changes there and propose those changes to the original project.

Think of a fork as making your own workshop copy of a shared blueprint. You can experiment and build improvements without changing the original blueprint. When your work is ready, you can ask the original maintainers to review it.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a GitHub fork is and how it differs from a branch and a clone.
- Create a fork of a repository on GitHub.
- Clone your fork to your computer.
- Explain why `origin` points to your fork and `upstream` points to the original repository.
- Add and inspect an upstream remote.
- Fetch changes from the original project and update your fork.
- Push your feature branch to your fork.
- Understand where a pull request fits into the contribution workflow.

## Branch, fork and clone: three different ideas

![Fork workflow showing the original repository, a user's fork, and a local clone where origin points to the fork and upstream points to the original project.](./03-fork-origin-upstream-map.svg)

These words are related, but they mean different things.

| Term | What it is | Where it exists |
|---|---|---|
| Branch | A named pointer to a commit within one repository. | Inside a Git repository. |
| Fork | A separate GitHub repository created from another repository. | On GitHub under your account or an organisation. |
| Clone | A local repository created from a remote repository. | On your computer. |

A branch lets you create a separate line of work inside one repository. A fork creates a distinct repository with its own settings and permissions. A clone brings a repository to your computer so you can work with Git locally.

A fork is not automatically kept up to date with the original. You must sync it when new changes are made upstream.

## Create a fork on GitHub

Open the GitHub page of the project you want to contribute to.

1. Select the **Fork** option near the top of the repository page.
2. Choose the personal account or organisation where you are allowed to create the fork.
3. Review the repository name and other options.
4. Create the fork.

GitHub creates a separate repository connected to the original project. The original repository is called the **upstream repository** in this relationship.

You may see a note on the fork's page indicating which repository it was forked from. The fork has its own branches and permissions, even though its history starts from the original project.

Not every private repository can be forked. The original owner or organisation controls whether forking is allowed. For a project where you already have direct write access, the team may use branches on the original repository instead of forks.

## Clone your fork

After creating the fork, open its page and copy its clone URL. Clone the repository to your computer:

~~~bash
git clone https://github.com/YOUR-USERNAME/PROJECT.git
~~~

Replace the example owner and project with your fork's actual details. Move into the local folder:

~~~bash
cd PROJECT
~~~

Because you cloned your fork, Git normally configures the remote named `origin` to point to your fork.

Confirm it:

~~~bash
git remote -v
~~~

You should see the fork's URL beside `origin` for fetching and pushing.

## Add the original project as upstream

Now connect the local repository to the original project as a second remote.

Use:

~~~bash
git remote add upstream https://github.com/ORIGINAL-OWNER/PROJECT.git
~~~

Replace the example address with the original project's URL, not your fork's URL.

Check both remotes:

~~~bash
git remote -v
~~~

A typical arrangement looks like:

~~~text
origin    https://github.com/YOUR-USERNAME/PROJECT.git (fetch)
origin    https://github.com/YOUR-USERNAME/PROJECT.git (push)
upstream  https://github.com/ORIGINAL-OWNER/PROJECT.git (fetch)
upstream  https://github.com/ORIGINAL-OWNER/PROJECT.git (push)
~~~

The actual usernames and project names will vary.

Remember the meaning:

- `origin` is your fork. You normally have permission to push your feature branches there.
- `upstream` is the original project. You normally fetch its changes, but you may not have permission to push to it.

The names are conventions. Git does not force you to call them `origin` and `upstream`; their URLs determine which repositories are contacted.

If a remote called `upstream` already exists, inspect it first. Do not add it again blindly. You can correct an existing address with:

~~~bash
git remote set-url upstream https://github.com/ORIGINAL-OWNER/PROJECT.git
~~~

## Keep your fork updated

Suppose the original project has received several new commits since you made your fork. Your fork's `main` branch is now behind the original project's `main` branch.

First make sure your working tree is clean:

~~~bash
git status
~~~

Fetch from the original project:

~~~bash
git fetch upstream
~~~

This updates remote-tracking references such as `upstream/main`. It does not automatically change your checked-out local `main` branch.

Switch to your local main branch:

~~~bash
git switch main
~~~

Integrate the fetched upstream branch:

~~~bash
git merge upstream/main
~~~

If your local main branch has no separate commits and is simply behind upstream, Git can normally fast-forward it. If the histories have diverged, Git may need a merge commit or may stop for conflict resolution. The correct choice depends on the repository history and your team's policy.

After your local main branch contains the upstream changes, push it to your fork:

~~~bash
git push origin main
~~~

Now the main branch in your fork is updated as well.

If the original project uses a default branch name other than `main`, replace `main` with the actual branch name. Inspect the remote branches with:

~~~bash
git branch --remotes
~~~

You can also inspect the remote's default branch information with:

~~~bash
git remote show upstream
~~~

## Worked example: sync a fork

Assume you already have a fork and have cloned it. You have `origin` pointing to your fork and `upstream` pointing to the original project.

Run:

~~~bash
git status
git remote -v
git fetch upstream
git branch --remotes
~~~

Check that `upstream/main` is available. Then:

~~~bash
git switch main
git merge upstream/main
git push origin main
~~~

Inspect the history:

~~~bash
git log --oneline --decorate --graph --all
~~~

You should be able to identify the shared project history and the latest commits from the original repository.

These commands update the main line of your fork. Do not run them while you have unfinished changes that you have not safely committed or preserved.

## Work on a contribution branch

Once your fork's main branch is current, create a separate branch for your work:

~~~bash
git switch -c docs/improve-installation-guide
~~~

Make the change, inspect it and commit it:

~~~bash
git status
git diff
git add README.md
git diff --staged
git commit -m "Clarify installation instructions"
~~~

Send your branch to your fork:

~~~bash
git push -u origin docs/improve-installation-guide
~~~

The branch now exists on your fork under your GitHub account.

On GitHub, open your fork and choose the option to compare or contribute the branch. Create a **pull request** whose base repository is the original project and whose head repository is your fork.

A pull request is a request for the maintainers of the original project to review and possibly merge your changes. The detailed pull-request and review process is covered in Chapter 6.

Do not try to push to the upstream project unless its owners have explicitly granted you the appropriate write permission.

## A second example: fetch upstream without changing your main branch

Sometimes you only want to see what has changed in the original project.

You can do:

~~~bash
git fetch upstream
git log --oneline main..upstream/main
~~~

The second command lists commits that are present in the fetched upstream main branch but not in your local main branch.

This is useful when you want to inspect the incoming work before syncing. Fetching alone does not integrate those commits into your current branch.

## GitHub's Sync fork button

GitHub also offers a web interface for syncing a fork. Open your fork's page and look for the **Sync fork** option. GitHub can show whether the fork is behind and offer to update the branch.

This is convenient for a simple update. When you are learning how repositories relate to each other, the command-line process is valuable because you can see the separate operations:

1. Fetch the upstream history.
2. Integrate the upstream branch into your local branch.
3. Push the updated local branch to your fork.

If GitHub reports conflicts during a web-based sync, you may need to resolve them through a pull request or local Git workflow. Do not force an update without understanding what would be overwritten.

## Practical exercise: create and sync a fork

Choose a public repository that allows forking and is safe for practice. Prefer a small documentation or learning project.

1. Fork the repository to your GitHub account.
2. Clone your fork to your computer.
3. Run `git remote -v` and identify the origin URL.
4. Add the original project as `upstream`.
5. Run `git remote -v` again and identify both URLs.
6. Fetch from upstream.
7. Inspect the remote-tracking branches.
8. Switch to local main and merge `upstream/main` if the original uses main.
9. Push the updated main branch to origin.
10. Create a branch named `docs/practice-contribution`.
11. Make a small, useful documentation change.
12. Commit it and push it to your fork using `git push -u origin docs/practice-contribution`.
13. Open GitHub and inspect the comparison page for a possible pull request.

### Answer guidance

You should have two configured remotes. The `origin` URL should belong to your GitHub account or organisation. The `upstream` URL should belong to the original project owner. Fetching upstream updates the remote-tracking information. Merging upstream/main updates your local main branch; pushing origin main updates your fork. The contribution branch is pushed to origin, not directly to upstream.

If the original repository uses a different default branch, substitute that name in the commands. If you lack permission to fork the repository, choose another public practice project.

## Common mistakes

- **Confusing a fork with a branch.** A fork is a separate GitHub repository; a branch is a line of work inside one repository.
- **Confusing a fork with a clone.** The fork exists on GitHub; the clone is on your computer.
- **Setting origin to the original project after cloning your fork.** In this workflow, origin should point to your fork.
- **Adding upstream with the fork URL.** Upstream should point to the original repository.
- **Assuming a fork updates automatically.** Fetch and integrate upstream changes, then update your fork.
- **Trying to push to the original repository without permission.** Push to your fork and propose the change using a pull request.
- **Merging upstream while local changes are unfinished.** Check status and preserve work first.
- **Assuming every default branch is named main.** Inspect the upstream repository and replace the branch name when needed.
- **Deleting a remote and thinking its server repository is deleted.** Removing a remote only removes the local connection.
- **Treating a fork as a security boundary.** Check licence, visibility and repository policies before copying private or sensitive code.

## Summary

A fork is a separate GitHub repository connected to an original project. A clone brings that fork to your computer. In the common contribution workflow, `origin` points to your fork and `upstream` points to the original repository.

Fetch from upstream to learn about new commits, integrate them into your local main branch and push the updated branch to your fork. Create a feature branch, push it to origin and open a pull request against the original project. Do not push to the upstream repository unless you have permission.

## Key terminology

| Term | Meaning |
|---|---|
| Fork | A separate GitHub repository created from another repository. |
| Upstream repository | The original repository from which a fork was created. |
| Origin | The common remote name for the repository you cloned, often your fork in this workflow. |
| Upstream remote | The local remote name commonly used for the original project. |
| Fork sync | Updating your fork with commits from the original repository. |
| Contribution branch | A branch on your fork that contains the work you want reviewed. |
| Pull request | A request to review and potentially integrate commits from one branch or repository into another. |
| Maintainer | A person who has responsibility or permission to maintain a project. |

## Knowledge check

1. What is a fork?
2. How is a fork different from a branch?
3. Where does a clone exist?
4. In the common fork workflow, what does origin point to?
5. What does upstream point to?
6. Does creating a fork keep it automatically up to date?
7. What does `git fetch upstream` do?
8. What command can integrate upstream/main into local main?
9. Where should you push your contribution branch if you do not have write access to the original project?
10. What does a pull request ask maintainers to do?

### Expected answers

1. A separate GitHub repository created from an existing repository.
2. A fork is a separate repository; a branch is a pointer inside one repository.
3. On your computer.
4. Your fork.
5. The original project repository.
6. No. It must be synced.
7. It downloads upstream objects and updates remote-tracking references.
8. Switch to local main and run `git merge upstream/main`.
9. To origin, which points to your fork.
10. Review and potentially merge the proposed changes.

## Further reading

- [GitHub Docs — Forks](https://docs.github.com/en/pull-requests/reference/forks)
- [GitHub Docs — Syncing a fork](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/syncing-a-fork)
- [GitHub Docs — Managing remote repositories](https://docs.github.com/en/get-started/git-basics/managing-remote-repositories)
- [Git documentation — git remote](https://git-scm.com/docs/git-remote)
- [Git documentation — git fetch](https://git-scm.com/docs/git-fetch)
- [Pro Git — Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project)
