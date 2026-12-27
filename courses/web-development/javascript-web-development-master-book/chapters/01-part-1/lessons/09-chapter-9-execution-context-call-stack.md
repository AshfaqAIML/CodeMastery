---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L09
title: "EXECUTION CONTEXT & CALL STACK"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-9-execution-context-call-stack"
---

**Summary.** Execution Context and Call Stack explain how JavaScript runs code internally. They help understand function calls, variable storage, and execution order. Understanding these concepts is important for debugging, optimizing code, and handling complex programs.
**Prerequisites.** None recorded.

---

# EXECUTION CONTEXT & CALL STACK

## Introduction

Execution Context and Call Stack explain how JavaScript runs code internally. They help understand function calls, variable storage, and execution order.

Understanding these concepts is important for debugging, optimizing code, and handling complex programs.

## What is Execution Context

Execution Context is an environment where JavaScript code is executed.

### Types of execution context:

- Global Execution Context (GEC)

- Function Execution Context (FEC)

## Global Execution Context (GEC)

- Created when the program starts

- Only one global context exists

- Contains global variables and functions

### Example:

```js
let x = 10;function greet() { console.log("Hello");}greet();
```

### Explanation:

The global context stores x and greet().

## Function Execution Context (FEC)

- Created whenever a function is called

- Each function gets its own context

### Example:

```js
function add(a, b) { return a + b;}add(2, 3);
```

### Explanation:

When add() is called, a new execution context is created.

## Phases of Execution Context

### Each execution context has two phases:

### Creation Phase

- Memory allocation

- Variables initialized as undefined

- Functions stored

### Execution Phase

- Code runs line by line

- Values are assigned

- Functions are executed

## Example: Execution Phases

```js
console.log(a);var a = 5;
```

### Creation Phase:

- a → undefined

### Execution Phase:

- console.log(a) → undefined

- a = 5

### Output:

### undefined

## What is Call Stack

Call Stack is a data structure used to manage execution contexts.

- Follows LIFO (Last In, First Out)

- Keeps track of function calls

## Call Stack Working

### Example:

```js
function first() { second();}function second() { third();}function third() { console.log("Hello");}first();
```

### Step-by-Step Execution

- Global Execution Context pushed

- first() pushed

- second() pushed

- third() pushed

- console.log runs

- third() removed

- second() removed

- first() removed

## Visual Flow

### Call Stack:

### Top → third()

### second()

### first()

### Bottom → Global

## Stack Overflow

Occurs when too many function calls are added without returning.

### Example:

```js
function loop() { loop();}loop();
```

### Output:

### Error (Maximum call stack size exceeded)

## Real-World Example

```js
function calculate() { let result = add(5, 3); console.log(result);}function add(a, b) { return a + b;}calculate();
```

### Execution Flow:

- Global context created

- calculate() called

- add() called

- result returned

- printed

### Output:

### 8

## Execution Context + Call Stack Combined

```js
let x = 1;function one() { let y = 2; two();}function two() { let z = 3; console.log(x + z);}one();
```

### Output:

### 4

### Explanation:

- two() accesses x from global scope

- Uses its own variable z

## Common Mistakes

- Not understanding execution order

### Leads to confusion in nested functions

- Infinite recursion

### Causes stack overflow

- Misunderstanding variable scope in functions

- Ignoring creation phase

## Interview Questions

- What is execution context?

- Types of execution context?

- What happens in creation phase?

- What is call stack?

- What is stack overflow?

- How does JavaScript execute nested functions?

## Practice Exercises

- Write a program with 3 nested functions and trace execution

- Predict output:

```js
function test() { console.log("A");}test();
```

- Create recursive function and observe behavior

- Trace call stack manually

- Write function calling another function

## Mini Practice Task

### Create program:

- function A calls B

- B calls C

- C prints a message

### Trace call stack manually

## Challenge Task

### Write recursive function:

- Print numbers from 5 to 1

- Track call stack behavior

