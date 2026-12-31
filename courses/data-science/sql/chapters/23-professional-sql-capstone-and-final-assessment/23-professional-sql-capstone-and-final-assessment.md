---
chapter_id: SQL-CH23
chapter_number: 23
title: "Professional SQL Capstone and Final Assessment"
course_id: SQL
status: in-progress
difficulty: advanced
order: 23
---

# Chapter 23 — Professional SQL Capstone and Final Assessment

## Chapter overview

This final chapter integrates the full SQL course in one reproducible project. Learners will define a business problem, model its entities and grain, implement a constrained PostgreSQL schema through versioned migrations, load and reconcile source records, build an analytical query portfolio, and secure, test, review, and present the solution.

The capstone uses a fictional multi-store retailer. It is intentionally scoped to a relational database and its SQL deliverables rather than a complete retail application. The result should be explainable to both a database reviewer and a business stakeholder.

## Learning objectives

By the end of the chapter, learners should be able to:

- Translate a business brief into prioritised and testable requirements.
- Define entities, relationships, attributes, keys, and table grain.
- Design a schema with integrity constraints and versioned migrations.
- Import, profile, clean, quarantine, and reconcile a dataset reproducibly.
- Build a portfolio of analytical and advanced SQL queries with clear definitions.
- Apply suitable roles, permissions, tests, and review controls.
- Present findings, limitations, and implementation evidence to a stakeholder.

## Prerequisites

Learners should have completed the preceding SQL chapters, especially table design, joins, aggregation, analytical SQL, import and data quality, recursive and semi-structured queries, transactions, security, and production SQL engineering.

## Lessons

1. [Define Requirements, Entities, Grain, and Acceptance Criteria](./lessons/01-define-requirements-entities-grain-and-acceptance-criteria.md) — completed
2. Implement the Schema and Versioned Migrations — planned
3. Load, Clean, and Reconcile the Project Dataset — planned
4. Build the Analytical and Advanced Query Portfolio — planned
5. Secure, Test, Review, and Present the Solution — planned

## Visual asset index

| Figure | Asset | Visual purpose |
|---|---|---|
| 23.1 | [Capstone project context](./assets/01-capstone-project-context.svg) | Defines project sources, users, data platform, and exclusions. |
| 23.2 | [Core entity relationship model](./assets/02-capstone-entity-relationship.svg) | Shows six core entities and their relationships. |
| 23.3 | [Table grain and measures](./assets/03-capstone-grain-and-measures.svg) | Separates order, order-item, and payment-event grains. |
| 23.4 | [Requirement-to-acceptance traceability](./assets/04-requirement-to-acceptance-matrix.svg) | Connects requirements with entities, implementation, tests, and evidence. |

## Capstone scenario

Northstar Retail operates several stores and needs a trustworthy database for store performance, product sales, customer activity, and payment-event reconciliation. Source files arrive as CSV exports. The project records stores, customer references, products, sales orders, order items, and payment events.

The project defines net merchandise sales from completed order lines after line discounts. Payment activity is calculated separately from successful captures, refunds, and reversals. It uses one reporting currency (INR) and UTC reporting boundaries. It avoids real customer personal information and excludes live POS integration, payment-gateway connectivity, inventory ERP, and accounting-ledger replacement.

## Practical work

Learners carry forward a single project specification across all five lessons. Their deliverables include a requirements brief, entity relationship model, grain definitions, migrations, import/reconciliation scripts, analytical query portfolio, access model, test evidence, and a stakeholder summary.

## Assessment

The final assessment uses the capstone acceptance criteria and asks learners to demonstrate that the project can be rebuilt, its important data rules can be tested, its reports reconcile to defined source measures, and its security model behaves as intended.

## Current progress

Lesson 1 is complete. Four further lessons remain planned. The chapter must remain `in-progress` until all five lessons, the integrated project, and the final assessment have been completed and verified.
