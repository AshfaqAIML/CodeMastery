---
chapter_id: SYSTEM-DESIGN-CH04
chapter_number: 4
title: "Capacity Estimation and Performance Models"
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 240
order: 4
---

# Chapter 4 — Capacity Estimation and Performance Models

## Chapter Overview

Build quantitative intuition for traffic, concurrency, latency, throughput, storage, bandwidth and peak demand. Practise order-of-magnitude estimates.

## Why This Chapter Matters

Responsible sizing and scaling requires a workload model; simple arithmetic reveals impossible or wasteful designs.

## Course Connection and Prerequisites

Builds on Chapter 3. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Estimate average and peak request rates.
- Apply Little's Law.
- Estimate storage and bandwidth.
- Use sensitivity analysis to find bottlenecks.

## Lesson Index and Concept Coverage

### Lesson 1 — Traffic, Active Users and Requests per Second

Convert user counts and behavior into average and peak rates, separating active, concurrent and background demand.

**Concepts:** DAU, MAU and concurrency; requests per user and read/write mix; average QPS and peak factor; seasonality, retries and background jobs.

**Worked example:** Estimate feed reads/posts for 500,000 daily active users.

**Practical activity:** Create normal-day and launch-day traffic model with explicit assumptions.

**Misconceptions to address:** Equate registered and concurrent users.; Forget background traffic.

### Lesson 2 — Latency, Throughput, Concurrency and Little's Law

Relate arrival rate, completion rate and time spent in a system.

**Concepts:** response time and tail percentiles; throughput and saturation; concurrency and queueing; Little's Law L = λ × W.

**Worked example:** Estimate in-flight checkout requests from QPS and response time.

**Practical activity:** Solve Little's Law exercises and interpret a sudden concurrency increase.

**Misconceptions to address:** Confuse latency and throughput.; Mix time units.

### Lesson 3 — Storage, Bandwidth and Data-Growth Estimation

Estimate stored and transferred data from event volume, record size, retention and replication.

**Concepts:** record and object size; retention and growth; replication and backup overhead; ingress, egress and transfer.

**Worked example:** Estimate photo storage, thumbnails and monthly delivery bandwidth.

**Practical activity:** Create storage/bandwidth table for one year of chat messages.

**Misconceptions to address:** Ignore indexes/metadata.; Mix megabits and megabytes.

### Lesson 4 — Capacity Models, Bottlenecks and Sensitivity Analysis

Combine estimates into a testable model and vary assumptions to expose limiting resources.

**Concepts:** resource utilisation and saturation; CPU, memory, I/O and connections; headroom; sensitivity analysis.

**Worked example:** Find bottleneck in search system as traffic grows 5×.

**Practical activity:** Build a bottleneck worksheet with estimate, evidence, headroom and next metric.

**Misconceptions to address:** Scale most visible component.; Use arbitrary headroom.

## Practical Project

Build a photo-sharing capacity worksheet for traffic, storage, bandwidth and compute.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Traffic, Active Users and Requests per Second | 1 | [01-traffic-active-users-and-requests-per-second.svg](./assets/svg/01-traffic-active-users-and-requests-per-second.svg) | Traffic funnel from accounts to active/concurrent users and derived request rates. |
| Latency, Throughput, Concurrency and Little's Law | 2 | [02-latency-throughput-concurrency-and-little-s-law.svg](./assets/svg/02-latency-throughput-concurrency-and-little-s-law.svg) | Queueing relationship linking arrival rate, capacity, wait time and in-flight work. |
| Storage, Bandwidth and Data-Growth Estimation | 3 | [03-storage-bandwidth-and-data-growth-estimation.svg](./assets/svg/03-storage-bandwidth-and-data-growth-estimation.svg) | Data-volume pipeline from event rate and record size through retention and overhead. |
| Capacity Models, Bottlenecks and Sensitivity Analysis | 4 | [04-capacity-models-bottlenecks-and-sensitivity-analysis.svg](./assets/svg/04-capacity-models-bottlenecks-and-sensitivity-analysis.svg) | Capacity matrix comparing demand and measured capacity to reveal limiting resource. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
