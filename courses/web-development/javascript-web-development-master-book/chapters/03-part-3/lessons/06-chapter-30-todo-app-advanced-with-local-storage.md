---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L06
title: "TODO APP (ADVANCED WITH LOCAL STORAGE)"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-30-todo-app-advanced-with-local-storage"
---

**Summary.** This chapter upgrades the basic Todo App by adding persistent storage using localStorage. Now tasks will remain saved even after page reload. This project demonstrates: DOM manipulation Event handling Local storage usage Data persistence
**Prerequisites.** None recorded.

---

# TODO APP (ADVANCED WITH LOCAL STORAGE)

## Introduction

This chapter upgrades the basic Todo App by adding persistent storage using localStorage. Now tasks will remain saved even after page reload.

This project demonstrates:

DOM manipulation

Event handling

Local storage usage

Data persistence

## Problem Statement

### Create a Todo App where user can:

- Add tasks

- Delete tasks

- Mark tasks as completed

- Save tasks permanently

## Project Structure

### project/│├── index.html├── style.css└── script.js

## Step 1: HTML Structure

<!DOCTYPE html><html><head> <title>Todo App</title></head><body><h2>Todo App</h2><input type="text" id="taskInput" placeholder="Enter task"><button id="addBtn">Add Task</button><ul id="taskList"></ul><script src="script.js"></script></body></html>

## Step 2: JavaScript Setup

```js
let input = document.getElementById("taskInput");let button = document.getElementById("addBtn");let list = document.getElementById("taskList");let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
```

## Step 3: Save Tasks to Local Storage

```js
function saveTasks() { localStorage.setItem("tasks", JSON.stringify(tasks));}
```

## Step 4: Render Tasks

```js
function renderTasks() { list.innerHTML = ""; tasks.forEach((task, index) => { let li = document.createElement("li"); li.innerText = task.text; if (task.completed) { li.style.textDecoration = "line-through"; } li.addEventListener("click", function() { tasks[index].completed = !tasks[index].completed; saveTasks(); renderTasks(); }); let deleteBtn = document.createElement("button"); deleteBtn.innerText = "Delete"; deleteBtn.addEventListener("click", function() { tasks.splice(index, 1); saveTasks(); renderTasks(); }); li.appendChild(deleteBtn); list.appendChild(li); });}
```

## Step 5: Add Task

```js
button.addEventListener("click", function() { let taskText = input.value; if (taskText === "") return; tasks.push({ text: taskText, completed: false }); saveTasks(); renderTasks(); input.value = "";});
```

## Step 6: Load Tasks on Page Load

```js
renderTasks();
```

## Explanation

- tasks array stores all tasks

- localStorage stores data permanently

- renderTasks updates UI

- saveTasks saves data

## Output

- Tasks remain after page reload

- Tasks can be marked complete

- Tasks can be deleted

## Full Combined Code

```js
let input = document.getElementById("taskInput");let button = document.getElementById("addBtn");let list = document.getElementById("taskList");let tasks = JSON.parse(localStorage.getItem("tasks")) || [];function saveTasks() { localStorage.setItem("tasks", JSON.stringify(tasks));}function renderTasks() { list.innerHTML = ""; tasks.forEach((task, index) => { let li = document.createElement("li"); li.innerText = task.text; if (task.completed) { li.style.textDecoration = "line-through"; } li.addEventListener("click", function() { tasks[index].completed = !task.completed; saveTasks(); renderTasks(); }); let deleteBtn = document.createElement("button"); deleteBtn.innerText = "Delete"; deleteBtn.addEventListener("click", function() { tasks.splice(index, 1); saveTasks(); renderTasks(); }); li.appendChild(deleteBtn); list.appendChild(li); });}button.addEventListener("click", function() { let taskText = input.value; if (taskText === "") return; tasks.push({ text: taskText, completed: false }); saveTasks(); renderTasks(); input.value = "";});renderTasks();
```

## Real-World Enhancements

- Add edit task feature

- Add filters (completed / pending)

- Add due dates

- Add drag and drop

- Add categories

## Common Mistakes

- Forgetting JSON.parse / stringify

- Not updating UI after change

- Incorrect indexing

- Overwriting localStorage

- Not handling empty input

## Interview Questions

- How does localStorage work?

- How to persist data in browser?

- How to update UI dynamically?

- What is JSON.stringify?

- How to handle state in JavaScript?

## Practice Exercises

- Add edit feature

- Add clear all button

- Add task count

- Add completed filter

- Improve UI

## Mini Practice Task

### Add feature:

- Show total tasks count

## Challenge Task

### Build full Todo App:

- Local storage

- Filters

- Edit task

- Responsive UI

