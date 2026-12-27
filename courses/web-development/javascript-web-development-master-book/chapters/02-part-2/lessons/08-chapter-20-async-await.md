---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L08
title: "ASYNC / AWAIT"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-20-async-await"
---

**Summary.** Async/Await is a modern way to handle asynchronous operations in JavaScript. It is built on top of Promises and makes asynchronous code look and behave like synchronous code, improving readability and maintainability.
**Prerequisites.** None recorded.

---

# ASYNC / AWAIT

## Introduction

Async/Await is a modern way to handle asynchronous operations in JavaScript. It is built on top of Promises and makes asynchronous code look and behave like synchronous code, improving readability and maintainability.

## Why Async/Await

### Problems with Promises:

- Multiple .then() chains reduce readability

- Nested logic becomes hard to follow

Async/Await solves this by writing cleaner, step-by-step code.

## async Keyword

The async keyword is used to declare a function that returns a Promise.

```js
async function greet() { return "Hello";}greet().then(function(result) { console.log(result);});
```

### Output:

### Hello

## await Keyword

The await keyword pauses execution until a Promise is resolved.

It can only be used inside an async function.

```js
function fetchData() { return new Promise(function(resolve) { setTimeout(function() { resolve("Data fetched"); }, 2000); });}async function getData() { let result = await fetchData(); console.log(result);}getData();
```

### Output:

### Data fetched

## Example Without Async/Await (Using Promises)

```js
fetchData() .then(function(data) { console.log(data); });
```

## Same Example With Async/Await

```js
async function getData() { let data = await fetchData(); console.log(data);}
```

## Handling Multiple Await

```js
function step1() { return Promise.resolve("Step 1 done");}function step2() { return Promise.resolve("Step 2 done");}async function process() { let res1 = await step1(); console.log(res1); let res2 = await step2(); console.log(res2);}process();
```

### Output:

### Step 1 done

### Step 2 done

## Error Handling with try...catch

```js
async function test() { try { let result = await Promise.reject("Error occurred"); console.log(result); } catch (error) { console.log(error); }}test();
```

### Output:

### Error occurred

## Real-World Example

```js
function login() { return new Promise(resolve => { setTimeout(() => resolve("User logged in"), 1000); });}function getProfile() { return new Promise(resolve => { setTimeout(() => resolve("Profile loaded"), 1000); });}async function startApp() { let user = await login(); console.log(user); let profile = await getProfile(); console.log(profile);}startApp();
```

### Output:

### User logged in

### Profile loaded

## Parallel Execution (Important)

```js
async function run() { let p1 = fetchData(); let p2 = fetchData(); let res1 = await p1; let res2 = await p2; console.log(res1, res2);}
```

## Using Promise.all with Async/Await

```js
async function run() { let results = await Promise.all([fetchData(), fetchData()]); console.log(results);}
```

## Rules of Async/Await

- await only works inside async functions

- async functions always return a Promise

- use try...catch for error handling

## Common Mistakes

- Using await outside async function

- Forgetting try...catch

- Writing sequential code when parallel needed

- Not understanding async returns promise

- Mixing callbacks, promises, and async incorrectly

## Interview Questions

- What is async/await?

- Difference between Promise and async/await?

- Can we use await outside async?

- How to handle errors in async/await?

- Does async function return a promise?

- How to run multiple async tasks in parallel?

## Practice Exercises

- Convert promise code to async/await

- Create async function with delay

- Handle error using try...catch

- Use multiple await calls

- Use Promise.all with async

## Mini Practice Task

### Create async function:

- Wait 2 seconds

- Print "Completed"

## Challenge Task

### Create system:

- Login

- Fetch orders

- Display result

### Use async/await

