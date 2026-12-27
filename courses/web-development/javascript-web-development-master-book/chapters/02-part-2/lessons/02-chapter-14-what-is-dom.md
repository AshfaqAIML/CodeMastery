---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L02
title: "WHAT IS DOM"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-14-what-is-dom"
---

**Summary.** The DOM (Document Object Model) is a programming interface that represents an HTML document as a tree structure. It allows JavaScript to access, modify, add, and delete elements on a webpage dynamically. Without the DOM, JavaScript cannot interact with HTML…
**Prerequisites.** None recorded.

---

# WHAT IS DOM

## Introduction

The DOM (Document Object Model) is a programming interface that represents an HTML document as a tree structure. It allows JavaScript to access, modify, add, and delete elements on a webpage dynamically.

Without the DOM, JavaScript cannot interact with HTML content.

## What is DOM

### DOM is a structured representation of an HTML page where:

- Each element is treated as an object

- JavaScript can access and modify these objects

### Example HTML:

### <!DOCTYPE html><html><body> <h1>Hello</h1></body></html>

### DOM representation:

- Document

- html

- body

- h1

## DOM Tree Structure

### The HTML page is converted into a tree-like structure:

- Document (root)

- html

- head

- body

- elements (h1, p, div, etc.)

Each node in this structure is called a DOM node.

## Types of DOM Nodes

- Element Nodes → HTML tags (div, p, h1)

- Text Nodes → Text inside elements

- Attribute Nodes → Attributes like id, class

## How JavaScript Uses DOM

### JavaScript can:

- Select elements

- Change content

- Change styles

- Add or remove elements

- Handle user events

## Example: Accessing DOM

```html
<p id="text">Old Text</p><script>document.getElementById("text").innerText = "New Text";</script>
```

### Explanation:

JavaScript selects the paragraph and changes its text.

### Output:

### "Old Text" becomes "New Text"

## document Object

The document object represents the entire webpage.

### Examples:

```js
console.log(document);console.log(document.title);
```

## Accessing Page Information

```js
console.log(document.body);console.log(document.head);
```

## Changing Content

```js
document.body.innerHTML = "<h1>Changed</h1>";
```

## DOM Manipulation Basics

### Selecting Element

```js
let element = document.getElementById("text");
```

### Changing Text

```js
element.innerText = "Updated";
```

### Changing HTML

```js
element.innerHTML = "<b>Bold Text</b>";
```

## Real-World Example

```html
<h2 id="heading">Welcome</h2><script>let h = document.getElementById("heading");h.innerText = "Welcome to JavaScript";</script>
```

### Output:

Heading text changes dynamically.

## DOM vs HTML

## DOM Loading Process

- Browser loads HTML

- Creates DOM tree

- JavaScript interacts with DOM

### Important:

JavaScript should run after DOM is loaded.

## Script Placement

### Correct placement:

```html
<body><h1 id="demo">Hello</h1><script src="script.js"></script></body>
```

### Reason:

Ensures elements exist before JavaScript runs.

## DOMContentLoaded Event

Ensures DOM is fully loaded before execution.

```js
document.addEventListener("DOMContentLoaded", function() { console.log("DOM Loaded");});
```

## Common Mistakes

- Running JavaScript before DOM loads

### Leads to null errors

- Using wrong selectors

### Element not found

- Confusing innerText and innerHTML

- Overwriting entire DOM accidentally

- Not checking console errors

## Interview Questions

- What is DOM?

- What is DOM tree?

- Difference between HTML and DOM?

- What is document object?

- What are DOM nodes?

- When does DOM load?

## Practice Exercises

- Create HTML page and access element using JS

- Change text of heading

- Replace content using innerHTML

- Print document title

- Log document object

## Mini Practice Task

### Create webpage:

- One heading

- Change text using JavaScript

## Challenge Task

### Create page:

- Two paragraphs

- Change both using JavaScript

- Use different methods (innerText, innerHTML)

