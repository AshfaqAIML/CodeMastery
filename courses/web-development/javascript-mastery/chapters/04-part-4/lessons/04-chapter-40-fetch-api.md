---
lesson_id: JAVASCRIPT-MASTERY-CH04-L04
title: "Fetch API"
chapter_id: JAVASCRIPT-MASTERY-CH04
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "http-request,http-response,get,post,promise,async-await,response-json,json-stringify,response-ok"
original_slug: "chapter-40-fetch-api"
---

**Summary.** In the previous chapter, we learned about: HTTPRequestsResponsesStatus Codes Now we know how browsers and servers communicate. But an important question remains: How Do We Send HTTP Requests Using JavaScript? The answer is: The Fetch API allows JavaScript to…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Fetch API
- Send GET requests
- Send POST requests
- Read JSON responses
- Send JSON data
- Handle errors
- Use Async/Await with Fetch
- Build real-world API integrations

---

# Fetch API

## Chapter Introduction

In the previous chapter, we learned about:

HTTPRequestsResponsesStatus Codes

Now we know how browsers and servers communicate.

But an important question remains:

How Do We Send HTTP Requests Using JavaScript?

The answer is:

The Fetch API allows JavaScript to communicate with servers and APIs.

Using Fetch, JavaScript can:

Get Data From ServersSend Data To ServersUpdate DataDelete Data

Modern applications such as:

Facebook

Instagram

Netflix

YouTube

use API requests constantly.

The Fetch API is the standard way to perform these operations in modern JavaScript.

## Learning Objectives

## Why Fetch API Exists

Imagine a weather application.

The weather information is stored on a server.

### Your browser does not automatically know:

### TemperatureHumidityWind Speed

It must ask the server.

### Process:

### Browser↓Request Weather Data↓Server↓Return Weather Information

Fetch API performs this communication.

## What Is Fetch API?

### Simple definition:

### Fetch API=A JavaScript Interface Used To SendHTTP Requests And Receive Responses

## Visual Diagram

### JavaScript↓Fetch API↓HTTP Request↓Server↓HTTP Response↓JavaScript

## Basic Fetch Syntax

```js
fetch(url);
```

### Example:

```js
fetch( "https://api.example.com");
```

This sends a request to the server.

## Important Fact

### Fetch returns a:

### Promise

### Remember from previous chapters:

### Promise↓Future Result

### Therefore:

### fetch(...)

returns a Promise.

## Visual Diagram

### fetch()↓Promise Returned↓Wait For Response↓Response Arrives

## First Fetch Example

```js
fetch( "https://api.example.com").then(function(response){ console.log(response);});
```

## What Happens?

### Send Request↓Wait For Response↓Receive Response↓Display Response Object

## Understanding Response Objects

### The response contains information such as:

### Status CodeHeadersResponse Data

### Example:

```js
fetch(url).then(function(response){ console.log( response.status );});
```

### Output:

### 200

if successful.

## GET Requests

The most common type of request.

### Purpose:

### Retrieve Data

## Example

```js
fetch( "https://api.example.com/users");
```

### This sends a:

### GET Request

automatically.

## Visual Diagram

### Fetch↓GET Request↓Server↓User Data

## Receiving JSON Data

### Most APIs return:

### JSON

### Remember:

### JSON=Text Format

### To use JSON data:

### response.json()

is required.

## Example

```js
fetch( "https://api.example.com/user").then(function(response){ return response.json();}).then(function(data){ console.log(data);});
```

## Execution Flow

### Send Request↓Receive Response↓Convert JSON↓JavaScript Object↓Display Data

## Visual Diagram

### Server↓JSON↓response.json()↓JavaScript Object

## Accessing Data

### Suppose server returns:

```js
{ "name": "Kamraan", "age": 24}
```

### Then:

```js
console.log(data.name);
```

### Output:

### Kamraan

## Understanding response.json()

Many beginners get confused.

### Response received:

### JSON Text

### To convert:

### JSON Text↓response.json()↓JavaScript Object

## GET Request Example

```js
fetch( "https://api.example.com/user").then(function(response){ return response.json();}).then(function(data){ console.log(data.name);});
```

## POST Requests

### Purpose:

### Send Data To Server

### Examples:

### Register UserSubmit FormCreate ProductCreate Account

## POST Request Structure

```js
fetch(url, {});
```

Second argument contains options.

## Example

```js
fetch( "https://api.example.com/users", { method: "POST" });
```

## Visual Diagram

### Browser↓POST Request↓Server↓Create Resource

## Sending Data

### Example:

```js
fetch( "https://api.example.com/users", { method: "POST", body: JSON.stringify({ name: "Kamraan", age: 24 }) });
```

## Why JSON.stringify()?

### Server expects:

### JSON Text

### Object:

```js
{ name: "Kamraan"}
```

### must become:

```js
{ "name":"Kamraan"}
```

## Request Headers

Most APIs require headers.

### Example:

```js
headers: { "Content-Type": "application/json"}
```

## Complete POST Example

```js
fetch( "https://api.example.com/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Kamraan", age: 24 }) });
```

## Visual Diagram

### JavaScript Object↓JSON.stringify()↓POST Request↓Server

## Using Async/Await with Fetch

### Modern JavaScript usually uses:

### Async/Await

instead of long Promise chains.

## Example

```js
async function getUser(){ let response = await fetch( "https://api.example.com/user" ); let data = await response.json(); console.log(data);}
```

## Execution Flow

### Send Request↓Wait↓Receive Response↓Convert JSON↓Display Data

## Why Async/Await Is Popular

### Compare:

### Promise Style

```js
fetch(url).then(response =>response.json()).then(data =>console.log(data));
```

### Async/Await Style

```js
let response =await fetch(url);let data =await response.json();
```

More readable.

## Error Handling

Network requests can fail.

### Examples:

### Internet DisconnectedServer DownWrong URLInvalid API Key

## Error Handling with try...catch

```js
async function getData(){ try{ let response = await fetch(url); let data = await response.json(); console.log(data); } catch(error){ console.log( error ); }}
```

## Visual Diagram

### Request↓Success?↓Yes → Display Data↓No → catch()

## Checking Status Codes

### Fetch does not automatically treat:

### 404500

as JavaScript errors.

### You should check:

### response.ok

### Example:

```js
if(!response.ok){ throw new Error( "Request Failed" );}
```

## Complete Example

```js
async function getData(){ try{ let response = await fetch(url); if(!response.ok){ throw new Error( "Request Failed" ); } let data = await response.json(); console.log(data); } catch(error){ console.log( error.message ); }}
```

## Real-World Example

### Weather App

### User Opens App↓Fetch Request↓Weather Server↓JSON Response↓Display Temperature

## Real-World Example

### Movie Search App

### User Searches Movie↓Fetch Request↓Movie API↓Movie Data↓Display Results

## Internal Working

### Example:

```js
fetch(url);
```

### Process:

Create HTTP Request↓Send Request↓Server Receives Request↓Server Sends Response↓Promise Resolved↓JavaScript Receives Data

## Common Beginner Mistakes

## Mistake 1

### Forgetting await

### Wrong:

```js
let data =response.json();
```

Returns Promise.

### Correct:

```js
let data =await response.json();
```

## Mistake 2

### Forgetting JSON.stringify()

### Wrong:

```js
body: { name: "Kamraan"}
```

### Correct:

```js
body: JSON.stringify({ name: "Kamraan"})
```

## Mistake 3

### Ignoring Error Handling

### Always use:

### try...catch

### or:

### catch()

## Mistake 4

### Forgetting Headers

### Many APIs require:

### Content-Type:application/json

## Best Practices

✓ Prefer Async/Await.

✓ Always handle errors.

✓ Check response.ok.

✓ Use JSON.stringify() when sending objects.

✓ Use response.json() when receiving JSON.

✓ Read API documentation carefully.

✓ Keep requests organized.

## Mini Exercise

- What is Fetch API?

- What does fetch() return?

- Why is response.json() needed?

- What is a GET request?

- What is a POST request?

## Challenge Exercise

### Write a Fetch request that:

### Gets User DataConverts JSONDisplays User Name

using Async/Await.

## Real-World Scenario

### Social Media Feed:

User Opens App↓Fetch Posts↓Server Returns JSON↓Convert Data↓Render Posts On Screen

Almost every modern web application follows this pattern.

## Interview Preparation

### Beginner Questions

- What is Fetch API?

- Why is Fetch used?

- What does fetch() return?

- What is response.json()?

- How do you send a GET request?

- How do you send a POST request?

- Why use JSON.stringify()?

- Why use Async/Await with Fetch?

- How do you handle Fetch errors?

- What does response.ok mean?

## Chapter Summary

## Key Terms

## Revision Notes

- Fetch is the modern way to make HTTP requests.

- GET retrieves data from servers.

- POST sends data to servers.

- fetch() returns a Promise.

- response.json() converts JSON responses.

- JSON.stringify() prepares data for transmission.

- Async/Await simplifies Fetch code.

- Proper error handling improves application reliability.

## Key Takeaways (recorded)

- Fetch API is used to send HTTP requests.
- fetch() returns a Promise.
- GET requests retrieve data.
- POST requests send data.
- response.json() converts JSON into JavaScript objects.
- JSON.stringify() converts objects into JSON strings.
- Async/Await makes Fetch code easier to read.
- Error handling is essential for reliable applications.
- Fetch API is widely used for API communication.

