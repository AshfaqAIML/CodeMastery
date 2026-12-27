---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L04
title: "EVENT HANDLING"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-16-event-handling"
---

**Summary.** Events are actions that occur in the browser, such as a user clicking a button, typing in an input field, or submitting a form. Event handling is the process of detecting these actions and executing code in response. JavaScript allows you to attach event…
**Prerequisites.** None recorded.

---

# EVENT HANDLING

## Introduction

Events are actions that occur in the browser, such as a user clicking a button, typing in an input field, or submitting a form. Event handling is the process of detecting these actions and executing code in response.

JavaScript allows you to attach event listeners to elements and define what should happen when an event occurs.

## What is an Event

An event is any interaction or occurrence in the browser.

### Examples:

- click

- input

- submit

- mouseover

- keydown

## Event Handling Methods

- Inline event handling

- Using event properties

- Using addEventListener (recommended)

## Inline Event Handling

```html
<button onclick="showMessage()">Click</button><script>function showMessage() { console.log("Button clicked");}</script>
```

### Explanation:

Event is written directly inside HTML.

## Using Event Property

```html
<button id="btn">Click</button><script>let btn = document.getElementById("btn");btn.onclick = function() { console.log("Clicked");};</script>
```

## addEventListener (Best Practice)

```html
<button id="btn">Click</button><script>let btn = document.getElementById("btn");btn.addEventListener("click", function() { console.log("Button clicked");});</script>
```

### Advantages:

- Multiple events can be attached

- Cleaner code

- Better control

## Common Event Types

## Example: Input Event

```html
<input type="text" id="name"><script>let input = document.getElementById("name");input.addEventListener("input", function() { console.log(input.value);});</script>
```

### Explanation:

Prints value as user types.

## Event Object

When an event occurs, an event object is automatically passed.

```js
document.getElementById("btn").addEventListener("click", function(event) { console.log(event);});
```

## Accessing Event Properties

```js
document.getElementById("btn").addEventListener("click", function(event) { console.log(event.target);});
```

### Explanation:

event.target gives the element that triggered the event.

## Prevent Default Behavior

Used to stop default browser behavior.

```html
<form id="form"> <button type="submit">Submit</button></form><script>document.getElementById("form").addEventListener("submit", function(event) { event.preventDefault(); console.log("Form submission prevented");});</script>
```

## Event Bubbling

Events move from child to parent.

```html
<div id="parent"> <button id="child">Click</button></div><script>document.getElementById("parent").addEventListener("click", function() { console.log("Parent clicked");});document.getElementById("child").addEventListener("click", function() { console.log("Child clicked");});</script>
```

### Output:

### Child clicked

### Parent clicked

## Event Capturing

Events move from parent to child.

```js
element.addEventListener("click", handler, true);
```

## Event Delegation

Handling events on parent instead of individual elements.

```html
<ul id="list"> <li>Item 1</li> <li>Item 2</li></ul><script>document.getElementById("list").addEventListener("click", function(e) { console.log(e.target.innerText);});</script>
```

### Explanation:

Handles clicks for all list items.

## Real-World Example

```html
<input type="text" id="username"><button id="btn">Submit</button><p id="output"></p><script>let btn = document.getElementById("btn");btn.addEventListener("click", function() { let value = document.getElementById("username").value; document.getElementById("output").innerText = value;});</script>
```

### Output:

Displays input value when button is clicked.

## Common Mistakes

- Forgetting to attach event listener

- Using wrong event type

- Not using preventDefault in forms

- Confusing event.target and this

- Not understanding event bubbling

## Interview Questions

- What is an event in JavaScript?

- What is addEventListener?

- Difference between onclick and addEventListener?

- What is event object?

- What is event bubbling?

- What is event delegation?

## Practice Exercises

- Create button click event

- Display input value on typing

- Handle form submit event

- Use event object

- Implement event delegation

## Mini Practice Task

### Create webpage:

- Input field

- Button

- Display typed text when button clicked

## Challenge Task

### Create interactive list:

- Add items

- Click item to highlight

- Use event delegation

