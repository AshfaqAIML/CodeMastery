---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09-L04
title: "Tools of the Trade"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH09
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 45
order: 4
tags: "developer-tools,github-cli,formatter,linter,test-runner,debugger,toolchain"
---

# Tools of the Trade

## Why this matters

A developer does not work with Git and an editor alone. A normal project may need a language runtime, a package manager, a formatter, a linter, tests, a debugger, an API client and a tool for talking to a hosting service such as GitHub.

This can sound like a long list of software to install. The goal is not to collect tools. A useful **toolchain** is a small, dependable set of tools that helps you perform the project's real tasks. Each tool should have a clear purpose, be configured consistently and be documented so another developer can reproduce the workflow.

Think of a workshop. A carpenter does not need every tool ever invented; they need the right tools for the work, stored safely and maintained. Developers should build the same kind of practical kit.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a developer toolchain is and why projects standardise tools.
- Identify the purpose of a runtime, package manager, formatter, linter, test runner and debugger.
- Check installed tool versions and project requirements.
- Use GitHub CLI for common GitHub tasks when appropriate.
- Use task scripts and project documentation to repeat build and test steps.
- Understand local configuration, secrets and dependency management.
- Select a small toolkit based on a real project need.
- Document a reproducible developer workflow for a teammate.

## Prerequisites

You should know how to use a terminal, editor and search tool. You should have a basic understanding of Git, GitHub and project repositories.

## A toolchain is a connected workflow

A **toolchain** is a set of programs used together to build, test, inspect and deliver software. Each tool has one or more responsibilities.

A typical development loop looks like this:

1. Read the project instructions.
2. Check the runtime and dependency versions.
3. Install or restore project dependencies.
4. Edit code in the editor.
5. Format and lint the changed files.
6. Run focused tests and then the relevant full test suite.
7. Inspect Git changes.
8. Open or update a pull request.
9. Review automated checks and feedback.

![A developer toolchain connects project instructions, runtimes and dependencies, editing, formatting, tests, Git and collaboration.](./developer-toolchain-map.svg)

The loop is not identical for every language. A Python project, a Java application and a Node.js website have different runtimes and package managers. The general responsibilities are similar.

![A developer toolchain connects instructions, runtimes, editing, formatting, tests, Git and collaboration.](./developer-toolchain-map.svg)

## Runtime and version checks

A **runtime** is the software environment that executes a program. Examples include Python, Java, Node.js and .NET.

Check which version is available:

~~~powershell
python --version
node --version
java --version
git --version
~~~

The exact command depends on which runtimes are installed. A project may require a particular version range. Read its setup instructions instead of assuming the newest version will always work.

Some projects include version hints or configuration files. Examples include:

- `.python-version` for tools that manage Python versions.
- `.nvmrc` or `package.json` engine requirements for Node.js projects.
- `pom.xml` or Gradle configuration for Java projects.
- `global.json` for selecting a .NET SDK.

These files are project-specific instructions. They do not necessarily install the runtime automatically. If the required version is missing, use the project's approved installation or version-management process.

## Package managers and dependencies

A **package manager** downloads and manages libraries or tools used by a project.

Common examples include:

| Ecosystem | Runtime / platform | Package manager examples |
|---|---|---|
| Python | Python | pip, uv, Poetry |
| JavaScript / TypeScript | Node.js | npm, pnpm, Yarn |
| Java | Java | Maven, Gradle |
| .NET | .NET SDK | NuGet / dotnet |
| Rust | Rust | Cargo |

Do not use every package manager in the table. Use the one selected by the project. The lockfile records a resolved dependency set so that different developers and automated builds can install consistent versions.

Examples of project setup commands:

~~~bash
# Python project with requirements.txt
python -m pip install -r requirements.txt

# Node.js project with npm lockfile
npm ci

# Java project using Maven
mvn test

# .NET project
dotnet restore
~~~

The correct command depends on the project files and instructions. Avoid mixing package managers in a way that produces conflicting lockfiles. Review dependency changes because a new library may affect security, licensing, compatibility and project size.

## Formatter and linter

A **formatter** applies consistent code layout. A **linter** checks code for patterns that may indicate mistakes, unsafe practices or violations of project rules.

They serve different purposes:

- A formatter may adjust spaces, indentation, quotes or line wrapping.
- A linter may warn about unused variables, risky patterns, suspicious code or project-specific conventions.

Examples include Black and Ruff in Python projects, Prettier and ESLint in JavaScript/TypeScript projects, and formatters or analyzers for Java and .NET.

Use the project's configured tool, not an arbitrary global version. Many projects provide scripts in their package or build configuration so the team runs the same command.

For example, a Node project may define:

~~~json
{
  "scripts": {
    "format": "prettier --write .",
    "lint": "eslint .",
    "test": "vitest run"
  }
}
~~~

Then developers use the documented scripts:

~~~bash
npm run format
npm run lint
npm test
~~~

Do not assume these script names exist in every project. Read the project's `package.json` or README. Broad formatting can change many files; inspect the resulting Git diff before committing.

## Tests and debugging tools

A **test runner** discovers and executes automated tests. It helps you verify behaviour without repeating every action manually.

A **debugger** lets you pause execution and inspect variables, function calls and program state. The previous lesson introduced VS Code's debugging interface; a project may also use command-line debugging tools or browser developer tools.

Different tests check different levels:

- Unit tests check a small function or component.
- Integration tests check whether parts work together.
- End-to-end tests check an entire user workflow through the system.
- Static analysis examines code without running the full application.

Start with a focused test related to the change. Run the broader suite before finalising a larger change or pull request. Read failures and distinguish a real defect from an environment or dependency problem.

Do not report a test as passing if it was skipped, not run or failed. Record the exact command and the result when writing a PR description.

## GitHub CLI: GitHub from the terminal

Git is a version-control tool. GitHub CLI, whose command is `gh`, is a separate tool for interacting with GitHub from the command line.

It can help you:

- View repositories, issues and pull requests.
- Create and review pull requests.
- Check pull-request status and CI checks.
- Inspect or trigger GitHub Actions workflows.
- Manage releases and other GitHub resources.

Check whether it is installed:

~~~powershell
gh --version
~~~

Check your authentication state:

~~~powershell
gh auth status
~~~

Sign in using the supported interactive flow:

~~~powershell
gh auth login
~~~

Follow the prompts and use browser-based authentication when available. Do not paste access tokens into chat, source files or public command examples. Avoid placing credentials directly into commands that may be saved in shell history. If you previously exposed a token, revoke it and create a replacement through the provider's official account security settings.

Useful commands inside a GitHub repository include:

~~~bash
gh repo view
gh issue list
gh pr status
gh pr view
gh pr checks
~~~

The commands use the current repository context when it can be detected. If you are outside a GitHub repository, specify the repository using the documented `--repo OWNER/NAME` option. You still need permission to access private repositories and perform write operations.

GitHub CLI complements Git; it does not replace `git status`, `git commit` or `git push`. Use Git for repository history and local changes, and `gh` for GitHub-specific issues, PRs, releases and workflow operations.

## API clients and browser tools

Developers often need to inspect an HTTP API. An **API client** sends requests and displays responses. Common options include command-line `curl`, browser developer tools and dedicated API clients.

A simple request to a public test endpoint might be:

~~~bash
curl -I https://example.com
~~~

The `-I` option requests response headers for an HTTP resource. The output can help you inspect status and headers, but it does not explain every application-level problem.

Browser developer tools can inspect network requests made by a web page, view console messages, examine HTML and CSS, profile performance and debug JavaScript. Be careful with network captures: they can contain authentication cookies, personal data or private API responses. Do not share raw captures without sanitising them.

Do not send real secrets in URLs or query strings. URLs can appear in history, logs and monitoring tools. Use the authentication mechanism expected by the API and store credentials securely.

## Task runners and repeatable commands

A **task runner** executes named commands in a predictable way. Project scripts reduce the need for each developer to remember a long command sequence.

Examples include:

- `npm run build`, `npm test` and `npm run lint`.
- `make test` or `make build`.
- `python -m pytest`.
- `mvn test`.
- `dotnet test`.

The README should explain the expected commands and any prerequisites. Prefer a documented project script over an undocumented personal command copied into a team chat.

A task runner is only as reliable as its configuration. Inspect scripts before running them in an unfamiliar repository; a task may execute shell commands, download packages or modify generated files.

## Environment configuration and secrets

Projects often need configuration values such as a port, database URL or external service endpoint. Keep **configuration** separate from the source code when it varies between machines or environments.

A common local pattern uses a `.env` file, but the project must explain how it is loaded. A safe repository may contain:

- `.env.example` with placeholder values and descriptions.
- `.env` with local values, excluded from Git.
- A documented secret-management approach for deployment and CI.

Never commit real passwords, tokens, private keys or production connection strings. Add local secret files to `.gitignore` before they are created, then verify with Git status. If a secret is accidentally committed, deleting the line in a later commit does not make the old secret safe: it may remain in Git history, clones and logs. Revoke or rotate the secret first and follow the repository's incident process.

## Containers and other specialised tools

A **container** packages an application and its dependencies into an isolated environment. Tools such as Docker can make development environments more consistent, especially when a project has multiple services or system dependencies.

Other specialist tools may include:

- Database clients for inspecting local development data.
- Linters and static-analysis tools for quality and security checks.
- Browser developer tools for frontend debugging.
- Cloud command-line tools for deployment and infrastructure.
- Format converters and documentation generators.

Install a specialised tool only when the project needs it. A beginner does not need to install Docker, Kubernetes, every cloud CLI and every database client before learning Git. Read the project setup documentation and add tools as the work requires.

## Choose tools by the problem

A small decision framework helps prevent tool overload:

1. State the problem: for example, "I need to find where this error is generated."
2. Identify the capability: content search.
3. Check what is already available: VS Code Search, ripgrep or Git grep.
4. Choose the simplest reliable tool.
5. Learn one useful workflow and record it.
6. Add another tool only when a real gap remains.

The best tool is not necessarily the newest or most popular. Consider reliability, project support, maintenance, security, compatibility, learning cost and whether teammates can reproduce the result.

## Worked example: inspect a Node project toolchain

Open a Node project and read its README and package file. If a `package-lock.json` exists, the project may use npm with a lockfile.

Check:

~~~powershell
node --version
npm --version
git status
~~~

Inspect the available scripts:

~~~powershell
npm run
~~~

Read the documented setup instructions. If the project requires a clean dependency install and includes the npm lockfile, a usual command is:

~~~powershell
npm ci
~~~

Then run the scripts actually present in the project, for example:

~~~powershell
npm run lint
npm test
npm run build
~~~

Not every project defines all three scripts. Use the output from `npm run` and the README rather than assuming.

If you are contributing to a GitHub repository, inspect your authentication and PR context:

~~~powershell
gh auth status
gh pr status
~~~

Record the runtime, package-manager, lint, test and build commands in your project notes. That small record can save the next developer from repeating the discovery process.

## Practical exercise: build a personal toolbelt

Choose a small project you understand. Create a one-page setup note that includes:

1. The editor and terminal you use.
2. The language runtime and version required.
3. The package manager and dependency-install command.
4. The formatter and the command used to run it.
5. The linter or static-analysis command.
6. The test command and how to run one focused test.
7. The build or run command.
8. The debugger or browser tools used for investigation.
9. The Git and GitHub CLI commands used for source control and collaboration.
10. The location of local configuration and how secrets are protected.
11. One command or task that should not be run on an unfamiliar repository until inspected.
12. A brief reason for every tool included.

Ask another learner to follow your setup note in a clean practice environment. Record any missing step or assumption and improve the instructions.

### Answer guidance

A good toolkit is small and project-specific. It identifies exact runtime versions, package manager, setup, formatting, lint, testing and build commands. It explains which commands are optional, where configuration belongs and how credentials are protected. A teammate should be able to follow the document without guessing.

Do not list tools simply to appear professional. A tool that the project does not use adds installation, maintenance and security overhead without helping the workflow.

## Common mistakes

- **Installing every tool from a tutorial.** Start with the project's stated requirements.
- **Using a global formatter or linter version that differs from the project.** Prefer the project-managed version.
- **Changing dependency files without understanding the effect.** Review package and lockfile changes.
- **Assuming a script name exists.** Inspect the available scripts and README.
- **Treating GitHub CLI as a replacement for Git.** They have related but different purposes.
- **Sharing access tokens in terminal screenshots or shell history.** Use secure interactive authentication and credential storage.
- **Committing a local .env file.** Ignore it and commit only a safe example file.
- **Pasting raw network captures or logs into public issues.** Redact tokens, cookies, personal data and private responses.
- **Running scripts in unfamiliar repositories without inspection.** Tasks can execute commands and modify the system.
- **Adding tools without documenting them.** Teammates need repeatable instructions.

## Summary

A professional toolchain is a small set of connected tools selected for a project's needs. It commonly includes a language runtime, package manager, formatter, linter, tests, debugger, Git, editor and sometimes GitHub CLI or API clients.

Use project-managed versions and documented scripts. Keep local configuration separate from source, protect secrets and inspect scripts before running them in unfamiliar repositories. Record the setup so another developer can reproduce the workflow. The aim is reliable work, not the largest collection of installed software.

## Key terminology

| Term | Meaning |
|---|---|
| Toolchain | A set of tools used together to develop, inspect, test and deliver software. |
| Runtime | Software that executes a program. |
| Package manager | A tool for installing and managing project dependencies. |
| Lockfile | A file recording resolved dependency versions for repeatable installs. |
| Formatter | A tool that applies consistent code formatting. |
| Linter | A tool that checks code for suspicious patterns or rule violations. |
| Test runner | A tool that discovers and executes automated tests. |
| Debugger | A tool for pausing program execution and inspecting state. |
| API client | A tool for sending requests to an API and inspecting responses. |
| Task runner | A tool that runs named commands or sequences consistently. |
| GitHub CLI | GitHub's command-line tool, invoked as `gh`. |
| Container | An isolated package containing an application and its dependencies. |
| Secret | Sensitive information such as a password, token or private key. |
| Reproducible workflow | A documented process another developer can follow to produce the same expected results. |

## Knowledge check

1. What is a developer toolchain?
2. What is the difference between a runtime and a package manager?
3. What does a lockfile help ensure?
4. How does a formatter differ from a linter?
5. Why should developers run focused tests and then the relevant full suite?
6. What is the difference between Git and GitHub CLI?
7. What is an API client used for?
8. Why should project scripts be inspected before running them in an unfamiliar repository?
9. What is a safe pattern for local environment configuration?
10. Why is a small documented toolkit better than installing every available tool?

### Expected answers

1. A connected set of tools used to develop, inspect, test and deliver a project.
2. A runtime executes a program; a package manager installs and manages dependencies.
3. It helps different developers install a consistent set of resolved dependency versions.
4. A formatter changes code layout; a linter reports suspicious code or rule violations.
5. Focused tests provide quick feedback; the broader suite checks that the change has not broken other behaviour.
6. Git manages repository history and local/remote Git operations; GitHub CLI interacts with GitHub-specific features such as issues, pull requests and Actions.
7. It sends API requests and displays responses.
8. Scripts can execute commands, download packages or modify files.
9. Use an example configuration file with placeholders, keep real local values out of Git, and protect secrets through approved secret storage.
10. It reduces setup, maintenance and security overhead while making the workflow repeatable.

## Further reading

- [GitHub Docs — About GitHub CLI](https://docs.github.com/en/github-cli/github-cli/about-github-cli)
- [GitHub CLI manual](https://cli.github.com/manual/)
- [VS Code — Core editor features](https://code.visualstudio.com/docs/editing/getting-started/overview)
- [ripgrep README](https://github.com/BurntSushi/ripgrep)
- [npm documentation — npm ci](https://docs.npmjs.com/cli/commands/npm-ci)
- [Python Packaging User Guide](https://packaging.python.org/)
