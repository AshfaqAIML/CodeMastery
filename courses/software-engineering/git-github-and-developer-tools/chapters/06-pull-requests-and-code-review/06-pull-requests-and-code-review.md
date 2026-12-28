---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06
chapter_number: 6
title: "Pull Requests and Code Review"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
order: 6
---

# Chapter 6 — Pull Requests and Code Review

## Chapter Overview

This chapter introduces the collaboration practices that turn individual Git work into changes a team can understand, discuss and safely integrate. Learners first describe work in GitHub issues, then prepare and open pull requests, review proposed changes and plan focused, reviewable work units.

The chapter distinguishes an issue (a record of a problem or task) from a pull request (a proposal to merge code changes). It develops the habit of explaining the purpose of a change, inspecting the diff, checking automated evidence and communicating feedback respectfully.

## Why This Chapter Matters

Writing code is only one part of software engineering. A change also needs a clear reason, a reviewable scope, suitable tests and a decision about whether it is ready to become part of a shared project. These practices help teams discover defects, reduce misunderstandings and preserve a useful project history.

Chapter 5 covered remote repositories, forks and pushing branches. Chapter 6 adds the issue and pull-request workflow used to discuss proposed work. It prepares learners for Chapter 7, where they will recover from common Git mistakes without panicking or destroying useful history.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain the difference between an issue, a branch and a pull request.
- Write useful issue reports with factual problem descriptions, reproduction steps, evidence and acceptance criteria.
- Use labels, assignees, milestones and issue templates according to project conventions.
- Link issues to pull requests and use closing keywords appropriately.
- Prepare a branch and open a PR with the correct base and compare branches.
- Write clear PR titles and descriptions that explain purpose, changes and testing.
- Explain draft PRs, review outcomes, automated checks and repository merge requirements.
- Review diffs systematically for correctness, tests, readability, security, compatibility and relevant user experience concerns.
- Give specific, respectful and actionable feedback.
- Respond to review comments and resolve discussion threads only when their concerns are addressed.
- Define a coherent scope and keep unrelated changes out of a PR.
- Divide larger work into meaningful slices and use stacked PRs when genuine dependencies justify them.

## Prerequisites

Chapter 5 (Remote Work and GitHub). Learners should understand local and remote repositories, local and remote branches, forks, upstream tracking, commits, pushes and the basic GitHub repository interface. They should have access to a practice repository where they can create issues and branches.

## Chapter Concepts

1. **Issues:** describe bugs, feature requests and tasks with clear evidence and acceptance criteria.
2. **Pull requests:** propose merging a topic branch into a base branch and provide context for review.
3. **Code review:** inspect the purpose, diff, tests and risks; communicate feedback professionally.
4. **Small changes:** define coherent scope, keep PRs focused and make dependencies explicit.

## Lessons

1. [Issues: Where Work Is Described](./lessons/01-issues-where-work-is-described.md) — **completed**.
2. [Pull Requests: Where Work Is Judged](./lessons/02-pull-requests-where-work-is-judged.md) — **completed**.
3. [Reviewing Code like a Professional](./lessons/03-reviewing-code-like-a-professional.md) — **completed**.
4. [Keeping Changes Small](./lessons/04-keeping-changes-small.md) — **completed**.

All four lessons contain full learner-facing manuscripts with explanations, worked examples, GitHub workflows, practical exercises, answer guidance, common mistakes, summaries, key terminology, knowledge checks and official further reading. Each lesson is marked `completed`, not `published`; publication status changes only after the content is live on the website.

## Practical Activities

Learners:

- Draft a useful bug report with observed and expected behaviour, reproducible steps, environment information and safe evidence.
- Write a feature request with a user need and testable acceptance criteria.
- Create or update a practice issue and organise it using the repository's labels and workflow.
- Prepare a focused topic branch, push it and open a draft pull request against the correct base branch.
- Write a PR description explaining why the change is needed, what changed and how it was tested.
- Inspect a PR's commits, checks and changed files before requesting review.
- Conduct a structured code review covering correctness, edge cases, tests, readability and relevant security or compatibility risks.
- Write one important review comment and one non-blocking suggestion, then respond to peer feedback.
- Split a mixed feature proposal into coherent changes and diagram the base branch and dependency order of any stacked PRs.

Use a sandbox repository or a project where the learner has explicit permission. Do not expose credentials, private user data or confidential information in public issues or PRs.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Explain the different purposes of issues, branches and pull requests.
- Write an issue that a teammate can reproduce and assess.
- Identify the base and compare branches in a PR.
- Explain why a PR description should include purpose, change summary and test evidence.
- Identify missing approvals or checks that prevent merging.
- Review a diff and provide actionable feedback with a clear reason.
- Distinguish blocking review feedback from optional suggestions.
- Describe the correct time to resolve a review conversation.
- Explain why focused PRs improve reviewability without relying on an arbitrary line limit.
- Plan a meaningful PR stack and state the correct base branch for each dependent proposal.

## Key Takeaways

- An issue records a problem, request or task; a pull request proposes a code change.
- Observed behaviour, expected behaviour and reproduction steps make bug reports actionable.
- Acceptance criteria describe outcomes that can be checked.
- A PR compares a head/compare branch with a base branch; choose both deliberately.
- A PR description should explain why, what changed and how the change was tested.
- Automated checks provide evidence, but they do not replace human understanding.
- A useful review is specific, evidence-based and respectful.
- A review thread should be resolved after the concern is addressed or mutually closed.
- A small PR is a coherent, understandable change, not simply one with fewer than a fixed number of lines.
- Stacked PRs are useful when work is meaningfully dependent; each PR must have the correct base.

## Visual Assets

Original SVG teaching diagrams are stored beside their lesson manuscripts:

- [Issue report anatomy](./lessons/issue-report-anatomy.svg) — separates problem, observed/expected behaviour, reproduction steps, evidence, environment and acceptance criteria.
- [Pull request lifecycle](./lessons/pull-request-lifecycle.svg) — shows the path from issue through branch, commits, PR, review and checks to merge.
- [Code review checklist](./lessons/code-review-checklist.svg) — gives a systematic checklist for reviewing scope, correctness, tests, maintainability, security, compatibility and documentation.
- [Keeping changes small](./lessons/keeping-change-small-scope.svg) — illustrates cohesive slices and a correctly based stack of dependent pull requests.

Each diagram is embedded in its corresponding lesson with descriptive alt text. The original static SVG assets are portable for Markdown, website rendering and document export.

## Further Reading

- [GitHub Docs — Creating an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)
- [GitHub Docs — About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues)
- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [GitHub Docs — Creating a pull request](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)
- [GitHub Docs — Reviewing proposed changes](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request)
- [GitHub Docs — Stack code changes in pull requests](https://docs.github.com/en/pull-requests/tutorials/stack-code-changes-in-pull-requests)
- [GitHub Docs — Managing and standardizing pull requests](https://docs.github.com/en/pull-requests/reference/managing-and-standardizing-pull-requests)

## Status

Chapter 6 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` because later chapters and the publication process are still incomplete.
