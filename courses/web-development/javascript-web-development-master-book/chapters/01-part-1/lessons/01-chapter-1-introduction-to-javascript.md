---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L01
title: "INTRODUCTION TO JAVASCRIPT"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-1-introduction-to-javascript"
---

**Summary.** JavaScript is a high-level, interpreted programming language used to make web pages interactive and dynamic. It allows developers to control behavior on a webpage, respond to user actions, update content without reloading the page, and communicate with…
**Prerequisites.** None recorded.

---

# INTRODUCTION TO JAVASCRIPT

## What is JavaScript

JavaScript is a high-level, interpreted programming language used to make web pages interactive and dynamic. It allows developers to control behavior on a webpage, respond to user actions, update content without reloading the page, and communicate with servers.

### In web development, three core technologies work together:

- HTML → Structure of the webpage

- CSS → Styling and layout

- JavaScript → Behavior and logic

### Example:

```js
<!DOCTYPE html><html><head> <title>JavaScript Example</title></head><body><button onclick="showMessage()">Click Me</button><script>function showMessage() { alert("Welcome to JavaScript!");}</script></body></html>
```

### Explanation:

A button is created using HTML. When the button is clicked, JavaScript executes the function showMessage(), which displays a popup message.

### Output:

### A popup alert appears with the text "Welcome to JavaScript!"

## Why JavaScript is Important

### JavaScript is essential for modern web development because:

- It enables interactivity (buttons, forms, animations)

- It allows real-time updates without reloading the page

- It communicates with servers using APIs

- It is supported by all modern browsers

- It is used in frontend and backend development (Node.js)

### Real-world examples:

- Form validation before submission

- Live search suggestions

- Interactive dashboards

- Online games

- Chat applications

## History and Evolution of JavaScript

- Created in 1995 by Brendan Eich at Netscape

- Initially named Mocha, then LiveScript, finally JavaScript

- Designed for quick scripting inside browsers

- Standardized as ECMAScript (ES)

### Important versions:

- ES3 (1999): Stable version

- ES5 (2009): Introduced strict mode, JSON support

- ES6 (2015): Major upgrade

- let and const

- Arrow functions

- Classes

- Modules

- ES7 and later: Continuous improvements

## How JavaScript Works in the Browser

### When a webpage loads, the browser performs the following steps:

- Loads HTML

- Parses HTML and builds DOM (Document Object Model)

- Loads CSS and applies styles

- Executes JavaScript

- Updates DOM dynamically

JavaScript interacts with the DOM to change content and structure.

### Example:

```html
<p id="demo">Hello</p><script>document.getElementById("demo").innerText = "Hello, World!";</script>
```

### Explanation:

JavaScript selects the paragraph using its ID and changes the text.

### Output:

### The text changes from "Hello" to "Hello, World!"

## JavaScript Engine

A JavaScript engine is a program that executes JavaScript code.

### Examples:

- Chrome → V8 Engine

- Firefox → SpiderMonkey

- Safari → JavaScriptCore

### Working:

- Reads JavaScript code

- Converts it into machine code

- Executes it line by line

## Ways to Use JavaScript in HTML

### Inline JavaScript

```html
<button onclick="alert('Hello')">Click</button>
```

Used directly inside HTML tags. Not recommended for large applications.

### Internal JavaScript

```html
<script>console.log("Hello from internal JS");</script>
```

Written inside <script> tag in HTML file.

### External JavaScript

```html
<script src="script.js"></script>
```

### script.js:

```js
console.log("Hello from external JS");
```

Best practice for real projects because it separates code from HTML.

## JavaScript Output Methods

### JavaScript provides different ways to display output:

### alert()

```js
alert("Hello");
```

Shows a popup message.

```js
console.log()
```

```js
console.log("Debug message");
```

Used for debugging in browser console.

### document.write()

```js
document.write("Hello");
```

Writes directly to webpage (not recommended in modern development).

### innerHTML / innerText

```js
document.getElementById("demo").innerHTML = "New Content";
```

Updates webpage content dynamically.

## JavaScript Syntax Basics

- Case-sensitive language

- Statements end with semicolon (optional but recommended)

- Code blocks use curly braces {}

### Example:

```js
var name = "John";console.log(name);
```

## Comments in JavaScript

Used to explain code or disable execution.

### Single-line:

```js
// This is a comment
```

### Multi-line:

### /* This is a multi-line comment */

## Key Features of JavaScript

- Interpreted language

- Dynamic typing

- Event-driven

- Object-oriented

- Functional programming support

- Platform independent

## Real-World Example: Form Interaction

```html
<input type="text" id="name" placeholder="Enter name"><button onclick="displayName()">Submit</button><p id="result"></p><script>function displayName() { let name = document.getElementById("name").value; document.getElementById("result").innerText = "Hello " + name;}</script>
```

### Explanation:

User enters a name. When button is clicked, JavaScript reads input value and displays greeting.

### Output:

### If user enters "Ali", output becomes "Hello Ali"

## Common Mistakes

- Confusing JavaScript with Java

They are completely different languages.

- Forgetting to include script tag

Code will not run without <script>.

- Using document.write in modern apps

It can overwrite entire page content.

- Not checking console for errors

Use DevTools → Console for debugging.

- Incorrect element selection

If ID or selector is wrong, code fails.

## Interview Questions

- What is JavaScript and where is it used?

- Explain difference between JavaScript and Java.

- What happens when a browser loads a webpage?

- What is DOM?

- What is a JavaScript engine?

- Difference between inline, internal, and external JavaScript?

- Why is JavaScript called dynamic language?

## Practice Exercises

- Write a JavaScript program to show an alert message "Hello World".

- Create a button that changes text of a paragraph when clicked.

- Write code to print your name in console.

- Create an input field and display entered value on screen.

- Add a button that shows current date and time using JavaScript.

## Mini Practice Task

### Create a webpage with:

- One input field

- One button

- One paragraph

### When user clicks button, display:

### "Welcome, [username]"

