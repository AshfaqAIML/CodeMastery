---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L05
title: "Project 5 — Weather App"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "api,fetch-api,http-request,http-response,json,async,await,promise,error-handling,data-integration"
original_slug: "project-5-weather-app"
---

**Summary.** Project 5 — Weather App
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Use APIs
- Send HTTP Requests
- Use Fetch API
- Work with JSON
- Display API Data
- Handle Errors
- Build Real-World Applications
- Understand Async Operations

---

# Project 5 — Weather App

# Project Overview

A Weather App is one of the most important beginner-to-intermediate JavaScript projects.

Unlike previous projects, this application will:

- Connect To An External API

- Fetch Real Data

- Display Dynamic Information

- Handle Asynchronous Operations

This project introduces concepts used in real-world applications such as:

- APIs

- HTTP Requests

- Fetch API

- JSON

- Async Programming

- Error Handling

Many modern applications rely heavily on APIs.

Examples:

- Weather Apps

- Food Delivery Apps

- E-Commerce Platforms

- Social Media Applications

- Banking Applications

# Final Project Features

Users can:

- Enter City Name

- Search Weather

- View Temperature

- View Weather Condition

- View Humidity

- View Wind Speed

# Example Output

- City: Srinagar

- Temperature: 25°C

- Condition: Clear Sky

- Humidity: 45%

- Wind Speed: 12 km/h

# Project Folder Structure

```text
weather-app

├── index.html

├── style.css

└── script.js
```

# Project Planning

The application requires:

- Search Input

- Search Button

- API Connection

- Weather Display

- Error Messages

# Visual Layout

- ---------------------------------

- Enter City

- [ Srinagar ]

- [ Search ]

- ---------------------------------

- Temperature: 25°C

- Condition: Clear Sky

- Humidity: 45%

- Wind Speed: 12 km/h

- ---------------------------------

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>Weather App</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <h1>Weather App</h1>

- <input

- type="text"

- id="cityInput"

- placeholder="Enter City">

- <button

- onclick="getWeather()">

- Search

- </button>

- <div id="weatherResult">

- </div>

- <script src="script.js">

- </script>

- </body>

- </html>

# HTML Explanation

Input field:

<input id="cityInput">

Purpose:

Receive City Name

Button:

<button>

Purpose:

Start Weather Search

Result Container:

<div id="weatherResult">

Purpose:

Display Weather Information

# Step 2 — Add Styling

## style.css

```js
body{

    text-align:center;

    font-family:Arial;

    margin-top:50px;

}

input{

    padding:10px;

    width:250px;

}

button{

    padding:10px;

    margin-left:10px;

}

#weatherResult{

    margin-top:20px;

}
```

# Step 3 — Understanding APIs

Before coding, we must understand:

API

# What Is an API?

Simple definition:

- API

- =

- A Way For Two Applications

- To Communicate

# Real-Life Analogy

Imagine a restaurant.

You:

Customer

Kitchen:

Weather Data

Waiter:

API

Process:

```text
Customer

↓

Waiter

↓

Kitchen

↓

Waiter

↓

Customer
```

The API acts as the middleman.

# Visual Diagram

```text
Browser

↓

API Request

↓

Weather Server

↓

Weather Data

↓

Browser
```

# Step 4 — Choose Weather API

Many weather services provide APIs.

Example response:

```js
{
  "temperature": 25,
  "humidity": 45,
  "condition": "Clear Sky"
}
```

# Understanding JSON

API responses usually use:

- JSON

- =

- JavaScript Object Notation

Example:

```js
{
  "city":"Srinagar",

  "temperature":25
}
```

# Visual Diagram

```text
Server

↓

JSON Data

↓

JavaScript Object
```

# Step 5 — Create Weather Function

```js
async function getWeather(){

}
```

# Why async?

API requests take time.

JavaScript must wait for the server response.

# Visual Diagram

```text
Send Request

↓

Wait

↓

Receive Data

↓

Display Data
```

# Read User Input

```js
let city =

document
.getElementById(
"cityInput"
).value;
```

Example:

Srinagar

stored inside city variable.

# Create API URL

Example:

```js
let url =

""

+ city;
```

If user enters:

Srinagar

URL becomes:

# Send Request

```js
let response =

await fetch(url);
```

# What Is fetch()?

Simple definition:

- fetch()

- =

- Send HTTP Request

# Visual Diagram

```text
JavaScript

↓

fetch()

↓

API Server

↓

Response
```

# Convert Response To JSON

```js
let data =

await response.json();
```

# Why json()?

API response arrives as raw text.

json() converts it into a JavaScript object.

Example:

Before:

JSON String

After:

data.temperature

accessible directly.

# Display Data

```js
document
.getElementById(
"weatherResult"
)

.innerHTML =

`
<h2>${city}</h2>

<p>
Temperature:
${data.temperature}°C
</p>

<p>
Humidity:
${data.humidity}%
</p>

<p>
Condition:
${data.condition}
</p>
`;
```

# Understanding Template Literals

Backticks:

``

allow:

```js
${variable}
```

inside strings.

Example

```js
let city = "Srinagar";
```

**Output:**

```js
`${city}`
```

becomes:

```text
Srinagar
```

# Complete Function

```js
async function getWeather(){

    let city =

    document
    .getElementById(
    "cityInput"
    ).value;

    let url =

    ""

    + city;

    let response =

    await fetch(url);

    let data =

    await response.json();

    document
    .getElementById(
    "weatherResult"
    )

    .innerHTML =

    `
    <h2>${city}</h2>

    <p>
    Temperature:
    ${data.temperature}
    °C
    </p>

    <p>
    Humidity:
    ${data.humidity}
    %
    </p>

    <p>
    Condition:
    ${data.condition}
    </p>
    `;

}
```

# Execution Flow

```text
User Enters City

↓

Click Search

↓

getWeather()

↓

API Request

↓

Receive Data

↓

Display Weather
```

# Error Handling

Problems may occur:

- No Internet

- Invalid City

- Server Error

# Add try-catch

```js
async function getWeather(){

    try{

        // Weather Logic

    }

    catch(error){

        document
        .getElementById(
        "weatherResult"
        )

        .textContent =

        "Weather Data Not Available";

    }

}
```

# Visual Diagram

```text
API Success

↓

Display Weather
API Failure

↓

Show Error Message
```

# Understanding HTTP Request

Request:

```text
Browser → Server
```

Response:

```text
Server → Browser
```

# Visual Diagram

```text
User

↓

Search

↓

HTTP Request

↓

Weather Server

↓

Response

↓

Display Weather
```

# Common Errors

## Error 1

Wrong API URL

**Result:**

```text
404 Error
```

## Error 2

Forgetting await

Wrong:

response.json()

without awaiting.

## Error 3

Misspelled Property

Wrong:

data.temp

if API returns:

data.temperature

## Error 4

No Error Handling

Application crashes on failure.

# Testing Checklist

Search city:

Delhi

Expected:

Weather Information

Search city:

Mumbai

Expected:

Weather Information

Disconnect internet.

Expected:

Error Message

# Debugging Guide

Problem:

No Weather Display

Check:

API URL Correct?

Problem:

Undefined Values

Check:

Correct JSON Properties?

Problem:

Application Crashes

Check:

try-catch Added?

# Possible Improvements

Add:

- Weather Icons

- 5-Day Forecast

- Temperature Conversion

- Dark Mode

- Location Detection

- Recent Searches

# Portfolio Tips

Weather apps are extremely popular portfolio projects.

Include:

- Live Demo

- GitHub Link

- API Used

- Features Added

- Screenshots

# What Recruiters Learn

This project demonstrates:

- API Integration

- Async Programming

- Fetch API

- Error Handling

- Real Data Processing

These are important frontend development skills.

# Project Summary

In this project, you learned how to:

- Connect to APIs.

- Send HTTP requests.

- Receive JSON responses.

- Display dynamic data.

- Handle asynchronous operations.

- Handle API errors.

- Build a real-world application.

# Key Terms

- API

- Fetch API

- HTTP Request

- HTTP Response

- JSON

- Async

- Await

- Promise

- Error Handling

- Data Integration

# Revision Notes

- APIs allow applications to communicate.

- Fetch API sends HTTP requests.

- JSON is commonly used for data exchange.

- Async and await simplify asynchronous programming.

- Error handling improves reliability.

- Weather apps demonstrate real-world API integration.

- Dynamic content comes from external data sources.

- API projects are valuable portfolio additions.

## Learning Objectives (recorded)

- Use APIs
- Send HTTP Requests
- Use Fetch API
- Work with JSON
- Display API Data
- Handle Errors
- Build Real-World Applications
- Understand Async Operations

