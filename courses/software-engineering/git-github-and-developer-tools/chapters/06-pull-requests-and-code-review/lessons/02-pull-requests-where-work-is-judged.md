---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06-L02
title: "Pull Requests: Where Work Is Judged"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 2
tags: "pull-requests,github-branches,code-review,draft-pr,merge"
---

# Pull Requests: Where Work Is Judged

## Why this matters

A developer may finish a change on a branch, but that does not mean the change should immediately become part of the project's main line of work. A teammate needs to understand what changed, why it changed, whether it works and whether it is safe to merge.

A **pull request (PR)** is a proposal to merge changes from one branch into another. It creates a shared place to explain the work, inspect the difference, run automated checks, discuss feedback and decide whether to merge. It is one of the main collaboration tools on GitHub.

The word "pull" can be confusing. A pull request is not the same thing as running **git pull** in a terminal. The terminal command updates a local branch from a remote; a pull request is a GitHub collaboration proposal.

The previous lesson taught you to describe work in an issue. This lesson shows how a branch containing a proposed solution becomes a reviewable pull request.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a pull request proposes and identify its base and compare branches.
- Prepare and push a topic branch before opening a PR.
- Write a useful PR title and description.
- Create a draft or ready-for-review PR on GitHub.
- Link a PR to an issue when appropriate.
- Read the conversation, commits, checks and files-changed areas.
- Understand review approvals, requested changes and merge methods.
- Recognise why repository rules can prevent a PR from merging.

## Prerequisites

You should understand local branches, commits, remotes and pushing from Chapters 4 and 5. You should also understand the purpose of an issue from Lesson 1.

## The base branch and the compare branch

A pull request compares two branches:

- The **base branch** is the branch that should receive the proposed changes.
- The **compare branch**, also called the head branch, is the branch that contains the proposed work.

For a normal feature contribution, the base may be main and the compare branch may be feature/search. The PR proposes that the commits on the feature branch be integrated into main.

Think of the base branch as the current edition of a shared document and the compare branch as your edited copy. The review asks whether the proposed differences should be accepted into the shared edition.

![The pull request lifecycle moves from a tracked issue to a topic branch, commits, a pull request, review and checks, and finally an approved merge.](./pull-request-lifecycle.svg)

Choosing the correct base matters. A PR aimed at the wrong branch can show the wrong difference or merge work into the wrong line of development.

## Prepare a branch before opening a pull request

You normally do this in your local repository:

1. Make sure you are on the correct starting branch.
2. Create a branch for one coherent task.
3. Make the change and test it.
4. Inspect the changed files and commit history.
5. Commit the work.
6. Push the branch to a remote the project can access.

Example:

~~~bash
git switch main
git pull --ff-only origin main
git switch -c fix/search-case-handling

# Edit the relevant files and run the project's tests.

git status
git diff
git add src/search
git commit -m "Fix case-insensitive catalogue search"
git push -u origin fix/search-case-handling
~~~

The directory and branch names are examples. Use the actual paths and test commands for your project. If you contribute through a fork, the branch is usually pushed to your fork's origin remote, not directly to the original repository. Chapter 5 explained the origin/upstream arrangement.

The final command publishes the branch to the remote and sets its upstream tracking relationship. It does not merge the branch into main.

## Create a pull request on GitHub

After the branch is pushed:

1. Open the repository on GitHub.
2. Select **Pull requests**, then **New pull request**.
3. Choose the correct **base** branch.
4. Choose the correct **compare** branch.
5. Inspect the comparison before creating the PR.
6. Enter a clear title and a description that explains the problem, the change and the testing.
7. Create a draft PR if you want early feedback while the work is still unfinished, or create a ready-for-review PR when it is prepared for review.

GitHub may show a banner offering to create a pull request after a branch is pushed. You can use it, but still inspect the base and compare selections yourself.

### Pull request from a fork

When you do not have direct write permission to the original repository, you can contribute through a fork:

- Your fork's branch is the head/compare branch.
- The original project's target branch is the base branch.

For example, your fork might contain a branch called fix/search-case-handling while the original project expects changes to land in upstream main. The PR should compare your fork branch against the original repository's main branch.

Do not confuse the repository names with the branch names. GitHub's PR interface lets you choose both the repository and branch on each side.

## Write a title reviewers can understand

A PR title should describe the main change in a way that makes sense in a list of many proposals.

Weak: "Updates"

Better: "Make catalogue search case-insensitive"

The title should be short enough to scan but specific enough to communicate the result. Follow the project's title convention when it has one.

## Write a useful description

A reviewer should not need to reverse-engineer the purpose of the work from the code alone. A good PR description commonly answers four questions:

1. **Why:** What issue or user need does this address?
2. **What:** What changed at a high level?
3. **How tested:** Which tests, checks or manual steps were completed?
4. **Attention:** Is there a risky area or a decision where you want targeted feedback?

A practical description template is:

~~~markdown
## Why
Explain the problem or link the issue.

## What changed
- Describe the main behaviour change.
- Mention important implementation decisions.

## How to test
- [ ] Unit tests
- [ ] Manual scenario
- [ ] Build or lint checks

## Risks or notes
Mention compatibility, migration or rollout details.

Closes #42
~~~

Use only the sections that help the reviewer. Do not claim that a test passed if you did not run it. Link the relevant issue using its real number. A closing keyword such as "Closes #42" can automatically close that issue when the PR targets the repository's default branch and is merged. GitHub does not interpret closing keywords on a PR that targets an intermediate branch in a stacked-PR workflow. For an intermediate PR, use a normal reference or manual link; put the closing keyword on the final PR that targets the default branch and completes the issue.

## Draft pull requests

A **draft pull request** is an early proposal that is not yet marked ready for normal review. It is useful when you want to:

- Share an approach before implementation is complete.
- Ask whether a design direction makes sense.
- Let teammates see progress.
- Get early feedback on an important risk.

A draft should state what is incomplete and what kind of feedback is useful. Do not label unfinished code as complete or imply that checks have passed when they have not.

When the work is ready, use GitHub's option to mark the draft as ready for review. Then reviewers can treat it as a formal request for review.

## Understand the parts of a pull request

A PR is more than a title and a green merge button.

- **Conversation:** The description, comments, review summaries and activity timeline.
- **Commits:** The commits included in the proposed change.
- **Checks:** Automated validation such as tests, builds, linting or security scanning.
- **Files changed:** The line-by-line difference reviewers inspect.
- **Review status and merge box:** The current approvals, required checks and other conditions that determine whether GitHub permits merging.

The **diff** is the displayed difference between the base and compare branches. Read it carefully before requesting review. It can reveal accidental files, debug output, generated files, secrets or changes unrelated to the stated purpose.

A check can be pending, successful, skipped or failed. A green check is useful evidence, but it does not prove that the feature is correct or that every edge case was tested. A human review and automated checks serve different purposes.

## Respond to feedback and update the PR

A PR is a conversation that continues while the branch changes.

When a reviewer asks for a change:

1. Read the comment and identify the exact concern.
2. Ask a focused question when the requested outcome is unclear.
3. Make the change on the same topic branch.
4. Add or update tests when the behaviour requires them.
5. Commit and push the update.
6. Reply with what changed and where the reviewer can verify it.

The PR updates automatically as you push new commits to its head branch. Re-check the changed files and checks after the update. Do not assume a previous successful check still covers the latest commit.

If feedback is a suggestion rather than a requirement, explain your reasoning respectfully. The goal is a better result, not winning an argument.

## Approvals, requested changes and merging

A reviewer can submit a review that:

- **Approves** the proposed changes.
- **Requests changes** before the PR should merge.
- **Comments** without recording an approval or a blocking request.

A repository may require one or more approvals, successful status checks, resolved conversations or other rules before allowing a merge. These requirements depend on the repository's configuration. A PR can be technically mergeable but still not satisfy its review or policy requirements.

GitHub supports several merge approaches, and the repository may enable only some of them:

- **Merge commit:** Combines the branches while retaining the branch's commits and adding a merge commit.
- **Squash and merge:** Combines the topic branch's changes into one commit on the base branch.
- **Rebase and merge:** Replays the topic branch commits onto the base branch to create a linear history.

These methods produce different histories. Follow the project's policy rather than choosing based only on personal preference. Do not force-push or rewrite shared commits as a way to bypass review requirements.

## Worked example: fix a search problem

Assume issue #42 says catalogue searches should ignore letter case. You have already created and tested a branch named fix/search-case-handling.

Your workflow is:

1. Push the branch to your fork or origin remote.
2. Open a PR with base upstream/main if you are contributing from a fork, or base main if you are working in the original repository.
3. Set the compare branch to fix/search-case-handling.
4. Use the title "Make catalogue search case-insensitive".
5. Explain the original behaviour, the changed behaviour and how you tested both uppercase and lowercase queries.
6. Add "Closes #42" if this PR completely resolves the issue.
7. Review the diff yourself.
8. Request review from a teammate.
9. Respond to feedback, push any updates and wait for required checks and approvals.
10. Merge using the repository's configured policy once it is ready.

If the team decides the approach needs discussion before it is complete, create the PR as a draft first and mark it ready later.

## Practical exercise: prepare a reviewable PR

Use a practice repository you own or a training repository where you have permission to push.

1. Create an issue describing one small documentation or user-interface improvement.
2. Create a new topic branch from the intended base branch.
3. Make a focused change and run the relevant checks.
4. Inspect the diff and commit history.
5. Push the branch.
6. Open a draft PR.
7. Write a description containing why, what changed and how to test.
8. Link the issue. Use a closing keyword only if the PR completes the whole issue.
9. Inspect the base and compare branches, then inspect each changed file.
10. When the work is ready, mark the PR ready for review.

If you have a collaborator, ask them to review the PR. Otherwise, practise by reviewing it yourself and writing down the questions a reviewer would need answered.

### Answer guidance

The base should be the branch that is intended to receive the change. The compare branch should contain the work. The PR description should explain the goal, the main files or behaviour changed, and the tests actually run. The diff should contain only the expected files. The issue link should point to the exact related issue.

A draft is appropriate while the work is not ready for full approval. Before changing it to ready, confirm that the change is coherent, the instructions are accurate, and the project checks have been run.

## Common mistakes

- **Confusing a pull request with git pull.** One is a review proposal; the other is a Git command for fetching and integrating.
- **Selecting the wrong base branch.** Always inspect base and compare before creating the PR.
- **Writing "fixes stuff" as the description.** Explain why, what changed and how it was tested.
- **Claiming tests passed without running them.** Report the actual result, including failures or skipped checks.
- **Opening a huge PR with unrelated changes.** Keep the proposal focused; Lesson 4 explores this in detail.
- **Treating a green check as a complete review.** Automated checks do not replace understanding the diff.
- **Assuming every PR can merge immediately.** Branch protection, approvals and required checks may block it.
- **Using a closing keyword for an issue only partly addressed.** Link it as related work instead.
- **Ignoring review feedback after pushing.** Check the updated diff and wait for the latest checks.

## Summary

A pull request proposes merging a topic branch into a base branch. The compare branch contains the proposed work; the base branch is where the project intends to receive it. A good PR explains the reason for the change, what was changed and how it was tested.

The PR conversation, commits, checks and files-changed view provide the context for review. Draft PRs are useful for early feedback. Approvals, required checks and merge methods depend on repository policy. Keep the PR updated and merge only when the proposal is understood and ready.

## Key terminology

| Term | Meaning |
|---|---|
| Pull request (PR) | A proposal to merge changes from one branch into another, with discussion and review. |
| Base branch | The target branch that should receive the proposed changes. |
| Compare/head branch | The branch that contains the proposed changes. |
| Diff | A view of the changes between two versions or branches. |
| Draft PR | An early PR that is not yet marked ready for normal review. |
| Review | Feedback and a decision from someone inspecting the proposed change. |
| Status check | An automated result such as a test, build or security scan. |
| Branch protection | Repository rules that enforce conditions before changes can enter a protected branch. |
| Merge commit | A commit that joins histories while retaining the branch's commits. |
| Squash merge | A merge method that combines the topic changes into one commit. |
| Rebase and merge | A merge method that replays commits onto the base branch. |
| Head repository | The repository containing the compare branch, often a fork in external contributions. |

## Knowledge check

1. What does a pull request propose?
2. What is the base branch?
3. What is the compare branch?
4. Why is a pull request different from the terminal command git pull?
5. What should a useful PR description explain?
6. When is a draft PR useful?
7. What information can you find in the Checks and Files changed areas?
8. Why should you inspect the diff before requesting review?
9. What are the three common review outcomes?
10. Name two reasons GitHub may prevent a PR from merging.

### Expected answers

1. It proposes merging changes from one branch into another.
2. The branch intended to receive the proposed changes.
3. The branch containing the proposed work.
4. A pull request is a GitHub collaboration proposal; git pull fetches and integrates remote changes into a local branch.
5. The reason for the change, what changed, how it was tested and any relevant risks.
6. When the author wants early feedback before the work is ready for normal review.
7. Checks show automated validation results; Files changed shows the proposed diff.
8. To catch unrelated, accidental or sensitive changes and verify that the PR matches its stated purpose.
9. Approve, request changes or comment.
10. Required approvals may be missing, checks may have failed, or repository rules may not be satisfied.

## Further reading

- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [GitHub Docs — Creating a pull request](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)
- [GitHub Docs — Pull request quickstart](https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart)
- [GitHub Docs — GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [GitHub Docs — Linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
