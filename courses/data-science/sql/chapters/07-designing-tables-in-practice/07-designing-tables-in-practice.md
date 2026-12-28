---
chapter_id: SQL-CH07
chapter_number: 7
title: "Designing Tables in Practice"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Designing Tables in Practice

## Chapter Overview

Create tables that keep data clean at the source: types, keys, constraints and the practical normalisation SQL authors need.

## Why This Chapter Matters

This chapter builds directly on Modifying Data Safely (Chapter 6). It moves the learner from changing rows safely to designing the tables that hold those rows. Later chapters assume that columns have appropriate types, identifiers are dependable, relationships are protected, and repeated facts are stored deliberately.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Pick types that fit reality and refuse impossible values.
- Define primary and foreign keys that keep relationships honest.
- Enforce NOT NULL, UNIQUE, CHECK and defaults at the source.
- Split tables at the right grain without over-engineering.

## Prerequisites

Chapter 6 (Modifying Data Safely). Each lesson below states its own starting point.

## Chapter Concepts

1. data types
2. primary and foreign keys
3. constraints
4. practical normalisation

## Lessons

1. [Choosing Data Types](./lessons/01-choosing-data-types.md) — **completed**
2. [Keys That Mean Something](./lessons/02-keys-that-mean-something.md) — **completed**
3. [Constraints and Defaults](./lessons/03-constraints-and-defaults.md) — **completed**
4. [Practical Normalisation for SQL Authors](./lessons/04-practical-normalisation-for-sql-authors.md) — **completed**

## Completion Status

All four planned lessons are now complete as learner-facing manuscripts. The chapter covers PostgreSQL data types, identity and natural identifiers, primary and foreign keys, one-to-many and many-to-many relationships, integrity constraints and defaults, and practical normalisation through a shop-order schema. One original SVG explains the relationships between customers, orders, products, and order items. Chapter 7 is complete as course content; this does not publish the SQL course or change its live website status.

## Practical Activities

Learners convert a messy spreadsheet into clean tables, define primary and foreign keys, and enforce the rules with constraints. They then query the normalised design with joins and explain which historical values belong on an order line.

## Knowledge Check

A learner has mastered this chapter when they can:
- Pick types that fit reality and refuse impossible values.
- Define primary and foreign keys that keep relationships honest.
- Enforce NOT NULL, UNIQUE, CHECK and defaults at the source.
- Split tables at the right grain without over-engineering.

## Key Takeaways

- Data types should reflect the meaning and realistic range of a value.
- Primary keys identify rows; foreign keys protect relationships.
- Constraints enforce required, unique, valid, and default values.
- Normalisation separates facts by entity while preserving justified historical snapshots.

## Further Reading

- [PostgreSQL Documentation: Data Types](https://www.postgresql.org/docs/current/datatype.html)
- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: Identity Columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
- Bill Karwin, *SQL Antipatterns: Avoiding the Pitfalls of Database Programming*.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
