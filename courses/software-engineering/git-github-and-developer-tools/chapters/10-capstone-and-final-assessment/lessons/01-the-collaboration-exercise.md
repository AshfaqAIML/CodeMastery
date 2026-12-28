---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10-L01
title: "The Collaboration Exercise"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
order: 1
---

# The Collaboration Exercise

![A pull-request collaboration workflow from an issue through a feature branch, review, checks, merge and release tag.](./collaboration-pr-workflow.svg)

## Why This Matters

Knowing Git commands is not the same as being ready to work in a team. A musician can practise scales alone, but playing in an orchestra requires listening, keeping time, reading the same arrangement and responding to other people. Software collaboration works in a similar way. Each developer owns a small part of a shared result, while the team uses a common process to make sure the parts fit together.

In earlier chapters, you learned to create commits, work with branches, connect to remotes, open pull requests, review changes, resolve conflicts, recover mistakes and use a professional toolbelt. This lesson brings those skills together. You will act as a contributor and a reviewer, complete three separate pull requests, resolve at least one conflict safely and prepare a release tag.

The goal is not to create the largest application. The goal is to demonstrate a reliable way to make small, understandable changes in a shared repository.

## Learning Objectives

By the end of this lesson, you should be able to:

- Prepare a shared repository for a small team exercise.
- Turn a written task into a focused branch and a reviewable change.
- Open three pull requests with clear descriptions and evidence.
- Review another person's work using specific, respectful feedback.
- Respond to requested changes without losing earlier work.
- Resolve a merge conflict and verify the result.
- Merge changes according to the target branch and project policy.
- Create and inspect a release tag after the accepted work is integrated.
- Explain what you personally contributed and what you verified.

## Prerequisites and Safety

You should understand the daily Git cycle, branches, remotes, pull requests, code review, conflict resolution, revert, stash and tags. You should also be able to use the terminal and inspect a repository in your editor.

Use a repository created for this exercise or a project where you have explicit permission to contribute. Do not practise on a production repository, a personal project with important uncommitted work, or a project whose maintainers have not invited you. Do not upload private information, passwords, access tokens, customer data or real environment files.

A shared repository is like a shared workshop: permission to enter does not mean permission to change every machine. Follow the project's contribution guide and branch protection rules. If the project has no written process, agree on one before beginning.

## The Project Scenario

Imagine a small project called **Community Pantry Tracker**. It records food items, quantities and the date on which a stock entry was updated. The application is intentionally simple. Your team will contribute three improvements:

1. **PR A — Documentation:** add a clear setup section to the README.
2. **PR B — Validation:** add a small validation rule or test for a quantity field.
3. **PR C — Usability:** improve one message shown when an invalid quantity is entered.

These tasks are examples, not instructions to build a particular programming language or framework. In a project that uses Python, JavaScript, Java or another language, adapt the feature to the existing conventions. Do not introduce a new framework just to complete a small exercise.

The tasks are small enough to review independently. If task C depends on task B, note that dependency and agree on merge order. A pull request should target the branch that is intended to receive the work. In this exercise, all three tasks can target the shared default branch after their prerequisites are available. In a real project, follow the repository's contribution policy.

## The Collaboration Agreement

Before changing files, agree on a few rules. These rules prevent avoidable confusion:

- One task belongs to one branch. Do not mix unrelated features in the same pull request.
- The shared default branch is not a personal workspace. Do not commit directly to it unless the maintainers explicitly require that workflow.
- Pull the latest target branch before creating a feature branch.
- Keep commits small enough that a reviewer can understand them.
- Run the project's required checks before asking for review.
- Explain what changed, why it changed and how it was tested.
- Review the code, not the contributor's personality.
- Do not merge your own pull request when the project requires an independent approval.
- Do not bypass required checks or branch protection to make a demonstration pass.
- Remove a feature branch after merge only when it is no longer needed and the project permits deletion.

A contribution guide may be stored in a file named `CONTRIBUTING.md`. Read it before you work. Also inspect the README, test instructions, issue labels and any code-owner or review rules. A team process is more important than a generic command sequence.

## Understand the Roles

A **contributor** makes a proposed change. A **reviewer** checks whether that change solves the stated problem without creating unacceptable risks. A **maintainer** is responsible for the health and direction of the project. In a small exercise, one learner may play more than one role, but keep the responsibilities separate: do not approve your own work as though an independent review had happened.

A **pull request (PR)** is a proposal to merge a set of commits into another branch. It is also a place to explain the change, discuss alternatives, review code and inspect automated checks. Think of it as a work submission with the work attached, rather than merely a button that combines branches.

A **check** is an automated or human verification step. Examples include a test suite, formatter, linter, type checker, build, accessibility check or review approval. A green check means that a particular check passed; it does not prove the entire application is correct.

## Step 1 — Inspect Before You Start

Clone the exercise repository, or open the existing local clone:

~~~powershell
git clone <repository-url>
cd community-pantry-tracker
git status
git branch --show-current
git remote -v
~~~

The URL is supplied by the project owner. Do not copy a URL from an untrusted message. On Windows PowerShell, the commands above work as written. Git Bash, macOS and Linux use the same Git commands.

The first status check should show a clean working tree. If it does not, stop and understand the existing changes. Do not overwrite another person's work. Check the current branch and remote names, and read the contribution instructions.

Update the target branch before creating the first feature branch:

~~~bash
git switch main
git pull --ff-only origin main
git status
~~~

The branch may not be named `main`. Some projects use `master`, `develop` or another integration branch. Replace `main` only after confirming the project's documented target. The `--ff-only` option asks Git to move the branch forward only when that can happen without creating a merge commit. If it refuses, inspect the history and follow the team's pull policy instead of forcing a result.

## Step 2 — Complete the First Contribution

Choose the documentation task. Create a branch with a name that describes the change:

~~~bash
git switch -c docs/readme-setup
git status
~~~

A branch name is a label for a line of work. The prefix `docs/` tells teammates the broad category; the rest describes the purpose. Other reasonable patterns include `feature/quantity-validation` or `fix/invalid-quantity-message`. Match the project's existing style when it has one.

Open the README and find where a new contributor would learn how to set up the project. Add only the missing information. Do not rewrite unrelated sections. A good setup section identifies supported runtime versions, installation commands, configuration requirements, test commands and known limitations. Never paste a real secret into the README.

Inspect the change:

~~~bash
git status
git diff
git diff --check
~~~

Read the diff as a reviewer would. Does it include only the intended file? Are the commands correct? Do they use placeholders for private configuration? Can a beginner follow them?

Stage the specific file rather than every changed file:

~~~bash
git add README.md
git diff --staged
~~~

The staged diff is the content that would enter the next commit. If an unrelated file appears, unstage it and investigate:

~~~bash
git restore --staged <path>
~~~

After checking the staged changes, commit with a message that describes the change:

~~~bash
git commit -m "docs: explain local project setup"
git status
git log -1 --oneline
~~~

Push the branch:

~~~bash
git push -u origin docs/readme-setup
~~~

Open a pull request against the agreed target branch. Its title should be precise. Its description should contain:

- **Problem:** What was unclear or missing?
- **Change:** What did you add or modify?
- **Verification:** What did you read, run or test?
- **Risk or limitation:** What should a reviewer pay attention to?

A useful description might say: “Adds local setup instructions covering the supported runtime, dependency installation and test command. I checked every command against the current project configuration. No application code was changed.”

Do not say that tests passed if you did not run them. If a test could not be run, explain why. A truthful limitation is more useful than an invented success.

## Step 3 — Review Another Person's Pull Request

Before you review, read the issue or task that the PR claims to solve. Then inspect the full diff. A good review asks:

1. Does the change solve the stated problem?
2. Is the approach consistent with the rest of the project?
3. Is there a failure case that has not been handled?
4. Are tests or documentation needed?
5. Could the change expose private information or break an existing user workflow?
6. Is the change small and understandable enough to maintain?

Separate a blocking problem from a suggestion. A blocking comment identifies a defect or missing requirement that should be fixed before merge. A suggestion offers an alternative or improvement that may not be essential. Explain the reason, and point to the smallest relevant piece of code.

For example, “This condition accepts a negative quantity, which the task says must be rejected. Could you add a test for -1 and handle that case?” is more useful than “This is wrong.” The first statement explains the observed behavior, connects it to the requirement and proposes a way to verify the correction.

A reviewer should not ask for unrelated rewrites simply because they prefer a different style. If the project has a formatter or style guide, use it as the shared standard.

Submit the review using the decision that matches your findings. Approve only when the change meets the required standard. Request changes when a blocking problem remains. Leave a comment when you have a question or non-blocking suggestion. Approval is not a personal compliment; it is a statement about the change.

## Step 4 — Respond to Feedback

Suppose the reviewer finds that the setup instructions omit a required configuration variable. Do not argue that the reviewer should have guessed it. Confirm the requirement, update the branch and explain the correction.

~~~bash
git switch docs/readme-setup
git status
# Edit README.md in your editor.
git diff
git add README.md
git diff --staged
git commit -m "docs: clarify required configuration"
git push
~~~

A push to the same branch normally updates the existing pull request automatically. Re-read the new diff and respond to the review comment. A short reply can say what changed and where it can be checked. Do not mark a conversation resolved unless the project's process allows you to do so and the concern has actually been addressed.

Some teams prefer one commit per revision; others prefer a clean, squashed history. Do not rewrite or force-push a branch while another person is actively reviewing it unless the team has agreed on that process. The reviewer needs to know which version they are looking at.

## Step 5 — Complete the Second and Third Contributions

Repeat the same controlled process for validation and the usability message. Give each task its own branch:

~~~bash
git switch main
git pull --ff-only origin main
git switch -c feature/quantity-validation
~~~

Implement a focused validation rule and add or update a test. A useful test checks normal input, the smallest allowed value, an invalid negative value and a non-numeric value if that is relevant to the project. Follow its language and test framework. Run the narrow test first, then the broader required suite.

~~~bash
git status
git diff
git diff --check
# Run the project's documented test command here.
git add <specific-files>
git diff --staged
git commit -m "feat: validate pantry quantities"
git push -u origin feature/quantity-validation
~~~

Open the second PR and request an independent review. For the third task, refresh the target branch again before creating the new feature branch:

~~~bash
git switch main
git pull --ff-only origin main
git switch -c fix/invalid-quantity-message
~~~

Improve the message so that a user understands what value is allowed and how to correct the input. Do not expose internal stack traces or private configuration to an ordinary user. Add a test if the project has a suitable test layer.

A separate branch does not automatically make work independent. If the third task relies on the second PR, either wait until the validation change is merged or deliberately use a documented stacked-PR approach. A stacked PR targets another feature branch and must be merged in dependency order. Do not accidentally compare the same commits against the default branch and create a confusing oversized diff.

## Step 6 — Resolve a Conflict as a Team

A conflict occurs when Git cannot decide how to combine two sets of changes automatically. It is not proof that Git is broken. It means a person must decide what the final content should be.

Imagine that your branch and another accepted change both edited the same README paragraph. Before resolving it, update your understanding of the target branch and read the conflict carefully.

~~~bash
git fetch origin
git status
git switch docs/readme-setup
git merge origin/main
~~~

Use the project's real target branch if it is not `main`. Git may mark a file as conflicted. Open it in the editor. Conflict markers show competing sections, but they are not the final answer. Read both versions and create one correct result that preserves the required information.

After editing:

~~~bash
git diff
git diff --check
git status
~~~

Run the relevant checks. Stage only the resolved files and complete the merge according to the team's policy:

~~~bash
git add README.md
git status
git commit
git push
~~~

If you are resolving the conflict in the GitHub interface, follow the repository's policy and verify the result afterwards. Do not choose “accept current” or “accept incoming” blindly. Those buttons choose a side; they do not understand the requirement.

Tell the other contributor what was reconciled. If the changes express different requirements rather than merely overlapping text, ask the task owner to decide. A conflict is sometimes a product decision disguised as a text problem.

## Step 7 — Merge and Prepare a Release

Before merge, verify that the required approvals and checks are complete, the PR points to the correct target, the diff contains only the intended change and no unresolved conversation remains under the team's policy. Confirm that the project owner or required maintainer performs the merge when necessary.

After the three accepted changes are integrated, refresh the local target branch:

~~~bash
git switch main
git pull --ff-only origin main
git status
git log --oneline --decorate -8
~~~

Run the project's documented verification command on the integrated result. A test that passed on an individual feature branch may fail when all changes are combined. The integrated branch is the version you are preparing to release.

A Git tag is a named marker for a specific commit. Tags make it easier to identify a release without relying on a moving branch name. For a practice release, use an agreed example such as `v0.1.0` only if the project has agreed on that version:

~~~bash
git tag -a v0.1.0 -m "Practice release 0.1.0"
git show v0.1.0
git push origin v0.1.0
git tag --list
~~~

Do not create a real production release just to complete the lesson. Use a practice repository or follow the maintainer's release process. A tag does not itself deploy software, publish a package or guarantee that the release is safe. It marks a commit; other release systems may respond to that tag.

## A Second Scenario: Contributing to an Existing Project

In a public project, you may not have permission to push a branch to the original repository. The normal contribution path may use a fork:

1. Create a fork under your account using the project's documented process.
2. Clone your fork and add the original project as an upstream remote.
3. Create a feature branch from the correct upstream target.
4. Make and test a focused change.
5. Push to your fork and open a PR from your branch to the original project.
6. Respond to review feedback and keep your branch updated according to maintainer instructions.

The exact remote names are conventions, not magic. Check them with `git remote -v`. A common arrangement names your fork `origin` and the original project `upstream`. Do not assume these names without checking.

## Practical Capstone Activity

Complete the following exercise in a sandbox project with a partner or a second GitHub account.

**Part A — Prepare the project**
- Create or select a repository containing a README and a small program or sample data model.
- Agree on the target branch, branch naming convention, required checks and review rules.
- Make sure each participant has a clean local working tree.
- Write three small task descriptions with acceptance criteria.

**Part B — Submit the changes**
- Complete one documentation PR.
- Complete one code or configuration PR with a test.
- Complete one user-facing improvement PR.
- Use a separate branch for each independent task.
- Write accurate PR descriptions and request reviews.

**Part C — Review and integrate**
- Review at least two changes written by someone else.
- Give at least one specific, evidence-based comment.
- Respond to at least one requested change.
- Resolve one conflict without discarding either required contribution.
- Merge only after the agreed checks and approvals are complete.

**Part D — Close the release**
- Verify the integrated target branch.
- Add a practice release tag if the project owner approves.
- Write a short release note listing the three accepted changes.
- Record the commit identifier associated with the tag.

Your evidence folder should contain links to the three PRs, the review comments, a screenshot or transcript of the passing checks, the conflict-resolution explanation and the tag details. Remove or redact account identifiers and private information before sharing the evidence.

## Answer Guidance and Expected Result

A successful exercise has three focused pull requests, not one large PR containing unrelated work. Each PR explains its purpose, changed files and verification. At least one independent reviewer has examined the work. Feedback is answered with a concrete update or an explained decision. The conflict result contains the information required by both contributions, and the integrated branch passes the checks required by the project.

A typical final sequence might be:

~~~text
Issue or task
    |
    v
Feature branch -> focused commit(s) -> push
    |                              |
    +------------------------------+
                   |
                   v
            Pull request
                   |
          automated checks
                   |
             peer review
                   |
          update or approval
                   |
          merge to target
                   |
        verify integrated state
                   |
             release tag
~~~

Your commit graph may differ from another team's graph because merge strategy varies. A merge commit, squash merge or rebase merge can all be valid when used according to a consistent project policy. The important result is a history that reviewers can understand and maintainers can trust.

If you cannot obtain a second reviewer, use a second account or ask an instructor to perform the review. Self-review is useful, but it is not equivalent to independent review. If you cannot create a release tag because the project restricts releases, document the exact commit that would be tagged and explain the restriction.

## Common Mistakes

- **Committing directly to the shared branch:** create a feature branch unless the project explicitly requires another workflow.
- **Combining unrelated work:** split independent tasks into separate PRs so each can be reviewed and reverted independently.
- **Opening a PR with no explanation:** provide the problem, the change, verification performed and any limitation.
- **Claiming tests passed without running them:** record what you actually ran and the result.
- **Reviewing only the title:** inspect the diff, acceptance criteria and test evidence.
- **Writing personal or vague review comments:** describe the behavior, risk and expected correction.
- **Resolving conflicts by accepting one side:** understand both changes and produce a valid combined result.
- **Merging before checks finish:** wait for the required review and automation.
- **Assuming a tag deploys software:** a tag marks a commit; deployment is a separate process.
- **Using a stacked PR without explaining its dependency:** make the base branch and merge order explicit.
- **Sharing secrets in PR screenshots or logs:** redact them, and rotate a credential if it has been exposed.

## Summary

Team collaboration is a repeatable process: understand the task, inspect the repository, create a focused branch, make a small change, inspect and test it, ask for review, respond to feedback and merge according to policy. A pull request is both a technical proposal and a communication record. Reviews should be specific and respectful. Conflicts require a deliberate decision, not a blind button click. A release tag identifies a commit but does not replace tests or deployment.

The capstone is complete when you can show three accepted contributions, useful independent reviews, a verified conflict resolution and an understandable release record.

## Key Terminology

- **Contributor:** a person who proposes a change to a project.
- **Reviewer:** a person who checks a proposed change for correctness, clarity and risk.
- **Maintainer:** a person responsible for project direction and repository health.
- **Pull request:** a proposal to merge commits from one branch into another, with discussion and review.
- **Acceptance criteria:** observable conditions that define when a task is complete.
- **Check:** an automated or manual verification step.
- **Branch protection:** repository rules that restrict changes to important branches.
- **Stacked pull request:** a PR that depends on another unmerged branch or PR.
- **Conflict:** overlapping changes that Git cannot safely combine without a human decision.
- **Release tag:** a named marker attached to a particular commit.
- **Fork:** a separate copy of a repository under another account or organisation.
- **Upstream remote:** a remote that points to the original repository from which a fork was made.

## Knowledge Check

1. Why should a team create one branch per independent task?
2. What information belongs in a useful pull-request description?
3. Why does a green automated check not prove that a change is perfect?
4. When should a reviewer request changes rather than approve?
5. What should you do before resolving a conflict?
6. Why must a contributor inspect the integrated branch after several PRs are merged?
7. What does a Git release tag identify, and what does it not do?
8. When can a stacked PR be useful, and what must be clear to reviewers?

### Suggested Answers

1. It keeps changes focused and makes each proposal easier to review, test, discuss and revert.
2. The problem, the change, verification performed and any known limitation or risk.
3. A check covers only the behavior it was designed to test; other defects may remain.
4. When a blocking requirement, correctness issue, security concern or important missing test remains.
5. Inspect the current state and both versions, understand the task and decide what the final content should preserve.
6. Interactions between separately passing changes can create failures in the combined result.
7. It names a particular commit. It does not run tests, publish packages or deploy by itself.
8. It is useful when one change depends on another; the base branch and merge order must be explicit.

## Further Reading

- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [GitHub Docs — Reviewing proposed changes](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests)
- [GitHub Docs — About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Docs — Fork a repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo)
- [Pro Git — Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows)
- [Git documentation — git tag](https://git-scm.com/docs/git-tag)
