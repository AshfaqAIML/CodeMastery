---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01-L02
title: "HTTP and HTTPS"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "backend-developer-interview-mastery"
original_slug: "chapter-2-http-and-https"
---

**Summary.** HTTP stands for HyperText Transfer Protocol.
**Prerequisites.** None recorded.

---

# HTTP and HTTPS

## Definition

HTTP stands for HyperText Transfer Protocol.

It is the communication protocol used between the client (browser/app) and the server.

HTTPS stands for HyperText Transfer Protocol Secure.

It is the secure version of HTTP that encrypts data during communication.

## Simple Explanation

### Whenever you:

- Open a website

- Submit a form

- Log into an app

Your browser sends an HTTP request to the server, and the server sends back an HTTP response.

## How HTTP Works (Step-by-Step)

- Client (browser/app) sends a request

- Request goes over the internet to the server

- Server processes the request

- Server sends back a response

- Client displays the result

## Request-Response Cycle

This is the core concept of backend communication.

### Request

### A request is sent by the client and contains:

- URL (endpoint)

- HTTP method

- Headers

- Body (optional)

### Response

### A response is sent by the server and contains:

- Status code

- Headers

- Body (data such as JSON or HTML)

## Structure of an HTTP Request

### Example:

### GET /users HTTP/1.1Host: example.comAuthorization: Bearer token

### Components:

- Method → GET

- Path → /users

- Headers → metadata (auth, content-type)

- Body → optional data (used in POST/PUT)

## Structure of an HTTP Response

### Example:

```text
HTTP/1.1 200 OKContent-Type: application/json{ "name": "Kamraan"}
```

### Components:

- Status line → HTTP version + status code

- Headers → metadata

- Body → actual data

## HTTP Methods (Very Important for Interviews)

### GET

### Used to retrieve data from server

### Example:

- Get user profile

- Fetch products

### Characteristics:

- No data modification

- Safe and idempotent

### POST

### Used to send data and create new resource

### Example:

- Register user

- Add new product

### Characteristics:

- Changes server state

- Not idempotent

### PUT

### Used to update existing data (complete update)

### Example:

- Update user profile

### PATCH

### Used for partial update

### Example:

- Update only email

### DELETE

### Used to remove data

### Example:

- Delete user account

## Idempotency (Important Concept)

An operation is idempotent if repeating it gives the same result.

### Examples:

- GET → idempotent

- PUT → idempotent

- DELETE → idempotent

- POST → not idempotent

## HTTP Status Codes

Status codes tell the result of a request.

### 1xx (Informational)

- Rarely used in interviews

### 2xx (Success)

- 200 OK → Request successful

- 201 Created → Resource created

- 204 No Content → Success but no data

### 3xx (Redirection)

- 301 Moved Permanently

- 302 Found

### 4xx (Client Errors)

- 400 Bad Request

- 401 Unauthorized

- 403 Forbidden

- 404 Not Found

### 5xx (Server Errors)

- 500 Internal Server Error

- 502 Bad Gateway

- 503 Service Unavailable

## Headers (Very Important)

Headers provide additional information about request or response.

### Examples:

- Content-Type → application/json

- Authorization → Bearer token

- User-Agent → browser info

## Content Types

### Common types:

- application/json

- text/html

- multipart/form-data

## Stateless Nature of HTTP

### HTTP is stateless, which means:

- Each request is independent

- Server does not remember previous requests

### Example:

If you login, server does not automatically remember you in next request unless state is stored.

## How State is Managed

### To maintain user session:

- Cookies → stored in browser

- Sessions → stored on server

- Tokens (JWT) → stored on client

## What is HTTPS

HTTPS is HTTP with security.

It uses encryption to protect data during transmission.

## Why HTTPS is Important

### Without HTTPS:

- Data can be intercepted

- Passwords can be stolen

- Sensitive information is exposed

### With HTTPS:

- Data is encrypted

- Communication is secure

- Identity of server is verified

## SSL/TLS (Basic Idea)

HTTPS uses SSL/TLS protocols for encryption.

### Basic flow:

- Client connects to server

- Server sends certificate

- Client verifies certificate

- Secure connection is established

## Real-World Example: Login Request

- User enters username and password

- Browser sends POST request

- Data is encrypted (HTTPS)

- Server verifies credentials

- Server sends response

## Real-World Example: Fetch Products

- Client sends GET request

- Server queries database

- Server returns product list in JSON

- Client displays data

## REST and HTTP Relationship

### REST APIs use HTTP methods:

- GET → fetch data

- POST → create data

- PUT/PATCH → update data

- DELETE → remove data

## Common Mistakes

- Using GET for data modification

- Ignoring status codes

- Not handling errors properly

- Sending sensitive data without HTTPS

## Key Concepts to Remember

- HTTP is communication protocol

- Request and response cycle

- Methods define action

- Status codes define result

- HTTP is stateless

- HTTPS adds security

## Interview Questions and Answers

### What is HTTP?

HTTP is a protocol used for communication between client and server.

### What is the difference between HTTP and HTTPS?

HTTP is not secure, HTTPS encrypts data using SSL/TLS.

### What are HTTP methods?

GET, POST, PUT, PATCH, DELETE used to perform different operations.

### What is a status code?

It is a number returned by server indicating the result of request.

### What is stateless protocol?

Each request is independent and server does not store previous state.

### What is idempotency?

An operation that produces the same result even if repeated multiple times.

## Interview Tip

### Always explain:

- Request structure

- Methods

- Status codes

- Real-world example

## Mini Practice Task

### Question: What happens when you open a website using HTTPS?

### Answer structure:

- Browser sends request

- SSL/TLS handshake happens

- Secure connection established

- Server sends response

- Browser renders page

## Chapter Summary

## Key Takeaways (recorded)

- HTTP is the foundation of web communication
- It follows request-response model
- Methods define actions
- Status codes define outcomes
- HTTPS ensures secure communication
- Stateless nature requires session handling

