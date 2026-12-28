---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09-L01
title: "The Terminal without Terror"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 1
tags: "terminal,powershell,command-line,bash,paths,pipeline"
---

# The Terminal without Terror

## Why this matters

A developer's project may contain hundreds or thousands of files. Opening every folder by clicking through a file manager is possible, but it becomes slow when you need to inspect a deep folder, search a large log, run a build or repeat the same task many times.

A **terminal** gives you a text-based way to ask your computer to perform actions. Instead of clicking a folder, you type a command that moves into it. Instead of opening a file to inspect its name, you can ask the shell to list files. Instead of repeating a long sequence manually, you can combine commands into a small workflow.

Think of a terminal as a conversation with a careful assistant: you give a specific instruction, the shell runs it, and it displays the result. You are still in control. You must understand the instruction before running it, especially when it deletes or changes files.

This lesson uses Windows as the main example because Command Prompt and PowerShell are common there. It also introduces Git Bash and Linux/macOS shell equivalents. The goal is not to memorise every command. It is to become comfortable navigating, inspecting, combining and safely repeating everyday operations.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a terminal, shell and command.
- Open a terminal in a project folder and identify the current directory.
- Navigate paths, including paths containing spaces.
- List, create, copy, move and inspect files safely.
- Use command help and identify where a command comes from.
- Understand arguments, quoting, pipes, redirection and exit status.
- Set and inspect environment variables without exposing secrets.
- Recognise dangerous commands and verify a command's target before running it.
- Complete a repeatable project-inspection workflow.

## Prerequisites

You should know how to open a project folder in Windows and have Git installed. You do not need to know programming or shell scripting to begin.

## Terminal, shell and command: what is the difference?

These three words are related, but they are not identical.

- A **terminal** is the application or window where you interact with a text-based command environment.
- A **shell** is the program that reads your commands and decides how to run them.
- A **command** is an instruction you ask the shell or an external program to execute.

On Windows, you may use Windows Terminal as the terminal application and PowerShell as the shell. Command Prompt (also called cmd.exe) is another Windows shell. Git Bash provides a Bash-like environment on Windows. On Linux and macOS, Terminal applications commonly run a shell such as Bash or Zsh.

The same command may behave differently across shells. PowerShell has its own commands and object-based pipeline; Bash commonly passes text streams between commands. Do not assume that every example using a pipe or a file command behaves identically in every shell.

![A command travels from the terminal through the shell to a program and returns output and an exit status.](./terminal-command-flow.svg)

## Open a terminal in the right folder

The **current working directory** is the folder a shell treats as the starting point for relative paths. It is like the folder you are currently standing in while navigating a file cabinet.

In VS Code, open your project folder, then use **Terminal → New Terminal**. The integrated terminal normally starts at the workspace folder. You can also open Windows Terminal or PowerShell and move into the project.

To display the current location:

~~~powershell
Get-Location
~~~

In Command Prompt:

~~~bat
cd
~~~

In Git Bash, WSL, Linux or macOS:

~~~bash
pwd
~~~

Check the output before running commands that create, move or delete files. A command can be correct but still affect the wrong folder if you started in the wrong place.

## Understand paths

A **path** is the address of a file or folder.

Windows commonly displays paths like:

~~~text
C:\Users\YourUser\Projects\Demo
~~~

Linux, macOS, Git Bash and WSL use paths such as:

~~~text
/home/your-user/projects/demo
~~~

The current directory can be represented by a dot (.), and its parent directory by two dots (..). For example:

~~~powershell
Get-ChildItem .
Set-Location ..
~~~

In PowerShell, `Set-Location` changes the current folder. Its short alias is `cd`. In Command Prompt, use `cd`; in Bash, use `cd` too.

To move into a known project path in PowerShell:

~~~powershell
Set-Location "C:\Users\YourUser\Projects\Code Mastery"
~~~

The quotation marks matter because the folder name contains a space. Without quotes, the shell may interpret the path as several separate arguments.

In Command Prompt or Git Bash, the same quoted path syntax usually works for a Windows path:

~~~bat
cd "C:\Users\YourUser\Projects\Code Mastery"
~~~

In WSL, a Windows C: drive is often available under `/mnt/c`, for example `/mnt/c/Users/YourUser/Projects`. The exact mounted path depends on your WSL configuration.

Use tab completion to reduce typing errors. Start typing a folder name and press Tab. If several names match, press Tab again or inspect the available choices.

## List and inspect files

The command to list files depends on your shell.

PowerShell:

~~~powershell
Get-ChildItem
Get-ChildItem -Force
Get-ChildItem -Directory
~~~

Command Prompt:

~~~bat
dir
dir /a
~~~

Bash:

~~~bash
ls
ls -la
~~~

The options have different names because these are different commands. In PowerShell, `Get-ChildItem -Force` includes hidden items. In Bash, `ls -la` shows hidden entries and additional details. In Command Prompt, `dir /a` includes hidden and system entries.

To display the contents of a text file:

~~~powershell
Get-Content README.md
~~~

Command Prompt:

~~~bat
type README.md
~~~

Bash:

~~~bash
cat README.md
~~~

For large files, use a pager where available, or request only the first or last lines. PowerShell examples:

~~~powershell
Get-Content app.log -TotalCount 20
Get-Content app.log -Tail 30
~~~

Bash examples:

~~~bash
head -n 20 app.log
tail -n 30 app.log
~~~

Do not print large secret-bearing files to a shared screen or recorded terminal session.

## Create, copy, move and rename files

Use a practice folder first.

PowerShell:

~~~powershell
New-Item -ItemType Directory -Name terminal-practice
Set-Location terminal-practice
New-Item -ItemType File -Name notes.txt
Copy-Item notes.txt notes-backup.txt
Move-Item notes-backup.txt archive.txt
Rename-Item archive.txt old-notes.txt
~~~

Command Prompt:

~~~bat
mkdir terminal-practice
cd terminal-practice
type nul > notes.txt
copy notes.txt notes-backup.txt
move notes-backup.txt archive.txt
ren archive.txt old-notes.txt
~~~

Bash:

~~~bash
mkdir terminal-practice
cd terminal-practice
touch notes.txt
cp notes.txt notes-backup.txt
mv notes-backup.txt archive.txt
mv archive.txt old-notes.txt
~~~

The exact command and options differ, but the ideas are the same: create a folder, create a file, copy it, move it or rename it.

For moving a directory or several files, inspect the source and destination paths first. A copy may overwrite an existing file depending on the command and its options. Avoid practising with important project data.

## Command help and command discovery

A professional does not memorise every option. They know how to find the correct help.

PowerShell help:

~~~powershell
Get-Help Get-ChildItem
Get-Help Get-ChildItem -Examples
Get-Command git
~~~

If help content is not installed locally, PowerShell may offer instructions for downloading it. You can also use the official Microsoft Learn documentation.

For Git:

~~~bash
git help status
git status --help
git --version
~~~

For many Unix-style commands, use:

~~~bash
man ls
ls --help
~~~

Not every program supports a `--help` option, so consult that tool's documentation when needed.

To identify a PowerShell command:

~~~powershell
Get-Command python
Get-Command git
~~~

In Command Prompt:

~~~bat
where python
where git
~~~

In Bash:

~~~bash
command -v python
command -v git
~~~

This is useful when a tool is installed but the shell cannot find it. It can reveal whether multiple versions are available on your PATH.

## Understand arguments and quoting

A command commonly consists of a program name, options and arguments.

Example:

~~~powershell
Get-ChildItem -Path "C:\Projects\Code Mastery" -Filter "*.md"
~~~

Here:

- `Get-ChildItem` is the command.
- `-Path` and `-Filter` are parameters.
- The quoted folder path and file pattern are parameter values.

Quoting protects spaces and special characters from being interpreted as shell syntax. If a filename contains spaces, quote it:

~~~powershell
Get-Content "release notes.md"
~~~

Use single or double quotes according to the shell's rules. In PowerShell, single-quoted strings are literal; double-quoted strings can expand variables. In Bash, single quotes prevent most shell expansion; double quotes still allow variable expansion.

## Pipes and redirection

A **pipe** sends the output of one command to another command. It is like passing a document from one desk to the next so each person performs one part of the job.

PowerShell example:

~~~powershell
Get-ChildItem -File | Sort-Object Name
~~~

This lists files and sorts the resulting objects by name.

Bash example:

~~~bash
ls -1 | sort
~~~

This sends lines of text from the first command to the second.

PowerShell's pipeline commonly passes structured objects between PowerShell commands. Bash pipelines commonly pass text streams. This difference is important: a pipeline command that expects text may not work the same way in PowerShell.

**Redirection** sends output to a file instead of only displaying it in the terminal.

PowerShell:

~~~powershell
Get-ChildItem | Out-File file-list.txt
~~~

Bash:

~~~bash
ls -1 > file-list.txt
~~~

A single greater-than symbol often creates or replaces the output file. Be careful: redirecting to an existing file may overwrite its contents. Use append syntax only when you understand that it adds to an existing file.

## Exit status: did the command succeed?

Commands usually report whether they succeeded. The shell exposes an exit status that can be used by scripts and command chains.

In Bash, inspect the most recent exit status with:

~~~bash
echo $?
~~~

In PowerShell, `$?` reports whether the last command completed successfully. For a native executable such as Git or Python, `$LASTEXITCODE` contains its process exit code:

~~~powershell
$LASTEXITCODE
$?
~~~

In Command Prompt:

~~~bat
echo %ERRORLEVEL%
~~~

A zero exit code conventionally means success. A non-zero value indicates that the program reported a problem. The number does not always explain the cause, so read the actual error output.

Do not assume that seeing some output means a command succeeded. A tool can print partial results and still return a failure status.

## Environment variables

An **environment variable** is a named value made available to programs started by a shell. It is like a note attached to the working environment that an application can read.

PowerShell:

~~~powershell
$env:PATH
$env:APP_MODE = "development"
~~~

Command Prompt:

~~~bat
echo %PATH%
set APP_MODE=development
~~~

Bash:

~~~bash
echo "$PATH"
export APP_MODE=development
~~~

The syntax and lifetime vary. Values set in a shell session usually affect that session and programs started from it. Persistent environment variables are configured through operating-system or shell settings.

Environment variables are often used for configuration, but do not display sensitive values in screenshots, logs or recorded demonstrations. A variable name such as `API_KEY` may be useful; printing its actual value can expose access to an account or service. Use a secret manager or the project's approved local configuration process.

## Safety: pause before destructive commands

Some commands only inspect. Others change files, permissions, processes or repositories. A good habit is to classify commands before running them.

- **Inspect:** show location, files, versions, status or help.
- **Create:** make a folder, file or configuration.
- **Modify:** edit, copy, move or rename.
- **Delete:** remove files, folders or other resources.
- **Execute:** run a script, installer, downloaded program or build step.

Be especially cautious with recursive deletion, administrator privileges, commands that overwrite files and commands copied from unknown websites. Read the command, check the current directory, understand each option and verify the target.

Do not run a command with elevated administrator privileges just because a tutorial shows it. Use the least permission needed. Do not paste a command that downloads and immediately executes a script unless you have independently verified the source and understand what it will do.

## Worked example: inspect a project

Open a project folder in PowerShell and run:

~~~powershell
Get-Location
Get-ChildItem -Force
Get-ChildItem -Directory
Get-Content README.md -TotalCount 25
git status --short
git --version
python --version
~~~

The exact output depends on the project and installed tools. You should now know:

1. Which folder you are in.
2. Which files and folders are present.
3. What the project README says at the beginning.
4. Whether Git reports local changes.
5. Whether Git and Python are available.

If `README.md` does not exist, inspect the file list instead of assuming the project is damaged. If Python is not found, check your installation and PATH before changing system settings.

## Practical exercise: terminal navigation drill

Create a disposable folder called `terminal-lab`. Complete these tasks using your preferred shell:

1. Display your current directory.
2. Create the folder and move into it.
3. Create a subfolder called `logs`.
4. Create a text file with a space in its name.
5. List visible files and hidden files.
6. Copy the text file, then rename the copy.
7. Display the first few lines of the original file.
8. Send a directory listing to a text file.
9. Display the exit status after a command that succeeds.
10. Run a harmless command that fails, inspect its error and exit status.
11. Return to the parent folder and verify the lab still exists.
12. Repeat the drill without looking at the instructions.

### Answer guidance

The commands vary by shell, but the final folder should contain the original text file, its renamed copy, a logs folder and a saved directory listing. You should be able to explain your current directory at each stage. A successful native command should normally set the exit code to zero; a failing command should normally report a non-zero code.

The important result is not typing every command quickly. It is knowing which folder you are in, being able to inspect what changed and avoiding accidental overwrite or deletion.

## Common mistakes

- **Running a command from the wrong folder.** Check the current directory first.
- **Forgetting quotes around paths with spaces.** Quote the complete path.
- **Mixing shell syntax.** PowerShell, Command Prompt and Bash have different commands and variable syntax.
- **Assuming every pipe passes plain text.** PowerShell commonly passes objects; Bash commonly passes text streams.
- **Overwriting a file with redirection.** Confirm the destination and whether it already exists.
- **Ignoring command errors.** Read the output and inspect the exit status.
- **Using administrator mode unnecessarily.** Prefer the least privilege needed.
- **Running unknown downloaded scripts.** Verify the source and understand the command before execution.
- **Printing secrets into terminal output.** Avoid exposing tokens, passwords, private keys and sensitive environment values.
- **Using destructive commands to learn.** Practise in disposable folders and repositories.

## Summary

The terminal is the window; the shell reads commands; commands perform the work. Learn to identify your current directory, navigate paths, quote names with spaces, list and inspect files, create copies and understand command help.

Pipes connect commands, redirection sends output to files and exit status helps identify success or failure. PowerShell, Command Prompt and Bash use different syntax, so use the correct example for your shell. Inspect before modifying, protect sensitive values and pause before destructive commands.

## Key terminology

| Term | Meaning |
|---|---|
| Terminal | The application or window where text-based commands are entered and displayed. |
| Shell | The program that reads commands and runs them or starts other programs. |
| Command | An instruction given to the shell or a program. |
| Current working directory | The folder used as the starting point for relative paths. |
| Path | The address of a file or folder. |
| Argument | A value supplied to a command. |
| Option / parameter | A setting that changes how a command behaves. |
| Pipe | A connection that sends one command's output to another command. |
| Redirection | Sending command output or errors to a file or another stream. |
| Exit status | A value that reports whether a command completed successfully. |
| Environment variable | A named value made available to processes started in an environment. |
| PATH | An environment variable that helps the system find executable programs. |
| Least privilege | Using only the permissions needed for a task. |

## Knowledge check

1. What is the difference between a terminal and a shell?
2. What does the current working directory tell you?
3. Why should a path containing spaces usually be quoted?
4. Which PowerShell command displays the current directory?
5. How is a PowerShell pipeline different from a typical Bash pipeline?
6. What does output redirection do?
7. What does an exit code of zero conventionally mean?
8. Which PowerShell variable contains the exit code of the last native program?
9. Why should secrets not be printed into terminal output?
10. What should you check before running a destructive command?

### Expected answers

1. The terminal is the application or window; the shell is the program that interprets commands.
2. It tells you which folder relative paths start from.
3. Without quotes, spaces may split the path into multiple arguments.
4. `Get-Location`.
5. PowerShell commonly passes structured objects between PowerShell commands; Bash commonly passes text streams.
6. It sends output to a file or another stream instead of only displaying it.
7. The command reported success.
8. `$LASTEXITCODE`.
9. Terminal output may be copied, recorded, logged or shared, exposing credentials.
10. The current directory, exact target, command options, permissions and whether the action can overwrite or delete valuable data.

## Further reading

- [Microsoft Learn — Running commands in PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/learn/shell/running-commands)
- [Microsoft Learn — PowerShell pipelines](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines)
- [Microsoft Learn — Environment variables in PowerShell](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables)
- [Visual Studio Code — Terminal basics](https://code.visualstudio.com/docs/terminal/basics)
- [GNU Bash Reference Manual](https://www.gnu.org/software/bash/manual/)
