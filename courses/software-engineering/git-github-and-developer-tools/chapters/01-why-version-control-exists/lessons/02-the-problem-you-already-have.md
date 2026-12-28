---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01-L02
title: "The Problem You Already Have"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 25
order: 2
tags: "version-control,project-files,change-management,beginner"
---

# The Problem You Already Have

## Why this matters

Imagine that you are writing an important assignment. You finish the first version and save it. Later, you make several changes, but you are not sure whether they improved the work. You do not want to lose the earlier version, so you save another copy.

Soon your folder contains:

- \`assignment.docx\`
- \`assignment-final.docx\`
- \`assignment-final-new.docx\`
- \`assignment-final-new-2.docx\`
- \`assignment-final-really-final.docx\`

Which file is correct? Which one contains yesterday's paragraph? Did you remove an important section in the latest copy? You may remember what you intended to do, but the folder itself does not explain what happened.

Software projects face the same problem, except a project can contain hundreds or thousands of files. A small change in one file may affect another. When several people work on the same project, keeping track of all the copies becomes even harder.

This lesson helps you recognise the problem before learning Git commands. The goal is to understand why ordinary file copying is not a reliable way to manage the history of a project.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify the weaknesses of saving many manually named project copies.
- Explain how mystery changes and accidental overwrites happen.
- Describe why comparing two folders is not the same as maintaining a clear project history.
- Recognise the extra difficulties that appear when more than one person edits a project.
- Explain why a repeatable change-management process is needed.

## Prerequisites

None. You only need to understand what a file and a folder are. You do not need Git, GitHub, a programming language or a terminal for this lesson.

## The folder-copy habit

A folder is a container for files and other folders. When a project becomes important, many people create a copy before making a risky change. This feels safe: the original remains untouched while the new copy can be edited.

The problem is that every copy becomes a separate version of the project. A **version** is a particular state of a file or project at a point in its development. If you make copies manually, you must remember which copy represents which state.

Consider a small website project:

~~~text
MyWebsite/
    index.html
    styles.css
    app.js
~~~

You want to redesign the home page. Before starting, you copy the entire folder:

~~~text
MyWebsite/
MyWebsite-before-redesign/
~~~

After a few hours, you change the heading in \`index.html\` and update colours in \`styles.css\`. You also fix a bug in \`app.js\`. The new folder works, so you continue.

The next day, you notice that the old design had a useful function in \`app.js\`. You want to bring that function into the current project. Which file contains the correct function? You must open both copies, compare them and decide what to transfer.

Now imagine making ten copies over several weeks. You have created a history, but it is a history that only you can interpret—and only while you still remember the names and reasons behind the copies.

![Manually copied project folders become difficult to identify and compare.](./02-folder-copy-chaos.svg)

## Mystery changes: what changed, and why?

A **mystery change** is a modification whose purpose or origin is unclear. You open a file and find that several lines are different, but you cannot easily answer:

- Who changed them?
- When did the change happen?
- What problem was the person trying to solve?
- Which other files changed at the same time?
- Was the change tested?
- Can you safely return to the earlier state?

The file system normally shows the current contents of a file. It does not automatically provide a useful explanation of the decisions that produced those contents.

For example, imagine a developer changes a button colour from blue to green. Later, another developer changes the layout, and a third person fixes a broken mobile menu. If all you receive is the final folder, you may see the result but not the sequence of decisions.

The distinction is important: **a file tells you what is there now; a change history tells you how the project reached that state.**

## Why comparing folders is not enough

You can use a file-comparison tool to inspect two copies. A **difference**, often called a diff, is a display of what changed between two versions of a file. This is helpful, but it does not solve every problem.

Suppose you have two project folders:

- Folder A contains a working login page.
- Folder B contains a new dashboard design.

You want the dashboard from B while preserving the login fix from A. Copying the entire B folder over A may remove the login fix. Copying individual files may create a project where the dashboard expects functions that are not present in the login code.

A comparison tool can show lines that differ. A person still has to decide which changes belong together and how to combine them safely.

A reliable process needs more than copies. It needs a way to record meaningful changes, identify their order and combine separate work without silently losing someone else's contribution.

## When multiple people edit one project

The problem becomes more serious when a team shares work.

Imagine three developers:

- Aisha improves the navigation menu.
- Bilal fixes the contact form.
- Chen updates the mobile layout.

If everyone edits separate copies, someone must collect the folders and combine the changes. This creates several risks.

**Overwriting.** One person's folder may replace another person's newer file.

**Missing work.** A change may remain in a developer's private copy and never reach the shared project.

**Conflicting edits.** Two people may change the same part of a file in different ways. The team must decide how the final version should behave.

**Unclear responsibility.** When a defect appears, the team may not know which change introduced it or who can explain the decision.

**Repeated work.** Two people may unknowingly solve the same problem because they cannot see each other's current work.

These are not signs that people are careless. They are predictable results of a process that depends on manually moving folders and remembering details.

## Worked example: the final-file trap

Assume you are building a simple portfolio website. You complete a working version called \`Portfolio-v1\`. You then make these changes:

1. Add a projects section.
2. Change the navigation menu.
3. Replace the contact form.
4. Notice that the new form does not work on a small screen.
5. Decide to return to the earlier form while keeping the projects section.

With folder copies alone, you must compare the different folders and manually bring the correct files or lines together. If you accidentally copy the old entire folder, the projects section disappears. If you copy only the form file, it may still depend on an older stylesheet.

A change-aware system would make it possible to inspect the individual changes and choose which changes to keep. You will learn how that capability works in the next lessons.

## A small experiment: merge two copies by hand

You can perform this activity without installing anything.

Create a folder named \`Version-Control-Exercise\`. Inside it, create a text file named \`project-notes.txt\` with this content:

~~~text
Project: Student Portfolio
Home page: complete
Projects section: not started
Contact page: complete
~~~

Now copy the folder twice:

- \`Version-Control-Exercise-Aisha\`
- \`Version-Control-Exercise-Bilal\`

In Aisha's copy, change the projects line to:

~~~text
Projects section: added
~~~

In Bilal's copy, add a new line:

~~~text
Theme: light
~~~

Your task is to combine both changes into one final project without losing either person's work.

Next, repeat the experiment. This time, change the same line in both copies:

- Aisha writes: \`Projects section: added\`
- Bilal writes: \`Projects section: waiting for images\`

There is no single automatic answer about which sentence is correct. You need to discuss the intended outcome and create one final version.

### What did you discover?

The first experiment shows that separate edits can sometimes be combined easily. The second shows that two people can make different decisions about the same line. A tool can help identify the difference, but the team still needs to decide what the project should say.

This is the basic idea behind a **conflict**: two sets of changes cannot simply be combined without making a decision. You will learn Git's conflict-resolution process later in the course. For now, remember that a conflict is a normal collaboration problem, not proof that the project is damaged.

## Practical exercise

Answer the following questions using your own project or the portfolio example:

1. How many copies of the project do you currently have?
2. Can you identify the newest copy without opening every folder?
3. Can you explain why the last five changes were made?
4. What would happen if two people edited the same file in separate folders?
5. Which information would help you decide whether to keep or remove a change?

Then complete the manual merge activity above. Write down one difficulty you faced while combining the two copies.

## Answer guidance

There is no single required folder layout or exact filename. A good explanation identifies that manual copies do not reliably record the purpose, author or order of changes. In the first merge, preserve both the projects update and the theme line. In the second merge, do not silently choose one person's sentence; ask what the projects section should communicate and create a result that reflects the agreed decision.

## Common mistakes

- Assuming that a folder named \`final\` must be the newest or correct version.
- Keeping many copies without writing down why each one exists.
- Replacing an entire project folder when only one or two files need to be updated.
- Assuming a file-comparison tool automatically decides which change is correct.
- Treating every conflict as a technical failure rather than a decision that needs attention.
- Believing version control is useful only for large companies. A solo developer can lose work in exactly the same way.

## Summary

Manual project copies feel safe at first, but they create confusion as a project grows. You can lose changes, overwrite newer work, forget why a file was edited or struggle to combine contributions from several people. Comparing files helps you see differences, but it does not provide a dependable history or collaboration process.

The underlying problem is not that people make too many mistakes. It is that the workflow makes important information difficult to record and recover. Version control exists to address this problem.

## Key terminology

- **Project copy:** A separate folder containing a copy of project files.
- **Version:** A particular state of a file or project.
- **Mystery change:** A modification whose purpose, author or origin is unclear.
- **Diff (difference):** A display of changes between two versions of content.
- **Overwrite:** Replace existing content with other content, possibly losing work.
- **Conflict:** A situation in which changes cannot be combined safely without a decision.
- **Collaboration:** People working together toward a shared result.
- **Version control:** A system for recording and managing changes to files over time.

## Knowledge assessment

1. Why do folders named \`final\`, \`final-new\` and \`final-final\` become unreliable?
2. What is a mystery change?
3. What can a diff show you, and what can it not decide for you?
4. Give an example of an overwrite that could remove another person's work.
5. Why can two developers editing the same line require a decision?
6. Is version control useful for a developer working alone? Explain your answer.
7. What information would you want to know before restoring an older version of a project?

## Further reading

- [Pro Git — Getting Started](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [GitHub Docs — About Git](https://docs.github.com/en/get-started/using-git/about-git)
- [GitHub Docs — What is GitHub?](https://docs.github.com/en/get-started/start-your-journey/what-is-github)
