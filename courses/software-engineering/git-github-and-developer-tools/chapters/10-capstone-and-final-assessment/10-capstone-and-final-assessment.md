---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10
chapter_number: 10
title: "Capstone and Final Assessment"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "advanced"
order: 10
---

# Chapter 10 — Capstone and Final Assessment

## Chapter Overview

This final chapter brings the complete Git, GitHub and developer-tool workflow into one practical assessment. Learners move from written tasks to focused feature branches, commits, pull requests, independent reviews, checks, conflict resolution and a release record. They then complete a controlled recovery drill and a consolidated 100-point assessment.

The purpose is to demonstrate reliable engineering habits rather than to build a large application. The collaboration exercise can be completed in a small sandbox repository or an existing project where the learner has permission to contribute. The recovery exercise is deliberately performed in a disposable local repository so that potentially destructive commands cannot damage important work.

## Why This Chapter Matters

The earlier chapters taught individual skills: version control concepts, Git's object model, the daily workflow, branches, remotes, pull requests, recovery, history conventions and the professional toolbelt. Real engineering work requires those skills to operate together. A developer must understand the task, make a focused change, communicate it, accept review, verify the integrated result and know how to recover when something goes wrong.

This chapter closes the course with observable evidence. A learner should be able to show actual pull requests or equivalent project records, explain a recovery decision and identify a next learning direction based on the work completed. A manuscript marked completed is not the same as a lesson published on the website; publication status changes only when the content is live.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Contribute three focused, reviewed pull requests to a shared project.
- Use a separate branch for each independent task and keep changes reviewable.
- Write useful PR descriptions and review feedback, respond to comments and follow project policy.
- Resolve a conflict by understanding both contributions and the task requirements.
- Verify the integrated target branch and create or document a release tag.
- Diagnose common mistakes using status, diff, log and reflog before choosing a recovery tool.
- Select restore, reset, revert, reflog, stash or an abort operation based on the actual repository state.
- Demonstrate safe recovery in a disposable repository and verify the resulting files and history.
- Complete a course-wide assessment and assemble a portfolio of evidence.
- Choose a next specialisation based on demonstrated interests, strengths and skill gaps.

## Prerequisites

Chapter 9 (The Professional Toolbelt). Learners should understand the terminal, editor, search, GitHub CLI and project toolchain. They should also be comfortable with the concepts and commands taught in Chapters 1–8, especially commits, branches, remotes, pull requests, reviews, conflicts, restore, reset, revert, reflog, stash, rebase and tags.

## Chapter Concepts

1. **Collaboration exercise:** a practical team task that combines branches, pull requests, reviews, checks, conflict resolution and release preparation.
2. **Workflow ownership:** understanding the state of your work, communicating changes and following the agreed project process.
3. **Controlled recovery:** diagnosing a problem, preserving useful work, selecting the correct Git operation and verifying the outcome.
4. **Consolidated assessment:** a structured evaluation of knowledge, practical collaboration, recovery and professional evidence.
5. **Next specialisation:** selecting a focused learning path using project experience and measurable gaps.

## Lessons

1. [The Collaboration Exercise](./lessons/01-the-collaboration-exercise.md) — **completed**.
2. [Recovery Under Pressure](./lessons/02-recovery-under-pressure.md) — **completed**.
3. [Final Assessment and Next Steps](./lessons/03-final-assessment-and-next-steps.md) — **completed**.

All three lessons contain complete learner-facing manuscripts, worked examples, practical activities, answer guidance, common mistakes, summaries, terminology, knowledge checks and further reading. Each lesson embeds its matching original SVG diagram. Their status is `completed`, not `published`; website publication is a separate step.

## Practical Activities

Learners complete three connected activities:

- **Team collaboration:** prepare a permitted shared project, complete three focused contributions on separate branches, open three PRs, obtain independent review, respond to feedback, resolve a conflict, merge according to policy and verify the integrated branch. Add a practice tag or document the commit intended for release.
- **Recovery drill:** use a disposable repository to practise incorrect staging, local commit adjustment, shared-commit reversal, reflog recovery, stash restoration and conflict resolution. Learners explain the risk before using a command and verify the final repository state.
- **Final assessment:** complete a 100-point evaluation covering course knowledge (20), collaboration (40), recovery (20) and professional practice/evidence (20). The recommended pass is 70/100, with at least 24/40 in collaboration, 12/20 in recovery and 10/20 in knowledge.

Learners submit links or equivalent records for their PRs, reviews, checks, conflict resolution, recovery decisions and release record. Private data, credentials and unauthorised project material must be removed from shared evidence.

## Assessment Framework

The final assessment is designed to test practical competence as well as recall. A learner must reach 70/100 overall and meet the minimums in the knowledge and practical components. A high knowledge score cannot compensate for an inability to collaborate or protect work. Instructors may adapt the scoring for their environment, but should publish the rubric before assessment.

A learner who does not meet a minimum receives targeted feedback and repeats the relevant component using an equivalent task. The result is evidence of course-level competence; it is not a guarantee of mastery of every Git feature or readiness for a specific job.

## Knowledge Check

A learner has mastered this chapter when they can:

- Demonstrate three focused, reviewed pull requests with accurate descriptions and verification evidence.
- Explain why a shared branch should normally be corrected with revert rather than a private-history reset.
- Use restore, reset, reflog and stash safely in the appropriate situations.
- Resolve or abort a conflict deliberately and verify the resulting repository state.
- Explain what a release tag identifies and what it does not do.
- Submit an evidence portfolio and describe a realistic next learning path.

## Key Takeaways

- Team workflows depend on small changes, clear descriptions, independent review and verified integration.
- A pull request is a communication and review record, not just a merge button.
- A conflict requires a decision based on requirements; accepting one side blindly is not a solution.
- Inspect status, diffs and history before attempting recovery.
- Reset changes branch history; revert adds a corrective commit and is usually safer for shared history.
- Reflog is a local, temporary recovery aid, not a permanent backup.
- Stash is temporary storage; verify restored changes before dropping an entry.
- Assessment evidence should show what was changed, reviewed, tested and recovered.
- Git is a foundation for software, data, AI/ML, DevOps and open-source workflows, each of which requires additional skills.

## Visual Assets

Three original SVG diagrams are stored beside the lesson manuscripts:

- [Collaboration PR workflow](./lessons/collaboration-pr-workflow.svg) — shows three focused branches moving through separate pull requests, review, checks, integration and release tagging.
- [Recovery response ladder](./lessons/recovery-response-ladder.svg) — shows the stop, inspect, preserve, choose, verify and document sequence, including the local-versus-shared history decision.
- [Final assessment scorecard and pathways](./lessons/final-assessment-scorecard-pathways.svg) — visualises the 100-point rubric, practical minimums and next learning routes.

Each diagram is embedded in its corresponding lesson with descriptive alt text. The SVG files are portable for Markdown, website rendering and document export.

## Further Reading

- [Pro Git — The entire book](https://git-scm.com/book/en/v2)
- [GitHub Skills](https://skills.github.com/)
- [GitHub Docs — Contributing to projects](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project)
- [GitHub Docs — Reviewing changes in pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests)
- [Git documentation — git restore](https://git-scm.com/docs/git-restore)
- [Git documentation — git reset](https://git-scm.com/docs/git-reset)
- [Git documentation — git revert](https://git-scm.com/docs/git-revert)
- [Git documentation — git reflog](https://git-scm.com/docs/git-reflog)
- [DVC Documentation](https://dvc.org/doc)
- [MLflow Documentation](https://mlflow.org/docs/latest/)

## Status

Chapter 10 is manuscript-complete. All three lessons are marked `completed`; none is marked `published` until it is live on the website. This is the final chapter, so no planned lessons remain in the course. The overall course remains `coming soon` until the separate publication process is completed.
