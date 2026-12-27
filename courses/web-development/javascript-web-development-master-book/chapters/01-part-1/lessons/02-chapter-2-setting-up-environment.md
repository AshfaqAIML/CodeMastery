---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L02
title: "SETTING UP ENVIRONMENT"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-2-setting-up-environment"
---

**Summary.** Before writing JavaScript programs, a proper development environment is required. This includes tools to write code, run code, and debug errors efficiently. This chapter covers: Browser DevTools Setting up Visual Studio Code Project structure Running…
**Prerequisites.** None recorded.

---

# SETTING UP ENVIRONMENT

## Introduction

Before writing JavaScript programs, a proper development environment is required. This includes tools to write code, run code, and debug errors efficiently.

This chapter covers:

Browser DevTools

Setting up Visual Studio Code

Project structure

Running JavaScript code

Introduction to Node.js

## Browser Developer Tools (DevTools)

Every modern browser provides built-in tools to write, test, and debug JavaScript.

### How to Open DevTools

- Press F12

- Right-click → Inspect

- Ctrl + Shift + I

## Important DevTools Tabs

### Console

Used to run JavaScript and debug code.

### Example:

```js
console.log("Hello from Console");
```

### Output:

Message appears inside the console.

### Use cases:

- Debugging

- Testing small code snippets

- Checking errors

### Elements

- Shows HTML structure (DOM)

- Allows editing elements live

### Example:

Change text directly and see updates instantly.

### Network

- Shows API calls and resources

- Useful for debugging fetch/API requests

### Sources

- Debug JavaScript files

- Add breakpoints

## Writing JavaScript in Browser Console

You can directly write JavaScript in console without creating files.

### Example:

```js
let a = 5;let b = 10;console.log(a + b);
```

### Output:

### 15

## Setting Up Visual Studio Code (VS Code)

VS Code is a lightweight and powerful code editor widely used for JavaScript development.

### Installation Steps

- Download from official website

- Install and open

- Create a folder for your project

## Recommended Extensions

### Live Server

- Runs HTML files in browser

- Automatically reloads when file changes

### Prettier

- Formats code automatically

- Improves readability

### JavaScript (ES6) Snippets

- Provides shortcuts for writing code

## Project Folder Structure

### Example:

### project/│├── index.html├── script.js└── style.css

## Connecting JavaScript File

### Inside HTML:

```html
<script src="script.js"></script>
```

### Best practice:

- Place script before closing </body> tag

## Writing First JavaScript File

### script.js:

```js
console.log("JavaScript is working");
```

## Running JavaScript in Browser

### Steps:

- Open index.html

- Right-click → Open with Live Server

- Open DevTools → Console

- See output

## Example: Full Setup

### index.html

<!DOCTYPE html><html><head> <title>Setup Test</title></head><body><h1 id="heading">Hello</h1><script src="script.js"></script></body></html>

### script.js

```js
document.getElementById("heading").innerText = "Environment Ready";
```

### Explanation:

JavaScript changes text inside <h1> element.

### Output:

### "Hello" becomes "Environment Ready"

## Introduction to Node.js

Node.js allows running JavaScript outside the browser.

### Why Node.js

- Run backend applications

- Execute JavaScript on server

- Build APIs

### Install Node.js

- Download and install

- Open terminal

- Check version:

### node -v

### Running JavaScript using Node

### Create file:

```js
console.log("Running with Node.js");
```

### Run in terminal:

### node script.js

### Output:

### Running with Node.js

## Differences: Browser vs Node.js

## Common Mistakes

- Not linking JavaScript file correctly

### Incorrect path causes code not to run

- Placing script in wrong position

### If placed before HTML loads, elements may not exist

- Forgetting to open console

### No visibility of output/errors

- Not saving file before running

### Changes will not reflect

- Mixing Node and browser code

### Some features work only in browser (DOM)

## Interview Questions

- What is DevTools and why is it used?

- What is console.log()?

- How do you link JavaScript to HTML?

- What is Live Server?

- What is Node.js?

- Difference between Node.js and browser JavaScript?

- Why is script placed at bottom of HTML?

## Practice Exercises

- Open DevTools and print "Hello World" in console

- Create a project folder with:

- index.html

- script.js

- Link script.js and print a message

- Change text of a heading using JavaScript

- Install Node.js and run a simple JavaScript file

## Mini Practice Task

### Create a webpage:

- One heading

- One button

### When button is clicked:

- Change heading text to "Setup Complete"

