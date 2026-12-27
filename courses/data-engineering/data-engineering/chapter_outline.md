# Data Engineering — Chapter Outline

> Course ID `DATA-ENGINEERING` · domain `data-engineering` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn data engineering: pipelines, ETL/ELT, batch and streaming, warehouses, lakes, and the infrastructure that delivers clean data to analytics and ML. Building the pipelines that move and shape data. The course is designed as a complete beginner-to-competency journey: What Data Engineering Is → Sources, Formats and Contracts → Modelling Data for Analysis → Batch Pipelines → Streaming, Gently → The Transformation Layer → The Modern Data Stack → Data Quality → Governance and Security → Reliability and Cost → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain the data-engineering mission: reliable pipelines that turn messy sources into trustworthy, analysis-ready data.
- Design the layer cake: ingestion, storage, modelling and serving, each chosen for the questions it serves.
- Build batch pipelines that survive reality: orchestration, incremental loads, idempotence and recovery.
- Operate pipelines professionally: quality gates, monitoring, governance and honest cost control.

## Complete Chapter Index

### Chapter 1 — What Data Engineering Is

- **Directory:** `chapters/01-what-data-engineering-is`
- **Purpose:** Define the role by its mission — reliable, analysis-ready data — and map the systems and skills the mission involves.
- **Learning objectives:**
  - Explain what data engineers build and why the role exists.
  - Explain how analysts, scientists and engineers hand work to each other.
  - Explain the transformation a source undergoes to become trustworthy data.
  - Set up the running project and the tools the course exercises.
- **Concepts:** pipelines defined; the data team's roles; raw to reliable.
- **Lessons:**
  - 1. Introduction to Data Engineering *(published)*
  - 2. The Data Team, and Where You Fit *(planned)*
  - 3. From Raw to Reliable *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners trace a metric from a CEO dashboard all the way back to the app that first wrote the value.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what data engineers build and why the role exists?

### Chapter 2 — Sources, Formats and Contracts

- **Directory:** `chapters/02-sources-formats-and-contracts`
- **Purpose:** Learn what arrives at the pipeline's door: source types, batch versus streaming shapes, formats and the contracts that keep them honest.
- **Learning objectives:**
  - Classify sources — apps, logs, third parties, files — with their quirks.
  - Choose the arrival pattern by latency need and cost, not fashion.
  - Compare JSON, CSV, Avro and Parquet for pipeline stages with reasons.
  - Explain explicit producer-to-consumer agreements and what they prevent.
- **Concepts:** source varieties; batch vs streaming; file formats; data contracts.
- **Lessons:**
  - 1. Where Data Comes From *(planned)*
  - 2. Batch versus Streaming *(planned)*
  - 3. Schemas and Formats *(planned)*
  - 4. Data Contracts, Gently *(planned)*
- **Practical work:** Learners catalogue five real sources for one company and write a mini data contract for one of them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Data Engineering Is)
- **Expected competencies:** Can you, in your own words and without notes, classify sources — apps, logs, third parties, files — with their quirks?

### Chapter 3 — Modelling Data for Analysis

- **Directory:** `chapters/03-modelling-data-for-analysis`
- **Purpose:** Shape stored data so questions become cheap: dimensional modelling, facts and dimensions, and grain discipline.
- **Learning objectives:**
  - Connect schema shape to the cost of the questions it serves.
  - Design a star schema from a real business process.
  - Declare each table's grain and enforce it consistently.
  - Handle attribute history with type 1 and type 2 strategies.
- **Concepts:** dimensional modelling; facts and dimensions; grain; slowly changing dimensions.
- **Lessons:**
  - 1. Why Modelling Matters *(planned)*
  - 2. Facts, Dimensions and Stars *(planned)*
  - 3. Grain: The Most Important Decision *(planned)*
  - 4. Slowly Changing Dimensions *(planned)*
- **Practical work:** Learners model an online store's orders into a star schema and defend the grain of every table.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Sources, Formats and Contracts)
- **Expected competencies:** Can you, in your own words and without notes, connect schema shape to the cost of the questions it serves?

### Chapter 4 — Batch Pipelines

- **Directory:** `chapters/04-batch-pipelines`
- **Purpose:** Build the workhorse: scheduled extract-transform-load jobs with incremental loads, idempotence and clean restarts.
- **Learning objectives:**
  - Move source data to storage with minimal, auditable steps.
  - Schedule and sequence jobs with retries and alerting, not cron folklore.
  - Load only what changed using timestamps, offsets and watermarks.
  - Design steps that can run twice without corrupting the result.
- **Concepts:** extract and load; orchestration; incrementality; idempotence.
- **Lessons:**
  - 1. The Extract-Load Pattern *(planned)*
  - 2. Orchestration Basics *(planned)*
  - 3. Incremental Loads *(planned)*
  - 4. Idempotence: Safe Restarts *(planned)*
- **Practical work:** Learners build a scheduled pipeline that loads yesterday's data, then kill it mid-run and restart it without duplicates.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Modelling Data for Analysis)
- **Expected competencies:** Can you, in your own words and without notes, move source data to storage with minimal, auditable steps?

### Chapter 5 — Streaming, Gently

- **Directory:** `chapters/05-streaming-gently`
- **Purpose:** Meet the always-on pipeline: event streams, windowed processing and the delivery guarantees to promise honestly.
- **Learning objectives:**
  - Justify the operational cost of streaming with a real latency requirement.
  - Publish and consume events through a broker with the log model.
  - Aggregate unbounded data and reason about late arrivals.
  - State the guarantees the pipeline actually provides.
- **Concepts:** stream processing; windows; watermarks; delivery guarantees.
- **Lessons:**
  - 1. Why and When to Stream *(planned)*
  - 2. Event Streams in Practice *(planned)*
  - 3. Windows and Watermarks *(planned)*
  - 4. Promising Delivery Honestly *(planned)*
- **Practical work:** Learners add a streaming side-branch that keeps a dashboard table within one minute of reality.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Batch Pipelines)
- **Expected competencies:** Can you, in your own words and without notes, justify the operational cost of streaming with a real latency requirement?

### Chapter 6 — The Transformation Layer

- **Directory:** `chapters/06-the-transformation-layer`
- **Purpose:** Make transformation a software discipline: tested, documented, versioned SQL that reviewers can read.
- **Learning objectives:**
  - Version, review and test transformations like real software.
  - Test sources, schemas and business logic with automated checks.
  - Layer models so each one answers one question well.
  - Document lineage, grain and definitions where consumers look.
- **Concepts:** transformation as code; pipeline testing; modular SQL; documentation.
- **Lessons:**
  - 1. Transformations as Code *(planned)*
  - 2. Testing Data Pipelines *(planned)*
  - 3. Modular, Readable SQL *(planned)*
  - 4. Documentation That Gets Read *(planned)*
- **Practical work:** Learners refactor a 300-line mystery query into tested, documented transformation models.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Streaming, Gently)
- **Expected competencies:** Can you, in your own words and without notes, version, review and test transformations like real software?

### Chapter 7 — The Modern Data Stack

- **Directory:** `chapters/07-the-modern-data-stack`
- **Purpose:** Tour the tooling landscape by category — not by brand loyalty — and learn to choose storage for real workloads.
- **Learning objectives:**
  - Map ingestion, storage, transformation and orchestration categories.
  - Compare the two platform philosophies for real workloads.
  - Match access patterns and cost to storage decisions.
  - Decide what to build and what to rent with real numbers.
- **Concepts:** tool categories; warehouses and lakehouses; choosing storage; build vs buy.
- **Lessons:**
  - 1. A Tour of Tool Categories *(planned)*
  - 2. Warehouses and Lakehouses *(planned)*
  - 3. Choosing Storage Honestly *(planned)*
  - 4. Build versus Buy *(planned)*
- **Practical work:** Learners design a stack for three realistic companies and defend each choice in one page.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (The Transformation Layer)
- **Expected competencies:** Can you, in your own words and without notes, map ingestion, storage, transformation and orchestration categories?

### Chapter 8 — Data Quality

- **Directory:** `chapters/08-data-quality`
- **Purpose:** Treat quality as a pipeline requirement: validation gates, freshness monitoring and the trust report stakeholders need.
- **Learning objectives:**
  - Define quality in measurable terms with the stakeholders who consume data.
  - Assert schemas, ranges and referential integrity automatically at every gate.
  - Monitor arrival times and row expectations, and alert on drift.
  - Publish data quality status beside the data itself.
- **Concepts:** quality requirements; validation frameworks; freshness and completeness; trust reporting.
- **Lessons:**
  - 1. Quality as a Requirement *(planned)*
  - 2. Validation Frameworks *(planned)*
  - 3. Freshness and Completeness *(planned)*
  - 4. Earning Dashboard Trust *(planned)*
- **Practical work:** Learners add validation gates to their pipeline and catch three seeded quality failures automatically.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (The Modern Data Stack)
- **Expected competencies:** Can you, in your own words and without notes, define quality in measurable terms with the stakeholders who consume data?

### Chapter 9 — Governance and Security

- **Directory:** `chapters/09-governance-and-security`
- **Purpose:** Protect the asset: access control, sensitive-data handling, lineage and the compliance basics every pipeline needs.
- **Learning objectives:**
  - Grant least-privilege access by role across the pipeline's stages.
  - Identify sensitive fields and apply masking, tokenisation or exclusion.
  - Track field-level lineage and catalogue assets consumers can discover.
  - Explain retention, audit and consent requirements pipelines must respect.
- **Concepts:** access control; PII handling; lineage; compliance basics.
- **Lessons:**
  - 1. Access and Roles *(planned)*
  - 2. PII and Sensitive Data *(planned)*
  - 3. Lineage and Cataloguing *(planned)*
  - 4. Compliance Basics *(planned)*
- **Practical work:** Learners classify their project's fields for sensitivity and implement access tiers plus a lineage diagram.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Data Quality)
- **Expected competencies:** Can you, in your own words and without notes, grant least-privilege access by role across the pipeline's stages?

### Chapter 10 — Reliability and Cost

- **Directory:** `chapters/10-reliability-and-cost`
- **Purpose:** Run the pipeline like production software: backfills, failure recovery, on-call sanity and the growing bill.
- **Learning objectives:**
  - Rebuild history correctly when logic or schema changes.
  - Fail loudly, recover idempotently and write the postmortem.
  - Design runbooks, alerts and ownership that keep pipelines boring.
  - Track pipeline cost per pipeline run and manage it deliberately.
- **Concepts:** backfills; failure recovery; operational sanity; cost control.
- **Lessons:**
  - 1. Backfills and Reprocessing *(planned)*
  - 2. Recovering from Failure *(planned)*
  - 3. Operating without Heroics *(planned)*
  - 4. The Growing Bill *(planned)*
- **Practical work:** Learners reprocess 90 days of history through a schema change without downtime and cost the exercise.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Governance and Security)
- **Expected competencies:** Can you, in your own words and without notes, rebuild history correctly when logic or schema changes?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Deliver one real pipeline end to end — from raw source to quality-gated, documented, monitored warehouse table — and operate it.
- **Learning objectives:**
  - Specify sources, models, orchestration and quality gates for a real source.
  - Implement the pipeline with tested, versioned transformations.
  - Run, monitor, fix and document a week of honest operations.
- **Concepts:** end-to-end build; operations; handover.
- **Lessons:**
  - 1. Design a Real Pipeline *(planned)*
  - 2. Build It *(planned)*
  - 3. Operate It for a Week *(planned)*
- **Practical work:** Learners run their pipeline for a full week, keeping an operations log of everything that happened.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Reliability and Cost)
- **Expected competencies:** Can you, in your own words and without notes, specify sources, models, orchestration and quality gates for a real source?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to streaming depth, the Big Data course or a platform role.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue to streaming, Big Data or platform work with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Data Engineering Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and present their capstone's operations log.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Data Engineering Is
  ↓ 2. Sources, Formats and Contracts
  ↓ 3. Modelling Data for Analysis
  ↓ 4. Batch Pipelines
  ↓ 5. Streaming, Gently
  ↓ 6. The Transformation Layer
  ↓ 7. The Modern Data Stack
  ↓ 8. Data Quality
  ↓ 9. Governance and Security
  ↓ 10. Reliability and Cost
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners trace a metric from a CEO dashboard all the way back to the app that first wrote the value.
- Chapter 2: Learners catalogue five real sources for one company and write a mini data contract for one of them.
- Chapter 3: Learners model an online store's orders into a star schema and defend the grain of every table.
- Chapter 4: Learners build a scheduled pipeline that loads yesterday's data, then kill it mid-run and restart it without duplicates.
- Chapter 5: Learners add a streaming side-branch that keeps a dashboard table within one minute of reality.
- Chapter 6: Learners refactor a 300-line mystery query into tested, documented transformation models.
- Chapter 7: Learners design a stack for three realistic companies and defend each choice in one page.
- Chapter 8: Learners add validation gates to their pipeline and catch three seeded quality failures automatically.
- Chapter 9: Learners classify their project's fields for sensitivity and implement access tiers plus a lineage diagram.
- Chapter 10: Learners reprocess 90 days of history through a schema change without downtime and cost the exercise.
- Chapter 11: Learners run their pipeline for a full week, keeping an operations log of everything that happened.
- Chapter 12: Learners complete the consolidated assessment and present their capstone's operations log.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Data Engineering terminology (for example: pipelines defined, the data team's roles, raw to reliable, source varieties, batch vs streaming, file formats, data contracts, dimensional modelling) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Fundamentals of Data Engineering, by Reis and Housley — the pipeline-lifecycle book.
- The Data Engineering Cookbook (github.com/andkret/Cookbook) — a free, community-maintained learning map.
- dbt documentation (getdbt.com) for the transformation-layer material.
- The Big Data course in this domain for the distributed-processing depth this course points to.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches building and operating data pipelines. Distributed processing internals belong to Big Data, ML system operations belong to MLOps, and query language depth belongs to SQL — this course owns the pipeline lifecycle.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
