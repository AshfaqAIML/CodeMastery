---
lesson_id: JAVASCRIPT-MASTERY-CH03-L10
title: "Promises"
chapter_id: JAVASCRIPT-MASTERY-CH03
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "promise,pending,fulfilled,rejected,resolve,reject,then,catch,finally,promise-chaining"
original_slug: "chapter-34-promises"
---

**Summary.** In the previous chapter, we learned about: Callbacks Callbacks allow functions to execute later. Example: Callbacks are useful, but when applications become larger, they can create a problem called: Callback Hell Example: This code becomes: Difficult To…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Promises
- Understand Promise States
- Use then()
- Use catch()
- Use finally()
- Understand asynchronous workflows
- Avoid callback hell
- Handle errors properly

---

# Promises

## Chapter Introduction

In the previous chapter, we learned about:

Callbacks

Callbacks allow functions to execute later.

Example:

```js
setTimeout(function(){ console.log("Hello");}, 2000);
```

Callbacks are useful, but when applications become larger, they can create a problem called:

Callback Hell

Example:

```js
login(function(){ getUser(function(){ getOrders(function(){ processPayment(function(){ sendEmail(function(){ }); }); }); });});
```

This code becomes:

Difficult To ReadDifficult To MaintainDifficult To Debug

To solve these problems, JavaScript introduced:

Promises make asynchronous code cleaner, more readable, and easier to manage.

Today, Promises are used everywhere:

API CallsDatabase OperationsFile HandlingAuthenticationModern FrameworksReact Applications

## Learning Objectives

## Why Promises Exist

Imagine ordering food online.

### After placing an order:

### You Don't Receive Food Immediately

### Instead:

### Order Placed↓Wait↓Food Arrives

### During the waiting period:

### Result Is Not Yet Available

A Promise works similarly.

### A Promise represents:

### A Value That Will Be Available In The Future

## What Is a Promise?

### Simple definition:

A Promise Is An Object That RepresentsThe Eventual Completion Or FailureOf An Asynchronous Operation.

### Beginner-friendly definition:

A Promise Is A PlaceholderFor A Future Result.

## Visual Diagram

### Start Task↓Waiting↓Success OR Failure↓Result Returned

## Real-Life Analogy

Imagine ordering a mobile phone online.

### Immediately after ordering:

### You Do Not Have The Phone

### Instead:

### Promise Received

### The promise says:

### Phone Will Arrive Later

### Possible outcomes:

### Delivered SuccessfullyORDelivery Failed

Exactly like JavaScript Promises.

## Promise States

Every Promise has a state.

There are three states.

### PendingFulfilledRejected

## State 1 — Pending

When the task has started but is not finished.

### Task Running↓Waiting

## Visual Diagram

### Promise Created↓Pending

## State 2 — Fulfilled

The task completed successfully.

### Task Completed↓Success

## Visual Diagram

### Pending↓Fulfilled↓Result Available

## State 3 — Rejected

The task failed.

### Task Failed↓Error Occurred

## Visual Diagram

### Pending↓Rejected↓Error Returned

## Complete Promise Lifecycle

### Promise Created↓Pending↓Success → FulfilledORFailure → Rejected

## Creating a Promise

### Syntax:

```js
let promise = new Promise( function(resolve, reject){ });
```

## Understanding the Syntax

### new Promise(...)

Creates a Promise.

### resolve()

Indicates success.

### reject()

Indicates failure.

## First Promise Example

```js
let promise = new Promise( function(resolve, reject){ resolve("Success"); });
```

## What Happens?

### Promise Created↓resolve() Called↓Promise Fulfilled↓Result = "Success"

## Visual Diagram

### Promise↓Pending↓resolve()↓Fulfilled

## Using then()

### When a Promise succeeds:

### .then()

handles the result.

## Example

```js
let promise = new Promise( function(resolve, reject){ resolve("Data Loaded"); });promise.then(function(result){ console.log(result);});
```

## Output

### Data Loaded

## Execution Flow

### Create Promise↓resolve()↓Promise Fulfilled↓then() Executes↓Display Result

## Understanding then()

### Purpose:

### Run Code After Success

## Syntax

```js
promise.then(function(result){});
```

## result

### Contains the value passed to:

### resolve(...)

## Example

```js
resolve("Hello");
```

### becomes:

```js
then(function(result){ console.log(result);});
```

### Output:

### Hello

## Using reject()

Sometimes tasks fail.

### Example:

```js
let promise = new Promise( function(resolve, reject){ reject("Something Went Wrong"); });
```

## What Happens?

### Promise Created↓reject()↓Promise Rejected

## Handling Errors with catch()

### .catch()

handles rejected Promises.

## Example

```js
let promise = new Promise( function(resolve, reject){ reject("Error"); });promise.catch(function(error){ console.log(error);});
```

## Output

### Error

## Visual Diagram

### Promise↓reject()↓Rejected↓catch()↓Display Error

## Why catch() Is Important

### Without error handling:

### Application May Crash

### With catch():

### Error Managed Gracefully

## Success and Failure Together

### Example:

```js
let promise = new Promise( function(resolve, reject){ resolve("Success"); });promise.then(function(result){ console.log(result);}).catch(function(error){ console.log(error);});
```

## Output

### Success

## If Rejected

```js
reject("Failed");
```

### Output:

### Failed

### through:

### catch()

## Using finally()

### Sometimes code should run:

### Regardless Of Success Or Failure

### For this JavaScript provides:

### finally()

## Example

```js
let promise = new Promise( function(resolve, reject){ resolve("Done"); });promise.then(function(result){ console.log(result);}).finally(function(){ console.log("Finished");});
```

## Output

### DoneFinished

## Why finally() Exists

### Useful for:

Hide Loading SpinnerClose Database ConnectionCleanup ResourcesStop Loading Animation

## Visual Diagram

### Promise↓Success OR Failure↓finally()↓Cleanup

## Practical Example

### Simulating Data Download

```js
let download = new Promise( function(resolve){ setTimeout(function(){ resolve("File Downloaded"); }, 3000); });
```

## Handling Result

```js
download.then(function(result){ console.log(result);});
```

## Output After 3 Seconds

### File Downloaded

## Execution Flow

### Create Promise↓Pending↓Wait 3 Seconds↓resolve()↓Fulfilled↓then()↓Display Result

## Chaining Promises

Promises can be chained.

### Example:

```js
Promise.resolve(10).then(function(num){ return num * 2;}).then(function(result){ console.log(result);});
```

## Output

### 20

## Visual Diagram

### 10↓Multiply By 2↓20↓Display

## Why Promise Chaining Is Useful

### Instead of:

### Callback Inside CallbackInside CallbackInside Callback

### we can write:

### Step 1↓Step 2↓Step 3↓Step 4

much more clearly.

## Callback Hell vs Promises

### Callback Hell:

```js
login(function(){ getUser(function(){ getOrders(function(){ }); });});
```

### Promise Style:

```js
login().then(getUser).then(getOrders).catch(handleError);
```

## Comparison

### Callbacks↓Nested↓Harder To Read

### Promises↓Linear↓Easier To Read

## Internal Working

### Example:

```js
resolve("Data");
```

### Process:

### Promise Created↓Pending↓resolve()↓Fulfilled↓Store Data↓then()↓Use Data

## Common Beginner Mistakes

## Mistake 1

### Forgetting catch()

### Wrong:

```js
promise.then(...);
```

Errors may go unhandled.

### Correct:

```js
promise.then(...).catch(...);
```

## Mistake 2

### Confusing Pending with Failure

### Pending means:

### Still Waiting

Not failed.

## Mistake 3

### Calling resolve() and reject() Together

### Wrong:

```js
resolve("Success");reject("Error");
```

Only the first one matters.

## Mistake 4

### Ignoring finally()

finally() is useful for cleanup tasks.

## Best Practices

✓ Always handle errors using catch().

✓ Use meaningful error messages.

✓ Use finally() for cleanup.

✓ Prefer Promise chaining over callback nesting.

✓ Keep then() blocks focused.

✓ Learn Promises before Async/Await.

## Mini Exercise

- What is a Promise?

- Why were Promises introduced?

- What are the three Promise states?

- What does then() do?

- What does catch() do?

## Challenge Exercise

### Predict the output:

```js
let promise = new Promise( function(resolve){ resolve("JavaScript"); });promise.then(function(result){ console.log(result);});
```

## Real-World Scenario

### When a user logs into a website:

### Send Login Request↓Wait For Server↓Receive Response↓Show Dashboard

Promises help manage this workflow cleanly.

## Debugging Section

### Problem:

```js
let promise = new Promise( function(resolve,reject){ reject("Error"); });
```

No catch() exists.

### Result:

### Unhandled Promise Rejection

### Solution:

```js
promise.catch(function(error){ console.log(error);});
```

## Interview Preparation

### Beginner Questions

- What is a Promise?

- Why do Promises exist?

- What are the three Promise states?

- What does resolve() do?

- What does reject() do?

- What is then()?

- What is catch()?

- What is finally()?

- Why are Promises better than callback hell?

- What is Promise chaining?

## Chapter Summary

## Key Terms

## Revision Notes

- Promises represent future values.

- Pending means the operation is still running.

- Fulfilled means success.

- Rejected means failure.

- then() handles successful outcomes.

- catch() handles errors.

- finally() performs cleanup tasks.

- Promises improve asynchronous code structure and readability.

## Key Takeaways (recorded)

- A Promise represents a future result.
- Every Promise starts in the Pending state.
- A Promise can become Fulfilled or Rejected.
- then() handles successful results.
- catch() handles errors.
- finally() runs regardless of success or failure.
- Promises make asynchronous code easier to read.
- Promise chaining helps avoid callback hell.

