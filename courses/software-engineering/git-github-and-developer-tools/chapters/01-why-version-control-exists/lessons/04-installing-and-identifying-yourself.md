---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01-L04
title: "Installing and Identifying Yourself"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 4
tags: "git-installation,git-config,windows,macos,linux,first-commit"
---

# Installing and Identifying Yourself

## Why this matters

You now know why manually copied folders become confusing and what version control gives you in return. It is time to prepare your computer so you can use Git.

A **terminal** is a text-based program in which you type commands for your computer to run. On Windows you may use Command Prompt, PowerShell or Git Bash. On macOS and Linux you will usually use the Terminal application.

Git is the version-control program. GitHub is the online platform where you can host Git repositories and collaborate. This lesson installs and configures Git locally. You do not need a GitHub account to create your first local repository.

## Learning objectives

By the end of this lesson, you should be able to:

- Check whether Git is already installed.
- Install Git on Windows, macOS or Linux using an appropriate method.
- Configure the name and email address Git records on your commits.
- Verify your Git configuration and understand the difference between global and project-specific settings.
- Create a small local repository and record a first commit.
- Recognise common installation and identity-configuration problems.

## Prerequisites

- A computer running Windows, macOS or Linux.
- Permission to install software on that computer.
- A terminal application.
- A text editor such as Visual Studio Code or Notepad.

You do not need a GitHub account yet. Connecting a local repository to GitHub is covered in Chapter 5.

## Step 1 — Check whether Git is already installed

Before installing anything, open a terminal.

On Windows:

- Press the Windows key.
- Search for **Command Prompt** or **PowerShell**.
- Open one of them.

You can also use **Git Bash** if it is already installed. Git Bash provides a terminal environment that is included with Git for Windows.

On macOS, open the Terminal application. On Linux, open your desktop's terminal application.

Run:

~~~bash
git --version
~~~

If Git is installed and available in your terminal's search path, you will see a version number, for example:

~~~text
git version 2.x.y
~~~

The exact number depends on the version installed on your computer. Do not worry if your number is different from an example in a lesson. The important result is that the command is recognised and prints a version.

If the terminal says that \`git\` is not recognised or that the command was not found, Git is either not installed or the terminal cannot find its installation directory.

## Step 2 — Install Git

Use the official Git download source for your operating system. Avoid downloading installers from unfamiliar websites.

### Windows

1. Open the official [Git for Windows download page](https://git-scm.com/downloads/win).
2. Download the installer.
3. Run the installer and review the setup options.
4. For a beginner, the recommended defaults are generally suitable. In particular, keep the option that makes Git available from the command line.
5. Finish the installation.
6. Close any terminal windows that were already open.
7. Open a new Command Prompt, PowerShell or Git Bash window.
8. Run \`git --version\` again.

The Git for Windows installer includes Git Bash. You may use it or continue using Command Prompt or PowerShell. The commands shown in this course are standard Git commands, although file-creation examples may differ between shells.

### macOS

You can install Git through one of the supported developer tools or package-management options.

A common first check is:

~~~bash
git --version
~~~

If Git is not available, macOS may offer to install the Command Line Developer Tools. Follow the system prompt if it appears. You can also install Git using the official packages or a package manager you already trust.

Official instructions: [Git installation](https://git-scm.com/install).

### Linux

Use your distribution's package manager. The exact command depends on the distribution.

For Debian or Ubuntu:

~~~bash
sudo apt update
sudo apt install git
~~~

For Fedora:

~~~bash
sudo dnf install git
~~~

For Arch Linux:

~~~bash
sudo pacman -S git
~~~

You may need administrator permission to install software. If you are using a managed computer, ask its administrator rather than trying to bypass its controls.

After installation, open a new terminal and run:

~~~bash
git --version
~~~

![Install Git, open a new terminal, verify the command and then configure your identity.](./04-git-installation-flow.svg)

## Step 3 — Configure your commit identity

Git records an author name and email address in each commit. This information helps people understand who made a recorded change.

Your Git commit name is not automatically your GitHub username. You can choose a professional display name, but use an email address you are comfortable associating with your commits.

Set your name:

~~~bash
git config --global user.name "Your Name"
~~~

Set your email address:

~~~bash
git config --global user.email "you@example.com"
~~~

Replace the example values with your own details. Do not copy the example literally.

The option \`--global\` means that the setting is used as the default for your user account on this computer. You normally set these details once.

### Protect your email privacy

If you plan to publish commits in public repositories, remember that the author email may be visible in commit metadata. GitHub provides a private \`noreply\` email address that you can choose to use. Find it in your GitHub account's email settings and use the exact address GitHub provides.

Do not paste passwords, personal access tokens or private keys into Git configuration. Git's \`user.name\` and \`user.email\` fields identify commit authors; they are not login credentials.

## Step 4 — Verify your configuration

Run:

~~~bash
git config --global --get user.name
git config --global --get user.email
~~~

Git should print the values you configured.

To inspect where a setting came from, run:

~~~bash
git config --show-origin --get user.name
~~~

Git supports configuration at different levels:

- **System level:** applies to all users of the computer and is usually managed by an administrator.
- **Global level:** applies to your user account on the computer.
- **Local level:** applies only to the current repository.

A local repository setting takes precedence over a global setting for that repository. This is useful when you work with different identities for personal and work projects.

For example, from inside a repository, you can set a project-specific email:

~~~bash
git config user.email "work@example.com"
~~~

Notice that this command does not use \`--global\`. It changes the configuration for the current repository only. Use an address approved for that project.

## Step 5 — Create your first local repository

A **repository** is a project directory whose history is managed by Git. You can create one on your computer without connecting to the internet or creating a GitHub repository.

First, choose a location where you normally keep practice projects. Then create a new folder.

### Command Prompt or PowerShell on Windows

~~~cmd
mkdir git-first-project
cd git-first-project
~~~

Create a README file:

~~~cmd
echo # My First Git Project> README.md
~~~

### macOS, Linux or Git Bash

~~~bash
mkdir git-first-project
cd git-first-project
echo "# My First Git Project" > README.md
~~~

Now initialise Git:

~~~bash
git init
~~~

Git creates a hidden directory named \`.git\` inside the project. This directory stores the repository's internal data. Do not delete it if you want to keep the repository history.

Git normally reports that an empty repository has been initialised. Your project folder now has Git version control, but the README file has not yet been recorded in a commit.

## Step 6 — Record the first checkpoint

You will learn the daily Git cycle in detail in Chapter 3. Here, you will use the minimum commands needed to record a first checkpoint.

First, inspect the repository:

~~~bash
git status
~~~

Git should report that \`README.md\` is an untracked file. **Untracked** means Git can see the file in the project folder but has not been asked to include it in the next recorded change.

Choose the file for the next commit:

~~~bash
git add README.md
~~~

The **staging area** is the preparation area where you select changes for the next commit. Think of it as placing the items you want to pack into a box before sealing it.

Now record the checkpoint:

~~~bash
git commit -m "Create the first project README"
~~~

A successful command reports that a commit was created. The message describes the purpose of the recorded change.

Finally, verify the result:

~~~bash
git status
git log -1 --oneline
~~~

The status should say that the working tree is clean, which means there are no uncommitted changes in the project. The log command displays the most recent commit in a compact form.

![A first local Git repository is created, a file is staged, and a commit records the checkpoint.](./04-first-local-commit.svg)

## What you have and what you do not have yet

You now have:

- Git installed and available in your terminal.
- A configured commit name and email.
- A project folder managed by Git.
- A first commit in the local repository.

You have not yet:

- Created a repository on GitHub.
- Connected your local repository to an online remote.
- Uploaded your commit to the internet.
- Opened a pull request or collaborated with another developer.

These are separate steps. Chapter 5 will teach you how local and remote repositories communicate. You do not need to rush into creating a GitHub access token or pasting credentials into terminal commands.

## Troubleshooting common problems

### The command \`git\` is not recognised

On Windows, close and reopen the terminal after installation. If the command still fails, check that Git for Windows was installed and that its command-line option was selected. You may need to repair or reinstall Git using the official installer.

### Git says the author identity is unknown

Set the two configuration values again:

~~~bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
~~~

Then repeat the commit. Git cannot create a normal commit without author identity information.

### I configured the wrong name or email

Set the correct global value:

~~~bash
git config --global user.name "Correct Name"
git config --global user.email "correct@example.com"
~~~

If you already created a commit with the wrong identity, changing the configuration does not automatically rewrite that old commit. History changes are a separate topic and will be covered later.

### I ran \`git init\` in the wrong folder

Do not immediately delete folders or hidden files. Check your current location:

~~~bash
git rev-parse --show-toplevel
~~~

This prints the root directory of the repository Git currently recognises. If you accidentally created a repository in the wrong folder, stop and inspect the folder structure before moving or deleting anything.

## Practical exercise

Complete this exercise without copying a ready-made project:

1. Check your Git version.
2. Configure your commit name and email.
3. Create a folder named \`git-practice\`.
4. Add a README file containing a project title and one sentence describing the project.
5. Initialise a Git repository in that folder.
6. Check its status.
7. Stage the README.
8. Create a commit with a meaningful message.
9. Check status again.
10. Display the latest commit.

Then edit the README and add a second sentence. Run \`git status\` and observe that the file is modified again. Do not worry about staging the second edit yet; Chapter 3 will teach the full daily cycle.

### Answer guidance

A successful exercise should show a Git version, print the configured name and email, create a local \`.git\` directory, record one commit and finish with a clean status. After you edit the README again, Git should show it as modified. If your output differs, compare each step rather than repeating every command blindly.

## Common mistakes

- Assuming that installing Git automatically creates a GitHub account.
- Confusing the Git commit name with the GitHub login name.
- Using an email address in public commits without considering privacy.
- Configuring a username but forgetting the email address.
- Running \`git init\` in a parent folder that contains unrelated projects.
- Assuming \`git add\` uploads files to GitHub. It only stages changes locally.
- Assuming a local commit is an online backup. A remote upload is a separate operation.
- Committing passwords, tokens, private keys or other secrets.

## Summary

Git can be installed on Windows, macOS and Linux. After verifying the installation, configure a commit name and email address, create a project folder, initialise a repository and record a first commit. This gives you a local project history. GitHub hosting and remote collaboration come later in the course.

## Key terminology

- **Terminal:** A text-based application for running commands.
- **Git:** A distributed version-control system.
- **GitHub:** An online platform for hosting Git repositories and collaborating.
- **Repository:** A project whose history is managed by Git.
- **Initialise:** Set up a project directory so Git can manage its history.
- **Commit:** A recorded checkpoint in the repository's history.
- **Staging area:** The preparation area containing changes selected for the next commit.
- **Untracked file:** A file Git sees but has not yet been told to include in a commit.
- **Working tree:** The files and folders currently checked out in your project.
- **Configuration:** Settings that control how Git behaves.
- **Global configuration:** Default Git settings for your user account on the computer.
- **Remote repository:** A repository hosted outside your local working directory.

## Knowledge assessment

1. What command checks whether Git is available in your terminal?
2. Where should you download Git for Windows?
3. What information do \`user.name\` and \`user.email\` record?
4. Why is the Git commit name not the same thing as your GitHub login?
5. What does \`git init\` create?
6. What is the purpose of the staging area?
7. What is the difference between a local commit and uploading changes to GitHub?
8. Why should you consider email privacy before committing to a public repository?
9. What should you check if \`git\` is not recognised after installation?
10. Why should you verify your current directory before running \`git init\`?

## Further reading

- [Git official installation instructions](https://git-scm.com/install)
- [GitHub Guides — Install Git](https://github.com/git-guides/install-git)
- [GitHub Docs — Set up Git](https://docs.github.com/en/get-started/git-basics/set-up-git)
- [Git documentation — git init](https://git-scm.com/docs/git-init)
- [Git documentation — git config](https://git-scm.com/docs/git-config)
- [GitHub Docs — Setting your commit email address](https://docs.github.com/en/account-and-profile/reference/email-addresses-reference)
