---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L09
title: "Rate Limiting"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "backend-developer-interview-mastery"
original_slug: "chapter-33-rate-limiting"
---

**Summary.** In real-world backend systems, you must control how many requests a user or client can make. Without limits, systems can suffer from: Abuse (spam requests) Denial of Service (DoS) attacks Server overload Rate limiting is used to prevent these problems.
**Prerequisites.** None recorded.

---

# Rate Limiting

## Introduction

In real-world backend systems, you must control how many requests a user or client can make.

Without limits, systems can suffer from:

Abuse (spam requests)

Denial of Service (DoS) attacks

Server overload

Rate limiting is used to prevent these problems.

## What is Rate Limiting?

### Definition

Rate limiting is the process of restricting the number of requests a client can make within a specific time period.

## Simple Explanation

### Example:

- A user can make 100 requests per minute

- If exceeded → request is blocked

## Why Rate Limiting is Important

- Protects server from overload

- Prevents abuse and spam

- Improves system stability

- Enhances security

- Ensures fair usage

## Real-World Examples

### API Services

- Free tier → limited requests

- Paid tier → higher limits

### Login System

- Limit login attempts

- Prevent brute-force attacks

## Types of Rate Limiting

## User-Based Limiting

### Limit per user account

## IP-Based Limiting

### Limit per IP address

## API Key-Based Limiting

### Limit per API key

## Rate Limiting Algorithms

## Fixed Window

### Definition

Limit requests within fixed time window.

### Example

- 100 requests per minute

- Reset every minute

### Problem

Requests can spike at boundary.

## Sliding Window

### Definition

Tracks requests over rolling time window.

### Advantage

### More accurate and smooth

## Token Bucket

### Definition

Tokens are added at fixed rate.

Each request consumes a token.

### Example

- Bucket size = 10

- Refill rate = 1 token/sec

## Leaky Bucket

### Definition

Requests are processed at constant rate.

## Basic Flow

### Client → Request → Rate Limiter → Allow / Block → Server

## Response When Limit Exceeded

### HTTP Status Code

### Too Many Requests

### Example Response

```text
{ "error": "Rate limit exceeded"}
```

## Implementation Using Redis

### Why Redis?

- Fast

- Supports counters

- Supports expiration

### Example Concept

count = redis.get(user_id)if count > limit: return "Blocked"else: redis.incr(user_id)

## Adding Expiry

### redis.set(user_id, 1, ex=60)

## Rate Limiting in APIs

### Example

- 100 requests per minute per user

## Headers Used

### X-RateLimit-Limit: 100X-RateLimit-Remaining: 20X-RateLimit-Reset: 60

## Use Cases

- Login systems

- Payment APIs

- Public APIs

- File uploads

## Security Benefits

- Prevent brute-force attacks

- Protect APIs

- Reduce abuse

## Trade-Offs

### Strict Limits

- More secure

- Poor user experience

### Loose Limits

- Better UX

- Less secure

## Best Practices

- Use Redis for fast tracking

- Set proper limits

- Return meaningful errors

- Apply limits per user/IP

- Monitor usage

## Common Mistakes

- Not implementing rate limiting

- Using static limits for all users

- Not handling distributed systems

- Ignoring error responses

## Key Concepts to Remember

- Rate limiting controls request frequency

- Prevents abuse and overload

- Uses algorithms like token bucket

- Redis is commonly used

## Interview Questions and Answers

### What is rate limiting?

Restricting number of requests per time period.

### Why is rate limiting important?

To prevent abuse and protect system.

### What is token bucket?

Algorithm where requests consume tokens.

### What status code is used?

429 Too Many Requests.

### Why use Redis?

For fast counting and expiration.

## Interview Tip

### Explain:

- Problem

- Algorithm

- Implementation

- Use case

## Mini Practice Task

### Think:

### How would you limit login attempts?

### Answer:

- Track attempts per user

- Block after threshold

- Reset after time

## Chapter Summary

## Key Takeaways (recorded)

- Rate limiting prevents abuse
- Controls number of requests
- Uses algorithms like sliding window
- Important for security and scalability

