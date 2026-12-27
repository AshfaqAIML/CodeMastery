---
chapter_id: DATA-ENGINEERING-CH03
chapter_number: 3
title: "Modelling Data for Analysis"
course_id: DATA-ENGINEERING
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Modelling Data for Analysis

## Chapter Overview

Shape stored data so questions become cheap: dimensional modelling, facts and dimensions, and grain discipline.

## Why This Chapter Matters

This chapter builds directly on Sources, Formats and Contracts (Chapter 2). Shape stored data so questions become cheap: dimensional modelling, facts and dimensions, and grain discipline. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Connect schema shape to the cost of the questions it serves.
- Design a star schema from a real business process.
- Declare each table's grain and enforce it consistently.
- Handle attribute history with type 1 and type 2 strategies.

## Prerequisites

Chapter 2 (Sources, Formats and Contracts). Each lesson below states its own starting point.

## Chapter Concepts

1. dimensional modelling
2. facts and dimensions
3. grain
4. slowly changing dimensions

## Lessons

1. [Why Modelling Matters](./lessons/01-why-modelling-matters.md) — status: planned
2. [Facts, Dimensions and Stars](./lessons/02-facts-dimensions-and-stars.md) — status: planned
3. [Grain: The Most Important Decision](./lessons/03-grain-the-most-important-decision.md) — status: planned
4. [Slowly Changing Dimensions](./lessons/04-slowly-changing-dimensions.md) — status: planned

## Practical Activities

Learners model an online store's orders into a star schema and defend the grain of every table.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, connect schema shape to the cost of the questions it serves?
- Can you, in your own words and without notes, design a star schema from a real business process?
- Can you, in your own words and without notes, declare each table's grain and enforce it consistently?
- Can you, in your own words and without notes, handle attribute history with type 1 and type 2 strategies?

## Key Takeaways

- dimensional modelling — taught, practised and checked in this chapter.
- facts and dimensions — taught, practised and checked in this chapter.
- grain — taught, practised and checked in this chapter.
- slowly changing dimensions — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Data Engineering, by Reis and Housley — the pipeline-lifecycle book.
- The Data Engineering Cookbook (github.com/andkret/Cookbook) — a free, community-maintained learning map.
- dbt documentation (getdbt.com) for the transformation-layer material.
- The Big Data course in this domain for the distributed-processing depth this course points to.
