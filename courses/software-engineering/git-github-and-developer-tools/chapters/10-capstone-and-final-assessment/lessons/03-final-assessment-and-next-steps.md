---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10-L03
title: "Final Assessment and Next Steps"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH10
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
order: 3
---

# Final Assessment and Next Steps

![The final assessment scorecard connects knowledge, collaboration, recovery and professional practice to suitable next learning pathways.](./final-assessment-scorecard-pathways.svg)

## Why This Matters

Finishing a course should mean more than reaching the final page. You should be able to demonstrate what you can do, explain why you chose a particular workflow and identify what you need to practise next. This lesson gives you a fair way to assess those abilities.

The course began with the problems of file-copy chaos and mystery changes. You learned Git's object model, the daily command cycle, branches and merges, remote collaboration, pull requests, code review, recovery, history conventions and the developer toolbelt. The capstone then asked you to combine these skills in a shared project and a recovery drill.

The final assessment checks the whole journey. It rewards evidence, not confidence alone. You will answer knowledge questions, demonstrate a practical collaboration workflow, recover from controlled mistakes and submit a small portfolio of proof. You will then use that evidence to choose a sensible next specialisation.

A score is a useful signal, not a permanent label of your ability. A low score identifies what to practise. A high score is meaningful only when it is supported by work that another person can inspect.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the main concepts taught across all ten chapters.
- Complete a practical Git and GitHub workflow from task to reviewed merge.
- Recover from controlled mistakes using safe, appropriate commands.
- Demonstrate that you can inspect, test and communicate a change.
- Score your work against a transparent rubric.
- Assemble an evidence-based learning portfolio.
- Identify a next specialisation based on demonstrated interests and skill gaps.
- Create a focused continuation plan rather than trying to learn every tool at once.

## Prerequisites

Complete the collaboration and recovery lessons in this chapter before attempting the final assessment. You should be able to use the terminal, inspect a Git repository, create and review pull requests, resolve conflicts, recover controlled mistakes and explain the difference between local and shared history. Bring the evidence from your capstone project, but remove credentials, private data and any content you are not authorised to share.

## Assessment Rules

The assessment uses four areas and a total of 100 points:

| Assessment area | Points | What is measured |
|---|---:|---|
| Course knowledge check | 20 | Understanding of Git, branches, remotes, review, recovery and tooling |
| Collaboration capstone | 40 | Three pull requests, review, checks, conflict handling and release record |
| Recovery drill | 20 | Diagnosis, preservation, safe command choice and verification |
| Professional practice and evidence | 20 | Communication, documentation, security, reproducibility and reflection |
| **Total** | **100** | |

The recommended pass standard is **70 points overall**, with at least **24/40 in the collaboration capstone** and **12/20 in the recovery drill**. The knowledge check must also score at least 10/20. These minimums prevent a learner from passing by answering theory questions while being unable to collaborate or protect work.

A course instructor may adapt the scoring for a classroom, but should publish changes before the assessment begins. Do not change the rules after seeing a learner's result.

You may use official documentation during the practical work unless your instructor explicitly sets a closed-book assessment. The goal is to test whether you can use tools responsibly, including knowing when to consult a reference. If you use a reference, record it. Do not copy a sequence of commands without understanding what it changes.

## Part A — Course Knowledge Check (20 points)

Answer each of the following questions in your own words. Each question is worth two points. A complete answer explains the concept and gives a correct practical implication. An answer that only repeats a command name earns limited credit.

1. **Version control:** What problem does version control solve that manually copying folders does not solve reliably?
2. **Git's model:** What is the difference between the working tree, staging area and repository?
3. **Commits:** Why is a commit more than a saved copy of a file?
4. **Daily workflow:** Why should you inspect status and diff before staging and committing?
5. **Branches:** What does a branch name identify, and why is it useful for parallel work?
6. **Merging:** What is a merge conflict, and why should you read both versions before resolving it?
7. **Remotes:** Explain the difference between a local repository and a remote repository.
8. **Pull requests:** What problem does a pull request solve in a team workflow?
9. **Recovery:** When is revert usually safer than reset?
10. **Developer toolbelt:** Why should a project document its runtime, dependencies and test commands?

### Suggested Answer Guide

1. Version control records changes over time, identifies who made them and supports comparison, collaboration and recovery. Folder copies do not reliably explain which changes were made or how to combine them.
2. The working tree contains editable files, the staging area selects the content for the next commit, and the repository stores committed snapshots and history.
3. A commit records a snapshot with metadata and a relationship to earlier history. It is a named point that can be inspected and compared.
4. Status and diff reveal which files changed and what the changes contain. Inspection helps prevent accidental files, secrets or unfinished edits entering history.
5. A branch is a movable reference to a line of commits. Separate branches let people work on different tasks without immediately changing the shared integration branch.
6. A conflict occurs when Git cannot combine overlapping changes automatically. Reading both versions and the requirements is necessary to produce a correct result rather than discarding one contribution.
7. A local repository exists on your machine. A remote is another repository location used to exchange commits; it may be hosted on GitHub or another service.
8. A pull request provides a place to explain, review, discuss and verify a proposed change before it enters the target branch.
9. Revert is usually safer for a commit already shared because it creates a new commit that reverses the change instead of rewriting public history.
10. Documentation makes setup and verification repeatable. It reduces guesswork and helps another developer reproduce the environment.

Score the knowledge section out of 20. If an answer is partly correct, award partial credit and write down the missing idea. A useful assessment explains what should improve; it does not merely label an answer wrong.

## Part B — Collaboration Capstone (40 points)

Complete one coherent project exercise. Use a sandbox repository or a real project where you have permission to contribute. The project can be a small application, a documentation site, a command-line tool or a structured learning resource. Keep the scope small enough to finish and review.

### Required Tasks

**Task 1 — Prepare the repository**
- Read its README and contribution instructions.
- Check the current branch, remotes and working-tree status.
- Identify the target branch and required tests.
- Confirm that you have permission to create branches and pull requests.
- Record the task or issue that describes the work.

**Task 2 — Make three focused contributions**
- Create a separate branch for each independent task.
- Complete one documentation improvement.
- Complete one code, configuration or data-validation improvement.
- Complete one user-facing improvement, bug fix or test improvement.
- Use clear commit messages and inspect staged changes before committing.
- Push the branches and open three pull requests with accurate descriptions.

**Task 3 — Review and revise**
- Review at least two contributions made by another person, or use an independent reviewer.
- Give one concrete comment supported by an observed behavior or requirement.
- Respond to review feedback with a code or documentation update, or explain why the concern does not apply.
- Do not approve your own work when independent approval is required.

**Task 4 — Integrate and release**
- Resolve one deliberately created conflict or explain a real conflict that you resolved.
- Wait for required checks and approvals.
- Merge according to the repository policy.
- Verify the integrated target branch.
- Create a practice tag or document the commit that would receive a release tag if the project restricts tagging.

### Collaboration Scoring Rubric

| Criterion | Points | Full-credit evidence |
|---|---:|---|
| Repository preparation and branch discipline | 5 | Correct target, clean starting state, appropriate branches and permission |
| Three focused contributions | 10 | Three separate, scoped changes with meaningful commits |
| Pull-request descriptions | 5 | Problem, change, verification and known limitations are clear |
| Independent review and response | 8 | Specific feedback, respectful response and a verified revision |
| Conflict handling and integration | 7 | Both required changes preserved; integrated result checked |
| Release record and traceability | 5 | Tag or documented release commit, concise notes and linked evidence |
| **Total** | **40** | |

Partial credit is appropriate when a task is substantially complete but its evidence is missing. For example, a learner who made a change but did not explain how it was tested should not receive all description points. A learner who could not tag because of repository permissions can receive credit for documenting the intended commit and explaining the restriction.

A reviewer should assess the quality of the process, not the size of the application. A small, correct and well-documented change is stronger evidence than a large change that cannot be reviewed.

## Part C — Recovery Drill (20 points)

Use a disposable local repository. Do not perform deliberately destructive exercises in a valuable project. The assessor may select four incidents from the following list, or use all six as a longer test.

1. A file has been staged by mistake, but its edit should be preserved.
2. A tracked working-tree change should be discarded after inspection.
3. A private commit needs to be adjusted without losing its contents.
4. A shared faulty commit must be reversed without rewriting shared history.
5. A commit is no longer visible on the current branch and must be found using reflog.
6. Unfinished tracked and untracked work must be set aside and restored.

For every incident, the learner must first explain the current state and expected result. They must inspect the repository, choose a command, perform the action and verify the outcome.

### Recovery Scoring Rubric

| Criterion | Points | Full-credit evidence |
|---|---:|---|
| Diagnosis | 4 | Correctly identifies branch, working tree, index and history state |
| Preservation | 4 | Protects valuable work with a suitable copy or rescue reference |
| Tool selection | 6 | Chooses restore, reset, revert, reflog or stash appropriately |
| Verification | 4 | Shows final status, content and history |
| Explanation | 2 | Explains why the chosen tool fits the situation |
| **Total** | **20** | |

A learner who chooses a risky command but happens to obtain the desired result should not receive full credit. Professional recovery requires understanding the effect before running the command. If an unsafe command would destroy important work, stop the exercise and treat it as a safety failure even if the learner later finds a workaround.

## Part D — Professional Practice and Evidence (20 points)

The final area assesses whether another developer could understand and reproduce your work.

| Criterion | Points | Full-credit evidence |
|---|---:|---|
| Clear technical communication | 4 | Concise issue, commit and PR descriptions |
| Repeatable setup and verification | 4 | Setup notes identify runtime, dependencies and checks |
| Security and privacy | 4 | No exposed secrets or private data; safe handling is explained |
| Useful documentation | 4 | README or project notes help another person contribute |
| Reflection and evidence portfolio | 4 | Links, outcomes, limitations and next learning goals are recorded |
| **Total** | **20** | |

The evidence portfolio should include:

- Repository URL or a private local project description.
- Links to three pull requests, or equivalent evidence when the repository is not hosted publicly.
- Commit identifiers and branch names.
- Review comments and the response to at least one comment.
- Test or check output with private information removed.
- A conflict-resolution note.
- A recovery-drill record showing the initial state, command selection and final verification.
- A release tag or a documented release commit.
- A short reflection describing what went well, what was difficult and what you would change next time.

Do not publish credentials, customer data, private repository content or personal account information in a public portfolio. A private repository can still demonstrate skill to an authorised reviewer. You do not need to make every exercise public.

## Answer Guidance and Self-Scoring

Use the suggested answers as a marking guide, not as a script to memorise. Award full credit when the response explains the concept accurately and connects it to a practical decision. Award partial credit when the main idea is present but an important distinction is missing. For example, an answer that says “reset undoes commits” is incomplete unless it explains that reset moves the branch reference and may also change the index or working tree depending on its mode.

For the practical components, score the submitted evidence against the published rubrics. Do not award full marks for a claimed result that cannot be inspected. A pull request should show the actual change and its verification; a recovery task should show the state before and after the selected command. Where access rules prevent a public PR or release tag, accept equivalent private evidence or a documented restriction.

A passing result requires all of these conditions:

- At least 70 points out of 100 overall.
- At least 10 points out of 20 in the knowledge check.
- At least 24 points out of 40 in the collaboration capstone.
- At least 12 points out of 20 in the recovery drill.

If any minimum is missed, record the learner as not yet passed even when the total reaches 70. Identify the missed rubric criteria and practise those skills before a reassessment using equivalent tasks. Do not inflate a result because the learner has spent a long time on the project or has produced a large amount of code.

## Assessment Procedure and Results

Before starting, make sure the assessor and learner agree on the target repository, the allowed tools, the pass threshold and the deadline. A practical assessment should be repeatable. Use the same criteria for different learners who complete comparable work.

A fair sequence is:

1. Read the project instructions and state the task.
2. Complete the knowledge questions without copying the answer guide.
3. Perform the collaboration capstone and submit the PR links.
4. Complete the selected recovery incidents in the sandbox.
5. Submit the evidence portfolio and reflection.
6. Score each rubric and give written feedback.

Record the result by area, not only as a total. For example, a learner may score 17/20 for knowledge, 20/40 for collaboration, 18/20 for recovery and 15/20 for professional practice. The total is 70/100, but the learner has not met the required 24/40 collaboration minimum. The correct result is **not yet passed**. The feedback should focus on collaboration and the learner should repeat that practical component.

A learner who scores 68/100 and meets every area minimum has not yet reached the overall pass threshold. They should review the weakest criteria, complete additional practice and take a reassessment that uses equivalent tasks. Do not simply repeat identical questions from memory.

### What a Pass Means

A pass means that the learner has demonstrated the required foundational Git and GitHub workflow in the assessed environment. It does not mean that the learner has mastered every Git feature, can maintain a complex production platform alone or is automatically job-ready for a particular engineering role.

Professional competence grows through repeated work on real projects. Continue to make small contributions, ask for review, read other people's changes and learn the conventions of each repository.

## Build Your Next Learning Path

The best next specialisation depends on the kind of work you want to do and the evidence you have collected. Do not choose a path only because its title is popular. Review your capstone and ask:

- Which tasks did I enjoy: writing application code, analysing data, improving user experience, building automation or maintaining infrastructure?
- Which tasks were easiest to explain to another person?
- Where did reviewers identify repeated weaknesses?
- Which tools did I use confidently, and which did I only copy from instructions?
- What small project could demonstrate improvement in the next four to six weeks?

Use the following routes as examples. They are not rigid job descriptions.

### Software Application Development

Choose this route if you enjoyed building features, improving behavior and working through application bugs.

A sensible continuation is:
1. Strengthen one programming language and its standard library.
2. Learn data structures, algorithms and basic complexity analysis.
3. Build a small application with clear modules and tests.
4. Learn the project's database and API patterns.
5. Add automated checks and deploy a small working version.
6. Practise reviewing and maintaining code written by someone else.

Keep Git at the centre of the workflow. Every project should have a README, setup instructions, tests and focused branches.

### Data Analysis and Data Engineering

Choose this route if you enjoyed preparing information, checking data quality and producing reliable results.

Continue with:
1. SQL and relational database fundamentals.
2. Python for data handling and automation.
3. Data cleaning, validation and reproducible analysis.
4. Versioning scripts, schemas and documentation.
5. Building repeatable pipelines with logs and tests.
6. Deploying or scheduling a small data workflow.

Do not commit large or sensitive datasets blindly. Use synthetic or permitted sample data, document data provenance and select an appropriate storage or versioning method for large files.

### AI and Machine Learning Engineering

Choose this route if you want to develop software that trains, evaluates or serves machine-learning models. Git remains important, but it is only one part of reproducibility.

A practical sequence is:

1. Strengthen Python, SQL and software-testing fundamentals.
2. Learn data validation, feature preparation and repeatable preprocessing.
3. Build a baseline model and keep the experiment code under version control.
4. Record dataset versions, configuration, metrics and model artifacts so an experiment can be reproduced.
5. Learn a tool for data or artifact versioning when ordinary Git is unsuitable for large files; understand the trade-offs before adopting it.
6. Track experiments and compare them using consistent metrics.
7. Package a model behind a small API or batch pipeline.
8. Add automated tests, continuous integration, containers and monitoring appropriate to the project.

For example, a small classification project can include a README, pinned dependencies, a training script, a test set, a data description, a model evaluation report and a pull request for each meaningful change. Avoid committing private datasets, medical records, credentials or large model binaries to an ordinary Git repository. Record where approved data came from and what version was used.

### DevOps, Platform and Cloud Engineering

Choose this route if you enjoyed automation, environment setup, repeatable commands and diagnosing deployment or infrastructure problems.

Continue with:
1. Linux fundamentals, processes, permissions and networking.
2. Shell scripting and safe automation.
3. Continuous integration and delivery pipelines.
4. Containers and image build practices.
5. Cloud fundamentals, identity and access control.
6. Infrastructure as code, logging, metrics and incident response.

Treat infrastructure configuration as code that deserves review and tests. Never place cloud credentials or private keys in a repository.

### Open-Source Contribution

Choose this route if you enjoyed reviewing unfamiliar code, reading documentation and collaborating with maintainers.

Start small:
1. Read a project's code of conduct and contribution guide.
2. Set up the project from a clean environment.
3. Reproduce a documented issue before proposing a fix.
4. Begin with a focused documentation, test or small bug-fix PR.
5. Respond to review feedback and keep a respectful record of the discussion.
6. Learn the project's release and maintenance process.

A small accepted contribution is better evidence than several abandoned PRs. Respect maintainer time and do not open speculative changes without understanding the project's needs.

## A 30-Day Continuation Plan

Use this plan as a starting point and adapt its pace to your available time.

| Period | Focus | Evidence to produce |
|---|---|---|
| Days 1–5 | Repeat the daily Git workflow in a fresh repository | Clean commits, useful log and readable README |
| Days 6–10 | Practise branches, merging and review | Two small PRs and one completed review |
| Days 11–15 | Repeat the recovery drill without notes | Written decision record and verified repository state |
| Days 16–20 | Build one small project related to your chosen direction | Working code, tests and setup instructions |
| Days 21–25 | Add CI checks and improve documentation | Passing checks and a focused improvement PR |
| Days 26–30 | Review the project and publish an evidence portfolio | Project summary, PR links, limitations and next goals |

A plan is valuable only when it produces evidence. Do not measure progress only by hours watched or pages read. Count working features, understandable changes, tests, reviews and mistakes you can now recover from safely.

## Common Mistakes

- **Treating the score as a job guarantee:** the assessment measures this course's outcomes, not every requirement of an engineering role.
- **Passing on theory alone:** the minimum practical thresholds are part of the assessment.
- **Submitting screenshots without context:** include the task, command or check, result and explanation.
- **Choosing the next path by trend:** select based on interest, demonstrated strengths and specific gaps.
- **Trying to learn every specialisation at once:** choose one primary route and revisit the decision after completing a project.
- **Committing large or sensitive data:** use approved sample data and a suitable artifact-storage strategy.
- **Confusing a successful command with understanding:** explain what the command changed and verify its result.
- **Publishing private project material:** share only information you are authorised to disclose.
- **Ignoring feedback after the assessment:** turn each weak rubric area into a practice task.

## Summary

The final assessment measures four things: course knowledge, practical collaboration, safe recovery and professional evidence. The recommended pass is 70/100, with minimum scores in the knowledge and practical areas. A complete portfolio allows another person to inspect your contributions, reviews, tests, conflict resolution and recovery decisions.

After the assessment, choose one next path based on the kind of work you enjoyed and the evidence you can show. Software development, data engineering, AI and machine learning, DevOps and open-source contribution all use Git, but each requires additional skills. Build one small, well-documented project and use review and feedback to improve it.

## Key Terminology

- **Assessment rubric:** a published set of criteria used to score work consistently.
- **Evidence portfolio:** links and records that allow another person to inspect what you completed.
- **Reassessment:** another attempt using equivalent criteria after targeted practice.
- **Reproducibility:** the ability to repeat a process and obtain a comparable result using recorded inputs and settings.
- **Data provenance:** information about where data came from, how it was collected and how it was changed.
- **Artifact:** a file produced by a process, such as a trained model, report, package or build.
- **Continuous integration:** an automated process that checks changes when they are proposed or integrated.
- **Specialisation:** a deeper learning direction focused on a particular kind of engineering work.
- **Minimum practical threshold:** the lowest score required in a hands-on area, even when the total score is high.

## Knowledge Check

1. What are the four areas of the final assessment and how many points does each contribute?
2. Why does the assessment require minimum scores in the practical components?
3. What evidence should accompany a pull request in your capstone portfolio?
4. Why is a successful command not enough to prove that a recovery was correct?
5. What should you do if your overall score passes but your collaboration score is below its minimum?
6. What is the difference between Git source history and an experiment or data artifact record?
7. Why should large or sensitive datasets not be committed casually to an ordinary repository?
8. Name two pieces of evidence that could support a decision to continue into AI and machine learning engineering.
9. Why is a small accepted open-source contribution useful evidence?
10. What should a 30-day learning plan measure besides time spent studying?

### Suggested Answers

1. Knowledge check (20), collaboration capstone (40), recovery drill (20), and professional practice and evidence (20).
2. A learner must demonstrate that they can collaborate and protect work, not only recall definitions.
3. The problem, change, verification, limitations, review discussion and final result should be clear.
4. The command may have changed the wrong branch or removed required work; inspect status, content and history.
5. The learner should receive a not-yet-passed result and repeat the collaboration component after focused practice.
6. Git records source changes and history; experiment and data records identify inputs, settings, metrics and generated artifacts for reproducibility.
7. Large files may be unsuitable for ordinary Git history, and sensitive data can expose people or violate permissions. Use an approved storage and versioning approach.
8. Examples include a tested training script, reproducible preprocessing, documented dataset provenance, model evaluation results or a reviewable model-serving API.
9. It shows that the learner can understand an existing project, follow its contribution rules and respond to maintainer feedback.
10. Measure working features, tests, reviews, reproducible results and the ability to explain or recover mistakes.

## Further Reading

- [Pro Git — Git Basics and Distributed Workflows](https://git-scm.com/book/en/v2)
- [GitHub Skills — Practice GitHub workflows](https://skills.github.com/)
- [GitHub Docs — Contributing to projects](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project)
- [GitHub Docs — Understanding GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)
- [DVC Documentation — Data and model versioning](https://dvc.org/doc)
- [MLflow Documentation — Tracking experiments](https://mlflow.org/docs/latest/ml/tracking/)
- [Python Packaging User Guide](https://packaging.python.org/)
