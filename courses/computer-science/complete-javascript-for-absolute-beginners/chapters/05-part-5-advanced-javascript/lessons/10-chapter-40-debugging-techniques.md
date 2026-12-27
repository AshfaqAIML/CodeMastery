---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L10
title: "Chapter 40 — Debugging Techniques"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "debugging,bug,syntax-error,logic-error,runtime-error,console,console-log,devtools,breakpoint,debugger"
original_slug: "chapter-40-debugging-techniques"
---

**Summary.** Writing code is only half of programming.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand debugging
- Use console debugging
- Use breakpoints
- Use browser DevTools
- Read error messages
- Trace program execution
- Fix common JavaScript bugs
- Develop professional debugging habits

---

# Chapter 40 — Debugging Techniques

# Chapter Introduction

Writing code is only half of programming.

The other half is:

```text
Finding Problems

↓

Understanding Problems

↓

Fixing Problems
```

This process is called:

Debugging

Every programmer, from beginners to senior engineers, spends a significant amount of time debugging code.

Even developers working at companies like:

- Google

- Microsoft

- Meta

- Amazon

debug code daily.

Debugging is not a sign that you are a bad programmer.

Debugging is a normal part of software development.

A professional developer is not someone who never makes mistakes.

A professional developer is someone who can:

```text
Find Mistakes

↓

Understand Mistakes

↓

Fix Mistakes Efficiently
```

# Why Debugging Matters

Imagine building a calculator.

Expected:

```text
10 + 20

↓

30
```

Actual:

```text
10 + 20

↓

1020
```

Something is wrong.

Without debugging:

```text
Problem Remains

↓

Application Broken
```

With debugging:

```text
Find Cause

↓

Fix Problem

↓

Application Works
```

# What Is Debugging?

Debugging is the process of:

```text
Finding Errors

↓

Analyzing Errors

↓

Fixing Errors
```

# Visual Diagram

```text
Code Written

↓

Bug Appears

↓

Debugging

↓

Bug Fixed

↓

Correct Output
```

# What Is a Bug?

A bug is an error or defect in software.

Example:

```js
let age = "25";

console.log(age + 5);
```

**Output:**

```text
255
```

Expected:

30

This is a bug.

# Types of Bugs

Common bug categories:

- Syntax Bugs

- Logic Bugs

- Runtime Bugs

- Data Bugs

# Syntax Bugs

Violations of JavaScript syntax rules.

Example:

```js
if(true {

    console.log("Hello");

}
```

**Error:**

```text
SyntaxError
```

# Logic Bugs

Program runs but produces incorrect results.

Example:

```js
let price = 100;

let discount = 10;

let finalPrice = price + discount;
```

Expected:

90

Actual:

110

No error occurs.

But logic is incorrect.

# Runtime Bugs

Occur while the program is running.

Example:

```js
console.log(userName);
```

**Output:**

```text
ReferenceError
```

# Data Bugs

Caused by incorrect data.

Example:

```js
let age = "twenty";

let result = age * 2;
```

**Output:**

```text
NaN
```

# The Debugging Mindset

Beginners often react like this:

```text
Code Doesn't Work

↓

Panic
```

Professional developers think:

```text
Code Doesn't Work

↓

Gather Information

↓

Find Cause

↓

Fix Cause
```

# Step-by-Step Debugging Process

Whenever a bug appears:

- 1. Reproduce Problem

- 2. Read Error Message

- 3. Find Location

- 4. Inspect Variables

- 5. Test Assumptions

- 6. Fix Problem

- 7. Verify Solution

# Console Debugging

The most common debugging technique.

Uses:

```js
console.log()
```

# Why console.log()?

Allows us to inspect values during execution.

# Example

```js
let name = "Kamraan";

console.log(name);
```

**Output:**

```text
Kamraan
```

# Visual Diagram

```text
Variable

↓

console.log()

↓

Display Value

↓

Understand Program State
```

# Debugging Example

Problem:

```js
let a = 10;

let b = 20;

let total = a + c;

console.log(total);
```

**Error:**

```text
ReferenceError:
c is not defined
```

# Investigation

Add logs:

```js
console.log(a);

console.log(b);
```

**Output:**

```text
10

20
```

Now easier to identify:

Variable c Missing

# Logging Multiple Values

Example:

```js
let username = "Kamraan";

let age = 24;

console.log(username, age);
```

**Output:**

```text
Kamraan 24
```

# Descriptive Logging

Instead of:

```js
console.log(age);
```

Use:

```js
console.log(
    "Age:",
    age
);
```

**Output:**

```text
Age: 24
```

Much easier to understand.

# Debugging Conditions

Example:

```js
let score = 75;

if(score > 80){

    console.log("Pass");

}
```

Unexpected result.

Add:

```js
console.log(score);
```

**Output:**

```text
75
```

Now the cause becomes obvious.

# Debugging Loops

Example:

```js
for(let i = 0; i < 5; i++){

    console.log(i);

}
```

**Output:**

```text
0

1

2

3

4
```

Helps verify loop behavior.

# Debugging Functions

Example:

```js
function add(a,b){

    console.log(a,b);

    return a+b;

}

add(10,20);
```

**Output:**

```text
10 20
```

Useful for verifying inputs.

# Browser DevTools

Modern browsers provide powerful debugging tools.

Open:

```text
F12

or

Right Click

↓

Inspect
```

# Main DevTools Sections

- Console

- Sources

- Network

- Elements

- Application

For debugging JavaScript, the most important are:

- Console

- Sources

# Console Tab

Used for:

- Viewing Logs

- Viewing Errors

- Testing Code

- Inspecting Variables

# Example

```js
console.log("Testing");
```

Output appears inside:

Console

# Reading Error Messages

Example:

```js
console.log(userName);
```

**Error:**

```text
ReferenceError:
userName is not defined
```

Important information:

```text
Error Type

↓

ReferenceError
Error Message

↓

userName is not defined
Location

↓

File + Line Number
```

# Why Beginners Struggle

Many beginners see:

Red Error Message

and immediately ignore it.

Professional developers read errors carefully.

Most errors tell you exactly what went wrong.

# Breakpoints

One of the most powerful debugging tools.

# What Is a Breakpoint?

A breakpoint pauses program execution.

Allows inspection of:

- Variables

- Function Calls

- Program Flow

# Visual Diagram

```text
Program Running

↓

Breakpoint

↓

Execution Pauses

↓

Inspect State

↓

Continue
```

# Setting a Breakpoint

In DevTools:

```text
Sources Tab

↓

Click Line Number

↓

Breakpoint Added
```

# Example

```js
let a = 10;

let b = 20;

let total = a + b;

console.log(total);
```

Place breakpoint on:

```js
let total = a + b;
```

Execution pauses before calculation.

# Benefits of Breakpoints

Instead of guessing:

What Is Happening?

You can inspect:

- Variable Values

- Current Line

- Call Stack

- Scope

# The debugger Statement

JavaScript provides:

```js
debugger;
```

# Example

```js
let age = 24;

debugger;

console.log(age);
```

When DevTools is open:

```text
Execution Stops

↓

Debugger Activated
```

# Visual Diagram

```text
Code Runs

↓

debugger

↓

Pause

↓

Inspect

↓

Continue
```

# Inspecting Variables

Example:

```js
let username = "Kamraan";

let age = 24;
```

During a breakpoint:

```text
username → Kamraan

age → 24
```

visible inside DevTools.

# Call Stack Debugging

From previous chapters:

```text
Call Stack

↓

Tracks Function Execution
```

DevTools can display:

- Current Function

- Calling Function

- Execution Path

# Example

```js
function first(){

    second();

}

function second(){

    console.log("Hello");

}

first();
```

Call Stack:

```text
second()

↓

first()

↓

Global Context
```

# Debugging Asynchronous Code

Example:

```js
console.log("Start");

setTimeout(function(){

    console.log("Middle");

}, 2000);

console.log("End");
```

**Output:**

```text
Start

End

Middle
```

Debugging helps visualize:

Execution Order

which is often confusing for beginners.

# Common Debugging Strategies

## Strategy 1

Simplify Code

Reduce:

```text
500 Lines

↓

20 Lines
```

to isolate the problem.

## Strategy 2

Check Inputs

Many bugs originate from incorrect inputs.

## Strategy 3

Check Outputs

Verify actual vs expected output.

## Strategy 4

Test One Piece at a Time

Avoid debugging everything simultaneously.

## Strategy 5

Read Error Messages Carefully

Often the answer is already there.

# Common Beginner Mistakes

## Mistake 1

Guessing Instead of Testing

Wrong:

Maybe This Is The Problem

Correct:

Verify With Logs

## Mistake 2

Ignoring Error Messages

Errors usually contain valuable information.

## Mistake 3

Adding Too Many Logs

Excessive logs create confusion.

Log only useful information.

## Mistake 4

Changing Multiple Things At Once

Makes it difficult to identify the actual fix.

# Best Practices

✓ Read errors completely.

✓ Use console.log() strategically.

✓ Learn browser DevTools.

✓ Use breakpoints.

✓ Verify assumptions.

✓ Test small pieces of code.

✓ Fix root causes instead of symptoms.

✓ Remove unnecessary debug logs before deployment.

# Mini Exercise

- What is debugging?

- What is a bug?

- What is console.log() used for?

- What is a breakpoint?

- What does debugger do?

# Challenge Exercise

Find the bug:

```js
function multiply(a,b){

    return a + b;

}

console.log(
    multiply(5,4)
);
```

Expected:

20

Actual:

9

Identify and fix the problem.

# Real-World Scenario

Imagine an online store.

A customer reports:

Total Price Incorrect

Developer process:

```text
Reproduce Problem

↓

Inspect Variables

↓

Use Breakpoints

↓

Find Incorrect Calculation

↓

Fix Bug

↓

Verify Solution
```

This is professional debugging.

# Interview Preparation

### Beginner Questions

- What is debugging?

- What is a bug?

- What is console.log() used for?

- What is a breakpoint?

- What is the debugger statement?

- What is a logic error?

- What is a runtime error?

- Why should developers read error messages?

- What are DevTools?

- How do breakpoints help debugging?

- Debugging is the process of finding and fixing problems.

- Bugs can be syntax, logic, runtime, or data-related.

- console.log() is a simple but powerful debugging tool.

- Browser DevTools provide professional debugging capabilities.

- Breakpoints pause execution for inspection.

- The debugger statement can trigger debugging sessions.

- Reading error messages carefully saves time.

- Effective debugging is one of the most important programming skills.

# Key Terms

- Debugging

- Bug

- Syntax Error

- Logic Error

- Runtime Error

- Console

- console.log()

- DevTools

- Breakpoint

- debugger

# Revision Notes

- Every developer debugs code.

- Bugs are normal in software development.

- console.log() helps inspect program state.

- DevTools provide advanced debugging features.

- Breakpoints pause execution.

- Error messages contain useful information.

- Debugging should be systematic, not based on guessing.

- Strong debugging skills make development faster and more efficient.

## Learning Objectives (recorded)

- Understand debugging
- Use console debugging
- Use breakpoints
- Use browser DevTools
- Read error messages
- Trace program execution
- Fix common JavaScript bugs
- Develop professional debugging habits

## Key Takeaways (recorded)

- Debugging is the process of finding and fixing problems.
- Bugs can be syntax, logic, runtime, or data-related.
- console.log() is a simple but powerful debugging tool.
- Browser DevTools provide professional debugging capabilities.
- Breakpoints pause execution for inspection.
- The debugger statement can trigger debugging sessions.
- Reading error messages carefully saves time.
- Effective debugging is one of the most important programming skills.

