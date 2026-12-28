# SQL — Chapter Outline

> Course ID `SQL` · domain `data-science` · 12 chapters · 47 lessons (3 published, 44 completed manuscripts, 0 planned).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Query, filter, join, and aggregate data with SQL — the universal language of databases. The language of relational data. The course is designed as a complete beginner-to-competency journey: What SQL Is → Your First Queries, Properly → Joining Tables, Properly → Aggregation, Properly → Subqueries and CTEs → Modifying Data Safely → Designing Tables in Practice → Views, Indexes and Query Plans → Analytical SQL → SQL inside Applications → Capstone Project → Final Assessment and Next Steps.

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
END (consolidated assessment)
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
- Chapter 12: Learners complete the consolidated assessment and grade it against written answer guidance.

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

> Chapter count: **12** (programme limit is 25 — within limit).
