---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L04
title: "Chapter 34 — Closures"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "closure,lexical-environment,lexical-scope,scope-chain,memory-retention,private-variable,data-encapsulation,inner-function,outer-function,state-management"
original_slug: "chapter-34-closures"
---

**Summary.** Closures are one of the most powerful and important features of JavaScript.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what a closure is
- Understand lexical environments
- Understand memory retention
- Understand why closures exist
- Build private variables
- Use closures in real-world applications
- Avoid common closure mistakes

---

# Chapter 34 — Closures

# Chapter Introduction

Closures are one of the most powerful and important features of JavaScript.

They are used extensively in:

- React

- Node.js

- Event Handlers

- Callbacks

- Timers

- Modules

- Libraries

- Frameworks

Many developers can write JavaScript for years without fully understanding closures.

However, once you understand closures, many advanced JavaScript concepts suddenly become much easier.

Before learning closures, remember these concepts:

- Execution Context

- Function Execution

- Scope

- Lexical Environment

Closures are built on top of these concepts.

# Why Closures Exist

Imagine a function creates a variable:

```js
function test() {

    let message = "Hello";

}
```

Normally, when the function finishes:

```text
Execution Context Destroyed

↓

Variables Removed
```

The variable disappears.

But sometimes JavaScript needs a way to remember variables even after a function has finished executing.

Closures solve this problem.

# What Is a Closure?

Simple definition:

A Closure Is A Function Together With Its Lexical Environment.

Beginner-friendly definition:

- A Closure Allows A Function To Remember Variables

- From Its Outer Scope Even After The Outer Function Has Finished Executing.

# Real-Life Analogy

Imagine a student leaving school.

Normally:

```text
School Closed

↓

Information Lost
```

But suppose the student carries a notebook.

```text
School Closed

↓

Notebook Still Exists

↓

Information Preserved
```

Closures work similarly.

Even when the outer function finishes:

```text
Variables Remain Available

↓

Through The Closure
```

# Understanding Lexical Environment

Before closures, we must understand:

Lexical Environment

Lexical means:

Where Code Is Written

Example:

```js
let globalVariable = "Global";

function outer() {

    let outerVariable = "Outer";

    function inner() {

        let innerVariable = "Inner";

    }

}
```

# Visual Diagram

```text
Global Scope

│

├── globalVariable

│

└── outer()

       │

       ├── outerVariable

       │

       └── inner()

              │

              └── innerVariable
```

# Scope Chain

Functions can access variables from outer scopes.

Example:

```js
let name = "Kamraan";

function greet() {

    console.log(name);

}

greet();
```

**Output:**

```text
Kamraan
```

Why?

Because:

```text
greet()

↓

Cannot Find name Inside Function

↓

Looks In Outer Scope

↓

Finds name

↓

Uses Value
```

This lookup mechanism is called:

Scope Chain

# First Closure Example

```js
function outer() {

    let message = "Hello";

    function inner() {

        console.log(message);

    }

    return inner;

}

let myFunction = outer();

myFunction();
```

**Output:**

```text
Hello
```

# Why Is This Surprising?

Normally:

```text
outer()

↓

Finishes Execution

↓

Execution Context Removed
```

You might expect:

```text
message

↓

Destroyed
```

But:

```text
inner()

↓

Still Accesses message
```

This happens because of a closure.

# Step-by-Step Execution

## Step 1

Call:

```js
outer();
```

Memory:

message = "Hello"

## Step 2

Function:

inner

is returned.

## Step 3

outer() finishes.

Normally:

```text
message

↓

Should Be Removed
```

## Step 4

Closure Created.

JavaScript keeps:

message = "Hello"

alive.

## Step 5

Call:

```js
myFunction();
```

**Output:**

```text
Hello
```

# Visual Diagram

```text
outer()

↓

message = "Hello"

↓

return inner

↓

outer() Ends

↓

Closure Preserves message

↓

inner()

↓

Hello
```

# Important Rule

A closure remembers:

- Variables

- Functions

- Parameters

from its outer environment.

# Memory Retention

Closures retain memory.

Example:

```js
function createUser() {

    let username = "Kamraan";

    return function() {

        console.log(username);

    };

}

let user = createUser();
```

Even after:

```js
createUser();
```

finishes:

```text
username

↓

Still Exists In Memory
```

because the closure needs it.

# Visual Diagram

```text
Outer Function Ends

↓

Closure Exists

↓

Memory Retained

↓

Variables Still Accessible
```

# Closure Example with Counter

One of the most famous closure examples.

```js
function counter() {

    let count = 0;

    return function() {

        count++;

        console.log(count);

    };

}

let increment = counter();
```

# First Call

```js
increment();
```

**Output:**

```text
1
```

# Second Call

```js
increment();
```

**Output:**

```text
2
```

# Third Call

```js
increment();
```

**Output:**

```text
3
```

# Why Does count Persist?

Because:

```text
Closure

↓

Remembers count

↓

Even After counter() Ends
```

# Visual Diagram

```text
counter()

↓

count = 0

↓

Return Function

↓

Closure Created

↓

count Preserved

↓

increment()

↓

count Increases
```

# Creating Private Variables

Closures allow private data.

Example:

```js
function bankAccount() {

    let balance = 1000;

    return function() {

        console.log(balance);

    };

}

let account = bankAccount();
```

Outside access:

```js
console.log(balance);
```

**Error:**

```text
ReferenceError
```

But:

```js
account();
```

**Output:**

```text
1000
```

# Why Is This Useful?

Closures help hide internal data.

This concept is called:

Data Encapsulation

and is widely used in software development.

# Practical Example — Click Counter

```js
function createCounter() {

    let clicks = 0;

    return function() {

        clicks++;

        console.log(
            `Clicks: ${clicks}`
        );

    };

}
```

Usage:

```js
let buttonCounter =
createCounter();

buttonCounter();
buttonCounter();
buttonCounter();
```

**Output:**

```text
Clicks: 1

Clicks: 2

Clicks: 3
```

# Closures and Event Handlers

Example:

```js
function setupButton() {

    let clicks = 0;

    return function() {

        clicks++;

        console.log(clicks);

    };

}
```

Event handlers often use closures to remember state.

# Closures and Timers

Example:

```js
function timerMessage() {

    let message = "Time Finished";

    setTimeout(function(){

        console.log(message);

    }, 3000);

}

timerMessage();
```

After 3 seconds:

Time Finished

appears.

Why?

Because the callback function remembers:

message

through closure.

# Internal Working

Example:

```js
function outer() {

    let x = 10;

    return function() {

        console.log(x);

    };

}
```

Process:

```text
Create outer()

↓

x = 10

↓

Create Inner Function

↓

Return Inner Function

↓

Outer Finishes

↓

Closure Stores x

↓

Inner Function Executes

↓

Uses x
```

# Visual Diagram

```text
Outer Function

↓

Variable Created

↓

Inner Function Created

↓

Closure Formed

↓

Outer Ends

↓

Variable Preserved

↓

Inner Uses Variable
```

# Common Closure Mistakes

## Mistake 1

Thinking Variables Are Destroyed Immediately

Wrong belief:

```text
Outer Function Ends

↓

Variables Gone
```

Reality:

```text
Closure Exists

↓

Variables Stay In Memory
```

## Mistake 2

Creating Too Many Closures

Closures retain memory.

Excessive closures may increase memory usage.

## Mistake 3

Not Understanding Scope Chain

Closures depend heavily on:

- Lexical Scope

- Scope Chain

## Mistake 4

Confusing Closure with Function

A closure is:

- Function

- +

- Remembered Environment

Not just a function.

# Best Practices

✓ Use closures for private variables.

✓ Use closures for counters and state.

✓ Understand memory retention.

✓ Avoid unnecessary closures.

✓ Learn closures before React hooks.

✓ Use meaningful variable names.

# Real-World Use Cases

Closures are used in:

- React Hooks

- Event Handlers

- API Wrappers

- Authentication Systems

- State Management

- Caching Systems

- Modules

# Mini Exercise

- What is a closure?

- What is a lexical environment?

- Why do closures exist?

- What does memory retention mean?

- How do closures create private variables?

# Challenge Exercise

Predict the output:

```js
function outer() {

    let count = 5;

    return function() {

        console.log(count);

    };

}

let show = outer();

show();
```

# Real-World Scenario

Imagine an online shopping cart.

Every time a product is added:

```text
Cart Count

↓

Must Be Remembered
```

Closures help store and update that information without exposing internal data to the entire application.

# Debugging Section

Problem:

```js
function test() {

    let value = 100;

    return function() {

        console.log(value);

    };

}
```

Question:

Why Does value Still Exist?

Answer:

```text
Closure Created

↓

value Retained In Memory

↓

Inner Function Still Needs It
```

# Interview Preparation

### Beginner Questions

- What is a closure?

- Why are closures important?

- What is a lexical environment?

- What is memory retention?

- How does a closure work?

- Why can inner functions access outer variables?

- What are closures used for?

- How do closures create private variables?

- Can closures cause memory issues?

- Where are closures used in React?

- A closure is a function together with its lexical environment.

- Closures allow functions to remember outer variables.

- Closures work because of lexical scope.

- Variables can remain in memory even after the outer function finishes.

- Closures are useful for counters, private variables, and state management.

- Event handlers and callbacks frequently use closures.

- React and many modern libraries rely heavily on closures.

# Key Terms

- Closure

- Lexical Environment

- Lexical Scope

- Scope Chain

- Memory Retention

- Private Variable

- Data Encapsulation

- Inner Function

- Outer Function

- State Management

# Revision Notes

- Closures remember variables from outer scopes.

- Closures are formed when functions are returned or used outside their original scope.

- Closures retain memory.

- Lexical scope determines what variables are accessible.

- Closures are widely used in modern JavaScript frameworks.

- Understanding closures is essential for advanced JavaScript development.

## Learning Objectives (recorded)

- Understand what a closure is
- Understand lexical environments
- Understand memory retention
- Understand why closures exist
- Build private variables
- Use closures in real-world applications
- Avoid common closure mistakes

## Key Takeaways (recorded)

- A closure is a function together with its lexical environment.
- Closures allow functions to remember outer variables.
- Closures work because of lexical scope.
- Variables can remain in memory even after the outer function finishes.
- Closures are useful for counters, private variables, and state management.
- Event handlers and callbacks frequently use closures.
- React and many modern libraries rely heavily on closures.

