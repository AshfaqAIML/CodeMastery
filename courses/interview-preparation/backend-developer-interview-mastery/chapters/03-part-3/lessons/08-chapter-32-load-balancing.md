---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L08
title: "Load Balancing"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "backend-developer-interview-mastery"
original_slug: "chapter-32-load-balancing"
---

**Summary.** As the number of users increases, a single server cannot handle all requests efficiently. This leads to: Slow response times Server crashes Poor user experience Load balancing solves this problem by distributing traffic across multiple servers.
**Prerequisites.** None recorded.

---

# Load Balancing

## Introduction

As the number of users increases, a single server cannot handle all requests efficiently.

This leads to:

Slow response times

Server crashes

Poor user experience

Load balancing solves this problem by distributing traffic across multiple servers.

## What is Load Balancing?

### Definition

Load balancing is the process of distributing incoming requests across multiple servers to ensure no single server is overloaded.

## Simple Explanation

### Instead of:

- One server handling all requests

### We use:

- Multiple servers

- A load balancer distributes requests

## Basic Flow

### Client → Load Balancer → Server 1 → Server 2 → Server 3

## Why Load Balancing is Important

- Improves performance

- Increases availability

- Prevents server overload

- Enables scaling

- Improves reliability

## Types of Load Balancing

## Horizontal Scaling

Add more servers instead of increasing server power.

## Vertical Scaling

Increase server resources (CPU, RAM).

## Load Balancing Algorithms

## Round Robin

### Definition

Requests are distributed sequentially.

### Example

### Request 1 → Server 1

### Request 2 → Server 2

### Request 3 → Server 3

## Least Connections

### Definition

Request goes to server with fewest active connections.

## IP Hash

### Definition

Client IP determines which server handles request.

## Weighted Round Robin

### Definition

Servers with more capacity receive more requests.

## Types of Load Balancers

## Software Load Balancer

### Examples:

- Nginx

- HAProxy

## Hardware Load Balancer

- Dedicated physical devices

## Cloud Load Balancer

### Examples:

- AWS Elastic Load Balancer

- Google Cloud Load Balancer

## Load Balancer Responsibilities

- Distribute traffic

- Monitor server health

- Remove failed servers

- Improve fault tolerance

## Health Checks

### Load balancer checks:

- Server status

- Response time

### If server fails:

- Traffic redirected to healthy servers

## Session Handling

### Problem

User session may be stored on one server.

### Solutions

### Sticky Sessions

User always connected to same server.

### Shared Session Storage

Use Redis or database.

## Real-World Example

### E-Commerce Website

- Millions of users

- Multiple servers

- Load balancer distributes traffic

## Scaling Architecture

### Client → Load Balancer → App Servers → Database

## Advantages of Load Balancing

- High availability

- Fault tolerance

- Scalability

- Better performance

## Disadvantages

- Added complexity

- Cost

- Configuration overhead

## Common Mistakes

- Not using health checks

- Poor algorithm selection

- Single point of failure

- Not handling sessions properly

## Key Concepts to Remember

- Load balancing distributes traffic

- Prevents server overload

- Uses algorithms like round robin

- Improves scalability and availability

## Interview Questions and Answers

### What is load balancing?

Distributing requests across multiple servers.

### Why is load balancing needed?

To improve performance and prevent overload.

### What is round robin?

Requests are distributed sequentially.

### What is sticky session?

User stays connected to same server.

### How to avoid single point of failure?

Use multiple load balancers.

## Interview Tip

### Explain:

- Problem

- Solution

- Architecture

- Example

## Mini Practice Task

### Think:

### How would you handle 1 million users?

### Answer:

- Use multiple servers

- Use load balancer

- Use caching

## Chapter Summary

## Key Takeaways (recorded)

- Load balancing distributes traffic
- Improves performance and reliability
- Uses multiple servers
- Essential for scalable systems

