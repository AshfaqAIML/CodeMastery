---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L02
title: "Chapter 32 — Call Stack"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "call-stack,stack,lifo,push,pop,execution-context,function-call,nested-function,recursion,stack-overflow"
original_slug: "chapter-32-call-stack"
---

**Summary.** In the previous chapter, we learned about: Execution Context We learned that: Every Function Call ↓ Creates A New Execution Context But a very important question remains: If Multiple Functions Are Called, How Does JavaScript Know Which Function Should Run…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what a Call Stack is
- Understand Stack Mechanics
- Understand Function Calls
- Understand Nested Function Calls
- Understand Stack Overflow
- Visualize Program Execution
- Debug Function Execution Problems

---

# Chapter 32 — Call Stack

# Chapter Introduction

In the previous chapter, we learned about:

Execution Context

We learned that:

```text
Every Function Call

↓

Creates A New Execution Context
```

But a very important question remains:

- If Multiple Functions Are Called,

- How Does JavaScript Know

- Which Function Should Run First?

- Which Function Should Finish First?

- Where Are Execution Contexts Stored?

The answer is:

Call Stack

The Call Stack is one of the most important concepts in JavaScript.

Without the Call Stack:

- Functions Could Not Execute Properly

- Execution Contexts Could Not Be Managed

- JavaScript Would Not Know What To Execute Next

Understanding the Call Stack helps explain:

- Function Execution

- Nested Functions

- Recursion

- Stack Overflow Errors

- JavaScript Program Flow

# Why Does JavaScript Need a Call Stack?

Imagine a teacher has a list of tasks:

- Check Attendance

- Teach Lesson

- Give Homework

- End Class

The tasks must happen in order.

The teacher needs a system to remember:

- Current Task

- Next Task

- Completed Tasks

Similarly, JavaScript needs a system to track:

- Currently Running Function

- Waiting Functions

- Completed Functions

That system is called:

Call Stack

# What Is a Call Stack?

A Call Stack is a data structure used by JavaScript to manage execution contexts.

Simple definition:

- Call Stack

- =

- A stack that keeps track of function execution

# Visual Diagram

```text
Function Calls

↓

Added To Stack

↓

Executed

↓

Removed From Stack
```

# What Is a Stack?

Before understanding the Call Stack, we must understand:

Stack Data Structure

A stack follows:

- LIFO

- =

- Last In First Out

# Real-Life Analogy

Imagine a stack of plates.

- Plate 3

- Plate 2

- Plate 1

The last plate placed on top:

Plate 3

is the first one removed.

# Visual Diagram

- Top

- Plate 3

- Plate 2

- Plate 1

- Bottom

Removal:

```text
Plate 3 Removed First

↓

Plate 2

↓

Plate 1
```

# LIFO Rule

```text
Last In

↓

First Out
```

JavaScript's Call Stack follows exactly the same rule.

# Call Stack and Execution Context

Whenever a function is called:

```text
Execution Context Created

↓

Placed On Call Stack
```

When the function finishes:

```text
Execution Context Removed

↓

Removed From Call Stack
```

# Visual Diagram

```text
Function Call

↓

Execution Context

↓

Push To Stack

↓

Execute

↓

Pop From Stack
```

# Understanding Push and Pop

Stacks mainly use two operations.

## Push

Add item to top.

```text
Push

↓

Add To Stack
```

## Pop

Remove item from top.

```text
Pop

↓

Remove From Stack
```

# Visual Diagram

```text
Push

↓

Add Item
Pop

↓

Remove Item
```

# First Call Stack Example

```js
function greet() {

    console.log("Hello");

}

greet();
```

# Step 1

Program Starts.

Global Execution Context created.

Call Stack:

```text
┌─────────────────────┐
│ Global Context      │
└─────────────────────┘
```

# Step 2

JavaScript reaches:

```js
greet();
```

Function called.

New execution context created.

Added to stack.

Call Stack:

```text
┌─────────────────────┐
│ greet()             │
├─────────────────────┤
│ Global Context      │
└─────────────────────┘
```

# Step 3

Function executes.

**Output:**

```text
Hello
```

# Step 4

Function finishes.

Removed from stack.

Call Stack:

```text
┌─────────────────────┐
│ Global Context      │
└─────────────────────┘
```

# Step 5

Program ends.

Global context removed.

Stack becomes empty.

# Visual Summary

```text
Global Context

↓

greet()

↓

Execute

↓

Remove greet()

↓

End Program
```

# Nested Function Calls

Consider:

```js
function first() {

    second();

}

function second() {

    console.log("Hello");

}

first();
```

# Step 1

Global Context.

Stack:

```text
┌─────────────────────┐
│ Global Context      │
└─────────────────────┘
```

# Step 2

Call:

```js
first();
```

Stack:

```text
┌─────────────────────┐
│ first()             │
├─────────────────────┤
│ Global Context      │
└─────────────────────┘
```

# Step 3

Inside first():

```js
second();
```

Stack:

```text
┌─────────────────────┐
│ second()            │
├─────────────────────┤
│ first()             │
├─────────────────────┤
│ Global Context      │
└─────────────────────┘
```

# Step 4

second() executes.

**Output:**

```text
Hello
```

# Step 5

second() finishes.

Removed from stack.

```text
┌─────────────────────┐
│ first()             │
├─────────────────────┤
│ Global Context      │
└─────────────────────┘
```

# Step 6

first() finishes.

Removed.

```text
┌─────────────────────┐
│ Global Context      │
└─────────────────────┘
```

# Visual Diagram

```text
Global

↓

first()

↓

second()

↓

Execute second()

↓

Remove second()

↓

Remove first()

↓

Program Continues
```

# More Complex Example

```js
function one() {

    two();

}

function two() {

    three();

}

function three() {

    console.log("JavaScript");

}

one();
```

# Call Stack Growth

```text
┌──────────────┐
│ three()      │
├──────────────┤
│ two()        │
├──────────────┤
│ one()        │
├──────────────┤
│ Global       │
└──────────────┘
```

# Execution Order

```text
three() Executes

↓

Removed

↓

two() Removed

↓

one() Removed

↓

Global Continues
```

# Real-Life Analogy

Imagine calling friends.

```text
You Call Friend A

↓

Friend A Calls Friend B

↓

Friend B Calls Friend C
```

Friend C finishes first.

Then:

```text
Friend B Finishes

↓

Friend A Finishes
```

Exactly like a Call Stack.

# Function Call Flow

Example:

```js
function calculate() {

    let result = add();

}

function add() {

    return 10 + 20;

}

calculate();
```

# Stack Behavior

```text
Global

↓

calculate()

↓

add()

↓

Return 30

↓

Remove add()

↓

Remove calculate()
```

# Why the Call Stack Is Important

Without the Call Stack:

- JavaScript Would Not Know

- Which Function Is Running

- Which Function Called Another Function

- Where To Return After Completion

# Call Stack During Loops

Example:

```js
for(let i = 0; i < 3; i++) {

    console.log(i);

}
```

Only:

Global Context

exists.

No new function contexts are created.

# Important Rule

- Loops

- ≠

- New Execution Contexts

# Functions

- Functions

- =

- New Execution Contexts

# Stack Overflow

One of the most famous JavaScript errors.

# What Is Stack Overflow?

Stack Overflow occurs when too many execution contexts are pushed onto the Call Stack.

Eventually:

Stack Limit Reached

and JavaScript crashes.

# Example

```js
function test() {

    test();

}

test();
```

# What Happens?

```text
test()

↓

test()

↓

test()

↓

test()

↓

test()

↓

Forever
```

# Call Stack

- test()

- test()

- test()

- test()

- test()

- test()

- test()

- ...

It keeps growing.

# Eventually

Browser throws:

- RangeError:

- Maximum call stack size exceeded

# Visual Diagram

```text
Stack Full

↓

No Space Left

↓

Stack Overflow Error
```

# Why Recursion Causes Stack Overflow

Recursion means:

Function Calls Itself

Example:

```js
function count() {

    count();

}
```

No stopping condition.

The stack grows forever.

# Correct Recursion

```js
function count(number){

    if(number === 0){

        return;

    }

    count(number - 1);

}

count(5);
```

Eventually:

```text
number becomes 0

↓

Function Stops

↓

Stack Empties
```

# Internal Working

Example:

```js
function greet(){

    console.log("Hello");

}

greet();
```

Process:

```text
Global Context Created

↓

Push Global Context

↓

Call greet()

↓

Push greet()

↓

Execute greet()

↓

Pop greet()

↓

Pop Global Context

↓

Program Ends
```

# Common Beginner Mistakes

## Mistake 1

Thinking Functions Run Simultaneously

Wrong belief:

All Functions Run Together

Reality:

- Call Stack Executes

- One Context At A Time

## Mistake 2

Ignoring Nested Function Calls

Every nested call creates another stack entry.

## Mistake 3

Infinite Recursion

Wrong:

```js
function test(){

    test();

}
```

Causes:

Stack Overflow

## Mistake 4

Confusing Stack With Memory

Call Stack:

Tracks Execution

Memory:

Stores Variables And Data

Different responsibilities.

# Best Practices

✓ Understand execution contexts first.

✓ Visualize stack behavior.

✓ Be careful with recursion.

✓ Always provide recursion stopping conditions.

✓ Use browser DevTools to inspect call stacks.

✓ Learn stack traces when debugging.

# Mini Exercise

- What is a Call Stack?

- What does LIFO mean?

- What is Push?

- What is Pop?

- What causes Stack Overflow?

# Challenge Exercise

Trace the Call Stack:

```js
function one(){

    two();

}

function two(){

    three();

}

function three(){

    console.log("Done");

}

one();
```

Identify:

- Order Of Function Calls

- Order Of Function Removal

# Real-World Scenario

Applications such as:

- Google Docs

- Facebook

- YouTube

- Netflix

- Amazon

execute thousands of functions every second.

The Call Stack manages all these function executions and ensures JavaScript runs code correctly.

# Debugging Section

Problem:

```js
function test(){

    test();

}

test();
```

**Error:**

```text
RangeError:

Maximum call stack size exceeded
```

Reason:

Function Never Stops Calling Itself

Solution:

Add a stopping condition.

```js
function test(num){

    if(num === 0){

        return;

    }

    test(num - 1);

}
```

# Interview Preparation

### Beginner Questions

- What is a Call Stack?

- What is LIFO?

- What is Push?

- What is Pop?

- What is Stack Overflow?

- Why does JavaScript need a Call Stack?

- What happens when a function is called?

- What happens when a function finishes?

- What causes a Stack Overflow error?

- What is recursion?

- The Call Stack manages JavaScript execution contexts.

- It follows the LIFO (Last In First Out) principle.

- Function calls are pushed onto the stack.

- Completed functions are popped from the stack.

- Nested functions create deeper stack levels.

- Stack Overflow occurs when the stack grows too large.

- Infinite recursion is a common cause of Stack Overflow.

- Understanding the Call Stack is essential for mastering JavaScript execution flow.

# Key Terms

- Call Stack

- Stack

- LIFO

- Push

- Pop

- Execution Context

- Function Call

- Nested Function

- Recursion

- Stack Overflow

# Revision Notes

- Call Stack tracks function execution.

- JavaScript executes one stack frame at a time.

- New function calls are pushed onto the stack.

- Completed functions are popped from the stack.

- Recursion can grow the stack rapidly.

- Infinite recursion causes Stack Overflow.

- Call Stack and Execution Context work together.

## Learning Objectives (recorded)

- Understand what a Call Stack is
- Understand Stack Mechanics
- Understand Function Calls
- Understand Nested Function Calls
- Understand Stack Overflow
- Visualize Program Execution
- Debug Function Execution Problems

## Key Takeaways (recorded)

- The Call Stack manages JavaScript execution contexts.
- It follows the LIFO (Last In First Out) principle.
- Function calls are pushed onto the stack.
- Completed functions are popped from the stack.
- Nested functions create deeper stack levels.
- Stack Overflow occurs when the stack grows too large.
- Infinite recursion is a common cause of Stack Overflow.
- Understanding the Call Stack is essential for mastering JavaScript execution flow.

