---
chapter_id: SYSTEM-DESIGN-CH04
chapter_number: 4
title: "Capacity Estimation and Performance Models"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 240
order: 4
---

# Chapter 4 — Capacity Estimation and Performance Models

## Chapter Overview

Build quantitative intuition for traffic, concurrency, latency, throughput, storage, bandwidth and peak demand. Practise order-of-magnitude estimates and convert assumptions into a testable capacity model.

## Why This Chapter Matters

Responsible sizing and scaling requires a workload model. Simple arithmetic reveals impossible or wasteful designs; measurement and load testing establish whether the estimates are realistic.

## Course Connection and Prerequisites

Builds on Chapter 3 requirements and workload profiles. Learners should be able to define user groups, functional workloads, quality targets and assumptions.

## Learning Objectives

- Estimate average and peak request rates from user behavior.
- Apply Little's Law with consistent units and boundaries.
- Estimate storage growth, replication overhead and bandwidth.
- Compare demand with measured service capacity.
- Use sensitivity analysis to find bottlenecks and validate assumptions through load tests.

## Lesson Index

| Lesson | Title | Core coverage | Status |
|---|---|---|---|
| 1 | Traffic, Active Users and Requests per Second | Registered users, MAU/DAU, concurrency, actions per user, read/write mix, average/peak QPS, retries and background demand | in-progress |
| 2 | Latency, Throughput, Concurrency and Little's Law | Response time, percentiles, arrival/completion rates, saturation, queues, in-flight work and (L = λW) | in-progress |
| 3 | Storage, Bandwidth and Data-Growth Estimation | Record/object sizing, retention, growth, metadata, indexes, replicas, backups, ingress and egress | in-progress |
| 4 | Capacity Models, Bottlenecks and Sensitivity Analysis | Utilisation, safe capacity, headroom, CPU/memory/I/O/connections, N+1, sensitivity and load testing | in-progress |

## Practical Project

Build a photo-sharing capacity worksheet covering:
- registered, active and concurrent users;
- reads, writes, uploads and background work;
- average and peak request rates;
- response latency and in-flight requests;
- original objects and derived image variants;
- retention, metadata, replicas and backups;
- ingress, egress and peak bandwidth;
- measured component capacity, headroom and bottlenecks;
- sensitivity cases and a load-test plan.

## Chapter Assessment

Learners must demonstrate accurate arithmetic, consistent units, stated assumptions, clear measurement boundaries and a justified bottleneck analysis. The worksheet must distinguish logical data from physical storage, average from peak demand and estimate from measured capacity.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Traffic, Active Users and Requests per Second | 1 | [01-traffic-active-users-and-requests-per-second.svg](./assets/svg/01-traffic-active-users-and-requests-per-second.svg) | User activity funnel into daily requests, average rates and peak estimates. |
| Latency, Throughput, Concurrency and Little's Law | 2 | [02-latency-throughput-concurrency-and-little-s-law.svg](./assets/svg/02-latency-throughput-concurrency-and-little-s-law.svg) | Queueing path and Little's Law relationship between arrival rate, time and in-flight work. |
| Storage, Bandwidth and Data-Growth Estimation | 3 | [03-storage-bandwidth-and-data-growth-estimation.svg](./assets/svg/03-storage-bandwidth-and-data-growth-estimation.svg) | Separate storage-growth and transfer-volume calculation paths. |
| Capacity Models, Bottlenecks and Sensitivity Analysis | 4 | [04-capacity-models-bottlenecks-and-sensitivity-analysis.svg](./assets/svg/04-capacity-models-bottlenecks-and-sensitivity-analysis.svg) | Component demand/capacity table and cache-hit sensitivity case. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs, units and example calculations pass validation.
- The chapter project demonstrates the stated learning objectives.
- Keep status at in-progress until review and validation are complete; use completed only after checks pass and published only after website verification.

## Status

The four learner-facing manuscripts and topic-specific SVGs have been drafted. This chapter remains unpublished and requires subject-matter review, arithmetic and unit audit, XML/rendered SVG inspection, Markdown/frontmatter/link validation, repository checks and course-preview verification.
