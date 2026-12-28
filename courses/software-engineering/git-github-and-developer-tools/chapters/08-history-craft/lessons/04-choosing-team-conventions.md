---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08-L04
title: "Choosing Team Conventions"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 45
order: 4
tags: "git-workflow,team-conventions,merge-policy,commit-messages,branch-policy"
---

# Choosing Team Conventions

## Why this matters

Imagine five people working on the same project. One person writes long commit messages, another writes one-word messages, a third rebases every branch, and a fourth never rebases. One person names branches by date while another uses ticket numbers. Each person may have a reason, but the team's history becomes difficult to understand.

A **team convention** is an agreed rule for how people work together. It reduces repeated debates and makes the repository more predictable. Git provides several valid ways to work; a team chooses the combination that fits its project and records the decision so that every contributor can follow it.

History conventions are not about making every repository look identical. They are about making the team's choices explicit: how branches are named, how commits are written, how PRs are merged, when rebasing is allowed, how releases are tagged and who can change protected branches.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a team needs written Git workflow conventions.
- Compare merge-commit, squash-merge and rebase-merge policies.
- Define rules for private and shared branch history.
- Propose consistent branch names and commit-message styles.
- Define a release-tag and versioning policy.
- Describe branch protection and required review/check conditions.
- Write a short team policy with reasons, exceptions and ownership.
- Review conventions periodically rather than treating preferences as universal laws.

## Prerequisites

You should understand Git branches, merging, safe rebasing, interactive rebase and tags from Chapters 4 and 8. You should have completed the earlier lessons in this chapter.

## Why teams write conventions

A convention is like a road rule. The point is not that every road must look the same; the point is that people sharing the road can predict one another's actions.

Written Git conventions help a team:

- Make commit history easier to scan.
- Understand the purpose of a branch or pull request.
- Reduce accidental rewriting of shared history.
- Make releases reproducible and traceable.
- Apply review and testing requirements consistently.
- Onboard new contributors without explaining the same local preferences repeatedly.

A convention should answer a real team question. If it adds ceremony without reducing confusion or risk, reconsider it.

![A team Git policy records decisions about naming, merge strategy, shared-history safety, branch protections and releases.](./team-convention-decision-matrix.svg)

## Decide how pull requests enter the base branch

GitHub and other hosting services can offer several merge strategies. Each produces a different history shape. A team should choose which strategies are allowed and when each is appropriate.

### Merge commit

A merge commit joins two lines of history and records the integration point.

Advantages:

- Preserves the individual commits made on the topic branch.
- Shows where parallel lines of work were joined.
- Can preserve context about how a feature was developed.

Trade-offs:

- The history may contain many merge commits.
- A long-lived branch can create a more complex graph.
- Low-value or temporary commits may remain visible unless the branch is cleaned first.

### Squash merge

A squash merge combines the topic branch's changes into one commit on the base branch.

Advantages:

- Keeps the base branch's history compact.
- Gives the merged work one summary commit.
- Does not require every topic-branch commit to be meaningful.

Trade-offs:

- The original individual commit sequence is not preserved as separate commits on the base branch.
- The squash message must explain the combined change.
- Projects may need a separate record of detailed development discussion, which usually lives in the PR.

### Rebase merge

A rebase merge replays the topic commits onto the base branch to create a linear history.

Advantages:

- Preserves individual topic commits in a linear sequence.
- Avoids a merge commit for that integration.
- Can make the history easy to follow when topic commits are already well organised.

Trade-offs:

- Commit identities may change.
- The method relies on a carefully managed commit sequence.
- The project must understand how the hosting platform performs the operation and which review rules apply.

A simplified comparison:

| Strategy | Typical result on the base branch | Useful when |
|---|---|---|
| Merge commit | Original commits plus a merge commit | Preserving integration structure matters. |
| Squash merge | One combined commit | A PR should appear as one coherent unit. |
| Rebase merge | Topic commits replayed in a linear sequence | Individual commits are meaningful and linear history is preferred. |

There is no universal best strategy. A small open-source project may prefer squash merge for simple PRs. A team that values the complete branch graph may prefer merge commits. A team with carefully maintained, independently useful commits may allow rebase merge.

Pick a policy, explain why it fits and keep it consistent enough that contributors know what to expect.

## Define a rule for rewriting history

A team policy should state clearly which commits may be rewritten.

A conservative default is:

- Contributors may amend, squash, reorder or rebase commits on their own unpublished topic branches.
- Contributors must not rewrite the main or other shared branches.
- A pushed topic branch may be rewritten only when its owner controls it and the project permits it.
- If another person has based work on a branch, coordinate before rewriting it.
- Use normal pushes when possible. Use `--force-with-lease`) only for an explicitly permitted rewrite of a branch you control.
- Never use plain force-push to bypass a rejected push or overwrite another person's work.

This rule should be visible in the contribution guide. It protects the team from treating a personal preference for linear history as permission to rewrite shared work.

## Choose branch naming rules

Branch names help contributors recognise the work at a glance. A project might adopt:

~~~text
feature/short-description
fix/short-description
docs/short-description
chore/short-description
release/1.4
~~~

Another team may prefer issue numbers:

~~~text
feature/142-attendance-export
fix/209-empty-search
~~~

Both approaches can work. Choose a predictable format and document any restrictions. Avoid including personal details, confidential customer names or secrets in branch names because they may appear in logs, pull requests and remote interfaces.

A branch name should be:

- Short enough to read.
- Specific enough to identify the task.
- Consistent with the team's categories.
- Free of sensitive information.

Do not change an established naming scheme for one person's preference without considering existing automation and documentation.

## Set commit-message conventions

Commit messages should help a future reader understand the change. A simple policy can ask for:

- An imperative, specific subject line.
- A reasonable length, so it is readable in common Git tools.
- A body when the reason or trade-off needs explanation.
- A reference to an issue when the project uses issue tracking.
- No credentials, secrets or confidential content.

A project may adopt Conventional Commits, where messages use a structured prefix such as:

~~~text
feat: add attendance export
fix: handle empty search queries
docs: explain local database setup
refactor: extract date formatting helper
test: cover expired reset links
~~~

A Conventional Commit commonly follows the form `type(scope`): description), with optional body and footer. Projects may use the format to automate changelogs or release decisions.

Conventional Commits are a convention, not a requirement built into Git. If the team does not need automated parsing, a simpler clear-message policy may be enough. Do not adopt a complex message format unless the project will maintain and enforce it consistently.

## Decide on rebasing and updating branches

A written workflow should explain how contributors update their topic branches when the base branch advances.

For example:

- Use `git fetch`) before comparing with the remote.
- Rebase private topic branches onto the latest main when a linear topic history is desired.
- Merge main into a long-running shared branch when preserving the existing commits is more important.
- Explain what to do if a rebase conflicts.
- State whether contributors may force-push their own topic branch and under what conditions.
- Keep pull requests pointed at the intended base branch.

The rule should describe the team's actual working style. Do not require rebasing if most contributors are unfamiliar with safe history rewriting and the project gets no benefit from it.

## Define the release and tag policy

A release policy should specify:

- Which branch or commit is eligible for release.
- Who approves a release.
- Whether annotated or signed tags are required.
- How tag names are formatted.
- Which versioning scheme is used.
- What release notes must include.
- Whether published tags are immutable under the team's policy.
- How hotfixes are tagged and related to previous releases.

For example:

~~~text
Stable releases use annotated tags named vMAJOR.MINOR.PATCH.
Release tags are created only from an approved commit on main.
Published version tags are not moved or reused.
Pre-release builds use a documented suffix such as -rc.1.
~~~

This is an example policy, not a rule that every project must follow. If the software uses a different versioning scheme, write down how it works and how users can interpret compatibility changes.

## Use repository protections to support the policy

A written policy is easier to follow when the repository makes the important requirements visible and, where appropriate, enforceable.

Depending on the hosting platform and repository plan, maintainers can configure branch protection or repository rules to require conditions such as:

- Pull requests instead of direct pushes to a protected branch.
- One or more approving reviews.
- Required automated status checks.
- Resolved review conversations.
- Restrictions on who can push or bypass requirements.
- Restrictions on force-push and branch deletion.

A rule should match the real risk of the project. Requiring several approvals for every typo fix may slow a tiny team unnecessarily. Allowing unrestricted direct pushes to a critical production branch may be too risky. The team should agree on appropriate controls.

## Write conventions as a decision record

A useful convention document explains both the decision and its reason. For example:

**Decision:** Use squash merge for ordinary feature pull requests.

**Reason:** Each PR is treated as one reviewed unit of work, and the discussion and checks remain available on the PR.

**Exceptions:** Large changes that need meaningful individual commits may use merge commit after maintainer approval.

**Safety rule:** No contributor may rewrite main or another person's branch without explicit coordination.

**Review date:** Revisit the policy when the release process or team size changes.

A decision record avoids endless discussion. It also gives new contributors a way to understand why the team chose one workflow over another.

## A complete example team policy

A small team could adopt the following starter policy and adjust it to its project:

~~~markdown
# Git Workflow Policy

## Branches
- Protect main.
- Create one topic branch per coherent task.
- Use feature/, fix/, docs/ or chore/ prefixes.

## Commits
- Use clear imperative subject lines.
- Explain non-obvious decisions in the commit body.
- Do not include secrets or personal data.

## Pull requests
- Every behaviour change is proposed through a pull request.
- Explain why, what changed and how it was tested.
- Include relevant tests and documentation.

## History
- Developers may rewrite their own unpublished topic commits.
- Do not rewrite main or branches used by teammates.
- Use --force-with-lease only for an explicitly permitted rewrite.

## Merging
- Use squash merge for ordinary feature pull requests.
- Use merge commits when preserving a meaningful branch history is important.
- The maintainer records any exception in the PR.

## Releases
- Create annotated version tags from approved commits.
- Follow the project's documented versioning scheme.
- Do not move or reuse a published release tag.
- Include a summary of changes and known limitations.
~~~

This is a template for discussion, not an automatic prescription. A team should remove rules that do not fit its work and add rules for its own build, security and release requirements.

## Worked example: choose a policy for a small team

A team of four developers maintains a web application. It has a protected main branch, short-lived topic branches, a test workflow and monthly releases.

The team has three options:

**Option A — Always merge commits**

This preserves the full branch structure. It is useful when the individual branch history and integration points are important to the team. It may also leave many small fix-up commits in the base history.

**Option B — Always squash merge**

Each PR becomes one commit on main. This makes the main history compact, provided PR titles and descriptions are meaningful. The team must accept that individual topic commits will not remain separate on main.

**Option C — Allow either without a rule**

This gives contributors flexibility, but results may be inconsistent. Future maintainers need to understand why the same type of work appears in different history shapes.

A reasonable decision might be B for routine changes, with an exception for a complex contribution whose individual commits are meaningful. The team should document that exception and keep the protected-branch rules consistent.

## Practical exercise: write a team history policy

Imagine a project with six contributors, a protected main branch and a public API. Write a one-page policy that covers:

1. Branch naming.
2. Commit-message format.
3. Pull-request requirements and review approvals.
4. Whether ordinary PRs use merge, squash or rebase merge.
5. Which branches may be rebased or force-pushed.
6. Version-numbering and tag style.
7. Who is allowed to create or approve a release.
8. How and when the policy will be reviewed.

Explain the reason for at least three decisions. Identify one exception and describe who can approve it.

### Answer guidance

A strong policy is short, actionable and consistent. It should protect main, require PRs and relevant checks, state how review approvals work, define a default merge strategy and explain the rule for rewriting private versus shared history. It should also identify a release owner and use one documented tag/version scheme.

There is no single correct merge strategy. The quality of the answer depends on whether the choices fit the project and whether contributors can understand and follow them. A policy that says "use good Git practices" without explaining the actual process is not sufficiently actionable.

## Common mistakes

- **Treating one merge strategy as universally best.** Each strategy has trade-offs; choose according to the project's needs.
- **Leaving history rewriting rules unstated.** Contributors need to know which branches are private and which are protected.
- **Creating a long policy full of vague statements.** Write concrete actions and responsibilities.
- **Adopting Conventional Commits without a reason.** Use structured messages when they provide value, such as automated changelog generation.
- **Using branch names that contain private details.** Names may appear in public interfaces and logs.
- **Changing tag names after release.** Published tags should identify a stable version.
- **Documenting rules but not configuring protections.** Use repository controls where practical and appropriate.
- **Making every small change require excessive process.** Match controls to project risk and team capacity.
- **Never reviewing old conventions.** Team size, tooling and release needs can change.

## Summary

Team conventions make Git history predictable. A team should agree how it names branches, writes commits, merges pull requests, updates topic branches, handles shared history and marks releases.

Merge commit, squash merge and rebase merge all have valid uses. The important thing is to choose a default, explain why, define exceptions and protect shared branches. A short written decision record backed by repository settings is more useful than an unwritten list of preferences.

## Key terminology

| Term | Meaning |
|---|---|
| Team convention | An agreed rule for how contributors work in a repository. |
| Merge strategy | The method used to integrate a topic branch into the base branch. |
| Merge commit | A commit that joins two lines of history. |
| Squash merge | A method that combines a topic branch's changes into one commit on the base branch. |
| Rebase merge | A method that replays topic commits onto the base branch to produce linear history. |
| Conventional Commits | A structured commit-message convention such as `feat:` or `fix:`. |
| Branch protection | Rules that require particular conditions before a branch can be changed. |
| Required status check | An automated result that must pass before a protected change can merge. |
| Release policy | The agreed process for approving, tagging and publishing a version. |
| Decision record | A short document that captures a choice, its reason and any exceptions. |
| Exception | An explicitly allowed departure from the usual team rule. |
| Maintainer | A person responsible for maintaining project standards and managing contributions. |

## Knowledge check

1. Why does a team need Git conventions?
2. What is one advantage of a merge commit?
3. What is one trade-off of squash merge?
4. When might rebase merge be useful?
5. What should a team policy say about rewriting main?
6. What is the purpose of branch naming rules?
7. What is Conventional Commits?
8. Name three release-policy decisions a team should document.
9. How can branch protection support team conventions?
10. Why should a policy include reasons and exceptions?

### Expected answers

1. To make the workflow predictable, reduce repeated debate and protect shared history.
2. It preserves the branch commits and records the integration point.
3. Individual branch commits are not retained as separate commits on the base branch.
4. When the team wants a linear history and the topic commits are meaningful.
5. Main should not be rewritten casually; changes should follow protected-branch and team coordination rules.
6. To make branches recognisable and easier to organise.
7. A structured commit-message format such as `feat(scope`): description).
8. Tag format, versioning scheme, release approval, eligible release branch, signing requirements or release notes.
9. It can require PRs, approvals, tests and restrict direct pushes or force-pushes.
10. Reasons help maintainers understand the choice; exceptions clarify when another workflow is allowed.

## Further reading

- [GitHub Docs — About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Docs — About merge methods on GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- [Git documentation — git rebase](https://git-scm.com/docs/git-rebase)
- [Git documentation — git tag](https://git-scm.com/docs/git-tag)
- [GitHub Docs — About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
