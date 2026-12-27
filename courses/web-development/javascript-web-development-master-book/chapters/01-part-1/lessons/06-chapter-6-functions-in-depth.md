---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L06
title: "FUNCTIONS IN DEPTH"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-6-functions-in-depth"
---

**Summary.** Functions are reusable blocks of code that perform a specific task. Instead of writing the same code multiple times, functions allow you to define it once and reuse it whenever needed. Functions help in: Code reusability Better organization Easier debugging…
**Prerequisites.** None recorded.

---

# FUNCTIONS IN DEPTH

## Introduction

Functions are reusable blocks of code that perform a specific task. Instead of writing the same code multiple times, functions allow you to define it once and reuse it whenever needed.

Functions help in:

Code reusability

Better organization

Easier debugging

Modular programming

## What is a Function

A function is a block of code that runs when it is called.

### Example:

```js
function greet() { console.log("Hello");}greet();
```

### Explanation:

The function greet() is defined and then called.

### Output:

### Hello

## Function Declaration

A function defined using the function keyword.

```js
function add(a, b) { return a + b;}console.log(add(5, 3));
```

### Output:

### 8

## Function Expression

A function stored inside a variable.

```js
let multiply = function(a, b) { return a * b;};console.log(multiply(4, 3));
```

### Output:

### 12

## Difference: Declaration vs Expression

## Arrow Functions

Short syntax introduced in ES6.

```js
let subtract = (a, b) => { return a - b;};console.log(subtract(10, 4));
```

### Output:

### 6

### Short Arrow Function

```js
let square = x => x * x;console.log(square(5));
```

### Output:

### 25

## Parameters and Arguments

- Parameters → variables in function definition

- Arguments → values passed during function call

### Example:

```js
function greet(name) { console.log("Hello " + name);}greet("Ali");
```

### Output:

### Hello Ali

## Default Parameters

Used when no value is passed.

```js
function greet(name = "Guest") { console.log("Hello " + name);}greet();
```

### Output:

### Hello Guest

## Return Values

Functions can return results using return.

```js
function sum(a, b) { return a + b;}let result = sum(3, 7);console.log(result);
```

### Output:

### 10

## Function Without Return

```js
function display() { console.log("No return value");}display();
```

### Output:

### No return value

## Pure vs Impure Functions

### Pure Function

- Same input → same output

- No side effects

```js
function add(a, b) { return a + b;}
```

### Impure Function

- Depends on external data

```js
let total = 0;function addToTotal(x) { total += x;}
```

## Callback Functions

A function passed as an argument to another function.

```js
function greet(name, callback) { console.log("Hello " + name); callback();}function sayBye() { console.log("Goodbye");}greet("Ali", sayBye);
```

### Output:

### Hello Ali

### Goodbye

## Anonymous Functions

Functions without a name.

```js
setTimeout(function() { console.log("Hello after 2 seconds");}, 2000);
```

## Immediately Invoked Function Expression (IIFE)

Function that runs immediately.

```js
(function() { console.log("IIFE executed");})();
```

### Output:

### IIFE executed

## Real-World Example

### Example: Discount Calculator

```js
function calculateDiscount(price, discount) { return price - (price * discount / 100);}let finalPrice = calculateDiscount(1000, 10);console.log(finalPrice);
```

### Output:

### 900

## Common Mistakes

- Forgetting return statement

### Function returns undefined

- Confusing parameters and arguments

- Not calling function after defining

- Using arrow functions incorrectly with multiple lines

- Overwriting function names

## Interview Questions

- What is a function in JavaScript?

- Difference between function declaration and expression?

- What are arrow functions?

- What is a callback function?

- What is a pure function?

- What is IIFE?

- What happens if function has no return?

## Practice Exercises

- Write a function to add two numbers

- Write a function to check even/odd

- Create a function with default parameter

- Convert normal function into arrow function

- Write a callback function example

## Mini Practice Task

### Create a function:

- Input: marks

- Output: grade

- = 90 → A

- = 60 → B

- else → Fail

## Challenge Task

### Create a calculator using functions:

- add()

- subtract()

- multiply()

- divide()

Call functions based on user input.

