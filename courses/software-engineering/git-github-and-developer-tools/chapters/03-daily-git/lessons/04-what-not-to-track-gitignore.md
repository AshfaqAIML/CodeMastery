---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03-L04
title: "What Not to Track: .gitignore"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH03
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 4
tags: "gitignore,ignored-files,repository-hygiene,secrets"
---

# What Not to Track: .gitignore

## Why this matters

A software project contains more than the files developers want to preserve.

A Python project may create cache folders. A JavaScript project may download thousands of dependency files. An editor may create temporary backups. A local tool may create log files. A developer may keep machine-specific settings or private environment files.

These items can be useful on the computer where they were created, but they usually do not belong in the shared project history.

The file named .gitignore tells Git which matching, untracked paths it should normally leave out of status reports and ordinary staging operations.

Think of it as a list of things that should stay in your personal work area rather than being placed in the shared project archive.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of a .gitignore file.
- Identify common generated and private files that should not be committed.
- Write basic ignore patterns for files, folders and file types.
- Use negation patterns to make an exception.
- Check why a path is being ignored.
- Explain why ignoring a file does not remove it from history if it is already tracked.
- Handle accidentally committed secrets safely.

## What should a project track?

![Project paths pass through .gitignore rules: generated logs and local environment values are ignored, a safe .env.example is retained, and already tracked paths are not affected.](./04-gitignore-pattern-map.svg)


A repository should normally contain files that are needed to understand, build, test or maintain the project.

Examples of files that usually belong in version control:

- application source code;
- documentation;
- tests;
- dependency manifests and lockfiles;
- configuration templates without secrets;
- sample data that is licensed and safe to share;
- project-specific scripts and assets.

Examples that usually should not be tracked:

- downloaded dependency folders that can be recreated from a manifest;
- compiled output that can be rebuilt;
- temporary logs and caches;
- editor swap or backup files;
- machine-specific local settings;
- private credentials, passwords, API keys and local environment files.

The correct choice depends on the project. For example, a generated image may be an important project asset in one repository and disposable build output in another. Do not ignore files simply because their names look technical.

## Create a .gitignore file

A .gitignore file is an ordinary text file placed in the working tree. It can be created at the repository root and committed so the whole team shares the same ignore rules.

A simple Python and web project example:

~~~gitignore
# Python cache and local environments
__pycache__/
*.py[cod]
.venv/

# JavaScript dependencies and common build output
node_modules/
dist/
coverage/

# Local environment settings
.env
.env.*
!.env.example

# Logs and operating-system noise
*.log
.DS_Store
Thumbs.db
~~~

These are examples, not a universal list. Review the project's actual tools and keep build or generated files only when the project intentionally maintains them.

The pattern .env.* ignores names such as .env.local and .env.development. The exception !.env.example allows a safe template to be committed. The template must contain placeholder values, never real secrets.

## Understand the patterns

The .gitignore syntax uses patterns. The most useful beginner patterns are:

| Pattern | Meaning |
|---|---|
| *.log | Match file names ending in .log at any directory level covered by this rule. |
| .venv/ | Match a directory with this name and its contents. |
| /build/ | Match build directory at the same level as this .gitignore file. |
| docs/*.pdf | Match PDF files immediately inside docs, not in deeper folders. |
| **/cache/ | Match a directory named cache at any depth. |
| !important.log | Make a matching path visible again if an earlier rule ignored it and the parent directory is not excluded. |
| # comment | A comment that explains the rule. |

A leading slash can anchor a pattern to the directory containing that .gitignore file. A trailing slash means the pattern is for directories. A pattern without a slash may match at any level below the .gitignore location.

The asterisk * matches characters within a path component, not across a directory separator. Two asterisks can match across directory levels in certain positions. You do not need to memorise all pattern rules now; use the official documentation when a pattern becomes complicated.

## Worked example: ignore local project noise

Create a practice repository:

~~~bash
mkdir ignore-practice
cd ignore-practice
git init
~~~

Create three files or folders in the project:

~~~text
README.md
notes.txt
debug.log
~~~

You may also create a directory named .venv with a sample file inside it. These are only practice files; do not use real private credentials.

Before creating an ignore file, run:

~~~bash
git status --short
~~~

You should see the untracked paths. Now create a .gitignore file containing:

~~~gitignore
*.log
.venv/
~~~

Save it, then run:

~~~bash
git status --short
~~~

The .gitignore file, README.md and notes.txt should remain visible as untracked paths. debug.log and files under .venv should no longer appear as ordinary untracked items.

The ignored files have not been deleted. They remain on your computer.

Stage and commit the rules:

~~~bash
git add .gitignore README.md notes.txt
git diff --staged
git commit -m "Add project ignore rules"
~~~

Then check the status again:

~~~bash
git status
~~~

The ignored log and environment folder remain on disk, but Git is no longer asking you to add them.

## Find out why something is ignored

Sometimes you write a pattern and Git still reports a file, or a file disappears from the normal status output and you want to understand why.

Use:

~~~bash
git check-ignore -v debug.log
~~~

The -v option shows the source file and pattern responsible for the ignore match. If you are checking another path, replace debug.log with that path.

You can also ask Git to display ignored files:

~~~bash
git status --short --ignored
~~~

Ignored paths are shown with a different marker. This is useful for checking your rules without deleting anything.

## A second example: keep an example environment file

Most applications need configuration values such as a database URL or API key. Real values should not be committed. But the team still needs to know which settings the application expects.

A safer project structure is:

~~~text
project/
├── .env             # local secrets; ignored
├── .env.example     # safe template; committed
├── .gitignore
└── app.py
~~~

The .env file might contain a real local password or key. The .env.example file should contain names and harmless placeholders, such as:

~~~text
DATABASE_URL=replace-with-your-local-database-url
SERVICE_API_KEY=insert-your-own-key
~~~

A suitable ignore pattern is:

~~~gitignore
.env
.env.*
!.env.example
~~~

This gives new developers a guide without exposing a working credential.

Never paste real secrets into source files, commit messages, README examples or screenshots. Use placeholders in course exercises.

## Important: .gitignore does not untrack existing files

This is one of the most important rules in this lesson.

A .gitignore file affects matching paths that are not already tracked. If a file has already been committed, adding its name to .gitignore does not remove it from Git history and does not automatically stop tracking it.

For a file that should remain on your computer but stop being tracked in future commits, use:

~~~bash
git rm --cached filename
~~~

Replace filename with the actual tracked path. This removes the path from the index while leaving the working copy in place. Add the path to .gitignore and commit the removal and ignore rule.

For a tracked directory, a similar command is:

~~~bash
git rm -r --cached directory-name
~~~

Be careful: these commands change the index. Review git status and the staged diff before committing.

If a password, token or API key has already been committed, simply adding it to .gitignore or deleting the current file is not enough. The value may remain in earlier commits and may already have been copied or accessed. Revoke or rotate the exposed credential first, then follow your organisation's procedure for cleaning the repository history. Do not share the secret again while fixing it.

## Where should ignore rules live?

Use a root .gitignore for rules the whole project should share, such as dependency folders or build output. A nested .gitignore can define rules for a particular subfolder.

Git also supports repository-local exclude rules and user-wide ignore files. These can be useful for personal editor files that should not affect everyone else. This lesson focuses on the project .gitignore because it is visible to collaborators and can be committed.

## Practical exercise: protect a sample project

Create a project with these paths:

~~~text
safe-project/
├── README.md
├── app.py
├── .env
├── .env.example
├── debug.log
├── __pycache__/
│   └── app.cpython-312.pyc
└── .venv/
    └── sample.txt
~~~

Create a .gitignore file that ignores:

- Python cache files and the __pycache__ directory;
- the .venv directory;
- log files;
- the local .env file and other .env variants;
- but keeps .env.example visible.

Then run:

~~~bash
git status --short
git status --short --ignored
git check-ignore -v debug.log
git check-ignore -v .env
~~~

Stage only the files that should be shared and inspect the staged selection.

### Answer guidance

A suitable example is:

~~~gitignore
__pycache__/
*.py[cod]
.venv/
*.log
.env
.env.*
!.env.example
~~~

Git should ignore the cache folder, virtual environment, debug log and local environment files, while keeping .env.example visible. README.md, app.py and .gitignore should be available to stage. Check the exact matching pattern with git check-ignore -v.

## Common mistakes

- **Thinking ignored means deleted.** The file remains on your computer.
- **Thinking .gitignore removes an already committed file.** It does not; tracked files need a separate index/history action.
- **Committing a real .env file before adding ignore rules.** Create ignore rules early and check status before staging.
- **Ignoring every file with a broad pattern.** Be precise so important project assets are not hidden.
- **Ignoring dependency lockfiles automatically.** Many projects intentionally commit lockfiles to make dependency installation repeatable. Follow the project's policy.
- **Assuming an ignored secret is safe if it was committed earlier.** Rotate exposed credentials and handle history cleanup separately.
- **Using an exception rule without checking parent directories.** Git cannot re-include a file if a parent directory remains excluded.
- **Treating .gitignore as an access-control system.** It is a tracking convenience, not a security boundary.

## Summary

A .gitignore file tells Git which matching untracked paths to leave out of ordinary status and staging workflows. Use it for generated output, caches, local environments and machine-specific files that do not belong in shared history.

Use patterns carefully, commit project-wide rules and test them with git check-ignore. Remember that tracked files are not affected by new ignore rules. A secret that was committed must be treated as exposed; ignoring it later does not remove it from history.

## Key terminology

| Term | Meaning |
|---|---|
| .gitignore | A text file containing patterns for paths Git should ignore when they are untracked. |
| Ignore pattern | A rule that matches a file or directory path. |
| Generated file | A file created by a tool or build process rather than maintained as primary source. |
| Dependency folder | A directory containing packages installed for a project. |
| Environment file | A local configuration file that may contain secrets or machine-specific values. |
| Negation pattern | A pattern beginning with ! that reverses an earlier ignore match, subject to parent-directory rules. |
| Tracked file | A file already recorded in Git's index or history. |
| git check-ignore | A command that helps identify which ignore rule matches a path. |

## Knowledge check

1. What is the purpose of .gitignore?
2. Does an ignored file get deleted from the computer?
3. Does a new ignore rule affect a file that is already tracked?
4. What does *.log match?
5. What does a trailing slash in a pattern indicate?
6. Why might a project keep .env.example?
7. Which command can explain which rule ignored a file?
8. What should you do if a real API key has already been committed?

### Expected answers

1. To tell Git which matching untracked paths should be ignored.
2. No. It stays on disk.
3. No. Already tracked files are not affected by .gitignore.
4. File names ending in .log at the levels covered by the pattern.
5. The pattern is intended to match directories.
6. It documents required settings using safe placeholders without exposing real secrets.
7. git check-ignore -v path.
8. Revoke or rotate the key and follow the repository's secret-removal procedure; adding an ignore rule is not enough.

## Further reading

- [Git documentation — gitignore](https://git-scm.com/docs/gitignore)
- [Git documentation — git check-ignore](https://git-scm.com/docs/git-check-ignore)
- [Git User Manual — Ignoring files](https://git-scm.com/docs/user-manual)
- [GitHub Docs — Ignoring files](https://docs.github.com/en/get-started/git-basics/ignoring-files)
