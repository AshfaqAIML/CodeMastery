---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08
chapter_number: 8
title: "History Craft"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
order: 8
---

# Chapter 8 — History Craft

## Chapter Overview

This chapter teaches learners to shape Git history deliberately while keeping collaborators' work safe. It begins with the purpose and risks of rebase, then introduces interactive rebase for organising a developer's own unpublished commits. It moves from commit history to release markers with Git tags, then finishes by helping a team document consistent conventions for branches, commits, pull requests, shared history and releases.

The central distinction is between private work that a developer controls and shared history that other people may already depend on. Rewriting a private feature branch can be useful; rewriting a shared branch without coordination can disrupt a team. The chapter also distinguishes branches from tags and Git tags from GitHub releases.

## Why This Chapter Matters

A repository's history is a record that developers use to understand why a change exists, when a release was made and how work was integrated. A messy history can obscure important decisions. An aggressive cleanup can be worse: it may rewrite commits that teammates already use or move a public release tag to a different commit.

Chapter 7 taught recovery from common mistakes. Chapter 8 moves from recovery to deliberate history management. Learners practise rebase and interactive rebase in disposable or private branches, identify release commits with tags and create team conventions that make the workflow predictable.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain the difference between merge and rebase, including the effect on commit identities.
- Rebase a private topic branch onto an updated base.
- Resolve, continue or abort a rebase safely.
- Explain why shared commits should not be rewritten casually.
- Use interactive rebase to keep, reword, edit, squash, fix up, reorder or drop commits.
- Create a backup reference before a complex history rewrite and verify the result with tests and diffs.
- Distinguish lightweight, annotated and signed tags.
- Create, inspect and push tags to a remote.
- Explain the difference between a branch, a Git tag and a GitHub release.
- Apply Semantic Versioning when a project uses its public compatibility rules.
- Compare merge-commit, squash-merge and rebase-merge policies.
- Write a short team policy covering branch names, commit messages, merge methods, history rewriting and release tags.

## Prerequisites

Chapter 7 (Fixing Mistakes). Learners should understand commits, branches, remotes, merge, reset, revert, reflog and stash. They should use disposable repositories for history-rewriting practice and should not rewrite commits that collaborators may depend on.

## Chapter Concepts

1. **Rebasing safely:** replay private topic commits onto a newer base and understand the risks of rewriting shared history.
2. **Interactive history cleanup:** edit a private commit sequence with pick, reword, edit, squash, fixup, drop and autosquash.
3. **Tagging releases:** label exact commits with lightweight, annotated or signed tags and connect Git tags to GitHub releases.
4. **Team conventions:** select and document consistent merge, branch, commit, history and release policies.

## Lessons

1. [Rebasing, Safely](./lessons/01-rebasing-safely.md) — **completed**.
2. [Rewriting Your Own Mess](./lessons/02-rewriting-your-own-mess.md) — **completed**.
3. [Tagging Releases](./lessons/03-tagging-releases.md) — **completed**.
4. [Choosing Team Conventions](./lessons/04-choosing-team-conventions.md) — **completed**.

All four lessons contain complete learner-facing manuscripts with detailed explanations, command examples, worked examples, practical exercises, answer guidance, common mistakes, summaries, key terminology, knowledge checks and official further reading. Each lesson is marked `completed`, not `published`; publication status changes only after the content is live on the website.

## Practical Activities

Learners:

- Create a topic branch that diverges from main, update the base and rebase the private branch onto the latest base.
- Compare the commit graph before and after rebase and explain why the replayed commits have new identifiers.
- Create and resolve a rebase conflict, then practise aborting a separate rebase.
- Create a backup branch and use interactive rebase to reword a message, squash a related correction and fix up a small follow-up commit.
- Inspect the rewritten history and run tests before deciding the branch is ready.
- Create a lightweight tag and an annotated tag on selected commits, compare their object types and inspect their metadata.
- Push one named practice tag to a remote repository that the learner controls.
- Check out a tag in detached HEAD state, inspect that version and return to a branch safely.
- Draft a release policy using a documented versioning scheme and a rule for published tags.
- Compare merge commit, squash merge and rebase merge, then write a team policy with explicit reasons and exceptions.

All rewriting exercises should use disposable repositories or private topic branches. Never use a public or shared release tag as a practice target.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Explain the difference between merge and rebase.
- Describe when a branch is private and when it is shared.
- Rebase a private topic branch and recover from a conflict.
- Explain why rebasing shared commits can disrupt collaborators.
- Use interactive rebase to improve commit messages and combine related changes.
- Explain the difference between squash and fixup.
- Verify a rewritten history and preserve a backup reference until the result is trusted.
- Explain how branch references differ from tags.
- Create and push an annotated release tag at a specifically approved commit.
- Explain what a signed tag does and does not prove.
- Describe how GitHub releases are based on Git tags.
- Compare the three common PR merge strategies.
- Produce a short, actionable team workflow policy with a rationale and a safe history-rewrite rule.

## Key Takeaways

- Rebase replays topic commits on a new base and normally creates new commit IDs.
- Rebase is most appropriate for work whose history you control; rewriting shared history requires explicit coordination.
- Interactive rebase can reorder, reword, edit, squash, fix up or drop commits.
- A backup branch gives a useful reference before a complex rewrite.
- Run tests and inspect the rewritten diff before sharing the result.
- A branch normally moves forward; a tag normally remains attached to a selected commit.
- Annotated tags store tagger information and a message; signed tags add a cryptographic signature.
- Push release tags explicitly and verify the tag points to the approved commit.
- A GitHub release adds notes and optional downloadable assets around a Git tag.
- Semantic Versioning communicates compatibility changes when a project uses a public API contract.
- Merge commit, squash merge and rebase merge have different history trade-offs; teams should document their chosen defaults.
- A useful team policy states decisions, reasons, exceptions and who maintains the rules.

## Visual Assets

Original SVG diagrams are stored beside the lesson manuscripts:

- [Merge and rebase history shapes](./lessons/rebase-history-shapes.svg) — compares a merge join with replaying topic commits on a new base.
- [Interactive rebase todo](./lessons/interactive-rebase-todo.svg) — explains pick, reword, squash and fixup instructions.
- [Tag versus branch](./lessons/tag-versus-branch.svg) — shows a branch moving forward while a release tag remains attached to an earlier commit.
- [Team convention decision map](./lessons/team-convention-decision-matrix.svg) — groups the major workflow decisions that a team should document.

Each diagram is embedded in its corresponding lesson with descriptive alt text. These static SVG assets are portable for Markdown, website rendering and document export.

## Further Reading

- [Git documentation — git rebase](https://git-scm.com/docs/git-rebase)
- [Pro Git — Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing)
- [Pro Git — Rewriting History](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History)
- [Git documentation — git tag](https://git-scm.com/docs/git-tag)
- [Pro Git — Tagging](https://git-scm.com/book/en/v2/Git-Basics-Tagging)
- [Git documentation — git describe](https://git-scm.com/docs/git-describe)
- [Semantic Versioning 2.0.0](https://semver.org/)
- [GitHub Docs — About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
- [GitHub Docs — About merge methods on GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)
- [GitHub Docs — About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## Status

Chapter 8 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` because later chapters and the publication process are still incomplete.
