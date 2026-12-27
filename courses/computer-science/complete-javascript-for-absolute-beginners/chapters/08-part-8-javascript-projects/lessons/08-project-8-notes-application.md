---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L08
title: "Project 8 — Notes Application"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "notes-application,crud,array,object,local-storage,edit,delete,state-management,dom-manipulation,user-interaction"
original_slug: "project-8-notes-application"
---

**Summary.** Project 8 — Notes Application
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Create Notes
- Store Notes
- Delete Notes
- Edit Notes
- Use Local Storage
- Manage Dynamic Data
- Build CRUD Applications
- Create Reusable Components

---

# Project 8 — Notes Application

# Project Overview

A Notes Application allows users to create, save, edit, and delete personal notes.

Examples:

- Study Notes

- Meeting Notes

- Shopping Lists

- Ideas

- Reminders

- Daily Tasks

This project combines many important JavaScript concepts:

- DOM Manipulation

- Arrays

- Objects

- Local Storage

- CRUD Operations

- Event Handling

The Notes Application resembles many real-world products:

- Google Keep

- Microsoft OneNote

- Apple Notes

- Evernote

# Final Project Features

Users can:

- Create Notes

- Save Notes

- Edit Notes

- Delete Notes

- Persist Notes After Refresh

# Visual Layout

- --------------------------------

- [ Enter Note Here ]

- [ Save Note ]

- --------------------------------

- JavaScript Study Plan

- [Edit] [Delete]

- --------------------------------

- Buy Groceries

- [Edit] [Delete]

- --------------------------------

# Project Folder Structure

```text
notes-app

├── index.html

├── style.css

└── script.js
```

# Project Planning

We need:

- Note Input

- Save Button

- Notes List

- Edit Button

- Delete Button

- Local Storage

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>Notes App</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <h1>Notes App</h1>

- <textarea

- id="noteInput"

- placeholder=

- "Enter Note">

- </textarea>

- <br>

- <button

- onclick="addNote()">

- Save Note

- </button>

- <div id="notesContainer">

- </div>

- <script src="script.js">

- </script>

- </body>

- </html>

# HTML Explanation

Textarea:

<textarea>

Purpose:

Enter Note Content

Button:

Save Note

Purpose:

Store New Note

Notes Container:

<div id="notesContainer">

Purpose:

Display All Notes

# Step 2 — Add Styling

## style.css

```js
body{

    text-align:center;

    font-family:Arial;

}

textarea{

    width:300px;

    height:100px;

}

.note{

    border:1px solid gray;

    margin:10px;

    padding:10px;

}
```

# Step 3 — Create Data Structure

## script.js

```js
let notes = [];
```

# Why Use an Array?

Users may create many notes.

Example:

- [

- "Study JavaScript",

- "Buy Groceries",

- "Complete Project"

- ]

# Better Structure

Use objects.

```js
[
    {
        text:
        "Study JavaScript"
    },

    {
        text:
        "Buy Groceries"
    }
]
```

# Visual Diagram

```text
notes

├── Note 1

├── Note 2

└── Note 3
```

# Step 4 — Create addNote()

```js
function addNote(){

    let text =

    document
    .getElementById(
        "noteInput"
    ).value;

    let note = {

        text:text

    };

    notes.push(note);

}
```

# Explanation

Read textarea value:

noteInput.value

Example:

Study JavaScript

Create note object:

```js
{
 text:"Study JavaScript"
}
```

Store note:

notes.push(note)

# Visual Diagram

Before:

- notes

- (empty)

After:

```text
notes

└── Study JavaScript
```

# Step 5 — Display Notes

```js
function displayNotes(){

    let container =

    document
    .getElementById(
    "notesContainer"
    );

    container.innerHTML = "";

    notes.forEach(

    function(note){

        let noteDiv =

        document
        .createElement(
            "div"
        );

        noteDiv.className =
        "note";

        noteDiv.textContent =
        note.text;

        container.appendChild(
            noteDiv
        );

    });

}
```

# Execution Flow

```text
Array

↓

Loop

↓

Create Note Element

↓

Display Note
```

# Update addNote()

```js
notes.push(note);

displayNotes();
```

Now notes appear instantly.

# Example Output

- Study JavaScript

- Buy Groceries

- Complete Project

# Step 6 — Add Delete Function

Create button:

```js
let deleteButton =

document
.createElement(
"button"
);

deleteButton.textContent =
"Delete";
```

Add click event:

```js
deleteButton.onclick =

function(){

    deleteNote(index);

};
```

# Create deleteNote()

```js
function deleteNote(index){

    notes.splice(

        index,

        1

    );

    displayNotes();

}
```

# Understanding splice()

- array.splice(

- index,

- count

- )

Removes elements.

Example

["A","B","C"]

Remove index 1:

splice(1,1)

**Result:**

```text
["A","C"]
```

# Step 7 — Add Edit Function

Create edit button:

```js
let editButton =

document
.createElement(
"button"
);

editButton.textContent =
"Edit";
```

Add click event:

```js
editButton.onclick =

function(){

    editNote(index);

};
```

# Create editNote()

```js
function editNote(index){

    let updatedText =

    prompt(

        "Edit Note",

        notes[index].text

    );

    if(updatedText){

        notes[index].text =

        updatedText;

        displayNotes();

    }

}
```

# How It Works

User clicks:

Edit

Prompt appears:

Edit Note

User enters:

Study JavaScript Daily

Note updates.

# Visual Diagram

```text
Old Note

↓

Edit

↓

New Note

↓

Update Display
```

# Step 8 — Save Notes

Without Local Storage:

```text
Refresh Page

↓

Notes Lost
```

We need:

```text
Refresh Page

↓

Notes Remain
```

# Save Notes

```js
function saveNotes(){

    localStorage.setItem(

        "notes",

        JSON.stringify(
            notes
        )

    );

}
```

# Load Notes

```js
function loadNotes(){

    let savedNotes =

    localStorage.getItem(
    "notes"
    );

    if(savedNotes){

        notes =

        JSON.parse(
        savedNotes
        );

        displayNotes();

    }

}
```

# Update addNote()

```js
notes.push(note);

saveNotes();

displayNotes();
```

# Update deleteNote()

```js
notes.splice(
index,
1
);

saveNotes();

displayNotes();
```

# Update editNote()

```js
notes[index].text =

updatedText;

saveNotes();

displayNotes();
```

# Load On Startup

```js
loadNotes();
```

# Execution Flow

```text
Create Note

↓

Save To Storage

↓

Refresh

↓

Load Notes

↓

Display Notes
```

# Testing Checklist

Test:

Create Note

Expected:

Appears On Screen

Test:

Delete Note

Expected:

Removed Successfully

Test:

Edit Note

Expected:

Updated Content

Test:

Refresh Page

Expected:

Notes Still Exist

# Common Errors

## Error 1

Forgetting displayNotes()

**Result:**

```text
Data Updates

UI Does Not Update
```

## Error 2

Forgetting saveNotes()

Data lost after refresh.

## Error 3

Wrong Property Name

Example:

note.content

instead of:

note.text

## Error 4

Incorrect Index

Wrong note edited or deleted.

# Debugging Guide

Problem:

Notes Not Showing

Check:

displayNotes()

called?

Problem:

Notes Lost

Check:

saveNotes()

and

loadNotes()

Problem:

Edit Not Working

Check:

editNote()

logic.

# Possible Improvements

Add:

- Categories

- Colors

- Search

- Tags

- Dark Mode

- Pin Notes

- Archive Notes

- Rich Text Formatting

# Portfolio Tips

Notes applications are strong portfolio projects because they demonstrate:

- CRUD Operations

- State Management

- Storage

- UI Updates

- User Interaction

# What Recruiters Learn

This project shows:

- DOM Manipulation

- Objects

- Arrays

- Local Storage

- Problem Solving

# Project Summary

In this project, you learned how to:

- Create notes.

- Edit notes.

- Delete notes.

- Save notes permanently.

- Use Local Storage.

- Build a complete CRUD application.

# Key Terms

- Notes Application

- CRUD

- Array

- Object

- Local Storage

- Edit

- Delete

- State Management

- DOM Manipulation

- User Interaction

# Revision Notes

- Notes applications use CRUD operations extensively.

- Arrays and objects help manage structured data.

- Local Storage preserves user information.

- Dynamic rendering updates the UI automatically.

- Editing data is a common requirement in real applications.

- CRUD applications are fundamental in web development.

- State management becomes increasingly important as applications grow.

- This project closely resembles real-world productivity applications.

## Learning Objectives (recorded)

- Create Notes
- Store Notes
- Delete Notes
- Edit Notes
- Use Local Storage
- Manage Dynamic Data
- Build CRUD Applications
- Create Reusable Components

