---
chapter_id: SQL-CH10
chapter_number: 10
title: "SQL inside Applications"
course_id: SQL
status: planned
difficulty: "intermediate"
order: 10
---

# Chapter 10 — SQL inside Applications

## Chapter Overview

Use SQL where it really lives: inside programs — safely, with parameters, and knowing when an ORM helps or hides.

## Why This Chapter Matters

This chapter builds directly on Analytical SQL (Chapter 9). Use SQL where it really lives: inside programs — safely, with parameters, and knowing when an ORM helps or hides. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Open a connection safely and run queries from a real program.
- Explain injection and write queries that cannot be hijacked.
- Compare tool-generated and hand-written SQL with honest criteria.
- Implement keyset pagination and prefix search that scale.

## Prerequisites

Chapter 9 (Analytical SQL). Each lesson below states its own starting point.

## Chapter Concepts

1. parameterised queries
2. injection prevention
3. connecting from code
4. ORM trade-offs

## Lessons

1. [Connecting and Querying from Code](./lessons/01-connecting-and-querying-from-code.md) — status: planned
2. [Parameterised Queries and Injection](./lessons/02-parameterised-queries-and-injection.md) — status: planned
3. [ORMs and When to Drop to SQL](./lessons/03-orms-and-when-to-drop-to-sql.md) — status: planned
4. [Pagination and Search, Done Right](./lessons/04-pagination-and-search-done-right.md) — status: planned

## Practical Activities

Learners write a small program that queries the database safely, then break it with an injection attempt and watch it fail.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, open a connection safely and run queries from a real program?
- Can you, in your own words and without notes, explain injection and write queries that cannot be hijacked?
- Can you, in your own words and without notes, compare tool-generated and hand-written SQL with honest criteria?
- Can you, in your own words and without notes, implement keyset pagination and prefix search that scale?

## Key Takeaways

- parameterised queries — taught, practised and checked in this chapter.
- injection prevention — taught, practised and checked in this chapter.
- connecting from code — taught, practised and checked in this chapter.
- ORM trade-offs — taught, practised and checked in this chapter.

## Further Reading

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
