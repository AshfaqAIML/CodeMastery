---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01-L02
title: "The Problem You Already Have"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 25
order: 2
tags: "git,version-control,beginner,project-management,file-history"
---

# The Problem You Already Have

## Why this matters

In the previous lesson, you learned that Git records changes to a project and GitHub provides a place and tools for collaboration. Before learning commands, it helps to feel the problem these tools solve. Imagine writing an assignment, a small website or a Python program without any reliable record of its earlier states. You make a change, discover that it broke something, and cannot remember exactly what the old version contained.

Many beginners try to solve this with extra copies of folders. It feels safe at first. Over time, however, the copies become confusing. This lesson examines that everyday problem so that version control feels like a practical solution rather than a collection of mysterious commands.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain folder-copy chaos in your own words.
- Identify common problems caused by manually named project copies.
- Explain why two people editing separate copies can create conflicting changes.
- Distinguish a backup copy from a useful change history.
- Describe the limits of manual file copying before introducing Git.

## The folder-copy trap

Suppose you are building a small website called ShopSite. You finish the first version and copy the whole folder before trying a new design.

After a few days, your computer contains folders such as:

~~~text
ShopSite/
ShopSite-new/
ShopSite-final/
ShopSite-final-2/
ShopSite-final-latest/
ShopSite-final-latest-fixed/
~~~

This is **folder-copy chaos**: several copies of one project exist, but the names do not reliably tell you which changes each copy contains or which one should be treated as the current version.

Think of writing a school assignment on paper. You finish a draft, photocopy it, make corrections on one copy, then photocopy that one and correct a different paragraph on another. After several rounds, you have many papers. The problem is no longer making changes; it is knowing which paper contains the correct set of changes.

A folder name such as ShopSite-final-latest-fixed is only a label written by a person. It does not prove that the folder contains every correct change.

![Manual project copies multiply, while their actual differences and correct order become difficult to identify.](./02-folder-copy-chaos.svg)

## Five problems that appear as a project grows

### Losing track of the latest version

You may open ShopSite-final-2 because it looks current, only to discover that the navigation fix exists in ShopSite-new. If you copy files between folders by hand, you must remember which files changed and where the newest copy lives.

The computer has stored your folders, but it has not stored a trustworthy explanation of how one version became another.

### Mystery changes

You open a file and notice that a function or paragraph is different. Who changed it? When? Why? Was it an intentional improvement or an accidental edit?

Without a change record, you may understand what the file contains now but have no easy way to understand the decision that produced it.

### Accidental overwrites

Imagine that you fix a spelling mistake in README.md in one folder and repair a calculation in invoice.py in another. You then copy the second folder over the first. The spelling correction may disappear because you replaced a whole folder instead of combining the independent changes carefully.

This is an **overwrite**: a newer copy replaces data that you still needed.

### Difficult recovery

You try a large redesign. It takes hours, but the result is worse than the earlier version. If your only safety measure was a folder copy made before the redesign, you must work out which files to retrieve and whether any useful changes were made afterward.

Recovery becomes a manual search rather than a clear decision.

### Collaboration becomes risky

Suppose two people receive the same starting folder.

- Amina changes the navigation menu.
- Bilal corrects the price calculation.
- Both continue working without seeing the other's changes.

If they return two complete folders, someone must compare and combine the files. If both changed the same section, one change may overwrite the other. Even when they changed different files, combining the copies correctly requires care.

This is the basic collaboration problem: people need to work independently without losing one another's work.

## A worked example: two copies, two useful changes

Start with a file named pricing.txt:

~~~text
Product: Notebook
Price: 100
Discount: 10
~~~

Amina receives a copy and changes the price:

~~~text
Product: Notebook
Price: 120
Discount: 10
~~~

Bilal receives the original copy and changes the discount:

~~~text
Product: Notebook
Price: 100
Discount: 15
~~~

Both changes are useful. If Amina's entire file simply replaces Bilal's file, the discount correction is lost. If Bilal's entire file replaces Amina's, the price correction is lost.

The desired result is:

~~~text
Product: Notebook
Price: 120
Discount: 15
~~~

A person can combine these two changes manually because the example is small. In a real project, however, there may be hundreds of files and thousands of lines. The task becomes difficult to check reliably.

Now change the example: both people edit the same Price line. Amina changes 100 to 120, while Bilal changes 100 to 110 after checking a supplier invoice. There are now two competing edits to the same part of the file. A tool cannot decide which business decision is correct merely by comparing text. A person must examine the context and choose the intended result.

That situation is called a **conflict**. Git can help identify overlapping changes and provide a safe place to resolve them. It cannot decide the correct business meaning for you. You will learn the conflict-resolution workflow in the branching and merging chapter.

## Why a backup is not the same as version control

A backup is a copy kept so that data can be restored after loss. Backups are important, and Git does not remove the need for a sensible backup strategy.

Version control focuses on a different question: how did the project change over time, and which changes belong together?

A useful change record can tell you:

- What files changed.
- Which change was saved at a particular point.
- Who recorded the change.
- When it was recorded.
- A message describing the reason for the change.

Git stores this history in the repository. It can do so on your own computer without an internet connection. A remote copy on a service such as GitHub is a separate step that can provide collaboration and another copy of the repository.

Do not assume that installing Git automatically backs up your computer or uploads every file. Git tracks what you tell it to track, and a commit is created only when you record one.

## Mini investigation: experience the problem yourself

Create a temporary folder named manual-version-practice. Inside it, create a file named plan.txt:

~~~text
Project: Personal Website
Home page: Draft
Contact page: Not started
~~~

Make a copy of the folder named manual-version-practice-copy. In the original file, change the Home page to Ready. In the copy, change the Contact page to Draft.

Now compare the two files. Write down:

1. Which change exists only in the original?
2. Which change exists only in the copy?
3. What final file should contain both changes?
4. What would you need to do if both copies changed the same line differently?

The purpose is not to prove that folder copying is always wrong. Copies are useful for backups and transfers. The exercise shows that copies alone do not provide a reliable, searchable history or a controlled way to combine ongoing work.

## Practical exercise

Create a short note describing one project you have worked on or might build. List at least three ways manual copies could create confusion in that project.

Then draw or write a timeline with three versions:

- Version A: the first working version.
- Version B: a new feature is added.
- Version C: a bug fix is made.

Explain how you would answer these questions if you only had three folders: Which version contains the feature? Which version contains the bug fix? Did Version C also include the feature? What happens if the bug fix was made in a different copy?

### Answer guidance

A strong answer identifies that filenames do not reliably describe the contents of each copy. You might know that Version B contains the feature and Version C contains the fix, but you cannot safely assume that Version C also contains the feature unless you checked how it was created. The important missing information is the recorded relationship between versions and the exact changes made between them.

## Common mistakes

- Assuming that the folder with the newest date is automatically the correct project version.
- Believing that a folder named final is guaranteed to contain every completed change.
- Treating a backup as a full history of development decisions.
- Assuming two copies can be combined safely by replacing one with the other.
- Expecting a version-control tool to decide which of two conflicting business changes is correct.
- Assuming Git automatically uploads or backs up files as soon as it is installed.

## Summary

Manual folder copies can preserve data, but they become unreliable as a project changes. They make it hard to identify the latest version, explain mystery changes, avoid overwrites, recover earlier work and combine contributions from different people. Version control addresses the need for an organised change history. In the next lesson, you will learn what this history gives you in practical terms.

## Key terminology

- **Folder-copy chaos:** Confusion created by keeping many manually named copies of one project.
- **Version:** A particular state of a project's files at a point in its development.
- **Backup:** A separate copy kept so data can be restored after loss.
- **Overwrite:** Replacing existing content with other content, potentially losing useful changes.
- **Change history:** A record of how a project's content changed over time.
- **Conflict:** A situation in which competing edits need a person to decide how the final content should look.
- **Collaboration:** Working with other people on the same project while coordinating changes.

## Knowledge assessment

1. What is folder-copy chaos?
2. Why is ShopSite-final-latest-fixed not a reliable description of a project's history?
3. Name three risks created by keeping many manual project copies.
4. In the pricing example, why could replacing one full file with the other lose a useful change?
5. What is a conflict?
6. How is a backup different from version control?
7. Does installing Git automatically upload a project to GitHub? Explain.
8. What information would make a project change easier to understand later?

## Further reading

- Pro Git, Getting Started — About Version Control: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
- GitHub Docs, About Git: https://docs.github.com/en/get-started/using-git/about-git
- Git documentation, gittutorial: https://git-scm.com/docs/gittutorial
