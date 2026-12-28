---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06-L01
title: "Issues: Where Work Is Described"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 35
order: 1
tags: "github-issues,bug-reports,feature-requests,issue-templates,acceptance-criteria"
---

# Issues: Where Work Is Described

## Why this matters

Imagine telling a mechanic, "The car is broken. Please fix it." The mechanic still needs to ask what happened, when it happens, what you expected, and whether there is a sound or warning light. A useful software issue does the same job: it gives a team enough reliable information to understand a piece of work.

An **issue** is a trackable record of a problem, improvement, question or task in a project. On GitHub, an issue gives the team one place to describe the work, discuss it, assign responsibility and record decisions. It is not a code change. It describes what needs attention.

In the previous chapter, you learned how repositories exchange commits through remotes and forks. This chapter adds the collaboration conversation around those commits. A well-written issue explains the need; a later pull request proposes a particular change.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a GitHub issue is and distinguish it from a pull request.
- Write a useful issue title and description.
- Report observed behaviour, expected behaviour and reproducible steps.
- Include relevant evidence and environment details without exposing secrets.
- Define acceptance criteria that make completion testable.
- Use labels, assignees, milestones and templates appropriately.
- Link an issue to a pull request and understand when an issue is automatically closed.

## Prerequisites

You should know what a GitHub repository is and understand the local/remote workflow from Chapter 5. You do not need to know how to write code to report a problem clearly.

## Issue, task and pull request: three different jobs

Think of a home repair:

- The issue is the repair request: "The kitchen tap leaks when turned on."
- The work branch is the separate workbench where the repair is prepared.
- The pull request is the proposal showing what was repaired and asking someone to inspect it before it is accepted.

In software:

- An **issue** describes work that may need to be done.
- A **branch** gives a developer an isolated line of work in Git.
- A **pull request (PR)** proposes merging commits from one branch into another and provides a place to review that proposal.

An issue can exist before anyone writes code. A pull request usually exists after a contributor has made commits they want considered. A pull request can refer to one or more issues, but the two records are not interchangeable.

Issues are useful for bugs, feature requests, documentation tasks, technical chores and questions that need tracking. A short question with no lasting work may fit a discussion better than an issue; use the project's own contribution guidance.

## The anatomy of a useful issue

![An issue report is organised into a clear problem statement, observed and expected results, reproducible steps, evidence, environment details and completion criteria.](./issue-report-anatomy.svg)

A useful issue answers several questions. Not every issue needs every field, but a bug report should normally include the following.

### A descriptive title

The title should identify the problem or requested outcome. It is the label people scan in a long issue list.

Weak title: "Not working"

Better title: "Password reset link opens an expired-session page"

A good title is specific without becoming a full paragraph. Avoid vague urgency labels such as "URGENT!!!" unless the project's triage policy uses them.

### What happened?

Describe the **observed behaviour**: what the application actually did. Use facts rather than guesses about the cause.

Example: "After I submit the password-reset form, the page displays 'Session expired' and no reset email arrives."

Do not state a suspected cause as if it were confirmed. "The API is broken" is a guess unless you have evidence. "The browser displays a 500 response after submitting the form" is an observation.

### What did you expect?

Describe the **expected behaviour**: what should have happened instead.

Example: "The application should display a confirmation message and send a password-reset email to the registered address."

The difference between observed and expected behaviour defines the problem clearly.

### How can someone reproduce it?

A **reproduction step** is an instruction another person can follow to observe the same behaviour.

Use numbered steps, begin from a known starting state and include only the actions needed.

Example:

1. Open the sign-in page in a fresh browser session.
2. Select "Forgot password".
3. Enter the email address of a test account.
4. Submit the form.
5. Observe the message displayed on the page.

If the problem happens only sometimes, say so. Mention whether it occurs on every attempt, after a particular sequence, or only with a particular type of account.

### Evidence and environment

Evidence helps a developer verify what you observed. It may include a screenshot, a short screen recording, a relevant error message, a request identifier or a sanitised log excerpt.

Environment details may include:

- Operating system and version.
- Browser and version.
- Application version or commit, if known.
- Device type or screen size when relevant.
- Whether the problem occurs in development, testing or production.

Share only information the project is allowed to receive. Remove passwords, access tokens, session cookies, private customer details, personal data and confidential business information from screenshots and logs. Never attach a database dump or a raw environment file merely to make a report look complete.

### Acceptance criteria

**Acceptance criteria** are clear conditions that must be true before the work can be considered complete. They turn a broad request into something that can be checked.

For the password-reset example:

- A registered test account can request a reset link.
- The confirmation page does not reveal whether an unrelated email address has an account.
- A valid reset link opens the password-update form.
- An expired or already-used link produces a clear, safe message.
- Automated tests cover the successful and expired-link cases.

Acceptance criteria should describe outcomes, not dictate an implementation unless the implementation itself is a project requirement.

## A complete example: report a search bug

Suppose a library website returns books when a visitor searches for "history", but returns an empty page when the visitor enters "History" with a capital H. You have tested this on a recent version of the site.

A weak report would say: "Search is broken."

A stronger report is:

**Title:** Search returns no results when the query begins with a capital letter

**Problem:** Searching for a title with an uppercase first letter returns an empty result list, although the same query in lowercase returns matching books.

**Steps to reproduce:**

1. Open the catalogue.
2. Search for "History".
3. Note that the result list is empty.
4. Search for "history".
5. Note that matching books appear.

**Expected result:** Search should return the same matching books regardless of the query's letter case, unless the product intentionally supports case-sensitive search.

**Observed result:** The uppercase query returns no visible results; the lowercase query returns matches.

**Environment:** Catalogue version 2.4, Chrome on Windows 11. Tested on the public test environment.

**Evidence:** Attach two screenshots showing the different result lists. Remove any personal information visible in the browser.

**Acceptance criteria:**

- Search results are consistent for uppercase and lowercase versions of the same query.
- Existing search behaviour for punctuation and spaces is not unintentionally changed.
- Automated tests cover the case difference.

Notice what the report does not do: it does not claim that a particular database query or function is responsible. The developer can investigate the cause without being forced toward an unproven solution.

## A different kind of issue: request a feature

A feature request should describe the user need and the benefit, not only a preferred button or technical design.

Weak request: "Add a blue export button."

Better request: "As a teacher, I need to export a class attendance summary as a CSV file so that I can prepare monthly records in a spreadsheet."

Then add context:

- Who needs the capability?
- What are they trying to accomplish?
- What is difficult about the current workflow?
- What outcome would make the request useful?
- What should be excluded from the first version?

A proposed solution may be included, but make it clear when it is only an idea. The project may find a simpler way to meet the underlying need.

## Creating and organising an issue on GitHub

In a repository where issues are enabled:

1. Open the repository on GitHub.
2. Select **Issues**.
3. Select **New issue**.
4. Choose a relevant template when the repository provides one, or open a blank issue.
5. Enter a descriptive title and complete the relevant fields.
6. Review the report for secrets, private data and duplicate issues.
7. Submit the issue.

GitHub may suggest similar existing issues while you write. Check those suggestions before creating a duplicate. If an existing issue already describes the same problem, add useful evidence or context there instead of opening another copy.

### Labels, assignees and milestones

Labels, assignees and milestones help a team organise its work:

- A **label** is a tag such as "bug", "documentation", "good first issue" or "needs reproduction". Labels help people filter and understand the type or state of work.
- An **assignee** is the person responsible for moving the issue forward. Assign someone only when the team agrees that person owns the task.
- A **milestone** groups issues and pull requests around a release or meaningful target. It is not a promise that a date is guaranteed.

A project may also use GitHub Projects to organise work in a board or table. Do not add labels or milestones at random; follow the repository's naming and triage conventions.

### Issue templates

An **issue template** is a reusable form that asks contributors for the information a project needs. Templates improve consistency, especially for common bug reports.

For example, a simple bug template can ask for:

~~~markdown
## Describe the problem
What happened?

## Expected behaviour
What did you expect?

## Steps to reproduce
1.
2.
3.

## Evidence
Attach a screenshot or sanitised log excerpt.

## Environment
- Operating system:
- Browser or application version:
- Project version:

## Acceptance criteria or impact
What outcome would resolve the problem?
~~~

A repository maintainer can add templates through the repository's issue-template settings or files under the .github/ISSUE_TEMPLATE directory. A template is a prompt for useful information, not a substitute for thinking carefully about the problem.

## Connect an issue to a pull request

An issue can remain open while work is being prepared. When a contributor opens a pull request to address it, they can mention the issue in the pull request description.

For example:

~~~text
Closes #42
~~~

The number is an example. Replace it with the real issue number in the same repository. GitHub recognises closing keywords such as **Closes**, **Fixes** and **Resolves** when used in the right context. When the linked pull request is merged into the repository's default branch, GitHub can automatically close the issue.

A simple mention such as "Related to #42" links the records but does not request automatic closure. GitHub interprets closing keywords only when the pull request targets the repository's default branch. A stacked PR whose base is another feature branch will not automatically close the issue, even when that PR is merged. In a stack, use a normal reference or manual link on the intermediate PR, then put the closing keyword on the final PR that targets the default branch and completes the issue.

## Issue etiquette and safe reporting

An issue is a shared work record. Write as though the person reading it is a colleague who wants to help but was not present when the problem occurred.

- Be factual and respectful. Criticise the behaviour of the software, not the person who wrote it.
- Search for existing issues before creating a duplicate.
- Keep one issue focused on one coherent problem or outcome.
- Do not use an issue to demand an immediate response from a named developer.
- Add new findings to the existing issue when they belong to the same problem.
- Avoid sharing credentials, private customer data or confidential information.
- Do not assume that an issue is a promise, a scheduled delivery date or an accepted design. The project still needs to triage it.

If a security vulnerability is suspected, follow the repository's private security-reporting instructions. Do not publish exploit details or sensitive vulnerability information in a public issue.

## Practical exercise: write a complete issue

Use a practice repository or the sample below.

A weather dashboard displays a temperature of 0 degrees for every city, even though the API response contains different temperatures.

Create a draft issue with:

1. A title that identifies the incorrect behaviour.
2. A short problem statement.
3. Observed and expected results.
4. Numbered reproduction steps.
5. Relevant environment and evidence.
6. Three or more acceptance criteria.
7. A proposed label, such as "bug", if the repository uses one.

Then write a second issue for a feature request: allow a visitor to switch between Celsius and Fahrenheit. Keep the user need separate from the suggested implementation details.

### Answer guidance

A suitable bug title is "Dashboard displays 0 degrees for every city". The report should state that the displayed value is the same for several cities even when the received API values differ. Reproduction steps should name the test cities and explain how to refresh the dashboard. The evidence should include sanitised sample responses and screenshots, with no API key or private account data.

Acceptance criteria might include: the dashboard displays the correct city-specific value; the selected unit is labelled; empty or invalid API values produce an understandable state; and automated tests cover more than one city.

A suitable feature title is "Allow visitors to choose Celsius or Fahrenheit". The user need is to read temperatures in a familiar unit. Acceptance criteria should say what the visitor can select, whether the choice is remembered, and how the unit label and converted value behave. Do not assume the feature must use a particular button or storage technology.

## Common mistakes

- **Writing "it is broken".** State exactly what happened and how to reproduce it.
- **Mixing facts with guesses.** Label suspected causes as hypotheses, not confirmed findings.
- **Leaving out the expected result.** Explain what should have happened.
- **Opening one giant issue for unrelated work.** Split distinct outcomes into separate issues and link them when they share context.
- **Writing a solution before explaining the need.** Describe the user problem first; a design can be discussed afterwards.
- **Attaching unsafe evidence.** Remove tokens, cookies, personal data and confidential information.
- **Creating duplicates.** Search the issue list and contribute to an existing report when appropriate.
- **Treating an issue as a pull request.** An issue tracks work; a pull request proposes code changes.

## Summary

An issue is a trackable record of a problem, improvement or task. A strong report gives the reader a clear title, a factual description, observed and expected behaviour, reproduction steps, relevant evidence and a testable definition of completion. Feature requests should explain the user need before prescribing a design.

Use labels, assignees, milestones and templates according to the repository's conventions. Keep issues focused, respectful and safe. A pull request can link to an issue using a closing keyword such as "Closes #42"; automatic closure happens when the relevant PR is merged into the default branch.

## Key terminology

| Term | Meaning |
|---|---|
| Issue | A trackable record of a problem, task, idea or question in a project. |
| Pull request (PR) | A proposal to merge changes from one branch into another, with discussion and review. |
| Observed behaviour | What the application actually did. |
| Expected behaviour | What the application should have done. |
| Reproduction steps | A sequence of actions another person can follow to see the same problem. |
| Evidence | Relevant screenshots, logs or examples that support a report. |
| Acceptance criteria | Conditions that must be satisfied for the work to count as complete. |
| Label | A tag used to categorise or filter work. |
| Assignee | The person responsible for progressing an issue. |
| Milestone | A group of issues and pull requests associated with a release or target. |
| Issue template | A reusable form that prompts contributors for useful information. |
| Triage | The process of reviewing new reports, checking priority and deciding what should happen next. |

## Knowledge check

1. What is an issue, and how is it different from a pull request?
2. Why is "Search is broken" a weak issue title?
3. What is the difference between observed and expected behaviour?
4. Why should reproduction steps begin from a known state?
5. Give two examples of useful environment details.
6. What are acceptance criteria, and why should they be testable?
7. What is the purpose of labels and assignees?
8. Why should a contributor search for duplicates?
9. What information must be removed from screenshots and logs?
10. What does "Closes #42" communicate in a pull request description?

### Expected answers

1. An issue tracks a problem, idea or task; a pull request proposes a set of code changes for review and merging.
2. It does not identify which feature fails or what the observed problem is.
3. Observed behaviour is what happened; expected behaviour is what should have happened.
4. A known starting state makes the report repeatable and easier to investigate.
5. Examples include operating system, browser version, application version, device type or test environment.
6. They are completion conditions that allow the team to verify the outcome.
7. Labels categorise work; assignees identify the person responsible for progressing it.
8. A duplicate fragments discussion and wastes effort.
9. Passwords, tokens, cookies, private personal data and confidential information.
10. It links the pull request to issue 42 and requests automatic closure when the qualifying PR is merged into the default branch.

## Further reading

- [GitHub Docs — Creating an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)
- [GitHub Docs — About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues)
- [GitHub Docs — Syntax for linking issues and pull requests](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- [GitHub Docs — About issue and pull request templates](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests)
