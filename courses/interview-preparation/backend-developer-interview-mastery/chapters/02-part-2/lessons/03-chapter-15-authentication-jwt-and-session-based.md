---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L03
title: "Authentication (JWT and Session-Based)"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "backend-developer-interview-mastery"
original_slug: "chapter-15-authentication-jwt-and-session-based"
---

**Summary.** Authentication is one of the most critical parts of backend development. Every real-world application needs to: Identify users Protect data Control access In this chapter, you will learn: What authentication is Difference between authentication and…
**Prerequisites.** None recorded.

---

# Authentication (JWT and Session-Based)

## Introduction

Authentication is one of the most critical parts of backend development.

Every real-world application needs to:

Identify users

Protect data

Control access

In this chapter, you will learn:

What authentication is

Difference between authentication and authorization

Session-based authentication

JWT (token-based authentication)

How authentication works in real systems

## What is Authentication?

### Definition

Authentication is the process of verifying who the user is.

### Example:

- Logging into an account using username and password

## What is Authorization?

### Definition

Authorization is the process of determining what the user is allowed to do.

### Example:

- Admin can delete users

- Normal user cannot

## Difference Between Authentication and Authorization

## Real-World Example

### Login Flow

- User enters credentials

- System verifies identity (authentication)

- System assigns permissions (authorization)

## Part 1: Session-Based Authentication

## What is Session-Based Authentication?

### In session-based authentication:

- Server stores user session

- Client stores session ID

## How It Works

### Step-by-Step Flow

- User logs in

- Server verifies credentials

- Server creates a session

- Server stores session in memory/database

- Server sends session ID to client (cookie)

- Client sends session ID with every request

- Server validates session

## Diagram

Client → Login Request ↓Server → Creates Session ↓Client receives Session ID (Cookie) ↓Client sends Session ID with requests ↓Server verifies session

## Advantages of Session-Based Authentication

- Easy to implement

- More control on server

- Can invalidate sessions anytime

## Disadvantages

- Requires server storage

- Not scalable for large systems

- Session management complexity

## Example Concept

```text
session = {}def login(user): session["user"] = user
```

## Part 2: JWT (Token-Based Authentication)

## What is JWT?

JWT stands for JSON Web Token.

### It is a token-based authentication method where:

- Server generates a token

- Client stores the token

- Token is sent with every request

## Structure of JWT

### JWT has three parts:

- Header

- Payload

- Signature

### Example

### header.payload.signature

## How JWT Works

### Step-by-Step Flow

- User logs in

- Server verifies credentials

- Server generates JWT token

- Token sent to client

- Client stores token

- Client sends token in headers

- Server verifies token

## Diagram

Client → Login Request ↓Server → Generates Token ↓Client stores token ↓Client sends token in headers ↓Server verifies token

## Example Header

### Authorization: Bearer <token>

## Advantages of JWT

- Stateless (no server storage needed)

- Scalable

- Works well with APIs

- Easy to use in microservices

## Disadvantages

- Cannot easily invalidate token

- Token expiration must be handled

- Security risk if token is leaked

## Session vs JWT Comparison

## When to Use Session

- Small applications

- Server-rendered apps

- High control required

## When to Use JWT

- REST APIs

- Mobile apps

- Microservices

- Scalable systems

## Password Security

## Never Store Plain Passwords

### Wrong:

### password = "123456"

## Use Hashing

Hashing converts password into unreadable format.

### Example

```text
import hashlibpassword = "123456"hashed = hashlib.sha256(password.encode()).hexdigest()
```

## Best Practice

### Use libraries:

- bcrypt

- passlib

## Authentication in FastAPI (Concept)

## Example JWT Flow

from fastapi import Dependsdef get_current_user(token): # verify token return user

## Protect Routes

```text
@app.get("/protected")def protected(user=Depends(get_current_user)): return {"message": "Access granted"}
```

## Real-World Example: Social Media App

### Login

- User logs in

- Server returns JWT

### Access Feed

- Client sends token

- Server verifies token

- Returns feed

## Common Mistakes

- Storing passwords in plain text

- Not validating tokens

- Using long-lived tokens

- Not handling token expiration

- Exposing tokens in URLs

## Key Concepts to Remember

- Authentication verifies identity

- Authorization controls access

- Session stores data on server

- JWT stores data on client

- Passwords must be hashed

## Interview Questions and Answers

### What is authentication?

It is the process of verifying user identity.

### What is JWT?

A token-based authentication method used in APIs.

### Difference between session and JWT?

Session stores data on server, JWT stores token on client.

### Why use hashing?

To securely store passwords.

### What is Authorization header?

### Header used to send token:

### Authorization: Bearer token

## Interview Tip

### Explain using flow:

- Login

- Token/session creation

- Request validation

## Mini Practice Task

### Think:

### How would you secure an API /profile?

### Answer:

- Require login

- Verify token/session

- Return user data

## Chapter Summary

## Part 4: Databases

## Key Takeaways (recorded)

- Authentication verifies user identity
- Session and JWT are two main methods
- JWT is widely used in APIs
- Password security is critical
- Authentication is essential for all backend systems

