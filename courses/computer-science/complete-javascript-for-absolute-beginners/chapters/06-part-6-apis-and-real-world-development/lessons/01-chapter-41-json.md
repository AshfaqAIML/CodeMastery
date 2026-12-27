---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06-L01
title: "Chapter 41 — JSON"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "json,key-value-pair,json-string,json-object,json-parse,json-stringify,data-exchange,api-response,nested-json,json-array"
original_slug: "chapter-41-json"
---

**Summary.** Modern web applications constantly exchange data.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand JSON
- Understand JSON syntax
- Convert JavaScript objects to JSON
- Convert JSON to JavaScript objects
- Understand JSON.parse()
- Understand JSON.stringify()
- Use JSON with APIs
- Avoid common JSON mistakes

---

# Chapter 41 — JSON

# Chapter Introduction

Modern web applications constantly exchange data.

Examples:

```text
Instagram

↓

Posts Data
YouTube

↓

Video Data
Amazon

↓

Product Data
Weather App

↓

Weather Data
```

But an important question arises:

How Is Data Sent Between Systems?

Consider:

```text
Browser

↓

Internet

↓

Server

↓

Database
```

All these systems need a common format for exchanging information.

That format is usually:

JSON

JSON is one of the most important technologies in modern web development.

Whenever you work with:

- APIs

- React

- Node.js

- Databases

- Mobile Apps

- Cloud Services

you will encounter JSON.

Understanding JSON is essential before learning:

- Fetch API

- REST APIs

- Public APIs

# Why JSON Exists

Imagine two people speaking different languages.

Person A:

English

Person B:

Japanese

Communication becomes difficult.

A common language solves the problem.

Similarly:

```text
Browser

↓

Server

↓

Database
```

may use different technologies.

JSON provides a common language for data exchange.

# What Is JSON?

JSON stands for:

JavaScript Object Notation

Despite the name:

JSON Is Not JavaScript

It is a data format inspired by JavaScript object syntax.

# Simple Definition

- JSON

- =

- A Text Format Used To Store And Exchange Data

# Visual Diagram

```text
Application A

↓

JSON

↓

Application B
```

# Real-Life Analogy

Imagine a shipping label.

- Name

- Address

- Phone Number

- Package Information

The label follows a standard format.

Anyone can read it.

JSON works similarly.

It organizes information in a standard format that computers can understand.

# First JSON Example

```js
{
  "name": "Kamraan",
  "age": 24,
  "city": "Srinagar"
}
```

This is JSON data.

# Understanding JSON Structure

JSON stores information as:

```text
Key

↓

Value
```

Example:

```js
{
  "name": "Kamraan"
}
```

Here:

```text
Key → "name"

Value → "Kamraan"
```

# Visual Diagram

```text
"name"

↓

"Kamraan"
```

# Multiple Values

```js
{
  "name": "Kamraan",
  "age": 24,
  "city": "Srinagar"
}
```

# Breakdown

```text
name → Kamraan

age → 24

city → Srinagar
```

# JSON Rules

JSON has strict rules.

## Rule 1

Keys must use double quotes.

Correct:

```js
{
  "name": "Kamraan"
}
```

Wrong:

```js
{
  name: "Kamraan"
}
```

## Rule 2

Strings use double quotes.

Correct:

```js
{
  "city": "Srinagar"
}
```

Wrong:

```js
{
  "city": 'Srinagar'
}
```

## Rule 3

No functions allowed.

Wrong:

```js
{
  "greet": function(){}
}
```

JSON cannot store functions.

## Rule 4

No comments allowed.

Wrong:

```js
{
  // User Name
  "name": "Kamraan"
}
```

# Supported JSON Data Types

JSON supports:

- String

- Number

- Boolean

- Object

- Array

- null

# String Example

```js
{
  "name": "Kamraan"
}
```

# Number Example

```js
{
  "age": 24
}
```

# Boolean Example

```js
{
  "isStudent": true
}
```

# null Example

```js
{
  "middleName": null
}
```

# Array Example

```js
{
  "skills": [
    "HTML",
    "CSS",
    "JavaScript"
  ]
}
```

# Object Example

```js
{
  "address": {
    "city": "Srinagar",
    "country": "India"
  }
}
```

# Visual Diagram

```text
User

├── name

├── age

├── skills

└── address
```

# JSON vs JavaScript Object

Many beginners confuse these.

JavaScript Object:

```js
let user = {

    name: "Kamraan",

    age: 24

};
```

JSON:

```js
{
  "name": "Kamraan",
  "age": 24
}
```

# Major Difference

JavaScript Object:

name: "Kamraan"

Quotes optional.

JSON:

"name": "Kamraan"

Quotes required.

# Converting Object to JSON

JavaScript provides:

JSON.stringify()

# Why?

Computers often need text data for transmission.

# Example

```js
let user = {

    name: "Kamraan",

    age: 24

};

let jsonData =
JSON.stringify(user);

console.log(jsonData);
```

# Output

```js
{"name":"Kamraan","age":24}
```

# Visual Diagram

```text
JavaScript Object

↓

JSON.stringify()

↓

JSON String
```

# Line-by-Line Explanation

```js
let user = {

    name: "Kamraan",

    age: 24

};
```

Creates an object.

```js
JSON.stringify(user);
```

Converts object to JSON text.

# Why stringify?

Used when sending data to:

- Server

- API

- Database

# Converting JSON to Object

JavaScript provides:

JSON.parse()

# Why?

Received JSON must become a JavaScript object.

# Example

```js
let jsonData =
'{"name":"Kamraan","age":24}';

let user =
JSON.parse(jsonData);

console.log(user);
```

# Output

```js
{name: "Kamraan", age: 24}
```

# Visual Diagram

```text
JSON String

↓

JSON.parse()

↓

JavaScript Object
```

# Accessing Parsed Data

Example:

```js
console.log(user.name);
```

**Output:**

```text
Kamraan
```

# Complete Flow

```js
let user = {

    name: "Kamraan",

    age: 24

};

let json =
JSON.stringify(user);

let parsed =
JSON.parse(json);

console.log(parsed.name);
```

**Output:**

```text
Kamraan
```

# Real-World Example

Suppose a weather server sends:

```js
{
  "temperature": 25,
  "city": "Srinagar"
}
```

Browser receives:

JSON Data

Then:

JSON.parse()

converts it into an object.

Then:

weather.temperature

can be used.

# Nested JSON

Example:

```js
{
  "name": "Kamraan",
  "address": {
    "city": "Srinagar",
    "country": "India"
  }
}
```

# Accessing Nested Data

user.address.city

**Output:**

```text
Srinagar
```

# JSON Arrays

Example:

```js
{
  "courses": [
    "HTML",
    "CSS",
    "JavaScript"
  ]
}
```

# Accessing Array Values

user.courses[0]

**Output:**

```text
HTML
```

# Internal Working

Example:

```js
JSON.stringify(user);
```

Process:

```text
Object

↓

Convert To Text

↓

JSON String
```

Example:

```js
JSON.parse(json);
```

Process:

```text
JSON String

↓

Parse Data

↓

Create Object
```

# Common Beginner Mistakes

## Mistake 1

Using Single Quotes in JSON

Wrong:

```js
{
  'name': 'Kamraan'
}
```

Correct:

```js
{
  "name": "Kamraan"
}
```

## Mistake 2

Forgetting Quotes Around Keys

Wrong:

```js
{
  name: "Kamraan"
}
```

Correct:

```js
{
  "name": "Kamraan"
}
```

## Mistake 3

Trying to Store Functions

Wrong:

```js
{
  "greet": function(){}
}
```

JSON cannot store functions.

## Mistake 4

Confusing Object and JSON

Objects:

```js
{}
```

inside JavaScript.

JSON:

Text Format

for data exchange.

# Best Practices

✓ Use valid JSON syntax.

✓ Always use double quotes.

✓ Validate JSON before use.

✓ Use JSON.stringify() when sending data.

✓ Use JSON.parse() when receiving data.

✓ Keep JSON structure clean and organized.

# Mini Exercise

- What does JSON stand for?

- Why is JSON used?

- What is JSON.stringify()?

- What is JSON.parse()?

- Can JSON store functions?

# Challenge Exercise

Convert this object to JSON:

```js
let product = {

    name: "Laptop",

    price: 50000

};
```

Then convert it back to an object.

# Real-World Scenario

When a user opens a weather application:

```text
Browser

↓

API Request

↓

Weather Server

↓

JSON Response

↓

JSON.parse()

↓

Display Weather
```

JSON acts as the bridge between systems.

# Interview Preparation

### Beginner Questions

- What is JSON?

- What does JSON stand for?

- Why is JSON important?

- What is the difference between JSON and JavaScript objects?

- What does JSON.stringify() do?

- What does JSON.parse() do?

- Can JSON store functions?

- Why are double quotes required?

- What data types does JSON support?

- Why do APIs commonly use JSON?

- JSON stands for JavaScript Object Notation.

- JSON is a text format for data exchange.

- JSON uses key-value pairs.

- Keys and strings must use double quotes.

- JSON.stringify() converts objects to JSON strings.

- JSON.parse() converts JSON strings to JavaScript objects.

- JSON is heavily used in APIs and web applications.

- Understanding JSON is essential before learning APIs and Fetch.

# Key Terms

- JSON

- Key-Value Pair

- JSON String

- JSON Object

- JSON.parse()

- JSON.stringify()

- Data Exchange

- API Response

- Nested JSON

- JSON Array

# Revision Notes

- JSON is the most common data format on the web.

- JSON is text, not a JavaScript object.

- JSON uses strict syntax rules.

- JSON.stringify() converts objects into JSON strings.

- JSON.parse() converts JSON strings into objects.

- APIs commonly send JSON responses.

- Mastering JSON is essential for modern web development.

## Learning Objectives (recorded)

- Understand JSON
- Understand JSON syntax
- Convert JavaScript objects to JSON
- Convert JSON to JavaScript objects
- Understand JSON.parse()
- Understand JSON.stringify()
- Use JSON with APIs
- Avoid common JSON mistakes

## Key Takeaways (recorded)

- JSON stands for JavaScript Object Notation.
- JSON is a text format for data exchange.
- JSON uses key-value pairs.
- Keys and strings must use double quotes.
- JSON.stringify() converts objects to JSON strings.
- JSON.parse() converts JSON strings to JavaScript objects.
- JSON is heavily used in APIs and web applications.
- Understanding JSON is essential before learning APIs and Fetch.

