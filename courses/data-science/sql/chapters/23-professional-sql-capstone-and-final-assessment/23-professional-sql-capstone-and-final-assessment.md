---
chapter_id: SQL-CH23
chapter_number: 23
title: "Professional SQL Capstone and Final Assessment"
course_id: SQL
status: review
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
2. [Implement the Schema and Versioned Migrations](./lessons/02-implement-the-schema-and-versioned-migrations.md) — completed
3. [Load, Clean, and Reconcile the Project Dataset](./lessons/03-load-clean-and-reconcile-the-project-dataset.md) — completed
4. [Build the Analytical and Advanced Query Portfolio](./lessons/04-build-the-analytical-and-advanced-query-portfolio.md) — completed
5. [Secure, Test, Review, and Present the Solution](./lessons/05-secure-test-review-and-present-the-solution.md) — completed

## Visual asset index

| Figure | Asset | Visual purpose |
|---|---|---|
| 23.1 | [Capstone project context](./assets/01-capstone-project-context.svg) | Defines project sources, users, data platform, and exclusions. |
| 23.2 | [Core entity relationship model](./assets/02-capstone-entity-relationship.svg) | Shows six core entities and their relationships. |
| 23.3 | [Table grain and measures](./assets/03-capstone-grain-and-measures.svg) | Separates order, order-item, and payment-event grains. |
| 23.4 | [Requirement-to-acceptance traceability](./assets/04-requirement-to-acceptance-matrix.svg) | Connects requirements with entities, implementation, tests, and evidence. |
| 23.5 | [Northstar relational schema](./assets/05-northstar-relational-schema.svg) | Shows the six project tables and their relationships. |
| 23.6 | [Keys and relationships](./assets/06-northstar-keys-and-relationships.svg) | Explains primary, unique, foreign, and optional keys. |
| 23.7 | [Migration sequence](./assets/07-northstar-migration-sequence.svg) | Shows the dependency order for the five schema migrations. |
| 23.8 | [Integrity controls](./assets/08-northstar-integrity-controls.svg) | Distinguishes row-level constraints from cross-row business rules. |
| 23.9 | [Schema build and verification](./assets/09-northstar-schema-build-and-verify.svg) | Shows migration, catalogue inspection, and controlled testing. |
| 23.10 | [Source-to-database ingestion pipeline](./assets/10-northstar-ingestion-pipeline.svg) | Shows the complete path from source files to reconciliation. |
| 23.11 | [Eight validation stages](./assets/11-northstar-validation-stages.svg) | Separates receiving, staging, profiling, validation, loading, and reconciliation. |
| 23.12 | [Staging and quarantine path](./assets/12-northstar-quarantine-path.svg) | Preserves raw input while routing invalid rows to an explainable quarantine. |
| 23.13 | [Duplicate decision](./assets/13-northstar-duplicate-decision.svg) | Distinguishes an exact repeat from a conflicting payload. |
| 23.14 | [Parent-to-child load order](./assets/14-northstar-load-dependencies.svg) | Shows the dependency order for Northstar destination tables. |
| 23.15 | [Analytical portfolio workflow](./assets/15-northstar-analytics-portfolio.svg) | Connects business questions, metric definitions, query layers, and evidence. |
| 23.16 | [Grain-safe aggregation](./assets/16-northstar-grain-safe-aggregation.svg) | Shows how child facts are rolled up to order grain before joining. |
| 23.17 | [Multi-fact row multiplication](./assets/17-northstar-multi-fact-aggregation.svg) | Explains why raw order lines and payment events must not be joined before aggregation. |
| 23.18 | [Product ranking partitions](./assets/18-northstar-product-ranking.svg) | Shows category partitions for window-function rankings. |
| 23.19 | [Customer purchase sequence](./assets/19-northstar-customer-journey.svg) | Illustrates ROW_NUMBER and LAG within customer partitions. |
| 23.20 | [Monthly time series](./assets/20-northstar-time-series.svg) | Shows previous-period comparisons and running totals. |
| 23.21 | [Payment reconciliation](./assets/21-northstar-payment-reconciliation.svg) | Compares independently aggregated merchandise and payment measures. |
| 23.22 | [Capstone release path](./assets/22-northstar-capstone-release-path.svg) | Connects the working database, secure views, tests, review, and handover. |
| 23.23 | [Reporting security boundary](./assets/23-northstar-security-boundary.svg) | Separates operational table access from approved analyst views. |
| 23.24 | [Allowed and denied access tests](./assets/24-northstar-access-tests.svg) | Shows the expected permitted and forbidden analyst operations. |
| 23.25 | [Acceptance test evidence](./assets/25-northstar-test-evidence.svg) | Connects sample fixtures with measurable assertions and recorded outcomes. |
| 23.26 | [Independent review gates](./assets/26-northstar-review-gates.svg) | Summarises correctness, data safety, security, performance, and operability. |
| 23.27 | [Stakeholder handover](./assets/27-northstar-stakeholder-handover.svg) | Shows the information required for a transparent project handover. |


## Capstone scenario

Northstar Retail operates several stores and needs a trustworthy database for store performance, product sales, customer activity, and payment-event reconciliation. Source files arrive as CSV exports. The project records stores, customer references, products, sales orders, order items, and payment events.

The project defines net merchandise sales from completed order lines after line discounts. Payment activity is calculated separately from successful captures, refunds, and reversals. It uses one reporting currency (INR) and UTC reporting boundaries. It avoids real customer personal information and excludes live POS integration, payment-gateway connectivity, inventory ERP, and accounting-ledger replacement.

## Practical work

Learners carry forward a single project specification across all five lessons. Their deliverables include a requirements brief, entity relationship model, grain definitions, migrations, import/reconciliation scripts, analytical query portfolio, access model, test evidence, and a stakeholder summary.

## Assessment

The final assessment uses the capstone acceptance criteria and asks learners to demonstrate that the project can be rebuilt, its important data rules can be tested, its reports reconcile to defined source measures, and its security model behaves as intended.

## Current progress

All five lessons and the supporting project artefacts are authored. Chapter status is `review` while the migration, data-loading, reporting, security, and acceptance scripts await execution in a real PostgreSQL environment and independent sign-off. Website publication and rendering remain a separate integration task.

## Project migration files

The runnable PostgreSQL migrations and setup instructions are stored under [project/migrations](./project/README.md):

1. [001 — Create reference tables](./project/migrations/001_create_reference_tables.sql)
2. [002 — Create sales orders](./project/migrations/002_create_sales_orders.sql)
3. [003 — Create sales order items](./project/migrations/003_create_sales_order_items.sql)
4. [004 — Create payment events](./project/migrations/004_create_payment_events.sql)
5. [005 — Add reporting indexes](./project/migrations/005_add_reporting_indexes.sql)


## Sample source data and loading workspace

The fictional sample batch is available under [project/data](./project/data/): [stores](./project/data/stores.csv), [customers](./project/data/customers.csv), [products](./project/data/products.csv), [orders](./project/data/orders.csv), [order items](./project/data/order_items.csv), and [payment events](./project/data/payment_events.csv). The [load workspace README](./project/load/README.md) documents the workflow. Supporting scripts create [raw staging and parsing helpers](./project/load/001_create_staging.sql), [validation and quarantine checks](./project/load/002_validate_and_quarantine.sql), and a [batch reconciliation report](./project/load/003_reconcile_batch.sql). These scripts do not automatically load destination tables: duplicate classification and missing-reference review must be performed before the parent-first insert workflow in Lesson 3.


## Analytical query portfolio

The fourteen-query report set is stored in [project/queries/northstar_analytics_portfolio.sql](./project/queries/northstar_analytics_portfolio.sql). Its [README](./project/queries/README.md) documents the metric contract, output grain, expected sample totals, and interpretation limits. The portfolio includes store and product scorecards, customer activity, daily and monthly trends, window-function rankings, payment summaries, order-level reconciliation, grouping sets, an exception query, and a representative plan inspection.


## Reporting security and acceptance tests

The one-time [reporting roles and views script](./project/security/001_create_reporting_roles_and_views.sql) creates a restricted analyst path through four approved views. Read the [security setup guide](./project/security/README.md) before applying it. The [capstone acceptance tests](./project/tests/001_capstone_acceptance_tests.sql) verify the documented sample measures, historical price behaviour, report-view totals, and effective analyst privileges; execution instructions are in the [tests README](./project/tests/README.md).

The [Northstar stakeholder handover](../../../../../docs/NORTHSTAR_CAPSTONE_STAKEHOLDER_HANDOVER.md) summarises the architecture, metric contract, expected sample results, controls, limitations, and release checklist. It explicitly distinguishes authored tests from tests executed in a target environment.
