---
lesson_id: DBMS-CH01-L05
title: "A Tour of Database Types"
chapter_id: DBMS-CH01
course_id: DBMS
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 5
tags: "database-types,relational,document,key-value,graph,nosql,data-modeling"
---

# A Tour of Database Types

## Why this matters

Imagine four teams building four different applications.

One team runs a shop. It needs customers, products, orders, payments and accurate totals. Another team builds a travel application. Each trip may contain a different collection of details: passengers, stops, preferences, luggage and optional services. A third team needs to remember temporary login sessions and shopping-cart contents. A fourth team builds a recommendation service that must explore how people, books, authors and topics are connected.

All four teams need databases, but they do not necessarily need to organise their information in the same way.

A database's **data model** is the way it represents information and the relationships between pieces of information. The model influences how developers create records, connect related records and ask questions of the data.

This lesson introduces four common database families:

- Relational databases, which organise data into tables.
- Document databases, which organise data into flexible, structured documents.
- Key-value databases, which retrieve a value using a known key.
- Graph databases, which represent entities and their connections directly.

These are not four levels of quality. One is not automatically faster, newer or more powerful than the others. The useful question is: **Which model makes the important operations of this application clear, safe and manageable?**

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a data model is and why different applications may need different models.
- Describe tables, rows, columns, keys and relationships in a relational database.
- Explain documents, collections, nested fields and flexible schemas.
- Describe the key-value model and recognise common uses such as sessions and caches.
- Explain nodes, relationships and properties in a graph database.
- Compare the four families using the same small business example.
- Choose a sensible starting model by examining data shape, relationships, access patterns and consistency requirements.
- Explain why SQL versus NoSQL is not a complete or reliable way to choose a database.

## Prerequisites

You should have completed the first four lessons in this chapter or understand their introductory ideas:

- A database is organised information.
- A DBMS manages that information.
- Normalisation reduces avoidable repetition and update problems.
- Transactions group related changes, and indexes help locate information.

No SQL, programming language or database installation is required for this lesson.

## What is a data model?

Suppose you are organising a school library. You have books, members, loans and authors. You could write all the information in one notebook, create separate sheets for each type of record, put every member's borrowing history into one document, or draw a network of people and books connected by relationships.

Each arrangement describes the same real-world situation, but it makes different tasks easier or harder.

A data model is the plan behind that arrangement. It answers questions such as:

- What are the main things we need to store?
- What information belongs to each thing?
- How are those things connected?
- Which questions must the database answer frequently?
- Which rules must always remain true?

A model is not just a storage format. It shapes the way the application works with information.

## The four database families at a glance

![Four common database models: relational tables, documents, key-value pairs and graph relationships.](./05-database-family-models.svg)

### Relational databases: information in tables

A **relational database** stores information in tables. A table is made of columns and rows.

Think of a school register. The columns might be student ID, student name and class. Each row describes one student. A second table could describe classes, and another could connect students to the classes they attend.

A table's **column** describes one kind of information. A **row** is one record. A **primary key** identifies a row uniquely. A **foreign key** is a value that refers to a key in another table, allowing the database to represent a relationship.

For example:

| customer_id | customer_name | city |
|---:|---|---|
| 101 | Amina | Srinagar |
| 102 | Bilal | Jammu |
| 103 | Sara | Anantnag |

A second table can store orders:

| order_id | customer_id | order_date |
|---:|---:|---|
| 5001 | 101 | 2026-12-10 |
| 5002 | 102 | 2026-12-11 |
| 5003 | 101 | 2026-12-12 |

Notice that customer 101 appears in the orders table without repeating the customer's name and city. The customer_id value connects the order to the customer record.

A relational database can use a **JOIN** to combine related rows when an application needs information from both tables. A join is a query operation that matches records according to a relationship or another condition.

SQL (Structured Query Language) is the language most commonly associated with relational database systems. It is used to define tables, insert and change data, retrieve rows and manage many database operations. PostgreSQL, MySQL, SQLite, Microsoft SQL Server and Oracle Database are examples of relational or SQL database systems.

**Where this model is useful**

Relational databases are a strong starting point when information has clear entities and relationships, when rules need to be enforced, and when many questions combine information from several tables.

Typical examples include:

- Banking and payment records.
- Orders, invoices and inventory.
- Student enrolment and examination results.
- Hospital appointments and billing.
- Business systems that need dependable reports and structured queries.

**What should you consider?**

The structure needs to be designed. You decide the tables, columns, data types, keys and constraints. This requires care, but it also makes the expected shape of the information clear.

When a screen needs information from several related tables, the query may need joins. That is not automatically a disadvantage: joins are a normal and powerful part of the relational model. A well-designed relational database can represent complex relationships without repeating the same facts in every row.

### Document databases: information in flexible documents

A **document database** stores records as documents. A document is a structured collection of field-and-value pairs. It often resembles a JSON object, and a document may contain nested documents or lists.

Imagine a travel booking. One booking may have two passengers and one hotel; another may have four passengers, two hotels and several special requests. A document can keep information that is naturally read together in one structured record.

A simplified JSON-like document might look like this:

~~~json
{
  "booking_id": "B-204",
  "customer": {
    "name": "Amina",
    "city": "Srinagar"
  },
  "passengers": [
    { "name": "Amina", "seat": "12A" },
    { "name": "Bilal", "seat": "12B" }
  ],
  "preferences": {
    "meal": "vegetarian",
    "notification": true
  }
}
~~~

The document contains ordinary fields, an embedded customer object, an array of passengers and a nested preferences object.

A group of related documents is commonly called a **collection**. In MongoDB, for example, documents are stored as BSON, a binary representation of JSON that supports additional data types. Documents in a collection can have different fields, although a system can also use validation rules to enforce a chosen structure.

**Where this model is useful**

A document model can be convenient when:

- Records have naturally nested information.
- Different records may have different optional fields.
- The application usually reads or changes a whole object together.
- The data structure evolves as application features change.
- A product catalogue contains different kinds of products with different attributes.

For example, a laptop product may have processor, memory and screen fields, while a book product has author, publisher and page-count fields. Both can be represented as product documents, even though their details differ.

**What should you consider?**

Flexible documents do not mean that design is unnecessary. You still need to decide which information belongs together, which fields are required, how documents refer to one another and how frequently changing information is updated.

If the same customer address is copied into many order documents, changing that address may require many updates. Embedding everything can also make documents large or awkward to maintain. Sometimes a reference to another document is a better choice.

A document database can support relationships and transactions; it is not correct to assume that document databases cannot connect records or cannot provide ACID transactions. The precise features and limits depend on the product.

### Key-value databases: look up a value by its key

A **key-value store** organises information as pairs:

- A key identifies an item.
- A value is the information associated with that key.

Think of a labelled cupboard. If you know the label, you can go directly to the corresponding box. You do not need to search through every other box.

For a web application, a key might identify a user's temporary session:

~~~text
Key: session:user-1042
Value: {"user_id": 1042, "role": "customer"}
~~~

Another key might identify a shopping cart:

~~~text
Key: cart:user-1042
Value: {"book": 2, "pen": 1, "notebook": 3}
~~~

The application already knows the key, so it can request the corresponding value. The database does not need to perform a complex search across many unrelated records to locate that item.

Redis is a well-known example of a key-oriented data store. It provides several native data types, including strings, hashes, lists, sets, sorted sets and streams. Therefore, it is more capable than a simple dictionary that stores only plain text values.

**Where this model is useful**

Key-value systems are often considered for:

- Temporary login sessions.
- Caching frequently requested results.
- Shopping-cart state.
- Counters and rate-limiting information.
- Simple preferences or settings addressed by a known identifier.

For instance, an application may keep a frequently requested product summary in a cache. When the product page is requested, the application checks the cache first. If the cached value exists and is still acceptable, the application can use it rather than repeating an expensive request to the main database.

**What should you consider?**

A simple key-value lookup is convenient, but it is not the best model for every question. When the application does not know the key and needs to search many records by several attributes, it may need additional indexes, structured data types or another database.

You must also decide how long information should remain available, how it is refreshed and what happens when a cache entry disappears. A cache is often a supporting copy of data, not the only permanent record of a payment or order.

### Graph databases: make relationships first-class

A **graph database** represents information using entities and the connections between them.

A **node** represents an entity, such as a person, book, company or city. A **relationship** describes a connection between two nodes, such as follows, wrote, lives in or purchased. A **property** is a detail attached to a node or relationship, such as a person's name or the date of a purchase.

Imagine a library:

- A person reads a book.
- A person follows an author.
- An author writes a book.
- A book belongs to a subject category.

These connections can be represented directly:

~~~text
(Amina:Person) --READS--> (Database Systems:Book)

(Amina:Person) --FOLLOWS--> (Ravi:Author)

(Ravi:Author) --WROTE--> (Database Systems:Book)

(Database Systems:Book) --IN_CATEGORY--> (Computer Science:Category)
~~~

A graph database is particularly useful when questions require following many connections. For example:

- Which books have been read by people who follow the same author as Amina?
- Which customers are connected through shared devices or payment addresses?
- Which products are linked through common purchases?
- Which roads connect two locations through several intermediate cities?

In a relational database, these questions can also be represented using tables and joins. A graph database makes the connections explicit and can make relationship traversal a natural way to express the query.

Neo4j is an example of a property-graph database. Its model uses nodes, relationships and properties; relationships have a type and direction.

**Where this model is useful**

Graph databases are worth considering for:

- Social networks and follower relationships.
- Recommendation systems based on connections.
- Fraud investigation where accounts, devices and addresses link together.
- Knowledge graphs.
- Network and dependency analysis.

**What should you consider?**

A graph database is not automatically the best choice whenever an application contains relationships. Almost every useful database contains relationships in some form.

The advantage becomes more important when the questions repeatedly explore paths and connections across many entities. If most operations are simple updates and reports over structured business records, a relational database may be easier to design and operate.

## Compare the four models using one shop

Suppose we are building an online bookstore. The shop has customers, books, orders, shopping carts and recommendations.

The same application can use each model for a different kind of task.

| Requirement | Possible model | Reason |
|---|---|---|
| Permanent customers, payments and orders | Relational | Structured records, constraints and related transactions |
| A book page with optional descriptions, editions and metadata | Document | Nested information and optional fields |
| A temporary shopping cart identified by customer | Key-value | Fast access using a known customer key |
| Discover books connected by authors, topics and reading patterns | Graph | Queries explore relationships between entities |

This table is an example of possible design, not a rule that every bookstore must use four databases.

A single relational database may handle the entire first version very well. A document database might be introduced later if a particular part of the application benefits from its data model. A key-value store may be added as a cache. A graph database may be useful if relationship-based recommendations become central to the product.

Each extra database introduces operational work: backups, monitoring, access control, deployment, data movement and failure handling. Do not add database products simply because they are popular.

## SQL and NoSQL: what the labels really mean

You will often see database systems grouped into two broad labels:

- **SQL databases** usually refers to relational systems that use SQL as a major query language.
- **NoSQL databases** is a broad label often used for non-relational database families, including document, key-value and graph systems.

The label NoSQL can be misleading. It does not mean a system has no query language, cannot be queried or has no structure. It also does not mean that every NoSQL product works in the same way.

A more useful distinction is to ask how the system models information, which queries it supports, what consistency and transaction guarantees it provides, and how it is operated.

The boundary is not absolute. Modern relational databases can support JSON and other non-tabular features. Some non-relational systems support transactions and schema validation. A product can support multiple models or combine features from different families.

For that reason, do not choose a database only because someone says SQL is old or NoSQL is newer. Those slogans hide the actual design requirements.

## A practical method for choosing a database

Before selecting a product, work through these questions.

### Identify the information

List the main entities or records. For a bookstore, these may be customers, books, orders, payments, authors and reviews.

Write down the important fields for each one. Decide which values must be unique, which may be missing and which must follow rules.

### Understand the relationships

Ask whether the important relationships are simple references, nested parts of one record or networks of connections.

A customer's orders can be represented through a customer identifier and an orders table. A booking's passengers may be embedded in a document if they are usually loaded and changed together. A recommendation query may need to walk several relationship types.

### Write down the queries

Do not select a database before knowing what the application needs to ask.

Write a few realistic questions:

- Find the last ten orders for one customer.
- Find all products in a category.
- Load one customer's shopping cart.
- Find books written by authors followed by a given reader.
- Calculate monthly sales.

The answers reveal the access patterns: how the application reads and changes data.

### Consider correctness and transactions

Ask what must happen together. A payment and the corresponding order update may need to be atomic. A cached page view counter may have a different consistency requirement.

Check the actual transaction, isolation and durability guarantees of the particular product and configuration. Do not infer them from the database family name.

### Consider operations and cost

A database must be operated, not just selected. Consider:

- Backup and restore tools.
- Monitoring and troubleshooting.
- Security and role management.
- Hosting and infrastructure costs.
- Developer skills and available libraries.
- Data migration and portability.
- Expected growth and scaling needs.

### Test a representative workload

Create a small realistic dataset and run the queries the application actually needs. Measure response times, write behaviour, storage use and operational complexity.

A benchmark that uses only a tiny table or one artificial query is not enough to prove that a database will suit a real application.

## A worked decision

A student wants to build a website for a small coaching centre. It needs student records, courses, fee payments, attendance and a simple announcement page.

A reasonable first design is a relational database:

- Students have unique student IDs.
- Courses have unique course IDs.
- Enrolments connect students to courses.
- Payments refer to students and record amounts and dates.
- Attendance records connect students, courses and dates.

Why choose this first? The information is structured, the relationships matter, and fee payments need careful transaction handling. The relational model and foreign keys provide a direct way to express these rules.

Now imagine the centre adds a temporary login session cache. A key-value store may help, but it is optional. The original relational database can still remain the source of truth for students, courses and payments.

If the centre later wants recommendations such as “students who studied with this instructor also enrolled in these courses,” a graph database might be evaluated. It is not necessary merely because the word recommendation appears.

The correct design is the simplest one that reliably supports the real requirements.

## Practical exercise: choose a model for four applications

For each scenario, choose a likely starting model and explain why. There may be more than one defensible answer; your explanation matters more than memorising a label.

1. A bank needs customer accounts, transfers, balances and audit records.
2. A travel application stores bookings with optional passenger and preference details.
3. An online store needs to retrieve a temporary shopping cart using a customer ID.
4. A social application explores people, friendships, follows and mutual connections.

For each case, write:

- The main things being stored.
- The questions the application asks most often.
- The relationships that matter.
- The model you would investigate first.
- One limitation or operational concern you would test.

### Answer guidance

1. **Banking:** A relational database is a strong starting point because accounts, transfers and balances have structured relationships and correctness requirements. Verify transaction guarantees, security and recovery.
2. **Travel bookings:** A document model may be convenient for nested passenger and preference information. A relational model may also be suitable, especially when bookings connect to inventory, payments and shared entities.
3. **Shopping cart:** A key-value store can fit because the application knows the customer or cart key and wants the corresponding state. Decide how expiration, persistence and recovery should work.
4. **Social connections:** A graph database is worth evaluating because many questions traverse relationships. A relational design can still be appropriate for some applications and workloads.

## Common mistakes

- Assuming one database family is always the fastest.
- Thinking document databases cannot have schemas or transactions.
- Treating a key-value store as a permanent source of truth for every business record.
- Assuming every relationship requires a graph database.
- Believing NoSQL means no query language or no structure.
- Comparing database families without considering the actual product and its configuration.
- Ignoring backups, monitoring, security and operational costs.
- Using several database products when one well-designed database would be sufficient.

## Summary

A data model describes how a database organises information and relationships.

Relational databases organise information into tables and use keys and joins to connect records. Document databases store structured, often nested documents. Key-value systems retrieve a value by a known key and may provide richer data types. Graph databases represent entities as nodes and connections as relationships.

Each model makes different operations natural. None is universally best. Start with the information, relationships, queries and correctness requirements. Then compare products, operational costs and measured behaviour. The simplest database that reliably supports the real workload is often the best starting point.

## Key terminology

- **Data model:** A plan for how information and relationships are represented.
- **Relational database:** A database that organises information into tables with rows and columns.
- **Table:** A named collection of rows with defined columns.
- **Row:** One record in a table.
- **Column:** One named attribute in a table.
- **Primary key:** A column or set of columns that uniquely identifies a row.
- **Foreign key:** A value that refers to a key in another table or the same table.
- **Join:** A query operation that combines related rows according to a condition.
- **Document database:** A database that stores records as structured documents, often with nested fields and arrays.
- **Collection:** A group of documents in a document database.
- **Key-value store:** A data store where a key is used to retrieve an associated value.
- **Graph database:** A database that models entities as nodes and their connections as relationships.
- **Node:** An entity represented in a graph.
- **Relationship:** A typed connection between graph nodes.
- **Property:** A named value attached to a node or relationship.
- **Access pattern:** The way an application commonly reads and changes data.

## Knowledge assessment

1. What is a data model?
2. What is the difference between a row and a column in a relational table?
3. How do primary keys and foreign keys help represent relationships?
4. What is a document, and why might nested fields be useful?
5. What makes a key-value lookup different from a query that searches many records by attributes?
6. What are nodes, relationships and properties in a graph database?
7. Why might a graph model be useful for recommendation or fraud-investigation questions?
8. Does NoSQL mean that a system has no query language or no structure? Explain.
9. Why is it inaccurate to say that all document databases cannot support transactions?
10. What information should you collect before choosing a database product?

## Further reading

- PostgreSQL official tutorial — relational database concepts and SQL: https://www.postgresql.org/docs/current/tutorial.html
- MongoDB manual — documents and document structure: https://www.mongodb.com/docs/manual/core/document/
- MongoDB manual — data modelling, embedding and references: https://www.mongodb.com/docs/manual/data-modeling/
- Redis documentation — supported data types: https://redis.io/docs/latest/manual/data-types/
- Neo4j Getting Started — graph database concepts: https://neo4j.com/docs/getting-started/graph-database/
- Neo4j Getting Started — graph data modelling: https://neo4j.com/docs/getting-started/data-modeling/
- Silberschatz, Korth and Sudarshan, Database System Concepts — data models and database architecture.
