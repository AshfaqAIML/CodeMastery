---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09-L03
title: "Finding Things: search tools"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 3
tags: "ripgrep,grep,git-grep,findstr,select-string,regex,search"
---

# Finding Things: Search Tools

## Why this matters

A project grows as you add files, tests, configuration, documentation and logs. When an error appears, the information you need may be hidden in a file you have not opened before. Searching one file at a time is slow and makes it easy to miss a related occurrence.

Search tools let you ask questions about a whole folder or repository. You can look for a function name, an error message, a configuration key, a filename or a pattern such as an HTTP status code. A useful search narrows the project to a few relevant locations so you can inspect the evidence.

Think of a library catalogue. You do not read every book to find a sentence; you search for the title, author or phrase, then open the promising result. Code search works in a similar way.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish searching for filenames from searching inside file contents.
- Use built-in editor search and command-line search.
- Use ripgrep (`rg`) for recursive project searches.
- Use `git grep` to search tracked repository content.
- Use PowerShell `Select-String` and Windows `findstr` when ripgrep is unavailable.
- Search case-insensitively, use literal patterns, filter file types and show context.
- Understand basic regular expressions and glob patterns.
- Interpret search results and refine a search without exposing secrets.

## Prerequisites

You should know how to navigate a terminal and open a project workspace. Lesson 2 introduced VS Code Search; this lesson focuses on choosing the right search method and interpreting results.

## Two different questions: where is the file, and where is the text?

A **filename search** asks which files match a name or path. A **content search** asks which files contain a word or pattern.

For example:

- "Find every Markdown file in the lessons folder" is a filename search.
- "Find where the repository defines the course ID" is a content search.
- "Find files changed by Git" is a version-control query, not necessarily a full disk search.

Choose the correct type of search. Searching file contents for a filename or searching the filesystem when Git already knows the tracked files can create extra work.

![Choose a search tool based on whether you need filenames, tracked repository content or broader file-content search.](./search-tool-decision-map.svg)

## Search inside VS Code

VS Code offers two common search levels:

- Press Ctrl+F (Windows/Linux) or Cmd+F (macOS) to search inside the current file.
- Press Ctrl+Shift+F (Windows/Linux) or Cmd+Shift+F (macOS) to search across the workspace.

The Search view can include or exclude files using patterns. You can enable case-sensitive search, whole-word search or regular-expression mode. Results usually show the matching file, line and a snippet of text. Select a result to open the file at the matching location.

Before replacing text across many files, inspect the result count and sample matches. Workspace-wide replacement can alter generated files, documentation, test data or unrelated code. Use a small scope and review the diff afterwards.

## Search with ripgrep

**ripgrep** is a command-line search tool whose executable is named `rg`. It searches recursively from the current directory and, by default, respects ignore files such as `.gitignore`. It also skips hidden files and binary files by default. This behaviour makes it useful for searching source repositories without searching every dependency or build output directory.

Basic search:

~~~bash
rg "course_id" .
~~~

The dot means "start in the current directory". You can specify a folder:

~~~bash
rg "course_id" courses/
~~~

Search case-insensitively:

~~~bash
rg -i "not found" logs/
~~~

Search for a literal string, without interpreting regular-expression characters:

~~~bash
rg -F "items[0].name" src/
~~~

Show nearby lines around a match:

~~~bash
rg -n -C 2 "permission denied" .
~~~

The line number is shown with `-n`; `-C 2` displays two lines of context before and after a match.

Search only Markdown files:

~~~bash
rg "GitHub" -g "*.md"
~~~

Search only Python files:

~~~bash
rg "def train" -t py
~~~

List files rather than search their content:

~~~bash
rg --files -g "*.py"
~~~

List files under a folder:

~~~bash
rg --files courses/
~~~

The command-line syntax is similar on Windows, macOS and Linux when ripgrep is installed. In PowerShell, quote patterns that include characters interpreted by the shell.

### Install ripgrep

Use a trusted package manager or the official release instructions. Examples include:

~~~powershell
winget install BurntSushi.ripgrep.MSVC
~~~

On Debian or Ubuntu:

~~~bash
sudo apt-get install ripgrep
~~~

On macOS with Homebrew:

~~~bash
brew install ripgrep
~~~

The available package and version depend on the operating system and package manager. Check whether `rg` is available before installing:

~~~powershell
Get-Command rg
~~~

Command Prompt:

~~~bat
where rg
~~~

Bash:

~~~bash
command -v rg
~~~

## Understand ignore rules and hidden files

Ripgrep usually respects `.gitignore`, `.ignore` and other ignore rules, and it skips hidden files by default. This reduces noise because dependency folders, build outputs and generated files are often excluded from everyday search.

If you expect a file and cannot find it, ask why it is excluded before changing the search. You may need to include hidden files or search a more specific directory. Ripgrep offers flags such as `--hidden` and `--no-ignore`, but they can expose huge numbers of irrelevant files.

A broad option such as `-uuu` disables several automatic filters. Do not use it as a reflex. It can search dependency folders, build output, binary files and local data that were intentionally excluded. Search a narrow directory and use the least broad option that answers your question.

## Search tracked repository files with git grep

Git includes a search command for content in tracked files:

~~~bash
git grep "TODO"
~~~

Search case-insensitively:

~~~bash
git grep -i "deprecated"
~~~

Search only files matching a path pattern:

~~~bash
git grep "DATABASE_URL" -- "*.py"
~~~

Search a particular branch or commit:

~~~bash
git grep "feature_flag" origin/main
~~~

The command searches the tree represented by the selected commit or working tree, depending on how it is invoked. It is useful when you want to search content Git knows about rather than every file on disk.

Remember that untracked files are not part of the tracked repository search by default. Use ripgrep or editor search when you also need to search newly created files.

## Use PowerShell when ripgrep is not available

PowerShell includes `Select-String`, which searches text in files.

Search a file:

~~~powershell
Select-String -Path README.md -Pattern "GitHub"
~~~

Search text files recursively:

~~~powershell
Get-ChildItem -Recurse -File -Include *.md,*.txt |
  Select-String -Pattern "GitHub"
~~~

Search case-insensitively is the default for common PowerShell string matching. You can request case-sensitive matching with `-CaseSensitive`.

To search only a known folder, provide that folder to `Get-ChildItem`. Avoid recursively searching your entire user profile or drive when you only need the project folder.

Windows Command Prompt also includes `findstr`:

~~~bat
findstr /s /n /i "GitHub" *.md
~~~

Here, `/s` searches subdirectories, `/n` displays line numbers and `/i` ignores letter case. The syntax and regular-expression support differ from ripgrep, so use the relevant command's help for complex patterns.

## Search with regular expressions

A **regular expression** is a pattern that describes text you want to match. It is like a flexible stencil: it can describe a literal word, a group of digits or a repeated structure.

Examples:

| Pattern | Meaning |
|---|---|
| `error` | The literal letters "error". |
| `error|warning` | "error" or "warning". |
| `[0-9]+` | One or more digits. |
| `^ERROR` | "ERROR" at the beginning of a line. |
| `\.log$` | A line or name ending with ".log", depending on what is being searched. |
| `colou?r` | "color" or "colour". |

Patterns are powerful but can be confusing. Start with literal text. Add regular-expression syntax only when the search needs it. Use `-F` with ripgrep when you want punctuation treated literally.

There are several regex dialects. A pattern supported by one editor or tool may behave differently in another. Check the tool's regex reference before relying on advanced lookarounds or special features.

## Combine filters to reduce noise

Good search is iterative. Start with a small query and refine it.

Suppose a Python application reports "connection refused". You might:

1. Search the exact phrase in the relevant log folder.
2. Add surrounding context to see the timestamp and preceding messages.
3. Search the service name or configuration key in source files.
4. Restrict the search to Python and configuration files.
5. Inspect the matching code and tests.

Example:

~~~bash
rg -n -i -C 3 "connection refused" logs/
rg -n "DATABASE_HOST|DATABASE_PORT" -g "*.py" -g "*.env.example" .
~~~

Do not print real `.env` files or access tokens while searching. Prefer example configuration files, redacted logs and secret-scanning tools. A search result that shows a credential can expose it in terminal history, screen recordings or shared logs.

## Worked example: locate a configuration setting

Imagine a project displays the wrong application mode. The configuration key may be read in more than one place.

From the repository root:

~~~bash
rg -n "APP_MODE" .
~~~

If the result contains many files, narrow it:

~~~bash
rg -n "APP_MODE" src/ config/
~~~

Search for the default value:

~~~bash
rg -n -F "development" config/
~~~

If you want only tracked files:

~~~bash
git grep -n "APP_MODE"
~~~

Compare the results. Ripgrep can find files outside Git tracking, while `git grep` focuses on the repository's tracked content. Open the matching files and inspect how the configuration is loaded before editing anything.

## A second example: investigate an error log

Suppose a service log contains a large number of lines. You need the context around a failed request.

Search:

~~~bash
rg -n -i -C 5 "timeout" logs/app.log
~~~

This displays matching lines and five lines around each match. You can then search for the request identifier shown nearby:

~~~bash
rg -n -F "req-83a1" logs/
~~~

Use synthetic or redacted data for exercises. Real logs may contain personal data, session IDs, authentication headers or customer information. Do not paste raw logs into public issues or share them without checking the project's privacy rules.

## Practical exercise: search a practice repository

Create a small folder with several files:

- A README containing the word "deployment".
- Two source files containing a configuration key named APP_MODE.
- A log file containing "connection refused" with nearby context.
- A Markdown file containing the phrase "feature flag".
- One file inside an ignored directory.

Then practise:

1. Find all Markdown filenames.
2. Search for "deployment" in the project.
3. Search for APP_MODE without case sensitivity.
4. Show three lines of context around "connection refused".
5. Search only Python files for a function name.
6. Search literal text containing brackets or a dot using fixed-string mode.
7. Compare ripgrep results with `git grep`.
8. Search with PowerShell `Select-String` if available.
9. Confirm why the ignored file is excluded, then include it only if necessary.
10. Write down which command gave the clearest output for each task.

### Answer guidance

Use `rg --files -g "*.md"` for Markdown filenames, `rg -i` for case-insensitive content search, `-C 3` for context and `-t py` for Python files. Use `-F` when punctuation should be literal. Git grep should omit untracked files and ignored content that is not in the selected Git tree. PowerShell Select-String can search text files through a pipeline.

A good answer explains why the search scope was narrowed and why the ignored folder was not included automatically.

## Common mistakes

- **Searching the wrong thing.** Decide whether you need filenames, content or tracked Git content.
- **Searching the entire drive.** Start at the project root or a specific folder.
- **Treating every pattern as a literal string.** Use fixed-string mode when punctuation should not be interpreted.
- **Using a broad regex before trying a simple phrase.** Start simple and refine.
- **Forgetting ignore rules.** Check whether the missing file is ignored or hidden.
- **Using `-uuu` without a reason.** It can produce noisy results and include generated or local data.
- **Assuming ripgrep and PowerShell use identical pattern rules.** Read the relevant tool documentation.
- **Replacing every match without review.** Inspect samples and the diff before saving a bulk replacement.
- **Searching secrets and sharing results.** Do not expose credentials or private data in terminal output or public logs.

## Summary

Filename search and content search answer different questions. Use editor search for interactive project exploration, ripgrep for fast recursive search, Git grep for tracked content and PowerShell Select-String or findstr when ripgrep is unavailable.

Refine searches with case options, path filters, file types, literal matching and context. Understand ignore rules and avoid broad searches that include dependencies, build output or sensitive local files. A useful search finds evidence; you still need to inspect the matching code or log before deciding what it means.

## Key terminology

| Term | Meaning |
|---|---|
| Filename search | Finding files by name or path. |
| Content search | Finding text or patterns inside files. |
| ripgrep (`rg)` | A recursive line-oriented search tool that respects ignore rules by default. |
| grep | A family of tools for searching text by patterns. |
| git grep | Git's search command for content in tracked repository files. |
| Select-String | A PowerShell command for searching text in files or pipeline input. |
| findstr | A Windows Command Prompt text-search command. |
| Regular expression | A pattern language for describing text matches. |
| Glob | A file-matching pattern such as `*.md`. |
| Context lines | Lines shown before and after a search match. |
| Ignore rule | A rule that excludes selected paths from normal search or Git tracking. |
| Fixed-string search | A search mode that treats the pattern literally rather than as a regex. |

## Knowledge check

1. What is the difference between filename search and content search?
2. What does ripgrep search by default?
3. Why does ripgrep often skip files in node_modules or build folders?
4. Which ripgrep option ignores letter case?
5. Which option displays nearby lines around a match?
6. What does `-F` do?
7. How does `git grep` differ from ripgrep?
8. Which PowerShell command searches text in files?
9. Why should broad ignore-disabling options be used carefully?
10. What risks can be present in application logs?

### Expected answers

1. Filename search finds paths; content search finds text inside files.
2. It recursively searches text files under the chosen directory and respects ignore rules by default.
3. Those folders are commonly ignored because they contain dependencies or generated output that can overwhelm useful results.
4. `-i`.
5. `-C` with a number, such as `-C 3`.
6. It treats the search pattern as a literal string.
7. Git grep focuses on tracked repository content; ripgrep searches files on disk and can include untracked content unless ignored.
8. `Select-String`.
9. They may include generated files, caches, binaries and private local files.
10. Logs may contain personal data, session identifiers, access tokens or confidential request details.

## Further reading

- [ripgrep README and installation](https://github.com/BurntSushi/ripgrep)
- [ripgrep User Guide](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md)
- [Git documentation — git grep](https://git-scm.com/docs/git-grep)
- [Microsoft Learn — Select-String](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string)
- [VS Code — Search across files](https://code.visualstudio.com/docs/editing/codebasics#_search-across-files)
