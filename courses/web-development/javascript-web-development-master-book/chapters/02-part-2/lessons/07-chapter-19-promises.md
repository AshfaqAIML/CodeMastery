---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L07
title: "PROMISES"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-19-promises"
---

**Summary.** Promises are used to handle asynchronous operations in a cleaner and more structured way than callbacks. They help avoid deeply nested code (callback hell) and make code easier to read and maintain.
**Prerequisites.** None recorded.

---

# PROMISES

## Introduction

Promises are used to handle asynchronous operations in a cleaner and more structured way than callbacks. They help avoid deeply nested code (callback hell) and make code easier to read and maintain.

## What is a Promise

A Promise is an object that represents the eventual result (success or failure) of an asynchronous operation.

### A promise has three states:

- Pending → Initial state

- Fulfilled → Operation successful

- Rejected → Operation failed

## Creating a Promise

```js
let promise = new Promise(function(resolve, reject) { let success = true; if (success) { resolve("Operation successful"); } else { reject("Operation failed"); }});
```

## Consuming a Promise

```js
promise .then(function(result) { console.log(result); }) .catch(function(error) { console.log(error); });
```

### Output:

### Operation successful

## then() Method

Used to handle successful result.

```js
let p = new Promise(function(resolve) { resolve("Success");});p.then(function(data) { console.log(data);});
```

## catch() Method

Used to handle errors.

```js
let p = new Promise(function(resolve, reject) { reject("Error occurred");});p.catch(function(error) { console.log(error);});
```

## finally() Method

Runs regardless of success or failure.

```js
p.finally(function() { console.log("Completed");});
```

## Promise Chaining

```js
let p = new Promise(function(resolve) { resolve(5);});p.then(function(num) { return num * 2;}).then(function(result) { console.log(result);});
```

### Output:

### 10

## Example: Asynchronous Task

```js
function fetchData() { return new Promise(function(resolve) { setTimeout(function() { resolve("Data fetched"); }, 2000); });}fetchData().then(function(data) { console.log(data);});
```

### Output:

### Data fetched

## Handling Errors in Promise Chain

```js
let p = new Promise(function(resolve, reject) { reject("Something went wrong");});p.then(function(data) { console.log(data);}).catch(function(error) { console.log(error);});
```

## Multiple Promises

### Promise.all()

Runs multiple promises together.

```js
let p1 = Promise.resolve(10);let p2 = Promise.resolve(20);Promise.all([p1, p2]) .then(function(values) { console.log(values); });
```

### Output:

### [10, 20]

### Promise.race()

Returns first completed promise.

```js
let p1 = new Promise(resolve => setTimeout(() => resolve("First"), 1000));let p2 = new Promise(resolve => setTimeout(() => resolve("Second"), 2000));Promise.race([p1, p2]) .then(function(result) { console.log(result); });
```

### Output:

### First

## Real-World Example

```js
function loginUser() { return new Promise(function(resolve) { setTimeout(function() { resolve("User logged in"); }, 1000); });}function getData() { return new Promise(function(resolve) { setTimeout(function() { resolve("Data loaded"); }, 1000); });}loginUser() .then(function(msg) { console.log(msg); return getData(); }) .then(function(data) { console.log(data); });
```

### Output:

### User logged in

### Data loaded

## Advantages of Promises

- Avoid callback hell

- Better readability

- Easier error handling

- Supports chaining

## Common Mistakes

- Not returning promise in chain

- Forgetting catch for error handling

- Mixing callbacks and promises

- Not understanding promise states

- Writing unnecessary nested promises

## Interview Questions

- What is a Promise?

- What are its states?

- Difference between then and catch?

- What is promise chaining?

- What is Promise.all()?

- What is Promise.race()?

## Practice Exercises

- Create a simple promise

- Resolve and reject promise

- Chain multiple then methods

- Handle errors using catch

- Use Promise.all

## Mini Practice Task

### Create promise:

- Wait 2 seconds

- Return "Task completed"

## Challenge Task

### Create flow using promises:

- Login

- Fetch data

- Display result

