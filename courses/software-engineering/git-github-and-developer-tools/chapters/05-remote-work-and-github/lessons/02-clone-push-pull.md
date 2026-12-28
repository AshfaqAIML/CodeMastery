---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05-L02
title: "clone, push, pull"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 2
tags: "git-clone,git-push,git-pull,git-fetch,remote-work"
---

# clone, push, pull

## Why this matters

In the previous lesson, you learned that a remote is another Git repository that your local repository can contact. Now you will learn the three actions that make everyday remote work possible:

- **Clone** gets a local copy of a repository.
- **Push** sends your local commits to a remote repository.
- **Pull** fetches remote changes and integrates them into your current branch.

Think of working on a shared project like borrowing a copy of a team document, making your changes and sending your updated version back. Git does more than copy files: it exchanges commits and history so that the repositories can understand how the work is related.

## Learning objectives

By the end of this lesson, you should be able to:

- Clone a repository from GitHub into a local folder.
- Explain what Git configures when it clones a repository.
- Push a local branch to a remote branch.
- Set an upstream tracking relationship with the first push.
- Explain the difference between fetch and pull.
- Pull remote changes when your local branch can safely fast-forward.
- Recognise common authentication and permission problems.
- Keep credentials out of remote URLs, source files and command history.

## The three actions

![Three remote operations: clone brings a hosted repository to a computer, push sends local commits to the remote, and pull fetches and integrates remote commits into the local branch.](./02-clone-push-pull-flow.svg)

### Clone: get a working copy

The command `git clone` creates a new local repository based on an existing repository address.

For example:

~~~bash
git clone https://github.com/OWNER/PROJECT.git
~~~

Replace the example address with the real repository URL. Git creates a directory named after the repository, downloads the necessary history and files, configures a remote (usually named `origin`) and checks out an initial local branch.

Move into the new folder:

~~~bash
cd PROJECT
~~~

Then inspect it:

~~~bash
git status
git remote -v
git branch --all
~~~

A clone is not just a download of the latest files. It includes Git history and configuration that connect the local repository to the remote you cloned.

To choose a different destination folder, provide a second argument:

~~~bash
git clone https://github.com/OWNER/PROJECT.git my-project-copy
~~~

Now the local folder is named `my-project-copy`.

### Push: send your commits

The command `git push` sends local commits and the required Git objects to a remote repository, updating the remote reference if the update is allowed.

A basic form is:

~~~bash
git push origin main
~~~

This means: send the local `main` branch to the remote named `origin`, updating the remote branch named `main`.

The source branch is local; the destination branch is remote. The names often match, but the command makes both parts explicit.

A first push often uses:

~~~bash
git push -u origin main
~~~

The `-u` option sets the upstream tracking relationship for the local branch. Once the branch has this relationship, later pushes and pulls can often use shorter commands:

~~~bash
git push
git pull
~~~

The short form works when Git can determine the appropriate remote and branch from the configuration.

If the branch on your computer has a different name, replace `main` with the name shown by:

~~~bash
git branch --show-current
~~~

Do not assume every repository uses `main`; older projects may use another default branch name.

### Pull: fetch and integrate

The command `git pull` gets changes from a remote and integrates them into the current branch.

A useful beginner mental model is:

~~~text
git pull
   |
   +--> git fetch
   |
   +--> integrate the selected remote branch
~~~

The first part, fetch, downloads remote information and updates remote-tracking references. The integration step then applies the chosen strategy, such as a fast-forward or merge. Depending on configuration and options, pull can also use rebase.

This is why `git fetch` and `git pull` are not interchangeable:

- `git fetch` updates your information about the remote, without integrating it into the current branch.
- `git pull` fetches and then integrates the selected remote branch into the current branch.

You can use fetch first when you want to inspect the remote changes before deciding what to do.

## Authentication: prove that you have permission

Reading a public repository may not require you to sign in. Pushing to a repository normally requires write permission and an authenticated connection.

GitHub supports HTTPS and SSH remote URLs. With HTTPS, GitHub recommends using a secure credential helper such as Git Credential Manager or signing in with GitHub CLI. With SSH, your computer uses an SSH key configured with your GitHub account.

You can sign in interactively with GitHub CLI by running:

~~~bash
gh auth login
~~~

Follow the prompts. GitHub CLI can configure Git to use the stored authentication for HTTPS operations. The exact screens depend on your selected protocol and environment.

Never put a personal access token inside a remote URL, source file, README, screenshot or commit. Do not paste credentials into a chat or public issue. A secret accidentally exposed should be revoked or rotated; deleting the line afterwards is not enough to make an exposed credential safe.

## Worked example: clone and inspect a repository

Choose a repository you own or one that is public and suitable for practice. Copy its HTTPS or SSH clone URL from its GitHub page.

Run:

~~~bash
git clone REPOSITORY_URL
~~~

Replace `REPOSITORY_URL` with the address you copied. Enter the new directory:

~~~bash
cd PROJECT
~~~

Use the actual local folder name if it differs from `PROJECT`.

Inspect the remote and branch information:

~~~bash
git remote -v
git branch --show-current
git branch --remotes
git status
~~~

You should normally see an `origin` remote and one or more remote-tracking branches such as `origin/main`. Your current local branch is created from the repository's default branch, unless you request another branch or use a special clone option.

## Worked example: create a local commit and push it

Use a repository where you have permission to push. Before changing anything, check the working tree:

~~~bash
git status
~~~

Create a small file called `remote-practice.txt` with a harmless sentence, such as:

~~~text
This file is a practice change for learning Git push.
~~~

Stage and commit it:

~~~bash
git add remote-practice.txt
git diff --staged
git commit -m "Add remote practice note"
~~~

Find the current local branch:

~~~bash
git branch --show-current
~~~

Suppose it prints `main`. Send that branch to the remote and set its upstream:

~~~bash
git push -u origin main
~~~

If your current branch is called something else, use that name instead of `main`.

Git contacts the remote, checks whether it can update the destination branch, transfers the missing objects and updates the remote branch if the operation is accepted.

After a successful push, refresh the GitHub repository page. The new file and commit should be visible there.

Run:

~~~bash
git status
git log --oneline -3
~~~

Your local history should show the new commit. Git status will normally indicate that your local branch is up to date with its upstream if no other change has appeared.

## Worked example: fetch before integrating

Imagine a teammate pushed a new commit to the remote after you last checked. Your local repository does not know about that commit yet.

First fetch:

~~~bash
git fetch origin
~~~

Now inspect the graph:

~~~bash
git log --oneline --decorate --graph --all
~~~

You may see `origin/main` ahead of your local `main`. That means your fetched remote-tracking reference points to a newer commit than your local branch.

To inspect the remote-only commits:

~~~bash
git log --oneline main..origin/main
~~~

This compares the two references. It lists commits reachable from `origin/main` that are not reachable from local `main`.

If your local branch has no separate commits and the remote is simply ahead, you can update the current branch using:

~~~bash
git pull --ff-only
~~~

The `--ff-only` option allows the update only when Git can fast-forward. It refuses to create a merge commit if the histories have diverged. This is a useful cautious option for a beginner when you expect to receive new commits without having separate local commits.

## A second example: the three actions in one work session

A typical day might look like this:

~~~bash
git pull --ff-only
git status
~~~

You first update your current branch from its configured upstream, provided it can fast-forward. Then you inspect the project.

Make your edits, test them and stage the intended changes:

~~~bash
git add README.md
git diff --staged
git commit -m "Document new setup option"
~~~

Send the commit to GitHub:

~~~bash
git push
~~~

This short workflow depends on the local branch having an upstream configured. If it does not, Git will tell you which configuration or push command is missing. The first push with `-u` usually establishes the relationship.

Do not run `git pull` blindly in a repository with uncommitted work. Check status first, and understand what you are integrating.

## What if the first push is rejected?

A push can be rejected when the remote branch contains commits that your local branch does not have. For example, someone may have created a README on GitHub after you created your local repository.

Git may report a non-fast-forward rejection. This means it cannot update the remote branch without accounting for its existing history.

Do not immediately use a force push. First fetch and inspect:

~~~bash
git fetch origin
git log --oneline --graph --decorate --all
~~~

Then choose an appropriate integration strategy. The final lesson in this chapter explains what to do when local and remote histories have diverged.

If the message says permission denied or authentication failed, check the remote URL, your authentication method and whether you have write access. If the message says the repository cannot be found, check that the URL is correct and that your account can access it.

## Practical exercise: publish and update a practice repository

Use a GitHub repository where you have permission to push. Do not use a work repository with unfinished changes.

1. Clone the repository using its HTTPS or SSH URL.
2. Enter the new local folder and run `git remote -v`.
3. Identify the current branch using `git branch --show-current`.
4. Add a harmless text file describing the practice project.
5. Stage and commit the file with a useful message.
6. Push the current branch using `git push -u origin BRANCH-NAME`, replacing the placeholder with the actual branch name.
7. Confirm the commit appears on GitHub.
8. Make a second small change through GitHub's web interface, or from a second clone.
9. In your first clone, run `git fetch origin` and inspect the graph.
10. Integrate the remote change using `git pull --ff-only` if your local branch can fast-forward.
11. Finish with `git status` and verify that the local branch is up to date.

### Answer guidance

The clone should configure `origin` and create a local branch from the remote's default branch. The first push with `-u` should publish the local branch and configure its upstream. After the second change is made remotely, fetch should update the remote-tracking reference. If the local branch has no separate commits, `git pull --ff-only` should fast-forward it. If it refuses because the branches diverged, do not force the operation; use the inspection and integration methods in Lesson 4.

## Common mistakes

- **Thinking clone only downloads the latest files.** It creates a local Git repository with history and remote configuration.
- **Pushing the wrong branch.** Check the current branch before using `git push origin BRANCH`.
- **Forgetting the first upstream setup.** Use `git push -u origin BRANCH` when publishing a local branch for the first time.
- **Thinking push downloads remote changes.** Push sends local commits; fetch and pull bring remote information into your local repository.
- **Thinking fetch changes the current branch.** Fetch updates remote-tracking references; integration is a separate step.
- **Thinking pull always means merge.** Pull fetches and then integrates according to options and configuration; it may use a merge or rebase strategy.
- **Using force push to fix an ordinary rejection.** A force push can overwrite remote history and disrupt collaborators.
- **Pasting secrets into remote URLs.** Use secure authentication tools and credential storage.
- **Ignoring an uncommitted working tree before pulling.** Inspect and preserve local changes first.

## Summary

Clone creates a local repository from a remote. Push sends your local commits to a remote branch. Pull fetches remote information and integrates the selected remote branch into the current branch. The first push commonly uses `-u` so the local branch tracks its remote counterpart.

Use fetch when you want to inspect remote changes before integrating them. Use a deliberate pull strategy and never solve a rejected push by blindly overwriting the remote.

## Key terminology

| Term | Meaning |
|---|---|
| Clone | Create a local repository based on an existing repository. |
| Push | Send local commits and objects to a remote and update its references. |
| Pull | Fetch remote changes and integrate them into the current branch. |
| Fetch | Download remote data and update remote-tracking references without integrating into the current branch. |
| Upstream tracking | A configured relationship between a local branch and its remote branch. |
| Authentication | Proving which account or identity is connecting to the remote. |
| Permission | The access level that determines whether you can read or write a remote repository. |
| Non-fast-forward rejection | A push refusal because the remote branch cannot safely be advanced from the local branch tip alone. |

## Knowledge check

1. What does `git clone` create?
2. What does `git push origin main` attempt to update?
3. Why is `git push -u origin main` commonly used for the first push?
4. What are the two broad steps performed by `git pull`?
5. How is `git fetch` different from `git pull`?
6. Why should you inspect the current branch before pushing?
7. What does a non-fast-forward push rejection usually indicate?
8. Why should you avoid using a force push as the first response?
9. Name two safe ways to authenticate with GitHub from the command line.
10. Should a token be stored inside a remote URL?

### Expected answers

1. A new local Git repository based on the remote repository, including its history and remote configuration.
2. The branch named `main` on the remote named `origin`.
3. It sets the upstream tracking relationship for the local branch.
4. Fetch remote changes, then integrate the selected branch into the current branch.
5. Fetch updates remote-tracking references only; pull fetches and integrates.
6. To ensure the intended local branch is sent to the intended remote branch.
7. The remote has commits the local branch does not yet include, so it cannot be updated by a simple fast-forward.
8. It can overwrite history that other collaborators may rely on.
9. Git Credential Manager/GitHub CLI with HTTPS, or a configured SSH key.
10. No. Use secure credential storage or SSH.

## Further reading

- [Git documentation — git clone](https://git-scm.com/docs/git-clone)
- [Git documentation — git push](https://git-scm.com/docs/git-push)
- [Git documentation — git pull](https://git-scm.com/docs/git-pull)
- [Git documentation — git fetch](https://git-scm.com/docs/git-fetch)
- [GitHub Docs — About remote repositories](https://docs.github.com/en/get-started/git-basics/about-remote-repositories)
- [GitHub Docs — Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
- [GitHub Docs — Authenticating with GitHub CLI](https://docs.github.com/en/github-cli/github-cli/authenticating-with-github-cli)
