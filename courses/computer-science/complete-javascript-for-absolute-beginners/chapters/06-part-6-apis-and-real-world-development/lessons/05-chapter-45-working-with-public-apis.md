---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06-L05
title: "Chapter 45 — Working with Public APIs"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "public-api,api-integration,api-key,authentication,api-documentation,json-response,endpoint,parameter,fetch-api,response-data"
original_slug: "chapter-45-working-with-public-apis"
---

**Summary.** In the previous chapter, we learned about: REST APIs Resources Endpoints CRUD Operations Now we will learn how to work with real APIs available on the internet.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Public APIs
- Read API documentation
- Understand API integration
- Understand API keys
- Make API requests
- Display API data
- Handle API errors
- Build real-world API projects

---

# Chapter 45 — Working with Public APIs

# Chapter Introduction

In the previous chapter, we learned about:

- REST APIs

- Resources

- Endpoints

- CRUD Operations

Now we will learn how to work with real APIs available on the internet.

These APIs are called:

Public APIs

Public APIs allow developers to use data and services created by other companies and organizations.

For example:

- Weather Information

- Movie Information

- News Articles

- Maps

- Currency Exchange Rates

- Sports Scores

Instead of building everything from scratch, developers can connect to existing APIs and use their data.

This is how many modern applications are built.

# Why Public APIs Exist

Imagine you are building a weather application.

You need:

- Temperature

- Humidity

- Wind Speed

- Forecast Data

Collecting weather information from around the world would be extremely difficult.

Instead:

```text
Weather Company

↓

Provides API

↓

Your App Uses API

↓

Displays Weather
```

This saves enormous time and effort.

# What Is a Public API?

Simple definition:

- Public API

- =

- An API Available For Developers

- To Access Over The Internet

# Visual Diagram

```text
Your Application

↓

Public API

↓

Server

↓

Data
```

# Real-Life Analogy

Imagine a public library.

Instead of buying every book:

```text
Library Stores Books

↓

You Borrow Books

↓

Use Information
```

Similarly:

```text
API Stores Data

↓

Application Requests Data

↓

Uses Information
```

# Examples of Public APIs

Popular categories:

- Weather APIs

- Movie APIs

- News APIs

- Sports APIs

- Maps APIs

- Currency APIs

# Real Examples

- OpenWeather

- Google Maps

- TMDb

These services provide APIs that developers can use.

# What Is API Integration?

API Integration means:

```text
Connecting Your Application

↓

To An External API
```

# Visual Diagram

```text
Your Website

↓

API Request

↓

Public API

↓

Response Data

↓

Display Result
```

# Example

Movie Search Application:

```text
User Searches Movie

↓

API Request

↓

Movie API

↓

Movie Data

↓

Display Movies
```

# Understanding API Documentation

Every API provides documentation.

Documentation explains:

- Available Endpoints

- Request Methods

- Required Parameters

- Response Format

- Authentication Rules

# Why Documentation Matters

Without documentation:

- You Don't Know

- Where To Send Requests

- What Data To Send

- What Data Will Return

Documentation acts as a guide.

# Visual Diagram

```text
Developer

↓

Documentation

↓

Correct API Usage
```

# Understanding API Keys

Many APIs require:

API Keys

# What Is an API Key?

Simple definition:

- API Key

- =

- A Unique Identifier

- Used To Identify Applications

# Real-Life Analogy

Imagine entering a private building.

You need:

Access Card

Without the card:

Access Denied

Similarly:

```text
API Key

↓

Access Granted
```

# Visual Diagram

```text
Application

↓

API Key

↓

API Server

↓

Access Allowed
```

# Example API Key

abc123xyz456

Real keys are usually longer.

# Why API Keys Exist

API providers use keys to:

- Identify Users

- Track Usage

- Limit Abuse

- Protect Resources

# API Request Without Key

```text
Application

↓

Request

↓

Rejected
```

# API Request With Key

```text
Application

↓

Request + API Key

↓

Accepted
```

# Example Request

```js
fetch(

""

);
```

# Making API Requests

Most public APIs use:

GET Requests

because data is usually being retrieved.

# Example

```js
fetch(

""

);
```

# Request Flow

```text
Browser

↓

Fetch Request

↓

API Server

↓

JSON Response

↓

Browser
```

# Receiving API Data

Most APIs return:

JSON

Example response:

```js
{
  "city": "Srinagar",
  "temperature": 25
}
```

# Converting JSON

```js
fetch(url)

.then(response =>
response.json())

.then(data =>
console.log(data));
```

# Accessing API Data

Suppose API returns:

```js
{
  "city": "Srinagar",
  "temperature": 25
}
```

Access:

```js
console.log(data.city);
```

**Output:**

```text
Srinagar
```

Access:

```js
console.log(data.temperature);
```

**Output:**

```text
25
```

# Displaying Data on a Web Page

HTML:

<h1 id="city"></h1>

JavaScript:

```js
document
.getElementById("city")
.textContent =
data.city;
```

**Result:**

```text
Srinagar
```

appears on screen.

# Complete Example

```js
async function getWeather(){

    let response =
    await fetch(
        ""
    );

    let data =
    await response.json();

    console.log(
        data.temperature
    );

}
```

# Visual Diagram

```text
API Request

↓

JSON Response

↓

JavaScript Object

↓

Display Data
```

# Weather App Example

Flow:

```text
User Opens App

↓

Fetch Weather Data

↓

Weather API

↓

JSON Response

↓

Display Temperature
```

# Movie Search Example

Flow:

```text
User Searches Movie

↓

Fetch Request

↓

Movie API

↓

Movie Information

↓

Display Results
```

# Example Response

```js
{
  "title": "Inception",
  "year": 2010
}
```

Display:

```js
console.log(data.title);
```

**Output:**

```text
Inception
```

# API Parameters

Many APIs accept parameters.

Example:

- Search Term

- City Name

- Date Range

Example URL:

Parameter:

city=Srinagar

# Visual Diagram

```text
Base URL

+

Parameter

↓

Specific Data
```

# Error Handling

API requests can fail.

Reasons:

- Wrong URL

- Invalid API Key

- No Internet

- Server Failure

# Example

```js
try{

    let response =
    await fetch(url);

}
catch(error){

    console.log(error);

}
```

# Checking Response Status

Example:

```js
if(!response.ok){

    throw new Error(
        "API Request Failed"
    );

}
```

# Common API Errors

## 401

Unauthorized

Reason:

Missing Or Invalid API Key

## 403

Forbidden

Reason:

Permission Denied

## 404

Not Found

Reason:

Incorrect Endpoint

## 500

Server Error

Reason:

Problem On API Server

# Real-World API Workflow

```text
User Action

↓

Fetch Request

↓

API Server

↓

Database

↓

JSON Response

↓

Display Data
```

# Internal Working

Example:

```js
fetch(url);
```

Process:

```text
Create Request

↓

Send To API

↓

API Processes Request

↓

Generate JSON

↓

Send Response

↓

Convert To Object

↓

Display Data
```

# Common Beginner Mistakes

## Mistake 1

Ignoring Documentation

Documentation explains how the API works.

Always read it first.

## Mistake 2

Forgetting API Keys

Many APIs require authentication.

Without keys:

Request Fails

## Mistake 3

Ignoring Error Handling

Always prepare for failures.

## Mistake 4

Assuming API Data Structure

Always inspect returned JSON.

# Best Practices

✓ Read API documentation carefully.

✓ Store API keys securely.

✓ Handle errors properly.

✓ Validate response data.

✓ Use Async/Await.

✓ Check response status codes.

✓ Avoid unnecessary API requests.

# Mini Exercise

- What is a Public API?

- What is API integration?

- What is an API key?

- Why do APIs require keys?

- Why is documentation important?

# Challenge Exercise

Create a program that:

- Fetches Weather Data

- Converts JSON

- Displays City Name

- Displays Temperature

using Async/Await.

# Real-World Scenario

Weather Application:

```text
User Enters City

↓

Fetch Request

↓

Weather API

↓

Weather Data

↓

Display Forecast
```

This is one of the most common API integrations used by beginner developers.

# Interview Preparation

### Beginner Questions

- What is a Public API?

- What is API integration?

- What is an API key?

- Why do APIs require authentication?

- What is API documentation?

- Why do APIs commonly return JSON?

- How do you access API data?

- How do you handle API errors?

- Why use Async/Await with APIs?

- What causes a 401 error?

- Public APIs provide data and services over the internet.

- API integration connects applications to external services.

- Documentation explains how to use APIs.

- API keys identify and authenticate applications.

- Most APIs return JSON data.

- Fetch API is commonly used for API communication.

- Error handling is essential when working with APIs.

- Public APIs power many modern applications.

# Key Terms

- Public API

- API Integration

- API Key

- Authentication

- API Documentation

- JSON Response

- Endpoint

- Parameter

- Fetch API

- Response Data

# Revision Notes

- Public APIs provide reusable services and data.

- API documentation is critical for successful integration.

- API keys help secure APIs.

- JSON is the most common API response format.

- Fetch API retrieves API data.

- Async/Await simplifies API programming.

- Always handle API failures gracefully.

- Public APIs are widely used in real-world web applications.

## Learning Objectives (recorded)

- Understand Public APIs
- Read API documentation
- Understand API integration
- Understand API keys
- Make API requests
- Display API data
- Handle API errors
- Build real-world API projects

## Key Takeaways (recorded)

- Public APIs provide data and services over the internet.
- API integration connects applications to external services.
- Documentation explains how to use APIs.
- API keys identify and authenticate applications.
- Most APIs return JSON data.
- Fetch API is commonly used for API communication.
- Error handling is essential when working with APIs.
- Public APIs power many modern applications.

