---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L01
title: "WORKING WITH APIs"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-25-working-with-apis"
---

**Summary.** Working with APIs is a core skill in modern web development. APIs allow your application to communicate with external services to fetch or send data. In real-world applications, APIs are used for: Authentication (login/signup) Fetching data (users, products,…
**Prerequisites.** None recorded.

---

# WORKING WITH APIs

## Introduction

Working with APIs is a core skill in modern web development. APIs allow your application to communicate with external services to fetch or send data.

In real-world applications, APIs are used for:

Authentication (login/signup)

Fetching data (users, products, weather)

Sending data (forms, orders)

## What is an API

API (Application Programming Interface) allows two systems to communicate.

### Example:

- A frontend app requests data

- Server responds with data

## What is a REST API

REST API is the most common type of API.

### It uses HTTP methods:

## API Request Flow

- Client sends request

- Server processes request

- Server sends response

- Client uses data

## Example: GET Request

```js
async function getPosts() { let response = await fetch("https://jsonplaceholder.typicode.com/posts"); let data = await response.json(); console.log(data);}getPosts();
```

## Understanding JSON

JSON (JavaScript Object Notation) is the format used to transfer data.

### Example:

```js
{ "name": "Ali", "age": 25}
```

## Displaying API Data

```html
<ul id="list"></ul><script>async function loadUsers() { let response = await fetch("https://jsonplaceholder.typicode.com/users"); let users = await response.json(); let list = document.getElementById("list"); users.forEach(user => { let li = document.createElement("li"); li.innerText = user.name; list.appendChild(li); });}loadUsers();</script>
```

## POST Request (Send Data)

```js
async function addUser() { let response = await fetch("https://jsonplaceholder.typicode.com/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Ali", age: 25 }) }); let data = await response.json(); console.log(data);}
```

## PUT Request (Update Data)

```js
fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "PUT", body: JSON.stringify({ title: "Updated Title" }), headers: { "Content-Type": "application/json" }});
```

## DELETE Request

```js
fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "DELETE"});
```

## Handling API Errors

```js
async function fetchData() { try { let response = await fetch("wrong-url"); if (!response.ok) { throw new Error("API error"); } let data = await response.json(); console.log(data); } catch (error) { console.log(error.message); }}
```

## Headers in API Requests

```js
fetch("url", { headers: { "Authorization": "Bearer token" }});
```

## Real-World Example: Weather App

```js
async function getWeather() { let response = await fetch("https://api.example.com/weather?city=Delhi"); let data = await response.json(); console.log("Temperature:", data.temperature);}
```

## API Best Practices

- Always check response.ok

- Use async/await for readability

- Handle errors properly

- Use secure APIs (HTTPS)

- Avoid exposing sensitive data

## Common Mistakes

- Forgetting JSON.stringify in POST

- Not checking response status

- Wrong API endpoint

- Ignoring error handling

- Not setting headers

## Interview Questions

- What is an API?

- What is REST API?

- Difference between GET and POST?

- What is JSON?

- How to handle API errors?

- What are HTTP methods?

## Practice Exercises

- Fetch data from API

- Display data in webpage

- Send POST request

- Update data using PUT

- Delete data using DELETE

## Mini Practice Task

### Create program:

- Fetch users

- Display names in list

## Challenge Task

### Create mini dashboard:

- Fetch products

- Display in cards

- Show name, price, category

