---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04-L03
title: "Chapter 25 — Changing Content"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "dom-manipulation,textcontent,innerhtml,ui,dynamic-content,html-parsing,dom-update,content-replacement,text-node"
original_slug: "chapter-25-changing-content"
---

**Summary.** In the previous chapter, we learned how to select elements from the DOM.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Change webpage text
- Understand textContent
- Understand innerHTML
- Update user interfaces dynamically
- Understand differences between textContent and innerHTML
- Build dynamic webpages
- Avoid common mistakes

---

# Chapter 25 — Changing Content

# Chapter Introduction

In the previous chapter, we learned how to select elements from the DOM.

Example:

- <h1 id="title">

- Welcome

- </h1>

JavaScript:

```js
let heading = document.getElementById("title");
```

Now JavaScript knows which element we want to work with.

The next step is:

Changing Content

Modern websites constantly update content.

Examples:

- Login Messages

- Shopping Cart Totals

- Notifications

- Weather Information

- Social Media Posts

All of these require changing content dynamically.

In this chapter, we will learn how JavaScript updates webpage content using:

- textContent

- innerHTML

# Why Changing Content Matters

Imagine a webpage:

- <h1 id="title">

- Welcome

- </h1>

After a user logs in:

```text
Welcome

↓

Welcome Kamraan
```

The webpage must update automatically.

Without JavaScript:

Content Remains Static

With JavaScript:

Content Becomes Dynamic

# Visual Diagram

```text
User Action

↓

JavaScript

↓

Update DOM

↓

New Content Appears
```

# textContent

One of the simplest ways to change content.

# What Is textContent?

textContent gets or changes the text inside an element.

# Syntax

element.textContent

# Example

HTML:

- <h1 id="title">

- Welcome

- </h1>

JavaScript:

```js
let heading = document.getElementById("title");

console.log(heading.textContent);
```

**Output:**

```text
Welcome
```

# Visual Diagram

```text
h1 Element

↓

textContent

↓

Welcome
```

# Changing Text

Example:

```js
let heading = document.getElementById("title");

heading.textContent = "Hello Kamraan";
```

# Before

- <h1>

- Welcome

- </h1>

# After

- <h1>

- Hello Kamraan

- </h1>

# Execution Flow

```text
Select Element

↓

Change textContent

↓

DOM Updated

↓

UI Updated
```

# Real-Life Analogy

Imagine a nameplate:

Welcome

Replacing the text:

Hello Kamraan

The plate remains.

Only the text changes.

# Another Example

HTML:

- <p id="message">

- Loading...

- </p>

JavaScript:

```js
let message = document.getElementById("message");

message.textContent = "Data Loaded Successfully";
```

**Output:**

```text
Data Loaded Successfully
```

# Reading Text

textContent can also retrieve text.

Example:

```js
let heading = document.getElementById("title");

console.log(heading.textContent);
```

**Output:**

```text
Welcome
```

# innerHTML

Another important DOM property.

# What Is innerHTML?

innerHTML gets or changes HTML content inside an element.

Unlike textContent, it understands HTML tags.

# Syntax

element.innerHTML

# Example

HTML:

- <div id="box">

- Hello

- </div>

JavaScript:

```js
let box = document.getElementById("box");

console.log(box.innerHTML);
```

**Output:**

```text
Hello
```

# Changing Content

```js
box.innerHTML = "<h2>Welcome</h2>";
```

**Result:**

```text
<div id="box">

    <h2>Welcome</h2>

</div>
```

# Visual Diagram

```text
innerHTML

↓

Reads HTML

↓

Creates Elements

↓

Displays Content
```

# Difference Between textContent and innerHTML

This is very important.

# Example Using textContent

```js
box.textContent = "<h2>Welcome</h2>";
```

**Output:**

```text
<h2>Welcome</h2>
```

Displayed as plain text.

# Example Using innerHTML

```js
box.innerHTML = "<h2>Welcome</h2>";
```

**Output:**

```text
Welcome
```

Displayed as a heading.

# Visual Comparison

```text
textContent

↓

Treats HTML As Text
innerHTML

↓

Treats HTML As HTML
```

# Example

HTML:

<div id="content"></div>

JavaScript:

```js
let content = document.getElementById("content");

content.innerHTML = `
<h2>Welcome</h2>

<p>Hello Kamraan</p>
`;
```

**Result:**

```text
<h2>Welcome</h2>

<p>Hello Kamraan</p>
```

# Updating User Interfaces (UI)

Modern websites constantly update the UI.

UI means:

User Interface

Everything users see.

Examples:

- Buttons

- Headings

- Forms

- Images

- Cards

# Example

HTML:

- <p id="count">

- 0

- </p>

JavaScript:

```js
let count = document.getElementById("count");

count.textContent = "1";
```

**Result:**

```text
1
```

UI updated.

# Counter Example

HTML:

- <p id="counter">

- 0

- </p>

JavaScript:

```js
let counter = document.getElementById("counter");

counter.textContent = 10;
```

**Output:**

```text
10
```

# Dynamic Welcome Message

HTML:

- <h1 id="welcome">

- Guest

- </h1>

JavaScript:

```js
let username = "Kamraan";

document.getElementById("welcome").textContent =
`Welcome ${username}`;
```

**Output:**

```text
Welcome Kamraan
```

# Practical Example

Shopping Cart

HTML:

- <p id="total">

- ₹0

- </p>

JavaScript:

```js
let total = document.getElementById("total");

total.textContent = "₹5000";
```

**Output:**

```text
₹5000
```

# Real-World Example

Weather App

Before API Response:

Loading...

After API Response:

Temperature: 25°C

JavaScript updates the content dynamically.

# Internal Working

Example:

```js
heading.textContent = "Hello";
```

Process:

```text
Select Element

↓

Find Text Node

↓

Replace Text

↓

Update DOM

↓

Update Screen
```

# Internal Working of innerHTML

Example:

```js
box.innerHTML = "<h2>Welcome</h2>";
```

Process:

```text
Receive HTML String

↓

Parse HTML

↓

Create DOM Nodes

↓

Insert Into DOM

↓

Render Content
```

# Common Beginner Mistakes

## Mistake 1

Using innerHTML When Only Text Is Needed

Wrong:

```js
heading.innerHTML = "Welcome";
```

Better:

```js
heading.textContent = "Welcome";
```

## Mistake 2

Expecting textContent To Render HTML

Wrong:

```js
box.textContent = "<h1>Hello</h1>";
```

**Output:**

```text
<h1>Hello</h1>
```

Not a heading.

Correct:

```js
box.innerHTML = "<h1>Hello</h1>";
```

## Mistake 3

Misspelling Property Names

Wrong:

textcontent

Correct:

textContent

## Mistake 4

Forgetting Element Selection

Wrong:

```js
title.textContent = "Hello";
```

Without defining:

title

Correct:

```js
let title = document.getElementById("title");

title.textContent = "Hello";
```

# Best Practices

✓ Use textContent when working with plain text.

✓ Use innerHTML only when HTML is required.

✓ Prefer textContent for better performance.

✓ Keep UI updates simple.

✓ Always select elements before modifying them.

✓ Test updates using browser DevTools.

# Mini Exercise

- What is textContent?

- What is innerHTML?

- Which property treats content as text?

- Which property treats content as HTML?

- What does UI stand for?

# Challenge Exercise

Create:

- <h1 id="title">

- Welcome

- </h1>

- <div id="content">

- </div>

Use JavaScript to:

- Change Heading

- Add New HTML Content

- Display Your Name

# Real-World Scenario

An e-commerce website updates:

- Product Count

- Cart Total

- Order Status

- Notifications

using textContent and innerHTML.

Without content updates, websites would appear static and outdated.

# Debugging Section

Problem:

```js
box.textContent = "<h1>Hello</h1>";
```

**Output:**

```text
<h1>Hello</h1>
```

Reason:

```text
textContent

↓

Treats Everything As Text
```

Solution:

```js
box.innerHTML = "<h1>Hello</h1>";
```

**Output:**

```text
Hello
```

displayed as a heading.

# Interview Preparation

### Beginner Questions

- What is textContent?

- What is innerHTML?

- What is the difference between them?

- When should textContent be used?

- When should innerHTML be used?

- How does JavaScript update webpage content?

- What is UI?

- Why is DOM manipulation important?

- Can textContent read text?

- Can innerHTML create HTML elements?

- textContent reads and changes text.

- innerHTML reads and changes HTML.

- textContent treats content as plain text.

- innerHTML parses HTML tags.

- JavaScript uses these properties to update webpages.

- Dynamic websites rely heavily on content updates.

- UI changes are achieved through DOM manipulation.

- Choosing the correct property improves performance and maintainability.

# Key Terms

- DOM Manipulation

- textContent

- innerHTML

- UI

- Dynamic Content

- HTML Parsing

- DOM Update

- Content Replacement

- Text Node

# Revision Notes

- Use textContent for plain text.

- Use innerHTML for HTML content.

- textContent is generally safer and faster.

- innerHTML creates HTML elements from strings.

- Both are used to update webpages dynamically.

- Modern web applications constantly update content.

# MCQs

### 1. Which property changes plain text?

A. innerHTML

B. textContent

C. style

D. value

Answer: B

### 2. Which property understands HTML tags?

A. textContent

B. value

C. innerHTML

D. className

Answer: C

### 3. UI stands for:

A. User Interface

B. Universal Interface

C. User Integration

D. Unified Internet

Answer: A

### 4. Which displays HTML as text?

A. innerHTML

B. textContent

C. style

D. appendChild

Answer: B

### 5. Which can create HTML elements from strings?

A. textContent

B. value

C. innerHTML

D. id

Answer: C

# Coding Exercises

### Exercise 1

Change heading text.

```js
let heading = document.getElementById("title");

heading.textContent = "Hello";

### Exercise 2
```

Read text from an element.

```js
console.log(heading.textContent);

### Exercise 3
```

Insert HTML.

```js
box.innerHTML = "<h2>Welcome</h2>";

### Exercise 4
```

Update a paragraph dynamically.

```js
message.textContent = "Updated";
```

# Challenge Problems

### Problem 1

Create a dynamic welcome message.

### Problem 2

Build a simple notification updater.

### Problem 3

Create a content card using innerHTML.

# Solutions

### Problem 1

```js
let username = "Kamraan";

document.getElementById("welcome").textContent =
`Welcome ${username}`;

### Problem 2
document.getElementById("notification").textContent =
"New Message Received";

### Problem 3
document.getElementById("card").innerHTML = `
<h2>JavaScript</h2>
<p>Learning DOM Manipulation</p>
`;
```

## Learning Objectives (recorded)

- Change webpage text
- Understand textContent
- Understand innerHTML
- Update user interfaces dynamically
- Understand differences between textContent and innerHTML
- Build dynamic webpages
- Avoid common mistakes

## Key Takeaways (recorded)

- textContent reads and changes text.
- innerHTML reads and changes HTML.
- textContent treats content as plain text.
- innerHTML parses HTML tags.
- JavaScript uses these properties to update webpages.
- Dynamic websites rely heavily on content updates.
- UI changes are achieved through DOM manipulation.
- Choosing the correct property improves performance and maintainability.

## Self-Assessment (recorded)

- Which property changes plain text?
- Which property understands HTML tags?
- UI stands for:
- Which displays HTML as text?
- Which can create HTML elements from strings?

