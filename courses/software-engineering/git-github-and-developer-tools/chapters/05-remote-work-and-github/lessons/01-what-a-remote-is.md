---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05-L01
title: "What a Remote Is"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH05
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 1
tags: "git-remotes,origin,remote-tracking-branches,upstream-branch"
---

# What a Remote Is

## Why this matters

So far, you have worked inside one Git repository on your computer. You created commits, made branches, merged work and inspected history. Those changes are saved locally.

But how do you share that repository with another computer or another developer? How do you collect commits that a teammate has created? How do you keep a copy of a project on GitHub connected to the version on your laptop?

Git uses **remote repositories** for this.

A remote repository is another copy of a Git repository that your local repository knows how to contact. It may live on GitHub, a company server, or another hosting service. A remote is like an address saved in your contacts: it tells Git where another repository can be found.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a remote repository is.
- Explain what the name `origin` means and why it is only a convention.
- Add, list, inspect, rename and remove remote names.
- Distinguish local branches from remote-tracking branches.
- Explain an upstream branch and how it relates to a local branch.
- Recognise HTTPS and SSH remote URLs.
- Inspect remote configuration without exposing credentials.

## Local repository and remote repository

A **local repository** is the Git repository stored on your computer. It contains your local commits, branches, objects and working files.

A **remote repository** is another Git repository that you can communicate with. When hosted on GitHub, it can provide a shared place for developers to exchange work, collaborate and review changes.

The local and remote repositories are separate. Creating a local commit does not automatically send it to the remote. A remote can also receive commits from other people while your local copy remains unchanged.

This is important: your laptop is not simply a live window into GitHub. It has its own repository history and it learns about remote changes when you ask Git to communicate with that remote.

## What is a remote name?

![A developer's local repository is connected to a hosted remote using a local name such as origin. Push sends local commits to the remote; fetch updates remote-tracking references.](./01-local-remote-map.svg)

A remote name is a short label Git uses for a repository address.

The most common default name is `origin`. When you clone a repository, Git usually creates a remote named `origin` that points to the repository you cloned.

For example:

~~~text
Remote name: origin
Remote URL:  https://github.com/OWNER/PROJECT.git
~~~

The name `origin` is not a special type of repository and it is not a reserved Git keyword. It is simply the usual name created by `git clone`. You can have different names, such as `upstream`, `company`, `backup` or `production`, depending on your workflow.

A remote name is a shortcut for an address. It does not mean the remote server is always available or that you have permission to push to it.

## What is a remote URL?

A **remote URL** identifies the location of the remote repository. For GitHub, the common forms are HTTPS and SSH.

HTTPS example:

~~~text
https://github.com/OWNER/PROJECT.git
~~~

SSH example:

~~~text
git@github.com:OWNER/PROJECT.git
~~~

Both can identify the same repository. Which one you use depends on your authentication setup, network environment and preference.

Do not place passwords or personal access tokens inside a remote URL. URLs may be saved in the local repository configuration and could be exposed in logs or screenshots. Use a secure credential manager, Git Credential Manager, GitHub CLI authentication, or an SSH key configured for your account.

## Inspect existing remotes

Open a terminal inside a Git repository and run:

~~~bash
git remote
~~~

This lists the configured remote names.

For the name and URL used for fetching and pushing, run:

~~~bash
git remote -v
~~~

You may see:

~~~text
origin  https://github.com/OWNER/PROJECT.git (fetch)
origin  https://github.com/OWNER/PROJECT.git (push)
~~~

The fetch and push URLs are often the same, but Git can be configured to use different addresses for those operations.

To inspect more information about a remote, run:

~~~bash
git remote show origin
~~~

This can display the remote URL, branches Git sees there, the branch configured for pulling and other tracking information. The output depends on your configuration and remote access.

## Add a remote manually

You can connect an existing local repository to another repository without cloning it again.

The command is:

~~~bash
git remote add NAME URL
~~~

For example, if you created an empty repository on GitHub and already have a local repository, you can connect them:

~~~bash
git remote add origin https://github.com/YOUR-USERNAME/PROJECT.git
~~~

Replace the example address with the real repository URL. Then verify it:

~~~bash
git remote -v
~~~

Adding a remote only saves the name and address in your local Git configuration. It does not send your commits to the server. Sending commits is covered in the next lesson.

If Git reports:

~~~text
error: remote origin already exists.
~~~

It means your repository already has a remote with that name. Inspect it using `git remote -v`. If the existing address is correct, you do not need to add it again. If it is wrong, update it rather than creating another remote with the same name:

~~~bash
git remote set-url origin https://github.com/YOUR-USERNAME/PROJECT.git
~~~

## Rename or remove a remote

To rename an existing remote:

~~~bash
git remote rename OLD-NAME NEW-NAME
~~~

For example:

~~~bash
git remote rename origin personal
~~~

To remove a remote from your local configuration:

~~~bash
git remote remove personal
~~~

Removing a remote does **not** delete the repository from GitHub. It only removes the local connection and its associated remote-tracking references from this repository. The project on the server remains there.

## What is a remote-tracking branch?

A **remote-tracking branch** is Git's local record of where a branch on a remote was last seen when Git communicated with that remote.

For example:

~~~text
origin/main
~~~

This name means the local record of the `main` branch on the remote named `origin`.

It is not the same thing as your local branch named `main`.

Think of it like a note that says, “The last time I checked the shared office board, the task was at this stage.” If someone updates the board while you are away, your note does not change until you check again.

List local branches:

~~~bash
git branch
~~~

List remote-tracking branches:

~~~bash
git branch --remotes
~~~

List both kinds:

~~~bash
git branch --all
~~~

You may see output such as:

~~~text
* main
  feature/search
  remotes/origin/main
  remotes/origin/feature/search
~~~

The first two are local branches. The entries beginning with `remotes/origin/` are remote-tracking branches.

## Fetch updates the remote-tracking records

When someone pushes a new commit to the remote, your local repository does not instantly know about it. Run:

~~~bash
git fetch origin
~~~

Git contacts the remote named `origin`, downloads objects it needs and updates the relevant remote-tracking references. It does not normally switch your current branch or rewrite the files in your working tree.

After fetching, inspect the remote-tracking branch:

~~~bash
git log --oneline --decorate --graph --all
~~~

You can compare your local main branch with the remote-tracking branch:

~~~bash
git log --oneline main..origin/main
~~~

This shows commits reachable from `origin/main` that are not reachable from local `main`. If the branches are related and your refs are current, it helps reveal commits on the remote that your local branch has not integrated.

Fetching and integrating are different operations. Lesson 2 explains how `pull` combines them.

## What is an upstream branch?

A local branch can be configured to **track** a branch on a remote. That remote branch is often called its **upstream branch**.

For example, your local `main` branch might track `origin/main`. Git can then use that relationship to know which remote branch to compare with or use as the default source for certain pull and push commands.

The upstream branch is configuration linking two references. It is not a copy of the local branch and it does not mean that every change is automatically sent or received.

Inspect tracking information with:

~~~bash
git branch -vv
~~~

You may see something similar to:

~~~text
* main  abc1234 [origin/main] Add project overview
~~~

This indicates that local `main` is configured to track `origin/main`. The abbreviated object ID and message are examples; your output will differ.

You can also inspect the upstream of the current branch:

~~~bash
git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}'
~~~

If Git says the branch has no upstream configured, that is not necessarily an error. A newly created local branch may not yet track a remote branch.

## Worked example: inspect a repository connection

Use a repository you cloned from GitHub, or a practice repository already connected to a remote.

Run these commands one by one:

~~~bash
git remote
git remote -v
git remote show origin
git branch --all
git branch -vv
~~~

For each output, write a sentence:

1. Which remote names are configured?
2. Which URLs are used for fetching and pushing?
3. Which local branches exist?
4. Which remote-tracking branches are visible?
5. Which local branches have an upstream configured?

If you are using a repository that has never been connected to a remote, the remote commands may show no results. That is expected. You can practise adding a remote using a repository address you control.

## A second example: two remotes

A common collaboration setup has two remotes:

- `origin` points to your personal fork.
- `upstream` points to the original shared project.

The two names refer to two different remote repositories. A local branch can track `origin/main`, while you can fetch from `upstream` to see changes in the original project.

You will build this arrangement in Lesson 3. For now, remember that remote names are labels you choose; the URL determines which repository Git contacts.

## Practical exercise: map your remotes

In a practice repository:

1. Run `git remote -v`.
2. Write down every remote name and URL.
3. Run `git branch --all`.
4. Identify which names are local branches and which are remote-tracking branches.
5. Run `git branch -vv`.
6. Identify the upstream branch for your current local branch, if one exists.
7. Run `git fetch origin`, if an origin remote is configured.
8. Run `git branch --remotes` again and describe what changed.
9. If you have a spare practice repository, add a second remote with a descriptive name and verify it.
10. Remove the practice remote using `git remote remove NAME`.

### Answer guidance

The list of remotes should show the configured short names. The verbose listing shows the associated addresses. Remote-tracking branches use a path such as `origin/main`, while local branches have ordinary names such as `main`. The `branch -vv` output shows upstream relationships when configured.

Fetching may update the remote-tracking branch list or move those references forward. It does not automatically integrate the changes into your current local branch.

## Common mistakes

- **Thinking origin is a special Git object.** It is only a common remote name.
- **Confusing origin/main with local main.** One is a remote-tracking reference, the other is a local branch.
- **Assuming a remote is automatically kept current.** Fetch to update your remote-tracking information.
- **Assuming adding a remote uploads code.** It only records a repository address.
- **Assuming removing a remote deletes the server repository.** It only removes the local connection.
- **Thinking an upstream branch means automatic synchronisation.** It is a tracking relationship used by Git commands.
- **Pasting a token into a remote URL.** Use secure authentication methods and keep credentials out of repository configuration and history.
- **Assuming every remote belongs to GitHub.** A remote can be any compatible Git repository address.

## Summary

A remote is another Git repository identified by a URL and a short local name. `origin` is the common name Git assigns when cloning, but it is only a convention. Local branches and remote-tracking branches are different references. Fetch updates the remote-tracking records; it does not itself merge the changes into your current branch.

A local branch may track an upstream branch, which helps Git understand which remote branch to compare with or integrate. Inspect these relationships with `git remote -v`, `git branch --all` and `git branch -vv`.

## Key terminology

| Term | Meaning |
|---|---|
| Remote repository | Another Git repository that the local repository can contact. |
| Remote name | A short local label for a remote repository URL. |
| `origin` | The common default name for the repository from which a local repository was cloned. |
| Remote URL | The address used to communicate with a remote repository. |
| Remote-tracking branch | A local reference that records the last fetched position of a branch on a remote. |
| Upstream branch | The remote branch configured as the tracking counterpart of a local branch. |
| Fetch | Download remote objects and update remote-tracking references without integrating them into the current branch. |
| HTTPS | A network protocol commonly used in GitHub remote URLs. |
| SSH | A network protocol that can authenticate using configured SSH keys. |

## Knowledge check

1. What is a remote repository?
2. Is `origin` a special Git object?
3. What does `git remote -v` display?
4. Does `git remote add origin URL` upload commits?
5. What is the difference between local `main` and `origin/main`?
6. What does `git fetch origin` update?
7. Does fetching automatically change the files in your working tree?
8. What is an upstream branch?
9. Does `git remote remove origin` delete the GitHub repository?
10. Why should credentials not be included in a remote URL?

### Expected answers

1. Another Git repository that the local repository can communicate with.
2. No. It is a conventional short name.
3. Configured remote names and their fetch/push URLs.
4. No. It records the remote address locally.
5. `main` is a local branch; `origin/main` is the local remote-tracking reference for the remote branch.
6. Remote-tracking references and the objects required to update them.
7. No. Fetch updates remote-tracking data, not the checked-out working tree.
8. A remote branch configured as the tracking counterpart of a local branch.
9. No. It only removes the local connection.
10. URLs can be recorded in configuration and exposed; use secure credential storage or SSH.

## Further reading

- [Git documentation — git remote](https://git-scm.com/docs/git-remote)
- [GitHub Docs — About remote repositories](https://docs.github.com/en/get-started/git-basics/about-remote-repositories)
- [GitHub Docs — Managing remote repositories](https://docs.github.com/en/get-started/git-basics/managing-remote-repositories)
- [Git documentation — git fetch](https://git-scm.com/docs/git-fetch)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [GitHub Docs — Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
