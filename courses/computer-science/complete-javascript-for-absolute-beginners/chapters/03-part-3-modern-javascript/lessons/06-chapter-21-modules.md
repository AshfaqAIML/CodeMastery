---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03-L06
title: "Chapter 21 — Modules"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "module,export,import,named-export,default-export,reusable-code,module-structure,file-organization,dependency"
original_slug: "chapter-21-modules"
---

**Summary.** Imagine a large company. The company has different departments: Human Resources Finance Marketing IT Department Each department has a specific responsibility.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand modules
- Understand why modules exist
- Export values
- Import values
- Organize code professionally
- Create reusable code
- Understand module structure
- Understand real-world usage
- Avoid common beginner mistakes

---

# Chapter 21 — Modules

# Chapter Introduction

Imagine a large company.

The company has different departments:

- Human Resources

- Finance

- Marketing

- IT Department

Each department has a specific responsibility.

Instead of putting everything into one department, work is divided into smaller manageable sections.

Professional JavaScript applications work in the same way.

Small programs may fit inside one file:

app.js

But large applications may contain:

- 100 Files

- 500 Files

- 1000+ Files

Managing everything inside one file becomes impossible.

Modern JavaScript solves this problem using:

Modules

Modules help developers organize code into separate reusable files.

# Why Modules Exist

Imagine building an e-commerce website.

Features:

- Login

- Shopping Cart

- Payments

- Products

- Orders

- User Profiles

Without modules:

```text
Everything

↓

One Huge File
```

Problems:

- Difficult To Read

- Difficult To Debug

- Difficult To Maintain

Modules solve these problems.

# What Is a Module?

A module is a JavaScript file that contains code which can be reused in other files.

Visual Diagram:

```text
math.js

↓

Export Functions

↓

app.js

↓

Import Functions

↓

Use Functions
```

# Real-Life Analogy

Imagine a toolbox.

- Hammer

- Screwdriver

- Wrench

Each tool performs a specific job.

Instead of building a new tool every time, you reuse existing tools.

Modules work similarly.

# Before Modules

Many years ago developers wrote:

```js
function add(){

}

function subtract(){

}

function multiply(){

}

function divide(){

}
```

All in one file.

As projects grew:

```text
Thousands Of Lines

↓

Messy Code

↓

Maintenance Problems
```

# Modern Solution

Separate files:

- math.js

- user.js

- cart.js

- app.js

Each file handles one responsibility.

# Visual Diagram

```text
Project

├── math.js

├── user.js

├── cart.js

└── app.js
```

Cleaner organization.

# Module Structure

Example Project:

```text
project

├── math.js

└── app.js
```

# Exporting Code

Modules share code using:

```js
export
```

keyword.

# First Export Example

File:

```js
math.js
export const PI = 3.14;
```

# Understanding the Code

```js
export
```

Makes the value available outside the file.

```js
const PI = 3.14;
```

Creates a constant.

# Visual Diagram

```text
math.js

PI

↓

Export

↓

Available To Other Files
```

# Importing Code

Another file can use it.

File:

```js
app.js
import { PI } from "./math.js";

console.log(PI);
```

**Output:**

```text
3.14
```

# Visual Diagram

```text
math.js

↓

Export PI

↓

app.js

↓

Import PI

↓

Use PI
```

# Exporting Functions

Example:

```js
export function greet(){

    console.log("Hello");

}
```

File:

math.js

# Importing Function

```js
import { greet } from "./math.js";

greet();
```

**Output:**

```text
Hello
```

# Line-by-Line Explanation

```js
export function greet()
```

Makes the function available outside the file.

```js
import { greet }
```

Receives the exported function.

```js
greet();
```

Executes the function.

# Exporting Multiple Values

File:

```js
math.js
export const PI = 3.14;

export const E = 2.71;

export function add(a, b){

    return a + b;

}
```

# Importing Multiple Values

```js
import {

    PI,

    E,

    add

} from "./math.js";

console.log(PI);

console.log(E);

console.log(add(10,20));
```

**Output:**

```text
3.14

2.71

30
```

# Visual Diagram

```text
math.js

PI

E

add()

↓

Export

↓

app.js

↓

Import

↓

Use
```

# Default Export

Modules can have a special export called:

Default Export

# Example

File:

```js
math.js
export default function greet(){

    console.log("Hello");

}
```

# Importing Default Export

```js
import greet from "./math.js";

greet();
```

**Output:**

```text
Hello
```

# Difference Between Named and Default Exports

### Named Export

```js
export const PI = 3.14;
```

Import:

```js
import { PI } from "./math.js";
```

### Default Export

```js
export default function greet(){

}
```

Import:

```js
import greet from "./math.js";
```

No curly braces required.

# Why Default Exports Exist

Useful when a file mainly provides one thing.

Example:

- User Component

- Product Component

- Login Component

React projects often use default exports.

# Renaming Imports

Example:

```js
import {

    PI as CirclePI

} from "./math.js";
```

Now:

```js
console.log(CirclePI);
```

**Output:**

```text
3.14
```

# Why Renaming Is Useful

Avoids naming conflicts.

Example:

```text
PI

Already Exists

↓

Rename During Import
```

# Import Everything

Example:

```js
import * as MathUtils from "./math.js";
```

Usage:

```js
console.log(MathUtils.PI);
```

**Output:**

```text
3.14
```

# Visual Diagram

```text
math.js

↓

Everything Imported

↓

MathUtils

↓

Access Properties
```

# Reusable Code

One of the biggest advantages of modules.

Example:

```js
export function calculateTax(price){

    return price * 0.10;

}
```

Any file can reuse this function.

No duplication.

# Practical Example

File:

```js
discount.js
export function getDiscount(price){

    return price * 0.20;

}
```

File:

```js
app.js
import { getDiscount }

from "./discount.js";

console.log(getDiscount(1000));
```

**Output:**

```text
200
```

# Real-World Project Structure

```text
project

├── api

│   └── users.js

├── components

│   └── navbar.js

├── utilities

│   └── helpers.js

└── app.js
```

Every file is a module.

This structure is common in professional applications.

# Browser Modules

To use modules in HTML:

<script type="module" src="app.js"></script>

# Why type="module"?

It tells the browser:

This File Uses Modules

Without it:

Import/Export Errors

may occur.

# Internal Working

Example:

```js
import { add }

from "./math.js";
```

Process:

```text
Browser Loads File

↓

Find Import

↓

Load Module

↓

Receive Export

↓

Execute Code
```

# Common Beginner Mistakes

## Mistake 1

Forgetting export

Wrong:

```js
function add(){

}
```

Cannot be imported.

Correct:

```js
export function add(){

}
```

## Mistake 2

Forgetting Curly Braces

Named export:

```js
export const PI = 3.14;
```

Must use:

```js
import { PI }
```

## Mistake 3

Using Curly Braces With Default Export

Wrong:

```js
import { greet }
```

Correct:

```js
import greet
```

## Mistake 4

Wrong File Path

Wrong:

"./mat.js"

Correct:

"./math.js"

## Mistake 5

Forgetting type="module"

HTML:

<script src="app.js"></script>

May fail.

Correct:

<script type="module" src="app.js"></script>

# Best Practices

✓ Keep modules focused on one responsibility.

✓ Use meaningful file names.

✓ Export only what is necessary.

✓ Reuse existing modules.

✓ Avoid duplicate code.

✓ Organize files logically.

✓ Keep modules small and maintainable.

# Mini Exercise

- What is a module?

- Why do modules exist?

- What is export?

- What is import?

- What is a default export?

# Challenge Exercise

Create:

- math.js

- app.js

Export:

- add()

- subtract()

Import them into:

app.js

and display results.

# Real-World Scenario

Large React applications may contain:

- 200+

- Components

- 100+

- Utility Files

- 50+

- API Files

Without modules, maintaining such applications would be extremely difficult.

Modules allow developers to build scalable applications.

# Debugging Section

Problem:

```js
import { add }

from "./math.js";
```

**Error:**

```text
add is not exported
```

Reason:

```js
function add(){

}
```

was not exported.

Solution:

```js
export function add(){

}
```

# Interview Preparation

### Beginner Questions

- What is a module?

- Why are modules important?

- What is export?

- What is import?

- What is a named export?

- What is a default export?

- What is reusable code?

- Why do large projects use modules?

- How are modules used in React?

- Why is type="module" needed?

- Modules organize code into separate files.

- export shares code.

- import receives shared code.

- Named exports require curly braces.

- Default exports do not require curly braces.

- Modules improve maintainability.

- Modules encourage code reuse.

- Modern JavaScript applications heavily rely on modules.

# Key Terms

- Module

- Export

- Import

- Named Export

- Default Export

- Reusable Code

- Module Structure

- File Organization

- Dependency

# Revision Notes

- Modules split code into files.

- export makes code available.

- import uses exported code.

- Named exports use curly braces.

- Default exports do not.

- Modules reduce duplication.

- Professional applications use modules extensively.

# MCQs

### 1. What is a module?

A. Loop

B. Function

C. Reusable JavaScript File

D. Variable

Answer: C

### 2. Which keyword shares code?

A. import

B. export

C. module

D. share

Answer: B

### 3. Which keyword receives code?

A. export

B. use

C. import

D. include

Answer: C

### 4. Named exports require:

A. ()

B. []

C. {}

D. <>

Answer: C

### 5. Default exports require:

A. Curly Braces

B. No Curly Braces

C. Arrays

D. Objects

Answer: B

# Coding Exercises

### Exercise 1

Export a variable from a file.

### Exercise 2

Export a function.

### Exercise 3

Import a variable.

### Exercise 4

Create a default export.

# Challenge Problems

### Problem 1

Create a math utility module.

### Problem 2

Create a user profile module.

### Problem 3

Build a multi-file JavaScript project using modules.

# Solutions

### Exercise 1

```js
export const name = "Kamraan";

### Exercise 2
export function greet(){

    console.log("Hello");

}

### Exercise 3
import { name }

from "./user.js";

### Exercise 4
export default function greet(){

    console.log("Hello");

}
```

## Learning Objectives (recorded)

- Understand modules
- Understand why modules exist
- Export values
- Import values
- Organize code professionally
- Create reusable code
- Understand module structure
- Understand real-world usage
- Avoid common beginner mistakes

## Key Takeaways (recorded)

- Modules organize code into separate files.
- export shares code.
- import receives shared code.
- Named exports require curly braces.
- Default exports do not require curly braces.
- Modules improve maintainability.
- Modules encourage code reuse.
- Modern JavaScript applications heavily rely on modules.

## Self-Assessment (recorded)

- What is a module?
- Which keyword shares code?
- Which keyword receives code?
- Named exports require:
- Default exports require:

