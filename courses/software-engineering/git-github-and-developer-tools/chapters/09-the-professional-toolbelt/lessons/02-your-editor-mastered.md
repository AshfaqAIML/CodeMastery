---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09-L02
title: "Your Editor, Mastered"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 45
order: 2
tags: "code-editor,visual-studio-code,shortcuts,multi-cursor,debugger,workspace"
---

# Your Editor, Mastered

## Why this matters

A developer spends much of the day reading, navigating, editing, testing and comparing files. If every action requires hunting through menus, switching windows and searching manually, small tasks become slow and tiring.

A code editor is like a well-organised workbench. The project files are the material on the bench; navigation tools help you find the right piece; the editor helps you modify it; integrated source control shows what changed; and the terminal and debugger help you test the result.

This lesson focuses on Visual Studio Code (VS Code), a widely used editor that runs on Windows, macOS and Linux. The principles also apply to other editors: learn the navigation model, understand the project workspace, master a small set of shortcuts, configure useful tools and install extensions deliberately.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a text editor, code editor and integrated development environment.
- Open a project as a workspace rather than editing disconnected files.
- Use the Explorer, Quick Open, Command Palette, Search and editor tabs efficiently.
- Use multi-cursor editing, editor groups and keyboard shortcuts.
- Configure workspace settings and understand user settings.
- Use integrated terminal, Source Control, Problems, tests and debugging views.
- Install extensions carefully and understand Workspace Trust.
- Create a small, repeatable editor setup for a project.

## Prerequisites

You should know how to open a folder and use a terminal. Lesson 1 introduced terminal navigation; this lesson shows how the editor and shell can work together.

## Editor, code editor and IDE

A **text editor** is a tool for editing text. A **code editor** adds features that help developers understand and change source code, such as syntax highlighting, code navigation and language-aware completion. An **integrated development environment (IDE)** typically brings together editing, building, debugging and other development tools in one environment.

The categories overlap. VS Code is a code editor that can be extended with language tools, debuggers, test integrations and other features. Some developers use it as their main development environment; others use a full IDE for particular languages.

You do not need the largest possible tool. Choose an editor that supports your language, project and workflow.

## Open a project workspace

A **workspace** is the project context opened in your editor. It helps the editor understand which folder contains the source files, configuration, tests and project-specific settings.

In VS Code:

1. Start VS Code.
2. Select **File → Open Folder**.
3. Choose the root folder of your project.
4. Confirm that the Explorer shows the expected project files.
5. Open the integrated terminal and check that it starts in the right folder.

Opening only one file is useful for a quick inspection. For regular development, opening the project folder is usually more helpful because search, source control and language tools can use the wider project context.

![The editor workspace connects project navigation, search, editing, source control, terminal, problems and debugging in one workbench.](./editor-workbench-map.svg)

Avoid opening a parent folder that contains unrelated personal files or many unrelated repositories. A focused workspace makes search results and project settings easier to understand.

![The VS Code workbench groups navigation, editing, terminal, source control, problems and debugging.](./editor-workbench-map.svg)

## Learn the main areas of VS Code

The main VS Code window is called the **workbench**. Important areas include:

- **Activity Bar:** switches between major views such as Explorer, Search, Source Control, Run and Debug, and Extensions.
- **Side Bar:** displays the selected view, such as the project file tree.
- **Editor:** where files are opened and changed.
- **Panel:** displays supporting tools such as the terminal, Problems view, output and debug console.
- **Status Bar:** shows context such as the current file language, line and column, Git branch and other status information.

The exact arrangement can be customised. Do not worry about memorising where every panel begins. Learn what each view is for and how to find it.

## Use Quick Open and the Command Palette

Two shortcuts provide a large productivity improvement.

### Quick Open

On Windows and Linux, press:

~~~text
Ctrl+P
~~~

On macOS, press:

~~~text
Cmd+P
~~~

Type part of a filename to find and open it. This is often faster than expanding folders in the Explorer. You can also use the same interface to navigate to symbols or line locations when the relevant language support is available.

### Command Palette

On Windows and Linux, press:

~~~text
Ctrl+Shift+P
~~~

On macOS, press:

~~~text
Cmd+Shift+P
~~~

The **Command Palette** lets you search for editor commands by name. For example, type "Format Document", "Toggle Terminal", "Preferences: Open Settings" or "Git: Fetch". The available commands depend on the editor version, installed extensions and workspace state.

When you do not know the shortcut for an action, search for it in the Command Palette. The Keyboard Shortcuts editor shows the current key binding and lets you customise it.

## A small set of useful editing shortcuts

Shortcuts can vary by operating system, keyboard layout and custom configuration. The following common Windows/Linux defaults are useful starting points:

| Action | Windows / Linux | macOS |
|---|---|---|
| Save file | Ctrl+S | Cmd+S |
| Quick Open | Ctrl+P | Cmd+P |
| Command Palette | Ctrl+Shift+P | Cmd+Shift+P |
| Find in current file | Ctrl+F | Cmd+F |
| Find in workspace | Ctrl+Shift+F | Cmd+Shift+F |
| Replace in current file | Ctrl+H | Option+Cmd+F |
| Toggle terminal | Ctrl+` | Control+` |
| Settings | Ctrl+, | Cmd+, |
| Keyboard shortcuts | Ctrl+K, Ctrl+S | Cmd+K, Cmd+S |
| Format document | Shift+Alt+F | Shift+Option+F |

If a shortcut does not work, search for the command in the Command Palette or inspect the Keyboard Shortcuts editor. Some operating systems reserve key combinations, and custom keymaps can change the defaults.

## Multi-cursor editing

A **cursor** is the position where new text is inserted. A **multi-cursor edit** gives you several insertion points so you can make the same small change in multiple locations at once.

For example, suppose a configuration file contains:

~~~text
APP_NAME=demo
APP_MODE=development
APP_REGION=local
~~~

You want to add the same prefix to each key. Instead of editing each line separately, you can place multiple cursors at the beginning of the lines and type once.

In VS Code, common ways to create multiple cursors include:

- Hold Alt and click at another position.
- Select a word and use Ctrl+D to select the next occurrence.
- Use the "Add Cursors to Line Ends" command from the Command Palette.
- Use column or box selection for aligned text.

On macOS, many multi-cursor gestures use Option rather than Alt, and shortcuts may differ.

Multi-cursor editing is useful for repetitive, local changes. It is not a safe substitute for a proper refactor. If the same identifier appears in comments, strings and unrelated functions, blindly replacing every occurrence can break the code. Use symbol-aware rename when supported by the language service.

## Work with editor groups and tabs

You can split the editor area to view two files side by side. This is useful when comparing an implementation with its tests, reading configuration next to documentation or reviewing a diff.

Common Windows/Linux shortcuts include:

- Ctrl+\ to split the editor.
- Ctrl+1, Ctrl+2 and Ctrl+3 to focus editor groups.
- Ctrl+Tab to move between recently opened editors.

You can drag tabs between groups and use the Explorer or Quick Open to navigate. Close unused tabs when they make it difficult to find the file you need.

## Find definitions, references and symbols

When language support is configured, VS Code can help you navigate code relationships:

- **Go to Definition:** move to where a function, class or variable is defined.
- **Find References:** find places that refer to a symbol.
- **Rename Symbol:** change a symbol and its references through language-aware support.
- **Outline:** inspect the major symbols in the current file.
- **Problems:** inspect errors and warnings reported by language tools.

These features depend on the language server or extension for the language. If a command is missing or shows incomplete results, check whether the correct runtime, extension and project dependencies are installed.

Do not assume that text search and symbol search are interchangeable. Search finds matching text; symbol-aware navigation tries to understand the language structure.

## Configure settings without making the project fragile

VS Code has **user settings** and **workspace settings**.

- User settings apply to your editor across projects.
- Workspace settings apply to the project or workspace where they are stored.

For example, you might prefer a particular font size across every project, while a team may agree that a specific formatter or file-exclusion rule should apply only to one repository.

Open Settings with Ctrl+, on Windows/Linux or Cmd+, on macOS. You can search settings by name. The Command Palette can also open the settings JSON file when you want to edit the structured configuration.

Project settings are often stored inside a `.vscode` folder. A project may include:

- `settings.json` for agreed workspace settings.
- `tasks.json` for repeatable tasks.
- `launch.json` for debugger configurations.
- `extensions.json` for recommended extensions that teammates may choose to install.

Do not commit personal machine paths, private tokens, local usernames or environment-specific secrets into workspace settings. Share only settings that are meaningful and safe for the whole project.

## Use the integrated terminal and Source Control

The integrated terminal runs a shell inside the editor. It allows you to edit a file, run Git, execute tests and inspect output without changing applications.

Open it using **Terminal → New Terminal** or the Toggle Terminal shortcut. Select the intended shell profile, such as PowerShell, Command Prompt, Git Bash or a WSL distribution.

The Source Control view integrates Git operations such as reviewing changes, staging files, committing and resolving conflicts. It is convenient, but it does not replace understanding Git. If something looks unexpected, confirm it with Git commands and inspect the diff.

Before committing, review the changed files and the staged diff. Do not click Commit simply because the editor shows a number beside Source Control.

## Run, test and debug

The **debugger** lets you pause a running program and inspect its state. A **breakpoint** is a marker that tells the debugger to pause execution at a particular line.

A typical debug cycle is:

1. Open the file containing the behaviour you want to inspect.
2. Click beside a line number to add a breakpoint.
3. Open Run and Debug.
4. Choose a launch configuration or use a supported run/debug action.
5. Start the debugger.
6. When execution pauses, inspect variable values and the call stack.
7. Step over or into statements to understand the path.
8. Stop debugging and remove temporary breakpoints when finished.

The exact controls depend on the language and debugger extension. A launch configuration describes how a program should be started or attached to. Do not copy a launch configuration from an unrelated project without checking paths, commands and environment variables.

The Testing view can discover tests through a language-specific testing extension. Use it to run focused tests while developing, then run the full project test suite before finalising a change.

## Extensions: add carefully

An **extension** adds capabilities to the editor. Examples include language support, formatters, linters, themes, debuggers and integrations with external services.

Install extensions deliberately:

1. Identify the missing capability.
2. Search the Marketplace for an extension that provides it.
3. Check the publisher, description, documentation, recent maintenance and permissions.
4. Install it in the intended profile or environment.
5. Verify that the feature works.
6. Remove extensions you no longer need.

Extensions are software. They may process project files or execute code in the editor environment. Treat them as tools from a software supply chain rather than harmless decorations. Install from sources you trust, especially in repositories containing private code.

### Workspace Trust

VS Code's Workspace Trust feature helps control whether certain code execution and automatic tasks are allowed in a workspace. A repository from an unknown source may contain tasks, debug configurations or extension recommendations that you should inspect before trusting.

Do not blindly select "Trust" just to remove a warning. Review the repository source and understand what may run. When working with your own project, trust is a decision based on the files and actions in that workspace.

## Worked example: make a small editor setup

Open a practice repository as a folder.

1. Use Quick Open to open `README.md`.
2. Open the Command Palette and search for Format Document.
3. Open Search and find a phrase used in several files.
4. Open a test file and its implementation in two editor groups.
5. Use a multi-cursor action to change a repeated placeholder in a disposable example file.
6. Open the integrated terminal and run `git status`.
7. Open Source Control and inspect the changed file.
8. Add a breakpoint in a small program if the language debugger is configured.
9. Open Settings and identify one user setting and one workspace setting.
10. Review the installed extensions and remove anything unnecessary from the practice profile.

The goal is to understand how the parts fit together, not to install many extensions or change every visual preference.

## Practical exercise: build your editor workflow

In your preferred editor, document a workflow that covers:

1. Opening a project as a workspace.
2. Searching for a file by name.
3. Searching for text across the project.
4. Navigating to a function definition and references.
5. Editing repeated text using multiple cursors.
6. Comparing two files side by side.
7. Running a command in the integrated terminal.
8. Inspecting a Git diff.
9. Running a test or starting a debugger.
10. Finding and changing one keyboard shortcut.
11. Identifying which settings belong to you and which are safe to share with the project.
12. Explaining how you decide whether to trust and install an extension.

### Answer guidance

A strong workflow uses Quick Open for filenames, workspace search for text, language-aware navigation for definitions and references, and multi-cursor editing only for genuinely repetitive text. It uses the terminal and Source Control to inspect changes, and it runs tests or a debugger where language support is available.

The project should contain only shared settings. Personal preferences remain in user settings. Extensions should be selected because they solve a real need and come from a source you trust.

## Common mistakes

- **Opening only individual files for a full project task.** Open the project folder so search and language tools have context.
- **Memorising shortcuts without checking the active keymap.** Use the Command Palette or Keyboard Shortcuts editor.
- **Using multi-cursor edits for a semantic refactor.** Prefer symbol-aware rename when available.
- **Confusing text search with Find References.** Text search finds text; language tools identify symbol relationships.
- **Committing every change shown in Source Control.** Inspect each staged file and diff.
- **Installing many extensions without a purpose.** Each extension adds maintenance and potential trust risk.
- **Trusting an unfamiliar workspace automatically.** Inspect tasks, debugger settings and project source first.
- **Sharing private settings in the repository.** Keep machine-specific paths and credentials out of project files.
- **Assuming a debugger is ready without configuration.** Install the correct language support and verify the launch settings.

## Summary

An editor becomes more useful when you understand its workspace, navigation and supporting views. Learn Quick Open, Command Palette, search, multi-cursor editing, editor groups and symbol navigation. Connect the editor to the terminal, source control, tests and debugger.

Keep personal preferences in user settings and share only project settings that help teammates. Extensions should solve a real problem and come from trusted publishers. Review unfamiliar workspaces before allowing automatic tasks or code to run.

## Key terminology

| Term | Meaning |
|---|---|
| Text editor | A tool for creating and changing text files. |
| Code editor | An editor with programming-focused features such as syntax support and code navigation. |
| IDE | An integrated environment that combines editing with build, test, debug and related tools. |
| Workspace | The project context opened in an editor. |
| Command Palette | A searchable list of commands available in VS Code. |
| Quick Open | A file and symbol navigation feature opened with Ctrl+P or Cmd+P. |
| Multi-cursor | Multiple insertion points used to make repeated edits. |
| Language server | A program that provides language-aware features such as completion and symbol navigation. |
| Debugger | A tool for pausing and inspecting a running program. |
| Breakpoint | A location where the debugger should pause execution. |
| Extension | An add-on that provides editor capabilities. |
| Workspace Trust | A VS Code security feature for controlling behaviour in unfamiliar workspaces. |
| User settings | Preferences that apply to the editor for the current user. |
| Workspace settings | Configuration that applies to a particular project workspace. |

## Knowledge check

1. What is the difference between a code editor and an IDE?
2. Why should you normally open the project folder?
3. What is Quick Open used for?
4. What is the Command Palette used for?
5. When is multi-cursor editing useful?
6. Why is Find References different from text search?
7. Where should personal editor preferences usually be stored?
8. What are common files inside a project's .vscode folder used for?
9. What is a breakpoint?
10. Why should extensions and unfamiliar workspaces be treated carefully?

### Expected answers

1. A code editor focuses on editing with programming features; an IDE typically integrates editing with build, test and debugging tools.
2. The editor gains project context for search, language tools and workspace settings.
3. It finds files and symbols quickly.
4. It searches available editor commands.
5. When the same local text change must be made in several positions.
6. Find References uses language information to locate symbol relationships, while text search finds matching characters.
7. In user settings.
8. Settings, task definitions, debugger launch configurations and extension recommendations.
9. A marker where the debugger pauses execution.
10. Extensions are software that can run code, and unfamiliar workspaces may contain tasks or configuration that execute commands.

## Further reading

- [VS Code — Core editor features](https://code.visualstudio.com/docs/editing/getting-started/overview)
- [VS Code — User interface](https://code.visualstudio.com/docs/editing/getting-started/userinterface)
- [VS Code — Keyboard shortcuts](https://code.visualstudio.com/docs/configure/keybindings)
- [VS Code — Terminal basics](https://code.visualstudio.com/docs/terminal/basics)
- [VS Code — Workspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust)
- [VS Code — Debugging](https://code.visualstudio.com/docs/editor/debugging)
