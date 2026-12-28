---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04-L02
title: "Creating and Switching Branches"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 2
tags: "git-switch,git-branch,feature-branches,branch-workflow"
---

# Creating and Switching Branches

## Why this matters

In the previous lesson, you learned that a branch is a name pointing to a commit. Now you will use branches to organise real work.

Imagine you are adding a search feature to an existing application. You do not want half-finished search code mixed into the main line while you are experimenting. You can create a feature branch, work there and return to the main branch when you need to.

This is the practical value of branching: it gives a project separate lines of work without requiring separate copies of the repository.

## Learning objectives

By the end of this lesson, you should be able to:

- Create and switch to a branch using `git switch`.
- List local branches and identify the current branch.
- Create a feature branch from the current commit.
- Explain how switching updates the working tree and HEAD.
- Use clear, consistent branch names.
- Recognise when uncommitted changes make switching unsafe.
- Rename and safely delete a branch when appropriate.

## The two actions: create and switch

![A feature-branch workflow starting on main, creating and switching with git switch -c, committing work and inspecting the graph.](./02-branch-workflow.svg)

Creating a branch and switching to a branch are two distinct actions.

- `git branch branch-name` creates a branch pointer at the current commit.
- `git switch branch-name` moves your working position to an existing branch.

For everyday work, you will often want to do both in one command:

~~~bash
git switch -c feature/search
~~~

The `-c` option means create a new branch and switch to it. It is a convenient way to start a new line of work from your current commit.

## Before changing branches

Start by checking the repository:

~~~bash
git status
git branch --show-current
~~~

Make sure you know which branch you are currently on. Also check whether there are changes that have not been committed.

For beginners, the safest habit is to commit or otherwise safely preserve the work you intend to keep before switching branches. Git can sometimes carry uncommitted changes across a switch when doing so is safe, but it will refuse a switch if updating files would overwrite conflicting local work. Do not treat switching as a way to hide or save unfinished edits.

Chapter 7 teaches additional tools for safely parking unfinished work.

## Create a new branch and switch to it

Assume you are on `main` and want to begin a search feature.

Run:

~~~bash
git switch -c feature/search
~~~

Git creates the branch at the current commit and switches HEAD to it. The project files may look exactly the same immediately afterwards, because the new branch starts at the same checkpoint as main.

Confirm the branch:

~~~bash
git branch --show-current
git branch
~~~

The first command should print `feature/search`. The second lists your local branches and marks the current one with an asterisk.

Now make a small change in your practice project, such as adding a paragraph about search to README.md. Review, stage and commit it:

~~~bash
git status
git diff
git add README.md
git diff --staged
git commit -m "Document planned search feature"
~~~

This new commit advances the feature branch. The main branch remains at the commit where you created the feature branch.

Inspect the graph:

~~~bash
git log --oneline --decorate --graph --all
~~~

You should see both branch labels, with the feature branch pointing to your new commit and main pointing to the earlier commit.

## Switch back to another branch

To return to main, run:

~~~bash
git switch main
~~~

Git updates the working tree to the state recorded at the main branch's commit. The feature commit is still in the repository; the main branch has simply not moved to it.

You can switch back:

~~~bash
git switch feature/search
~~~

Your feature branch points to its latest commit, so the files should return to the state recorded there.

This demonstrates that a branch is not a separate project folder. The same working tree can display different committed states as you switch between branch references.

## Create a branch without switching

Sometimes you want to create a branch name but remain on your current branch. Use:

~~~bash
git branch feature/accessibility
~~~

This creates the pointer but leaves HEAD on the current branch. Check the current branch with:

~~~bash
git branch --show-current
~~~

Then switch when ready:

~~~bash
git switch feature/accessibility
~~~

This distinction is useful when you need to prepare a name or inspect branches before moving to one.

## Branch naming: make the purpose obvious

Branch names should help other people understand the work at a glance.

Useful patterns include:

| Prefix | Typical purpose | Example |
|---|---|---|
| `feature/` | New user-facing capability | `feature/book-search` |
| `fix/` | Bug correction | `fix/empty-email-validation` |
| `docs/` | Documentation work | `docs/setup-guide` |
| `test/` | Test-focused work | `test/import-edge-cases` |
| `refactor/` | Internal restructuring | `refactor/date-parser` |

These are common conventions, not rules enforced by Git. A project may have its own naming policy. Follow the repository's contribution guide when it provides one.

Keep branch names descriptive but reasonably short. Avoid names such as `new-branch`, `my-work` or `test123` because they do not explain the purpose.

## Rename a branch

If you are currently on the branch you want to rename, use:

~~~bash
git branch -m feature/search-ui
~~~

This changes its local name. If the branch has already been shared with a remote service, renaming it also requires coordination with the remote branch and any pull request using the old name. Remote operations are covered in Chapter 5.

## Delete a branch safely

When a feature branch has already been merged and you no longer need its local name, you can delete it:

~~~bash
git branch -d feature/search
~~~

Git uses the lowercase `-d` form as a safety check. It normally refuses to delete a branch whose work has not been merged into the current branch or its upstream.

There is also an uppercase `-D` form that forces deletion even if the branch is unmerged. Do not use it as a routine cleanup shortcut. A branch may be the easiest reference to work you have not integrated elsewhere.

Deleting a branch name does not immediately delete all commits it pointed to. However, if no references lead to a commit, it may eventually become eligible for cleanup by Git's maintenance processes. Do not delete a branch unless you understand where its work has gone.

## Worked example: two independent features

Use a disposable practice repository with at least one commit.

First make sure the working tree is clean:

~~~bash
git status
~~~

Create and switch to a search branch:

~~~bash
git switch -c feature/search
~~~

Add a short section to README.md and commit it:

~~~bash
git add README.md
git commit -m "Describe the search feature"
~~~

Return to main:

~~~bash
git switch main
~~~

Now create a separate branch for accessibility:

~~~bash
git switch -c feature/accessibility
~~~

Make a different README change, stage it and commit it:

~~~bash
git add README.md
git commit -m "Document accessibility improvements"
~~~

Inspect all local branches and the graph:

~~~bash
git branch -v
git log --oneline --decorate --graph --all
~~~

The two feature branches were both created from main, but each received a separate commit. The next lesson will show how Git combines them.

## A second example: what if you have uncommitted edits?

Suppose you edit README.md on `feature/search` but do not commit. Then you try to switch to `main`.

Git may allow the switch if the changes can be carried safely and will not be overwritten. But if the target branch needs to replace the same file contents, Git will normally refuse rather than destroy your local edits.

If Git refuses, stop and read the message. Do not use a force option to make the warning disappear. Either commit the work in the correct branch or use a safe temporary-storage technique taught later in the course.

For this beginner exercise, use a clean working tree before changing branches.

## Practical exercise: create a branch workflow

In a practice repository:

1. Ensure your current changes are committed.
2. Create and switch to `feature/profile-page`.
3. Add a short paragraph describing the profile page to a project file.
4. Stage and commit the change.
5. Switch back to `main`.
6. Confirm that the paragraph is not in the main branch's checked-out version.
7. Create and switch to `fix/readme-typo`.
8. Make a different small change and commit it.
9. Run `git branch -v`.
10. Run `git log --oneline --decorate --graph --all`.

### Answer guidance

You should have at least three local branch names: main and the two feature/fix branches. The branch you most recently switched to should be marked with an asterisk by `git branch`. The two feature commits should be visible in the graph. The main branch should not include either feature commit yet.

## Common mistakes

- **Using `git branch name` and expecting to switch.** That command creates a name; use `git switch name` to move to it.
- **Forgetting `-c` in `git switch -c`.** Without it, Git expects the branch to exist already.
- **Creating a feature branch from the wrong starting point.** Check the current branch and commit before creating it.
- **Switching with uncommitted work without understanding the result.** Check status and preserve work first.
- **Using vague branch names.** Give the branch a name that describes its task.
- **Forcing deletion of unfinished work.** Prefer `git branch -d` and investigate why Git refuses before considering any destructive action.
- **Assuming switching branches uploads anything.** Branch switching is a local operation; remote collaboration comes later.

## Summary

Use `git switch -c name` to create and switch to a new branch. Use `git switch name` to move to an existing branch. Use `git branch` to list branch names, `git branch -m` to rename a local branch and `git branch -d` to delete a branch whose work has been integrated.

Check the current branch and working-tree state before switching. A branch gives you an independent line of commits, not a duplicate project folder.

## Key terminology

| Term | Meaning |
|---|---|
| `git switch` | Command for switching the current working position to another branch. |
| `git switch -c` | Creates a new branch and switches to it. |
| Feature branch | A branch used to develop a particular feature or task separately. |
| Branch naming convention | A shared pattern for naming branches consistently. |
| Local branch | A branch reference stored in the local repository. |
| Working-tree change | An edit in the checked-out files that has not necessarily been committed. |
| `git branch -m` | Renames a local branch. |
| `git branch -d` | Safely deletes a merged local branch. |

## Knowledge check

1. Which command creates and switches to a new branch?
2. Which command switches to a branch that already exists?
3. Does creating a branch automatically create a commit?
4. How can you tell which branch is currently checked out?
5. What does Git do if switching would overwrite conflicting uncommitted changes?
6. What does `git branch -m` do?
7. Why is `git branch -d` safer than `git branch -D`?
8. Does switching branches send commits to GitHub?

### Expected answers

1. `git switch -c branch-name`.
2. `git switch branch-name`.
3. No. It creates a pointer at the current commit.
4. Use `git branch --show-current`, or look for the asterisk in `git branch`.
5. It normally refuses the switch to protect the local work.
6. It renames a local branch.
7. The lowercase form checks whether the branch has been merged; the uppercase form forces deletion.
8. No. Switching is a local operation.

## Further reading

- [Git documentation — git switch](https://git-scm.com/docs/git-switch)
- [Git documentation — git branch](https://git-scm.com/docs/git-branch)
- [Pro Git — Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
