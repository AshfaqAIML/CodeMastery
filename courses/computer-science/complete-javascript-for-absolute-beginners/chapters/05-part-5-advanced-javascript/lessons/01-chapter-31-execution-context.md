---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L01
title: "Chapter 31 — Execution Context"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "execution-context,global-execution-context,function-execution-context,creation-phase,execution-phase,memory-component,code-component,memory-allocation,javascript-engine"
original_slug: "chapter-31-execution-context"
---

**Summary.** When you write JavaScript code, it may look simple: let name = "Kamraan"; function greet() { console.log("Hello"); } greet(); You might think JavaScript reads the first line, then the second line, then the third line, and so on.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what execution context is
- Understand why JavaScript needs execution contexts
- Understand Global Execution Context
- Understand Function Execution Context
- Understand Creation Phase
- Understand Execution Phase
- Understand how variables are stored
- Understand how functions execute internally

---

# Chapter 31 — Execution Context

# Chapter Introduction

When you write JavaScript code, it may look simple:

```js
let name = "Kamraan";

function greet() {
    console.log("Hello");
}

greet();
```

You might think JavaScript reads the first line, then the second line, then the third line, and so on.

But internally, JavaScript does much more work before it starts executing code.

Before any code runs, JavaScript creates a special environment called an:

Execution Context

Execution Context helps JavaScript:

- Store variables

- Store functions

- Manage memory

- Execute code correctly

- Keep track of program flow

Without execution contexts, JavaScript would not know:

- Which variable belongs where

- Which function is currently running

- Where to store data

- What should execute next

Execution Context is one of the most important concepts in JavaScript because many advanced topics depend on it:

- Scope

- Hoisting

- Closures

- Call Stack

- Functions

- Memory Management

# Why Execution Context Exists

Imagine a teacher enters a classroom.

Before teaching starts:

- Students must sit

- Attendance must be taken

- Books must be arranged

- Board must be prepared

Only after preparation can teaching begin.

JavaScript works similarly.

Before running code, JavaScript first prepares everything.

This preparation environment is called:

Execution Context

# What Is Execution Context?

Execution Context is the environment in which JavaScript code is evaluated and executed.

Simple definition:

- Execution Context

- =

- A container where JavaScript stores information needed to run code

# Visual Diagram

```text
JavaScript Code

        ↓

Execution Context Created

        ↓

Memory Prepared

        ↓

Code Executes

        ↓

Result Produced
```

# Understanding Execution Context Through an Example

Consider:

```js
let username = "Kamraan";

console.log(username);
```

Before displaying:

Kamraan

JavaScript first creates an execution context.

Inside that execution context:

```text
username

↓

Memory Allocated

↓

Value Stored

↓

Output Displayed
```

# Types of Execution Context

JavaScript mainly creates two types of execution contexts.

## 1. Global Execution Context

## 2. Function Execution Context

# Global Execution Context

The Global Execution Context is the first execution context created by JavaScript.

Whenever a JavaScript file starts running:

```text
Global Execution Context

↓

Created Automatically
```

# Example

```js
let name = "Kamraan";

let age = 24;
```

Before executing this code:

Global Execution Context Created

# Visual Diagram

```text
Program Starts

        ↓

Global Execution Context

        ↓

Execute Global Code
```

# Important Rule

A JavaScript program has:

Only One Global Execution Context

No matter how many variables or functions exist.

# Global Execution Context Contains

The Global Execution Context stores:

- Global Variables

- Global Functions

- Global Objects

- Execution Information

# Example

```js
let city = "Srinagar";

function showCity() {

    console.log(city);

}
```

Both:

- city

- showCity()

are stored inside the Global Execution Context.

# Function Execution Context

Whenever a function is called, JavaScript creates a brand-new execution context.

# Example

```js
function greet() {

    console.log("Hello");

}

greet();
```

When:

```js
greet();
```

runs,

JavaScript creates:

Function Execution Context

specifically for:

greet()

# Visual Diagram

```text
Global Context

        ↓

greet()

        ↓

Function Context Created

        ↓

Execute Function

        ↓

Function Context Destroyed
```

# Real-Life Analogy

Imagine a company.

The company building is:

Global Context

Whenever a meeting happens:

```text
Temporary Meeting Room

↓

Function Context
```

After the meeting ends:

Meeting Room Closed

Similarly:

```text
Function Context

↓

Created

↓

Used

↓

Destroyed
```

# Phases of Execution Context

Every execution context has two phases.

- 1. Creation Phase

- 2. Execution Phase

# Visual Diagram

```text
Execution Context

        ↓

Creation Phase

        ↓

Execution Phase
```

# Phase 1 — Creation Phase

The Creation Phase happens before any code executes.

During this phase JavaScript prepares everything needed for execution.

# What Happens During Creation Phase?

JavaScript scans the entire code.

It prepares:

- Variables

- Functions

- Memory

# Example

```js
let name = "Kamraan";

function greet() {

}
```

During Creation Phase:

- Variable Created

- Function Created

- Memory Allocated

# Visual Diagram

```text
Creation Phase

        ↓

Scan Code

        ↓

Allocate Memory

        ↓

Store Functions

        ↓

Ready For Execution
```

# Variable Creation

Consider:

```js
let age = 24;
```

During Creation Phase:

```text
age

↓

Memory Reserved
```

The variable exists before the assignment happens.

# Function Creation

Consider:

```js
function greet() {

    console.log("Hello");

}
```

During Creation Phase:

Entire Function Stored In Memory

# Visual Diagram

```text
Variables

↓

Memory Reserved
Functions

↓

Entire Function Stored
```

# Phase 2 — Execution Phase

After preparation is complete:

Execution Phase Begins

Now JavaScript executes code line by line.

# Example

```js
let name = "Kamraan";

console.log(name);
```

Execution:

```text
Line 1

↓

Store "Kamraan"

↓

Line 2

↓

Display "Kamraan"
```

# Visual Diagram

```text
Creation Phase

        ↓

Execution Phase

        ↓

Code Runs
```

# Complete Example

```js
let a = 10;

let b = 20;

let total = a + b;

console.log(total);
```

# Creation Phase

JavaScript prepares:

- a

- b

- total

Memory is allocated.

# Execution Phase

- a = 10

- b = 20

- total = 30

- Display 30

**Output:**

```text
30
```

# Function Execution Context Example

```js
function greet() {

    let message = "Hello";

    console.log(message);

}

greet();
```

# Step 1

Global Context Created.

# Step 2

JavaScript reaches:

```js
greet();
```

# Step 3

New Function Context Created.

# Step 4

Creation Phase Runs.

Variable prepared:

message

# Step 5

Execution Phase Runs.

message = "Hello"

# Step 6

**Output:**

```text
Hello
```

# Step 7

Function Finishes.

Context Removed.

# Visual Diagram

```text
Global Context

        ↓

Call greet()

        ↓

Function Context Created

        ↓

Execute Function

        ↓

Display Output

        ↓

Context Destroyed
```

# Multiple Function Calls

Example:

```js
function first() {

    console.log("First");

}

function second() {

    console.log("Second");

}

first();

second();
```

JavaScript creates:

```text
Global Context

↓

first() Context

↓

Destroy

↓

second() Context

↓

Destroy
```

Each function gets its own execution context.

# Components of Execution Context

Every execution context contains two important parts.

## Memory Component

Stores:

- Variables

- Functions

## Code Component

Stores:

Executable Instructions

# Visual Diagram

```text
Execution Context

├── Memory Component

└── Code Component
```

# Internal Working Example

```js
let x = 10;

function test() {

    let y = 20;

}

test();
```

JavaScript process:

```text
Create Global Context

        ↓

Creation Phase

        ↓

Execution Phase

        ↓

Call test()

        ↓

Create Function Context

        ↓

Creation Phase

        ↓

Execution Phase

        ↓

Destroy Function Context

        ↓

Program Continues
```

# Why Execution Context Is Important

Many advanced JavaScript concepts depend on execution contexts.

Examples:

- Closures

- Hoisting

- Call Stack

- Scope Chain

- this Keyword

If you understand execution context, advanced JavaScript becomes much easier.

# Common Beginner Mistakes

## Mistake 1

Thinking JavaScript Executes Immediately

Reality:

```text
Creation Phase

↓

Execution Phase
```

Preparation happens first.

## Mistake 2

Thinking Functions Run Inside Global Context Only

Reality:

```text
Each Function

↓

Gets Its Own Execution Context
```

## Mistake 3

Ignoring Memory Allocation

Variables and functions are prepared before execution starts.

## Mistake 4

Confusing Scope With Execution Context

Scope:

Accessibility Of Variables

Execution Context:

Environment Where Code Executes

Different concepts.

# Best Practices

✓ Understand execution contexts before learning closures.

✓ Understand creation and execution phases.

✓ Visualize memory allocation.

✓ Remember that every function call creates a new context.

✓ Learn execution context together with the call stack.

# Mini Exercise

- What is an execution context?

- Why does JavaScript need execution contexts?

- What is a Global Execution Context?

- What is a Function Execution Context?

- What are the two phases of execution context?

- Execution Context is the environment where JavaScript code runs.

- JavaScript creates an execution context before execution.

- There is one Global Execution Context.

- Every function call creates a Function Execution Context.

- Every execution context has a Creation Phase and an Execution Phase.

- The Creation Phase prepares memory and functions.

- The Execution Phase runs code line by line.

- Understanding execution contexts is essential for advanced JavaScript topics.

# Key Terms

- Execution Context

- Global Execution Context

- Function Execution Context

- Creation Phase

- Execution Phase

- Memory Component

- Code Component

- Memory Allocation

- JavaScript Engine

# Revision Notes

- JavaScript creates execution contexts before running code.

- Global context is created first.

- Functions create their own execution contexts.

- Creation Phase prepares memory.

- Execution Phase runs instructions.

- Execution contexts help JavaScript manage program execution.

- Closures, hoisting, and call stack depend on execution contexts.

## Learning Objectives (recorded)

- Understand what execution context is
- Understand why JavaScript needs execution contexts
- Understand Global Execution Context
- Understand Function Execution Context
- Understand Creation Phase
- Understand Execution Phase
- Understand how variables are stored
- Understand how functions execute internally

## Key Takeaways (recorded)

- Execution Context is the environment where JavaScript code runs.
- JavaScript creates an execution context before execution.
- There is one Global Execution Context.
- Every function call creates a Function Execution Context.
- Every execution context has a Creation Phase and an Execution Phase.
- The Creation Phase prepares memory and functions.
- The Execution Phase runs code line by line.
- Understanding execution contexts is essential for advanced JavaScript topics.

