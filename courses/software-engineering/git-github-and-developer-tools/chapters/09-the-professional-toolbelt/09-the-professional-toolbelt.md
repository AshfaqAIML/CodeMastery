---
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09
chapter_number: 9
title: "The Professional Toolbelt"
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
order: 9
---

# Chapter 9 — The Professional Toolbelt

## Chapter Overview

This chapter develops the everyday tool skills that make software work repeatable. Learners become comfortable with terminal navigation and safe command execution, learn to use an editor as a project workbench, search large repositories efficiently and assemble a small toolchain around a real project.

The lessons use Windows PowerShell and Command Prompt alongside Bash examples, and use Visual Studio Code for detailed editor demonstrations. They also cover ripgrep, Git grep, PowerShell Select-String, GitHub CLI, runtimes, package managers, formatters, linters, tests, debuggers and project documentation. The emphasis is choosing tools deliberately rather than collecting software without a purpose.

## Why This Chapter Matters

A developer needs to move around a project, understand files, find code and logs, run tests and work with the team's collaboration tools. These tasks happen every day. If the developer cannot repeat them reliably, small tasks become slow and errors become harder to diagnose.

Chapter 8 covered readable history, release tags and team conventions. Chapter 9 builds on that foundation by teaching the terminal, editor and search workflow used to carry out those conventions. It prepares learners for Chapter 10, where they will combine the course's skills in a practical collaboration exercise and final assessment.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain the difference between a terminal, shell and command.
- Navigate directories, inspect files and perform safe file operations.
- Use quoting, command options, pipes, redirection and exit status appropriately.
- Understand environment variables and protect sensitive values.
- Open a project workspace and use editor navigation, search and keyboard shortcuts.
- Use multi-cursor editing, editor groups, source control and integrated terminal.
- Configure project settings, debugger and extensions carefully.
- Distinguish filename search from content search.
- Use ripgrep, Git grep, VS Code search, PowerShell Select-String and Windows findstr in suitable situations.
- Refine searches with file filters, literal patterns, context and regular expressions.
- Explain the roles of runtimes, package managers, lockfiles, formatters, linters, test runners and debuggers.
- Use GitHub CLI for GitHub-specific work while understanding how it differs from Git.
- Select a small project-specific toolkit and document a reproducible setup workflow.

## Prerequisites

Chapter 8 (History Craft). Learners should understand Git branches, commits, remotes, tags and safe history practices. A Windows environment with PowerShell or Command Prompt is sufficient; Git Bash, WSL, Linux or macOS shells can be used for the Bash examples. VS Code is used in the editor lesson, but the core ideas apply to other code editors.

## Chapter Concepts

1. **Terminal fluency:** navigate folders, inspect and manipulate files, use help and understand the shell environment.
2. **Editor mastery:** use project workspaces, navigation, multi-cursor editing, integrated tools and trusted extensions.
3. **Structured search:** choose between filename and content search, then use the right search tool and filters.
4. **Developer tooling:** understand the toolchain and document the tools required by a real project.

## Lessons

1. [The Terminal without Terror](./lessons/01-the-terminal-without-terror.md) — **completed**.
2. [Your Editor, Mastered](./lessons/02-your-editor-mastered.md) — **completed**.
3. [Finding Things: search tools](./lessons/03-finding-things-search-tools.md) — **completed**.
4. [Tools of the Trade](./lessons/04-tools-of-the-trade.md) — **completed**.

All four lessons contain full learner-facing manuscripts with explanations, platform-aware commands, worked examples, practical exercises, answer guidance, common mistakes, summaries, key terminology, knowledge checks and official further reading. Each lesson is marked `completed`, not `published`; publication status changes only after the content is live on the website.

## Practical Activities

Learners:

- Complete a terminal drill that checks location, lists and inspects files, creates and renames practice files, redirects output and examines command exit status.
- Repeat the drill in a second shell and explain differences between PowerShell, Command Prompt and Bash.
- Open a project as a VS Code workspace and use Quick Open, Command Palette, workspace search, multi-cursor editing and editor groups.
- Configure a small set of safe workspace settings and identify how tasks, debugger configuration and extension recommendations are stored.
- Inspect Git changes and run a test or debugger from the editor.
- Search a practice repository by filename and by content using ripgrep and Git grep.
- Refine searches by case, file type, literal text and nearby context; compare with PowerShell Select-String or Windows findstr.
- Inspect a real project's README and runtime requirements, identify its package manager, formatter, linter, tests and build commands.
- Check GitHub CLI availability and authentication status without exposing credentials.
- Create a short developer setup note another learner can follow in a clean practice environment.

Use disposable practice folders and repositories for file-operation exercises. Do not run unfamiliar scripts, install unnecessary extensions or expose secrets from environment files and logs.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Identify the current directory and explain how relative paths work.
- Navigate paths with spaces and use shell help to discover command options.
- Explain the difference between terminal, shell and external command.
- Use file listing, copying and redirection while checking the target path.
- Explain the role of a pipe and exit status.
- Protect environment values and use the least privilege needed.
- Use Quick Open, Command Palette, Search and multi-cursor editing in an editor.
- Explain the difference between user settings and workspace settings.
- Identify how the integrated terminal, Source Control, Problems and debugger views support development.
- Choose between filename search, ripgrep, Git grep and platform-specific content search.
- Explain why ignore rules reduce noise and when not to disable them broadly.
- Identify a project's runtime, package manager, lockfile, formatter, linter, test runner and build command.
- Explain the difference between Git and GitHub CLI.
- Produce a short, project-specific setup note with safe secret-handling instructions.

## Key Takeaways

- Check your current directory before running file commands.
- PowerShell, Command Prompt and Bash have different syntax; use examples for the active shell.
- Quote paths that contain spaces and read destructive commands before running them.
- Pipes, redirection and exit status help turn simple commands into repeatable workflows.
- A project workspace gives the editor context for search, navigation and language tools.
- Use symbol-aware rename for semantic code changes rather than indiscriminate text replacement.
- Install extensions only when they solve a real need and come from a source you trust.
- Filename search and content search are different tasks.
- Ripgrep respects ignore rules by default; Git grep searches tracked repository content.
- Search narrowly and avoid exposing private logs, tokens or environment values.
- A toolchain should be small, project-specific and documented.
- Runtime and dependency versions should match the project's requirements.
- Formatters, linters, tests and debuggers have different responsibilities.
- Git and GitHub CLI complement one another; they are not interchangeable.
- A setup note should let another developer reproduce the workflow safely.

## Visual Assets

Original SVG diagrams are stored beside the lesson manuscripts:

- [Terminal command flow](./lessons/terminal-command-flow.svg) — maps the terminal, shell, command, current directory, environment and result.
- [Editor workbench map](./lessons/editor-workbench-map.svg) — shows the major areas of the VS Code workbench and the tools available in each.
- [Search tool decision map](./lessons/search-tool-decision-map.svg) — helps choose filename search, tracked-content search or broader content search.
- [Developer toolchain map](./lessons/developer-toolchain-map.svg) — connects setup instructions, runtime, editing, formatting, testing, Git and collaboration.

Each diagram is embedded in its corresponding lesson with descriptive alt text. These static SVG assets are portable for Markdown, website rendering and document export.

## Further Reading

- [Microsoft Learn — Running commands in PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/learn/shell/running-commands)
- [Microsoft Learn — PowerShell pipelines](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines)
- [VS Code — Core editor features](https://code.visualstudio.com/docs/editing/getting-started/overview)
- [VS Code — Keyboard shortcuts](https://code.visualstudio.com/docs/configure/keybindings)
- [VS Code — Workspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust)
- [ripgrep User Guide](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md)
- [Git documentation — git grep](https://git-scm.com/docs/git-grep)
- [GitHub Docs — About GitHub CLI](https://docs.github.com/en/github-cli/github-cli/about-github-cli)
- [GitHub CLI manual](https://cli.github.com/manual/)
- [Python Packaging User Guide](https://packaging.python.org/)

## Status

Chapter 9 is manuscript-complete. All four lesson manuscripts are marked `completed`; none is marked `published` until it is deployed to the website. The course remains `coming soon` because Chapter 10 and the publication process are still incomplete.
