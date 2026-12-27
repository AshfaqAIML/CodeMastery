---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L03
title: "SELECTING ELEMENTS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-15-selecting-elements"
---

**Summary.** Selecting elements is the first step in DOM manipulation. Before changing content, styles, or handling events, JavaScript must first find and access the HTML elements. JavaScript provides multiple methods to select elements from the DOM.
**Prerequisites.** None recorded.

---

# SELECTING ELEMENTS

## Introduction

Selecting elements is the first step in DOM manipulation. Before changing content, styles, or handling events, JavaScript must first find and access the HTML elements.

JavaScript provides multiple methods to select elements from the DOM.

## Common Methods to Select Elements

- getElementById

- getElementsByClassName

- getElementsByTagName

- querySelector

- querySelectorAll

## getElementById

Selects a single element using its id.

```js
let element = document.getElementById("heading");console.log(element);
```

### HTML:

```html
<h1 id="heading">Hello</h1>
```

### Explanation:

Selects the element with id "heading".

## Changing Content

```js
let element = document.getElementById("heading");element.innerText = "Updated Text";
```

### Output:

Text changes on screen.

## getElementsByClassName

Selects all elements with a specific class.

```js
let elements = document.getElementsByClassName("box");console.log(elements);
```

### HTML:

```html
<p class="box">One</p><p class="box">Two</p>
```

### Explanation:

Returns a collection (array-like).

## Accessing Elements

```js
console.log(elements[0]);
```

## getElementsByTagName

Selects elements by tag name.

```js
let items = document.getElementsByTagName("p");console.log(items);
```

## querySelector

Selects the first matching element using CSS selector.

```js
let element = document.querySelector("#heading");
```

### Examples:

```js
document.querySelector(".box");document.querySelector("p");
```

## querySelectorAll

Selects all matching elements.

```js
let elements = document.querySelectorAll(".box");console.log(elements);
```

## Difference Between querySelector and querySelectorAll

## Looping Through Selected Elements

```js
let elements = document.querySelectorAll(".box");elements.forEach(function(el) { console.log(el.innerText);});
```

### Output:

### One

### Two

## Real-World Example

```html
<ul> <li class="item">Item 1</li> <li class="item">Item 2</li></ul><script>let items = document.querySelectorAll(".item");items.forEach(function(item) { item.innerText = "Updated";});</script>
```

### Output:

### All items become "Updated"

## Selecting Nested Elements

```js
let parent = document.getElementById("container");let child = parent.querySelector(".box");
```

## Selecting by Attribute

```js
let input = document.querySelector("input[type='text']");
```

## Difference Between HTMLCollection and NodeList

## Converting to Array

```js
let elements = document.getElementsByClassName("box");let arr = Array.from(elements);
```

## Common Mistakes

- Using wrong selector (# vs .)

- Forgetting that getElementsByClassName returns collection

- Trying to use forEach on HTMLCollection

- Not checking if element exists

- Confusing querySelector and querySelectorAll

## Interview Questions

- What is getElementById?

- Difference between querySelector and querySelectorAll?

- What is HTMLCollection?

- Difference between class and id selection?

- How to loop through selected elements?

- Which method uses CSS selectors?

## Practice Exercises

- Select element using id

- Select elements using class

- Select all paragraphs

- Use querySelector to select first element

- Use querySelectorAll and loop through elements

## Mini Practice Task

### Create webpage:

- 3 paragraphs

- Change all text using querySelectorAll

## Challenge Task

### Create list:

- Select all items

- Change only even index items

