---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06-L03
title: "Reviewing Code like a Professional"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH06
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 3
tags: "code-review,review-comments,github-reviews,testing,secure-code"
---

# Reviewing Code like a Professional

## Why this matters

Imagine a colleague gives you a draft of an important report. A useful reviewer does not simply say "bad work" or rewrite every sentence in their own style. They check whether the report answers the right question, identify specific problems, explain why those problems matter and help the author improve the result.

Code review is the same kind of professional collaboration. A **code review** is a deliberate inspection of proposed code changes before they become part of a project. It helps a team find defects, question unclear decisions, share knowledge and keep the codebase understandable.

In the previous lesson, you learned how a pull request gathers a proposal, its diff, checks and discussion in one place. This lesson teaches you how to inspect that proposal and give feedback that is both technically useful and respectful.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of code review and what it cannot guarantee.
- Review a pull request systematically, file by file.
- Check correctness, tests, readability, security, compatibility and other important qualities.
- Write specific, actionable review comments that explain the reason for a concern.
- Distinguish blocking problems from non-blocking suggestions and style preferences.
- Submit an appropriate review decision on GitHub.
- Respond to review feedback professionally and resolve discussion threads accurately.

## Prerequisites

You should know how a pull request works, how to inspect its changed files and why the project uses issues and branches. You do not need to be an expert in every language to ask clear questions about a change.

## What a reviewer is responsible for

A reviewer is not trying to prove that the author made a mistake. The reviewer's job is to help answer:

- Does the change solve the intended problem?
- Does it behave correctly for normal and unusual inputs?
- Is there enough evidence that the important behaviour is tested?
- Can another developer understand and maintain the change?
- Could it expose data, weaken permissions or create a security problem?
- Does it affect existing users, integrations or supported environments?
- Does the documentation describe the new behaviour accurately?

A review is a second line of defence, not a mathematical proof that software has no bugs. Reviewers have limited time and context. Automated tests, static analysis, security tools, monitoring and careful design all contribute to quality; none should be treated as a replacement for every other method.

## A systematic review process

![A code review checklist groups questions about purpose, correctness, tests, maintainability, security, compatibility and communication.](./code-review-checklist.svg)

### Understand the purpose before reading every line

Start with the PR title and description. Find the linked issue if there is one. Identify the problem, the intended result and the boundaries of the change.

Ask yourself:

- What user or system behaviour should change?
- What should remain unchanged?
- Which files are likely to contain the main implementation?
- Are there special risks or areas the author wants reviewed?

Without this context, you can spend time commenting on lines that do not matter to the goal.

### Inspect the changed files

Open the **Files changed** area and read the diff. A diff shows additions and removals relative to the base branch.

Review one file at a time. Start with the files most central to the behaviour, then inspect supporting tests, configuration, documentation and generated files. GitHub lets reviewers mark files as **Viewed** to track their progress. Use that only after actually reviewing the file; it is a progress marker, not a certificate of correctness.

Look for unexpected changes:

- Debug output left in the code.
- Temporary files or local environment settings.
- Unrelated formatting changes that hide the important lines.
- Credentials, tokens, private URLs or customer data.
- Generated build output that the repository does not normally track.
- A dependency or configuration change that was not mentioned in the PR description.

### Check correctness and edge cases

Read the changed logic as a set of decisions. Follow the normal path, then ask what happens when data is missing, empty, invalid, delayed or unexpectedly large.

For a search feature, for example, consider:

- A normal query with matching results.
- A query with no results.
- Uppercase and lowercase input.
- Leading or trailing spaces.
- Empty input.
- Special characters or unusually long input.
- A failed or slow response from the search service.

You are not required to invent every possible edge case. Focus on cases that are realistic for the feature and where a failure would matter.

Check that error handling is clear and that the code does not silently hide a failure. Ask whether a condition can be reached, whether a value can be missing and whether the change preserves the intended behaviour.

### Check the tests

Tests are executable examples of expected behaviour. Look for tests that cover the new outcome and the important failure conditions.

Ask:

- Does the test fail when the bug is present and pass after the fix?
- Does it test observable behaviour rather than only repeating implementation details?
- Are the important edge cases represented?
- Are tests deterministic, or do they rely on an unstable network, clock or external service?
- Does the PR report accurately state which checks were run?

A test suite can pass while a feature still has a defect. The test may not cover the faulty path. Equally, a test failure may be unrelated to the PR; investigate rather than assuming either explanation.

### Check readability and maintainability

Code will be read again after the review. Look for clear names, sensible boundaries and a level of complexity appropriate to the problem.

Ask:

- Does a function or component have one understandable responsibility?
- Do names reveal the purpose of values and functions?
- Is important logic duplicated?
- Is a complicated block hiding a simple rule?
- Is a comment explaining a reason that is not obvious from the code?
- Does the change follow established conventions in nearby code?

Do not request a personal style preference when the project already has a formatter or linter. Let automated tools handle mechanical formatting so human review can focus on meaning.

### Check security and privacy

Think about what untrusted input can reach and what authority the changed code receives.

Examples of review questions include:

- Is user input validated and handled safely?
- Can a user access data that belongs to someone else?
- Does the change expose a token, password, secret or private identifier?
- Are permissions checked on the server, not only hidden in the interface?
- Are logs likely to include sensitive information?
- Does a new dependency or external service introduce a meaningful risk?

Do not ask an author to paste a live secret into a public PR to prove a configuration works. Secret material should be handled through approved secret-management facilities and private reporting processes.

### Check compatibility, performance and accessibility

A correct feature can still break existing users.

Consider whether the change affects:

- Existing API clients, database schemas, data formats or command-line options.
- Older supported browsers, operating systems or language versions.
- Large datasets, repeated requests or expensive computations.
- Keyboard access, screen-reader names, colour contrast and visible focus.
- Documentation, help text, error messages or migration steps.

Not every PR touches every area. Apply the checks that make sense for the change rather than demanding a full audit for a tiny documentation typo.

## Write useful review comments

A review comment should identify a specific location or behaviour, explain the concern and suggest a useful next step.

Weak: "This is wrong."

Better: "Could this handle an empty search query? The new code calls the service with an empty value, but the existing endpoint returns all records in that case. Please confirm the intended behaviour and add a test for it."

A useful comment commonly includes:

1. **Location:** Point to the exact line or behaviour.
2. **Observation:** Explain what you noticed.
3. **Impact:** Explain why it matters.
4. **Action:** Ask a clear question or suggest a next step.

Avoid insulting language, sarcasm and assumptions about the author's ability. Talk about the code and its effects. Prefer a question when you are uncertain rather than presenting a guess as a fact.

### Blocking and non-blocking feedback

Not every comment has the same importance. Make the distinction clear.

- **Blocking concern:** A defect, security issue, missing requirement or meaningful risk that should be resolved before merge.
- **Suggestion:** A possible improvement that is useful but not essential to the stated goal.
- **Nit or preference:** A very small style or wording observation that should not delay the change unless it violates project conventions.

Use severity labels or wording consistently with the team's review policy. Do not call every preference a blocker. A reviewer should explain the impact rather than relying on a label alone.

Example of a blocking comment:

"Could we check the account ownership before returning this record? As written, a signed-in user may be able to request another user's record by changing the identifier. This is an access-control concern, so I recommend resolving it before merge."

Example of a non-blocking suggestion:

"Consider extracting this repeated date-formatting expression into the existing helper. It is not required for this fix, but it may reduce duplication if this logic is used in another screen."

## Submit a review on GitHub

After examining the diff and writing any comments, use GitHub's review submission action. Depending on the situation, select:

- **Approve:** You believe the change is ready from your review perspective.
- **Request changes:** You found a concern that should be addressed before merging.
- **Comment:** You want to provide feedback without recording approval or a blocking request.

Add a concise summary when submitting. A useful summary says what you reviewed, notes important concerns and explains the overall decision.

For example:

~~~text
Reviewed the search handling and its tests.

The normal and uppercase query cases are covered. I requested one update
for the empty-query behaviour because it currently returns all records.
The documentation change looks consistent with the new behaviour.
~~~

Follow the repository's rules. Your approval may not be sufficient by itself; the project can require additional reviewers or successful checks.

## Respond to a review as the author

Receiving feedback is part of the development process. Do not treat every comment as a personal criticism.

A professional response can follow this pattern:

1. Read the full comment and inspect the relevant code.
2. Decide whether it identifies a real issue, a useful suggestion or a misunderstanding.
3. Ask for clarification when the requested outcome is unclear.
4. Make the change or explain why you propose a different solution.
5. Push the updated commit and identify the change in your reply.
6. Re-run relevant tests and inspect the new diff.

Example:

~~~text
Good catch. The empty-query path was not covered. I have added a guard
and a regression test in commit 8ab12cd. The test now confirms that an
empty query does not return every record.
~~~

Do not reply with only "done" when the reviewer needs to know what was changed. Do not resolve a conversation thread merely because you have read or acknowledged it. Resolve it when the underlying concern has been addressed, or when the reviewer and author agree that no change is needed. If the thread remains unresolved, leave it open for discussion.

A reviewer should also avoid resolving someone else's concern on their behalf without confirming the resolution.

## Worked example: review a search change

A PR claims to make catalogue search case-insensitive. Its diff changes the query normalisation function and adds a test for uppercase input.

You notice that the code now lowercases the query but does not trim leading spaces. You reproduce the behaviour and confirm that a query with a leading space still returns no result.

A useful comment is:

"Could we trim surrounding whitespace before the search is normalised? A query such as ' History' still returns no matches, while 'History' works. Please add a test for surrounding whitespace if that behaviour is intended."

This comment is useful because it gives a reproducible example, explains the impact and asks for a test. It does not accuse the author or demand a large redesign.

A different reviewer may notice that the PR changes an unrelated colour value. Unless the colour change is intentional and relevant, the reviewer can ask whether it belongs in this PR or recommend separating it.

## Practical exercise: conduct a structured review

Use a practice PR, or ask a partner to prepare a small change that contains:

- A normal search-path change.
- A missing-input edge case.
- One test.
- One unrelated formatting change.
- A documentation sentence that may no longer be accurate.

Review it in this order:

1. Read the PR purpose and identify the intended behaviour.
2. Inspect every changed file.
3. Check correctness and at least two edge cases.
4. Check whether the tests demonstrate the required behaviour.
5. Inspect the documentation and unrelated change.
6. Write one blocking or important comment with evidence.
7. Write one non-blocking suggestion.
8. Write a short review summary and choose the appropriate review outcome.

Then switch roles. As the author, respond to each comment, make agreed changes and explain how they were verified.

### Answer guidance

The review should identify whether the edge case is a real defect and whether the test covers it. A useful blocking comment names the failing input, the observed result and the behaviour required. The unrelated formatting change should be questioned if it makes the PR less focused. Documentation should be updated when it now misrepresents the feature.

A professional review does not have to find a fixed number of defects. It must show that the reviewer understood the purpose, inspected the relevant changes and communicated any important concerns clearly.

## Common mistakes

- **Reviewing without understanding the purpose.** Read the issue and PR description before judging individual lines.
- **Only checking whether tests are green.** Inspect what the tests actually cover and what the code does.
- **Writing vague or hostile comments.** Point to evidence, impact and a useful next action.
- **Turning preferences into blockers.** Separate required corrections from optional improvements.
- **Requesting changes without explaining why.** Explain the behaviour or risk that makes the change necessary.
- **Marking a file as Viewed without reading it.** Use the control only to track a completed review.
- **Resolving a thread after saying "I will fix it".** Resolve it after the concern is addressed or mutually closed.
- **Approving beyond your understanding.** Ask for another reviewer when the change is outside your expertise or has a significant risk.
- **Treating review as a contest.** The shared goal is a safer, clearer project.

## Summary

Code review checks whether a proposed change solves the right problem and can be maintained safely. Start with the goal, inspect each changed file, check correctness and relevant edge cases, examine tests and consider security, compatibility, performance, accessibility and documentation where applicable.

Good review comments are specific, respectful and actionable. Explain the concern and its impact. Distinguish blocking problems from suggestions. Authors should respond to feedback, update the branch, verify the fix and resolve threads only when the issue has actually been addressed.

## Key terminology

| Term | Meaning |
|---|---|
| Code review | A deliberate inspection of proposed code changes before they are accepted. |
| Reviewer | A person who examines a proposed change and provides feedback. |
| Review comment | Feedback attached to a particular line, file or behaviour. |
| Blocking concern | A problem or risk that should be resolved before merge. |
| Non-blocking suggestion | Optional feedback that does not prevent merge. |
| Nit | A very small wording or style observation. |
| Regression test | A test that helps ensure a previously broken behaviour remains fixed. |
| Edge case | A less common input or condition that could expose a problem. |
| Maintainability | How easily future developers can understand and change the code. |
| Compatibility | Whether a change continues to work with supported systems and existing users. |
| Review thread | A discussion attached to a specific part of a pull request. |
| Static analysis | Automated examination of code without running the application in its normal use. |

## Knowledge check

1. What is the main purpose of code review?
2. Why should a reviewer read the PR description before the diff?
3. What is the value of reviewing one file at a time?
4. Name four qualities besides basic correctness that may matter in a review.
5. What makes a review comment actionable?
6. How does a blocking concern differ from a suggestion?
7. Does a successful automated check prove a change is correct?
8. What are the three common review outcomes on GitHub?
9. When should an author resolve a review thread?
10. What should an author do when a review request is unclear?

### Expected answers

1. To inspect the proposed change, find problems early, improve maintainability and share project knowledge.
2. It explains the goal and helps the reviewer focus on relevant behaviour and risks.
3. It keeps the review organised and makes it easier to track which files were actually inspected.
4. Examples include test quality, readability, security, compatibility, performance, accessibility and documentation.
5. It identifies the location or behaviour, explains the concern and impact, and asks for a useful next step.
6. A blocking concern should be resolved before merge; a suggestion is optional and should not stop the PR by itself.
7. No. Checks cover only what they test or analyse.
8. Approve, request changes or comment.
9. After the concern is addressed or the parties agree that no change is needed.
10. Ask a focused question before making an assumption.

## Further reading

- [GitHub Docs — Reviewing proposed changes in a pull request](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request)
- [GitHub Docs — About pull request reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
- [GitHub Docs — Reviewing changes in a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes)
