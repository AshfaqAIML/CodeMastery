---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01-L01
title: "Client-Server Architecture"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "backend-developer-interview-mastery"
original_slug: "chapter-1-client-server-architecture"
---

**Summary.** It is the basic structure used in almost all modern applications such as websites, mobile apps, and web services.
**Prerequisites.** None recorded.

---

# Client-Server Architecture

## Definition

### Client-Server Architecture is a system design in which:

- A client sends requests

- A server processes those requests and returns responses

It is the basic structure used in almost all modern applications such as websites, mobile apps, and web services.

## Simple Explanation

- Client = The user side (browser or mobile app)

- Server = The system that handles logic and data

The client never directly communicates with the database.

All communication happens through the server.

## Basic Working Flow

### When a user uses an application, the following steps occur:

- Client sends a request to the server

- Server receives the request

- Server processes the request

- Server interacts with the database if needed

- Server sends a response back

- Client displays the result

## Flow Diagram (Text-Based)

[ Client (Browser / App) ] ↓ Request[ Server (Backend) ] ↓[ Database ] ↑[ Server Response ] ↑[ Client ]

## Components of Client-Server Architecture

### Client

The client is the system that initiates requests.

### Examples:

- Web browsers

- Mobile applications

- Desktop applications

### Responsibilities:

- Sends requests

- Displays responses

### Server

The server is responsible for processing requests.

### Responsibilities:

- Executes application logic

- Handles authentication

- Communicates with database

- Sends responses

### Database

The database stores all application data.

### Examples:

- User information

- Product data

- Orders

## Types of Client-Server Architecture

### Two-Tier Architecture

### Structure:

Client communicates directly with the server (which includes database).

### Characteristics:

- Simple design

- Faster communication

### Limitations:

- Not scalable

- Less secure

### Three-Tier Architecture

### Structure:

### Client → Backend Server → Database

### Layers:

- Presentation layer (frontend)

- Application layer (backend logic)

- Data layer (database)

### Advantages:

- Better scalability

- Improved security

- Easier maintenance

### N-Tier Architecture

Used in large-scale systems.

### Structure:

Multiple layers such as API layer, service layer, and data layer.

### Advantages:

- Highly scalable

- Modular and flexible

- Used in enterprise systems

## Real-World Example: Video Streaming

### When a user plays a video:

- Client sends request to server

- Server processes request

- Server retrieves video data

- Server sends response

- Client plays video

## Request and Response Structure

### Request Contains

- URL (endpoint)

- HTTP method (GET, POST, etc.)

- Headers

- Body (optional data)

### Response Contains

- Status code (200, 404, 500)

- Data (JSON or HTML)

- Headers

## Stateless Nature of Communication

### HTTP is a stateless protocol, which means:

- Each request is independent

- Server does not remember previous requests

### Example:

- After login, the server does not automatically remember the user unless a mechanism is used

## How State is Managed

### To maintain user sessions, systems use:

- Cookies

- Sessions

- Tokens (such as JWT)

## Advantages of Client-Server Architecture

- Centralized data control

- Better security management

- Scalable system design

- Easier updates and maintenance

## Disadvantages

- Server failure affects entire system

- Requires network connectivity

- Higher infrastructure cost

## Real-World Use Case: Online Shopping System

- User searches for a product

- Client sends request

- Server processes the request

- Database returns product data

- Server sends response

- Client displays results

## Common Mistakes

- Assuming client directly accesses database

### All communication must go through server

- Ignoring stateless nature

### Important for authentication design

- Not understanding layered structure

### Important for system design interviews

## Key Concepts to Remember

- Client sends request

- Server processes request

- Database stores data

- Communication happens through APIs

- HTTP is stateless

## Interview Questions and Answers

### What is client-server architecture?

It is a model where the client sends requests and the server processes them and returns responses.

### What are the main responsibilities of a server?

- Process requests

- Execute business logic

- Communicate with database

- Send responses

### What is a stateless protocol?

A stateless protocol means each request is independent and the server does not store previous request data.

### Difference between two-tier and three-tier architecture?

- Two-tier: Client communicates directly with server/database

- Three-tier: Separate layers for frontend, backend, and database

### Why is client-server architecture important?

It provides centralized control, scalability, and secure data handling.

## Interview Tip

### While answering, always include:

- Flow explanation

- Layer structure

- Real-world example

## Mini Practice Task

### Question: What happens when you open a website?

### Answer structure:

- Browser sends request

- Server processes request

- Server sends HTML, CSS, JS

- Browser renders the page

## Chapter Summary

## Key Takeaways (recorded)

- Client-server architecture is the base of web applications
- Client sends request and server responds
- Database stores data
- Communication is stateless
- Used in almost all systems

