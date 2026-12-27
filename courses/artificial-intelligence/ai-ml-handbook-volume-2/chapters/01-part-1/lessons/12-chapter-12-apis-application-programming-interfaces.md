---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH01-L12
title: "APIs (Application Programming Interfaces)"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH01
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-12-apis-application-programming-interfaces"
---

**Summary.** APIs are one of the most important concepts in software development, web applications, cloud computing, and AI/ML deployment.
**Prerequisites.** None recorded.

---

# APIs (Application Programming Interfaces)

APIs are one of the most important concepts in software development, web applications, cloud computing, and AI/ML deployment.

Almost every production AI/ML model is accessed through an API.

### Interviewers frequently ask:

- What is an API?

- Why are APIs needed?

- How do APIs work?

- What is a Request?

- What is a Response?

- What are HTTP Methods?

- What is a REST API?

- What is JSON?

- What are HTTP Status Codes?

- How are APIs used in AI/ML deployment?

## What is an API?

## Definition

### API stands for:

### Application Programming Interface

An API is a set of rules that allows different software systems to communicate with each other.

## Why It Is Used

Applications often need information from other applications.

APIs enable this communication.

## Easy Example

### Food Delivery App:

### Customer App↓API↓Restaurant System

The API transfers information between both systems.

## Important Interview Questions

- What is an API?

- What does API stand for?

## Short Interview Answer

An API is a communication interface that allows software systems to exchange information.

## Quick Revision Sheet

### Application A↓API↓Application B

## Why Are APIs Needed?

## Problem

Applications cannot directly access each other's internal code.

## Solution

Use APIs as communication bridges.

## Easy Example

### Weather App:

### Weather App↓Weather API↓Weather Data

## Important Interview Questions

- Why do we need APIs?

## Short Interview Answer

APIs enable secure and structured communication between software systems.

## Quick Revision Sheet

### Software↓API↓Data Exchange

## How Do APIs Work?

## Definition

APIs follow a request-response model.

## Workflow

### Client↓Request↓Server↓Response↓Client

## Example

### User asks:

### Current Weather

### API Request:

### Send Request

### Server:

### Return Weather Data

## Important Interview Questions

- How does an API work?

## Short Interview Answer

The client sends a request to a server, and the server returns a response.

## Quick Revision Sheet

### Request↓Server↓Response

## What is a Client?

## Definition

The client is the system requesting information.

## Examples

### Web Browser

### Mobile App

### Frontend Application

### AI Application

## Important Interview Questions

- What is a client in an API?

## Short Interview Answer

A client is the system that sends requests to an API.

## What is a Server?

## Definition

The server provides data or services.

## Examples

### Web Server

### Database Server

### AI Model Server

## Important Interview Questions

- What is a server in an API?

## Short Interview Answer

A server receives requests and returns responses.

## What is a Request?

## Definition

A request is a message sent from a client to a server.

## Contains

### URL

### Method

### Headers

### Data

## Example

### GET /weather

## Important Interview Questions

- What is an API request?

## Short Interview Answer

A request is a message sent by a client asking for information or services.

## Quick Revision Sheet

### Client↓Request

## What is a Response?

## Definition

A response is the information returned by the server.

## Example

```py
{ "temperature": 30}
```

## Important Interview Questions

- What is an API response?

## Short Interview Answer

A response is the data returned by the server after processing a request.

## Quick Revision Sheet

### Server↓Response

## HTTP Methods

## Definition

HTTP methods specify the action requested.

## GET

Retrieve data.

### Example:

### Get Weather

## POST

Create data.

### Example:

### Create User

## PUT

Update existing data.

### Example:

### Update Profile

## DELETE

Remove data.

### Example:

### Delete Account

## Important Interview Questions

- Name common HTTP methods.

- Difference between GET and POST?

## Short Interview Answer

GET retrieves data, POST creates data, PUT updates data, and DELETE removes data.

## Quick Revision Sheet

### GETReadPOSTCreatePUTUpdateDELETERemove

## What is REST?

## Definition

### REST stands for:

### Representational State Transfer

REST is an architectural style for designing APIs.

## Why It Is Used

### REST APIs are:

- Simple

- Scalable

- Widely Supported

## Example

### GET /usersPOST /usersDELETE /users/1

## Important Interview Questions

- What is REST?

- What is a REST API?

## Short Interview Answer

A REST API is an API that follows REST principles using HTTP methods and resources.

## Quick Revision Sheet

### REST↓HTTP-Based API

## What is JSON?

## Definition

### JSON stands for:

### JavaScript Object Notation

It is the most common format for API data exchange.

## Example

```py
{ "name": "Kamraan", "role": "AI Engineer"}
```

## Why It Is Used

- Lightweight

- Easy to Read

- Easy to Parse

## Important Interview Questions

- What is JSON?

## Short Interview Answer

JSON is a lightweight format used for exchanging structured data between systems.

## Quick Revision Sheet

### JSON↓Data Exchange Format

## HTTP Status Codes

## Definition

Status codes indicate the result of a request.

## OK

Success.

## Created

Resource created.

## Bad Request

Invalid request.

## Unauthorized

Authentication required.

## Forbidden

Access denied.

## Not Found

Resource missing.

## Internal Server Error

Server failure.

## Important Interview Questions

- What does 404 mean?

- What does 500 mean?

## Short Interview Answer

404 means the resource was not found, while 500 indicates a server-side error.

## Quick Revision Sheet

### Success404 Not Found500 Server Error

## API Architecture

## Workflow

### Client↓API Request↓Server↓Database / Model↓Response

## Important Interview Questions

- Explain API architecture.

## Short Interview Answer

API architecture consists of clients, servers, requests, processing logic, and responses.

## APIs in AI/ML Deployment

This is one of the most important interview topics.

## Workflow

### User↓Frontend↓API↓ML Model↓Prediction↓API Response

## Example

### User uploads image:

### Chest X-Ray

### Model predicts:

### Pneumonia

API returns result.

## Important Interview Questions

- Why are APIs important in AI/ML?

## Short Interview Answer

APIs expose machine learning models so applications can use predictions.

## Quick Revision Sheet

### User↓API↓Model↓Prediction

## REST API Example

## Endpoint

### POST /predict

## Request

```py
{ "age": 25, "salary": 50000}
```

## Response

```py
{ "prediction": "Approved"}
```

## Important Interview Questions

- Explain a prediction API.

## Short Interview Answer

A prediction API receives input data, sends it to a model, and returns predictions.

## Advantages of APIs

## Definition

Benefits of APIs.

### Communication

### Scalability

### Reusability

### Automation

### Integration

## Important Interview Questions

- Advantages of APIs?

## Short Interview Answer

APIs enable communication, integration, automation, and scalability.

## Quick Revision Sheet

### ✓ Communication✓ Integration✓ Scalability

## Limitations of APIs

## Definition

Challenges of APIs.

### Security Risks

### Network Dependency

### Maintenance Requirements

### Latency

## Important Interview Questions

- Limitations of APIs?

## Short Interview Answer

APIs depend on networks and require proper security and maintenance.

## Quick Revision Sheet

### ✗ Network Dependency✗ Security Risks

## Frequently Asked Interview Questions

## Q1. What is an API?

### Answer

A communication interface between software systems.

## Q2. What does API stand for?

### Answer

Application Programming Interface.

## Q3. How does an API work?

### Answer

Clients send requests and servers return responses.

## Q4. What is a Request?

### Answer

A message sent from a client to a server.

## Q5. What is a Response?

### Answer

The data returned by a server.

## Q6. What is REST?

### Answer

Representational State Transfer.

## Q7. What is JSON?

### Answer

A lightweight data exchange format.

## Q8. Name common HTTP methods.

### Answer

GET, POST, PUT, DELETE.

## Q9. What does 404 mean?

### Answer

Resource not found.

## Q10. Why are APIs important in AI/ML deployment?

### Answer

They expose machine learning models to external applications.

## Chapter 10.4 Quick Revision Sheet

API↓Communication LayerWorkflow:Client↓Request↓Server↓ResponseHTTP Methods:GETPOSTPUTDELETEREST:HTTP-Based ArchitectureJSON:Data Exchange FormatAI/ML:Model↓API↓Prediction

## Ultimate Interview Cheat Sheet

APIDefinition:Software Communication InterfaceComponents:ClientServerRequestResponseREST API:GETPOSTPUTDELETEData Format:JSONStatus Codes:200 OK404 Not Found500 Server ErrorAI/ML Deployment:User↓API↓Model↓PredictionInterview Tip:API=Bridge Between Applications

## Top Interview Questions from Chapter 10.4

- What is an API?

- What does API stand for?

- How does an API work?

- What is a Request?

- What is a Response?

- What is REST?

- What is JSON?

- Name common HTTP methods.

- What does 404 mean?

- Why are APIs important in AI/ML deployment?

### Model Answer

### Why are APIs important in AI/ML deployment?

APIs allow external applications to communicate with machine learning models. They receive input data, send it to the model, and return predictions, making models accessible to users and applications.

### Progress Check

✓ Chapter 10.1 Git Fundamentals✓ Chapter 10.2 GitHub Fundamentals✓ Chapter 10.3 Docker✓ Chapter 10.4 APIs

