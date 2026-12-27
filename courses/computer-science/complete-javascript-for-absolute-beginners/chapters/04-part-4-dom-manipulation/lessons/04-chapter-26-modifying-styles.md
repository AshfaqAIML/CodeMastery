---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04-L04
title: "Chapter 26 — Modifying Styles"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "style-property,css-class,classlist,add,remove,toggle,dynamic-styling,inline-style,camelcase,ui-update"
original_slug: "chapter-26-modifying-styles"
---

**Summary.** In the previous chapter, we learned how to change webpage content using: textContent innerHTML However, modern websites do more than update text.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Modify CSS styles with JavaScript
- Use the style property
- Add CSS classes
- Remove CSS classes
- Toggle CSS classes
- Create dynamic styling effects
- Understand real-world styling patterns
- Avoid common mistakes

---

# Chapter 26 — Modifying Styles

# Chapter Introduction

In the previous chapter, we learned how to change webpage content using:

- textContent

- innerHTML

However, modern websites do more than update text.

They also change appearance dynamically.

Examples:

- Dark Mode

- Light Mode

- Error Messages

- Success Messages

- Theme Switching

- Interactive Buttons

When you click a button and its color changes:

```text
Gray Button

↓

Blue Button
```

JavaScript is modifying styles.

In this chapter, we will learn how JavaScript changes CSS styles using:

- style Property

- CSS Classes

This allows us to create visually interactive websites.

# Why Modify Styles?

Imagine a login form.

Initially:

- Username

- Password

- Submit

User enters incorrect information.

The website shows:

```text
Error

↓

Red Text

↓

Red Border
```

The page appearance changes dynamically.

This requires JavaScript style manipulation.

# Visual Diagram

```text
User Action

↓

JavaScript

↓

Style Changes

↓

Updated Appearance
```

# The style Property

Every HTML element has a:

style

property.

This property allows JavaScript to change CSS directly.

# Example HTML

- <h1 id="title">

- Welcome

- </h1>

# JavaScript

```js
let heading = document.getElementById("title");

heading.style.color = "red";
```

**Result:**

```text
Welcome
```

appears in red color.

# Visual Diagram

```text
Element

↓

style

↓

color

↓

red
```

# Understanding the Syntax

Example:

```js
heading.style.color = "red";
```

### heading

Selected element.

### style

Accesses CSS properties.

### color

CSS property.

### red

New value.

# Changing Text Color

Example:

```js
let heading = document.getElementById("title");

heading.style.color = "blue";
```

**Result:**

```text
Blue Heading
```

# Changing Background Color

Example:

```js
heading.style.backgroundColor = "yellow";
```

**Result:**

```text
Yellow Background
```

# Important Naming Rule

CSS:

background-color

JavaScript:

backgroundColor

# Why?

JavaScript uses:

camelCase

instead of:

kebab-case

# Visual Diagram

```text
CSS

background-color

↓

JavaScript

backgroundColor
```

# Changing Font Size

Example:

```js
heading.style.fontSize = "40px";
```

**Result:**

```text
Large Heading
```

# Changing Width

Example:

```js
let box = document.getElementById("box");

box.style.width = "300px";
```

# Changing Height

```js
box.style.height = "150px";
```

# Multiple Style Changes

Example:

```js
let box = document.getElementById("box");

box.style.backgroundColor = "lightblue";

box.style.color = "black";

box.style.padding = "20px";

box.style.border = "2px solid blue";
```

**Result:**

```text
Styled Box
```

# Visual Diagram

```text
Element

↓

Background

↓

Color

↓

Padding

↓

Border

↓

Updated UI
```

# Real-Life Analogy

Imagine painting a room.

You can change:

- Wall Color

- Furniture Color

- Lighting

without changing the room itself.

Similarly:

```text
HTML Structure

↓

Same

↓

CSS Appearance Changes
```

# CSS Classes

While the style property is useful, professional developers often use:

CSS Classes

instead.

# Why Classes?

Suppose we need:

- Red Text

- Bold Text

- Large Text

- Border

Using style properties repeatedly becomes messy.

Classes provide a cleaner solution.

# Example CSS

```js
<style>

.highlight {

    color: red;

    font-size: 30px;

    font-weight: bold;

}

</style>
```

# Example HTML

- <h1 id="title">

- Welcome

- </h1>

# Adding a Class

JavaScript:

```js
let heading = document.getElementById("title");

heading.classList.add("highlight");
```

**Result:**

```text
Class Applied

↓

Styles Activated
```

# Visual Diagram

```text
Element

↓

Add Class

↓

CSS Rules Applied
```

# Removing a Class

Example:

```js
heading.classList.remove("highlight");
```

**Result:**

```text
Styles Removed
```

# Execution Flow

```text
Class Removed

↓

CSS No Longer Applies

↓

Original Appearance Returns
```

# Checking a Class

Example:

```js
heading.classList.contains("highlight");
```

**Output:**

```text
true
```

or

false

# Why Is This Useful?

Allows JavaScript to check:

- Dark Mode Active?

- Error State Active?

- Menu Open?

# Toggling Classes

One of the most useful features.

# What Is Toggle?

Toggle means:

```text
If Present

↓

Remove
If Missing

↓

Add
```

# Example

```js
heading.classList.toggle("highlight");
```

# Visual Diagram

```text
Class Exists?

↓

Yes → Remove

No  → Add
```

# Practical Example

Dark Mode

CSS:

```js
.dark {

    background-color: black;

    color: white;

}
```

JavaScript:

```js
document.body.classList.toggle("dark");
```

**Result:**

```text
Dark Mode

↓

Light Mode

↓

Dark Mode

```text
with each click.
```
```

# Dynamic Styling

Dynamic styling means:

```text
Styles Change

↓

Based On Conditions
```

# Example

HTML:

- <p id="status">

- Offline

- </p>

JavaScript:

```js
let status = document.getElementById("status");

status.style.color = "red";
```

**Result:**

```text
Offline (Red)
```

Later:

```js
status.textContent = "Online";

status.style.color = "green";
```

**Result:**

```text
Online (Green)
```

# Real-World Example

Form Validation

Incorrect Input:

Border = Red

Correct Input:

Border = Green

JavaScript updates styles dynamically.

# Hover-Like Effects

HTML:

- <button id="btn">

- Click Me

- </button>

JavaScript:

```js
let button = document.getElementById("btn");

button.style.backgroundColor = "blue";
```

**Result:**

```text
Blue Button
```

# Internal Working

Example:

```js
heading.style.color = "red";
```

Process:

```text
Element Selected

↓

Style Property Updated

↓

DOM Updated

↓

Browser Repaints Element

↓

New Appearance Visible
```

# Internal Working of classList

Example:

```js
heading.classList.add("highlight");
```

Process:

```text
Element Selected

↓

Class Added

↓

CSS Rules Applied

↓

Browser Updates UI
```

# Common Beginner Mistakes

## Mistake 1

Using CSS Property Names Directly

Wrong:

```js
heading.style.background-color = "red";
```

Error.

Correct:

```js
heading.style.backgroundColor = "red";
```

## Mistake 2

Forgetting Quotes

Wrong:

```js
heading.style.color = red;
```

Correct:

```js
heading.style.color = "red";
```

## Mistake 3

Misspelling classList

Wrong:

```js
heading.classlist.add("active");
```

Correct:

```js
heading.classList.add("active");
```

## Mistake 4

Using add Instead of toggle

Some developers repeatedly add the same class.

Better:

classList.toggle()

for on/off behavior.

# Best Practices

✓ Prefer CSS classes over many inline styles.

✓ Use classList for reusable styling.

✓ Use toggle for state changes.

✓ Keep JavaScript and CSS responsibilities separate.

✓ Use meaningful class names.

✓ Avoid excessive inline styling.

# Mini Exercise

- What is the style property?

- What is classList?

- What does add() do?

- What does remove() do?

- What does toggle() do?

# Challenge Exercise

Create:

- <h1 id="title">

- Welcome

- </h1>

Create CSS:

```js
.highlight {

    color: blue;

    font-size: 40px;

}
```

Use JavaScript to:

- Add Class

- Remove Class

- Toggle Class

# Real-World Scenario

Social media websites constantly change styles:

- Liked Posts

- Notifications

- Dark Mode

- Messages

- Online Status

These features rely heavily on dynamic styling.

# Debugging Section

Problem:

```js
heading.style.background-color = "red";
```

Error occurs.

Reason:

JavaScript Uses camelCase

Correct:

```js
heading.style.backgroundColor = "red";
```

# Interview Preparation

### Beginner Questions

- What is the style property?

- What is classList?

- What does add() do?

- What does remove() do?

- What does toggle() do?

- Why are CSS classes preferred?

- What is dynamic styling?

- Why does JavaScript use camelCase?

- What is classList.contains()?

- How does JavaScript update styles?

- JavaScript can modify CSS styles.

- The style property changes individual CSS properties.

- JavaScript uses camelCase property names.

- CSS classes provide cleaner styling solutions.

- classList.add() adds classes.

- classList.remove() removes classes.

- classList.toggle() switches classes on and off.

- Dynamic styling powers modern interactive websites.

# Key Terms

- Style Property

- CSS Class

- classList

- add()

- remove()

- toggle()

- Dynamic Styling

- Inline Style

- camelCase

- UI Update

# Revision Notes

- style changes CSS directly.

- classList manages CSS classes.

- Use add() to apply styles.

- Use remove() to remove styles.

- Use toggle() for switching states.

- Prefer classes for reusable styles.

- Dynamic styling improves user experience.

# MCQs

### 1. Which property changes CSS directly?

A. textContent

B. style

C. value

D. id

Answer: B

### 2. JavaScript uses:

A. kebab-case

B. snake_case

C. camelCase

D. PascalCase

Answer: C

### 3. Which method adds a class?

A. push()

B. add()

C. insert()

D. create()

Answer: B

### 4. Which method removes a class?

A. remove()

B. delete()

C. erase()

D. clear()

Answer: A

### 5. Which method switches a class on/off?

A. contains()

B. remove()

C. toggle()

D. add()

Answer: C

# Coding Exercises

### Exercise 1

Change text color.

```js
document.getElementById("title").style.color = "red";

### Exercise 2
```

Change background color.

```js
document.getElementById("box").style.backgroundColor = "yellow";

### Exercise 3
```

Add a class.

```js
document.getElementById("title")
.classList.add("highlight");

### Exercise 4
```

Toggle a class.

```js
document.body.classList.toggle("dark");
```

# Challenge Problems

### Problem 1

Create a dark mode button.

### Problem 2

Create an online/offline status indicator.

### Problem 3

Create a button that changes color when clicked.

# Solutions

### Problem 1

```js
document.body.classList.toggle("dark");

### Problem 2
status.textContent = "Online";

status.style.color = "green";

### Problem 3
button.style.backgroundColor = "green";

```

## Learning Objectives (recorded)

- Modify CSS styles with JavaScript
- Use the style property
- Add CSS classes
- Remove CSS classes
- Toggle CSS classes
- Create dynamic styling effects
- Understand real-world styling patterns
- Avoid common mistakes

## Key Takeaways (recorded)

- JavaScript can modify CSS styles.
- The style property changes individual CSS properties.
- JavaScript uses camelCase property names.
- CSS classes provide cleaner styling solutions.
- classList.add() adds classes.
- classList.remove() removes classes.
- classList.toggle() switches classes on and off.
- Dynamic styling powers modern interactive websites.

## Self-Assessment (recorded)

- Which property changes CSS directly?
- JavaScript uses:
- Which method adds a class?
- Which method removes a class?
- Which method switches a class on/off?

