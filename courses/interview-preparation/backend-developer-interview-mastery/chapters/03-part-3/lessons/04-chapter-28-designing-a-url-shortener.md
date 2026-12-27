---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L04
title: "Designing a URL Shortener"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "backend-developer-interview-mastery"
original_slug: "chapter-28-designing-a-url-shortener"
---

**Summary.** A URL shortener converts long URLs into short, easy-to-share links. Example: This is a very common system design interview question.
**Prerequisites.** None recorded.

---

# Designing a URL Shortener

## Introduction

A URL shortener converts long URLs into short, easy-to-share links.

Example:

```text
Original: https://example.com/products/category/item123
```

```text
Short: https://short.ly/abc123
```

This is a very common system design interview question.

## Requirements

### Functional Requirements

- User can submit a long URL

- System generates a short URL

- Short URL redirects to original URL

- System tracks usage (optional)

### Non-Functional Requirements

- High availability

- Low latency (fast redirects)

- Scalable for millions of URLs

- Reliable storage

## Basic Idea

- User sends long URL

- System generates unique short code

- Store mapping (short → long)

- User accesses short URL

- System redirects to original URL

## High-Level Architecture

### Client → API Server → Database ↓ Cache

## Components

### Client

- Browser or mobile app

### API Server

### Handles:

- URL shortening

- Redirection

### Database

### Stores:

- Short code

- Original URL

### Cache

### Stores frequently accessed URLs for faster response

## Data Model

### Table: URLs

## Generating Short URL

### Method 1: Auto Increment ID

- Generate ID

- Convert to Base62

### Base62 Characters

- a-z

- A-Z

- 0-9

### Example

### ID: 100 → Base62: "bM"

### Method 2: Hashing

- Hash long URL

- Take first few characters

### Method 3: Random String

- Generate random string

- Ensure uniqueness

## Redirect Flow

- User visits short URL

- Server extracts short code

- Query database/cache

- Find original URL

- Redirect user

## Flow Diagram

User → Short URL ↓Server → Lookup short_code ↓Database/Cache ↓Redirect to long URL

## Caching Strategy

### Why Cache?

- Reduce database load

- Faster response

### Example

- Store popular URLs in Redis

## Handling Collisions

### Collision = same short code for different URLs

### Solution

- Check if code exists

- Regenerate if needed

## Scalability Considerations

### Database Scaling

- Use sharding

- Use read replicas

### Load Balancing

### Distribute traffic across servers

### Caching

### Use Redis for fast lookup

### CDN (Optional)

### Cache redirects globally

## URL Expiration (Optional Feature)

Allow URLs to expire after time.

## Analytics (Optional Feature)

### Track:

- Number of clicks

- Location

- Device

## Security Considerations

- Prevent spam links

- Validate URLs

- Rate limiting

## Trade-Offs

### Short Code Length

- Short → easy to use

- Long → more unique combinations

### Database vs Cache

- Cache → fast but limited

- Database → reliable but slower

## Real-World Example

### Popular services:

- Bitly

- TinyURL

## Common Mistakes

- Not handling collisions

- Not using caching

- Poor database design

- Ignoring scalability

- Not validating URLs

## Key Concepts to Remember

- Map short code to long URL

- Use Base62 or hashing

- Cache for performance

- Scale using load balancers

## Interview Questions and Answers

### How do you generate short URL?

Using Base62 encoding or hashing.

### How to handle collisions?

Check uniqueness and regenerate code.

### Why use caching?

To improve performance and reduce database load.

### How to scale system?

Use load balancing, caching, and database sharding.

### What is Base62?

A set of characters used to encode numbers into short strings.

## Interview Tip

### Explain clearly:

- Requirements

- Design

- Data flow

- Scaling

- Trade-offs

## Mini Practice Task

### Think:

### How would you store billions of URLs?

### Answer:

- Use distributed database

- Use sharding

- Use caching

## Chapter Summary

## Key Takeaways (recorded)

- URL shortener maps long URLs to short codes
- Requires efficient storage and fast lookup
- Uses caching and scaling techniques
- Common system design interview problem

