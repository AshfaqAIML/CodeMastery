---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L02
title: "Project 2 — Digital Clock"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "date-object,gethours,getminutes,getseconds,setinterval,timer,real-time-update,dom-manipulation,function,formatting"
original_slug: "project-2-digital-clock"
---

**Summary.** Project 2 — Digital Clock
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Work with JavaScript Date objects
- Display dynamic content
- Update the DOM automatically
- Use setInterval()
- Format time values
- Build real-time applications

---

# Project 2 — Digital Clock

# Project Overview

In this project, we will build a Digital Clock using JavaScript.

The clock will:

- Display Current Time

- Update Automatically

- Show Hours

- Show Minutes

- Show Seconds

This project teaches important JavaScript concepts such as:

- Date Object

- Functions

- DOM Manipulation

- Timers

- setInterval()

Digital clocks are commonly used in:

- Dashboards

- Web Applications

- Smart Devices

- Admin Panels

- Monitoring Systems

# Final Project Preview

Example:

14:25:08

After one second:

14:25:09

The clock updates automatically.

# Project Folder Structure

```text
digital-clock

├── index.html

├── style.css

└── script.js
```

# Project Planning

The application requires:

- Clock Display

- Current Time

- Automatic Updates

# Visual Layout

- -----------------

- |   14:25:08     |

- -----------------

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>Digital Clock</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <div id="clock">

- 00:00:00

- </div>

- <script src="script.js"></script>

- </body>

- </html>

# HTML Explanation

Clock container:

<div id="clock">

Purpose:

Display Time

Script:

<script src="script.js">

Purpose:

Load JavaScript Logic

# Step 2 — Add Styling

## style.css

```js
body{

    display:flex;

    justify-content:center;

    align-items:center;

    height:100vh;

    font-size:50px;

}

#clock{

    padding:20px;

    border:2px solid black;

}
```

# CSS Explanation

Center content:

```js
display:flex;
justify-content:center;
align-items:center;
```

Places clock in the center.

Font size:

```js
font-size:50px;
```

Makes clock clearly visible.

# Step 3 — JavaScript Logic

## script.js

```js
function updateClock(){

    const now = new Date();

    let hours =
    now.getHours();

    let minutes =
    now.getMinutes();

    let seconds =
    now.getSeconds();

    document
    .getElementById("clock")
    .textContent =

    hours + ":" +
    minutes + ":" +
    seconds;

}
```

# Line-by-Line Explanation

Create current date:

```js
const now = new Date();
```

Example:

Current Date And Time

Extract hour:

```js
now.getHours();
```

Example:

14

Extract minutes:

```js
now.getMinutes();
```

Example:

25

Extract seconds:

```js
now.getSeconds();
```

Example:

08

Update display:

textContent

Shows the current time.

# Example Output

14:25:08

# Problem

The clock only updates once.

# Solution — setInterval()

Use:

setInterval()

# What Is setInterval()?

Simple definition:

- setInterval()

- =

- Run Code Repeatedly

- After A Fixed Time Interval

# Example

```js
setInterval(

    updateClock,

    1000

);
```

# Understanding the Parameters

First parameter:

updateClock

Function to execute.

Second parameter:

1000

Milliseconds.

Conversion:

```text
1000 Milliseconds

↓

1 Second
```

# Complete JavaScript Code

```js
function updateClock(){

    const now = new Date();

    let hours =
    now.getHours();

    let minutes =
    now.getMinutes();

    let seconds =
    now.getSeconds();

    document
    .getElementById("clock")
    .textContent =

    hours + ":" +
    minutes + ":" +
    seconds;

}

updateClock();

setInterval(

    updateClock,

    1000

);
```

# Why Call updateClock() First?

Without:

```js
updateClock();
```

the user waits one second before seeing time.

With:

```js
updateClock();
```

time appears immediately.

# Execution Flow

```text
Page Loads

↓

updateClock()

↓

Current Time Displayed

↓

setInterval()

↓

Run Every Second

↓

Display Updated
```

# Understanding the Date Object

JavaScript provides:

Date

for working with dates and times.

# Create Current Date

```js
const now =
new Date();
```

Example Output

- Fri Aug 15 2026

- 14:25:08

# Useful Date Methods

getHours()

Returns hours.

getMinutes()

Returns minutes.

getSeconds()

Returns seconds.

getDate()

Returns day of month.

getMonth()

Returns month.

getFullYear()

Returns year.

# Problem With Single Digits

Sometimes:

14:5:3

appears.

Not ideal.

# Better Display

14:05:03

# Formatting Numbers

Create helper function.

```js
function formatTime(value){

    if(value < 10){

        return "0" + value;

    }

    return value;

}
```

# How It Works

Input:

5

**Output:**

```text
05
```

Input:

12

**Output:**

```text
12
```

# Improved Clock

```js
function updateClock(){

    const now = new Date();

    let hours =
    formatTime(
        now.getHours()
    );

    let minutes =
    formatTime(
        now.getMinutes()
    );

    let seconds =
    formatTime(
        now.getSeconds()
    );

    document
    .getElementById("clock")
    .textContent =

    hours + ":" +
    minutes + ":" +
    seconds;

}
```

# Output

14:05:03

Professional appearance.

# 12-Hour Format

Current format:

14:30

24-hour clock.

12-hour format:

2:30 PM

Example

```js
let period = "AM";

if(hours >= 12){

    period = "PM";

}
```

# Enhanced Display

2:30 PM

instead of:

14:30

# Real-World Applications

Digital clocks appear in:

- Dashboard Systems

- Attendance Systems

- Admin Panels

- Monitoring Tools

- Smart Displays

# Common Errors

## Error 1

Wrong Element ID

JavaScript:

getElementById("time")

HTML:

id="clock"

Mismatch causes failure.

## Error 2

Forgetting setInterval()

**Result:**

```text
Clock Updates Once Only
```

## Error 3

Missing Script Link

**Result:**

```text
Clock Never Updates
```

## Error 4

Typing Date Incorrectly

Wrong:

new date()

Correct:

new Date()

JavaScript is case-sensitive.

# Testing Checklist

Check:

Clock Appears

Check:

Time Updates Every Second

Check:

Hours Display Correctly

Check:

Minutes Display Correctly

Check:

Seconds Display Correctly

# Debugging Guide

Problem:

Clock Not Showing

Check:

Correct Element ID?

Problem:

Clock Not Updating

Check:

setInterval() Added?

Problem:

Shows Undefined

Check:

Date Methods Correctly Typed?

# Possible Improvements

Add:

- Current Date

- AM/PM Format

- Dark Mode

- Time Zone Selection

- World Clock

# Portfolio Tips

When adding this project to your portfolio:

Include:

- Project Description

- Technologies Used

- Screenshots

- GitHub Repository

- Live Demo Link

# What Recruiters Learn

This project demonstrates:

- Date Object Knowledge

- DOM Manipulation

- Functions

- Timers

- Real-Time Updates

# Project Summary

In this project, you learned how to:

- Use the JavaScript Date object.

- Display current time.

- Update content automatically.

- Use setInterval().

- Format data for better presentation.

- Build a real-time JavaScript application.

# Key Terms

- Date Object

- getHours()

- getMinutes()

- getSeconds()

- setInterval()

- Timer

- Real-Time Update

- DOM Manipulation

- Function

- Formatting

# Revision Notes

- The Date object provides current date and time information.

- getHours(), getMinutes(), and getSeconds() retrieve time values.

- setInterval() repeatedly executes code.

- DOM manipulation updates displayed content.

- Formatting improves readability.

- Real-time applications often rely on timers.

- Digital clocks are a practical use of JavaScript timing functions.

- This project builds a strong foundation for more advanced dynamic applications.

## Learning Objectives (recorded)

- Work with JavaScript Date objects
- Display dynamic content
- Update the DOM automatically
- Use setInterval()
- Format time values
- Build real-time applications

