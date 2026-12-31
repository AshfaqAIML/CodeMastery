---
chapter_id: DBMS-CH09
chapter_number: 9
title: "Multi-User Databases"
course_id: DBMS
status: in-progress
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Multi-User Databases

## Chapter Overview

Run a database others can safely use: users, roles, permissions and the audit trail that answers 'who did what'.

## Why This Chapter Matters

This chapter builds directly on Reliability: Logging, Recovery, Replication (Chapter 8). Run a database others can safely use: users, roles, permissions and the audit trail that answers 'who did what'. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Design access with roles and grant exactly what each job needs.
- Restrict tables, columns and operations and verify with real logins.
- Explain pools and limits and what happens when connections run out.
- Turn on and read audit logging that stands up to review.

## Prerequisites

Chapter 8 (Reliability: Logging, Recovery, Replication). Each lesson below states its own starting point.

## Chapter Concepts

1. users and roles
2. least privilege
3. connection handling
4. auditing

## Lessons

1. [Users, Roles and Grants](./lessons/01-users-roles-and-grants.md) — status: completed
2. [Least Privilege in Practice](./lessons/02-least-privilege-in-practice.md) — status: completed
3. [Connection Handling](./lessons/03-connection-handling.md) — status: planned
4. [Auditing: Who Did What](./lessons/04-auditing-who-did-what.md) — status: planned

## Practical Activities

Lesson 1 introduces separate login identities, capability roles and an owner role. Lesson 2 applies least privilege through database, schema, table and column grants; tests allowed and denied actions with separate login identities; and distinguishes existing-object grants from default privileges for future objects. Lessons 3 and 4 will cover connection handling and auditing.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, design access with roles and grant exactly what each job needs?
- Can you, in your own words and without notes, restrict tables, columns and operations and verify with real logins?
- Can you, in your own words and without notes, explain pools and limits and what happens when connections run out?
- Can you, in your own words and without notes, turn on and read audit logging that stands up to review?

## Key Takeaways

- users and roles — introduced and practised in Lesson 1; reinforced through the remaining chapter.
- least privilege — taught, practised and checked in this chapter.
- connection handling — taught, practised and checked in this chapter.
- auditing — taught, practised and checked in this chapter.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
