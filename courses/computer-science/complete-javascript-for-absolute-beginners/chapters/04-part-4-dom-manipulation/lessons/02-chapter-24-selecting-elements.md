---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04-L02
title: "Chapter 24 — Selecting Elements"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "dom-selection,selector,id,class,getelementbyid,getelementsbyclassname,queryselector,queryselectorall,htmlcollection,nodelist"
original_slug: "chapter-24-selecting-elements"
---

**Summary.** In the previous chapter, we learned that JavaScript interacts with webpages through the DOM.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Select HTML elements
- Use getElementById()
- Use getElementsByClassName()
- Use querySelector()
- Use querySelectorAll()
- Understand NodeLists and HTMLCollections
- Select multiple elements
- Avoid common mistakes

---

# Chapter 24 — Selecting Elements

# Chapter Introduction

In the previous chapter, we learned that JavaScript interacts with webpages through the DOM.

However, before JavaScript can change an element, it must first find that element.

Imagine a webpage containing:

- <h1 id="title">Welcome</h1>

- <p class="message">Hello World</p>

- <button>Click Me</button>

If JavaScript wants to change the heading:

```text
Welcome

↓

New Title
```

it must first locate the heading.

This process is called:

Selecting Elements

Element selection is one of the most important DOM skills.

Every DOM manipulation task begins with selecting an element.

# Why Selecting Elements Is Necessary

Suppose a webpage contains:

<h1 id="title">Welcome</h1>

To change the text:

```text
Welcome

↓

Hello Kamraan
```

JavaScript must first find:

<h1 id="title">

Without selecting elements:

```text
JavaScript

↓

Cannot Know

↓

Which Element To Modify
```

# Visual Diagram

```text
Webpage

↓

Find Element

↓

Store Element

↓

Modify Element
```

# The document Object

Most DOM operations start with:

document

Example:

document.title

Example:

document.body

Example:

document.getElementById()

The document object gives access to all HTML elements.

# getElementById()

One of the oldest and most commonly used methods.

# What Is an ID?

Example:

- <h1 id="title">

- Welcome

- </h1>

The value:

title

is the ID.

IDs should be unique.

Only one element should use a particular ID.

# Syntax

```js
document.getElementById("idName");
```

# Example

HTML:

- <h1 id="title">

- Welcome

- </h1>

JavaScript:

```js
let heading = document.getElementById("title");

console.log(heading);
```

**Output:**

```text
<h1 id="title">Welcome</h1>
```

# Visual Diagram

```text
HTML Element

↓

ID = title

↓

getElementById("title")

↓

Element Returned
```

# Understanding the Result

Example:

```js
let heading = document.getElementById("title");
```

Now:

```text
heading

↓

References h1 Element
```

JavaScript can use this variable to manipulate the element.

# Real-Life Analogy

Imagine a student ID card.

```text
Student ID

↓

Find Student
```

Similarly:

```text
Element ID

↓

Find Element
```

# getElementsByClassName()

Used when multiple elements share the same class.

# Example HTML

- <p class="message">First</p>

- <p class="message">Second</p>

- <p class="message">Third</p>

# Syntax

```js
document.getElementsByClassName("message");
```

# Example

```js
let messages = document.getElementsByClassName("message");

console.log(messages);
```

**Output:**

```text
HTMLCollection(3)
```

# Visual Diagram

```text
message

↓

Element 1

Element 2

Element 3

↓

Collection Returned
```

# Accessing Elements

Example:

```js
let messages = document.getElementsByClassName("message");

console.log(messages[0]);
```

**Output:**

```text
<p class="message">First</p>
```

# Why It Returns a Collection

Because many elements can share the same class.

Example:

```text
message

↓

3 Matching Elements
```

JavaScript returns all matches.

# querySelector()

Modern JavaScript developers frequently use:

querySelector()

It is powerful and flexible.

# What Does It Do?

Returns the first matching element.

# Syntax

```js
document.querySelector("selector");
```

# Selecting By ID

HTML:

- <h1 id="title">

- Welcome

- </h1>

JavaScript:

```js
let heading = document.querySelector("#title");
```

# Why # ?

In CSS:

# = ID Selector

# Visual Diagram

```text
#title

↓

Find ID

↓

Return Element
```

# Selecting By Class

HTML:

- <p class="message">

- Hello

- </p>

JavaScript:

```js
let message = document.querySelector(".message");
```

# Why . ?

In CSS:

. = Class Selector

# Visual Diagram

```text
.message

↓

Find Class

↓

Return First Match
```

# Selecting By Tag Name

Example:

<h1>Welcome</h1>

JavaScript:

```js
let heading = document.querySelector("h1");
```

**Output:**

```text
<h1>Welcome</h1>
```

# Why querySelector Is Popular

One method can select:

- ID

- Class

- Tag

- Complex Selectors

Very convenient.

# querySelectorAll()

Sometimes we need all matching elements.

For this purpose:

querySelectorAll()

is used.

# Syntax

```js
document.querySelectorAll("selector");
```

# Example

HTML:

- <p class="message">First</p>

- <p class="message">Second</p>

- <p class="message">Third</p>

JavaScript:

```js
let messages = document.querySelectorAll(".message");

console.log(messages);
```

**Output:**

```text
NodeList(3)
```

# Visual Diagram

```text
.message

↓

First

Second

Third

↓

NodeList Returned
```

# Accessing Elements

```js
console.log(messages[0]);
```

**Output:**

```text
<p class="message">First</p>
```

# Looping Through Results

Example:

```js
let messages = document.querySelectorAll(".message");

messages.forEach(function(item){

    console.log(item);

});
```

**Output:**

```text
All Paragraph Elements Displayed
```

# querySelector vs querySelectorAll

### querySelector

Returns:

First Match

Example:

```js
document.querySelector(".message");
```

Returns:

Only First Element

### querySelectorAll

Returns:

All Matches

Example:

```js
document.querySelectorAll(".message");
```

Returns:

All Matching Elements

# Visual Comparison

```text
querySelector

↓

First Match
querySelectorAll

↓

All Matches
```

# HTMLCollection vs NodeList

A common interview topic.

# getElementsByClassName()

Returns:

HTMLCollection

# querySelectorAll()

Returns:

NodeList

For beginners:

Remember:

Both Store Multiple Elements

More advanced differences can be learned later.

# Practical Example

HTML:

- <button id="btn">

- Click Me

- </button>

JavaScript:

```js
let button = document.getElementById("btn");

console.log(button);
```

**Output:**

```text
<button id="btn">Click Me</button>
```

# Real-World Example

Online Store

- <button class="buy-btn">

- Buy

- </button>

JavaScript:

```js
let buyButton = document.querySelector(".buy-btn");
```

The button can now be manipulated.

# Internal Working

Example:

```js
document.getElementById("title");
```

Process:

```text
Search DOM Tree

↓

Find Matching ID

↓

Return Element

↓

Store Reference
```

# Common Beginner Mistakes

## Mistake 1

Forgetting # With querySelector

Wrong:

```js
document.querySelector("title");
```

If selecting an ID.

Correct:

```js
document.querySelector("#title");
```

## Mistake 2

Forgetting . With querySelector

Wrong:

```js
document.querySelector("message");
```

Correct:

```js
document.querySelector(".message");
```

## Mistake 3

Expecting querySelectorAll To Return One Element

Wrong assumption:

```text
querySelectorAll

↓

Single Element
```

Reality:

```text
NodeList

↓

Multiple Elements
```

## Mistake 4

Using Wrong ID

HTML:

<h1 id="title"></h1>

JavaScript:

```js
document.getElementById("heading");
```

Returns:

null

because the ID does not exist.

# Best Practices

✓ Use IDs for unique elements.

✓ Use classes for groups of elements.

✓ Prefer querySelector for flexibility.

✓ Use querySelectorAll when multiple elements are needed.

✓ Use meaningful IDs and class names.

✓ Verify selectors carefully.

# Mini Exercise

- What is element selection?

- What does getElementById return?

- What does querySelector return?

- What does querySelectorAll return?

- What is the difference between IDs and classes?

# Challenge Exercise

Create:

- <h1 id="title">Welcome</h1>

- <p class="message">One</p>

- <p class="message">Two</p>

Use:

- getElementById()

- querySelector()

- querySelectorAll()

to select these elements.

# Real-World Scenario

A weather application might contain:

- <h2 id="temperature"></h2>

- <p id="city"></p>

JavaScript selects these elements and updates them with API data.

Without element selection, the application cannot update the UI.

# Debugging Section

Problem:

```js
let heading = document.getElementById("title");

console.log(heading);
```

**Output:**

```text
null
```

Reason:

Element Not Found

Possible causes:

- Wrong ID

- Typing Mistake

- Element Missing

- JavaScript Runs Before HTML Loads

# Interview Preparation

### Beginner Questions

- What is element selection?

- What does getElementById do?

- What does getElementsByClassName do?

- What does querySelector do?

- What does querySelectorAll do?

- What is an HTMLCollection?

- What is a NodeList?

- Why is querySelector popular?

- What is the difference between ID and class selectors?

- Why is element selection important?

- JavaScript must select elements before manipulating them.

- getElementById selects elements by ID.

- getElementsByClassName selects elements by class.

- querySelector returns the first matching element.

- querySelectorAll returns all matching elements.

- IDs should be unique.

- Classes can be shared by multiple elements.

- Element selection is the foundation of DOM manipulation.

# Key Terms

- DOM Selection

- Selector

- ID

- Class

- getElementById

- getElementsByClassName

- querySelector

- querySelectorAll

- HTMLCollection

- NodeList

# Revision Notes

- DOM manipulation starts with selecting elements.

- IDs use #.

- Classes use ..

- querySelector returns one element.

- querySelectorAll returns multiple elements.

- getElementById is useful for unique elements.

- Classes are useful for grouped elements.

# MCQs

### 1. Which method selects by ID?

A. querySelectorAll

B. getElementById

C. getElementsByTagName

D. getElement

Answer: B

### 2. querySelector returns:

A. All Elements

B. First Matching Element

C. Array

D. HTML File

Answer: B

### 3. querySelectorAll returns:

A. One Element

B. String

C. NodeList

D. Number

Answer: C

### 4. Which symbol selects a class?

A. #

B. @

C. .

D. $

Answer: C

### 5. Which symbol selects an ID?

A. #

B. .

C. *

D. +

Answer: A

# Coding Exercises

### Exercise 1

Select an element by ID.

```js
let heading = document.getElementById("title");

### Exercise 2
```

Select an element using querySelector.

```js
let heading = document.querySelector("#title");

### Exercise 3
```

Select multiple elements.

```js
let items = document.querySelectorAll(".item");

### Exercise 4
```

Display a selected element in the console.

```js
console.log(heading);
```

# Challenge Problems

### Problem 1

Select all paragraphs using querySelectorAll.

### Problem 2

Select a button using its ID.

### Problem 3

Select multiple elements sharing the same class.

# Solutions

### Problem 1

```js
let paragraphs = document.querySelectorAll("p");

### Problem 2
let button = document.getElementById("btn");

### Problem 3
let items = document.querySelectorAll(".item");
```

## Learning Objectives (recorded)

- Select HTML elements
- Use getElementById()
- Use getElementsByClassName()
- Use querySelector()
- Use querySelectorAll()
- Understand NodeLists and HTMLCollections
- Select multiple elements
- Avoid common mistakes

## Key Takeaways (recorded)

- JavaScript must select elements before manipulating them.
- getElementById selects elements by ID.
- getElementsByClassName selects elements by class.
- querySelector returns the first matching element.
- querySelectorAll returns all matching elements.
- IDs should be unique.
- Classes can be shared by multiple elements.
- Element selection is the foundation of DOM manipulation.

## Self-Assessment (recorded)

- Which method selects by ID?
- querySelector returns:
- querySelectorAll returns:
- Which symbol selects a class?
- Which symbol selects an ID?

