---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L09
title: "Project 9 — Portfolio Website Interactivity"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "portfolio,smooth-scroll,dark-mode,event-listener,form-validation,project-filter,scroll-event,mobile-menu,dom-manipulation,user-experience"
original_slug: "project-9-portfolio-website-interactivity"
---

**Summary.** Project 9 — Portfolio Website Interactivity
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Create interactive UI features
- Handle user events
- Manipulate the DOM
- Create smooth navigation
- Build responsive interactions
- Improve user experience
- Create professional portfolio features

---

# Project 9 — Portfolio Website Interactivity

# Project Overview

A portfolio website is one of the most important projects for every frontend developer.

When applying for:

- Internships

- Jobs

- Freelance Projects

- Remote Opportunities

recruiters often ask:

Can I See Your Portfolio?

A portfolio website showcases:

- Skills

- Projects

- Experience

- Contact Information

In this project, we will add JavaScript-powered interactivity to a portfolio website.

# Final Project Features

Users can:

- Navigate Sections

- Open Mobile Menu

- View Project Details

- Switch Themes

- Use Contact Form

- Smooth Scroll Through Page

# Portfolio Sections

A professional portfolio usually contains:

- Home

- About

- Skills

- Projects

- Services

- Contact

# Visual Layout

- --------------------------------

- Home

- About

- Projects

- Contact

- --------------------------------

- Hero Section

- --------------------------------

- Projects Section

- --------------------------------

- Contact Section

- --------------------------------

# Project Folder Structure

```text
portfolio

├── index.html

├── style.css

└── script.js
```

# Project Planning

We need:

- Navigation Menu

- Smooth Scrolling

- Theme Switcher

- Project Filtering

- Contact Form

- Scroll Effects

# Feature 1 — Smooth Scrolling Navigation

# HTML Structure

- <nav>

- <a href="#about">

- About

- </a>

- <a href="#projects">

- Projects

- </a>

- <a href="#contact">

- Contact

- </a>

- </nav>

# Problem

Default navigation instantly jumps.

```text
Home

↓

Contact
```

without animation.

# Better User Experience

Smooth scrolling.

# JavaScript

```js
document

.querySelectorAll("a")

.forEach(

function(link){

link.addEventListener(

"click",

function(event){

event.preventDefault();

}

);

}
);
```

# Explanation

preventDefault():

Stops Default Navigation

# Smooth Scroll

```js
let target =

document.querySelector(

this.getAttribute(
"href"
)

);

target.scrollIntoView(

{
 behavior:"smooth"
}

);
```

# Visual Diagram

```text
User Clicks Link

↓

Find Section

↓

Smooth Scroll

↓

Arrive At Section
```

# Feature 2 — Mobile Menu

Modern websites support mobile devices.

# HTML

- <button id="menuButton">

- ☰

- </button>

- <ul id="menu">

- </ul>

# JavaScript

```js
let menu =

document
.getElementById(
"menu"
);

let button =

document
.getElementById(
"menuButton"
);

button.addEventListener(

"click",

function(){

menu.classList.toggle(

"active"

);

}
);
```

# How It Works

Click:

☰

Menu:

```text
Hidden

↓

Visible

↓

Hidden

↓

Visible
```

# Visual Diagram

```text
Click

↓

Toggle Class

↓

Show Menu
```

# Feature 3 — Dark Mode

Many users prefer dark mode.

# HTML

- <button id="themeButton">

- Dark Mode

- </button>

# JavaScript

```js
document

.getElementById(

"themeButton"

)

.addEventListener(

"click",

function(){

document.body

.classList.toggle(

"dark"

);

}
);
```

# CSS

```js
.dark{

background:black;

color:white;

}
```

# Visual Diagram

```text
Light Mode

↓

Click

↓

Dark Mode
```

# Feature 4 — Project Filtering

Suppose portfolio contains:

- Web Projects

- Data Projects

- JavaScript Projects

Users may want filtering.

# HTML

- <button

- onclick=

- "filterProjects('web')"

- >

- Web

- </button>

# Project Example

- <div

- class="project web"

- >

- Website

- </div>

# JavaScript

```js
function filterProjects(

category

){

let projects =

document

.querySelectorAll(

".project"

);

projects.forEach(

function(project){

}
);

}
```

# Filtering Logic

```js
if(

project.classList.contains(

category

)

){

project.style.display =

"block";

}
```

Else:

```js
project.style.display =

"none";
```

# Execution Flow

```text
Click Category

↓

Check Projects

↓

Show Matching

↓

Hide Others
```

# Feature 5 — Contact Form Validation

A portfolio should include:

- Name

- Email

- Message

# HTML

- <form id="contactForm">

- <input id="name">

- <input id="email">

- <textarea id="message">

- </textarea>

- </form>

# JavaScript Validation

```js
function validateForm(){

let name =

document
.getElementById(
"name"
).value;

if(name === ""){

alert(

"Enter Name"

);

return false;

}

}
```

# Visual Diagram

```text
Submit Form

↓

Validate

├── Valid

│   Submit

└── Invalid

    Show Error
```

# Feature 6 — Scroll Animation

As users scroll:

- Projects Appear

- Skills Fade In

- Sections Animate

# JavaScript

```js
window.addEventListener(

"scroll",

function(){

console.log(

"Scrolling"

);

}
);
```

# Why Use Scroll Events?

Useful for:

- Animations

- Progress Bars

- Sticky Navigation

- Lazy Loading

# Feature 7 — Back To Top Button

Large portfolios often include:

Back To Top

button.

# HTML

- <button id="topButton">

- Top

- </button>

# JavaScript

```js
document

.getElementById(
"topButton"
)

.addEventListener(

"click",

function(){

window.scrollTo(

{

top:0,

behavior:"smooth"

}

);

}
);
```

# Visual Diagram

```text
Bottom Of Page

↓

Click Top

↓

Smooth Scroll

↓

Top Of Page
```

# Feature 8 — Dynamic Year

Instead of manually updating:

© 2026

every year,

use JavaScript.

# HTML

- <span id="year">

- </span>

# JavaScript

```js
document

.getElementById(
"year"
)

.textContent =

new Date()

.getFullYear();
```

# Output

© 2026

Automatically updates.

# Execution Flow

```text
Page Loads

↓

JavaScript Runs

↓

Current Year Displayed
```

# Testing Checklist

Test:

Navigation Links

Expected:

Smooth Scrolling

Test:

Dark Mode

Expected:

Theme Changes

Test:

Mobile Menu

Expected:

Menu Opens

Test:

Contact Form

Expected:

Validation Works

# Common Errors

## Error 1

Wrong Element IDs

JavaScript cannot find elements.

## Error 2

Missing Event Listeners

Buttons do nothing.

## Error 3

CSS Classes Missing

JavaScript adds classes but no visual change occurs.

## Error 4

Incorrect Query Selectors

Elements are not selected properly.

# Debugging Guide

Problem:

Dark Mode Not Working

Check:

.dark

class exists?

Problem:

Menu Not Opening

Check:

classList.toggle()

executing?

Problem:

Smooth Scroll Fails

Check:

scrollIntoView()

used correctly?

# Possible Improvements

Add:

- Animations

- Project Modals

- Blog Section

- Testimonials

- Skill Progress Bars

- Language Switcher

- Resume Download

- Project Search

# Portfolio Tips

Your portfolio should include:

- Professional Photo

- About Section

- Projects

- Skills

- Contact Information

- GitHub Profile

- LinkedIn Profile

# What Recruiters Learn

This project demonstrates:

- DOM Manipulation

- Event Handling

- UI Design

- JavaScript Interactivity

- Frontend Development Skills

# Project Summary

In this project, you learned how to:

- Build interactive portfolio features.

- Create smooth navigation.

- Implement dark mode.

- Validate forms.

- Filter projects.

- Improve user experience.

# Key Terms

- Portfolio

- Smooth Scroll

- Dark Mode

- Event Listener

- Form Validation

- Project Filter

- Scroll Event

- Mobile Menu

- DOM Manipulation

- User Experience

# Revision Notes

- Portfolio websites are essential for developers.

- Interactivity improves user experience.

- Event handling powers dynamic features.

- Form validation prevents incorrect submissions.

- Dark mode is a popular modern feature.

- Smooth scrolling creates professional navigation.

- Project filtering improves usability.

- A strong portfolio increases job opportunities.

## Learning Objectives (recorded)

- Create interactive UI features
- Handle user events
- Manipulate the DOM
- Create smooth navigation
- Build responsive interactions
- Improve user experience
- Create professional portfolio features

