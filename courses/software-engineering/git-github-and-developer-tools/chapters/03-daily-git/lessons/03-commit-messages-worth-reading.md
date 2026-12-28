---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03-L03
title: "Commit Messages Worth Reading"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 3
tags: "commit-messages,git-history,engineering-practice"
---

# Commit Messages Worth Reading

## Why this matters

A commit saves a project checkpoint, but its message helps a future reader understand why the checkpoint exists.

Imagine opening a history six months from now. You see these messages:

~~~text
update
changes
final fix
work
done
~~~

They tell you almost nothing. You may need to open every commit and inspect every patch to discover what happened.

Now compare:

~~~text
Explain how password reset links expire
Validate empty email addresses
Add a retry limit to the import job
~~~

These messages give a reader a useful first clue. A good message does not replace the code diff, but it makes history easier to scan and understand.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why commit messages are part of a useful project history.
- Write a clear subject line describing one focused change.
- Add a body when the reason or context needs more explanation.
- Distinguish a useful message from a vague or misleading one.
- Recognise Conventional Commits as an optional team convention.
- Review messages in the history and improve the quality of future commits.

## A commit message is a label for future readers

Think of a commit message like the label on a storage box. A label saying “stuff” is not helpful. A label saying “winter clothes — packed in October” gives the next person a useful clue.

A commit message should help another developer understand the purpose of a change without forcing them to read the entire patch first.

The message is not a place to write a full diary of every keystroke. It is a concise explanation of the change and, when needed, the reason behind it.

## A useful structure

![Commit-message anatomy showing a concise subject line followed by a blank line and an optional body explaining the motivation.](./03-commit-message-anatomy.svg)


A common structure is:

~~~text
Short subject line

Optional body explaining context, motivation,
important details or trade-offs.
~~~

The first line is the **subject**. It should summarise the main change.

The optional **body** explains information that cannot fit naturally in the subject. It may explain why the change was needed, what decision was made, or which limitation remains.

Git's own project guidance recommends a concise subject, often around 50 characters, followed by a blank line and a more detailed body when needed. Treat that as a useful convention, not a strict rule that every repository must enforce. A team's existing policy takes priority.

## Write the subject clearly

A useful subject usually:

- describes one main change;
- starts with a clear action when that style suits the project;
- avoids unnecessary words;
- uses enough detail to distinguish it from neighbouring commits;
- does not claim that work is finished if it is not.

Many projects use the imperative mood: write the subject as though you are giving a short instruction to the codebase.

Examples:

| Vague message | Better message |
|---|---|
| update | Add search to the book list |
| fix bug | Reject empty email addresses |
| changes | Explain database setup in README |
| remove stuff | Remove unused dashboard styles |
| final | Add validation to the signup form |
| work on API | Return a clear error for missing records |

Imperative wording often sounds like “Add”, “Fix”, “Remove” or “Document”. The important point is clarity, not grammar for its own sake.

## Keep one commit focused

A **focused commit** records one understandable unit of work. It should be small enough that a reviewer can understand what changed and why.

Suppose you are building a reading tracker and make three unrelated changes:

- add a feature that filters books;
- correct a spelling error in the README;
- change the footer colour.

Putting all three into one commit with the message “Update project” makes the history harder to understand. They could be separate commits with focused subjects.

This does not mean every one-line edit requires a separate commit. Related changes belong together. The skill is choosing a boundary that makes sense.

## When to add a message body

A body is useful when the subject alone does not explain the reason.

Example:

~~~text
Limit repeated import attempts

Some failed imports were retried indefinitely when the
remote service remained unavailable. Stop after three
attempts so the job can fail visibly and be investigated.
~~~

The subject says what changed. The body explains the problem and the reasoning behind the limit.

A body is less useful when it merely repeats the subject:

~~~text
Add book search

This commit adds book search.
~~~

That adds no meaningful context.

You do not need a body for every small commit. Use it when a future reader would benefit from additional information.

## Worked example: create a useful commit

Use a practice repository. Make a small change to README.md, such as adding a section explaining how to run the project.

First inspect your work:

~~~bash
git status
git diff
~~~

Stage the file and review the staged version:

~~~bash
git add README.md
git diff --staged
~~~

Think about the reader. A message such as “update” does not identify the work. A more useful message might be:

~~~bash
git commit -m "Document local setup steps"
~~~

Now inspect the history:

~~~bash
git log --oneline -3
~~~

The new subject should be understandable without opening the diff.

### Create a message with a body

When a change needs more context, you can provide separate paragraphs with repeated -m options:

~~~bash
git commit -m "Limit failed login attempts" -m "Stop after five unsuccessful attempts so repeated guesses do not continue indefinitely."
~~~

This is convenient for a practice example. For a longer body, you can run git commit without -m and write the message in the editor Git opens. The exact editor depends on your Git configuration.

Do not run a commit command until the intended changes are staged and you have reviewed them.

## A second example: write for the problem, not just the file

Imagine a signup form accepts a blank email address. You update the validation logic.

Weak message:

~~~text
Change signup
~~~

Better message:

~~~text
Reject blank email addresses
~~~

The better message tells the reader the behaviour that changed. It does not merely name a file.

Now imagine you are changing the logic because blank addresses were being stored and causing account notifications to fail. A body could add that reason:

~~~text
Reject blank email addresses

Prevent empty values from reaching account creation,
where they cause notification and recovery problems.
~~~

The message still avoids listing every line changed. The patch provides those details.

## Conventional Commits: an optional shared format

Some teams use a format called **Conventional Commits**. It places a type before the subject, often followed by a colon:

~~~text
feat: add book search
fix: reject blank email addresses
docs: explain local setup
test: cover empty import files
refactor: simplify date parsing
~~~

Common types include:

| Type | Common purpose |
|---|---|
| feat | Add a feature. |
| fix | Correct a bug. |
| docs | Change documentation. |
| test | Add or update tests. |
| refactor | Restructure code without intending to change behaviour. |
| chore | Perform maintenance that does not fit another category. |

This format is a convention, not a Git requirement. Git accepts many kinds of commit messages. Before using a format in a shared project, follow the repository's contribution guide or team agreement.

Do not add a type merely because it looks professional. The message should still describe the actual change accurately.

## A practical message checklist

Before committing, ask:

1. Can someone understand the main change from the first line?
2. Does this commit contain one coherent unit of work?
3. Does the message describe what the change does, rather than saying only “updated files”?
4. Is a body needed to explain the motivation or a trade-off?
5. Does the message honestly describe what was changed?

This quick review takes only a few seconds and makes the history more useful.

## Practical exercise: repair a messy history

Create a practice repository and make five small commits. Use these pretend changes:

- add a README title;
- document how to run the project;
- add a sample data file;
- correct a spelling mistake;
- add a note about the sample data.

First write vague subjects on paper:

~~~text
update
fix
new file
changes
done
~~~

Now replace them with specific messages. For example:

~~~text
Add project title to README
Document local run instructions
Add sample reading data
Correct project description spelling
Explain the sample data format
~~~

Create the commits and inspect them:

~~~bash
git log --oneline
~~~

Ask a classmate to read only the commit subjects and describe the progression of the project.

### Answer guidance

A reader should be able to understand the order of work from the messages without opening every diff. Exact wording can vary. The key qualities are accuracy, clarity and focus.

## Common mistakes

- **Writing messages only for yourself.** Future collaborators, maintainers and your future self need to understand the history too.
- **Using vague subjects.** “Update” or “fix” does not say what changed.
- **Writing an entire implementation diary.** Put detailed technical changes in the code review or documentation when appropriate; keep the subject focused.
- **Combining unrelated tasks.** A focused commit is easier to review, revert and understand.
- **Treating a 50-character subject as a law.** It is a widely used guideline, not a Git rule.
- **Using Conventional Commits without checking the project convention.** Agree on a format with the team.
- **Claiming more than the code does.** A message such as “Secure login completely” is misleading if the change only validates one field.

## Summary

A commit message is a useful label for the future reader of your project history. Use a clear subject to describe the main change and add a body when the motivation or context needs explanation. Keep commits focused and accurate.

Imperative subjects and concise first lines are common conventions. Conventional Commits is an optional shared format, not a requirement imposed by Git.

## Key terminology

| Term | Meaning |
|---|---|
| Commit message | The text attached to a commit to describe its purpose. |
| Subject | The first line of a commit message. |
| Body | Optional additional explanation after a blank line. |
| Focused commit | A commit that records one understandable unit of related work. |
| Imperative mood | A form of writing that expresses an action, such as “Add search”. |
| Conventional Commits | A community convention for structuring commit subjects with types such as feat and fix. |
| Motivation | The reason a change was needed. |
| Trade-off | A benefit gained at the cost of a limitation or disadvantage. |

## Knowledge check

1. Why does a commit need a useful message?
2. What is the subject line?
3. When is a body helpful?
4. Why should a commit usually contain one coherent unit of work?
5. Is a 50-character subject mandatory in Git?
6. Is Conventional Commits required by Git?
7. Which message is more useful: “update” or “Reject blank email addresses”?
8. What belongs in the patch rather than a long commit subject?

### Expected answers

1. It helps future readers understand the purpose of the change.
2. The first line that summarises the commit.
3. When the reason, context or trade-off needs explanation.
4. Focused commits are easier to review, understand and manage.
5. No. It is a common guideline.
6. No. It is an optional convention that a project may adopt.
7. “Reject blank email addresses” because it describes the behaviour changed.
8. Detailed line-level implementation changes are shown by the patch.

## Further reading

- [Pro Git — Commit Guidelines](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project)
- [Git User Manual — Creating good commit messages](https://git-scm.com/docs/user-manual)
- [Conventional Commits — Specification](https://www.conventionalcommits.org/en/v1.0.0/)
