---
chapter_id: DBMS-CH01
chapter_number: 1
title: "What a DBMS Is"
course_id: DBMS
status: completed
difficulty: "beginner"
order: 1
---

# Chapter 1 — What a DBMS Is

## Chapter Overview

This chapter introduces the database management system as software that manages shared, important information. Learners distinguish data, databases, DBMS software and SQL; see why shared files become difficult to coordinate; and meet four common database models. Three short introductory lessons on normalization, ACID and indexing were already published in the site catalogue and are preserved unchanged.

## Why This Chapter Matters

Every modern application stores information: accounts, orders, messages, payments, learning records and much more. Storing information is only the beginning. An application must also keep it correct when several people work at once, protect it from unauthorised changes and recover it after a failure. This chapter introduces the system responsible for those tasks.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Distinguish data, a database, a DBMS, an RDBMS and SQL.
- Explain why a shared file can suffer from lost updates and inconsistent data.
- Identify the major services a DBMS provides: storage, integrity, concurrency, transactions, recovery, security and query processing.
- Explain the role of basic relational constraints and a simple transaction.
- Place relational, document, key-value and graph models in context.
- Distinguish operational transaction workloads from analytical workloads at an introductory level.

## Prerequisites

None. The course starts from zero. PostgreSQL is used for hands-on SQL demonstrations, but learners can first read and trace each example without installing software.

## Chapter Concepts

1. Data, databases and database management systems.
2. Shared files, concurrency and the lost-update problem.
3. Integrity rules, transactions, recovery and access control.
4. Relational, document, key-value and graph database models.
5. Operational and analytical database workloads.

## Lessons

1. [What a DBMS Is, and Why It Isn't Just a File](./lessons/01-what-a-dbms-is-and-why-it-isnt-just-a-file.md) — **completed**
2. [Normalization](./lessons/02-normalization.md) — **published** (existing live introduction preserved verbatim)
3. [ACID and Transactions](./lessons/03-acid-and-transactions.md) — **published** (existing live introduction preserved verbatim)
4. [Indexing](./lessons/04-indexing.md) — **published** (existing live introduction preserved verbatim)
5. [A Tour of Database Types](./lessons/05-a-tour-of-database-types.md) — **completed**

## Practical Activities

- Trace the lost-update example in Lesson 1 and calculate the correct inventory quantity.
- Create the sample inventory table in a PostgreSQL practice database.
- Attempt to insert a negative quantity and observe the database constraint rejecting it.
- Classify the data model used in five small application scenarios.
- Explain why the same application may use one relational database and a separate cache, without adding extra technologies unnecessarily.

## Chapter Knowledge Check

Learners should be able to answer these questions without notes:

1. What is the difference between data, a database and a DBMS?
2. Why can two file-based applications overwrite one another's updates?
3. What does a database constraint protect?
4. Name the major services a DBMS provides.
5. Why is SQL not itself a DBMS?
6. What are the four database models introduced in this chapter?
7. What is the difference between OLTP and OLAP?
8. Why is it risky to choose several database products before understanding the application's workload?

## Key Takeaways

- A database is organised information; a DBMS is software that manages it.
- SQL is a language used by many relational DBMS products.
- Files remain useful, but shared applications need coordinated rules for concurrent changes, integrity, recovery and access.
- A DBMS provides transactions and constraints, but applications must still express correct business operations.
- Relational, document, key-value and graph models suit different data shapes and access patterns.
- Start with the simplest system that meets the consistency and workload requirements.

## Further Reading

- [PostgreSQL documentation — Introduction](https://www.postgresql.org/docs/current/tutorial-intro.html)
- [PostgreSQL documentation — Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [SQLite — About SQLite](https://www.sqlite.org/about.html)
- [MongoDB documentation](https://www.mongodb.com/docs/)
- [Redis documentation](https://redis.io/docs/latest/)
- [Neo4j documentation](https://neo4j.com/docs/)
- *Database System Concepts*, Abraham Silberschatz, Henry Korth and S. Sudarshan.
