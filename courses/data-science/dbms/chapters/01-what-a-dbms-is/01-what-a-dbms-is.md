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

Define the DBMS by the guarantees it gives, preview its three famous levers — normalisation, transactions and indexing — and tour the database family tree.

## Why This Chapter Matters

Define the DBMS by the guarantees it gives, preview its three famous levers — normalisation, transactions and indexing — and tour the database family tree. Everything else in DBMS builds on the foundations laid here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the guarantees a database system adds over raw files.
- Explain why structured, non-redundant design pays for itself at preview level.
- Explain the transaction promise and its four guarantees at preview level.
- Explain how indexes make lookups fast and what they cost at preview level.
- Place relational, document, key-value and graph families on an honest map.

## Prerequisites

None — the course starts from zero. Each lesson below states its own starting point.

## Chapter Concepts

1. files vs database systems
2. concurrency and recovery
3. database families

## Lessons

1. [What a DBMS Is, and Why It Isn't Just a File](./lessons/01-what-a-dbms-is-and-why-it-isnt-just-a-file.md) — **completed**
2. [Normalization](./lessons/02-normalization.md) — **published** (intro lesson live on the website, content preserved)
3. [ACID and Transactions](./lessons/03-acid-and-transactions.md) — **published** (intro lesson live on the website, content preserved)
4. [Indexing](./lessons/04-indexing.md) — **published** (intro lesson live on the website, content preserved)
5. [A Tour of Database Types](./lessons/05-a-tour-of-database-types.md) — **completed**

## Practical Activities

Learners attempt a multi-user update on a shared CSV and record the corruption, then repeat it on a real database.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the guarantees a database system adds over raw files?
- Can you, in your own words and without notes, explain why structured, non-redundant design pays for itself at preview level?
- Can you, in your own words and without notes, explain the transaction promise and its four guarantees at preview level?
- Can you, in your own words and without notes, explain how indexes make lookups fast and what they cost at preview level?
- Can you compare relational, document, key-value and graph database models and explain when each may fit?

## Key Takeaways

- A DBMS coordinates shared access, constraints, transactions and recovery beyond what a simple file provides.
- Normalisation reduces avoidable repetition and the anomalies it can create.
- ACID properties describe important guarantees for transactions.
- Indexes make selected lookups more efficient but consume storage and add write work.
- Relational, document, key-value and graph models organise data differently; choose by requirements and access patterns.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
