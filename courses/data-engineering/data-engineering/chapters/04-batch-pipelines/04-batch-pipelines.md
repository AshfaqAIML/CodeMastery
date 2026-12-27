---
chapter_id: DATA-ENGINEERING-CH04
chapter_number: 4
title: "Batch Pipelines"
course_id: DATA-ENGINEERING
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Batch Pipelines

## Chapter Overview

Build the workhorse: scheduled extract-transform-load jobs with incremental loads, idempotence and clean restarts.

## Why This Chapter Matters

This chapter builds directly on Modelling Data for Analysis (Chapter 3). Build the workhorse: scheduled extract-transform-load jobs with incremental loads, idempotence and clean restarts. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Move source data to storage with minimal, auditable steps.
- Schedule and sequence jobs with retries and alerting, not cron folklore.
- Load only what changed using timestamps, offsets and watermarks.
- Design steps that can run twice without corrupting the result.

## Prerequisites

Chapter 3 (Modelling Data for Analysis). Each lesson below states its own starting point.

## Chapter Concepts

1. extract and load
2. orchestration
3. incrementality
4. idempotence

## Lessons

1. [The Extract-Load Pattern](./lessons/01-the-extract-load-pattern.md) — status: planned
2. [Orchestration Basics](./lessons/02-orchestration-basics.md) — status: planned
3. [Incremental Loads](./lessons/03-incremental-loads.md) — status: planned
4. [Idempotence: Safe Restarts](./lessons/04-idempotence-safe-restarts.md) — status: planned

## Practical Activities

Learners build a scheduled pipeline that loads yesterday's data, then kill it mid-run and restart it without duplicates.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, move source data to storage with minimal, auditable steps?
- Can you, in your own words and without notes, schedule and sequence jobs with retries and alerting, not cron folklore?
- Can you, in your own words and without notes, load only what changed using timestamps, offsets and watermarks?
- Can you, in your own words and without notes, design steps that can run twice without corrupting the result?

## Key Takeaways

- extract and load — taught, practised and checked in this chapter.
- orchestration — taught, practised and checked in this chapter.
- incrementality — taught, practised and checked in this chapter.
- idempotence — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Data Engineering, by Reis and Housley — the pipeline-lifecycle book.
- The Data Engineering Cookbook (github.com/andkret/Cookbook) — a free, community-maintained learning map.
- dbt documentation (getdbt.com) for the transformation-layer material.
- The Big Data course in this domain for the distributed-processing depth this course points to.
