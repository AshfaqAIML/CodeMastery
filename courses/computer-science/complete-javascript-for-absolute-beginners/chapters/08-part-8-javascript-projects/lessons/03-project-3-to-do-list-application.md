---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L03
title: "Project 3 — To-Do List Application"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "array,local-storage,crud,dom-manipulation,event-handling,json-stringify,json-parse,appendchild,createelement,splice"
original_slug: "project-3-to-do-list-application"
---

**Summary.** Project 3 — To-Do List Application
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Create dynamic elements
- Handle user input
- Work with arrays
- Update the DOM
- Delete elements
- Store tasks permanently
- Use Local Storage
- Build real-world applications

---

# Project 3 — To-Do List Application

# Project Overview

A To-Do List Application is one of the most popular beginner JavaScript projects.

It allows users to:

- Add Tasks

- View Tasks

- Delete Tasks

- Manage Daily Activities

Examples:

- Study JavaScript

- Complete Assignment

- Go To Gym

- Buy Groceries

This project combines many important concepts:

- DOM Manipulation

- Functions

- Arrays

- Events

- Local Storage

- Dynamic UI Updates

The To-Do List project is commonly included in developer portfolios because it demonstrates practical JavaScript skills.

# Final Project Features

Users can:

- Add Tasks

- Delete Tasks

- Save Tasks

- Reload Page Without Losing Tasks

# Visual Layout

- ---------------------------------

- | Enter Task               [Add] |

- ---------------------------------

- | ✓ Learn JavaScript      [X]    |

- | ✓ Build Project         [X]    |

- | ✓ Practice Coding       [X]    |

- ---------------------------------

# Project Folder Structure

```text
todo-app

├── index.html

├── style.css

└── script.js
```

# Project Planning

We need:

- Input Field

- Add Button

- Task List

- Delete Button

- Storage System

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>To-Do List</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <h1>To-Do List</h1>

- <input

- type="text"

- id="taskInput"

- placeholder="Enter Task">

- <button onclick="addTask()">

- Add

- </button>

- <ul id="taskList">

- </ul>

- <script src="script.js"></script>

- </body>

- </html>

# HTML Explanation

Input:

<input id="taskInput">

Purpose:

Receive User Task

Button:

<button>

Purpose:

Add New Task

List:

<ul id="taskList">

Purpose:

Display Tasks

# Step 2 — Add Styling

## style.css

```js
body{

    text-align:center;

    margin-top:50px;

}

input{

    width:250px;

    padding:10px;

}

button{

    padding:10px;

}

li{

    margin:10px;

}
```

# CSS Explanation

Input:

```js
width:250px;
```

Provides enough typing space.

List items:

```js
margin:10px;
```

Creates spacing between tasks.

# Step 3 — Create Task Array

## script.js

```js
let tasks = [];
```

# Why Use an Array?

Arrays store multiple values.

Example:

```js
let tasks = [

    "Study",

    "Exercise",

    "Read"

];
```

Visual:

```text
tasks

├── Study

├── Exercise

└── Read
```

# Step 4 — Create addTask()

```js
function addTask(){

    let taskInput =

    document
    .getElementById(
        "taskInput"
    );

    let task =
    taskInput.value;

    tasks.push(task);

    taskInput.value = "";

}
```

# Line-by-Line Explanation

Get input element:

```js
let taskInput =
document.getElementById(
    "taskInput"
);
```

Read value:

taskInput.value

Example:

Learn JavaScript

Add to array:

```js
tasks.push(task);
```

Visual:

Before:

```text
tasks

├── Study
```

After:

```text
tasks

├── Study

└── Learn JavaScript
```

Clear input:

```js
taskInput.value = "";
```

Input becomes empty.

# Problem

Task enters array but does not appear on screen.

# Solution

Create display function.

# Step 5 — Display Tasks

```js
function displayTasks(){

    let taskList =

    document
    .getElementById(
        "taskList"
    );

    taskList.innerHTML = "";

    for(

        let i = 0;

        i < tasks.length;

        i++

    ){

        let li =

        document
        .createElement("li");

        li.textContent =
        tasks[i];

        taskList.appendChild(li);

    }

}
```

# How It Works

Clear existing list:

```js
taskList.innerHTML = "";
```

Prevents duplicates.

Loop through array:

for(...)

Processes every task.

Create item:

document.createElement("li")

Creates:

<li></li>

Add task text:

```js
li.textContent =
tasks[i];
```

Add to page:

appendChild()

Displays item.

# Execution Flow

```text
Array

↓

Loop

↓

Create LI

↓

Add Text

↓

Display
```

# Update addTask()

```js
function addTask(){

    let task =

    document
    .getElementById(
        "taskInput"
    ).value;

    tasks.push(task);

    displayTasks();

}
```

Now tasks appear immediately.

# Example

Input:

Learn JavaScript

Click:

Add

**Output:**

```text
• Learn JavaScript
```

# Adding Delete Functionality

Users should remove tasks.

# Create Delete Button

Inside displayTasks():

```js
let deleteButton =

document
.createElement(
    "button"
);
```

Set text:

```js
deleteButton.textContent =
"Delete";
```

# Remove Task

```js
deleteButton.onclick =

function(){

    deleteTask(i);

};
```

# Create deleteTask()

```js
function deleteTask(index){

    tasks.splice(

        index,

        1

    );

    displayTasks();

}
```

# Understanding splice()

Syntax:

```js
array.splice(

    start,

    count

);
```

Example

```js
let colors = [

    "Red",

    "Blue",

    "Green"

];
```

Code:

```js
colors.splice(1,1);
```

**Result:**

```text
Red

Green
```

Blue removed.

# Visual Diagram

```text
tasks

├── Study

├── Exercise

└── Read
```

Delete index 1:

```text
tasks

├── Study

└── Read
```

# Complete displayTasks()

```js
function displayTasks(){

    let taskList =

    document
    .getElementById(
        "taskList"
    );

    taskList.innerHTML = "";

    for(

        let i = 0;

        i < tasks.length;

        i++

    ){

        let li =

        document
        .createElement(
            "li"
        );

        li.textContent =
        tasks[i];

        let deleteButton =

        document
        .createElement(
            "button"
        );

        deleteButton
        .textContent =
        "Delete";

        deleteButton.onclick =

        function(){

            deleteTask(i);

        };

        li.appendChild(
            deleteButton
        );

        taskList.appendChild(
            li
        );

    }

}
```

# Adding Local Storage

Currently:

```text
Refresh Page

↓

Tasks Lost
```

We need:

```text
Refresh Page

↓

Tasks Remain
```

# Save Tasks

```js
function saveTasks(){

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}
```

# Explanation

Convert array:

JSON.stringify(tasks)

Store:

localStorage.setItem()

# Load Tasks

```js
function loadTasks(){

    let savedTasks =

    localStorage.getItem(
        "tasks"
    );

    if(savedTasks){

        tasks = JSON.parse(
            savedTasks
        );

        displayTasks();

    }

}
```

# How It Works

Retrieve:

getItem()

Convert back:

JSON.parse()

Display:

displayTasks()

# Update addTask()

```js
tasks.push(task);

saveTasks();

displayTasks();
```

# Update deleteTask()

```js
tasks.splice(index,1);

saveTasks();

displayTasks();
```

# Load On Startup

```js
loadTasks();
```

Runs when page loads.

# Execution Flow

```text
User Adds Task

↓

Array Updated

↓

Save To Local Storage

↓

Display Updated
```

Page Refresh:

```text
Load Tasks

↓

Read Local Storage

↓

Display Tasks
```

# Testing Checklist

Test:

Add Task

Expected:

Task Appears

Test:

Delete Task

Expected:

Task Removed

Test:

Refresh Page

Expected:

Tasks Still Exist

# Common Errors

## Error 1

Forgetting displayTasks()

**Result:**

```text
Array Updated

But UI Not Updated
```

## Error 2

Forgetting JSON.stringify()

Local Storage stores text only.

## Error 3

Forgetting JSON.parse()

Data remains string.

## Error 4

Wrong Element ID

JavaScript cannot find element.

# Debugging Guide

Problem:

Tasks Not Appearing

Check:

displayTasks()

called correctly?

Problem:

Tasks Lost After Refresh

Check:

saveTasks()

executed?

Problem:

Delete Button Not Working

Check:

deleteTask()

function.

# Possible Improvements

Add:

- Task Completion

- Due Dates

- Task Categories

- Dark Mode

- Search Tasks

- Task Filtering

# Portfolio Tips

This project demonstrates:

- DOM Manipulation

- Arrays

- Functions

- Local Storage

- CRUD Operations

Recruiters often recognize To-Do applications as beginner portfolio projects.

Make yours stand out by adding unique features.

# What Recruiters Learn

This project shows:

- JavaScript Fundamentals

- State Management

- Storage Handling

- UI Updates

- Problem Solving

# Project Summary

In this project, you learned how to:

- Create and display tasks.

- Store tasks inside arrays.

- Dynamically update the DOM.

- Delete tasks.

- Persist data using Local Storage.

- Build a practical productivity application.

# Key Terms

- Array

- Local Storage

- CRUD

- DOM Manipulation

- Event Handling

- JSON.stringify()

- JSON.parse()

- appendChild()

- createElement()

- splice()

# Revision Notes

- Arrays are useful for managing collections of data.

- DOM manipulation updates the user interface dynamically.

- Local Storage preserves data between page reloads.

- CRUD operations are common in real-world applications.

- Functions help organize project logic.

- Dynamic element creation enables flexible interfaces.

- To-Do applications are excellent beginner portfolio projects.

- This project introduces concepts used in larger web applications.

## Learning Objectives (recorded)

- Create dynamic elements
- Handle user input
- Work with arrays
- Update the DOM
- Delete elements
- Store tasks permanently
- Use Local Storage
- Build real-world applications

