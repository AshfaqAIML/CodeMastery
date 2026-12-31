---
chapter_id: SQL-CH13
chapter_number: 13
title: "DDL and Schema Lifecycle"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 13
---

# Chapter 13 — DDL and Schema Lifecycle

## Chapter Overview

A database structure must be created before records can be stored in it, and it must evolve as requirements change. This chapter teaches the DDL commands used to create tables, alter existing structures, manage generated identifiers, organise objects into schemas, and inspect metadata. The focus is not merely on memorising syntax: learners practise planning a schema change around existing data, application dependencies, and the possibility of mistakes.

The examples use a small {B}shop_ops{B} schema with products, orders, and order lines. The same ideas apply to customer systems, school records, inventory applications, and analytical databases.

## Why This Chapter Matters

Earlier chapters taught you to query and modify existing data. Professional SQL work also requires you to define and maintain the structures those queries depend on. A table definition is a contract: it states which values are accepted, what a row represents, and how records are identified. A schema migration changes that contract. If it is poorly planned, an apparently small change can affect existing records, reports, and application code.

## Prerequisites

Chapters 1, 6, and 7: database and table foundations, INSERT/UPDATE/DELETE, data types, primary and foreign keys, and constraints. Chapter 10's application context is helpful when reviewing schema compatibility.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Distinguish DDL from DML, queries, and transaction-control statements.
- Create tables using appropriate data types, defaults, identity columns, and constraints.
- Inspect and alter existing tables in a controlled migration.
- Explain the difference between DELETE, TRUNCATE, and DROP.
- Use identity columns, sequences, and RETURNING to manage generated identifiers.
- Explain database schemas and search_path.
- Inspect tables, columns, and constraints using information_schema.
- Validate a schema change with data checks and dependency review.

## Chapter Concepts

1. DDL and the CREATE TABLE blueprint.
2. Schema migrations and dependency-aware table changes.
3. Identity columns, sequences, generated identifiers, and RETURNING.
4. Schemas, namespaces, search_path, and database metadata.

## Lessons

1. [DDL and the CREATE TABLE Blueprint](./lessons/01-ddl-and-the-create-table-blueprint.md) — completed
2. [Changing and Retiring Tables Safely](./lessons/02-changing-and-retiring-tables-safely.md) — completed
3. [Identity Columns, Sequences, and RETURNING](./lessons/03-identity-columns-sequences-and-returning.md) — completed
4. [Schemas, Namespaces, and Database Introspection](./lessons/04-schemas-namespaces-and-database-introspection.md) — completed

## SVG Visual Asset Index

Each major topic has its own original SVG diagram. The diagrams are linked from the relevant lesson at the point where the concept is taught.

| Figure | Lesson | Asset | Visual purpose |
|---|---|---|---|
| 13.1 | Lesson 1 | [DDL command lifecycle](./assets/01-ddl-command-lifecycle.svg) | Separates object definitions from row operations. |
| 13.2 | Lesson 1 | [CREATE TABLE blueprint](./assets/02-create-table-blueprint.svg) | Shows the parts of a table definition. |
| 13.3 | Lesson 1 | [Column and table constraints](./assets/03-column-constraints.svg) | Distinguishes types, defaults, and constraints. |
| 13.4 | Lesson 2 | [Safe schema migration](./assets/04-alter-table-migration-flow.svg) | Shows inspection, testing, application, and verification. |
| 13.5 | Lesson 2 | [Expand-and-contract](./assets/05-expand-and-contract.svg) | Shows a backwards-compatible staged change. |
| 13.6 | Lesson 2 | [Type conversion preflight](./assets/06-type-change-preflight.svg) | Shows data profiling and conversion validation. |
| 13.7 | Lesson 2 | [DELETE, TRUNCATE, and DROP](./assets/07-delete-truncate-drop.svg) | Compares the targets of three removal commands. |
| 13.8 | Lesson 3 | [Identity and sequence flow](./assets/08-identity-sequence-flow.svg) | Shows database-managed generated identifiers. |
| 13.9 | Lesson 3 | [ALWAYS and BY DEFAULT](./assets/09-always-vs-by-default.svg) | Compares explicit identifier behaviour. |
| 13.10 | Lesson 3 | [Sequence gaps](./assets/10-sequence-gaps.svg) | Explains why sequences are not gapless. |
| 13.11 | Lesson 3 | [RETURNING](./assets/11-returning-data-flow.svg) | Shows write results returned to the application. |
| 13.12 | Lesson 4 | [Database namespace](./assets/12-database-schema-namespace.svg) | Shows database, schema, and table levels. |
| 13.13 | Lesson 4 | [search_path resolution](./assets/13-search-path-resolution.svg) | Shows ordered schema lookup. |
| 13.14 | Lesson 4 | [Metadata inspection](./assets/14-metadata-inspection-flow.svg) | Shows inspection through information_schema. |

## Practical Chapter Work

Build the shop_ops schema in a disposable PostgreSQL database. Create products, orders, and order-line tables with the correct data types and constraints. Insert valid and invalid examples. Add and backfill a new column through a staged migration. Compare DELETE, TRUNCATE, and DROP in disposable tables. Insert a parent order and child order lines using RETURNING. Create staging and reporting schemas, then use information_schema queries to inspect the final structure.

Save the SQL statements, outputs, and a short migration report. Do not run destructive practice against production data.

## Knowledge Check

1. What is DDL, and how does it differ from DML?
2. Why should a product code with leading zeros usually be stored as text?
3. What is the difference between a default and a NOT NULL constraint?
4. Why may a new required column need to be added in stages?
5. Which command removes selected rows, which empties table rows, and which removes the table object?
6. Why can an identity sequence contain gaps?
7. How does RETURNING avoid a race-prone follow-up query?
8. What is the difference between a database, schema, and table?
9. What does search_path control?
10. Which information schema views can be used to inspect columns and constraints?

## Key Terminology

- **DDL:** SQL statements that define or alter database objects.
- **Migration:** A controlled, recorded change from one database structure to another.
- **Identity column:** A column that receives values from an associated sequence.
- **Sequence:** A database object that allocates successive values safely across sessions.
- **RETURNING:** A PostgreSQL clause that returns values from affected rows.
- **Schema:** A namespace inside a database.
- **search_path:** The ordered schema list used to resolve unqualified names.
- **Metadata:** Information that describes database objects.

## Further Reading

- [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
- [PostgreSQL ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)
- [PostgreSQL TRUNCATE](https://www.postgresql.org/docs/current/sql-truncate.html)
- [PostgreSQL Identity Columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
- [PostgreSQL Sequence Functions](https://www.postgresql.org/docs/current/functions-sequence.html)
- [PostgreSQL Schemas](https://www.postgresql.org/docs/current/ddl-schemas.html)
- [PostgreSQL Information Schema](https://www.postgresql.org/docs/current/information-schema.html)
