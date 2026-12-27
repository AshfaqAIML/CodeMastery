---
chapter_id: BACKEND-DEVELOPMENT-CH07
chapter_number: 7
title: "Beyond the Request"
course_id: BACKEND-DEVELOPMENT
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Beyond the Request

## Chapter Overview

Handle the work that shouldn't block a response: background jobs, queues, caching and rate limiting.

## Why This Chapter Matters

This chapter builds directly on Authentication and Authorisation (Chapter 6). Handle the work that shouldn't block a response: background jobs, queues, caching and rate limiting. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Identify work that belongs off the request path.
- Run delayed and retryable work through a durable queue.
- Cache with explicit freshness and invalidation policies.
- Protect the service with limits that fail fairly.

## Prerequisites

Chapter 6 (Authentication and Authorisation). Each lesson below states its own starting point.

## Chapter Concepts

1. background jobs
2. queues
3. caching
4. rate limiting

## Lessons

1. [Work beyond the Response](./lessons/01-work-beyond-the-response.md) — status: planned
2. [Jobs and Queues](./lessons/02-jobs-and-queues.md) — status: planned
3. [Caching without Stale Lies](./lessons/03-caching-without-stale-lies.md) — status: planned
4. [Rate Limiting](./lessons/04-rate-limiting.md) — status: planned

## Practical Activities

Learners move a slow operation into a background worker and add a cache with a documented invalidation rule.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, identify work that belongs off the request path?
- Can you, in your own words and without notes, run delayed and retryable work through a durable queue?
- Can you, in your own words and without notes, cache with explicit freshness and invalidation policies?
- Can you, in your own words and without notes, protect the service with limits that fail fairly?

## Key Takeaways

- background jobs — taught, practised and checked in this chapter.
- queues — taught, practised and checked in this chapter.
- caching — taught, practised and checked in this chapter.
- rate limiting — taught, practised and checked in this chapter.

## Further Reading

- MDN's HTTP documentation (developer.mozilla.org) — the protocol foundations.
- The Backend Development and Databases and Advanced Backend and System Design courses in this repository — deeper imported material on the same path.
- OWASP Top 10 (owasp.org) — for the security chapter's grounding.
- Express or FastAPI official documentation — for the hands-on server chapters.
