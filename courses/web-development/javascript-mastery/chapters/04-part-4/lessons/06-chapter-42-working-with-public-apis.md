---
lesson_id: JAVASCRIPT-MASTERY-CH04-L06
title: "Working with Public APIs"
chapter_id: JAVASCRIPT-MASTERY-CH04
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "public-api,api-integration,api-key,authentication,api-documentation,json-response,endpoint,parameter,fetch-api,response-data"
original_slug: "chapter-42-working-with-public-apis"
---

**Summary.** In the previous chapter, we learned about: REST APIsResourcesEndpointsCRUD Operations Now we will learn how to work with real APIs available on the internet. These APIs are called: Public APIs Public APIs allow developers to use data and services created by…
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

# Working with Public APIs

## Chapter Introduction

In the previous chapter, we learned about:

REST APIsResourcesEndpointsCRUD Operations

Now we will learn how to work with real APIs available on the internet.

These APIs are called:

Public APIs

Public APIs allow developers to use data and services created by other companies and organizations.

For example:

Weather InformationMovie InformationNews ArticlesMapsCurrency Exchange RatesSports Scores

Instead of building everything from scratch, developers can connect to existing APIs and use their data.

This is how many modern applications are built.

## Learning Objectives

## Why Public APIs Exist

Imagine you are building a weather application.

### You need:

### TemperatureHumidityWind SpeedForecast Data

Collecting weather information from around the world would be extremely difficult.

### Instead:

### Weather Company↓Provides API↓Your App Uses API↓Displays Weather

This saves enormous time and effort.

## What Is a Public API?

### Simple definition:

### Public API=An API Available For DevelopersTo Access Over The Internet

## Visual Diagram

### Your Application↓Public API↓Server↓Data

## Real-Life Analogy

Imagine a public library.

### Instead of buying every book:

### Library Stores Books↓You Borrow Books↓Use Information

### Similarly:

### API Stores Data↓Application Requests Data↓Uses Information

## Examples of Public APIs

### Popular categories:

### Weather APIsMovie APIsNews APIsSports APIsMaps APIsCurrency APIs

## Real Examples

- OpenWeather

- Google Maps

- TMDb

These services provide APIs that developers can use.

## What Is API Integration?

### API Integration means:

### Connecting Your Application↓To An External API

## Visual Diagram

### Your Website↓API Request↓Public API↓Response Data↓Display Result

## Example

### Movie Search Application:

### User Searches Movie↓API Request↓Movie API↓Movie Data↓Display Movies

## Understanding API Documentation

Every API provides documentation.

### Documentation explains:

Available EndpointsRequest MethodsRequired ParametersResponse FormatAuthentication Rules

## Why Documentation Matters

### Without documentation:

### You Don't KnowWhere To Send RequestsWhat Data To SendWhat Data Will Return

Documentation acts as a guide.

## Visual Diagram

### Developer↓Documentation↓Correct API Usage

## Understanding API Keys

### Many APIs require:

### API Keys

## What Is an API Key?

### Simple definition:

### API Key=A Unique IdentifierUsed To Identify Applications

## Real-Life Analogy

Imagine entering a private building.

### You need:

### Access Card

### Without the card:

### Access Denied

### Similarly:

### API Key↓Access Granted

## Visual Diagram

### Application↓API Key↓API Server↓Access Allowed

## Example API Key

### abc123xyz456

Real keys are usually longer.

## Why API Keys Exist

### API providers use keys to:

### Identify UsersTrack UsageLimit AbuseProtect Resources

## API Request Without Key

### Application↓Request↓Rejected

## API Request With Key

### Application↓Request + API Key↓Accepted

## Example Request

```js
fetch("https://api.example.com/data?apikey=123");
```

## Making API Requests

### Most public APIs use:

### GET Requests

because data is usually being retrieved.

## Example

```js
fetch("https://api.example.com/weather");
```

## Request Flow

### Browser↓Fetch Request↓API Server↓JSON Response↓Browser

## Receiving API Data

### Most APIs return:

### JSON

### Example response:

```js
{ "city": "Srinagar", "temperature": 25}
```

## Converting JSON

```js
fetch(url).then(response =>response.json()).then(data =>console.log(data));
```

## Accessing API Data

### Suppose API returns:

```js
{ "city": "Srinagar", "temperature": 25}
```

### Access:

```js
console.log(data.city);
```

### Output:

### Srinagar

### Access:

```js
console.log(data.temperature);
```

### Output:

### 25

## Displaying Data on a Web Page

### HTML:

```html
<h1 id="city"></h1>
```

### JavaScript:

```js
document.getElementById("city").textContent =data.city;
```

### Result:

### Srinagar

appears on screen.

## Complete Example

```js
async function getWeather(){ let response = await fetch( "https://api.example.com/weather" ); let data = await response.json(); console.log( data.temperature );}
```

## Visual Diagram

### API Request↓JSON Response↓JavaScript Object↓Display Data

## Weather App Example

### Flow:

### User Opens App↓Fetch Weather Data↓Weather API↓JSON Response↓Display Temperature

## Movie Search Example

### Flow:

### User Searches Movie↓Fetch Request↓Movie API↓Movie Information↓Display Results

## Example Response

```js
{ "title": "Inception", "year": 2010}
```

### Display:

```js
console.log(data.title);
```

### Output:

### Inception

## API Parameters

Many APIs accept parameters.

### Example:

### Search TermCity NameDate Range

### Example URL:

```js
https://api.example.com/weather?city=Srinagar
```

### Parameter:

### city=Srinagar

## Visual Diagram

### Base URL+Parameter↓Specific Data

## Error Handling

API requests can fail.

### Reasons:

### Wrong URLInvalid API KeyNo InternetServer Failure

## Example

```js
try{ let response = await fetch(url);}catch(error){ console.log(error);}
```

## Checking Response Status

### Example:

```js
if(!response.ok){ throw new Error( "API Request Failed" );}
```

## Common API Errors

## 401

### Unauthorized

### Reason:

### Missing Or Invalid API Key

## 403

### Forbidden

### Reason:

### Permission Denied

## 404

### Not Found

### Reason:

### Incorrect Endpoint

## 500

### Server Error

### Reason:

### Problem On API Server

## Real-World API Workflow

### User Action↓Fetch Request↓API Server↓Database↓JSON Response↓Display Data

## Internal Working

### Example:

```js
fetch(url);
```

### Process:

Create Request↓Send To API↓API Processes Request↓Generate JSON↓Send Response↓Convert To Object↓Display Data

## Common Beginner Mistakes

## Mistake 1

### Ignoring Documentation

Documentation explains how the API works.

Always read it first.

## Mistake 2

### Forgetting API Keys

Many APIs require authentication.

### Without keys:

### Request Fails

## Mistake 3

### Ignoring Error Handling

Always prepare for failures.

## Mistake 4

### Assuming API Data Structure

Always inspect returned JSON.

## Best Practices

✓ Read API documentation carefully.

✓ Store API keys securely.

✓ Handle errors properly.

✓ Validate response data.

✓ Use Async/Await.

✓ Check response status codes.

✓ Avoid unnecessary API requests.

## Mini Exercise

- What is a Public API?

- What is API integration?

- What is an API key?

- Why do APIs require keys?

- Why is documentation important?

## Challenge Exercise

### Create a program that:

### Fetches Weather DataConverts JSONDisplays City NameDisplays Temperature

using Async/Await.

## Real-World Scenario

### Weather Application:

### User Enters City↓Fetch Request↓Weather API↓Weather Data↓Display Forecast

This is one of the most common API integrations used by beginner developers.

## Interview Preparation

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

## Chapter Summary

## Key Terms

## Revision Notes

- Public APIs provide reusable services and data.

- API documentation is critical for successful integration.

- API keys help secure APIs.

- JSON is the most common API response format.

- Fetch API retrieves API data.

- Async/Await simplifies API programming.

- Always handle API failures gracefully.

- Public APIs are widely used in real-world web applications.

## Key Takeaways (recorded)

- Public APIs provide data and services over the internet.
- API integration connects applications to external services.
- Documentation explains how to use APIs.
- API keys identify and authenticate applications.
- Most APIs return JSON data.
- Fetch API is commonly used for API communication.
- Error handling is essential when working with APIs.
- Public APIs power many modern applications.

