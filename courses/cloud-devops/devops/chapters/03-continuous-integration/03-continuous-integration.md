---
chapter_id: DEVOPS-CH03
chapter_number: 3
title: "Continuous Integration"
course_id: DEVOPS
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Continuous Integration

## Chapter Overview

Make every change proven the moment it lands: build on every push, fast tests first and a main branch that is never broken.

## Why This Chapter Matters

This chapter builds directly on Version Control as the Foundation (Chapter 2). Make every change proven the moment it lands: build on every push, fast tests first and a main branch that is never broken. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Wire a pipeline that builds and tests each push automatically.
- Order the pipeline so failures surface in seconds, not half an hour.
- Keep main releasable and make broken main a stop-the-line event.
- Speed pipelines with caches and keep exactly one build artefact per commit.

## Prerequisites

Chapter 2 (Version Control as the Foundation). Each lesson below states its own starting point.

## Chapter Concepts

1. build on every change
2. fast tests first
3. flaky test discipline
4. artefact caching

## Lessons

1. [Build on Every Change](./lessons/01-build-on-every-change.md) — status: planned
2. [Fast Tests First](./lessons/02-fast-tests-first.md) — status: planned
3. [A Main Branch You Can Trust](./lessons/03-a-main-branch-you-can-trust.md) — status: planned
4. [Caching and Artefacts](./lessons/04-caching-and-artefacts.md) — status: planned

## Practical Activities

Learners stand up CI for the running project, take main green, and then halve the pipeline's runtime.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, wire a pipeline that builds and tests each push automatically?
- Can you, in your own words and without notes, order the pipeline so failures surface in seconds, not half an hour?
- Can you, in your own words and without notes, keep main releasable and make broken main a stop-the-line event?
- Can you, in your own words and without notes, speed pipelines with caches and keep exactly one build artefact per commit?

## Key Takeaways

- build on every change — taught, practised and checked in this chapter.
- fast tests first — taught, practised and checked in this chapter.
- flaky test discipline — taught, practised and checked in this chapter.
- artefact caching — taught, practised and checked in this chapter.

## Further Reading

- The Phoenix Project, by Kim, Behr and Spafford — the culture story in novel form.
- The DevOps Handbook, by Kim, Humble and others — the practices in detail.
- Google's SRE Book (sre.google/books) — free online, for the operations chapters.
- The Git course in this repository for version-control depth and the Cloud Computing course for the infrastructure layer.
