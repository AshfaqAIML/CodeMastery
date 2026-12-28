---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06-L04
title: "Keeping Changes Small"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 35
order: 4
tags: "small-pull-requests,scope,change-management,stacked-pull-requests,reviewability"
---

# Keeping Changes Small

## Why this matters

Imagine reviewing a document that changes one sentence. You can understand the change quickly. Now imagine being asked to review a document where the author rewrote every chapter, changed the formatting, added new sections and replaced the references at the same time. Even if the work is good, it is much harder to identify what matters.

A software change has the same problem. A **small pull request** is a proposal focused on one coherent outcome, with a scope that a reviewer can understand and verify. Small does not mean unimportant. A small change can fix a serious defect; a large feature can still be divided into reviewable parts.

The previous lesson explained how review quality depends on understanding the goal and inspecting the diff carefully. This lesson focuses on designing the work so that a reviewer can actually do that.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why focused changes are easier to review and safer to merge.
- Define a clear boundary for a branch and pull request.
- Separate unrelated features, refactoring, formatting and maintenance work.
- Break a larger feature into coherent, testable slices.
- Use dependent or stacked pull requests when work genuinely depends on earlier changes.
- Avoid both oversized PRs and artificial fragmentation.
- Keep tests, documentation and migration information with the changes they explain.

## Prerequisites

You should understand branches, commits, pull requests and code review from the previous lessons. You do not need a specific maximum line count to apply this lesson.

## What does "small" actually mean?

A change is reviewable when a reviewer can understand:

1. The problem it solves.
2. The behaviour it changes.
3. The important files and decisions.
4. The evidence that it works.
5. The risks and boundaries.

There is no universal rule such as "every PR must contain fewer than 200 lines". A 20-line database permission change can be more sensitive than a 500-line generated file update. A safe size depends on the subject, the complexity, the team's knowledge and the available tests.

Think about **cognitive load**: the amount of information a person must hold in their mind to understand a task. A focused PR reduces that load by keeping the reasoning connected. It does not remove the need to read carefully.

![A large feature is divided into cohesive reviewable work units, while dependent pull requests are stacked on the branch that provides their prerequisites.](./keeping-change-small-scope.svg)

## Define the boundary before you code

Before creating a branch, write one sentence that describes the intended outcome.

Examples:

- "Make catalogue search ignore letter case."
- "Add an export option for attendance summaries."
- "Document how developers configure the local test database."

If you cannot describe the change in one clear sentence, the scope may contain several different outcomes. Break the work down or discuss the boundary with the team before you begin.

A good boundary is about a meaningful behaviour or a coherent supporting change, not merely a directory or a fixed number of files.

### Keep unrelated work separate

A common way to make a PR difficult to review is to mix independent changes:

- Fix a search bug.
- Rename unrelated components.
- Reformat the whole codebase.
- Upgrade a dependency.
- Rewrite the deployment configuration.

Each item may be reasonable on its own, but together they obscure the purpose and increase the number of decisions a reviewer must make.

Separate them when they can safely stand alone. If a refactor is required to make the bug fix possible, explain the connection and keep the refactor as narrow as practical.

### Separate refactoring from behaviour changes

A **refactor** changes the internal structure of code without intending to change its externally visible behaviour.

A behaviour change and a broad refactor in the same PR can be hard to reason about. If both happen together, a reviewer may struggle to tell whether an unexpected result comes from the new feature or from the structural rewrite.

A useful approach is:

1. Make a narrow preparatory refactor, if it is independently safe and useful.
2. Review and merge it.
3. Implement the behaviour change on top of the accepted code.
4. Include tests that demonstrate the new behaviour.

This is not an absolute rule. Sometimes the refactor is inseparable from the feature. In that case, make the relationship explicit in the PR description and keep the changed area focused.

## Split large features into vertical slices

A **vertical slice** is a small piece of a feature that crosses the necessary layers and provides a meaningful outcome. Instead of finishing every database change, then every API change, then every interface change in one huge proposal, create an end-to-end slice that can be tested and understood.

Suppose you are adding attendance export to a school dashboard. One possible sequence is:

**Slice 1 — Define the export format**

- Agree on the required columns and data rules.
- Add a small, documented example or contract.
- Add tests that validate the format.

**Slice 2 — Generate the export data**

- Implement the server-side generation for the agreed format.
- Enforce the user's permission to access the class data.
- Test empty classes, larger classes and unauthorised access.

**Slice 3 — Connect the user interface**

- Add the export action.
- Handle loading and error states.
- Explain the download to the user.
- Add a practical test for the user flow.

Each slice has a purpose, evidence and a review boundary. The slices can be separate PRs when they can be reviewed and merged in order. If they cannot safely exist independently, combine the dependent work into a single PR or use a carefully planned stack.

## Keep tests and documentation close to the change

When a PR changes behaviour, the tests that verify that behaviour usually belong in the same PR. Otherwise, the code may be merged without the evidence that explains its intended result.

Documentation belongs with the change when the change makes existing instructions inaccurate or introduces a new user-facing workflow. Examples include:

- Updating command-line help when an option changes.
- Updating API documentation when a response format changes.
- Adding a migration note when a database schema changes.
- Explaining a new configuration variable.
- Updating release or operator instructions when deployment steps change.

Do not add unrelated documentation simply to make the PR appear comprehensive. Keep the supporting material tied to the outcome.

### Database changes and migrations

A database migration can be more sensitive than an ordinary code change because it may affect existing records and deployed application versions.

When a PR includes a migration, explain:

- What schema or data changes.
- Whether existing data is preserved.
- Whether the application can operate during a staged rollout.
- Whether the migration can be safely repeated or rolled back.
- What steps an operator must perform.

The exact policy depends on the framework and deployment process. Do not assume that a migration is safe merely because it works against an empty local database.

## Use stacked pull requests when work depends on earlier work

Sometimes one change genuinely requires another change to exist first. **Stacked pull requests** are a sequence of small, dependent PRs where each later PR targets the branch of the earlier PR beneath it.

Example:

- PR A adds the API field and targets main.
- PR B uses that field in the service layer and targets PR A's branch.
- PR C connects the interface and targets PR B's branch.

This allows each layer to be discussed separately. The dependency is explicit: PR B is not independent of PR A, and PR C is not independent of PR B.

When creating a stacked PR, select its base carefully. If PR B targets PR A's branch, GitHub's comparison shows the work introduced by PR B relative to that branch. If you mistakenly target main, the PR may include the changes from PR A as well, making the diff appear much larger.

When the lower PR merges, the next PR's base may need to be changed to main or to the new target branch. Review the base and compare branches after each merge. Do not merge a dependent PR before its prerequisite is accepted.

Stacking is useful when the pieces are independently understandable but depend on one another. It is not required for every multi-step task. If the stack becomes difficult to maintain or the intermediate states cannot be tested safely, a single focused PR may be better.

## Avoid artificial fragmentation

Small PRs are not automatically good PRs. Splitting a single tiny change into many proposals can create unnecessary review overhead.

Avoid creating separate PRs when:

- The changes have no useful meaning independently.
- The first proposal leaves the project broken or unusable.
- The later PR is only a mechanical continuation with no separate review value.
- A single reviewer must repeatedly reconstruct the same context.
- The sequence creates more coordination work than it removes.

Do not separate tests from the code they validate merely to reduce the line count. Do not create a documentation-only PR that describes a feature which does not yet exist unless the document is explicitly an approved preparatory change.

The goal is the smallest **coherent** unit, not the smallest possible unit.

## Manage generated files and broad formatting changes

Generated files can make a diff large even when the actual source change is small. Follow the repository's policy about whether generated output should be committed.

When generated files are required:

- Explain which source change produced them.
- Avoid hand-editing generated output if the project expects it to be recreated.
- Confirm that the generated files match the source.
- Help reviewers distinguish meaningful changes from generated noise.

Large formatting-only changes should usually be separate from behaviour changes. A repository-wide formatter run can hide the important logic in a feature PR. Use the project's formatter and keep formatting changes limited to the files required.

## A practical way to plan a PR

Before you begin, answer these questions:

1. What single outcome should the PR deliver?
2. Which files or components are necessary?
3. What tests would demonstrate success and failure?
4. Which documentation or migration notes must change?
5. Does the work depend on another branch or PR?
6. What is explicitly outside this PR's scope?

During implementation:

1. Create a branch from the correct base.
2. Make a coherent change.
3. Add tests and supporting documentation.
4. Inspect the diff after each meaningful stage.
5. Remove unrelated files and accidental changes.
6. Write the PR description while the reasoning is still fresh.
7. Ask for review when the proposal is understandable and testable.

If the scope grows, pause and decide whether the new work is required for the stated outcome. Record a follow-up issue for separate work rather than silently expanding the PR.

## Worked example: split a dashboard feature

A proposed PR changes 18 files and includes a database migration, API endpoint, export interface, unrelated colour updates, a dependency upgrade and a full formatting pass.

The team wants an attendance export feature.

A clearer plan could be:

- **PR A — Define and test export format:** document the columns and add format tests.
- **PR B — Add the server-side export endpoint:** include permission checks, data generation and endpoint tests. If it depends on PR A's contract, base it on PR A.
- **PR C — Add the dashboard action:** integrate with the endpoint and include loading, success and error states. Base it on PR B if the endpoint is not yet merged.
- **Separate maintenance PR — Upgrade the dependency:** explain why it is needed and validate it independently.
- **Separate cleanup PR — Apply broad formatting:** do this only if the project needs it and the team agrees on the scope.
- **Colour updates:** leave them out unless they are part of the export workflow.

This plan makes the feature's dependency order visible. It does not guarantee that six separate PRs are always better; the team may combine the contract and endpoint when they are too tightly connected to review independently.

## Practical exercise: divide a mixed change

You receive a proposed change containing all of the following:

- A bug fix for incorrect totals.
- A new report export feature.
- A rename of an unrelated folder.
- A dependency upgrade required by the export library.
- Tests for the total calculation.
- A database migration for the export feature.
- A documentation update explaining the export option.
- A repository-wide formatting change.

Create a plan that identifies:

1. The smallest coherent PR for the total bug.
2. The logical PR or PR stack for the export feature.
3. Changes that should be removed from the feature proposal.
4. Which tests and documentation should stay with their related changes.
5. Any migration or deployment risk the PR description should explain.

Then draw a branch diagram showing the base branch for each proposal.

### Answer guidance

A sensible plan puts the total bug and its regression tests together in a focused PR. The export feature may be one PR or a short stack depending on the dependency boundaries. The dependency upgrade may be included with the export if it is inseparable and limited, or isolated if it is independently reviewable. The export migration belongs with the feature work it supports and needs a clear explanation of its data and rollout implications. The unrelated folder rename and repository-wide formatting change should normally be removed or handled separately.

The documentation for the export belongs with the feature PR that makes the workflow available, unless it is explicitly a preparatory contract. The final plan should keep every PR coherent and testable, not simply distribute files into equal-sized groups.

## Common mistakes

- **Using a strict line-count limit as the definition of small.** Reviewability depends on purpose, complexity and risk, not only the number of lines.
- **Combining unrelated cleanup with a feature.** Keep the diff focused on the stated outcome.
- **Splitting code and its tests into unrelated PRs.** Keep the evidence with the behaviour it verifies unless a clear dependency requires otherwise.
- **Making intermediate PRs unusable.** Each slice should be meaningful and safe to integrate, or the dependency should be explicit.
- **Forgetting the base branch in a stack.** A wrong base can make a PR include changes from an earlier proposal.
- **Treating all refactoring as harmless.** A large refactor can change behaviour or obscure the feature diff.
- **Ignoring migrations and rollout steps.** Existing data and deployed application versions may be affected.
- **Splitting work only to meet an arbitrary number.** Avoid proposals that create more review overhead than value.
- **Allowing scope to grow without explanation.** Record follow-up work and keep the original outcome intact.

## Summary

A reviewable PR is focused on one coherent outcome, not constrained by a universal line limit. Define the boundary before coding, separate unrelated refactors and formatting, and keep tests and relevant documentation with the behaviour they verify.

Larger features can be divided into meaningful vertical slices. When slices depend on one another, stacked PRs can make the dependency explicit, but each base and compare branch must be selected carefully. Avoid artificial fragmentation: the goal is the smallest coherent change that reviewers can understand, test and safely integrate.

## Key terminology

| Term | Meaning |
|---|---|
| Scope | The work included in a particular change or PR. |
| Small pull request | A focused proposal with a clear, reviewable outcome. |
| Cognitive load | The mental effort required to understand information or a task. |
| Refactor | A change to internal code structure that is not intended to change external behaviour. |
| Vertical slice | A small, end-to-end part of a feature that provides a meaningful outcome. |
| Stacked pull requests | A chain of dependent PRs where each later PR targets the earlier PR's branch. |
| Base branch | The target branch that should receive a PR's changes. |
| Generated file | A file produced by a tool or build step rather than maintained directly by hand. |
| Migration | A controlled change to a database schema or data. |
| Regression test | A test that guards against a previously observed defect returning. |
| Follow-up issue | A separate issue recording work intentionally left outside the current PR. |
| Scope creep | Unplanned expansion of a task beyond its original intended outcome. |

## Knowledge check

1. What makes a PR small in a useful sense?
2. Why is there no universal maximum line count for every PR?
3. What is a coherent change boundary?
4. Why should unrelated formatting be separated from a behaviour change?
5. What is a vertical slice?
6. When might stacked pull requests be useful?
7. If PR B depends on PR A, what branch should PR B normally target while PR A is still open?
8. Why should tests usually stay with the code they verify?
9. Name two risks that a database migration description should explain.
10. What is the danger of splitting one small task into too many PRs?

### Expected answers

1. It has one clear purpose and a diff that can be understood and verified.
2. Different changes have different complexity and risk; line count alone does not measure review effort.
3. A boundary that states which coherent outcome belongs in the PR and what is excluded.
4. Formatting noise can hide the behaviour change and make the important lines harder to review.
5. A small end-to-end part of a feature that produces a meaningful result.
6. When separate pieces are independently reviewable but one genuinely depends on another.
7. PR A's branch, so the diff shows only PR B's additional work.
8. They provide evidence for the changed behaviour and allow reviewers to evaluate the implementation and its tests together.
9. Examples include data loss, compatibility with deployed versions, rollout order, rollback safety or repeated execution.
10. It creates extra review, coordination and context-switching overhead without adding meaningful value.

## Further reading

- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [GitHub Docs — Stack code changes in pull requests](https://docs.github.com/en/pull-requests/tutorials/stack-code-changes-in-pull-requests)
- [GitHub Docs — Helping others review your changes](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/helping-others-review-your-changes)
- [GitHub Docs — Managing and standardizing pull requests](https://docs.github.com/en/pull-requests/reference/managing-and-standardizing-pull-requests)
