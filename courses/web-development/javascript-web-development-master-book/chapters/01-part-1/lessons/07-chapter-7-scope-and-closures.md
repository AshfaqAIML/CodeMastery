---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L07
title: "SCOPE AND CLOSURES"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-7-scope-and-closures"
---

**Summary.** Scope determines where variables are accessible in a program. Closures allow functions to remember variables from their outer scope even after that scope has finished execution. Understanding scope and closures is important for writing predictable, bug-free,…
**Prerequisites.** None recorded.

---

# SCOPE AND CLOSURES

## Introduction

Scope determines where variables are accessible in a program. Closures allow functions to remember variables from their outer scope even after that scope has finished execution.

Understanding scope and closures is important for writing predictable, bug-free, and optimized JavaScript code.

## What is Scope

Scope defines the visibility and accessibility of variables.

### Types of scope in JavaScript:

- Global Scope

- Function Scope

- Block Scope

## Global Scope

A variable declared outside any function or block is in global scope. It can be accessed anywhere in the program.

```js
let name = "Ali";function greet() { console.log(name);}greet();
```

### Output:

### Ali

## Function Scope

Variables declared inside a function are accessible only within that function.

```js
function test() { let x = 10; console.log(x);}test();// console.log(x); // Error
```

### Explanation:

x cannot be accessed outside the function.

## Block Scope

```js
Variables declared with let and const inside a block {} are accessible only within that block.
```

```js
if (true) { let x = 5; console.log(x);}// console.log(x); // Error
```

## var vs let (Scope Difference)

```js
if (true) { var a = 10; let b = 20;}console.log(a); // Works// console.log(b); // Error
```

### Explanation:

```js
var is function-scoped, let is block-scoped.
```

## Lexical Scope

Lexical scope means inner functions can access variables from their outer (parent) functions.

```js
function outer() { let x = 10; function inner() { console.log(x); } inner();}outer();
```

### Output:

### 10

## Scope Chain

JavaScript searches for variables from inner scope to outer scope.

```js
let a = 1;function outer() { let b = 2; function inner() { let c = 3; console.log(a, b, c); } inner();}outer();
```

### Output:

### 2 3

## What is Closure

A closure is created when a function remembers variables from its outer scope even after the outer function has finished execution.

## Closure Example

```js
function outer() { let count = 0; return function inner() { count++; console.log(count); };}let counter = outer();counter();counter();counter();
```

### Output:

### 1

### 2

### 3

### Explanation:

The inner function remembers count even after outer() has finished.

## Another Closure Example

```js
function greet(name) { return function() { console.log("Hello " + name); };}let sayHello = greet("Ali");sayHello();
```

### Output:

### Hello Ali

## Real-World Use of Closures

### Example: Private Variable

```js
function createCounter() { let count = 0; return { increment: function() { count++; console.log(count); }, decrement: function() { count--; console.log(count); } };}let counter = createCounter();counter.increment();counter.increment();counter.decrement();
```

### Output:

### 1

### 2

### 1

### Explanation:

count is protected and cannot be accessed directly.

## Closures in Event Handling

```js
function setupButton() { let message = "Button clicked"; document.getElementById("btn").onclick = function() { console.log(message); };}
```

### Explanation:

The function remembers message even after setup is done.

## Advantages of Closures

- Data privacy

- Persistent state

- Useful in callbacks and event handling

- Used in functional programming

## Common Mistakes

- Confusing scope with lifetime

### Scope defines access, not how long variable lives

- Using var inside loops

### Can cause unexpected behavior

- Forgetting closures capture reference, not value

- Overusing global variables

- Not understanding lexical scope

## Interview Questions

- What is scope in JavaScript?

- Difference between global and local scope?

- What is block scope?

- What is lexical scope?

- What is closure?

- Why are closures useful?

- Give real-world example of closure

## Practice Exercises

- Create a function with local variable and try accessing outside

- Demonstrate block scope using let

- Write a nested function example

- Create a closure that counts number of calls

- Create a function that returns greeting using closure

## Mini Practice Task

### Create a function:

- It returns another function

- The inner function increments a counter

- Each call prints updated value

## Challenge Task

### Create a bank account system using closure:

- Private balance

- deposit() function

- withdraw() function

- balance should not be directly accessible

