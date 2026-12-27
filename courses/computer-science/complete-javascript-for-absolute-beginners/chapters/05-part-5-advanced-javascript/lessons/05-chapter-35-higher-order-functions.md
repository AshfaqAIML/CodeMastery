---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L05
title: "Chapter 35 — Higher Order Functions"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "higher-order-function,first-class-function,function-reference,callback-function,anonymous-function,arrow-function,functional-programming,map,foreach,function-parameter"
original_slug: "chapter-35-higher-order-functions"
---

**Summary.** So far, we have learned that JavaScript functions are very powerful.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Higher Order Functions
- Understand functions as values
- Pass functions as arguments
- Return functions from functions
- Understand functional programming basics
- Use Higher Order Functions in real applications
- Avoid common mistakes

---

# Chapter 35 — Higher Order Functions

# Chapter Introduction

So far, we have learned that JavaScript functions are very powerful.

A function can:

- Accept Input

- Return Output

- Call Other Functions

- Create Closures

But JavaScript takes functions one step further.

In JavaScript:

- Functions Can Be Stored In Variables

- Functions Can Be Passed To Other Functions

- Functions Can Be Returned From Functions

Because functions are treated like values, JavaScript supports a powerful concept called:

Higher Order Functions

Higher Order Functions are heavily used in:

- React

- Node.js

- Array Methods

- Functional Programming

- Libraries

- Frameworks

Understanding Higher Order Functions is essential before learning:

- Callbacks

- Promises

- Async Programming

- React Hooks

# Why Higher Order Functions Exist

Imagine you have two functions:

```js
function greet() {

    console.log("Hello");

}

function goodbye() {

    console.log("Goodbye");

}
```

Now imagine you want another function to decide:

Which Function Should Run

JavaScript allows this because functions can be treated as data.

# Functions Are Values

One of the most important JavaScript concepts:

Functions Are First-Class Citizens

This means functions can be:

- Stored In Variables

- Passed As Arguments

- Returned From Functions

# Example

```js
function greet() {

    console.log("Hello");

}

let sayHello = greet;
```

# What Happens?

```text
sayHello

↓

References greet Function
```

Now:

```js
sayHello();
```

**Output:**

```text
Hello
```

# Visual Diagram

```text
greet()

↓

Stored In Variable

↓

sayHello

↓

Function Executed
```

# What Is a Higher Order Function?

A Higher Order Function is a function that:

- Accepts Another Function As An Argument

- OR

- Returns Another Function

Even one of these conditions is enough.

# Visual Diagram

```text
Function

↓

Receives Function

OR

Returns Function

↓

Higher Order Function
```

# Example 1 — Function As Argument

```js
function greet() {

    console.log("Hello");

}

function execute(func) {

    func();

}

execute(greet);
```

# Output

Hello

# Why Is execute() a Higher Order Function?

Because:

```text
execute()

↓

Receives Another Function
```

# Visual Diagram

```text
greet

↓

Passed To execute()

↓

execute() Runs greet()

↓

Hello
```

# Line-by-Line Explanation

```js
function greet() {

    console.log("Hello");

}
```

Creates a function.

```js
function execute(func) {

    func();

}
```

Receives a function.

```js
execute(greet);
```

Passes greet as an argument.

# Important Observation

Notice:

```js
execute(greet);
```

NOT:

```js
execute(greet());
```

Why?

Because:

```text
greet

↓

Pass Function
```

While:

```text
greet()

↓

Execute Function Immediately
```

# Example 2 — Returning Functions

A function can return another function.

```js
function createGreeting() {

    return function() {

        console.log("Hello");

    };

}
```

Now:

```js
let greet = createGreeting();
```

Then:

```js
greet();
```

**Output:**

```text
Hello
```

# Why Is createGreeting() a Higher Order Function?

Because:

Returns Another Function

# Visual Diagram

```text
createGreeting()

↓

Returns Function

↓

Stored In Variable

↓

Function Executed
```

# Functions as Parameters

Consider:

```js
function add(a,b){

    return a+b;

}
```

Now:

```js
function calculate(operation){

    operation();

}
```

Usage:

```js
calculate(function(){

    console.log(10+20);

});
```

**Output:**

```text
30
```

# Anonymous Functions

Often Higher Order Functions use:

Anonymous Functions

An anonymous function has no name.

Example:

```js
function(){

    console.log("Hello");

}
```

# Passing Anonymous Functions

```js
execute(function(){

    console.log("Hello");

});
```

**Output:**

```text
Hello
```

# Arrow Functions with Higher Order Functions

Modern JavaScript often uses:

```js
execute(() => {

    console.log("Hello");

});
```

This is very common in React and modern applications.

# Real-Life Analogy

Imagine a restaurant.

Chef:

Higher Order Function

Recipe:

Function

The chef can receive different recipes and prepare different dishes.

Similarly:

```text
Higher Order Function

↓

Receives Different Functions

↓

Performs Different Actions
```

# Functional Programming Basics

Higher Order Functions are a major part of:

Functional Programming

# What Is Functional Programming?

A programming style where:

- Functions Are Central

- Functions Are Reused

- Functions Are Combined

# Traditional Approach

```js
let numbers = [1,2,3,4];
```

Process manually.

# Functional Approach

Use functions to process data.

Example:

numbers.map(...)

We will learn these methods soon.

# Array Methods and Higher Order Functions

Many array methods are Higher Order Functions.

Examples:

- map()

- filter()

- reduce()

- forEach()

- find()

# Example — forEach()

```js
let numbers = [1,2,3];

numbers.forEach(function(num){

    console.log(num);

});
```

**Output:**

```text
1

2

3
```

# Why Is forEach() a Higher Order Function?

Because:

```text
forEach()

↓

Receives Another Function
```

# Visual Diagram

```text
Array

↓

forEach()

↓

Function Passed

↓

Function Executes For Every Element
```

# Example — map()

```js
let numbers = [1,2,3];

let doubled = numbers.map(function(num){

    return num * 2;

});
```

**Output:**

```text
[2,4,6]
```

# Visual Diagram

```text
1 → 2

2 → 4

3 → 6
```

# Why Developers Love Higher Order Functions

Benefits:

- Reusable Code

- Cleaner Code

- Less Repetition

- Better Readability

# Practical Example

```js
function repeat(action){

    action();

    action();

}
```

Usage:

```js
repeat(function(){

    console.log("Hello");

});
```

**Output:**

```text
Hello

Hello
```

# Real-World Example

Button Click Events

```js
button.addEventListener(
    "click",
    function(){

        console.log("Clicked");

    }
);
```

Why?

Because:

```text
addEventListener()

↓

Receives Function

↓

Higher Order Function
```

# Internal Working

Example:

```js
execute(greet);
```

Process:

```text
Pass Function

↓

Store Reference

↓

Call Function

↓

Execute Code

↓

Return Result
```

# Common Beginner Mistakes

## Mistake 1

Executing Instead of Passing

Wrong:

```js
execute(greet());
```

This executes immediately.

Correct:

```js
execute(greet);
```

## Mistake 2

Forgetting Functions Are Values

Functions can be stored in variables.

Many beginners treat them differently from other values.

## Mistake 3

Confusing Function Return with Function Call

Wrong assumption:

```js
return greet();
```

is the same as:

```js
return greet;
```

They are different.

## Mistake 4

Ignoring Anonymous Functions

Anonymous functions are heavily used with Higher Order Functions.

# Best Practices

✓ Use Higher Order Functions for reusable logic.

✓ Prefer array methods like map() and filter().

✓ Use arrow functions when appropriate.

✓ Pass functions, don't execute them accidentally.

✓ Keep callback functions simple and focused.

# Mini Exercise

- What is a Higher Order Function?

- What makes a function first-class?

- Can functions be stored in variables?

- Can functions return functions?

- Why are Higher Order Functions useful?

# Challenge Exercise

Predict the output:

```js
function greet(){

    console.log("Hello");

}

function run(func){

    func();

}

run(greet);
```

# Real-World Scenario

Modern frameworks such as:

- React

- Vue

- Angular

- Node.js

use Higher Order Functions extensively.

Many APIs, event handlers, and state management systems depend on them.

# Debugging Section

Problem:

```js
run(greet());
```

Unexpected behavior occurs.

Reason:

```text
greet()

↓

Executes Immediately
```

Solution:

```js
run(greet);
```

Pass the function reference instead of executing it.

# Interview Preparation

### Beginner Questions

- What is a Higher Order Function?

- What are first-class functions?

- Can functions be passed as arguments?

- Can functions return functions?

- What is an anonymous function?

- What is functional programming?

- Why is forEach() a Higher Order Function?

- Why is addEventListener() a Higher Order Function?

- What is the difference between greet and greet()?

- Why are Higher Order Functions useful?

- JavaScript treats functions as values.

- Functions can be stored, passed, and returned.

- A Higher Order Function accepts functions or returns functions.

- Higher Order Functions are central to functional programming.

- Methods like forEach() and map() are Higher Order Functions.

- Event handlers commonly use Higher Order Functions.

- Modern JavaScript frameworks rely heavily on Higher Order Functions.

# Key Terms

- Higher Order Function

- First-Class Function

- Function Reference

- Callback Function

- Anonymous Function

- Arrow Function

- Functional Programming

- map()

- forEach()

- Function Parameter

# Revision Notes

- Functions are first-class citizens in JavaScript.

- Higher Order Functions work with other functions.

- Functions can be passed as arguments.

- Functions can be returned from functions.

- Array methods often use Higher Order Functions.

- Functional programming relies heavily on Higher Order Functions.

- Understanding Higher Order Functions is important before learning callbacks and promises.

## Learning Objectives (recorded)

- Understand Higher Order Functions
- Understand functions as values
- Pass functions as arguments
- Return functions from functions
- Understand functional programming basics
- Use Higher Order Functions in real applications
- Avoid common mistakes

## Key Takeaways (recorded)

- JavaScript treats functions as values.
- Functions can be stored, passed, and returned.
- A Higher Order Function accepts functions or returns functions.
- Higher Order Functions are central to functional programming.
- Methods like forEach() and map() are Higher Order Functions.
- Event handlers commonly use Higher Order Functions.
- Modern JavaScript frameworks rely heavily on Higher Order Functions.

