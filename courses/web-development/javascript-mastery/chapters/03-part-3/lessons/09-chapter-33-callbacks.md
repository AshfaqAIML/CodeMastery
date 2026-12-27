---
lesson_id: JAVASCRIPT-MASTERY-CH03-L09
title: "Callbacks"
chapter_id: JAVASCRIPT-MASTERY-CH03
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "callback,callback-function,synchronous-callback,asynchronous-callback,event-handler,settimeout,callback-hell,function-reference,anonymous-function,arrow-function"
original_slug: "chapter-33-callbacks"
---

**Summary.** In the previous chapter, we learned about: Higher Order Functions We learned that functions can: Be Stored In VariablesBe Passed As ArgumentsBe Returned From Functions Now we will learn one of the most important applications of Higher Order Functions:…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand callbacks
- Understand synchronous callbacks
- Understand asynchronous callbacks
- Understand callback execution flow
- Use callbacks in real applications
- Avoid callback-related mistakes

---

# Callbacks

## Chapter Introduction

In the previous chapter, we learned about:

Higher Order Functions

We learned that functions can:

Be Stored In VariablesBe Passed As ArgumentsBe Returned From Functions

Now we will learn one of the most important applications of Higher Order Functions:

Callbacks are everywhere in JavaScript.

They are used in:

Event HandlingTimersAPI CallsPromisesAsync/AwaitReactNode.js

Understanding callbacks is essential before learning asynchronous JavaScript.

## Learning Objectives

## Why Callbacks Exist

### Imagine you have a function:

```js
function greet() { console.log("Hello");}
```

### Now imagine another function wants to decide:

### What Action Should Be Performed

Instead of hardcoding the action, we can pass a function.

### That passed function is called a:

### Callback Function

## What Is a Callback?

### Simple definition:

A Callback Is A Function Passed As An ArgumentTo Another Function.

## Visual Diagram

### Function A↓Receives Function B↓Function B Executes Later↓Callback

## Real-Life Analogy

Imagine ordering food in a restaurant.

### You tell the waiter:

### When My Food Is Ready↓Call Me

The waiter does not call immediately.

The waiter calls later when the task is completed.

### Similarly:

### Callback↓Executed Later

## First Callback Example

```js
function greet() { console.log("Hello");}function execute(callback) { callback();}execute(greet);
```

## Output

### Hello

## Why Is greet a Callback?

### Because:

### greet↓Passed To Another Function↓Executed Later

## Visual Diagram

### greet↓Passed To execute()↓Stored As callback↓callback()↓Hello

## Line-by-Line Explanation

```js
function greet() { console.log("Hello");}
```

Creates a function.

```js
function execute(callback) { callback();}
```

Receives a function.

```js
execute(greet);
```

Passes greet as an argument.

```js
callback();
```

Executes greet().

## Callback Flow

### Create Function↓Pass Function↓Receive Function↓Execute Function↓Output Produced

## Anonymous Callback Functions

Callbacks are often anonymous.

### Example:

```js
execute(function(){ console.log("Hello");});
```

### Output:

### Hello

## Arrow Function Callback

### Modern JavaScript frequently uses:

```js
execute(() => { console.log("Hello");});
```

This is very common in React applications.

## Why Callbacks Are Useful

### Without callbacks:

### Function Behavior Fixed

### With callbacks:

### Function Behavior Flexible

## Example

### Without callback:

```js
function showGreeting() { console.log("Hello");}
```

### Always displays:

### Hello

### With callback:

```js
function execute(action){ action();}
```

Can perform different actions.

### Example:

```js
execute(function(){ console.log("Good Morning");});
```

### Output:

### Good Morning

## Synchronous Callbacks

### Callbacks can be:

### SynchronousorAsynchronous

## What Is a Synchronous Callback?

A callback that executes immediately.

## Example

```js
function greet(){ console.log("Hello");}function execute(callback){ callback();}execute(greet);
```

### Output:

### Hello

The callback runs immediately.

## Visual Diagram

### execute()↓callback()↓Immediate Execution↓Output

## Array Methods Use Synchronous Callbacks

### Example:

```js
let numbers = [1,2,3];numbers.forEach(function(num){ console.log(num);});
```

### Output:

### 123

## Why?

### Because:

### forEach()↓Immediately Executes Callback

for every element.

## Visual Diagram

### → callback()2 → callback()3 → callback()

## Asynchronous Callbacks

Now let's look at a different type.

## What Is an Asynchronous Callback?

An asynchronous callback executes later.

Not immediately.

## Example — setTimeout()

```js
setTimeout(function(){ console.log("Hello");}, 3000);
```

## What Happens?

### Program Starts↓Wait 3 Seconds↓Execute Callback↓Display Hello

## Output

### After 3 seconds:

### Hello

## Visual Diagram

### setTimeout()↓Store Callback↓Wait↓Execute Callback Later

## Another Example

```js
console.log("Start");setTimeout(function(){ console.log("Middle");}, 2000);console.log("End");
```

## Predict The Output

### Many beginners expect:

### StartMiddleEnd

Wrong.

## Actual Output

### StartEndMiddle

## Why?

### Because:

### setTimeout Callback↓Scheduled↓Runs Later

## Execution Flow

### Display Start↓Register Callback↓Display End↓Wait 2 Seconds↓Display Middle

## Real-Life Analogy

Imagine ordering pizza.

### Order Pizza↓Continue Watching TV↓Pizza Arrives Later↓Receive Pizza

You do not stop everything and wait.

### Similarly:

### JavaScript Continues Running↓Callback Executes Later

## Event Handlers Use Callbacks

### Example:

```js
button.addEventListener( "click", function(){ console.log("Clicked"); });
```

## Why?

### Because:

### Callback Waits↓User Clicks↓Callback Executes

## Visual Diagram

### Register Callback↓Wait For Click↓Click Happens↓Run Callback

## Multiple Callbacks

### Example:

```js
function execute(first, second){ first(); second();}
```

### Usage:

```js
execute( function(){ console.log("One"); }, function(){ console.log("Two"); });
```

### Output:

### OneTwo

## Callback Hell

A famous JavaScript problem.

## What Is Callback Hell?

Deeply nested callbacks.

### Example:

```js
first(function(){ second(function(){ third(function(){ fourth(function(){ }); }); });});
```

## Visual Diagram

### first() ↓second() ↓third() ↓fourth()

## Problems

### Hard To ReadHard To DebugHard To Maintain

## Why Promises Were Introduced

### Promises help solve:

### Callback Hell

which we will learn in the next chapter.

## Internal Working

### Example:

```js
setTimeout(function(){ console.log("Hello");}, 3000);
```

### Process:

Register Callback↓Wait 3 Seconds↓Move Callback To Call Stack↓Execute Callback↓Display Hello

## Common Beginner Mistakes

## Mistake 1

### Executing Instead Of Passing

### Wrong:

```js
execute(greet());
```

### Correct:

```js
execute(greet);
```

## Mistake 2

### Expecting Asynchronous Callbacks To Run Immediately

### Wrong expectation:

### StartMiddleEnd

### Actual:

### StartEndMiddle

## Mistake 3

### Creating Deep Callback Nesting

### Results in:

### Callback Hell

## Mistake 4

### Confusing Callback With Return Value

Callbacks are functions passed to another function.

A return value is different.

## Best Practices

✓ Use meaningful callback names.

✓ Prefer arrow functions when appropriate.

✓ Avoid deep nesting.

✓ Keep callbacks small.

✓ Use Promises for complex asynchronous code.

✓ Understand synchronous and asynchronous behavior.

## Mini Exercise

- What is a callback?

- What is a synchronous callback?

- What is an asynchronous callback?

- What is callback hell?

- Why are callbacks useful?

## Challenge Exercise

### Predict the output:

```js
console.log("A");setTimeout(function(){ console.log("B");}, 1000);console.log("C");
```

## Real-World Scenario

### Callbacks are used in:

Button Click EventsForm SubmissionsAPI RequestsDatabase OperationsTimersAnimations

Almost every JavaScript application uses callbacks.

## Debugging Section

### Problem:

```js
execute(show());
```

Unexpected execution.

### Reason:

### show()↓Runs Immediately

### Solution:

```js
execute(show);
```

Pass the function reference instead.

## Interview Preparation

### Beginner Questions

- What is a callback?

- Why are callbacks used?

- What is a synchronous callback?

- What is an asynchronous callback?

- What is callback hell?

- Why does setTimeout use callbacks?

- Why do event handlers use callbacks?

- What is the difference between a callback and a return value?

- Why are callbacks important?

- How do Promises improve callback-based code?

## Chapter Summary

## Key Terms

## Revision Notes

- Callbacks are functions passed as arguments.

- Synchronous callbacks run immediately.

- Asynchronous callbacks run later.

- Event handlers and timers use callbacks.

- Deep nesting creates callback hell.

- Understanding callbacks is essential before learning Promises and Async/Await.

- Modern JavaScript relies heavily on callback patterns.

## Key Takeaways (recorded)

- A callback is a function passed to another function.
- Callbacks allow flexible and reusable code.
- Synchronous callbacks execute immediately.
- Asynchronous callbacks execute later.
- setTimeout() uses asynchronous callbacks.
- Event handlers rely heavily on callbacks.
- Deeply nested callbacks create callback hell.
- Promises were introduced to improve callback-based asynchronous code.

