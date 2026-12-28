---
chapter_id: SQL-CH10
chapter_number: 10
title: "SQL inside Applications"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 10
---

# Chapter 10 — SQL inside Applications

## Chapter Overview

Use SQL where it really lives: inside programs — safely, with parameters, and knowing when an ORM helps or hides.

## Why This Chapter Matters

This chapter builds directly on Analytical SQL (Chapter 9). It takes SQL out of the database console and into real Python applications. Learners practise database connections, safe parameter binding, the SQLAlchemy Core and ORM approaches, and reliable pagination and prefix search. The goal is to make application code safe, maintainable, and aware of the SQL it sends to PostgreSQL.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Open a connection safely and run queries from a real program.
- Explain injection and write queries that cannot be hijacked.
- Compare tool-generated and hand-written SQL with honest criteria.
- Implement keyset pagination and prefix search that scale.

## Prerequisites

Chapter 9 (Analytical SQL). Learners should know SQL joins, aggregations, window functions, CTEs, date/time handling, and parameterised query concepts at a basic level.

## Chapter Concepts

1. connecting from code
2. parameterised queries and injection prevention
3. ORMs and SQL toolkits
4. pagination and search

## Lessons

1. [Connecting and Querying from Code](./lessons/01-connecting-and-querying-from-code.md) — **completed**
2. [Parameterised Queries and Injection](./lessons/02-parameterised-queries-and-injection.md) — **completed**
3. [ORMs and When to Drop to SQL](./lessons/03-orms-and-when-to-drop-to-sql.md) — **completed**
4. [Pagination and Search, Done Right](./lessons/04-pagination-and-search-done-right.md) — **completed**

## Completion Status

All four lessons are complete as learner-facing manuscripts. The chapter uses Psycopg 3 to connect Python to PostgreSQL, execute statements, fetch rows, and manage transaction and connection lifecycles. It teaches parameter binding, SQL injection prevention, allow-listed dynamic identifiers, and the difference between validation and authorisation. It compares SQLAlchemy Core, ORM mapping, and handwritten SQL, including Session lifecycle and the N+1 query problem. It concludes with OFFSET and keyset pagination, cursor design, deterministic ordering, and safe prefix search. An original SVG explains how a SQL statement and its bound values remain separate. Chapter 10 is complete as course content; this does not publish the SQL course or change its website status.

## Practical Activities

Learners create a Python script that connects to PostgreSQL and reads a product record. They then demonstrate why unsafe string concatenation is dangerous and replace it with bound parameters. Next they express the same product query using SQLAlchemy Core and ORM styles, compare the results, and finish by implementing a keyset-paginated order feed and literal-safe prefix search.

## Knowledge Check

A learner has mastered this chapter when they can:
- Open a connection safely and run queries from a real program.
- Explain injection and use bound parameters for dynamic values.
- Compare Core, ORM, and handwritten SQL based on the task.
- Implement a stable keyset cursor and parameterised prefix search.

## Key Takeaways

- Applications use database drivers to execute SQL and handle returned rows.
- Keep credentials outside source code and use short, controlled connection and transaction lifecycles.
- Parameter binding separates SQL structure from values; validation and authorisation remain separate responsibilities.
- ORMs can reduce routine object-mapping work but do not replace SQL knowledge or query-plan inspection.
- Keyset pagination uses a stable ordering and cursor; prefix search must handle LIKE wildcard characters deliberately.

## Further Reading

- [Psycopg 3 Documentation](https://www.psycopg.org/psycopg3/docs/)
- [OWASP SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [SQLAlchemy 2.0 Unified Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/)
- [PostgreSQL Documentation: Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL Documentation: LIMIT and OFFSET](https://www.postgresql.org/docs/current/queries-limit.html)
