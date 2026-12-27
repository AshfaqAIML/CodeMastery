---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L04
title: "DEBUGGING TECHNIQUES"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-28-debugging-techniques"
---

**Summary.** Debugging is the process of finding and fixing errors in a program. Every developer spends a significant amount of time debugging code. Good debugging skills help in: Identifying errors quickly Understanding program behavior Writing better code
**Prerequisites.** None recorded.

---

# DEBUGGING TECHNIQUES

## Introduction

Debugging is the process of finding and fixing errors in a program. Every developer spends a significant amount of time debugging code.

Good debugging skills help in:

Identifying errors quickly

Understanding program behavior

Writing better code

## Types of Bugs

- Syntax Errors

- Runtime Errors

- Logical Errors

## Using console.log()

The most basic debugging method.

```js
let x = 10;console.log(x);
```

### Debugging Example

```js
let a = 5;let b = 10;console.log("a:", a);console.log("b:", b);console.log("sum:", a + b);
```

## Console Methods

```js
console.log()
```

```js
console.log("Message");
```

```js
console.error()
```

```js
console.error("Error message");
```

```js
console.warn()
```

```js
console.warn("Warning message");
```

```js
console.table()
```

```js
let users = [ { name: "Ali", age: 25 }, { name: "Sara", age: 30 }];console.table(users);
```

## Using Breakpoints

### Steps:

- Open DevTools (F12)

- Go to Sources tab

- Click on line number

- Code pauses at that line

## Step-by-Step Execution

- Step Over → next line

- Step Into → inside function

- Step Out → exit function

## Using debugger Keyword

```js
let x = 10;debugger;x += 5;console.log(x);
```

### Explanation:

Execution pauses at debugger line.

## Inspecting Variables

### While paused:

- Hover over variables

- Check values

- Modify values

## Network Debugging

- Go to Network tab

- Check API requests

- Inspect response

## Debugging DOM Issues

### Common checks:

```js
console.log(document.getElementById("id"));
```

### If null → element not found

## Debugging Events

```js
button.addEventListener("click", function() { console.log("Clicked");});
```

## Debugging Async Code

```js
async function test() { console.log("Start"); let data = await fetch("url"); console.log(data); console.log("End");}
```

## Real-World Example

```js
function calculateTotal(price, quantity) { console.log("Price:", price); console.log("Quantity:", quantity); let total = price * quantity; console.log("Total:", total); return total;}calculateTotal(100, 2);
```

## Debugging Strategies

- Check error message carefully

- Use console logs at key points

- Break problem into small parts

- Test with simple inputs

- Verify assumptions

## Common Mistakes

- Ignoring console errors

- Not checking null values

- Misplacing console.log

- Debugging without understanding flow

- Not using DevTools properly

## Interview Questions

- What is debugging?

- How do you debug JavaScript code?

- What is breakpoint?

- What is debugger keyword?

- How to debug API calls?

- What are console methods?

## Practice Exercises

- Use console.log to debug

- Add breakpoint and inspect values

- Use debugger keyword

- Debug DOM selection issue

- Debug API response

## Mini Practice Task

### Create program:

- Write function with bug

- Use console to find error

## Challenge Task

### Create app:

- Fetch API data

- Add intentional error

- Debug and fix it

