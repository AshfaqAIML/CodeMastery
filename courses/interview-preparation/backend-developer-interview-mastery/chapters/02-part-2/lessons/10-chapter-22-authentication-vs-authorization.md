---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L10
title: "Authentication vs Authorization"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "backend-developer-interview-mastery"
original_slug: "chapter-22-authentication-vs-authorization"
---

**Summary.** Security is one of the most important aspects of backend development. Every application must ensure: Only valid users can access the system Users can only perform allowed actions This is handled using two concepts: Authentication Authorization These are very…
**Prerequisites.** None recorded.

---

# Authentication vs Authorization

## Introduction

Security is one of the most important aspects of backend development.

Every application must ensure:

Only valid users can access the system

Users can only perform allowed actions

This is handled using two concepts:

Authentication

Authorization

These are very commonly asked in interviews.

## What is Authentication?

### Definition

Authentication is the process of verifying who the user is.

## Simple Explanation

### When a user logs in:

- System checks username and password

- If correct → user is authenticated

## Examples of Authentication

- Login using email and password

- Login using OTP

- Login using Google or Facebook

## What is Authorization?

### Definition

Authorization is the process of determining what the user is allowed to do.

## Simple Explanation

### After login:

- System decides what actions user can perform

## Examples of Authorization

- Admin can delete users

- Normal user cannot

- User can view their own data only

## Real-World Example

### Banking App

### Authentication

- User logs in with credentials

### Authorization

- User can only access their account

- Cannot access other users' data

## Flow in Backend System

- User sends login request

- Backend verifies credentials (Authentication)

- Backend assigns role/permissions

- User requests a resource

- Backend checks permissions (Authorization)

- Access granted or denied

## Diagram

Client → Login Request ↓Server → Authentication ↓Server → Assign Role ↓Client → Request Resource ↓Server → Authorization Check ↓Access Granted / Denied

## Types of Authentication

### Password-Based

- Username + password

### Token-Based

- JWT tokens

### OTP-Based

- One-time password

### OAuth

- Login with Google, Facebook

## Types of Authorization

### Role-Based Access Control (RBAC)

Permissions based on roles.

### Example:

- Admin

- User

### Permission-Based

Fine-grained permissions.

### Example:

- Can read

- Can write

- Can delete

## Example: Role-Based System

### Roles

- Admin

- User

### Permissions

## Backend Implementation Concept

### Authentication Step

```py
def authenticate(username, password): if username == "admin": return True
```

### Authorization Step

```py
def authorize(user_role): if user_role == "admin": return True
```

## Real-World Example: Social Media

### Authentication

- User logs in

### Authorization

- User can edit own post

- Cannot edit others’ posts

## Common Mistakes

- Confusing authentication with authorization

- Not checking authorization after login

- Allowing unauthorized access

- Storing passwords insecurely

## Security Best Practices

- Always authenticate users

- Always check authorization

- Use secure password storage

- Use tokens or sessions

- Limit access based on roles

## Key Concepts to Remember

- Authentication verifies identity

- Authorization controls access

- Both are required for security

- Authentication happens first

- Authorization happens after

## Interview Questions and Answers

### What is authentication?

It is the process of verifying user identity.

### What is authorization?

It is the process of checking user permissions.

### Difference between authentication and authorization?

Authentication checks identity, authorization checks access.

### What is RBAC?

Role-Based Access Control, where permissions are assigned based on roles.

### Why are both important?

To ensure secure and controlled access to the system.

## Interview Tip

### Always explain using:

- Definition

- Example

- Flow

## Mini Practice Task

### Think:

### How would you secure an admin panel?

### Answer:

- Authenticate user

- Check if role is admin

- Allow access

## Chapter Summary

## Key Takeaways (recorded)

- Authentication verifies identity
- Authorization controls permissions
- Both are critical for backend security
- Used in every real-world application

