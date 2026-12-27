---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L05
title: "DOM PROJECT — TODO APP"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-17-dom-project-todo-app"
---

**Summary.** This chapter builds a complete Todo App using JavaScript and DOM manipulation. The project covers: Selecting elements Handling events Creating and deleting elements Updating UI dynamically Storing data This project is commonly asked in interviews and…
**Prerequisites.** None recorded.

---

# DOM PROJECT — TODO APP

## Introduction

This chapter builds a complete Todo App using JavaScript and DOM manipulation. The project covers:

Selecting elements

Handling events

Creating and deleting elements

Updating UI dynamically

Storing data

This project is commonly asked in interviews and demonstrates practical JavaScript skills.

## Problem Statement

### Create a Todo App where a user can:

- Add tasks

- Delete tasks

- Mark tasks as completed

## Project Structure

### project/│├── index.html├── style.css└── script.js

## Step 1: HTML Structure

<!DOCTYPE html><html><head> <title>Todo App</title></head><body><h2>Todo App</h2><input type="text" id="taskInput" placeholder="Enter task"><button id="addBtn">Add Task</button><ul id="taskList"></ul><script src="script.js"></script></body></html>

## Step 2: Basic JavaScript Setup

```js
let input = document.getElementById("taskInput");let button = document.getElementById("addBtn");let list = document.getElementById("taskList");
```

## Step 3: Add Task Function

```js
button.addEventListener("click", function() { let task = input.value; if (task === "") { alert("Enter a task"); return; } let li = document.createElement("li"); li.innerText = task; list.appendChild(li); input.value = "";});
```

## Explanation

- Get value from input

- Create new list item

- Add text to it

- Append to list

- Clear input field

## Output

### When user types "Study JavaScript" and clicks Add:

- A new list item appears

## Step 4: Delete Task

```js
button.addEventListener("click", function() { let task = input.value; if (task === "") return; let li = document.createElement("li"); li.innerText = task; let deleteBtn = document.createElement("button"); deleteBtn.innerText = "Delete"; deleteBtn.addEventListener("click", function() { li.remove(); }); li.appendChild(deleteBtn); list.appendChild(li); input.value = "";});
```

## Explanation

- Each task has a delete button

- Clicking it removes the task

## Step 5: Mark Task as Completed

```js
li.addEventListener("click", function() { li.style.textDecoration = "line-through";});
```

## Combined Version

```js
let input = document.getElementById("taskInput");let button = document.getElementById("addBtn");let list = document.getElementById("taskList");button.addEventListener("click", function() { let task = input.value; if (task === "") return; let li = document.createElement("li"); li.innerText = task; li.addEventListener("click", function() { li.style.textDecoration = "line-through"; }); let deleteBtn = document.createElement("button"); deleteBtn.innerText = "Delete"; deleteBtn.addEventListener("click", function() { li.remove(); }); li.appendChild(deleteBtn); list.appendChild(li); input.value = "";});
```

## Step 6: Add Basic Styling (Optional)

```js
body { font-family: Arial;}li { margin: 5px 0;}button { margin-left: 10px;}
```

## Real-World Improvements

- Add local storage

- Add edit feature

- Add filter (completed/pending)

- Add timestamps

## Common Mistakes

- Not clearing input field

- Adding empty tasks

- Not attaching delete event correctly

- Overwriting event listeners

- Forgetting to append elements

## Interview Questions

- How does DOM manipulation work in this project?

- How do you create elements dynamically?

- How do you remove elements?

- How can you store tasks permanently?

- What improvements can be added?

## Practice Exercises

- Add alert for empty input

- Add checkbox instead of click for completion

- Add edit functionality

- Count total tasks

- Add clear all button

## Mini Practice Task

### Modify app:

- Add "Clear All" button

- Remove all tasks when clicked

## Challenge Task

### Enhance Todo App:

- Store tasks in local storage

- Load tasks when page reloads

