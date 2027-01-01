---
lesson_id: SYSTEM-DESIGN-CH06-L02
title: "Choose the Right Data Store for the Access Pattern"
chapter_id: SYSTEM-DESIGN-CH06
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,storage,databases,access-patterns"
---

# Choose the Right Data Store for the Access Pattern

## Lesson Summary

Different data stores optimize different ways of writing, reading, searching and retaining information. This lesson compares relational, document, key-value, wide-column, graph, search, object and time-series systems. The central rule is to begin with the workload and correctness requirements, then choose the simplest store that can meet them.

## Why This Lesson Matters

There is no universally best database. A system that needs reliable orders and payments has different requirements from a cart session, a photo archive, a product search index or a stream of device measurements. Choosing a store because it is fashionable or labelled "scalable" can create operational complexity without solving the actual bottleneck.

## Prerequisites

- Chapter 4: request volume, read/write mix, data growth and latency estimates.
- Chapter 5: API contracts and the request/response shapes that clients need.
- Lesson 6.1: entities, relationships and identifiers.

## Learning Objectives

By the end, you should be able to:
- describe the common data-store families and their strongest fit;
- derive storage needs from concrete query and update patterns;
- compare relational and document modeling, including embedding and references;
- distinguish operational databases from search indexes and object stores;
- select a reasonable storage combination and explain its operational cost.

## Begin With Access Patterns, Not Brand Names

An **access pattern** describes how the application reads or changes data: find an order by ID, list a customer's recent orders, update a cart item, search product text, retrieve an image, or aggregate sensor readings by minute.

For each important operation, record:
- the lookup key and filters;
- whether the operation returns one record or a collection;
- required sort order and aggregation;
- read and write frequency;
- consistency and transaction requirements;
- expected record size and retention;
- latency target, growth and failure tolerance.

These requirements form a workload. A database should be selected because its data model and query model match that workload.

## Relational Databases

A **relational database** organizes data into tables with defined columns, keys and relationships. SQL supports joins, filtering, aggregation and transactions. It is a strong default for orders, bookings, accounts, inventory, memberships and other data where constraints and relationships are important.

Relational systems are particularly useful when several facts must change atomically. For example, placing an order may create an order header, multiple order lines and a payment record in one transaction. Foreign keys, unique constraints and check constraints can help protect correctness.

Trade-offs include schema planning, joins across tables and the need to design indexes and transactions carefully. These are not reasons to avoid relational databases; they are normal design responsibilities. A well-modeled relational database can serve high-volume systems. Scaling should be based on measurements and requirements, not the assumption that SQL cannot scale.

## Document Databases

A **document database** stores structured records as documents, often with nested objects and arrays. It can be useful when the application reads a related group of fields together or when records naturally have variations.

Embedding can make a common read efficient. A product document might include a small set of current display attributes. But embedding a large, unbounded or frequently changing collection can create oversized documents and update duplication. References are useful when related information is independently queried, changes frequently or has many-to-many relationships.

For example, embedding a user's preferred display settings into a profile may be sensible. Embedding every order ever placed into one customer document is usually a poor fit because the order list grows without bound and order records have their own lifecycle. The correct choice depends on the query and update patterns.

Flexible schema does not mean no schema discipline. Applications should validate required fields, track schema versions when necessary and handle documents created by older application versions.

## Key-Value Stores

A **key-value store** retrieves a value by a key. The value may be a string, structured object or supported data type. This is useful for sessions, short-lived state, counters, feature flags, cache entries and lookup data where access is primarily by known key.

A cart might be stored under `cart:{customerId}`, with an expiry policy. The application can retrieve it quickly without joining multiple relational tables. But if the cart must survive long periods, support complex reporting or participate in financial transactions, it needs durability and correctness decisions beyond simply putting it in a cache.

Some key-value stores provide persistence, replication and richer structures; others are intentionally ephemeral. Do not assume all key-value storage has the same durability or transactional behavior.

## Wide-Column Stores

A **wide-column store** such as Cassandra organizes rows around partition keys and clustering columns. It is designed for distributed workloads where queries are planned around partition access and predictable key patterns. A data model is often query-oriented: a table may be designed specifically for "events by device and day" rather than representing every domain entity once and joining it later.

Choose partition keys carefully. A very popular device or tenant can create a hot partition; an extremely broad partition can grow too large. Queries that do not provide the required partition key may be expensive or unsupported by the design. Wide-column storage is not simply another name for a columnar analytics warehouse. Columnar analytics systems optimize scans and aggregation across columns; wide-column operational stores organize partitioned records for distributed access.

This family is useful when the volume, availability and query patterns justify its additional modeling and operational constraints. It is not the default answer to every scale problem.

## Graph Databases

A **graph database** represents entities as nodes and connections as relationships. It is useful when the relationships themselves are central to queries: "friends of friends", dependency paths, fraud rings, recommendations, network topology or access relationships.

A graph model can make traversals more natural than repeated joins across many relationship tables. The trade-off is that graph technology adds another operational model and is not automatically ideal for simple order lookup or bulk object storage. Use it when relationship traversal is a frequent, important part of the workload.

## Search Indexes

A **search engine** builds an index optimized for text retrieval, ranking, filters and facets. It can tokenize text, score relevance and return matching documents quickly. It is not normally the authoritative source for orders, payments or inventory.

A common architecture writes a change to the primary database and then updates the search index through an event or change-data-capture process. The index may lag behind the source of truth. That means a product could appear in search briefly after it has become unavailable. The checkout path must re-check authoritative inventory rather than trusting the search result.

Search systems have their own refresh, mapping, analyzer, ranking and reindexing behavior. Plan how to rebuild the index from source data when it becomes corrupt or needs a new mapping.

## Object Storage

**Object storage** stores complete objects, typically files or large unstructured payloads, addressed by object keys and accompanied by metadata. It is a natural fit for product images, medical scans, documents, video, backups and data-lake files.

The application database should store the business metadata and object reference: owner, media type, size, checksum, access policy and object key. The object store holds the bytes. This avoids placing large blobs in a transactional row when a dedicated object service better fits upload, download, lifecycle and large-object needs.

Object storage is not a replacement for transactional row updates or arbitrary relational joins. Design access control, encryption, versioning, retention and deletion across both metadata and bytes. An unguessable object key alone is not authorization.

## Time-Series Storage

A **time-series database** is optimized for timestamped measurements such as device temperature, CPU use, application latency or vehicle location. Workloads often append data continuously and query over time windows, downsampling, retention and aggregates.

A useful model includes measurement time, series identity or tags, field values and units. Decide the sampling frequency, late-arriving event behavior, retention period and aggregation precision. A time-series store can reduce the cost of common time-window queries, but it is not necessarily the right place for a customer's profile or current order state.

## Worked Example: Marketplace Storage Map

Consider a marketplace with these data sets:

| Data | Main operations | Reasonable starting store | Important caveat |
|---|---|---|---|
| Orders and order lines | Create, read by ID, list by buyer, update lifecycle | Relational database | Transactions and constraints protect order facts |
| Cart session | Read/update by customer key, expire idle carts | Key-value store or relational table | Decide persistence and recovery requirements |
| Product catalogue | Read product detail and structured attributes | Relational or document database | Query shape and attribute variability matter |
| Product search | Full-text, relevance, facets | Search index | Rebuild from catalogue source; verify stock at checkout |
| Product images | Upload/download large files | Object storage | Database stores metadata and object reference |
| Device metrics | Append timestamped values, aggregate by window | Time-series or analytical store | Control cardinality, retention and aggregation loss |
| Recommendation graph | Traverse related products/users | Graph store when traversal is central | Additional system is justified only by workload |

A practical first architecture might use one relational database for orders and product ownership, object storage for images, and a search index derived from the catalogue. A key-value store can be introduced for cart sessions if measured latency or access characteristics justify it. Do not introduce every store family in the table simply because it exists.

## Choosing Among Embedding and Referencing

In a document database, store together the information commonly read together when it is bounded and does not change independently too often. Use references when the related information is large, unbounded, independently queried or frequently updated.

In relational design, normalized tables and joins are the default mechanism for relationships. A read model or snapshot may duplicate fields for a known high-volume query, but it should be treated as derived or historical data with a refresh strategy.

## Practical Activity: Storage-Selection Matrix

Choose stores for a marketplace containing customers, orders, carts, text search, images, shipment events and device metrics. For every dataset, write at least two access patterns, consistency needs, data volume and retention. Select the primary store and one rejected alternative. Explain the cost of operating an extra store, including monitoring, backups, security, failure recovery and data synchronization.

**Expected artefact:** a storage decision matrix and one-page architecture sketch. Make clear which system owns each authoritative fact and which stores contain derived copies.

## Common Mistakes and Misconceptions

- **Choosing NoSQL just for scale:** "NoSQL" covers very different models and trade-offs. Identify actual query, consistency and operational needs first.
- **Treating the search index as truth:** indexes may be delayed or rebuilt. Re-check critical facts in the authoritative store.
- **Using object storage for transactions:** object stores handle objects and metadata, not arbitrary relational constraints across order rows.
- **Embedding unbounded arrays:** document size and update costs can grow without control. Use separate records or references for growing collections.
- **Adding a store for every feature:** each store adds skills, backups, monitoring, security and recovery work. Start simple.
- **Confusing wide-column with columnar analytics:** the two designs optimize different workloads.

## Knowledge Check

1. Why is a relational database a reasonable default for orders?
2. When is embedding related data useful in a document model?
3. Why should checkout verify inventory outside the search index?
4. What makes a Cassandra-style table query-oriented?
5. Which store family fits large images and why?
6. Why is a graph database not automatically the best store for every relationship?

**Answer guidance:** Orders need relationships, constraints and transaction boundaries. Embedding is helpful for bounded data commonly read together. Search indexes can lag and are derived. Wide-column layouts are planned around partition keys and query shapes. Object storage is designed for file-like objects. Graph stores are valuable when traversal is central enough to justify the additional system.

## Assessment and Expected Learning Outcome

You should be able to describe the access patterns before selecting a database, name the primary correctness requirement, and justify the chosen family. A good answer includes at least one rejected alternative and the operational cost of adding another store.

## Glossary

- **Access pattern:** A common way an application reads or writes data.
- **Relational database:** A database organizing records into related tables.
- **Document database:** A database storing structured documents, often with nested fields.
- **Key-value store:** A store that retrieves values primarily by keys.
- **Wide-column store:** A distributed database model organized by partitions and clustering columns.
- **Graph database:** A database that represents entities and relationships as graph structures.
- **Search index:** A derived structure optimized for text and relevance queries.
- **Object storage:** Storage for whole files or objects identified by keys.
- **Time-series database:** A store optimized for timestamped measurements.
- **Polyglot persistence:** Using more than one data-store model in one system.

## Further Reading

- MongoDB — Data Modeling: https://www.mongodb.com/docs/manual/data-modeling/
- Apache Cassandra — Logical Data Modeling: https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/data-modeling_logical.html
- Redis — Data Types: https://redis.io/docs/latest/develop/data-types/
- Neo4j — Graph Database Concepts: https://neo4j.com/docs/getting-started/graph-database/
- Amazon S3 — What Is Object Storage: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html

## Topic-Specific Visual

![Choose the Right Data Store for the Access Pattern: requirements fan out to relational, document, key-value, wide-column, graph, search, object and time-series storage options.](../assets/svg/02-choose-the-right-data-store-for-the-access-pattern.svg)

**Figure 6.2:** Store selection follows access patterns and correctness constraints rather than technology fashion.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
