---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01-L03
title: "1.2 What Is a URL?"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-5-1-2-what-is-a-url"
---

**Summary.** URL stands for Uniform Resource Locator.
**Prerequisites.** None recorded.

---

# 1.2 What Is a URL?

URL stands for Uniform Resource Locator.

It is the address of a resource on the internet.

### Example:

```py
https://example.com/products?id=10
```

A URL has several important parts.

## Protocol

### Example:

### https

The protocol defines how communication will happen between client and server.

### Common protocols:

- HTTP – HyperText Transfer Protocol

- HTTPS – Secure HTTP (encrypted)

HTTPS uses encryption to protect data during transmission.

## Domain Name

### example.com

This is the human-readable name of a website.

But computers do not understand names.

They understand numbers (IP addresses).

## Path

### /products

The path tells the server which resource is requested.

### For example:

- /login

- /users

- /orders

In backend development, these are called routes or endpoints.

## Query Parameters

### ?id=10

Query parameters send additional information to the server.

### Example:

- ?search=phone

- ?page=2

- ?sort=price

They help filter or modify the response.

