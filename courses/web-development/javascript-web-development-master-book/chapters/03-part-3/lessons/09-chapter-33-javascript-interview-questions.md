---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L09
title: "JAVASCRIPT INTERVIEW QUESTIONS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-33-javascript-interview-questions"
---

**Summary.** This chapter covers commonly asked JavaScript interview questions. These include conceptual, output-based, and scenario-based questions that are frequently asked in frontend and full-stack interviews.
**Prerequisites.** None recorded.

---

# JAVASCRIPT INTERVIEW QUESTIONS

## Introduction

This chapter covers commonly asked JavaScript interview questions. These include conceptual, output-based, and scenario-based questions that are frequently asked in frontend and full-stack interviews.

## Basic Concept Questions

### What is JavaScript

JavaScript is a high-level, interpreted programming language used to create dynamic and interactive web applications. It runs in the browser and can also run on the server using Node.js.

### Difference between var, let, const

### What is closure

A closure is a function that remembers variables from its outer scope even after the outer function has finished execution.

### What is hoisting

Hoisting is JavaScript behavior where variable and function declarations are moved to the top of their scope before execution.

### What is event loop

Event loop handles asynchronous operations and ensures non-blocking execution in JavaScript.

### Difference between == and ===

- == compares value only

- === compares value and type

### What is DOM

DOM is a representation of HTML document that allows JavaScript to access and modify elements.

## Output-Based Questions

### 1.

```js
console.log(5 + "5");
```

### Output:

### "55"

### 2.

```js
console.log(typeof null);
```

### Output:

### object

### 3.

```js
console.log(0 == false);console.log(0 === false);
```

### Output:

### true

### false

### 4.

```js
let x;console.log(x);
```

### Output:

### undefined

### 5.

```js
console.log([] + []);
```

### Output:

### "" (empty string)

### 6.

```js
console.log([] + {});
```

### Output:

### "[object Object]"

## Function-Based Questions

### What is a callback function

A function passed as an argument to another function.

### What are arrow functions

Short syntax functions introduced in ES6.

### Difference between function declaration and expression

- Declaration is hoisted

- Expression is not hoisted

### What is IIFE

Immediately Invoked Function Expression executes immediately after definition.

## Asynchronous JavaScript Questions

### What is Promise

An object that represents future completion of an async operation.

### What is async/await

A cleaner way to handle promises using synchronous-like syntax.

### What is callback hell

Nested callbacks making code unreadable.

### Difference between synchronous and asynchronous

- Synchronous → line by line

- Asynchronous → non-blocking

## DOM & Event Questions

### What is event bubbling

Event moves from child to parent.

### What is event delegation

Handling events on parent element instead of child.

### Difference between querySelector and getElementById

- querySelector uses CSS selectors

- getElementById uses id only

## Object & Array Questions

### Difference between map and forEach

- map returns new array

- forEach does not return

### What is destructuring

Extract values from arrays or objects into variables.

### What is spread operator

Used to expand elements.

### What is rest operator

Used to collect multiple values.

## Advanced Questions

### What is prototype

Mechanism for inheritance in JavaScript.

### What is this keyword

Refers to current object.

### What is class in JavaScript

Blueprint for creating objects.

### What is module

A file containing reusable code.

## Scenario-Based Questions

### How to handle API errors

Use try-catch with async/await and check response.ok.

### How to optimize performance

- Reduce DOM manipulation

- Use caching

- Optimize loops

### How to manage state in JavaScript

- Use variables

- Use localStorage

- Use frameworks

### How to debug JavaScript

- Use console.log

- Use DevTools

- Use breakpoints

## Coding Questions

### Reverse String

```js
function reverse(str) { return str.split("").reverse().join("");}
```

### Check Palindrome

```js
function isPalindrome(str) { let reversed = str.split("").reverse().join(""); return str === reversed;}
```

### Find Largest Number

```js
function max(arr) { return Math.max(...arr);}
```

## Common Mistakes in Interviews

- Not understanding basics

- Writing incorrect syntax

- Not explaining logic

- Ignoring edge cases

- Poor debugging skills

## Practice Tips

- Practice output questions daily

- Write code manually

- Explain concepts clearly

- Build projects

- Revise fundamentals

## Mini Practice Task

### Explain:

- Closure

- Promise

- Event loop

## Challenge Task

### Solve:

- Reverse string

- Find duplicates in array

- Implement simple API call

