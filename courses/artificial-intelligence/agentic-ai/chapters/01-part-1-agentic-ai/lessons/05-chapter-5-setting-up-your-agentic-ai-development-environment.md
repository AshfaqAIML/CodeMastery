---
lesson_id: AGENTIC-AI-CH01-L05
title: "Chapter 5 — Setting Up Your Agentic AI Development Environment"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 16
order: 5
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-5-setting-up-your-agentic-ai-development-environment"
---

**Summary.** Chapter 5 — Setting Up Your Agentic AI Development Environment
**Prerequisites.** None recorded.

---

# Chapter 5 — Setting Up Your Agentic AI Development Environment

Beginner Level

Theory + Practical

Python

Chapter information

- Estimated time: 2–3 hours

- Prerequisites: Chapters 1–4

- Main focus: Installing and configuring the tools required to develop AI agents.

- Practical project: Create your first Agentic AI development project.

## Introduction

Before building AI agents, we need a proper development environment.

Think of developing an AI agent like building a house. You need tools, materials, a workspace, and a proper structure before starting construction.

Similarly, AI development requires:

- A programming language.

- A code editor.

- A Python environment.

- Libraries and frameworks.

- API access.

- Version control.

- A well-organised project structure.

In this chapter, we will prepare these tools and create a foundation for the practical projects in this course.

We will primarily use Python because it has a large ecosystem for AI, machine learning, data processing, and agent development.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand the tools used in AI agent development.

- Install and configure Python.

- Work with VS Code.

- Create and activate a virtual environment.

- Install Python packages.

- Understand API keys and environment variables.

- Use Git for version control.

- Organise an Agentic AI project.

- Run your first Python application.

## Understanding the development environment

A development environment is the collection of software and tools used to write, execute, test, and manage programs.

For Agentic AI development, we will use the following components.

## Agentic AI development stack

VS Code

Write and manage code

Python

Programming language

Python libraries

Pandas, NumPy, requests and AI libraries

LLM APIs and AI frameworks

Model access, tools and agent orchestration

Git and GitHub

Version control and collaboration

Let's understand each component.

## Python: The primary programming language

Python

A general-purpose programming language widely used in AI, data science, automation, and backend development.

Python is suitable for Agentic AI because it offers libraries for:

- Calling LLM APIs.

- Processing data.

- Working with databases.

- Creating embeddings.

- Building retrieval systems.

- Developing agent workflows.

- Connecting external tools.

### Check whether Python is installed

Open your Windows Command Prompt or VS Code terminal.

Run:

python --version

Alternatively:

py --version

You should see an installed Python version.

For this course, use a currently supported Python 3 version compatible with the libraries you install. Python 3.11 or 3.12 is a practical starting point for many AI projects, although individual frameworks may have different requirements.

If Python is not installed, download it from:

Windows installation tip: During installation, enable the option:

Add Python to PATH

This allows you to run Python from the terminal.

### Verify pip

`pip` is Python's package installer.

Run:

pip --version

You can also use:

python -m pip --version

## Visual Studio Code

Visual Studio Code

A source-code editor used to write, debug, and manage Python applications.

We will use VS Code throughout this course.

### Recommended extensions

Open VS Code and select the Extensions icon.

Install these extensions:

| Extension | Purpose |
| --- | --- |
| Python | Python language support |
| Pylance | IntelliSense and code analysis |
| Jupyter | Run notebook cells |
| GitLens | Additional Git insights |
| REST Client | Test HTTP requests |

You do not need every extension immediately. Python, Pylance, and Jupyter are sufficient to get started.

### Create your first Python file

- Open VS Code.

- Create a folder named agentic-ai-course.

- Open the folder in VS Code.

- Create a file called hello_agent.py.

- Write the following code.

- print("Welcome to Agentic AI Development!")

- course = "Agentic AI"

- level = "Beginner"

- print("Course:", course)

- print("Level:", level)

Run it from the terminal:

python hello_agent.py

Expected output:

- Welcome to Agentic AI Development!

- Course: Agentic AI

- Level: Beginner

You have now executed your first Python application for this course.

## Python virtual environments

One of the most important concepts in Python development is the virtual environment.

### What is a virtual environment?

Imagine you are developing two different projects.

Project A requires an older version of a library.

Project B requires a newer version of the same library.

If you install every package globally, different projects may conflict with one another.

A virtual environment solves this problem by creating an isolated Python environment for each project.

Without virtual environments

Global Python packages

Project A

Package version 1

Project B

Package version 2

With virtual environments

Project A

Isolated

Its own packages and versions

Project B

Isolated

Its own packages and versions

### Create a virtual environment

Inside your project directory, run:

python -m venv .venv

Here:

- python runs the Python interpreter.

- -m venv runs Python's built-in virtual environment module.

- .venv is the name of the environment directory.

### Activate the environment on Windows

For Command Prompt:

.venv\Scripts\activate.bat

For PowerShell:

.venv\Scripts\Activate.ps1

If PowerShell blocks the activation script, you can use Command Prompt instead. Avoid changing system-wide execution policies unnecessarily.

For Ubuntu or WSL:

source .venv/bin/activate

After activation, your terminal usually displays:

(.venv)

### Deactivate the environment

deactivate

### Why this matters

Every project in this course should ideally have its own virtual environment.

For example:

- Research agent project.

- Data analysis agent project.

- Customer support agent project.

- Multi-agent research system.

This makes dependency management easier.

## Installing Python packages

Python packages provide ready-made functionality.

For example:

| Package | Purpose |
| --- | --- |
| Pandas | Data analysis |
| NumPy | Numerical operations |
| Requests | HTTP requests |
| Pydantic | Data validation |
| python-dotenv | Environment variables |
| OpenAI SDK | Access to OpenAI APIs |
| FastAPI | Backend API development |
| Matplotlib | Data visualisation |

Activate your virtual environment first.

Then run:

python -m pip install --upgrade pip

Install some foundational packages:

pip install pandas numpy requests pydantic python-dotenv matplotlib

Verify the installation:

pip list

### Test your packages

Create a file named `test_packages.py`.

```python
import pandas as pd
import numpy as np
import requests

print("Pandas:", pd.__version__)
print("NumPy:", np.__version__)
print("Requests:", requests.__version__)

print("All packages imported successfully!")
```

Run:

python test_packages.py

If the program executes without an import error, your basic environment is working.

## Understanding APIs and API keys

This is an important concept because modern AI agents frequently communicate with external services.

### What is an API?

API stands for Application Programming Interface.

It allows two software applications to communicate with each other.

Consider this example:

You are developing an AI research assistant.

Your application needs an LLM to understand questions and generate responses.

Instead of building your own large language model, your Python application can send a request to an AI provider through its API.

Your Python application

API endpoint

Receives requests and returns responses

LLM provider

Processes the request using an AI model

### What is an API key?

An API key is a credential used to authenticate your application with an external service.

It helps the provider identify and authorise requests.

For example, an API key may look like this:

your_api_key_here

This is only a placeholder, not a real key.

Important security rule: Never publish API keys in GitHub repositories, screenshots, public websites, or frontend JavaScript.

### Create an environment file

Inside your project, create:

.env

Add:

OPENAI_API_KEY=your_api_key_here

Replace the placeholder with your own key when you are ready to use the API.

### Read the API key in Python

Install the package:

pip install python-dotenv

Create `config.py`:

```python
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")

if api_key:
    print("API key loaded successfully.")
else:
    print("API key not found.")
```

Notice that we are not printing the actual key.

### Accessing the OpenAI API

When you reach the API chapters, you can use the official Python SDK.

Install it:

pip install openai

Example:

```python
import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

response = client.responses.create(
    model="YOUR_AVAILABLE_MODEL",
    input="Explain Agentic AI in simple English."
)

print(response.output_text)
```

Replace `YOUR_AVAILABLE_MODEL` with a model available to your API account.

You may need an API account with billing enabled. A ChatGPT subscription and API usage are separate services, with separate billing arrangements.

Official resources:

We will study API requests, responses, tools, and model selection in detail in Part IV.

## Git and GitHub

Git

A version control system that tracks changes in your source code.

GitHub

A platform for hosting Git repositories and collaborating on projects.

### Why do AI engineers need Git?

Imagine you are building an AI agent.

You modify your code, and suddenly the application stops working.

Without version control, recovering the previous working version can be difficult.

Git allows you to track changes and return to earlier versions.

### Important Git commands

| Command | Purpose |
| --- | --- |
| git init | Initialise a repository |
| git status | Check changed files |
| git add . | Stage changes |
| git commit -m "message" | Save a version |
| git log | View commit history |
| git clone URL | Copy a remote repository |
| git push | Upload commits |
| git pull | Download and integrate changes |

### Initialise your project

Inside your project folder:

git init

Create a `.gitignore` file.

Add:

- .venv/

- __pycache__/

- .env

- *.pyc

- .ipynb_checkpoints/

This prevents unnecessary files and sensitive environment variables from being committed.

Now run:

- git add .

- git commit -m "Initial Agentic AI project setup"

You now have your first Git commit.

## Organising an Agentic AI project

Good project structure makes software easier to understand, maintain, and expand.

Let's create a structure that we can use in upcoming chapters.

```text
agentic-ai-course/
│
├── .venv/
│
├── .env
├── .env.example
├── .gitignore
├── requirements.txt
├── README.md
│
├── data/
│   ├── raw/
│   └── processed/
│
├── notebooks/
│   └── experiments.ipynb
│
├── src/
│   ├── __init__.py
│   ├── main.py
│   │
│   ├── agents/
│   │   └── __init__.py
│   │
│   ├── tools/
│   │   └── __init__.py
│   │
│   ├── memory/
│   │   └── __init__.py
│   │
│   └── utils/
│       └── __init__.py
│
└── tests/
    └── test_main.py

```
### Understanding the folders

| Folder/file | Purpose |
| --- | --- |
| data/ | Stores project datasets |
| notebooks/ | Stores Jupyter notebooks |
| src/ | Main application source code |
| agents/ | Agent implementations |
| tools/ | Functions and external integrations |
| memory/ | Memory-related components |
| utils/ | Reusable helper functions |
| tests/ | Automated tests |
| .env | Private environment variables |
| .env.example | Example environment configuration |
| requirements.txt | Project dependencies |
| README.md | Project documentation |

The structure can change as a project becomes more complex. This is a starting point, not a mandatory framework.

### Create requirements.txt

Run:

pip freeze > requirements.txt

This records the installed packages and their versions.

To install the recorded dependencies later:

pip install -r requirements.txt

For a production project, keep the dependency list intentional and test the versions you pin.

## Understanding the main libraries and frameworks

You will encounter several important libraries during this course.

OpenAI SDK

Connects Python applications to OpenAI models and API capabilities.

LangChain

Helps developers build applications using LLMs, tools, and connected components.

LangGraph

Helps build stateful, multi-step agent workflows with control over execution.

LlamaIndex

Helps connect LLM applications to external data and build retrieval-based systems.

FAISS

A library for efficient similarity search over vector representations.

We will not install every framework now. Each will be introduced when we reach the relevant part of the course.

## Practical project: Create your Agentic AI workspace

Now combine everything you have learned.

### Step 1: Create the main folder

- mkdir agentic-ai-course

- cd agentic-ai-course

### Step 2: Create the virtual environment

python -m venv .venv

Activate it using the command for your operating system.

### Step 3: Install basic packages

pip install pandas numpy requests pydantic python-dotenv matplotlib

### Step 4: Create the folder structure

On Windows PowerShell, you can use:

- mkdir data, notebooks, src, tests

- mkdir src/agents, src/tools, src/memory, src/utils

Create the required Python files and configuration files using VS Code.

### Step 5: Create main.py

Inside `src/main.py`, add:

- def main():

- print("Agentic AI Development Environment")

- print("----------------------------------")

- print("Python environment: Ready")

- print("Project structure: Ready")

- print("Basic libraries: Installed")

- print("\nWelcome to the Agentic AI course!")

- if __name__ == "__main__":

- main()

Run:

python src/main.py

Expected output:

- Agentic AI Development Environment

- ----------------------------------

- Python environment: Ready

- Project structure: Ready

- Basic libraries: Installed

- Welcome to the Agentic AI course!

### Step 6: Initialise Git

git init

Create `.gitignore`:

- .venv/

- .env

- __pycache__/

- *.pyc

Then:

- git add .

- git commit -m "Create Agentic AI development workspace"

Practical milestone

You now have a basic development workspace ready for future projects.

## Common mistakes to avoid

| Mistake | Better approach |
| --- | --- |
| Installing packages globally | Use a virtual environment |
| Forgetting to activate .venv | Check the terminal before installing |
| Exposing API keys | Use environment variables |
| Committing .env to GitHub | Add it to .gitignore |
| Installing every AI framework | Install only what your project needs |
| Ignoring package compatibility | Check framework requirements |
| Keeping all code in one file | Use a modular project structure |
| Not documenting dependencies | Maintain requirements.txt |

## Best practices

- Use a separate virtual environment for every project.

- Use descriptive filenames and folder names.

- Keep API keys outside your source code.

- Use Git from the beginning of each project.

- Document your project setup in README.md.

- Test package installations before building complex applications.

- Keep development and production configurations separate.

- Avoid giving AI agents unrestricted access to your computer or files.

## Chapter summary

In this chapter, we prepared the basic environment required for Agentic AI development.

We covered:

- Python installation and verification.

- VS Code configuration.

- Virtual environments.

- Python package installation.

- APIs and API keys.

- Git and GitHub.

- Project folder organisation.

- Important AI development libraries.

- A complete starter workspace.

The next stage is moving from development setup to understanding how agents actually work internally.

## Practice questions

Knowledge check

0/6 answered

1. What is the primary programming language used in this course?

Java

Python

HTML

SQL

2. Why do we use a virtual environment?

To increase internet speed

To isolate project dependencies

To create API keys

To replace Python

3. What does pip do?

Installs Python packages

Manages Git commits

Creates HTML pages

Runs SQL queries

4. Where should private API keys be stored?

Public GitHub repository

Frontend JavaScript

Private environment variables

README.md

5. What is the main purpose of Git?

Training neural networks

Version control

Creating vector embeddings

Managing API billing

6. Which folder commonly stores reusable agent tools?

src/tools/

data/raw/

notebooks/

__pycache__/

Submit answers

## Coding exercise

Create a Python file named `environment_checker.py`.

Your program should:

- Display the installed Python version.

- Import Pandas and NumPy.

- Display their versions.

- Check whether the OPENAI_API_KEY environment variable exists.

- Display whether the key is available without printing its value.

Hint:

```python
import sys
import os
import pandas
import numpy

```
## Mini project: Agentic AI starter repository

Create a GitHub repository named:

agentic-ai-learning

Include:

- Your project folder structure.

- README.md

- requirements.txt

- .gitignore

- Your first Python program.

- Your environment checker.

Your README should explain:

- What the project is about.

- Which Python version you are using.

- How to create a virtual environment.

- How to install dependencies.

- How to run the program.

Do not upload your `.env` file or private API keys.

## Further reading

## Chapter completion checklist

Your progress

0/8

Python is installed and working.

VS Code is configured for Python.

I created and activated a virtual environment.

I installed the basic Python packages.

I understand API keys and environment variables.

I understand Git and .gitignore.

I created the Agentic AI project structure.

I ran the starter application successfully.

## Part I completed!

Part I – Foundations of Agentic AI

# 5 Chapters Completed

- Chapter 1: Introduction to Agentic AI

- Chapter 2: Evolution of Artificial Intelligence

- Chapter 3: Traditional AI vs LLMs vs AI Agents

- Chapter 4: Real-World Applications of Agentic AI

- Chapter 5: Setting Up Your Development Environment

Next: Part II – Core Concepts

## What's next?

Chapter 6

Understanding AI Agents: Architecture, Components and Working

We will explore:

- What exactly is an AI agent?

- Agent architecture.

- Goals, observations, and actions.

- Sensors and actuators.

- Agent environments.

- Agent types and classifications.

- The agent execution cycle.

- Building your first structured Python agent.

Goal: Understand the internal structure of an AI agent before learning planning, reasoning, memory, and tool calling.

Type next to begin Chapter 6.

# Part II – Core Concepts of Agentic AI

