---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01-L04
title: "Installing and Identifying Yourself"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH01
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 4
tags: "git,installation,windows,macos,linux,git-config,beginner"
---

# Installing and Identifying Yourself

## Why this matters

You now understand why version control is useful and what it gives you. Before learning Git commands in detail, you need the program installed and a basic identity configured.

Think of Git as a notebook that records project checkpoints. Installing Git gives your computer the notebook and the tools to manage it. Configuring your identity tells Git what author name and email address to place in the commits you create. These settings do not sign you in to GitHub; they label the work recorded in Git history.

This lesson walks through installation, verification, identity setup and your first local repository.

## Learning objectives

By the end of this lesson, you should be able to:

- Install Git on Windows, macOS or Linux using a trusted source.
- Check which Git version is available in a terminal.
- Configure a commit author name and email address.
- Explain the difference between Git identity and GitHub authentication.
- Create a local repository and make a first commit.
- Verify that the commit was recorded successfully.

## Before you install: understand the tools

A **terminal** is a text-based window where you type commands to control your computer. A **shell** is the program inside that window that reads and runs the commands. On Windows you may use PowerShell, Command Prompt or Git Bash. On macOS and Linux you usually use a terminal application connected to a shell.

Git is the version-control program. Git Bash is a Windows environment that provides Git and a Bash shell. GitHub Desktop is a graphical application that can help you work with Git repositories; it is optional and does not replace the need to understand the underlying concepts.

This course teaches commands because they work across many editors and operating systems. You can still use the Git features built into Visual Studio Code or another editor once you understand what the commands do.

## Install Git

Use the official Git installation page as your starting point:

- Git installation: https://git-scm.com/install/

The page provides installation guidance for Windows, macOS and Linux. Choose the instructions for your operating system.

### Windows

1. Open the official Git installation page.
2. Choose the Windows installer linked from the official page.
3. Run the installer.
4. Read each setup screen. For a beginner, the default selections are usually suitable; pay attention to the option that makes Git available from the command line.
5. Finish the installation.
6. Close and reopen your terminal so that it can discover the newly installed Git program.

Git for Windows includes Git Bash. You can use Git Bash, PowerShell or Windows Terminal. The command examples in this course are written for Git and generally work in Git Bash; when a command is shell-specific, the lesson will say so.

### macOS

You can install Git using the official installation guidance for macOS. Depending on your setup, this may involve Apple's Command Line Tools, an installer or a package manager such as Homebrew.

If you use Homebrew and it is already installed, a common command is:

~~~bash
brew install git
~~~

Do not install a package manager just to follow this one command. Use the method appropriate to your computer and follow the official installation page.

### Linux

Linux distributions provide Git through their package managers. For example, on Debian or Ubuntu:

~~~bash
sudo apt update
sudo apt install git
~~~

On Fedora, a common command is:

~~~bash
sudo dnf install git
~~~

Other distributions use different package managers. Consult your distribution's documentation when these commands do not apply.

## Verify that Git is installed

Open a new terminal and run:

~~~bash
git --version
~~~

You should see a line similar to:

~~~text
git version 2.x.x
~~~

The exact version will depend on when you installed Git. The important point is that the command runs and reports a version. If the terminal says that git is not recognised or not found, Git may not be installed, or the terminal may not have the correct program directory in its search path. Reopen the terminal first. If the problem remains, revisit the installation steps.

![The setup path: install Git, reopen a terminal, verify the version, configure identity, then create a first repository.](./05-git-first-install-workflow.svg)

## Configure your commit identity

A Git commit contains author information. This helps identify who recorded a change.

Set a name:

~~~bash
git config --global user.name "Your Name"
~~~

Set an email address:

~~~bash
git config --global user.email "you@example.com"
~~~

Replace the example values with the name and email address you want attached to your commits. These are examples only; do not copy them as your real identity.

The --global option means the setting applies to your user account on this computer and is used by default for your repositories. A repository-specific setting can override it later.

You can inspect the values with:

~~~bash
git config --global --get user.name
git config --global --get user.email
~~~

You can also inspect where Git configuration values came from:

~~~bash
git config --list --show-origin
~~~

The --show-origin option helps you understand whether a setting came from a system, user or repository configuration file.

### Git identity is not GitHub sign-in

This distinction is important:

- user.name and user.email describe the author information recorded in your commits.
- GitHub authentication proves to GitHub that you are allowed to access a repository.

A matching email may help GitHub associate a commit with your account, depending on your account and privacy settings. You can choose a verified or GitHub-provided noreply email address if you do not want your personal email displayed in public commit metadata. Follow GitHub's current email privacy guidance.

Never put a password, personal access token or other secret into user.name or user.email. These fields are not authentication credentials.

## Choose the default initial branch name

For new repositories, many projects use main as the initial branch name. You can configure that default:

~~~bash
git config --global init.defaultBranch main
~~~

This setting affects the initial branch name created by a future git init. It does not rename branches in existing repositories. You will learn more about branches in Chapter 4.

## Create your first local repository

Now create a small practice project. A **repository** is a project folder whose history is managed by Git.

You can create the folder using your file manager or terminal. For example:

~~~bash
mkdir git-first-project
cd git-first-project
~~~

Create a file named README.md in this folder using your editor. Add a few lines:

~~~markdown
# My First Git Project

I am learning how Git records project history.
~~~

Make sure your terminal is inside git-first-project, then initialise Git:

~~~bash
git init
~~~

Git creates a hidden directory named .git inside the project. That directory contains the repository's internal data and history. Do not manually edit or delete its contents.

Check the current state:

~~~bash
git status
~~~

You should see that README.md is not yet tracked. Git can see the file, but it has not been selected for the next commit.

Add the file to the staging area:

~~~bash
git add README.md
~~~

The **staging area** is the place where you prepare the exact changes for your next commit. Chapter 2 explains this area in detail. For now, think of it as a tray where you place the items you are ready to record.

Check the state again:

~~~bash
git status
~~~

You should now see README.md listed as a new file ready to be committed. Create the first commit:

~~~bash
git commit -m "Create the first project README"
~~~

The message after -m briefly explains the change. Finally, check the status and history:

~~~bash
git status
git log -1 --oneline
~~~

The status should report that the working tree is clean, meaning there are no uncommitted changes in this practice project. The log command should display the commit you just created.

![A local repository begins as a folder, receives a Git history, stages a file and records its first commit.](./06-first-local-repository.svg)

You have created a local Git repository. You have not yet uploaded it to GitHub. Connecting a local repository to a remote and pushing commits will be taught in Chapter 5.

## Troubleshooting common setup problems

### The terminal cannot find Git

Close and reopen the terminal. If the command still fails, check that Git installation completed and that the installer made Git available to your command line. On Windows, try opening Git Bash from the Start menu to confirm that Git for Windows is installed.

### Git says your author identity is unknown

Set user.name and user.email using the commands above. Then retry the commit. The failed commit did not create a commit if Git stopped before recording it.

### Git says this is not a repository

You are probably outside the folder that contains the .git directory. Use cd to move into git-first-project, then run git status again. Do not run git init randomly in your home directory or in a parent folder containing many unrelated projects.

### You configured the wrong email

You can update the global value by running git config --global user.email "new-address@example.com". This affects future commits by default. It does not automatically rewrite the author information in commits you already created.

## Practical exercise

Complete the setup independently:

1. Install Git, or verify that it is already installed.
2. Run git --version.
3. Configure your preferred commit name and email.
4. Configure main as the default initial branch.
5. Create a folder named git-practice.
6. Add a README.md file with a short project description.
7. Initialise the repository.
8. Inspect its status.
9. Stage the README and commit it.
10. Inspect the status and one-line history.

Write down the output of git --version, git status and git log -1 --oneline. Do not include passwords, access tokens or other secrets in your notes.

### Answer guidance

A successful exercise has a version number, a new local repository, one commit in the log, and a clean working tree after the commit. The exact commit hash and version string will differ on each computer. The first commit may display your configured author name and email. You do not need to create a GitHub repository or push anything yet.

## Common mistakes

- Downloading Git from an unknown software site rather than a trusted source.
- Forgetting to reopen the terminal after installation.
- Confusing Git Bash, PowerShell and GitHub Desktop.
- Setting a Git author name but forgetting the email address.
- Believing Git identity is the same as GitHub authentication.
- Initialising a repository in the wrong folder.
- Forgetting to stage a file before committing.
- Assuming git init uploads files to GitHub.
- Putting tokens or passwords into Git configuration or commit messages.

## Summary

Install Git using the official guidance for your operating system, verify it with git --version, and configure the name and email used in commit metadata. Create a practice folder, initialise a repository, stage a file and record the first commit. You now have a local repository with a small amount of history. Remote hosting and GitHub collaboration come later in the course.

## Key terminology

- **Terminal:** A text window used to run commands.
- **Shell:** The program that reads and executes commands in a terminal.
- **Git Bash:** A Windows environment that provides Git and a Bash shell.
- **Repository:** A project whose files and history are managed by Git.
- **.git directory:** The hidden directory where Git stores the repository's internal data.
- **Git configuration:** Settings that control how Git behaves.
- **Commit author:** The name and email recorded as the author of a commit.
- **Global configuration:** Git settings that apply by default to the current user on a computer.
- **Staging area:** The place where you prepare changes to include in the next commit.
- **Working tree:** The files and folders currently checked out for the repository.
- **Clean working tree:** A state with no uncommitted changes reported by Git.

## Knowledge assessment

1. Where should you download Git from?
2. Which command checks whether Git is installed?
3. What is the purpose of user.name and user.email?
4. How is Git commit identity different from GitHub authentication?
5. What does the --global option mean?
6. What does git init create in a project folder?
7. Why should you avoid editing the .git directory manually?
8. What is the purpose of git add?
9. Which command records the staged changes as a commit?
10. Has your project been uploaded to GitHub after running git init and git commit? Why or why not?

## Further reading

- Git official installation page: https://git-scm.com/install/
- GitHub Guides, Install Git: https://github.com/git-guides/install-git
- Git documentation, git config: https://git-scm.com/docs/git-config
- Git documentation, gittutorial: https://git-scm.com/docs/gittutorial
- GitHub Docs, Setting your commit email address: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address
