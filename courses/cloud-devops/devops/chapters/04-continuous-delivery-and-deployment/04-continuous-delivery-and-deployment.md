---
chapter_id: DEVOPS-CH04
chapter_number: 4
title: "Continuous Delivery and Deployment"
course_id: DEVOPS
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Continuous Delivery and Deployment

## Chapter Overview

Automate the road to production: pipeline stages, environment promotion, progressive strategies and safe database changes.

## Why This Chapter Matters

This chapter builds directly on Continuous Integration (Chapter 3). Automate the road to production: pipeline stages, environment promotion, progressive strategies and safe database changes. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Design stages that mirror the risk profile of each change.
- Move artefacts through environments and keep environments reproducible.
- Choose a deploy strategy by blast radius and rollback speed.
- Deploy schema changes backward-compatibly and coordinated with code.

## Prerequisites

Chapter 3 (Continuous Integration). Each lesson below states its own starting point.

## Chapter Concepts

1. pipeline anatomy
2. environment promotion
3. deploy strategies
4. database changes

## Lessons

1. [Pipeline Anatomy](./lessons/01-pipeline-anatomy.md) — status: planned
2. [Environments and Promotion](./lessons/02-environments-and-promotion.md) — status: planned
3. [Blue-Green, Canary, Rolling](./lessons/03-blue-green-canary-rolling.md) — status: planned
4. [Database Changes without Fear](./lessons/04-database-changes-without-fear.md) — status: planned

## Practical Activities

Learners promote a real change through dev → staging → production with a manual gate, then automate the gate honestly.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, design stages that mirror the risk profile of each change?
- Can you, in your own words and without notes, move artefacts through environments and keep environments reproducible?
- Can you, in your own words and without notes, choose a deploy strategy by blast radius and rollback speed?
- Can you, in your own words and without notes, deploy schema changes backward-compatibly and coordinated with code?

## Key Takeaways

- pipeline anatomy — taught, practised and checked in this chapter.
- environment promotion — taught, practised and checked in this chapter.
- deploy strategies — taught, practised and checked in this chapter.
- database changes — taught, practised and checked in this chapter.

## Further Reading

- The Phoenix Project, by Kim, Behr and Spafford — the culture story in novel form.
- The DevOps Handbook, by Kim, Humble and others — the practices in detail.
- Google's SRE Book (sre.google/books) — free online, for the operations chapters.
- The Git course in this repository for version-control depth and the Cloud Computing course for the infrastructure layer.
