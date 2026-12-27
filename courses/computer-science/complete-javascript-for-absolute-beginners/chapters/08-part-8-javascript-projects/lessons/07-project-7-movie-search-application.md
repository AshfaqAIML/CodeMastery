---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L07
title: "Project 7 — Movie Search Application"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "api,fetch,json,async,await,search-query,dynamic-rendering,movie-card,error-handling,user-interaction"
original_slug: "project-7-movie-search-application"
---

**Summary.** Project 7 — Movie Search Application
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Use external APIs
- Send dynamic requests
- Process JSON responses
- Display search results
- Create reusable UI components
- Handle user searches
- Build real-world applications
- Manage API data

---

# Project 7 — Movie Search Application

# Project Overview

A Movie Search Application allows users to search for movies and view movie information.

This project introduces a very important real-world concept:

Working With Third-Party APIs

Many modern applications depend on external services.

Examples:

- Netflix

- IMDb

- YouTube

- Spotify

- Google Maps

These services provide data through APIs.

In this project, users will:

- Search Movies

- View Movie Posters

- View Movie Titles

- View Release Years

- View Movie Information

# Final Project Features

Users can:

- Search Movies

- View Posters

- View Titles

- View Release Years

- See Multiple Results

# Example

Search:

Batman

**Output:**

```text
Batman Begins (2005)

The Batman (2022)

Batman Returns (1992)
```

with movie posters.

# Project Folder Structure

```text
movie-search-app

├── index.html

├── style.css

└── script.js
```

# Project Planning

We need:

- Search Input

- Search Button

- API Request

- Movie Results

- Error Handling

# Visual Layout

- ---------------------------------

- Search Movie

- [ Batman ]

- [ Search ]

- ---------------------------------

- [Poster]

- Batman Begins

- 2005

- ---------------------------------

- [Poster]

- The Batman

- 2022

- ---------------------------------

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>

- Movie Search

- </title>

- <link

- rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <h1>

- Movie Search App

- </h1>

- <input

- type="text"

- id="movieInput"

- placeholder=

- "Enter Movie Name">

- <button

- onclick="searchMovies()">

- Search

- </button>

- <div id="movieResults">

- </div>

- <script

- src="script.js">

- </script>

- </body>

- </html>

# HTML Explanation

Input field:

<input id="movieInput">

Purpose:

User Enters Movie Name

Button:

<button>

Purpose:

Start Search

Results container:

<div id="movieResults">

Purpose:

Display Movie Results

# Step 2 — Add Styling

## style.css

```js
body{

    font-family:Arial;

    text-align:center;

    margin-top:40px;

}

input{

    padding:10px;

    width:250px;

}

button{

    padding:10px;

}

.movie{

    border:1px solid gray;

    margin:15px;

    padding:15px;

}
```

# Step 3 — Understanding Movie APIs

Movie information usually comes from APIs.

Example response:

```js
{
  "Title":"Batman Begins",

  "Year":"2005",

  "Poster":"poster-url"
}
```

# Visual Diagram

```text
User Search

↓

API Request

↓

Movie Server

↓

JSON Response

↓

Display Results
```

# Step 4 — Create Search Function

## script.js

```js
async function searchMovies(){

}
```

# Read User Input

```js
let movieName =

document
.getElementById(
"movieInput"
).value;
```

Example:

Batman

stored in:

movieName

# Create API URL

Example:

```js
let url =

""

+ movieName;
```

If user enters:

Batman

URL becomes:

# Send Request

```js
let response =

await fetch(url);
```

# Convert To JSON

```js
let data =

await response.json();
```

# Understanding Data

Suppose API returns:

data.Search

Example:

```js
[
 {
  Title:"Batman Begins",

  Year:"2005"
 },

 {
  Title:"The Batman",

  Year:"2022"
 }
]
```

# Clear Previous Results

```js
let resultsContainer =

document
.getElementById(
"movieResults"
);

resultsContainer
.innerHTML = "";
```

Purpose:

Remove Old Results

before displaying new ones.

# Display Movies

Loop through results:

```js
data.Search.forEach(

function(movie){

}
);
```

# Create Movie Card

```js
let movieCard =

document
.createElement(
"div"
);

movieCard.className =
"movie";
```

# Add Movie Information

```js
movieCard.innerHTML =

`
<h2>

${movie.Title}

</h2>

<p>

Year:

${movie.Year}

</p>
`;
```

# Add To Page

```js
resultsContainer
.appendChild(
movieCard
);
```

# Complete Search Function

```js
async function searchMovies(){

    let movieName =

    document
    .getElementById(
    "movieInput"
    ).value;

    let url =

    ""

    + movieName;

    let response =

    await fetch(url);

    let data =

    await response.json();

    let resultsContainer =

    document
    .getElementById(
    "movieResults"
    );

    resultsContainer
    .innerHTML = "";

    data.Search.forEach(

    function(movie){

        let movieCard =

        document
        .createElement(
        "div"
        );

        movieCard.className =
        "movie";

        movieCard.innerHTML =

        `
        <h2>

        ${movie.Title}

        </h2>

        <p>

        Year:

        ${movie.Year}

        </p>
        `;

        resultsContainer
        .appendChild(
            movieCard
        );

    });

}
```

# Execution Flow

```text
User Enters Movie

↓

Search Button

↓

API Request

↓

JSON Response

↓

Loop Through Results

↓

Create Movie Cards

↓

Display Results
```

# Display Movie Posters

Many movie APIs provide:

movie.Poster

Example:

```js
movieCard.innerHTML =

`
<img
src="${movie.Poster}">

<h2>

${movie.Title}

</h2>

<p>

${movie.Year}

</p>
`;
```

# Result Example

```text
Poster

↓

Batman Begins

↓

2005
```

# Handling No Results

Suppose search returns:

No Movies Found

Add check:

```js
if(!data.Search){

}
```

Display message:

```js
resultsContainer
.innerHTML =

"<h2>No Movies Found</h2>";
```

# Visual Diagram

```text
Search

↓

Movies Found?

├── Yes

│   Display Results

└── No

    Show Message
```

# Error Handling

Network problems may occur.

Add:

```js
try{

}
catch(error){

}
```

Example:

```js
try{

    // API Logic

}

catch(error){

    document
    .getElementById(
    "movieResults"
    )

    .innerHTML =

    "<h2>Error Loading Movies</h2>";

}
```

# Complete Flow

```text
Search

↓

Request API

↓

Success?

├── Yes

│   Display Movies

└── No

    Show Error
```

# Testing Checklist

Search:

Batman

Expected:

Movie Results

Search:

Spider-Man

Expected:

Movie Results

Search:

RandomInvalidMovieName

Expected:

No Movies Found

Disconnect internet.

Expected:

Error Message

# Common Errors

## Error 1

Wrong API URL

**Result:**

```text
404 Error
```

## Error 2

Wrong Property Names

Example:

movie.title

instead of:

movie.Title

## Error 3

Forgetting await

**Result:**

```text
Data Not Loaded
```

## Error 4

Not Handling Empty Results

Application crashes when:

data.Search

does not exist.

# Debugging Guide

Problem:

No Movies Showing

Check:

API URL Correct?

Problem:

Undefined Title

Check:

Property Names Match API?

Problem:

Blank Screen

Check:

Console Errors?

# Possible Improvements

Add:

- Movie Ratings

- Movie Plot

- Genre

- Actors

- Movie Details Page

- Favorites System

- Dark Mode

- Infinite Scrolling

# Portfolio Tips

Movie Search Apps are excellent portfolio projects because they demonstrate:

- API Integration

- Async Programming

- Dynamic Rendering

- Search Functionality

- User Interaction

# What Recruiters Learn

This project shows:

- Working With APIs

- Handling JSON

- DOM Manipulation

- Error Handling

- Dynamic Content Rendering

# Project Summary

In this project, you learned how to:

- Search external data sources.

- Use APIs and Fetch.

- Display multiple results.

- Create dynamic UI components.

- Handle errors gracefully.

- Build a practical search application.

# Key Terms

- API

- Fetch

- JSON

- Async

- Await

- Search Query

- Dynamic Rendering

- Movie Card

- Error Handling

- User Interaction

# Revision Notes

- APIs provide external data to applications.

- Fetch retrieves information from servers.

- JSON is commonly used for API responses.

- Dynamic rendering updates content automatically.

- Error handling improves application reliability.

- Search functionality is a common real-world requirement.

- Movie applications demonstrate API integration skills.

- This project prepares you for more advanced data-driven applications.

## Learning Objectives (recorded)

- Use external APIs
- Send dynamic requests
- Process JSON responses
- Display search results
- Create reusable UI components
- Handle user searches
- Build real-world applications
- Manage API data

