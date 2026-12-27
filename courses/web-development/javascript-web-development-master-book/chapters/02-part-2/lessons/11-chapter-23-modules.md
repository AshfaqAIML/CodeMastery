---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L11
title: "MODULES"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-23-modules"
---

**Summary.** Modules allow you to split JavaScript code into separate files and reuse them. This improves code organization, maintainability, and scalability. In modern JavaScript, modules use export and import.
**Prerequisites.** None recorded.

---

# MODULES

## Introduction

Modules allow you to split JavaScript code into separate files and reuse them. This improves code organization, maintainability, and scalability.

In modern JavaScript, modules use export and import.

## Why Use Modules

- Organize code into smaller files

- Avoid global scope pollution

- Reuse code

- Improve readability

## Basic Concept

Each JavaScript file is treated as a module.

### To use code from one file in another:

- Export from one file

- Import into another

## Exporting from a Module

### Named Export

```js
// math.jsexport function add(a, b) { return a + b;}export function subtract(a, b) { return a - b;}
```

## Importing Named Exports

```js
// main.jsimport { add, subtract } from './math.js';console.log(add(5, 3));console.log(subtract(5, 3));
```

### Output:

### 8

### 2

## Default Export

A file can have one default export.

```js
// greet.jsexport default function greet() { console.log("Hello");}
```

## Import Default Export

```js
// main.jsimport greet from './greet.js';greet();
```

### Output:

### Hello

## Exporting Variables

```js
export const pi = 3.14;
```

## Import All

```js
import * as math from './math.js';console.log(math.add(2, 3));
```

## Renaming Imports

```js
import { add as sum } from './math.js';console.log(sum(2, 3));
```

## Module in HTML

### To use modules in browser:

```html
<script type="module" src="main.js"></script>
```

## Important Rules

- Use type="module" in script

- Use relative path (./)

- Modules run in strict mode

## Example Project Structure

### project/│├── index.html├── main.js├── math.js└── utils.js

## Real-World Example

### math.js

```js
export function calculateTotal(price, quantity) { return price * quantity;}
```

### main.js

```js
import { calculateTotal } from './math.js';console.log(calculateTotal(100, 2));
```

### Output:

### 200

## Benefits of Modules

- Cleaner code

- Better debugging

- Reusability

- Separation of concerns

## Common Mistakes

- Forgetting type="module"

- Wrong file path

- Using default and named exports incorrectly

- Not using .js extension

- Trying to use modules without server (in some cases)

## Interview Questions

- What are JavaScript modules?

- Difference between default and named export?

- How to import all functions?

- Why use modules?

- What is type="module"?

## Practice Exercises

- Create file and export function

- Import function in another file

- Use default export

- Rename import

- Use import *

## Mini Practice Task

### Create:

- math.js → add function

- main.js → import and use

## Challenge Task

### Create project:

- utils.js → helper functions

- api.js → API logic

- main.js → combine all

