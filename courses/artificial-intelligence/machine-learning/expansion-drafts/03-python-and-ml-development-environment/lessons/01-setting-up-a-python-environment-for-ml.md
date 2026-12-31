---
lesson_id: MACHINE-LEARNING-ENV-CH03-L01
title: "Setting Up a Python Environment for ML"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 1
tags: "python,virtual-environment,venv,pip,packages,environment"
---

# Setting Up a Python Environment for ML

## Why this matters

Imagine that two projects need different versions of the same tool. If both projects install everything into one shared place, updating a package for one project may unexpectedly break the other.

A Python virtual environment gives each project its own package area. It is like keeping separate toolboxes for separate jobs.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a machine-learning project should use a virtual environment.
- Create and activate a `.venv` environment on Windows, macOS or Linux.
- Install packages through the selected Python interpreter.
- Verify which Python executable and pip installation are active.
- Record project dependencies and recreate the environment.
- Diagnose common environment-selection problems.

## Prerequisites

Basic command-line use and the ability to run a Python file. You do not need previous experience with virtual environments.

## Why isolate a project?

Python packages are reusable libraries that add functionality. One project may use a newer release of a library, while another project may depend on an older release. A virtual environment helps keep these dependencies separate.

A virtual environment:

- uses a Python interpreter to create an isolated package area;
- normally lives in a folder such as `.venv` inside the project;
- can be deleted and recreated;
- should not be committed to Git;
- should not be copied to another computer as if it were portable.

The source code and dependency list are what you preserve. Recreate the environment on another computer.

![One project has its own isolated Python interpreter and packages, separate from another project.](./01-virtual-environment-isolation.svg)

## Create a project folder

Create a directory for the new project and open a terminal in that directory.

~~~bash
mkdir ml-first-project
cd ml-first-project
~~~

The next commands create an environment folder called `.venv`.

### Windows PowerShell

~~~powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
~~~

If the `py` launcher is not installed, use the Python command available on your system:

~~~powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
~~~

### macOS or Linux

~~~bash
python3 -m venv .venv
source .venv/bin/activate
~~~

When activation works, the terminal prompt commonly shows `(.venv)`. The exact prompt appearance depends on the shell.

To leave the environment later, run:

~~~bash
deactivate
~~~

Do not create a new environment every time you open the project. Activate the existing one.

## Install packages into the active environment

For this course's practical work, install the core scientific Python tools:

~~~bash
python -m pip install --upgrade pip
python -m pip install numpy pandas matplotlib scikit-learn jupyterlab ipykernel
~~~

Why use `python -m pip` instead of simply `pip`? It tells the selected Python interpreter to run the package installer associated with that interpreter. This reduces the chance of installing a package into a different Python installation.

Verify the selected interpreter:

~~~bash
python -c "import sys; print(sys.executable)"
python -m pip --version
~~~

Both results should point into the project's `.venv` folder when the environment is active.

Now verify that the libraries can be imported:

~~~bash
python -c "import numpy, pandas, matplotlib, sklearn; print('Imports successful')"
~~~

## Save dependency information

A project needs a record of the packages it uses.

A simple starter file named `requirements.in` could list the direct dependencies:

~~~text
numpy
pandas
matplotlib
scikit-learn
jupyterlab
ipykernel
~~~

Install the list with:

~~~bash
python -m pip install -r requirements.in
~~~

For a precise snapshot of the currently installed environment, create:

~~~bash
python -m pip freeze > requirements.txt
~~~

The frozen file records exact installed versions, including packages installed indirectly. This can help reproduce the same environment, but it may contain more entries than the project directly depends on. For a larger project, teams often maintain a deliberate dependency specification and generate a lock file through their chosen packaging tool.

To recreate a frozen environment on another machine with a compatible Python version:

~~~bash
python -m venv .venv
# Activate .venv using the command for your operating system.
python -m pip install -r requirements.txt
~~~

Package installation can still differ across operating systems or hardware, so record the Python version and platform as part of a project handoff.

## Make a notebook use this environment

A notebook application may have several Python kernels available. A **kernel** is the process that runs notebook code. Selecting the wrong kernel can make an installed package appear to be missing.

Install a kernel entry from the active environment:

~~~bash
python -m ipykernel install --user --name ml-first-project --display-name "Python (ML First Project)"
~~~

Start JupyterLab from the active environment:

~~~bash
jupyter lab
~~~

In the notebook interface, select **Python (ML First Project)** as the kernel. Then run:

~~~python
import sys
print(sys.executable)
~~~

The printed path should point to the project's `.venv` interpreter.

![The notebook kernel should use the same virtual environment that received the packages.](./01-notebook-kernel-selection.svg)

## Diagnose common problems

**The package imports in the terminal but not in the notebook.** The notebook may be using another kernel. Check `sys.executable` inside the notebook and select the project's kernel.

**The wrong package version appears.** Check the active interpreter and run `python -m pip show package-name`. Do not immediately install another copy until you know which interpreter is being used.

**Activation is not recognised.** Confirm you are in the project directory and that the `.venv` folder exists. Use the activation command for your actual shell.

**A package installation fails.** Read the complete error. Check the Python version supported by that package, internet access, permissions and platform-specific installation requirements.

**The project works only on your computer.** Record Python and package versions, avoid absolute local file paths, and document the setup commands.

## Practical exercise

Set up a folder called `ml-environment-practice`.

1. Create a `.venv` virtual environment.
2. Activate it.
3. Install NumPy, pandas, Matplotlib and scikit-learn.
4. Verify the interpreter path and pip path.
5. Import all four packages in one Python command.
6. Create a dependency file and freeze the installed environment.
7. Register a Jupyter kernel and confirm its interpreter path.

### Answer guidance

A correct setup has an interpreter path inside the project's `.venv`, successful imports, a dependency file, and a notebook kernel that points to the same environment. Package versions will vary; record the versions actually installed rather than copying another learner's output.

## Common mistakes

- Installing packages globally when the project should be isolated.
- Running `pip` from a different Python installation.
- Forgetting to activate the environment before starting Jupyter.
- Committing the `.venv` folder to Git.
- Assuming a frozen dependency list is portable across all operating systems and Python versions.
- Copying a virtual environment folder to another computer instead of recreating it.

## Summary

A virtual environment isolates a project's packages. Create it with `python -m venv .venv`, activate it using the command for your shell, install packages with `python -m pip`, and verify the interpreter path. Make notebooks use the same environment. Record dependencies so another person can recreate the setup.

## Key terminology

- **Package:** A reusable collection of Python code that can be installed.
- **Interpreter:** The program that runs Python code.
- **Virtual environment:** An isolated Python package environment for a project.
- **pip:** Python's commonly used package installer.
- **Dependency:** A package or library that a project needs.
- **Kernel:** The process that executes notebook code.
- **Reproducible environment:** A documented setup that can be recreated with known dependencies and compatible system conditions.

## Knowledge check

1. Why use a virtual environment for each project?
2. What does `python -m pip install numpy` help ensure?
3. Should the `.venv` folder be committed to Git?
4. Why can a notebook fail to import a package that works in a terminal?
5. What does `pip freeze` record?
6. Why is a virtual environment folder not a portable project backup?

**Answers:** 1. To isolate dependencies. 2. The package is installed through the selected interpreter. 3. No. 4. The notebook may use another kernel/interpreter. 5. Installed package versions. 6. It contains interpreter/platform-specific files and should be recreated on the target machine.

## Further reading

- [Python venv documentation](https://docs.python.org/3/library/venv.html)
- [Python Packaging User Guide: virtual environments](https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/)
