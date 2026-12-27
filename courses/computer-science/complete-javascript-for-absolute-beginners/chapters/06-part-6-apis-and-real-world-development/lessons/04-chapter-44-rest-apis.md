---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06-L04
title: "Chapter 44 — REST APIs"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "api,rest,rest-api,resource,endpoint,crud,get,post,put,delete"
original_slug: "chapter-44-rest-apis"
---

**Summary.** In the previous chapters, we learned: HTTP Requests Responses Fetch API Now we are ready to understand one of the most important concepts in modern web development: REST APIs Almost every modern application uses REST APIs.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand REST APIs
- Understand REST principles
- Understand resources
- Understand endpoints
- Understand CRUD operations
- Use HTTP methods correctly
- Understand REST request flow
- Work with real-world APIs

---

# Chapter 44 — REST APIs

# Chapter Introduction

In the previous chapters, we learned:

- HTTP

- Requests

- Responses

- Fetch API

Now we are ready to understand one of the most important concepts in modern web development:

REST APIs

Almost every modern application uses REST APIs.

Examples:

- Facebook

- Instagram

- Netflix

- YouTube

- Amazon

all use APIs to exchange data between clients and servers.

When you:

- Login

- View Posts

- Search Videos

- Add Products To Cart

- Place Orders

REST APIs are often working behind the scenes.

Understanding REST APIs is essential before working with:

- React

- Node.js

- Backend Development

- Full-Stack Development

# Why REST APIs Exist

Imagine a library.

The library contains:

- Books

- Authors

- Categories

- Members

You need a structured way to:

- Add Books

- Read Books

- Update Books

- Delete Books

Similarly, applications contain data.

Examples:

- Users

- Products

- Orders

- Posts

- Comments

Applications need a standardized way to manage this data.

REST provides that standard.

# What Is an API?

Before understanding REST APIs, we must understand:

API

API stands for:

Application Programming Interface

Simple definition:

- API

- =

- A Bridge That Allows

- Different Software Systems

- To Communicate

# Visual Diagram

```text
Application

↓

API

↓

Server

↓

Database
```

# Real-Life Analogy

Imagine a restaurant.

You:

Customer

Kitchen:

Server

Waiter:

API

Process:

```text
Customer

↓

Order

↓

Waiter

↓

Kitchen

↓

Food

↓

Waiter

↓

Customer
```

The waiter acts as the bridge.

Similarly:

```text
API

↓

Bridge Between Client And Server
```

# What Does REST Mean?

REST stands for:

Representational State Transfer

The name sounds complicated.

Fortunately, the concept is simpler.

# Simple Definition

- REST

- =

- A Set Of Rules

- For Designing Web APIs

# Why REST Is Popular

REST provides:

- Consistency

- Simplicity

- Scalability

- Flexibility

Because of these advantages, REST became the most popular API architecture.

# What Is a REST API?

Simple definition:

- REST API

- =

- An API That Follows

- REST Principles

# Visual Diagram

```text
Client

↓

REST API

↓

Server

↓

Database
```

# REST Principle 1 — Resources

REST organizes data into:

Resources

# What Is a Resource?

A resource is any piece of data.

Examples:

- Users

- Products

- Orders

- Comments

- Posts

# Visual Diagram

```text
Application

├── Users

├── Products

├── Orders

└── Reviews
```

# Example Resources

- /users

- /products

- /orders

- /posts

Each represents a resource collection.

# REST Principle 2 — Endpoints

Resources are accessed through:

Endpoints

# What Is an Endpoint?

An endpoint is a URL representing a resource.

Example:

Here:

/users

is the endpoint.

# More Examples

- /users

- /products

- /orders

- /comments

# Visual Diagram

```text
API

├── /users

├── /products

├── /orders

└── /comments
```

# REST Principle 3 — HTTP Methods

REST APIs use HTTP methods.

Remember:

- GET

- POST

- PUT

- DELETE

Each method performs a different action.

# CRUD Operations

REST APIs are built around:

CRUD

CRUD stands for:

- Create

- Read

- Update

- Delete

# Visual Diagram

```text
CRUD

├── Create

├── Read

├── Update

└── Delete
```

# Create

Purpose:

Add New Data

HTTP Method:

POST

Example

Create User:

POST /users

Visual Diagram

```text
Client

↓

POST

↓

New User Created
```

# Read

Purpose:

Retrieve Data

HTTP Method:

GET

Example:

GET /users

Visual Diagram

```text
Client

↓

GET

↓

Receive Users
```

# Update

Purpose:

Modify Existing Data

HTTP Method:

PUT

Example:

PUT /users/5

Visual Diagram

```text
Client

↓

PUT

↓

Update User
```

# Delete

Purpose:

Remove Data

HTTP Method:

DELETE

Example:

DELETE /users/5

Visual Diagram

```text
Client

↓

DELETE

↓

User Removed
```

# CRUD and HTTP Mapping

```text
Create

↓

POST
Read

↓

GET
Update

↓

PUT
Delete

↓

DELETE
```

# REST API Examples

## Get All Users

GET /users

Response:

```js
[
  {
    "id": 1,
    "name": "Kamraan"
  }
]
```

## Get Single User

GET /users/1

Response:

```js
{
  "id": 1,
  "name": "Kamraan"
}
```

## Create User

POST /users

Request Body:

```js
{
  "name": "Kamraan"
}
```

## Update User

PUT /users/1

Request Body:

```js
{
  "name": "Mohammad Kamraan"
}
```

## Delete User

DELETE /users/1

# REST Request Flow

Suppose a user opens a profile page.

Process:

```text
Browser

↓

GET /users/1

↓

Server

↓

Database

↓

User Data Found

↓

JSON Response

↓

Browser Displays Profile
```

# REST Response Example

```js
{
  "id": 1,
  "name": "Kamraan",
  "city": "Srinagar"
}
```

# Why JSON Is Common In REST APIs

REST APIs usually exchange:

JSON Data

Because JSON is:

- Easy To Read

- Easy To Parse

- Language Independent

# Real-World Example — E-Commerce

Resources:

- /products

- /orders

- /customers

- /reviews

Actions:

- GET /products

- POST /orders

- PUT /customers/5

- DELETE /reviews/3

# Real-World Example — Social Media

Resources:

- /users

- /posts

- /comments

- /messages

Actions:

- GET /posts

- POST /comments

- PUT /users/10

- DELETE /messages/8

# REST API Using Fetch

Example:

```js
fetch(
    ""
)
.then(response =>
    response.json()
)
.then(data =>
    console.log(data)
);
```

# Async/Await Version

```js
async function getUsers(){

    let response =
    await fetch(
        ""
    );

    let data =
    await response.json();

    console.log(data);

}
```

# Internal Working

Example:

GET /users

Process:

```text
Client Sends Request

↓

Server Receives Request

↓

Database Query

↓

JSON Created

↓

Response Sent

↓

Client Displays Data
```

# Common Beginner Mistakes

## Mistake 1

Confusing REST with HTTP

HTTP:

Communication Protocol

REST:

API Design Style

## Mistake 2

Using Wrong HTTP Method

Wrong:

GET /createUser

Correct:

POST /users

## Mistake 3

Ignoring Resources

REST focuses on:

Resources

not actions.

Wrong:

/deleteUser

Better:

DELETE /users/5

## Mistake 4

Using Inconsistent Endpoints

Bad:

- /getProducts

- /listUsers

- /createOrder

Better:

- /products

- /users

- /orders

# Best Practices

✓ Use nouns for resources.

✓ Use correct HTTP methods.

✓ Return JSON responses.

✓ Keep endpoints consistent.

✓ Use meaningful status codes.

✓ Follow REST conventions.

✓ Read API documentation carefully.

# Mini Exercise

- What does REST stand for?

- What is a REST API?

- What is a resource?

- What is an endpoint?

- What does CRUD stand for?

# Challenge Exercise

Match the operation:

- Create Product

- Read Product

- Update Product

- Delete Product

With:

- POST

- GET

- PUT

- DELETE

# Real-World Scenario

Online Shopping Application:

```text
User Opens Products Page

↓

GET /products

↓

Server Returns Products

↓

User Adds Product

↓

POST /cart

↓

Server Updates Cart

↓

User Places Order

↓

POST /orders

↓

Order Created
```

REST APIs make this workflow possible.

# Interview Preparation

### Beginner Questions

- What is an API?

- What does REST stand for?

- What is a REST API?

- What is a resource?

- What is an endpoint?

- What is CRUD?

- Which HTTP method creates data?

- Which HTTP method retrieves data?

- Why is JSON commonly used in REST APIs?

- Why are REST APIs popular?

- REST stands for Representational State Transfer.

- REST is a set of rules for designing APIs.

- REST APIs organize data as resources.

- Resources are accessed through endpoints.

- CRUD operations define common data actions.

- POST creates data.

- GET reads data.

- PUT updates data.

- DELETE removes data.

- REST APIs commonly exchange JSON data.

# Key Terms

- API

- REST

- REST API

- Resource

- Endpoint

- CRUD

- GET

- POST

- PUT

- DELETE

# Revision Notes

- REST is the most popular API architecture.

- Resources represent application data.

- Endpoints identify resources.

- CRUD operations map to HTTP methods.

- JSON is the standard REST data format.

- REST APIs power modern web applications.

- Understanding REST is essential for frontend and backend development.

## Learning Objectives (recorded)

- Understand REST APIs
- Understand REST principles
- Understand resources
- Understand endpoints
- Understand CRUD operations
- Use HTTP methods correctly
- Understand REST request flow
- Work with real-world APIs

## Key Takeaways (recorded)

- REST stands for Representational State Transfer.
- REST is a set of rules for designing APIs.
- REST APIs organize data as resources.
- Resources are accessed through endpoints.
- CRUD operations define common data actions.
- POST creates data.
- GET reads data.
- PUT updates data.
- DELETE removes data.
- REST APIs commonly exchange JSON data.

