---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L08
title: "Chapter 38 — Async/Await"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "async-function,await,promise,fulfilled,rejected,try,catch,asynchronous-programming,promise-resolution,error-handling"
original_slug: "chapter-38-async-await"
---

**Summary.** In the previous chapter, we learned about: Promises Promises improved asynchronous programming and helped solve callback hell.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand async functions
- Understand the await keyword
- Understand how Async/Await works with Promises
- Handle errors using try...catch
- Write cleaner asynchronous code
- Understand execution flow
- Avoid common Async/Await mistakes

---

# Chapter 38 — Async/Await

# Chapter Introduction

In the previous chapter, we learned about:

Promises

Promises improved asynchronous programming and helped solve callback hell.

Example:

```js
fetchData()

.then(function(data){

    return processData(data);

})

.then(function(result){

    console.log(result);

})

.catch(function(error){

    console.log(error);

});
```

This is much better than deeply nested callbacks.

However, when applications become larger, even Promise chains can become difficult to read.

JavaScript introduced:

Async/Await

to make asynchronous code look and behave more like normal synchronous code.

Today, Async/Await is the most common way to work with:

- APIs

- Databases

- File Operations

- Authentication

- Network Requests

# Why Async/Await Exists

Consider Promise chaining:

```js
getUser()

.then(function(user){

    return getOrders(user);

})

.then(function(orders){

    return processOrders(orders);

})

.then(function(result){

    console.log(result);

});
```

This works.

But as more steps are added:

- Code Becomes Longer

- Code Becomes Harder To Follow

JavaScript introduced Async/Await to make code look cleaner.

# Promise Version

```js
fetchData()

.then(function(data){

    console.log(data);

});
```

# Async/Await Version

```js
let data = await fetchData();

console.log(data);
```

Much easier to read.

# What Is async?

The async keyword creates an:

Async Function

# Syntax

```js
async function greet(){

}
```

# Why Do We Need async?

Because:

- await

- Can Only Be Used

- Inside Async Functions

# First Async Function

```js
async function greet(){

    console.log("Hello");

}
```

This creates an async function.

# Important Fact

Every async function automatically returns a Promise.

# Example

```js
async function greet(){

    return "Hello";

}
```

# Internally JavaScript Treats It Like

```js
function greet(){

    return Promise.resolve(
        "Hello"
    );

}
```

# Visual Diagram

```text
Async Function

↓

Returns Promise

↓

Result Available Later
```

# Example

```js
async function greet(){

    return "Hello";

}

greet().then(function(result){

    console.log(result);

});
```

**Output:**

```text
Hello
```

# What Is await?

The await keyword pauses execution until a Promise finishes.

# Simple Definition

```text
await

↓

Wait For Promise To Complete
```

# Syntax

```js
let result = await promise;
```

# Visual Diagram

```text
Promise Starts

↓

await

↓

Wait

↓

Promise Finishes

↓

Continue Execution
```

# Example Using Promise

```js
let promise =
Promise.resolve("JavaScript");
async function show(){

    let result =
    await promise;

    console.log(result);

}

show();
```

**Output:**

```text
JavaScript
```

# Step-by-Step Execution

## Step 1

Promise created.

```js
Promise.resolve(
    "JavaScript"
);
```

## Step 2

Async function starts.

## Step 3

Execution reaches:

await promise

## Step 4

JavaScript waits.

## Step 5

Promise resolves.

## Step 6

Result assigned.

result = "JavaScript"

## Step 7

Output displayed.

JavaScript

# Real-Life Analogy

Imagine ordering food online.

Without await:

```text
Place Order

↓

Keep Checking Constantly
```

With await:

```text
Place Order

↓

Wait

↓

Food Arrives

↓

Continue
```

# Simulating Delays

Example:

```js
function getData(){

    return new Promise(
        function(resolve){

            setTimeout(function(){

                resolve("Data Loaded");

            }, 3000);

        }
    );

}
```

# Using await

```js
async function loadData(){

    let data =
    await getData();

    console.log(data);

}

loadData();
```

# Output After 3 Seconds

Data Loaded

# Visual Diagram

```text
Call getData()

↓

Promise Pending

↓

await

↓

Wait 3 Seconds

↓

Promise Fulfilled

↓

Continue Execution
```

# Multiple Awaits

Example:

```js
async function process(){

    let user =
    await getUser();

    let orders =
    await getOrders();

    console.log(user);

    console.log(orders);

}
```

# Execution Flow

```text
Wait For User

↓

User Received

↓

Wait For Orders

↓

Orders Received

↓

Display Results
```

# Async/Await vs Promise Chains

Promise Version:

```js
getUser()

.then(function(user){

    return getOrders(user);

})

.then(function(orders){

    console.log(orders);

});
```

Async/Await Version:

```js
async function run(){

    let user =
    await getUser();

    let orders =
    await getOrders(user);

    console.log(orders);

}
```

# Comparison

```text
Promises

↓

Chain Style
Async/Await

↓

Step-By-Step Style
```

# Error Handling with Async/Await

Promises use:

catch()

Async/Await commonly uses:

try...catch

# Example

```js
async function test(){

    try{

        let result =
        await Promise.reject(
            "Error"
        );

    }

    catch(error){

        console.log(error);

    }

}

test();
```

# Output

Error

# Visual Diagram

```text
Promise Rejected

↓

catch Error

↓

Display Error
```

# Why try...catch?

Without error handling:

Application May Fail

With try...catch:

```text
Error Controlled

↓

Application Continues
```

# Complete Example

```js
async function getUserData(){

    try{

        let user =
        await Promise.resolve(
            "Kamraan"
        );

        console.log(user);

    }

    catch(error){

        console.log(error);

    }

}
```

**Output:**

```text
Kamraan
```

# Async Function Return Values

Example:

```js
async function add(){

    return 10 + 20;

}
```

**Result:**

```js
add();
```

returns:

```text
Promise
```

not:

30

directly.

# Accessing Returned Value

```js
add().then(function(result){

    console.log(result);

});
```

**Output:**

```text
30
```

# Internal Working

Example:

```js
async function test(){

    let data =
    await getData();

}
```

Process:

```text
Call Async Function

↓

Create Promise

↓

Execute Function

↓

Reach await

↓

Pause Function

↓

Wait For Promise

↓

Resume Function

↓

Continue Execution
```

# Common Beginner Mistakes

## Mistake 1

Using await Outside Async Function

Wrong:

```js
let data =
await getData();
```

**Error:**

```text
SyntaxError
```

Correct:

```js
async function load(){

    let data =
    await getData();

}
```

## Mistake 2

Forgetting Error Handling

Wrong:

```js
await getData();
```

Without try...catch.

Correct:

```js
try{

    await getData();

}
catch(error){

}
```

## Mistake 3

Thinking await Blocks Entire Program

Reality:

- await Pauses

- Only The Current Async Function

## Mistake 4

Forgetting Async Functions Return Promises

Wrong assumption:

```js
let result = add();
```

Result is:

Promise

not the actual value.

# Best Practices

✓ Use Async/Await for readable code.

✓ Always use try...catch.

✓ Use meaningful variable names.

✓ Understand that async functions return Promises.

✓ Avoid unnecessary await statements.

✓ Prefer Async/Await over long Promise chains.

# Mini Exercise

- What is an async function?

- What does await do?

- Why does Async/Await exist?

- Can await be used outside async functions?

- Why is try...catch important?

# Challenge Exercise

Predict the output:

```js
async function test(){

    let result =
    await Promise.resolve(
        "Hello"
    );

    console.log(result);

}

test();
```

# Real-World Scenario

When a user logs into a website:

```text
Send Login Request

↓

Wait For Server

↓

Receive Response

↓

Load Dashboard
```

Async/Await makes this workflow easy to write and understand.

# Debugging Section

Problem:

```js
await getData();
```

**Error:**

```text
await is only valid
inside async functions
```

Solution:

```js
async function load(){

    await getData();

}
```

# Interview Preparation

### Beginner Questions

- What is Async/Await?

- Why was Async/Await introduced?

- What does async do?

- What does await do?

- Can await be used anywhere?

- Do async functions return Promises?

- Why is Async/Await easier than Promise chains?

- How are errors handled in Async/Await?

- What happens when await is reached?

- What is the relationship between Async/Await and Promises?

- Async/Await simplifies Promise-based code.

- async creates an asynchronous function.

- Async functions always return Promises.

- await pauses execution until a Promise settles.

- Async/Await makes asynchronous code easier to read.

- try...catch is commonly used for error handling.

- Async/Await is widely used in modern JavaScript applications.

- Understanding Async/Await is essential for working with APIs and modern frameworks.

# Key Terms

- Async Function

- await

- Promise

- Fulfilled

- Rejected

- try

- catch

- Asynchronous Programming

- Promise Resolution

- Error Handling

# Revision Notes

- Async/Await is built on top of Promises.

- async functions automatically return Promises.

- await waits for Promise completion.

- await works only inside async functions.

- try...catch handles Async/Await errors.

- Async/Await improves readability.

- Modern JavaScript development heavily uses Async/Await.

## Learning Objectives (recorded)

- Understand async functions
- Understand the await keyword
- Understand how Async/Await works with Promises
- Handle errors using try...catch
- Write cleaner asynchronous code
- Understand execution flow
- Avoid common Async/Await mistakes

## Key Takeaways (recorded)

- Async/Await simplifies Promise-based code.
- async creates an asynchronous function.
- Async functions always return Promises.
- await pauses execution until a Promise settles.
- Async/Await makes asynchronous code easier to read.
- try...catch is commonly used for error handling.
- Async/Await is widely used in modern JavaScript applications.
- Understanding Async/Await is essential for working with APIs and modern frameworks.

