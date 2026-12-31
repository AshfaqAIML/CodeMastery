# SQL — Chapter Outline

> Course ID `SQL` · domain `data-science` · 23 chapters · 92 lesson slots (92 authored: 3 published and 89 completed; no lessons planned).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Query, filter, join, aggregate, define, and maintain relational data with SQL. Chapters 1–12 establish Core SQL; Chapters 13–22 add professional schema, data-quality, advanced-query, concurrency, security, and production-engineering skills; Chapter 23 integrates the full curriculum in a final project.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Read and write SQL confidently: queries, joins, aggregations, subqueries and window functions on real data.
- Modify data safely: inserts, updates, deletes and transactions that protect against mistakes.
- Design practical tables: types, keys and constraints that keep data clean at the source.
- Use SQL from real applications: parameterised queries, query plans and performance basics.

## Complete Chapter Index

### Chapter 1 — What SQL Is

- **Directory:** `chapters/01-what-sql-is`
- **Purpose:** Meet the language of relational data through its three published pillars — querying, joining and aggregating — before the course rebuilds each properly.
- **Learning objectives:**
  - Explain tables, rows and columns with everyday examples before any syntax.
  - Read and write the basic query and filtering pattern at preview level.
  - Explain combining data from multiple tables at preview level.
  - Explain summarising data with counts, sums and groups at preview level.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** databases and tables; SELECT, JOIN and GROUP BY previews.
- **Lessons:**
  - 1. What Is a Database? *(completed)*
  - 2. SELECT and WHERE *(published)*
  - 3. JOINs *(published)*
  - 4. GROUP BY and Aggregations *(published)*
  - 5. How This Course Runs *(completed)*
- **Practical work:** Learners install a real database, load a sample dataset, and run their first three queries in the first hour.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain tables, rows and columns with everyday examples before any syntax?

### Chapter 2 — Your First Queries, Properly

- **Directory:** `chapters/02-your-first-queries-properly`
- **Purpose:** Rebuild the SELECT preview into fluent skill: projection, filtering, ordering and the NULL surprises every beginner meets.
- **Learning objectives:**
  - Project the columns you need and name your outputs clearly.
  - Filter with comparisons, ranges, sets and pattern matching.
  - Sort meaningfully and take the rows that matter.
  - Explain three-valued logic and write filters that survive NULLs.
- **Concepts:** SELECT and aliases; WHERE operators; ORDER BY and LIMIT; NULL semantics.
- **Lessons:**
  - 1. SELECT, Properly *(completed)*
  - 2. WHERE and Its Operators *(completed)*
  - 3. ORDER BY and LIMIT *(completed)*
  - 4. NULL: The Missing Value *(completed)*
- **Practical work:** Learners answer ten real questions from a sample database, predicting each result before running it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What SQL Is)
- **Expected competencies:** Can you, in your own words and without notes, project the columns you need and name your outputs clearly?

### Chapter 3 — Joining Tables, Properly

- **Directory:** `chapters/03-joining-tables-properly`
- **Purpose:** Take the published JOIN preview to confident practice: inner and outer joins, multi-table chains and self-joins.
- **Learning objectives:**
  - Combine related rows and predict the result's row count every time.
  - Keep unmatched rows honestly and interpret their NULLs.
  - Chain joins without losing rows or multiplying them accidentally.
  - Join a table to itself for trees, pairs and sequences.
- **Concepts:** inner joins; outer joins; multi-table joins; self joins.
- **Lessons:**
  - 1. INNER JOIN, Properly *(completed)*
  - 2. LEFT and RIGHT Joins *(completed)*
  - 3. Joins across Three or More Tables *(completed)*
  - 4. Self Joins and Hierarchies *(completed)*
- **Practical work:** Learners write eight join queries against a four-table schema and detect the row-count mistake in each wrong attempt.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Your First Queries, Properly)
- **Expected competencies:** Can you, in your own words and without notes, combine related rows and predict the result's row count every time?

### Chapter 4 — Aggregation, Properly

- **Directory:** `chapters/04-aggregation-properly`
- **Purpose:** Turn the published GROUP BY preview into analytical power: the core aggregates, grouping discipline and filtering groups.
- **Learning objectives:**
  - Count, sum, average, min and max with correct NULL behaviour.
  - Group correctly and explain what each output row represents.
  - Filter aggregated results and choose WHERE versus HAVING deliberately.
  - Spot the classic errors: hidden grouping, mixed grain and silent NULLs.
- **Concepts:** aggregate functions; GROUP BY; HAVING; aggregation pitfalls.
- **Lessons:**
  - 1. The Five Core Aggregates *(completed)*
  - 2. GROUP BY Deep Dive *(completed)*
  - 3. HAVING: Filtering Groups *(completed)*
  - 4. Aggregation Pitfalls *(completed)*
- **Practical work:** Learners answer five summary questions, including one with a deliberately tempting wrong answer.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Joining Tables, Properly)
- **Expected competencies:** Can you, in your own words and without notes, count, sum, average, min and max with correct NULL behaviour?

### Chapter 5 — Subqueries and CTEs

- **Directory:** `chapters/05-subqueries-and-ctes`
- **Purpose:** Break complex questions into steps a human can read: subqueries, correlated queries and the WITH clauses professionals live in.
- **Learning objectives:**
  - Use a query inside a query and know what shape it must return.
  - Reference the outer row inside a subquery and read its per-row evaluation.
  - Name each step with WITH and turn monsters into pipelines.
  - Choose between the two forms on clarity and cost, with reasons.
- **Concepts:** scalar and list subqueries; correlated subqueries; common table expressions.
- **Lessons:**
  - 1. Subquery Fundamentals *(completed)*
  - 2. Correlated Subqueries *(completed)*
  - 3. CTEs for Readable Queries *(completed)*
  - 4. Subqueries versus Joins *(completed)*
- **Practical work:** Learners rewrite three nested-monster queries as readable CTE pipelines and peer-review them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Aggregation, Properly)
- **Expected competencies:** Can you, in your own words and without notes, use a query inside a query and know what shape it must return?

### Chapter 6 — Modifying Data Safely

- **Directory:** `chapters/06-modifying-data-safely`
- **Purpose:** Move from reading to writing: inserts, updates and deletes wrapped in the habits that prevent disasters.
- **Learning objectives:**
  - Add rows by hand and from files without duplicates.
  - Change and remove rows with WHERE discipline and preview checks.
  - Wrap risky work in all-or-nothing units and see rollback work.
  - Adopt the preview-then-commit workflow professionals use before any write.
- **Concepts:** INSERT; UPDATE and DELETE; transactions in practice; safe-change habits.
- **Lessons:**
  - 1. INSERT, Single and Bulk *(completed)*
  - 2. UPDATE and DELETE, Safely *(completed)*
  - 3. Transactions in Practice *(completed)*
  - 4. Safe-Change Habits *(completed)*
- **Practical work:** Learners perform a batch update inside a transaction, verify with a SELECT, then roll back on purpose.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Subqueries and CTEs)
- **Expected competencies:** Can you, in your own words and without notes, add rows by hand and from files without duplicates?

### Chapter 7 — Designing Tables in Practice

- **Directory:** `chapters/07-designing-tables-in-practice`
- **Purpose:** Create tables that keep data clean at the source: types, keys, constraints and the practical normalisation SQL authors need.
- **Learning objectives:**
  - Pick types that fit reality and refuse impossible values.
  - Define primary and foreign keys that keep relationships honest.
  - Enforce NOT NULL, UNIQUE, CHECK and defaults at the source.
  - Split tables at the right grain without over-engineering.
- **Concepts:** data types; primary and foreign keys; constraints; practical normalisation.
- **Lessons:**
  - 1. Choosing Data Types *(completed)*
  - 2. Keys That Mean Something *(completed)*
  - 3. Constraints and Defaults *(completed)*
  - 4. Practical Normalisation for SQL Authors *(completed)*
- **Practical work:** Learners convert a messy spreadsheet into clean tables and enforce the rules with constraints.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Modifying Data Safely)
- **Expected competencies:** Can you, in your own words and without notes, pick types that fit reality and refuse impossible values?

### Chapter 8 — Views, Indexes and Query Plans

- **Directory:** `chapters/08-views-indexes-and-query-plans`
- **Purpose:** See what the engine sees: views that simplify, indexes that speed, and the query plan that tells the truth.
- **Learning objectives:**
  - Save common queries as views and keep logic out of applications.
  - Compare plans with and without an index and read the difference.
  - Interpret EXPLAIN output and find the slow step yourself.
  - Trade read speed against write cost and stop indexing everything.
- **Concepts:** views; indexes in action; query plans; when indexes hurt.
- **Lessons:**
  - 1. Views: Named, Saved Queries *(completed)*
  - 2. What an Index Does to Your Query *(completed)*
  - 3. Reading a Query Plan *(completed)*
  - 4. When Indexes Hurt *(completed)*
- **Practical work:** Learners create a view, add an index to a slow query, and prove the speed-up in the plan before and after.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Designing Tables in Practice)
- **Expected competencies:** Can you, in your own words and without notes, save common queries as views and keep logic out of applications?

### Chapter 9 — Analytical SQL

- **Directory:** `chapters/09-analytical-sql`
- **Purpose:** Unlock the reporting power: window functions, date logic, cohort and funnel patterns on real data.
- **Learning objectives:**
  - Rank, offset and aggregate over windows without collapsing rows.
  - Handle dates, intervals and time zones predictably.
  - Group users by signup period and measure their return behaviour.
  - Count step-by-step progression through a product flow.
- **Concepts:** window functions; dates and times; cohort analysis; funnel queries.
- **Lessons:**
  - 1. Window Functions, Properly *(completed)*
  - 2. Dates and Times without Fear *(completed)*
  - 3. Cohort Analysis *(completed)*
  - 4. Funnel Queries *(completed)*
- **Practical work:** Learners build a monthly cohort retention report and a signup-funnel query on a real event table.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Views, Indexes and Query Plans)
- **Expected competencies:** Can you, in your own words and without notes, rank, offset and aggregate over windows without collapsing rows?

### Chapter 10 — SQL inside Applications

- **Directory:** `chapters/10-sql-inside-applications`
- **Purpose:** Use SQL where it really lives: inside programs — safely, with parameters, and knowing when an ORM helps or hides.
- **Learning objectives:**
  - Open a connection safely and run queries from a real program.
  - Explain injection and write queries that cannot be hijacked.
  - Compare tool-generated and hand-written SQL with honest criteria.
  - Implement keyset pagination and prefix search that scale.
- **Concepts:** parameterised queries; injection prevention; connecting from code; ORM trade-offs.
- **Lessons:**
  - 1. Connecting and Querying from Code *(completed)*
  - 2. Parameterised Queries and Injection *(completed)*
  - 3. ORMs and When to Drop to SQL *(completed)*
  - 4. Pagination and Search, Done Right *(completed)*
- **Practical work:** Learners write a small program that queries the database safely, then break it with an injection attempt and watch it fail.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Analytical SQL)
- **Expected competencies:** Can you, in your own words and without notes, open a connection safely and run queries from a real program?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Answer real questions with real data end to end: load, clean, query, analyse and present.
- **Learning objectives:**
  - Pick data with questions worth answering and load it cleanly.
  - Write, document and verify the queries your questions demand.
  - Summarise findings for a non-SQL audience with honest caveats.
- **Concepts:** end-to-end analysis; defensible queries; presentation.
- **Lessons:**
  - 1. Choose a Real Dataset *(completed)*
  - 2. Answer the Real Questions *(completed)*
  - 3. Present the Analysis *(completed)*
- **Practical work:** Learners deliver a query portfolio: a loaded dataset, ten documented queries and a findings summary.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (SQL inside Applications)
- **Expected competencies:** Can you select and load suitable data, answer ten defined questions with validated queries, and present findings with honest caveats?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and hand the learner to the DBMS or Data Science course for the next layer.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue into the DBMS or Data Science course with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(completed)*
  - 2. Mock Final Assessment *(completed)*
  - 3. Where SQL Takes You Next *(completed)*
- **Practical work:** Learners complete the consolidated assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you review and evidence your SQL skills, complete a course-wide mock assessment, and choose a reasoned next learning path?

### Chapter 13 — DDL and Schema Lifecycle

- **Directory:** `chapters/13-ddl-and-schema-lifecycle`
- **Purpose:** Create, evolve, inspect, and retire database structures using DDL and a dependency-aware migration process.
- **Status:** completed — four learner-facing manuscripts and fourteen topic-specific SVG diagrams are complete.
- **Learning objectives:**
  - Create tables with appropriate types, defaults, identity columns, and constraints.
  - Safely alter and retire table structures after checking existing data and dependencies.
  - Use identity columns, sequences, and RETURNING to manage generated identifiers.
  - Organise objects into schemas and inspect tables, columns, and constraints.
- **Concepts:** DDL; CREATE TABLE; data types; defaults; constraints; migrations; ALTER TABLE; DELETE/TRUNCATE/DROP; identity columns; sequences; RETURNING; schemas; search_path; information_schema.
- **Lessons:**
  - 1. DDL and the CREATE TABLE Blueprint *(completed)*
  - 2. Changing and Retiring Tables Safely *(completed)*
  - 3. Identity Columns, Sequences, and RETURNING *(completed)*
  - 4. Schemas, Namespaces, and Database Introspection *(completed)*
- **Practical work:** Build and inspect a shop operations schema, test constraints, perform a staged migration, compare destructive commands in disposable tables, use RETURNING for parent/child inserts, and inspect metadata.
- **Dependencies:** Chapters 6–7, with Chapter 10 application context.
- **Expected competencies:** Can you create a controlled schema, evolve it without losing data, and prove that the final database structure matches the intended design?

### Chapter 14 — Expressions, Conditional Logic, and Type Conversion

- **Directory:** `chapters/14-expressions-conditional-logic-and-type-conversion`
- **Purpose:** Build precise SQL calculations, classifications, NULL-safe expressions, and explicit conversions.
- **Status:** completed — four learner-facing manuscripts and fourteen original topic-specific SVG diagrams are complete.
- **Learning objectives:**
  - Build arithmetic, comparison, text, and logical expressions in SELECT statements.
  - Predict operator precedence and use parentheses to make intent explicit.
  - Explain integer division and choose suitable numeric types for calculations.
  - Write searched and simple CASE expressions for ordered business rules.
  - Use COALESCE and NULLIF without confusing missing values with zero or empty text.
  - Explain NULL comparisons and use NULL-aware predicates.
  - Convert values with CAST and PostgreSQL's :: syntax.
  - Validate imported text before attempting conversions that can fail.
  - Recognise conversions that may lose precision or change meaning.
- **Concepts:** SQL expressions and operator precedence; CASE classifications; NULL-safe calculations; explicit casting and validation.
- **Lessons:**
  - 1. SQL Expressions, Operators, and Precedence *(completed)*
  - 2. CASE Expressions for Business Rules *(completed)*
  - 3. NULL-Safe Calculations with COALESCE and NULLIF *(completed)*
  - 4. Explicit Casting and Safe Type Conversion *(completed)*
- **Practical work:** Learners build a business-rule calculator for shop orders, calculate line totals and discounts, classify order values, use safe fallbacks, guard ratios against zero denominators, and validate imported numeric text before conversion.
- **Assessment:** chapter knowledge check re-verifies expression, CASE, NULL-handling, and type-conversion objectives.
- **Dependencies:** Chapters 2 and 7; builds on expression previews and data types.
- **Expected competencies:** Can you write a multi-step calculated report, classify rows with correctly ordered CASE rules, preserve the meaning of missing values, and convert imported data only after validation?

### Chapter 15 — Built-In Functions and Data Transformation

- **Directory:** `chapters/15-built-in-functions-and-data-transformation`
- **Purpose:** Transform text, numbers, timestamps, and grouped measures for reliable analysis.
- **Status:** completed — four learner-facing manuscripts and fourteen original topic-specific SVG diagrams are complete.
- **Learning objectives:**
  - Clean text using TRIM, case functions, string extraction, replacement, and concatenation.
  - Explain character length versus byte length and use regular expressions for controlled transformations.
  - Calculate business measures with ABS, ROUND, TRUNC, FLOOR, CEIL, MOD, POWER, and related functions.
  - Choose numeric types and rounding policies deliberately.
  - Use DATE, TIMESTAMP, TIMESTAMPTZ, and INTERVAL according to the meaning of the data.
  - Extract date parts, group events into reporting periods, and format timestamps for display.
  - Filter time-based reports using explicit time-zone boundaries and half-open ranges.
  - Use aggregate FILTER and CASE for conditional measures.
  - Build GROUPING SETS, ROLLUP, and CUBE summaries, and distinguish subtotal placeholders with GROUPING.
  - Validate grouping grain and avoid double-counting overlapping totals.
- **Concepts:** string cleaning and normalisation; numeric functions and rounding policies; time-zone-aware reporting periods; conditional aggregates and multi-level grouping.
- **Lessons:**
  - 1. String Functions for Text Cleaning *(completed)*
  - 2. Numeric Functions, Rounding, and Measures *(completed)*
  - 3. Date and Time Functions for Reporting Periods *(completed)*
  - 4. Conditional Aggregates and Multi-Level Grouping *(completed)*
- **Practical work:** Learners clean a small customer and product dataset, calculate financial measures with a documented rounding rule, group timestamps into months in a chosen reporting time zone, and produce conditional, regional, category, and grand-total summaries.
- **Assessment:** chapter knowledge check verifies string transformations, numeric calculations, reporting periods, conditional aggregates, and grouping levels.
- **Dependencies:** Chapters 4, 9, and 14.
- **Expected competencies:** Can you transform raw text, calculate precise measures, group events into the correct local reporting periods, and produce multi-level summaries without changing the meaning of the data?

### Chapter 16 — Set Operations and Advanced Predicates

- **Directory:** `chapters/16-set-operations-and-advanced-predicates`
- **Purpose:** Combine query outputs and express existence, quantified comparisons, and structured text matching.
- **Status:** completed — four learner-facing manuscripts and eighteen original topic-specific SVG diagrams are complete.
- **Learning objectives:**
  - Combine query results using UNION and UNION ALL; find overlap with INTERSECT and differences with EXCEPT.
  - Check output-column compatibility and reason about duplicate multiplicity and set-operation order.
  - Use correlated EXISTS and NOT EXISTS for relationship tests without multiplying outer rows.
  - Explain the NULL risks of NOT IN and use NOT EXISTS for absence checks.
  - Use IN, ANY, SOME, and ALL for membership and quantified comparisons.
  - Predict empty-set and NULL outcomes in quantified predicates.
  - Distinguish subquery ANY from PostgreSQL array ANY.
  - Use LIKE, ILIKE, SIMILAR TO, and POSIX regular-expression operators.
  - Escape literal wildcards, anchor regular expressions, and design parameterised pattern searches.
  - Recognise resource risks from unrestricted complex patterns.
- **Concepts:** set operations and result-set reconciliation; semi-joins and anti-joins; membership and quantified predicates; pattern languages and safe text search.
- **Lessons:**
  - 1. UNION, UNION ALL, INTERSECT, and EXCEPT *(completed)*
  - 2. EXISTS and NOT EXISTS for Relationship Tests *(completed)*
  - 3. IN, ANY, ALL, and Quantified Comparisons *(completed)*
  - 4. Advanced Text Matching and Pattern Search *(completed)*
- **Practical work:** Learners reconcile two customer exports, test relationships between customers and orders, compare prices with a set of competitor quotes, and build controlled product searches with LIKE, ILIKE, ESCAPE, and regular expressions.
- **Assessment:** chapter knowledge check verifies set operations, correlation, NULL behaviour, quantified comparisons, and pattern selection.
- **Dependencies:** Chapters 2–5.
- **Expected competencies:** Can you combine and reconcile query results, identify existing and missing relationships, compare one value with a set, and search text with a safe and appropriate pattern?

### Chapter 17 — Data Loading, Cleaning, and Quality

- **Directory:** `chapters/17-data-loading-cleaning-and-quality`
- **Purpose:** Import external data reproducibly, profile quality, transform values, and reconcile curated records.
- **Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.
- **Lessons:**
  - 1. Importing CSV Data with COPY and Staging Tables
  - 2. Profiling Data Before Cleaning
  - 3. Cleaning and Standardising Imported Values
  - 4. Deduplication, Validation, and Reconciliation
- **Dependencies:** Chapters 6, 7, and 14.

### Chapter 18 — Recursive SQL and Hierarchical Data

- **Directory:** `chapters/18-recursive-sql-and-hierarchical-data`
- **Purpose:** Traverse parent-child hierarchies, track paths, detect cycles, and expand nested component structures.
- **Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.
- **Lessons:**
  - 1. Recursive CTE Structure: Anchor and Recursive Member
  - 2. Traversing Parent-Child Trees
  - 3. Paths, Depth, and Cycle Detection
  - 4. Bill of Materials and Graph-Like SQL Queries
- **Dependencies:** Chapters 3 and 5.

### Chapter 19 — Semi-Structured Data with JSONB and Arrays

- **Directory:** `chapters/19-semi-structured-data-jsonb-and-arrays`
- **Purpose:** Query JSONB and array values while choosing relational modelling when it provides stronger integrity.
- **Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.
- **Lessons:**
  - 1. JSON and JSONB: Choosing a Storage Type
  - 2. Extracting and Filtering JSON Fields
  - 3. Building and Updating JSON Documents
  - 4. PostgreSQL Arrays and the Relational Trade-Off
- **Dependencies:** Chapters 7 and 14.

### Chapter 20 — Transactions and Concurrency Essentials

- **Directory:** `chapters/20-transactions-and-concurrency-essentials`
- **Purpose:** Coordinate simultaneous database work with transaction boundaries, isolation levels, row locks, and retry-safe writes.
- **Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.
- **Lessons:**
  - 1. Transaction Boundaries and Savepoints
  - 2. Isolation Levels and Concurrent Reads
  - 3. Row Locks, Lock Waits, and Deadlocks
  - 4. Idempotent Writes, UPSERT, and Safe Retries
- **Dependencies:** Chapters 6 and 10.

### Chapter 21 — SQL Security and Data Governance

- **Directory:** `chapters/21-sql-security-and-data-governance`
- **Purpose:** Control access with roles, views, row-level security, privacy practices, and secure dynamic SQL.
- **Status:** completed.
- **Lessons:**
  - 1. Roles, Privileges, and Least-Privilege Access
  - 2. Views and Row-Level Security
  - 3. Privacy, Masking, Retention, and Auditability
  - 4. Secure Dynamic SQL and Privileged Routines
- **Dependencies:** Chapters 10 and 20.

### Chapter 22 — Production SQL Engineering and Testing

- **Directory:** `chapters/22-production-sql-engineering-and-testing`
- **Purpose:** Make SQL maintainable and releasable through conventions, migrations, tests, review, and monitoring.
- **Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.
- **Learning objectives:**
  - Apply consistent naming conventions and format SQL for review.
  - Decompose complex queries into meaningful stages and state the grain of each stage.
  - Create ordered, immutable migrations and test environment upgrades.
  - Plan compatible live schema changes and controlled data backfills.
  - Test SQL results, constraints, transformations, and migrations with deterministic fixtures.
  - Review SQL for correctness, data safety, security, performance, and operability.
  - Inspect execution plans, live sessions, and aggregate query statistics.
  - Establish performance baselines and detect regressions.
- **Concepts:** SQL maintainability; versioned schema changes; deterministic query and transformation tests; review gates; PostgreSQL monitoring; performance baselines and regression control.
- **Lessons:**
  - 1. Readable SQL, Naming, and Query Decomposition *(completed)*
  - 2. Versioned Migrations and Environment Changes *(completed)*
  - 3. Testing SQL Queries and Data Transformations *(completed)*
  - 4. SQL Review, Monitoring, and Regression Control *(completed)*
- **Practical work:** Learners refactor an opaque customer report, prepare a versioned migration, test a monthly paid-order transformation, inspect query performance, and write a post-deployment verification note.
- **Assessment:** chapter knowledge check verifies naming, migrations, test design, result comparison, query-plan interpretation, monitoring, and regression control.
- **Dependencies:** Chapters 8, 10, 13, 20, and 21.
- **Expected competencies:** Can you take a database change from a clear requirement through readable SQL, versioned migration, repeatable tests, independent review, controlled deployment, and evidence-based monitoring?

### Chapter 23 — Professional SQL Capstone and Final Assessment

- **Directory:** `chapters/23-professional-sql-capstone-and-final-assessment`
- **Purpose:** Integrate the curriculum in a reproducible, secure, tested, and explainable project.
- **Status:** review — all five lessons and project artefacts are authored; PostgreSQL runtime verification and independent sign-off remain.
- **Learning objectives:**
  - Translate a business brief into prioritised and testable requirements.
  - Define entities, relationships, attributes, keys, and table grain.
  - Design a schema with integrity constraints and versioned migrations.
  - Import, profile, clean, quarantine, and reconcile a dataset reproducibly.
  - Build a portfolio of analytical and advanced SQL queries with clear definitions.
  - Apply roles, permissions, tests, and review controls.
  - Present findings, limitations, and implementation evidence to a stakeholder.
- **Concepts:** requirements and acceptance criteria; entity modelling and grain; versioned schema implementation; reproducible data preparation; analytical SQL; security and testing; stakeholder communication.
- **Lessons:**
  - 1. Define Requirements, Entities, Grain, and Acceptance Criteria *(completed)*
  - 2. Implement the Schema and Versioned Migrations *(completed)*
  - 3. Load, Clean, and Reconcile the Project Dataset *(completed)*
  - 4. Build the Analytical and Advanced Query Portfolio *(completed)*
  - 5. Secure, Test, Review, and Present the Solution *(completed)*
- **Practical work:** Learners build one fictional multi-store retail database from requirements through schema, data preparation, analytical queries, security, tests, and stakeholder presentation.
- **Assessment:** The final capstone is checked against the documented acceptance criteria and a consolidated course assessment samples skills from all chapters.
- **Dependencies:** Chapters 1–22.
- **Expected competencies:** Can you deliver a reproducible, secure, tested SQL project, explain its measures and limitations, and provide evidence that its important requirements are satisfied?

## Course Progression Map

```text
START
  ↓ 1. What SQL Is
  ↓ 2. Your First Queries, Properly
  ↓ 3. Joining Tables, Properly
  ↓ 4. Aggregation, Properly
  ↓ 5. Subqueries and CTEs
  ↓ 6. Modifying Data Safely
  ↓ 7. Designing Tables in Practice
  ↓ 8. Views, Indexes and Query Plans
  ↓ 9. Analytical SQL
  ↓ 10. SQL inside Applications
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (professional capstone and consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners install a real database, load a sample dataset, and run their first three queries in the first hour.
- Chapter 2: Learners answer ten real questions from a sample database, predicting each result before running it.
- Chapter 3: Learners write eight join queries against a four-table schema and detect the row-count mistake in each wrong attempt.
- Chapter 4: Learners answer five summary questions, including one with a deliberately tempting wrong answer.
- Chapter 5: Learners rewrite three nested-monster queries as readable CTE pipelines and peer-review them.
- Chapter 6: Learners perform a batch update inside a transaction, verify with a SELECT, then roll back on purpose.
- Chapter 7: Learners convert a messy spreadsheet into clean tables and enforce the rules with constraints.
- Chapter 8: Learners create a view, add an index to a slow query, and prove the speed-up in the plan before and after.
- Chapter 9: Learners build a monthly cohort retention report and a signup-funnel query on a real event table.
- Chapter 10: Learners write a small program that queries the database safely, then break it with an injection attempt and watch it fail.
- Chapter 11: Learners deliver a query portfolio: a loaded dataset, ten documented queries and a findings summary.
- Chapter 12: Learners complete the Core SQL assessment and grade it against written answer guidance.
- Chapter 13: Learners create a shop schema, test table constraints, run a staged migration, use RETURNING for parent/child inserts, and inspect database metadata.
- Chapter 14: Learners build a business-rule calculator with CASE, COALESCE, NULLIF, and explicit conversions.
- Chapter 15: Learners standardise an imported dataset and produce date-based and conditional aggregate reports.
- Chapter 16: Learners reconcile query outputs using set operations, EXISTS, quantified predicates, and pattern matching.
- Chapter 17: Learners import a CSV into staging, profile it, clean it, quarantine rejected rows, and reconcile the batch.
- Chapter 18: Learners traverse a hierarchy, detect a cycle, and calculate a nested bill of materials.
- Chapter 19: Learners query a JSONB event payload, construct nested output, and compare arrays with child tables.
- Chapter 20: Learners run a two-session concurrency lab and build an idempotent write workflow.
- Chapter 21: Learners implement least-privilege roles, a safe view, and a tenant row-level security policy.
- Chapter 22: Learners prepare a versioned migration, SQL test pack, and evidence-based query review.
- Chapter 23: Learners deliver a secured, documented, tested SQL project with reproducible data preparation and a stakeholder summary.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important SQL terminology (for example: databases and tables, SELECT, JOIN and GROUP BY previews, SELECT and aliases, WHERE operators, ORDER BY and LIMIT, NULL semantics, inner joins, outer joins) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches SQL as a working language on a real database. How the engine stores, indexes and recovers data belongs to the DBMS course; analytics engineering at scale belongs to the Data Engineering course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **23** (required range: 18–25). Materialised: **23 chapters / 89 lesson files** (3 published, 86 completed). In progress: **1 chapter / 3 lesson slots**. The Core SQL publication adapter remains limited to its original 12 chapters and 47 authored lessons until the professional extension is fully integrated and reviewed.
