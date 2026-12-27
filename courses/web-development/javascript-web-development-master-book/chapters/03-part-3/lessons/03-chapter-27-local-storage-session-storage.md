---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L03
title: "LOCAL STORAGE & SESSION STORAGE"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-27-local-storage-session-storage"
---

**Summary.** Local Storage and Session Storage are browser features used to store data on the client side. They allow web applications to save data in the browser so it can be used later without needing a server.
**Prerequisites.** None recorded.

---

# LOCAL STORAGE & SESSION STORAGE

## Introduction

Local Storage and Session Storage are browser features used to store data on the client side. They allow web applications to save data in the browser so it can be used later without needing a server.

## Why Use Browser Storage

- Store user preferences

- Save login state

- Store cart data

- Persist data across page reloads

## Types of Storage

- Local Storage

- Session Storage

## Local Storage

- Stores data permanently (until manually cleared)

- Shared across tabs of same origin

### Storing Data

```js
localStorage.setItem("name", "Ali");
```

### Retrieving Data

```js
let name = localStorage.getItem("name");console.log(name);
```

### Output:

### Ali

### Removing Data

```js
localStorage.removeItem("name");
```

### Clearing All Data

```js
localStorage.clear();
```

## Session Storage

- Stores data temporarily

- Data is removed when tab is closed

### Example

```js
sessionStorage.setItem("user", "Ali");let user = sessionStorage.getItem("user");console.log(user);
```

## Difference Between Local and Session Storage

## Storing Objects (Important)

Storage only supports strings. Use JSON.

```js
let user = { name: "Ali", age: 25 };localStorage.setItem("user", JSON.stringify(user));
```

### Retrieving Object

```js
let data = localStorage.getItem("user");let user = JSON.parse(data);console.log(user.name);
```

### Output:

### Ali

## Real-World Example: Todo App Storage

```js
let tasks = ["Task1", "Task2"];localStorage.setItem("tasks", JSON.stringify(tasks));let storedTasks = JSON.parse(localStorage.getItem("tasks"));console.log(storedTasks);
```

## Example: Save Form Data

```js
document.getElementById("name").addEventListener("input", function(e) { localStorage.setItem("username", e.target.value);});
```

## Loading Stored Data

```js
let savedName = localStorage.getItem("username");if (savedName) { document.getElementById("name").value = savedName;}
```

## Storage Limit

- Usually around 5MB per domain

- Depends on browser

## Best Practices

- Use JSON for complex data

- Clear unused data

- Avoid storing sensitive information

- Check for null before using data

## Common Mistakes

- Forgetting JSON.stringify

- Not parsing JSON data

- Storing sensitive data

- Overwriting data unintentionally

- Not checking if data exists

## Interview Questions

- What is localStorage?

- Difference between localStorage and sessionStorage?

- How to store objects in localStorage?

- What is JSON.stringify?

- What is JSON.parse?

- Is localStorage secure?

## Practice Exercises

- Store and retrieve simple value

- Store object using JSON

- Remove specific item

- Use sessionStorage

- Build small storage system

## Mini Practice Task

### Create program:

- Store username

- Retrieve and display on reload

## Challenge Task

### Enhance Todo App:

- Store tasks in localStorage

- Load tasks on page refresh

