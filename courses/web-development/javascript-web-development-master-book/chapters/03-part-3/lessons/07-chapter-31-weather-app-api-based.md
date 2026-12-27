---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L07
title: "WEATHER APP (API BASED)"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-31-weather-app-api-based"
---

**Summary.** This project builds a Weather App using JavaScript and an external API. It demonstrates: Fetch API usage Async/Await DOM manipulation Handling user input Displaying real-time data This is a very common real-world and interview project.
**Prerequisites.** None recorded.

---

# WEATHER APP (API BASED)

## Introduction

This project builds a Weather App using JavaScript and an external API. It demonstrates:

Fetch API usage

Async/Await

DOM manipulation

Handling user input

Displaying real-time data

This is a very common real-world and interview project.

## Problem Statement

### Create a Weather App where a user can:

- Enter a city name

- Fetch weather data from API

- Display temperature and condition

## Project Structure

### project/│├── index.html├── style.css└── script.js

## Step 1: HTML Structure

<!DOCTYPE html><html><head> <title>Weather App</title></head><body><h2>Weather App</h2><input type="text" id="city" placeholder="Enter city"><button id="btn">Get Weather</button><p id="result"></p><script src="script.js"></script></body></html>

## Step 2: API Setup

### Use a public weather API (example structure):

```js
https://api.example.com/weather?city=Delhi
```

### Response example:

```js
{ "temp": 25, "condition": "Cloudy"}
```

## Step 3: JavaScript Logic

```js
let button = document.getElementById("btn");button.addEventListener("click", async function() { let city = document.getElementById("city").value; if (city === "") { alert("Enter city name"); return; } try { let response = await fetch(`https://api.example.com/weather?city=${city}`); if (!response.ok) { throw new Error("City not found"); } let data = await response.json(); document.getElementById("result").innerText = `Temperature: ${data.temp}°C, Condition: ${data.condition}`; } catch (error) { document.getElementById("result").innerText = error.message; }});
```

## Explanation

- Get city input

- Send API request

- Convert response to JSON

- Display result

- Handle errors

## Output

### User enters "Delhi":

### Temperature: 25°C, Condition: Cloudy

## Step 4: Improve UI (Optional)

```js
body { font-family: Arial; text-align: center;}input { padding: 5px;}button { padding: 5px 10px;}
```

## Using Real API (Example: OpenWeather)

```js
let apiKey = "YOUR_API_KEY";let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
```

## Extract Data

```js
let temp = data.main.temp;let condition = data.weather[0].main;
```

## Real-World Example

```js
document.getElementById("btn").addEventListener("click", async function() { let city = document.getElementById("city").value; let apiKey = "YOUR_API_KEY"; let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`; try { let response = await fetch(url); let data = await response.json(); document.getElementById("result").innerText = `${data.name}: ${data.main.temp}°C, ${data.weather[0].main}`; } catch { document.getElementById("result").innerText = "Error fetching data"; }});
```

## Real-World Enhancements

- Add weather icons

- Show humidity and wind speed

- Add loading spinner

- Auto-detect location

- Add forecast (5-day)

## Common Mistakes

- Forgetting API key

- Wrong API URL

- Not handling errors

- Not checking response.ok

- Not parsing JSON correctly

## Interview Questions

- How does Fetch API work in this project?

- What is async/await?

- How do you handle API errors?

- What is JSON response?

- How to improve this app?

## Practice Exercises

- Add humidity display

- Add wind speed

- Add loading message

- Improve UI

- Handle invalid city

## Mini Practice Task

### Modify app:

- Show only temperature

## Challenge Task

### Build advanced weather app:

- Show 5-day forecast

- Add icons

- Save last searched city

