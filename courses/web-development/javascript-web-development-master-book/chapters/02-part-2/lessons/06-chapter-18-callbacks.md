---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L06
title: "CALLBACKS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-18-callbacks"
---

**Summary.** Callbacks are functions passed as arguments to other functions and executed later. They are a core concept in JavaScript, especially for handling asynchronous operations like events, timers, and API calls.
**Prerequisites.** None recorded.

---

# CALLBACKS

## Introduction

Callbacks are functions passed as arguments to other functions and executed later. They are a core concept in JavaScript, especially for handling asynchronous operations like events, timers, and API calls.

## What is a Callback Function

A callback is a function given to another function to be executed after a certain task is completed.

### Example:

```js
function greet(name, callback) { console.log("Hello " + name); callback();}function sayBye() { console.log("Goodbye");}greet("Ali", sayBye);
```

### Output:

### Hello Ali

### Goodbye

## Why Callbacks are Used

- To handle asynchronous operations

- To control execution order

- To reuse logic

## Synchronous vs Asynchronous

### Synchronous Code

Executes line by line.

```js
console.log("Start");console.log("End");
```

### Output:

### Start

### End

### Asynchronous Code

Does not block execution.

```js
console.log("Start");setTimeout(function() { console.log("Delayed");}, 2000);console.log("End");
```

### Output:

### Start

### End

### Delayed

## Callback in Asynchronous Code

```js
function fetchData(callback) { setTimeout(function() { console.log("Data fetched"); callback(); }, 2000);}fetchData(function() { console.log("Processing data");});
```

### Output:

### Data fetched

### Processing data

## Callback Example: Array Method

```js
let numbers = [1, 2, 3];numbers.forEach(function(num) { console.log(num);});
```

### Output:

### 1

### 2

### 3

### Explanation:

The function passed to forEach is a callback.

## Callback Example: Event Handling

```js
document.getElementById("btn").addEventListener("click", function() { console.log("Button clicked");});
```

### Explanation:

Function runs when button is clicked.

## Callback Hell

Nested callbacks make code difficult to read and maintain.

### Example:

```js
setTimeout(function() { console.log("Step 1"); setTimeout(function() { console.log("Step 2"); setTimeout(function() { console.log("Step 3"); }, 1000); }, 1000);}, 1000);
```

## Problems with Callback Hell

- Hard to read

- Difficult to debug

- Poor maintainability

## Real-World Example

```js
function login(user, callback) { console.log("User logged in:", user); callback();}function loadDashboard() { console.log("Dashboard loaded");}login("Ali", loadDashboard);
```

### Output:

### User logged in: Ali

### Dashboard loaded

## Error Handling in Callbacks

```js
function processData(callback) { let success = true; if (success) { callback(null, "Data processed"); } else { callback("Error occurred", null); }}processData(function(error, result) { if (error) { console.log(error); } else { console.log(result); }});
```

## Common Mistakes

- Forgetting to call callback

- Calling callback multiple times

- Deep nesting of callbacks

- Not handling errors

- Losing track of execution flow

## Interview Questions

- What is a callback function?

- Why are callbacks used?

- Difference between synchronous and asynchronous code?

- What is callback hell?

- How to handle errors in callbacks?

- Give real-world example of callback

## Practice Exercises

- Create function that accepts callback

- Use callback with setTimeout

- Use callback in array method

- Create login system using callback

- Write nested callback example

## Mini Practice Task

### Create function:

- Accept name and callback

- Print name

- Then call callback

## Challenge Task

### Create flow:

- Step 1 → Load user

- Step 2 → Load orders

- Step 3 → Show result

### Use nested callbacks

