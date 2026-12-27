---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L08
title: "HOISTING"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-8-hoisting"
---

**Summary.** Hoisting is JavaScript’s default behavior of moving variable and function declarations to the top of their scope before code execution. This does not mean the code physically moves. The JavaScript engine processes declarations first during the creation phase,…
**Prerequisites.** None recorded.

---

# HOISTING

## Introduction

Hoisting is JavaScript’s default behavior of moving variable and function declarations to the top of their scope before code execution.

This does not mean the code physically moves. The JavaScript engine processes declarations first during the creation phase, then executes code line by line.

Understanding hoisting helps avoid unexpected bugs and errors.

## How JavaScript Executes Code

### JavaScript runs in two phases:

- Creation Phase

- Memory is allocated

- Variables are declared

- Functions are stored

- Execution Phase

- Code runs line by line

- Values are assigned

## Hoisting with var

Variables declared with var are hoisted and initialized with undefined.

```js
console.log(x);var x = 10;
```

### Output:

### undefined

### Explanation:

### JavaScript treats it as:

```js
var x;console.log(x);x = 10;
```

## Hoisting with let

Variables declared with let are hoisted but not initialized.

```js
console.log(x);let x = 10;
```

### Output:

### Error

### Explanation:

The variable exists but cannot be accessed before initialization.

## Hoisting with const

Same behavior as let.

```js
console.log(a);const a = 5;
```

### Output:

### Error

## Temporal Dead Zone (TDZ)

The time between variable declaration and initialization is called Temporal Dead Zone.

### During this period:

- Variables exist

- But cannot be accessed

### Example:

```js
{ console.log(x); let x = 10;}
```

### Output:

### Error

## Hoisting with Functions

### Function Declaration

Fully hoisted.

```js
greet();function greet() { console.log("Hello");}
```

### Output:

### Hello

### Function Expression

Not hoisted like function declaration.

```js
greet();var greet = function() { console.log("Hello");};
```

### Output:

### Error

### Explanation:

Only variable is hoisted, not the function.

## Arrow Function Hoisting

Behaves like function expressions.

```js
sayHi();let sayHi = () => { console.log("Hi");};
```

### Output:

### Error

## Hoisting Summary

## Real-World Example

```js
function calculate() { console.log(total); var total = 100;}calculate();
```

### Output:

### undefined

### Explanation:

```js
var total is hoisted and initialized as undefined.
```

## Example with let

```js
function calculate() { console.log(total); let total = 100;}calculate();
```

### Output:

### Error

## Common Mistakes

- Accessing variables before declaration

### Causes undefined or error

- Confusing var and let behavior

- Using function expressions before definition

- Ignoring Temporal Dead Zone

- Writing code in wrong order

## Interview Questions

- What is hoisting?

- How does var behave in hoisting?

- What is Temporal Dead Zone?

- Difference between let and var in hoisting?

- Are functions hoisted?

- Why function declarations work before definition?

## Practice Exercises

- Predict output of:

```js
console.log(a);var a = 5;
```

- Predict output of:

```js
console.log(a);let a = 5;
```

- Call a function before defining it

- Convert function declaration to expression and test

- Write example showing TDZ

## Mini Practice Task

### Create a program:

- Declare variable using var

- Print before and after assignment

- Observe behavior

## Challenge Task

### Write code:

- Use let and const

- Try accessing before declaration

- Explain errors

