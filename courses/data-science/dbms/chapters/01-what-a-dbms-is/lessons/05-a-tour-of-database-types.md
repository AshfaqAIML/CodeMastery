---
lesson_id: DBMS-CH01-L05
title: "A Tour of Database Types"
chapter_id: DBMS-CH01
course_id: DBMS
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 5
tags: "database-types,relational,document,key-value,graph,columnar,workloads"
---

# A Tour of Database Types

## Why this matters

A school, an online shop, a video service and a navigation application all store information. But they do not all organise or use that information in the same way.

A school may need clear relationships between students, courses, teachers and results. A shopping application may need fast access to a customer's shopping cart. A social network may need to explore connections between people. An analytics team may need to scan millions of sales records to compare monthly performance.

Different database systems are designed around different ways of organising and using information. This lesson introduces the major families so that you can recognise their strengths and ask sensible questions before choosing one.

The goal is not to memorise product names. The goal is to understand what shape the data has, what operations the application performs and which guarantees matter.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what is meant by a database family or data model.
- Describe relational, document, key-value and graph databases in beginner-friendly language.
- Recognise columnar and time-series systems as specialised approaches for particular workloads.
- Match a simple application requirement to a reasonable database family.
- Explain why database selection should be based on access patterns and operational needs rather than popularity.

## Prerequisites

You should understand the difference between a database and a DBMS from Lesson 1. You do not need to know SQL or any database product.

## What is a database family?

A **data model** is the way a database represents and organises information. A **database family** is a broad group of systems that use a similar model or are designed for a similar workload.

Think about storing books in a library. You could arrange them in a catalogue with named fields, place each book's full description on one record card, use a code that points directly to a shelf, or map connections between authors and books. Each arrangement makes some questions easier and others harder.

Database families make different trade-offs. There is no single family that is best for every application.

![A map of common database families and the kinds of information they organise.](./03-database-family-map.svg)

## Relational databases: tables and relationships

A **relational database** organises data into tables. A table has columns that describe properties and rows that represent individual records.

For example, a small school might use a Students table:

~~~text
Students
+------------+-----------+---------+
| student_id | name      | class   |
+------------+-----------+---------+
| 101        | Amina     | 10-A    |
| 102        | Bilal     | 10-B    |
| 103        | Hina      | 10-A    |
+------------+-----------+---------+
~~~

A separate Courses table can store course details. Another table can connect students to courses. This avoids placing every possible course column inside the Students table.

The tables are connected through keys. A **primary key** identifies a row. A **foreign key** refers to a row in another table. These relationships allow the database to represent facts once and connect them when needed.

Relational systems commonly use SQL to define tables and request data. They are widely used for applications that need clear structure, relationships, constraints and transactions.

Examples include PostgreSQL, MySQL, SQLite, MariaDB and Microsoft SQL Server.

**A relational database is a strong starting point when:**

- The data has clear entities and relationships.
- The application needs joins across related records.
- Rules such as unique identifiers and valid references matter.
- Multi-step changes must be handled as transactions.
- The structure can be described with a clear schema.

A **schema** is the description of the database structure: its tables, columns, data types, keys and constraints. A schema is not simply an obstacle to change; it makes the expected shape of the data explicit.

## Document databases: records that hold structured documents

A **document database** stores records as documents, commonly in a JSON-like format. A document can contain fields, nested objects and arrays.

For example, a product document might look like this:

~~~json
{
  "product_id": 101,
  "name": "Notebook",
  "price": 45.00,
  "details": {
    "pages": 200,
    "cover": "soft"
  },
  "tags": ["stationery", "school"]
}
~~~

This format keeps related details for one product together. It can be convenient when records have optional fields or when the application often retrieves a complete object as one unit.

MongoDB is a well-known document database.

Document databases still have schemas in the broader sense of rules and expectations, even when the system allows documents in one collection to have different shapes. Flexible structure does not mean that every document should be random. Applications still need validation, consistency and a plan for how fields evolve.

**A document database may fit when:**

- Records naturally form nested documents.
- The application usually reads or writes a whole document.
- Some records have optional or evolving attributes.
- The team understands the consistency and relationship trade-offs.

A document model is not automatically better for every JSON-shaped requirement. If many records must be connected and updated together, a relational model may be simpler and safer.

## Key-value databases: look up a value by a key

A **key-value database** stores pairs. Each key identifies a value. It is similar to a labelled locker: give the system the locker number, and it retrieves the contents.

For example:

~~~text
"session:8f31"  ->  {"user_id": 102, "expires": "18:30"}
"cart:102"      ->  {"items": [101, 205], "currency": "INR"}
"theme:102"     ->  "dark"
~~~

The application knows the key it wants. It does not necessarily need to ask complex questions about the internal structure of the stored value.

Redis is a well-known in-memory data platform often used for key-based access, caching, sessions, counters and other fast operational tasks. Capabilities differ between products, so the term key-value should not be treated as a promise that all systems offer identical commands or durability guarantees.

**A key-value system may fit when:**

- The application already knows the key for the value.
- Very frequent direct lookups are important.
- The data can be retrieved as a value rather than through many relational joins.
- The team has made a deliberate choice about expiry, persistence and recovery.

A key-value store is not a replacement for every database table. It may be excellent for a temporary session but a poor primary record for a complex order with customers, items, refunds and accounting rules.

## Graph databases: focus on relationships

A **graph database** represents information as nodes and relationships, sometimes called edges. Nodes represent things; relationships describe how those things connect.

Imagine a social network:

- Amina follows Bilal.
- Bilal follows Hina.
- Hina studies with Amina.

The relationships are important data, not just links hidden in separate columns. A graph database makes it natural to ask questions that explore several connections.

A graph may look like this:

~~~text
(Amina) --follows--> (Bilal)
(Bilal) --follows--> (Hina)
(Hina)  --studies-with--> (Amina)
~~~

Neo4j is a well-known graph database.

**A graph database may fit when:**

- Relationships are central to the problem.
- Queries traverse connections across several steps.
- The application asks questions such as mutual friends, dependency paths or connected devices.
- The graph structure is more natural than repeated joins for the important queries.

A graph database is not automatically the best choice just because the data has relationships. Relational databases also model relationships very well. The decision depends on the kinds of traversals and the system's operational requirements.

## Columnar databases: organise data for analytical scans

A traditional relational table is often discussed row by row. In a **row-oriented** layout, values belonging to a record are stored together or managed as a record unit. This is useful when an application frequently reads or changes complete records.

A **columnar database** stores or processes values by column. This can be efficient for analytical work that reads a few columns across very many rows.

Imagine a sales table with 20 columns and 10 million rows. A report may need only the sale_date and amount columns to calculate monthly revenue. A columnar system can focus on the relevant columns instead of bringing every field into the analytical operation.

Columnar systems are common in data warehouses and analytical platforms. Examples include ClickHouse and Snowflake. Some products are cloud services and some are database engines; compare their actual architecture and workload support rather than assuming all columnar products work identically.

**A columnar system may fit when:**

- The workload scans large volumes of records.
- Queries read a small subset of columns.
- Aggregation and reporting are more important than many small row updates.
- Compression and analytical execution are major concerns.

Columnar design is not a universal replacement for row-oriented transaction databases. A typical application may use a row-oriented operational database and send data to a separate analytical platform.

## Time-series databases: organise measurements over time

A **time-series database** is designed for data where the time of each measurement is central.

Examples include:

- Temperature recorded every minute.
- Website response times.
- Server CPU and memory measurements.
- Industrial machine sensor readings.
- Financial or market observations.

A time-series system commonly provides facilities for storing timestamps, querying time ranges, grouping by time intervals and managing data retention. Examples include InfluxDB and TimescaleDB. Some time-series products extend relational systems; others use different storage architectures.

Time-series is a workload-focused category rather than a completely separate alternative to all other database models. A relational system can store timestamped data too. A specialised system becomes useful when the volume and time-based query patterns justify it.

## Compare the families

| Family | Basic organisation | A good first question | Example systems |
|---|---|---|---|
| Relational | Tables connected by keys | Do I need reliable relationships, constraints and transactions? | PostgreSQL, MySQL, SQLite |
| Document | JSON-like documents | Do I often retrieve a complete nested record? | MongoDB |
| Key-value | Key and associated value | Do I know the key and need direct retrieval? | Redis |
| Graph | Nodes and relationships | Are multi-step relationships the central query? | Neo4j |
| Columnar / analytical | Values organised for column scans | Do I analyse large amounts of data across selected columns? | ClickHouse, Snowflake |
| Time-series | Timestamped observations | Are time ranges, intervals and measurement retention central? | InfluxDB, TimescaleDB |

These examples are starting points, not endorsements or exhaustive lists. A product may support more than one model or workload.

## A worked choice: the school application

Suppose a school builds an application with student enrolments, attendance, results and notifications.

Start by listing the important operations:

1. Register a student and assign a unique student ID.
2. Enrol that student in one or more courses.
3. Record attendance for a class session.
4. Store an official result.
5. Show a student's complete academic history.
6. Send a notification when a result is published.

A relational database is a sensible primary system because students, courses, enrolments, attendance and results have clear relationships. Constraints can prevent a result from referencing a student who does not exist. Transactions can group related changes, and SQL joins can assemble a student's history.

A key-value store might be added for short-lived login sessions or cached information. That does not mean every school record should be copied into the key-value system.

If the school later analyses many years of attendance and results, it may send data to a columnar analytical platform. A separate system is justified only when the reporting workload and scale make the added complexity worthwhile.

The choice comes from the work the application must do, not from a claim that one database family is newer or more fashionable.

## A practical database-selection checklist

Before selecting a database, answer these questions:

- **Data shape:** Is the data mainly tables, nested documents, direct key-value pairs, or a network of relationships?
- **Access pattern:** Do users retrieve individual records, join related information, traverse relationships or run large scans?
- **Consistency:** Which changes must be kept together? Which rules must always hold?
- **Concurrency:** How many users or services may change the same data?
- **Scale:** How large is the data now, and what growth is realistic?
- **Availability and recovery:** What happens if the service or a machine fails?
- **Security:** Which users and services may read or change each kind of information?
- **Operations:** Can the team run, monitor, back up and restore the system?
- **Cost:** What are the infrastructure, service, licensing and maintenance costs?

You do not need a complex distributed database for a small application simply because it may become popular. Start with the simplest system that meets the actual requirements, then change the design when evidence shows a real limitation.

## Practical exercise

Choose one of the following applications:

- An online shop.
- A social network.
- A school management system.
- A website performance monitoring service.

For your chosen application:

1. List five kinds of information it must store.
2. Identify the three most important operations users perform.
3. Choose a primary database family.
4. Explain why at least one alternative family is less suitable for the main workload.
5. Identify one specialised database that could be added later, if a real need appears.
6. Write down one risk that the database choice must address, such as consistency, backup, security or query performance.

### Answer guidance

An online shop is commonly a good starting fit for a relational database because customers, orders, products, payments and order items are connected and require constraints and transactions. A key-value store may support caching or sessions, but it should not be selected as the sole order ledger merely because direct lookup is fast. A columnar system may later support sales analytics. Other designs can be valid if their assumptions and trade-offs are explained.

## Common mistakes

- Assuming that NoSQL means there is no structure or schema.
- Treating all non-relational databases as one interchangeable family.
- Choosing a database because it is popular rather than because it fits the workload.
- Assuming a graph database is required whenever data has relationships.
- Confusing a columnar analytical platform with a general-purpose operational database.
- Assuming a key-value store is suitable for complex relational queries.
- Selecting several database products before the application has a proven need for them.
- Ignoring backup, access control, consistency and operating cost.

## Summary

Database families organise and retrieve information in different ways. Relational databases use tables and relationships; document databases store nested records; key-value systems retrieve values by keys; graph databases focus on relationships; columnar systems support analytical scans; and time-series systems focus on timestamped measurements.

No family is best for every application. Choose according to the shape of the data, the queries the application performs, the guarantees it needs and the team's ability to operate the system. A simple, well-understood choice is often better than a fashionable but unnecessary architecture.

## Key terminology

- **Data model:** The way a database represents and organises information.
- **Relational database:** A database that organises data into related tables.
- **Schema:** The described structure and rules of a database.
- **Document database:** A database that stores records as structured documents.
- **Key-value database:** A database that retrieves a value using its key.
- **Graph database:** A database that represents entities as nodes and their connections as relationships.
- **Columnar database:** A database or storage engine that organises data by columns for efficient analytical operations.
- **Time-series database:** A system designed for data whose timestamps and time-based access patterns are central.
- **OLTP:** Online transaction processing; operational work involving many small, current transactions.
- **OLAP:** Online analytical processing; analysis over larger sets of data.
- **Polyglot persistence:** Using more than one database technology in one system because different workloads have different needs.

## Knowledge assessment

1. What is a data model?
2. How does a relational database represent relationships between records?
3. What is one reason a document database may fit nested product information?
4. What kind of information is naturally represented by a key-value database?
5. Why can a graph database be useful for social-network queries?
6. Why are columnar systems often useful for analytics?
7. What makes time-series data different from an ordinary list of records?
8. Why is it inaccurate to say that relational databases cannot handle relationships?
9. Why might an application use a relational database and a key-value store together?
10. Name five questions you should answer before choosing a database family.

## Further reading

- PostgreSQL Documentation: https://www.postgresql.org/docs/current/
- MongoDB Manual: https://www.mongodb.com/docs/manual/
- Redis Documentation: https://redis.io/docs/latest/
- Neo4j Documentation: https://neo4j.com/docs/
- ClickHouse Documentation: https://clickhouse.com/docs/
- InfluxDB Documentation: https://docs.influxdata.com/
- Database System Concepts, by Abraham Silberschatz, Henry F. Korth and S. Sudarshan.

## Recorded learning objectives

- Explain the relational, document, key-value and graph database families.
- Recognise columnar and time-series systems as workload-specific approaches.
- Compare database families using data shape, access patterns and required guarantees.
- Justify a database choice for a practical application.

## Recorded key takeaways

- Database families reflect different data models and workloads.
- Relational databases remain a strong general-purpose choice for structured, connected data.
- Document, key-value and graph systems solve particular access and modelling problems.
- Columnar and time-series systems are useful for specialised analytical and time-based workloads.
- Select technology from requirements and evidence, not popularity.

## Recorded self-assessment

A learner is ready to continue when they can describe the relational, document, key-value and graph models, distinguish analytical and time-series workloads, and justify a database choice for a simple application without relying on product hype.
