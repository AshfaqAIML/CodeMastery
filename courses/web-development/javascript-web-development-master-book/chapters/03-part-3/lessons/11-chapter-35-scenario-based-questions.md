---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L11
title: "SCENARIO-BASED QUESTIONS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-35-scenario-based-questions"
---

**Summary.** Scenario-based questions test your practical understanding of JavaScript. Instead of theory, you are given real-world situations and asked how you would solve them. These questions are commonly asked in interviews to evaluate: Problem-solving ability…
**Prerequisites.** None recorded.

---

# SCENARIO-BASED QUESTIONS

## Introduction

Scenario-based questions test your practical understanding of JavaScript. Instead of theory, you are given real-world situations and asked how you would solve them.

These questions are commonly asked in interviews to evaluate:

Problem-solving ability

Real-world thinking

Code design skills

## Scenario 1: Form Not Submitting Correctly

### Problem

Form reloads page and data is not processed.

### Solution

```js
form.addEventListener("submit", function(event) { event.preventDefault(); console.log("Form handled");});
```

### Explanation

preventDefault() stops page reload and allows custom handling.

## Scenario 2: API Not Returning Data

### Problem

Data is not showing after API call.

### Solution

```js
async function fetchData() { try { let response = await fetch("url"); if (!response.ok) { throw new Error("API error"); } let data = await response.json(); console.log(data); } catch (error) { console.log(error.message); }}
```

### Explanation

Check response.ok and handle errors properly.

## Scenario 3: Button Click Not Working

### Problem

Click event is not triggered.

### Solution

```js
document.getElementById("btn").addEventListener("click", function() { console.log("Clicked");});
```

### Possible Causes

- Wrong ID

- Script loaded before DOM

- Event not attached

## Scenario 4: Slow Performance in Large List

### Problem

Rendering many elements slows down page.

### Solution

- Use document fragment

- Minimize DOM updates

```js
let fragment = document.createDocumentFragment();for (let i = 0; i < 1000; i++) { let li = document.createElement("li"); li.innerText = i; fragment.appendChild(li);}list.appendChild(fragment);
```

## Scenario 5: Duplicate Items in Array

### Problem

Array contains duplicate values.

### Solution

```js
let unique = [...new Set(arr)];
```

## Scenario 6: Data Lost After Page Reload

### Problem

User data disappears after refresh.

### Solution

### Use localStorage:

```js
localStorage.setItem("data", JSON.stringify(data));
```

## Scenario 7: Infinite Loop Issue

### Problem

Loop runs endlessly.

### Solution

### Check condition:

```js
while (i < 10) { i++;}
```

## Scenario 8: Cannot Access Variable Outside Function

### Problem

Variable not accessible.

### Solution

### Use proper scope:

```js
function test() { let x = 10; return x;}let result = test();console.log(result);
```

## Scenario 9: Handling Multiple Click Events

### Problem

Many elements need same event.

### Solution (Event Delegation)

```js
document.getElementById("list").addEventListener("click", function(e) { console.log(e.target.innerText);});
```

## Scenario 10: Form Validation Fails

### Problem

Invalid data is submitted.

### Solution

```js
if (input.value === "") { alert("Required");}
```

## Scenario 11: Incorrect Output in Async Code

### Problem

```js
console.log("Start");setTimeout(() => console.log("Async"), 0);console.log("End");
```

### Output

### Start

### End

### Async

### Explanation

Async code executes after synchronous code due to event loop.

## Scenario 12: Need to Clone Object

### Problem

Object changes affect original.

### Solution

```js
let copy = { ...original };
```

## Scenario 13: Sorting Not Working Properly

### Problem

```js
[10, 2, 5].sort();
```

### Output

### [10, 2, 5]

### Solution

```js
[10, 2, 5].sort((a, b) => a - b);
```

## Scenario 14: Cannot Handle API Errors

### Solution

### Use try-catch:

```js
try { let data = await fetch(url);} catch (e) { console.log(e);}
```

## Scenario 15: Need to Delay Execution

### Solution

```js
setTimeout(() => { console.log("Delayed");}, 2000);
```

## Real-World Scenario

### Shopping Cart Issue

### Problem: Total price incorrect

### Solution:

```js
let total = cart.reduce((sum, item) => sum + item.price, 0);
```

## Common Mistakes

- Ignoring error handling

- Not understanding async flow

- Poor DOM manipulation

- Incorrect scope usage

- Inefficient loops

## Interview Questions

- How to debug real-world issues?

- How to optimize performance?

- How to handle async problems?

- How to manage large data?

- How to design scalable code?

## Practice Exercises

- Fix a broken form

- Debug API issue

- Optimize loop

- Handle duplicates

- Improve UI performance

## Mini Practice Task

### Solve:

- Prevent form reload

- Fix event issue

## Challenge Task

### Build system:

- API integration

- Error handling

- Data persistence

### END OF BOOK

