---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L04
title: "Project 4 — Quiz Application"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "quiz-application,object,array,state,event-handling,dynamic-content,score-tracking,conditional-logic,dom-manipulation,application-flow"
original_slug: "project-4-quiz-application"
---

**Summary.** Project 4 — Quiz Application
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Store questions in arrays and objects
- Display dynamic content
- Handle user selections
- Calculate scores
- Build multi-step applications
- Update the DOM dynamically
- Manage application state

---

# Project 4 — Quiz Application

# Project Overview

A Quiz Application is a common real-world project used in:

- Online Learning Platforms

- Certification Websites

- Educational Portals

- Training Systems

- Interview Preparation Platforms

In this project, users will:

- Answer Questions

- Select Options

- Submit Answers

- View Score

- Receive Results

This project teaches several important JavaScript concepts:

- Objects

- Arrays

- Functions

- DOM Manipulation

- Events

- Conditional Logic

- Application State Management

# Final Project Features

Users can:

- View Questions

- Select Answers

- Move Through Quiz

- Calculate Score

- See Final Result

# Visual Layout

- --------------------------------

- Question 1 of 3

- What is JavaScript?

- ( ) Programming Language

- ( ) Database

- ( ) Browser

- ( ) Operating System

- [Next]

- --------------------------------

# Project Folder Structure

```text
quiz-app

├── index.html

├── style.css

└── script.js
```

# Project Planning

We need:

- Question Display

- Answer Options

- Next Button

- Score System

- Result Screen

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>Quiz App</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <div id="quizContainer">

- <h2 id="question">

- </h2>

- <div id="options">

- </div>

- <button id="nextButton">

- Next

- </button>

- </div>

- <script src="script.js">

- </script>

- </body>

- </html>

# HTML Explanation

Question area:

<h2 id="question">

Purpose:

Display Current Question

Options container:

<div id="options">

Purpose:

Display Answer Choices

Next button:

<button id="nextButton">

Purpose:

Move To Next Question

# Step 2 — Add Styling

## style.css

```js
body{

    font-family:Arial;

    text-align:center;

    margin-top:50px;

}

button{

    margin:10px;

    padding:10px;

}
```

# Step 3 — Create Quiz Data

## script.js

```js
const quizData = [

    {

        question:
        "What is JavaScript?",

        options: [

            "Programming Language",

            "Database",

            "Browser",

            "Operating System"

        ],

        answer:
        "Programming Language"

    },

    {

        question:
        "Which keyword declares a variable?",

        options: [

            "let",

            "html",

            "css",

            "image"

        ],

        answer:
        "let"

    },

    {

        question:
        "Which method displays text in console?",

        options: [

            "console.log",

            "alertBox",

            "showText",

            "display"

        ],

        answer:
        "console.log"

    }

];
```

# Why Use Objects?

Each question contains:

- Question

- Options

- Correct Answer

Object structure:

```js
{

 question:"...",

 options:[...],

 answer:"..."

}
```

# Visual Diagram

```text
Quiz Data

├── Question 1

├── Question 2

└── Question 3
```

# Create Variables

```js
let currentQuestion = 0;

let score = 0;
```

# Purpose

currentQuestion:

Tracks Current Question

score:

Tracks Correct Answers

# Step 4 — Display Questions

```js
function loadQuestion(){

    let questionElement =

    document
    .getElementById(
        "question"
    );

    let optionsElement =

    document
    .getElementById(
        "options"
    );

    questionElement.textContent =

    quizData[
        currentQuestion
    ].question;

    optionsElement.innerHTML = "";

}
```

# How It Works

Current question:

quizData[currentQuestion]

Example:

Question 1

Display question:

questionElement.textContent

Updates UI.

# Add Options

Inside loadQuestion():

```js
quizData[
currentQuestion
].options.forEach(

function(option){

}
);
```

# Create Radio Buttons

```js
let button =

document
.createElement(
"button"
);

button.textContent =
option;
```

# Add Click Event

```js
button.onclick =

function(){

    checkAnswer(
        option
    );

};
```

# Add To Page

```js
optionsElement
.appendChild(
button
);
```

# Complete loadQuestion()

```js
function loadQuestion(){

    let questionElement =

    document
    .getElementById(
        "question"
    );

    let optionsElement =

    document
    .getElementById(
        "options"
    );

    questionElement.textContent =

    quizData[
        currentQuestion
    ].question;

    optionsElement.innerHTML = "";

    quizData[
        currentQuestion
    ].options.forEach(

    function(option){

        let button =

        document
        .createElement(
            "button"
        );

        button.textContent =
        option;

        button.onclick =

        function(){

            checkAnswer(
                option
            );

        };

        optionsElement
        .appendChild(
            button
        );

    });

}
```

# Execution Flow

```text
Load Question

↓

Generate Buttons

↓

Display Options

↓

Wait For User
```

# Step 5 — Check Answers

```js
function checkAnswer(
selectedOption
){

    if(

        selectedOption ===

        quizData[
        currentQuestion
        ].answer

    ){

        score++;

    }

}
```

# How It Works

Correct answer:

- quizData[

- currentQuestion

- ].answer

Compare:

selectedOption === answer

If correct:

score++

Increase score.

# Example

User selects:

Programming Language

Correct answer:

Programming Language

**Result:**

```text
Score +1
```

# Step 6 — Next Question

```js
document
.getElementById(
"nextButton"
)

.onclick =

function(){

    currentQuestion++;

};
```

Problem:

Question changes internally but UI doesn't update.

# Solution

```js
loadQuestion();
```

Updated code:

```js
document
.getElementById(
"nextButton"
)

.onclick =

function(){

    currentQuestion++;

    loadQuestion();

};
```

# Handle End Of Quiz

When:

- currentQuestion

- =

- quizData.length

quiz is complete.

# Add Condition

```js
if(

currentQuestion <

quizData.length

){

    loadQuestion();

}
```

Else:

```js
showResult();
```

# Create Result Function

```js
function showResult(){

    document
    .getElementById(
    "quizContainer"
    )

    .innerHTML =

    "<h2>Your Score: "

    + score +

    "</h2>";

}
```

# Example

Suppose:

- 3 Questions

- 2 Correct

**Output:**

```text
Your Score: 2
```

# Complete Next Button Logic

```js
document
.getElementById(
"nextButton"
)

.onclick =

function(){

    currentQuestion++;

    if(

        currentQuestion <

        quizData.length

    ){

        loadQuestion();

    }

    else{

        showResult();

    }

};
```

# Start Quiz

At bottom of file:

```js
loadQuestion();
```

# Execution Flow

```text
Page Loads

↓

Question Appears

↓

User Selects Answer

↓

Score Updated

↓

Next Question

↓

Repeat

↓

Show Result
```

# Testing Checklist

Question appears?

Yes

Options appear?

Yes

Next button works?

Yes

Score displayed?

Yes

# Common Errors

## Error 1

Forgetting loadQuestion()

**Result:**

```text
Blank Screen
```

## Error 2

Wrong Question Index

**Result:**

```text
Undefined Question
```

## Error 3

Incorrect Answer Comparison

**Result:**

```text
Score Not Updating
```

## Error 4

Missing Event Handlers

Buttons appear but do nothing.

# Debugging Guide

Problem:

Questions Not Showing

Check:

```js
loadQuestion();
```

called?

Problem:

Score Always Zero

Check:

checkAnswer()

logic.

Problem:

Next Button Fails

Check:

```js
currentQuestion++;
```

executing?

# Possible Improvements

Add:

- Timer

- Question Images

- Progress Bar

- Random Questions

- Difficulty Levels

- Multiple Categories

- Leaderboard

# Portfolio Tips

Quiz applications demonstrate:

- Application Logic

- State Management

- DOM Manipulation

- Event Handling

- Problem Solving

These are highly valuable frontend skills.

# What Recruiters Learn

This project shows:

- Working With Objects

- Working With Arrays

- UI Updates

- Conditional Logic

- Application Flow Control

# Project Summary

In this project, you learned how to:

- Store questions using objects and arrays.

- Display dynamic content.

- Handle user selections.

- Calculate scores.

- Manage application state.

- Build a complete interactive application.

# Key Terms

- Quiz Application

- Object

- Array

- State

- Event Handling

- Dynamic Content

- Score Tracking

- Conditional Logic

- DOM Manipulation

- Application Flow

# Revision Notes

- Objects are useful for storing structured data.

- Arrays manage collections of questions.

- DOM manipulation updates quiz content dynamically.

- State variables track progress and score.

- Event handlers respond to user actions.

- Conditional logic determines correct answers.

- Interactive applications combine multiple JavaScript concepts.

- Quiz applications are excellent portfolio projects.

## Learning Objectives (recorded)

- Store questions in arrays and objects
- Display dynamic content
- Handle user selections
- Calculate scores
- Build multi-step applications
- Update the DOM dynamically
- Manage application state

