---
chapter_id: BACKEND-DEVELOPMENT-CH08
chapter_number: 8
title: "Real-Time Communication"
course_id: BACKEND-DEVELOPMENT
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Real-Time Communication

## Chapter Overview

Push instead of poll: WebSockets, server-sent events and the state and presence they add to a backend.

## Why This Chapter Matters

This chapter builds directly on Beyond the Request (Chapter 7). Push instead of poll: WebSockets, server-sent events and the state and presence they add to a backend. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Compare the models for server-initiated updates with their costs.
- Build a small socket endpoint with connection lifecycle handling.
- Stream one-way updates simply and know when it is enough.
- Track who is online and broadcast consistent state.

## Prerequisites

Chapter 7 (Beyond the Request). Each lesson below states its own starting point.

## Chapter Concepts

1. polling to push
2. WebSockets
3. server-sent events
4. presence

## Lessons

1. [From Polling to Push](./lessons/01-from-polling-to-push.md) — status: planned
2. [WebSockets, Practically](./lessons/02-websockets-practically.md) — status: planned
3. [Server-Sent Events](./lessons/03-server-sent-events.md) — status: planned
4. [Presence and Shared State](./lessons/04-presence-and-shared-state.md) — status: planned

## Practical Activities

Learners add a live-updates feature twice — once with SSE, once with WebSockets — and compare the designs.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, compare the models for server-initiated updates with their costs?
- Can you, in your own words and without notes, build a small socket endpoint with connection lifecycle handling?
- Can you, in your own words and without notes, stream one-way updates simply and know when it is enough?
- Can you, in your own words and without notes, track who is online and broadcast consistent state?

## Key Takeaways

- polling to push — taught, practised and checked in this chapter.
- WebSockets — taught, practised and checked in this chapter.
- server-sent events — taught, practised and checked in this chapter.
- presence — taught, practised and checked in this chapter.

## Further Reading

- MDN's HTTP documentation (developer.mozilla.org) — the protocol foundations.
- The Backend Development and Databases and Advanced Backend and System Design courses in this repository — deeper imported material on the same path.
- OWASP Top 10 (owasp.org) — for the security chapter's grounding.
- Express or FastAPI official documentation — for the hands-on server chapters.
