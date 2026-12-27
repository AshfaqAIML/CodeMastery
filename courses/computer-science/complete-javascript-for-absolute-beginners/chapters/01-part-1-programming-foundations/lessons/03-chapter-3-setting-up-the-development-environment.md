---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH01-L03
title: "Chapter 3 — Setting Up the Development Environment"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH01
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "browser,devtools,console,vs-code,extension,live-server,syntax-highlighting,project-folder,javascript-file,html-file"
original_slug: "chapter-3-setting-up-the-development-environment"
---

**Summary.** Before we start writing real JavaScript programs, we need to prepare our development environment.
**Prerequisites.** None recorded.
**Where this fits.** Imagine learning to drive. Before driving, you need: A vehicle A steering wheel A road Without these tools, driving is impossible.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what a development environment is
- Understand the role of a browser
- Use browser developer tools
- Install VS Code
- Understand VS Code's interface
- Install useful extensions
- Run JavaScript code
- Use the JavaScript console
- Debug simple JavaScript programs
- Create your first JavaScript project

---

# Chapter 3 — Setting Up the Development Environment

# Chapter Introduction

Before we start writing real JavaScript programs, we need to prepare our development environment.

A development environment is the collection of tools programmers use to write, run, test, and debug code.

Think of a carpenter.

Before building furniture, the carpenter needs:

- A workbench

- A measuring tape

- A saw

- A hammer

Similarly, before building software, developers need:

- A browser

- Developer tools

- A code editor

- Extensions

- A console

The good news is that JavaScript is one of the easiest programming languages to start learning because most of the required tools are free.

By the end of this chapter, your computer will be ready for JavaScript development.

# Why This Topic Matters

Imagine learning to drive.

Before driving, you need:

- A vehicle

- A steering wheel

- A road

Without these tools, driving is impossible.

Similarly, programming requires proper tools.

Many beginner frustrations come from:

- Incorrect setup

- Missing software

- Poor understanding of development tools

Learning these tools now will save hours of confusion later.

# What Is a Development Environment?

A development environment is a workspace where programmers create software.

It includes:

```text
Computer

↓

Browser

↓

Code Editor

↓

Programming Language

↓

Development Tools
```

Together, these tools help developers:

- Write code

- Run code

- Test code

- Fix errors

- Build projects

# Real-Life Analogy

Imagine a kitchen.

To cook food, you need:

```text
Kitchen

↓

Stove

↓

Utensils

↓

Ingredients

↓

Recipes
```

Similarly, developers need:

```text
Computer

↓

Browser

↓

Editor

↓

JavaScript

↓

Projects
```

The tools themselves do not create software.

They simply help developers create software more efficiently.

# The Browser

Let's start with the most important tool.

The browser.

## What Is a Browser?

A browser is software used to access websites.

Examples include:

- Google Chrome

- Mozilla Firefox

- Microsoft Edge

- Safari

- Brave

Most JavaScript beginners use:

Google Chrome

because it provides excellent developer tools.

# Why Browsers Matter

A browser does much more than display websites.

It also:

- Reads HTML

- Applies CSS

- Executes JavaScript

Visual Diagram:

```text
Website Files

HTML
CSS
JavaScript

      ↓

Browser

      ↓

Rendered Website
```

Without a browser, websites would not function.

# Browser as a JavaScript Runtime

The browser contains a JavaScript engine.

This engine executes JavaScript code.

Visual Diagram:

```text
JavaScript Code

      ↓

Browser

      ↓

JavaScript Engine

      ↓

Execution

      ↓

Output
```

You will learn more about JavaScript engines in Chapter 4.

For now, simply remember:

Browser = Executes JavaScript

# Installing Google Chrome

Most computers already have Chrome installed.

To verify:

Step 1:

Open your applications list.

Step 2:

Search:

Chrome

Step 3:

Open the browser.

If Chrome is not installed:

- Open your existing browser.

- Visit Google's website.

- Download Chrome.

- Install it.

# Browser Developer Tools

One of the most important tools for web developers is:

Developer Tools

Often called:

DevTools

# What Are DevTools?

DevTools are built-in tools inside modern browsers.

They allow developers to:

- Inspect websites

- Run JavaScript

- View errors

- Debug applications

- Analyze performance

Professional developers use DevTools daily.

# Opening DevTools

Chrome:

Windows:

F12

or

Ctrl + Shift + I

Mac:

Command + Option + I

# DevTools Interface

When DevTools opens, you will see several tabs.

Common tabs:

- Elements

- Console

- Sources

- Network

- Application

Each tab serves a different purpose.

# Elements Tab

Purpose:

Inspect HTML and CSS.

Visual Diagram:

```text
Website

↓

Elements Tab

↓

HTML Structure

↓

CSS Styles
```

Useful for:

- Inspecting page layout

- Testing CSS changes

- Understanding webpage structure

# Console Tab

The Console is extremely important.

Purpose:

Run JavaScript code instantly.

Example:

```js
console.log("Hello World");
```

Type this into the Console.

Press Enter.

**Output:**

```text
Hello World
```

Congratulations.

You just executed JavaScript.

# Why the Console Is Useful

The console allows developers to:

- Test ideas quickly

- Debug problems

- View outputs

- Experiment with JavaScript

Think of it as a practice area.

# First Console Experiment

Enter:

2 + 3

Press Enter.

**Output:**

```text
5
```

Try:

10 * 4

**Output:**

```text
40
```

The browser immediately calculates the result.

# Common Console Uses

Developers frequently use:

```js
console.log()
```

Purpose:

Display information.

Example:

```js
console.log("JavaScript is fun");
```

**Output:**

```text
JavaScript is fun
```

# Understanding console.log()

Syntax:

```js
console.log(value);
```

Example:

```js
console.log("Hello");
```

Meaning:

Display "Hello" in the console

# Internal Working

When JavaScript encounters:

```js
console.log("Hello");
```

Process:

```text
JavaScript Engine

↓

Read Statement

↓

Call console.log()

↓

Display Output

↓

Continue Execution
```

# What Is VS Code?

Professional developers rarely write code directly inside the browser console.

Instead, they use a code editor.

The most popular code editor today is:

Visual Studio Code

Commonly called:

VS Code

# Why VS Code?

VS Code is:

- Free

- Fast

- Powerful

- Beginner Friendly

- Industry Standard

Millions of developers use it daily.

# What Is a Code Editor?

A code editor is software designed specifically for writing code.

Compared to a normal text editor:

| Normal Editor | Code Editor |
| --- | --- |
| Basic text | Code support |
| No syntax highlighting | Syntax highlighting |
| No debugging | Debugging tools |
| Limited features | Developer features |

# Installing VS Code

Step 1:

Visit the official website:

Step 2:

Download the version for your operating system.

Step 3:

Run the installer.

Step 4:

Complete installation.

Step 5:

Launch VS Code.

# VS Code Interface

Major sections:

- Activity Bar

- Explorer

- Editor

- Terminal

- Status Bar

Visual Diagram:

- +--------------------------+

- | Activity Bar             |

- +--------------------------+

- | Explorer | Editor       |

- |          |              |

- +--------------------------+

- | Terminal                |

- +--------------------------+

- | Status Bar              |

- +--------------------------+

# Explorer

Purpose:

Manage project files.

Example:

```text
project

│

├── index.html

├── style.css

└── script.js
```

The Explorer displays this structure.

# Editor Area

Purpose:

Write code.

Example:

```js
console.log("Hello");
```

Most of your time will be spent here.

# Terminal

Purpose:

Run commands.

Visual Diagram:

```text
Developer

↓

Terminal

↓

Command Execution
```

We will use the terminal more in advanced chapters.

# Syntax Highlighting

One reason developers love VS Code:

Syntax highlighting.

Example:

```js
let name = "Kamraan";
```

Different parts appear in different colors.

Benefits:

- Easier reading

- Faster debugging

- Better understanding

# Useful VS Code Extensions

Extensions add extra functionality.

Think of extensions as mobile apps for VS Code.

# Extension 1 — Prettier

Purpose:

Automatically formats code.

Before:

```js
let name="Kamraan"
```

After:

```js
let name = "Kamraan";
```

Benefits:

- Cleaner code

- Consistent formatting

# Extension 2 — Live Server

Very important for beginners.

Purpose:

Launch websites instantly.

Benefits:

- Automatic refresh

- Faster testing

# Extension 3 — JavaScript (ES6) Snippets

Purpose:

Provides shortcuts for writing code.

Example:

Instead of typing entire code blocks manually.

# Extension 4 — Error Lens

Purpose:

Displays errors directly inside the editor.

Benefits:

- Faster debugging

- Easier learning

# Creating Your First Project

Let's create a simple project.

Step 1:

Create folder:

MyFirstProject

Step 2:

Open folder in VS Code.

Step 3:

Create file:

index.html

Step 4:

Create file:

script.js

Structure:

```text
MyFirstProject

│

├── index.html

└── script.js
```

# Connecting JavaScript to HTML

Inside:

index.html

Write:

- <!DOCTYPE html>

- <html>

- <head>

- <title>My First Project</title>

- </head>

- <body>

- <h1>Hello JavaScript</h1>

- <script src="script.js"></script>

- </body>

- </html>

# Line-by-Line Explanation

<!DOCTYPE html>

Tells browser this is HTML5.

<html>

Root element.

<body>

Contains visible content.

<h1>Hello JavaScript</h1>

Displays heading.

<script src="script.js"></script>

Connects JavaScript file.

# Writing JavaScript

Inside:

script.js

Write:

```js
console.log("JavaScript Connected Successfully");
```

# Execution Flow

```text
Browser Opens HTML

↓

HTML Loads

↓

script.js Loads

↓

JavaScript Executes

↓

Message Appears in Console
```

# Viewing Output

Open browser.

Open DevTools.

Open Console.

**Output:**

```text
JavaScript Connected Successfully
```

# Common Beginner Mistakes

## Mistake 1

Wrong file name.

Wrong:

<script src="Script.js"></script>

Actual file:

script.js

Problem:

Case mismatch.

## Mistake 2

Forgetting .js extension.

Wrong:

<script src="script"></script>

Correct:

<script src="script.js"></script>

## Mistake 3

Looking for output on webpage.

Remember:

```js
console.log()
```

Displays output in Console.

Not on webpage.

# Best Practices

✓ Use VS Code

✓ Install useful extensions

✓ Organize project folders

✓ Use meaningful filenames

✓ Test code frequently

✓ Learn DevTools early

✓ Read errors carefully

# Mini Exercise

- What is a browser?

- What are DevTools?

- What is VS Code?

- What does console.log() do?

- What is the purpose of Live Server?

# Challenge Exercise

Create:

```text
PracticeProject

│

├── index.html

└── script.js
```

Display:

```js
console.log("I am learning JavaScript");
```

Verify output in Console.

# Real-World Scenario

Suppose you are building a website for a client.

You will likely use:

```text
VS Code
      ↓
Write Code

Chrome
      ↓
Test Website

DevTools
      ↓
Debug Problems

Extensions
      ↓
Increase Productivity
```

This is exactly how professional developers work.

# Debugging Section

Problem:

No output appears.

Checklist:

✓ Is script.js connected?

✓ Is Console open?

✓ Is there a spelling mistake?

✓ Is the file saved?

✓ Is there a JavaScript error?

Most beginner issues come from one of these.

# Interview Preparation

### Beginner Questions

- What is a browser?

- What is DevTools?

- What is VS Code?

- What is syntax highlighting?

- What is console.log()?

- Why do developers use extensions?

- What is Live Server?

- How do you connect JavaScript to HTML?

- What a development environment is.

- Why browsers are important.

- How Chrome executes JavaScript.

- How to use DevTools.

- How to use the Console.

- What VS Code is.

- How to install useful extensions.

- How to create a project.

- How to connect JavaScript to HTML.

- How to view JavaScript output.

# Key Terms

- Browser

- DevTools

- Console

- VS Code

- Extension

- Live Server

- Syntax Highlighting

- Project Folder

- JavaScript File

- HTML File

# Revision Notes

- Browser executes JavaScript.

- DevTools help inspect and debug.

- Console displays output.

- VS Code is a code editor.

- Extensions enhance productivity.

- Live Server automatically refreshes pages.

- JavaScript files use .js.

- HTML connects JavaScript using <script>.

# MCQs

### 1. Which browser tool runs JavaScript commands immediately?

A. Elements

B. Console

C. Sources

D. Network

Answer: B

### 2. What is VS Code?

A. Browser

B. Operating System

C. Code Editor

D. Database

Answer: C

### 3. Which extension automatically formats code?

A. Live Server

B. Prettier

C. Error Lens

D. Chrome

Answer: B

### 4. JavaScript files usually use which extension?

A. .java

B. .jsx

C. .js

D. .script

Answer: C

# Coding Exercises

### Exercise 1

Create a file named:

script.js

Write:

```js
console.log("Hello World");
```

### Exercise 2

Display your name in the console.

### Exercise 3

Display your city in the console.

# Solutions

```js
console.log("Hello World");
console.log("Kamraan");
console.log("Srinagar");
```

## Learning Objectives (recorded)

- Understand what a development environment is
- Understand the role of a browser
- Use browser developer tools
- Install VS Code
- Understand VS Code's interface
- Install useful extensions
- Run JavaScript code
- Use the JavaScript console
- Debug simple JavaScript programs
- Create your first JavaScript project

## Key Takeaways (recorded)

- What a development environment is.
- Why browsers are important.
- How Chrome executes JavaScript.
- How to use DevTools.
- How to use the Console.
- What VS Code is.
- How to install useful extensions.
- How to create a project.
- How to connect JavaScript to HTML.
- How to view JavaScript output.

## Self-Assessment (recorded)

- Which browser tool runs JavaScript commands immediately?
- What is VS Code?
- Which extension automatically formats code?
- JavaScript files usually use which extension?

