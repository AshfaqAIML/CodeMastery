---
lesson_id: PYTHON-ENGINEERING-CH04-L07
title: "Authentication & JWT"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "python-mastery"
original_slug: "chapter-43-authentication-jwt"
---

**Summary.** Most web applications need to identify users and control access to resources.
**Prerequisites.** None recorded.

---

# Authentication & JWT

## Concept Explanation

Most web applications need to identify users and control access to resources.

### Examples:

### Login systemsOnline bankingE-commerce accountsAdmin dashboards

Without authentication, anyone could access sensitive data.

Authentication verifies who the user is.

Authorization determines what the user is allowed to do.

### Example:

### User logs in → Server verifies identity → Access granted

Modern APIs often use JWT (JSON Web Token) for authentication.

## Authentication vs Authorization

### Example:

### Login → AuthenticationAccess admin dashboard → Authorization

Both are essential for secure systems.

## Traditional Session Authentication

Older systems used sessions.

### Workflow:

User logs inServer creates session IDSession stored on serverBrowser stores session cookie

Each request sends the cookie to the server.

### Problem:

### Sessions require server storageHard to scale across multiple servers

Because of this limitation, modern APIs often use token-based authentication.

## Token-Based Authentication

Token authentication works differently.

### Workflow:

User logs inServer generates tokenClient stores tokenClient sends token with each requestServer verifies token

Tokens remove the need for server-side session storage.

## What is JWT

JWT (JSON Web Token) is a secure token used for authentication.

A JWT contains three parts.

### HeaderPayloadSignature

### Structure example:

### xxxxx.yyyyy.zzzzz

Each part is encoded using Base64.

## JWT Structure

### Header

Contains token type and algorithm.

### Example:

```py
{ "alg": "HS256", "typ": "JWT"}
```

### Payload

Contains user information.

### Example:

```py
{ "user_id": 10, "username": "Ali"}
```

### Signature

Ensures token authenticity.

### Generated using:

### Header + Payload + Secret Key

This prevents token tampering.

## Authentication Workflow with JWT

### Typical flow:

User enters username and password ↓Server verifies credentials ↓Server generates JWT token ↓Client stores token ↓Client sends token in future requests

### Example request header:

Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

## Installing JWT Library

Install Python JWT library.

### pip install python-jose

### Import:

### from jose import jwt

## Creating a JWT Token

### Example:

```py
from jose import jwtSECRET_KEY = "mysecretkey"data = {"user_id": 1}token = jwt.encode(data, SECRET_KEY, algorithm="HS256")print(token)
```

This generates a token for authentication.

## Verifying JWT Token

### Example verification:

### decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])print(decoded)

If the token is invalid, verification fails.

## JWT Authentication in FastAPI

Example API login endpoint.

```py
from fastapi import FastAPIfrom jose import jwtapp = FastAPI()SECRET_KEY = "secret"@app.post("/login")def login(): token = jwt.encode({"user_id":1}, SECRET_KEY, algorithm="HS256") return {"token": token}
```

Client receives token after login.

## Protected API Routes

Example protected route.

```py
from fastapi import Depends@app.get("/profile")def get_profile(token: str): payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"]) return {"user": payload}
```

Only valid tokens allow access.

## Token Expiration

Tokens usually include expiration time.

### Example payload:

```py
{ "user_id":1, "exp":1710000000}
```

This prevents tokens from being used indefinitely.

## Advantages of JWT

JWT provides several benefits.

Stateless authenticationScalable systemsWorks well with microservicesEasy API security

Because servers do not store sessions, JWT works well with distributed systems.

## Security Best Practices

### To secure JWT systems:

Use HTTPSStore tokens securelyUse expiration timeUse strong secret keysRotate tokens periodically

Security is critical in authentication systems.

## Real-World Example

### Example API workflow:

User login ↓Server generates JWT ↓Client stores token ↓Client sends token with each API request ↓Server verifies token ↓Access granted

This pattern is widely used in modern web applications.

## Common Mistakes

Storing sensitive data in token payload.

Using weak secret keys.

Not setting token expiration.

Not validating tokens properly.

## Interview Questions

### Common interview questions include:

- What is JWT?

- Difference between session authentication and token authentication?

- What are the parts of a JWT?

- Why are JWT tokens used in APIs?

- How do you secure JWT tokens?

### Example question:

### Why is JWT considered stateless authentication?

### Answer:

Because the server does not store session information; the token itself contains authentication data.

## Practice Questions

- What is authentication?

- What is authorization?

- Explain JWT structure.

- How are tokens verified?

- Why do APIs prefer JWT authentication?

## Mini Project

## Secure API Login

Example login API.

```py
from fastapi import FastAPIfrom jose import jwtapp = FastAPI()SECRET_KEY = "secret"@app.post("/login")def login(): token = jwt.encode({"user_id":1}, SECRET_KEY, algorithm="HS256") return {"token": token}
```

### Protected route:

```py
@app.get("/dashboard")def dashboard(token: str): jwt.decode(token, SECRET_KEY, algorithms=["HS256"]) return {"message":"Access granted"}
```

## Key Takeaways

Authentication systems ensure secure access to applications and APIs.

### Important concepts include:

### AuthenticationAuthorizationToken-based securityJWT structureToken verification

JWT provides scalable and secure authentication for modern backend systems.

## Summary

Authentication is the process of verifying the identity of a user, while authorization determines what actions that user is allowed to perform within a system. In web applications and APIs, authentication ensures that only legitimate users can access protected resources such as personal accounts, dashboards, or sensitive data.

Traditional web applications often used session-based authentication, where the server creates a session after a user logs in and stores session data on the server. The browser sends a session cookie with each request to identify the user. However, session-based systems can be difficult to scale in distributed or cloud-based architectures.

Modern backend systems commonly use token-based authentication, where the server generates a token after successful login. The client stores this token and sends it with each request to verify identity. One of the most widely used token formats is JWT (JSON Web Token).

A JWT is a compact token that contains three parts: the header, the payload, and the signature. The header specifies the algorithm used for signing the token, the payload contains user-related information such as user ID, and the signature ensures that the token has not been modified.

When a user logs in, the server validates the credentials and generates a JWT. The client then sends this token in the Authorization header with future requests. The server verifies the token’s signature before allowing access to protected endpoints.

JWT authentication is considered stateless because the server does not store session data. Instead, the token itself contains the necessary information for authentication. This makes JWT suitable for scalable systems, microservices, and distributed applications.

For security, JWT implementations typically include token expiration times, strong secret keys, and HTTPS encryption to prevent misuse or unauthorized access.

Because of its efficiency and scalability, JWT has become a standard approach for securing modern APIs, web applications, and cloud-based backend systems.

