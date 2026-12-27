---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L11
title: "JWT (JSON Web Tokens)"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "backend-developer-interview-mastery"
original_slug: "chapter-23-jwt-json-web-tokens"
---

**Summary.** JWT is one of the most widely used authentication methods in modern backend systems, especially for: REST APIs Mobile applications Microservices It is important for interviews because it shows understanding of: Stateless authentication Security concepts…
**Prerequisites.** None recorded.

---

# JWT (JSON Web Tokens)

## Introduction

JWT is one of the most widely used authentication methods in modern backend systems, especially for:

REST APIs

Mobile applications

Microservices

It is important for interviews because it shows understanding of:

Stateless authentication

Security concepts

Token-based systems

## What is JWT?

### Definition

JWT (JSON Web Token) is a compact and secure way of transmitting data between client and server using a token.

## Simple Explanation

### Instead of storing session on the server:

- Server creates a token

- Client stores the token

- Client sends token with every request

## Structure of JWT

### A JWT consists of three parts:

- Header

- Payload

- Signature

### Format

### header.payload.signature

## Header

### Contains:

- Algorithm (e.g., HS256)

- Token type

### Example:

```text
{ "alg": "HS256", "typ": "JWT"}
```

## Payload

Contains user data (claims).

### Example:

```text
{ "user_id": 1, "role": "admin"}
```

## Signature

Used to verify token integrity.

### Generated using:

- Header

- Payload

- Secret key

## How JWT Works

### Step-by-Step Flow

- User logs in

- Server verifies credentials

- Server generates JWT token

- Token is sent to client

- Client stores token

- Client sends token in every request

- Server verifies token

- Access granted or denied

## Flow Diagram

Client → Login Request ↓Server → Verify Credentials ↓Server → Generate JWT ↓Client stores token ↓Client sends token in request ↓Server verifies token ↓Response sent

## Sending JWT in Request

### Header Format

### Authorization: Bearer <token>

## Advantages of JWT

- Stateless (no server storage required)

- Scalable

- Fast authentication

- Works across services

- Easy to use in APIs

## Disadvantages of JWT

- Cannot easily revoke token

- Token size is larger

- Security risk if token is leaked

- Requires proper expiration handling

## Token Expiration

JWT tokens should have expiration time.

### Example:

```text
{ "exp": 1712345678}
```

### Why Important

- Prevent misuse

- Improve security

## Refresh Tokens

Used to generate new access tokens.

### Flow:

- Access token expires

- Client uses refresh token

- Server issues new token

## JWT in FastAPI (Concept)

### Install Library

### pip install python-jose

### Generate Token

```text
from jose import jwtdata = {"user_id": 1}token = jwt.encode(data, "secret", algorithm="HS256")
```

### Verify Token

### jwt.decode(token, "secret", algorithms=["HS256"])

## Protecting Routes

```text
from fastapi import Dependsdef get_current_user(token: str): return jwt.decode(token, "secret", algorithms=["HS256"])@app.get("/protected")def protected(user=Depends(get_current_user)): return {"message": "Access granted"}
```

## Real-World Example: API Access

### Login

- User logs in

- Server returns JWT

### Access Data

- Client sends token

- Server verifies token

- Returns data

## Security Best Practices

- Always use HTTPS

- Keep secret key safe

- Use short expiration time

- Do not store sensitive data in payload

- Use refresh tokens

## Common Mistakes

- Storing passwords in JWT

- Not verifying token

- Using long expiration time

- Exposing secret key

- Not handling token expiry

## JWT vs Session

## Key Concepts to Remember

- JWT is token-based authentication

- Contains header, payload, signature

- Stateless and scalable

- Must be secured properly

- Used in modern APIs

## Interview Questions and Answers

### What is JWT?

A token used for secure communication between client and server.

### What are parts of JWT?

Header, payload, signature.

### Why use JWT?

For stateless and scalable authentication.

### What is Bearer token?

A token sent in Authorization header.

### What is token expiration?

Time after which token becomes invalid.

## Interview Tip

### Explain clearly:

- Structure

- Flow

- Advantages

- Security concerns

## Mini Practice Task

### Think:

### How would you secure /dashboard API?

### Answer:

- Require JWT

- Verify token

- Allow access

## Chapter Summary

## Key Takeaways (recorded)

- JWT is a modern authentication method
- Works using tokens
- Stateless and scalable
- Requires proper security practices

