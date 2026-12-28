---
lesson_id: DBMS-CH01-L05
title: "A Tour of Database Types"
chapter_id: DBMS-CH01
course_id: DBMS
status: completed
difficulty: "beginner"
estimated_minutes: 25
order: 5
tags: "database-types,relational,document,key-value,graph,oltp,olap"
---

# A Tour of Database Types

## Why this matters

A shop, a messaging application, a social network and a scientific research platform all store information. But they do not all organise or use that information in the same way.

A shop needs reliable orders, payments and stock counts. A messaging application may need to find a conversation quickly. A social network needs to represent people and the relationships between them. An analytics platform may scan millions of sales records to calculate trends.

There is no single database design that is automatically best for every task. The first step is to understand the shape of the information and the operations an application performs.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a database model is.
- Describe relational, document, key-value and graph database models.
- Recognise the kinds of problems each model is commonly used for.
- Explain the difference between an operational workload and an analytical workload.
- Avoid common claims such as “NoSQL means no rules” or “one database is best for everything”.
- Choose a sensible database family for a simple scenario and explain your reasoning.

## Prerequisites

You should know the difference between data, a database and a DBMS from Lesson 1. You do not need to know SQL in depth.

## What is a database model?

A **database model** is a way of describing how information is organised and how different pieces of information relate to one another.

Imagine storing information about students:

- Their names and email addresses.
- The classes they attend.
- The teachers who teach those classes.
- The marks they receive.

A model decides how these facts are represented and how the system connects them. Different database families make different structures convenient.

The four main models introduced in this lesson are:

1. Relational — tables connected through keys.
2. Document — records stored as structured documents, often with nested fields.
3. Key-value — values retrieved using unique keys.
4. Graph — entities connected by explicit relationships.

![Four common database models represent information in different ways.](./05-database-families-map.svg)

## Relational databases: information in related tables

A **relational database** stores information in tables. A table contains rows and columns.

For example, a school could have a \`students\` table:

| student_id | name | email |
|---:|---|---|
| 101 | Amina | amina@example.com |
| 102 | Yusuf | yusuf@example.com |

And a \`courses\` table:

| course_id | course_name |
|---:|---|
| 20 | Mathematics |
| 21 | Computer Science |

A third table, \`enrolments\`, can connect students to courses:

| student_id | course_id |
|---:|---:|
| 101 | 20 |
| 101 | 21 |
| 102 | 21 |

The values in \`enrolments\` refer to rows in the other tables. A **primary key** uniquely identifies a row. A **foreign key** is a reference from one table to a row in another table. You will learn these ideas properly in Chapter 3.

Relational systems are useful when relationships, rules and reliable updates are important. They are common in banking, billing, inventory, school administration and many business applications.

Examples include PostgreSQL, MySQL, SQLite, Microsoft SQL Server and Oracle Database.

### What makes relational systems useful?

- Tables provide a clear structure.
- Keys connect related records.
- Constraints can protect data quality.
- SQL provides a widely used query language.
- Transactions support reliable multi-step changes.

A relational design is a strong starting point when the application has clearly related entities and important consistency rules.

## Document databases: records stored as documents

A **document database** stores records as documents, often in a JSON-like structure. A document can contain nested objects and lists.

A product document might look like this:

~~~json
{
  "product_id": 101,
  "name": "Wireless Keyboard",
  "price": 1499,
  "specifications": {
    "layout": "US",
    "wireless": true
  },
  "tags": ["keyboard", "accessory"]
}
~~~

The specifications are grouped inside the product document. This can be convenient when an application's records have different optional fields or when related information is commonly read together.

A document model does not mean that every record must have a completely different shape. Applications still benefit from consistent fields, validation and clear conventions. Flexible structure is not an excuse to store confusing or contradictory data.

MongoDB is a well-known document database.

### When might a document model fit?

Imagine a product catalogue where one product has a battery specification, another has fabric size options and a third has software compatibility details. A document model can represent these varying attributes naturally.

However, if the system has many strict relationships and needs complex joins across records, a relational design may be simpler to maintain. The correct choice depends on real access patterns and consistency requirements, not on fashion.

## Key-value databases: look up a value by its key

A **key-value database** stores pairs: a unique key and the value associated with it. It is similar to a labelled locker. You know the label, so you can retrieve the stored item directly.

For example:

| Key | Value |
|---|---|
| \`session:8f21\` | User 101's session data |
| \`cart:101\` | User 101's shopping cart |
| \`rate-limit:203\` | Request counter for client 203 |

The application supplies the key and retrieves the corresponding value. This model is useful for fast lookups, caching, session storage, counters and temporary state.

Redis is a widely used in-memory data store with key-value behaviour and additional data types. It is commonly used as a cache, message broker component and fast application data store.

Key-value systems are not always a replacement for a relational database. A shop may keep orders and payments in PostgreSQL while using Redis to cache frequently requested product information or store short-lived sessions.

## Graph databases: make relationships central

A **graph database** represents information as entities and connections.

- A **node** represents an entity, such as a person, place or product.
- An **edge** represents a relationship between nodes.
- A **property** is a detail stored on a node or relationship.

Imagine a social network:

- Amina follows Yusuf.
- Yusuf follows Sara.
- Sara studies at a university.

The system can represent people as nodes and relationships as edges. Questions such as “Who are Amina's friends-of-friends?” involve following connected relationships through the graph.

Graph databases are useful when relationships are central to the questions being asked: social networks, fraud detection, recommendation paths, route networks and knowledge graphs.

Neo4j is a well-known graph database. Some relational databases can also store relationship tables and recursive queries, so a graph database is not automatically required whenever relationships exist. It becomes attractive when traversing many connected relationships is a dominant workload.

## A comparison of the main models

| Model | How data is represented | Common strength | Example product |
|---|---|---|---|
| Relational | Related tables and keys | Structured data, constraints and transactions | PostgreSQL |
| Document | JSON-like documents | Nested records and flexible fields | MongoDB |
| Key-value | Unique key mapped to a value | Direct lookup and fast application state | Redis |
| Graph | Nodes and relationships | Multi-step relationship traversal | Neo4j |

These are broad descriptions, not complete product specifications. Modern database products often support more than one style of data or more than one access pattern.

## A useful distinction: OLTP and OLAP

Database choice is also influenced by the type of work being performed.

**OLTP** means Online Transaction Processing. It describes systems that handle many small, frequent operations such as placing orders, updating stock, registering users or recording payments.

**OLAP** means Online Analytical Processing. It describes systems and workloads focused on analysing larger amounts of data, such as calculating monthly sales, comparing regions or finding trends across years.

Think of a shop:

- The checkout system is OLTP. It must record each sale correctly and quickly.
- The management dashboard is OLAP. It may scan a large amount of historical data to calculate totals and trends.

An analytical database may use a **columnar layout**, which stores values from the same column together. This can make scanning a small number of columns across many rows efficient. Column stores and analytical systems are studied more deeply in Chapter 10.

## SQL and NoSQL: a useful but imperfect label

You may hear databases grouped into two categories:

- **SQL databases** usually refers to relational systems that support SQL.
- **NoSQL databases** is a broad label for non-relational or differently modelled systems, including document, key-value and graph databases.

Do not interpret NoSQL as “no rules”, “no queries” or “no transactions”. Document and graph systems can provide validation and transactional guarantees. Their data models and query interfaces differ, and their guarantees vary by product and configuration.

Also, modern relational databases may support JSON fields, full-text search and other specialised features. The boundary is not a strict wall. Choose a system based on the requirements you can explain and test.

## Worked example: choose a model for five tasks

Imagine that you are building a learning platform.

| Requirement | A sensible starting point | Why |
|---|---|---|
| Store learners, courses, payments and enrolments | Relational | Many related records and important consistency rules |
| Store flexible course metadata and optional display settings | Document | Nested fields and optional attributes |
| Cache a learner's active session | Key-value | Retrieve a value using a known session key |
| Suggest connections through shared learning interests | Graph | The relationships between learners and topics are central |
| Analyse completion rates across millions of lesson events | Columnar analytical store | Large scans and aggregations are the main workload |

This design may use more than one database product. That is called **polyglot persistence**: selecting different storage technologies for different parts of an application. It can solve real problems, but it also adds operational complexity. Each additional database needs monitoring, backups, access control, deployment, data movement and people who understand it.

For a small application, one well-chosen relational database is often simpler than starting with five specialised systems.

## A practical decision framework

Before choosing a database, ask these questions:

1. **What kind of information do I store?** Is it structured, nested, highly connected or mostly key-based?
2. **How will the application access it?** Does it search by fields, follow relationships, retrieve by key or scan large datasets?
3. **What must remain correct?** Are there balances, payments, unique identifiers or references that must never become inconsistent?
4. **How much concurrency is expected?** Will many users update the same records?
5. **What operational skills are available?** Can the team deploy, monitor, back up and restore the proposed system?
6. **Can the simpler option already meet the requirement?** Avoid extra technology without a measurable reason.

A database should be selected for the workload and guarantees it must support, not because a technology is popular.

## Practical exercise

For each scenario, select a database model and explain your decision:

1. A bank stores customer accounts, transfers and balances.
2. A web application stores short-lived login sessions identified by random tokens.
3. A shopping catalogue contains products with different optional technical specifications.
4. A social network searches for paths connecting two people through shared relationships.
5. A business analyses five years of sales to compare monthly revenue by region.

Then choose one scenario and write down one disadvantage of your selected model.

### Answer guidance

1. Relational is a sensible starting point because account balances and transfers need strong consistency and clear constraints.
2. Key-value is suitable because the application retrieves session data by a known token.
3. Document storage may fit varying nested product attributes, although a relational model can also work when the attributes are standardised.
4. A graph model is useful because traversing relationships is central to the query.
5. A columnar analytical store is a reasonable choice for large scans and aggregations.

There can be more than one correct answer. A good response explains the access pattern, consistency needs and operational trade-off. For example, a relational database could handle the sales analysis at moderate scale; a separate analytical system becomes useful when the workload justifies its added complexity.

## Common mistakes

- Assuming relational databases are old and therefore unsuitable for modern applications.
- Assuming document databases do not need schemas or validation.
- Treating every key-value store as a full replacement for a relational database.
- Choosing a graph database simply because the data contains relationships.
- Assuming NoSQL systems never support transactions.
- Forgetting that running multiple database products increases operational work.
- Choosing technology before understanding how the application reads and changes data.

## Summary

Database families organise information in different ways. Relational systems use tables and keys; document databases store structured documents; key-value systems retrieve values through unique keys; and graph databases make relationships central. Analytical workloads may benefit from columnar storage. No model is best for every task. Start with the data, the operations, the correctness requirements and the team's ability to operate the system.

## Key terminology

- **Database model:** A way of organising data and describing relationships.
- **Relational database:** A database that organises information into related tables.
- **Document database:** A database that stores records as structured documents.
- **Key-value database:** A database that maps unique keys to values.
- **Graph database:** A database that represents entities and their relationships as nodes and edges.
- **OLTP:** Workloads focused on frequent operational transactions.
- **OLAP:** Workloads focused on analysis and aggregation over larger datasets.
- **Columnar storage:** A layout that stores values by column rather than placing an entire row together.
- **NoSQL:** A broad label for non-relational and alternative data models; it does not mean the absence of queries or rules.
- **Polyglot persistence:** Using different database technologies for different parts of a system.

## Knowledge assessment

1. What is a database model?
2. How does a relational table connect to another table?
3. What kind of information is naturally represented as a document?
4. Why is a key-value database useful for session storage?
5. What are nodes and edges in a graph database?
6. Explain the difference between OLTP and OLAP using a shop example.
7. Does NoSQL mean a database has no validation or transactions? Explain.
8. Why might a small application be better off starting with one relational database?
9. Name three factors to consider before selecting a database family.
10. Give an example where more than one database technology could be justified.

## Further reading

- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- SQLite documentation: https://www.sqlite.org/docs.html
- MongoDB documentation: https://www.mongodb.com/docs/
- Redis documentation: https://redis.io/docs/latest/
- Neo4j documentation: https://neo4j.com/docs/
- DuckDB documentation: https://duckdb.org/docs/
