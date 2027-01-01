---
lesson_id: DBMS-CH10-L03
title: "NoSQL Families and When They Fit"
chapter_id: DBMS-CH10
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 3
---

# NoSQL Families and When They Fit

## Why this lesson matters

A shopping application may store orders, product descriptions, login sessions and product recommendations. Those pieces of information do not all have the same shape or the same access pattern.

An order needs reliable relationships between customers, order lines, stock and payment status. A short-lived login session is often retrieved by a single session key. A product catalogue may contain different attributes for different product categories. A recommendation engine may need to explore connections between customers, products and other customers with similar interests.

A relational database can represent all of these things. Other database models can make particular access patterns simpler or more efficient. The key is to understand the problem before choosing the technology.

**NoSQL** is a broad name commonly used for several non-relational database families. It does not mean “no SQL”, “no structure” or “no transactions”. Some NoSQL systems support SQL-like query languages, transactions, schemas or strong consistency. Their capabilities vary by product.

This lesson introduces key-value, document and graph databases, compares them with relational systems, and gives you a practical method for deciding when each model fits.

## Learning objectives

By the end of this lesson, you should be able to:

- Describe key-value, document and graph data models.
- Map a read or write pattern to an appropriate database model.
- Explain embedding, referencing and denormalisation in document data.
- Explain nodes, edges and properties in a graph.
- Compare consistency, transactions, query flexibility and operational complexity.
- Recognise when relational tables and constraints remain the stronger choice.
- Recommend a design and state the trade-off behind it.

## Prerequisites and terminology

You should understand tables, primary and foreign keys, transactions, indexes and basic OLTP/OLAP workloads.

| Term | Plain meaning |
|---|---|
| NoSQL | A broad term for database families that do not rely solely on the traditional relational-table model. |
| Key-value store | A database that retrieves a value using a unique key. |
| Document database | A database that stores structured records as documents, commonly JSON-like objects. |
| Graph database | A database that represents entities and their connections explicitly as nodes and edges. |
| Schema | The structure and rules that describe how data is organised. |
| Flexible schema | A design that permits records to have different fields or shapes, within whatever rules the application or database enforces. |
| Denormalisation | Storing some duplicated or combined data to make a particular read pattern simpler or faster. |
| Embedding | Storing related data inside the same document or aggregate. |
| Referencing | Storing an identifier that points to data held elsewhere. |
| Traversal | Following relationships from one graph node to another. |
| Consistency | A guarantee about when a read can observe a completed write; the exact guarantee depends on the system and configuration. |
| Partitioning / sharding | Dividing data into pieces, often to distribute storage or work. |

## Start with the access pattern

Before selecting a database, write down the application's questions.

Ask:

1. What information is stored?
2. What is the most frequent read?
3. What is the most frequent write?
4. Which records must be changed together?
5. Which relationships must be followed?
6. How much data is expected, and how quickly will it grow?
7. What consistency and transaction guarantees are required?
8. How will the team back up, monitor, secure and operate the system?

A data model should make important operations natural and safe. Choosing a database because it is popular or because one benchmark looks impressive is not a reliable design method.

## Key-value databases

A key-value database stores a value under a unique key. You can think of it like a labelled locker: knowing the locker number lets you retrieve the item inside.

A simple model looks like this:

```text
Key                         Value
------------------------------------------------
session:8af2                 {user: 204, expires: ...}
cart:customer-204            {items: [...], updated: ...}
rate-limit:login:ip-17       12
```

The key is used to locate the value. Depending on the database, the value may be a string, number, binary object, serialized structure, or another supported type.

### Typical operations

A Redis-style command sequence illustrates the basic pattern:

```text
SET session:8af2 "{\"user_id\":204,\"role\":\"customer\"}"
GET session:8af2
DEL session:8af2
```

The exact value format is an application choice. Many key-value stores also support expiration:

```text
SET session:8af2 "{\"user_id\":204}" EX 1800
TTL session:8af2
```

The expiration option in this example is Redis command syntax: the stored key is configured to expire after 1,800 seconds. Other databases use different commands and policies.

### Where key-value fits

- Login sessions retrieved by session identifier.
- Cache entries addressed by a known key.
- Temporary verification codes with expiry.
- Shopping-cart state when the application retrieves a cart as one unit.
- Counters or simple rate-limit state, when the database provides suitable atomic operations.

### Important limitations

A simple key-value lookup does not automatically provide rich queries such as “find all sessions belonging to customers in the North region”. Some products add secondary indexes, data structures and query capabilities, but these are product-specific. If your application needs many ad hoc filters and joins across the stored fields, a pure key-value model may become awkward.

Do not store critical long-term business data in a cache merely because a cache is fast. Consider persistence, replication, eviction, backup and recovery guarantees. A cache may legitimately lose entries and still be useful; an order ledger usually cannot.

## Document databases

A document database stores records as documents. A document commonly resembles a JSON object, with nested objects and arrays.

For example, one product document could look like this:

```json
{
  "_id": "product-501",
  "name": "Wireless Headphones",
  "category": "electronics",
  "price": 3499,
  "attributes": {
    "bluetooth": true,
    "battery_hours": 30,
    "colour": "black"
  },
  "tags": ["audio", "wireless", "travel"]
}
```

Another product may have a different set of attributes:

```json
{
  "_id": "product-502",
  "name": "Cotton Shirt",
  "category": "clothing",
  "price": 899,
  "attributes": {
    "size": "M",
    "fabric": "cotton",
    "fit": "regular"
  },
  "tags": ["clothing", "summer"]
}
```

Both documents describe products, but their category-specific attributes differ. This flexibility can be useful when the shape of records naturally varies.

### Reading and writing documents

The following examples use MongoDB's `mongosh` style. They are not SQL and should be run in a MongoDB shell connected to a suitable database.

```javascript
db.products.insertOne({
  _id: "product-501",
  name: "Wireless Headphones",
  category: "electronics",
  price: 3499,
  attributes: {
    bluetooth: true,
    battery_hours: 30,
    colour: "black"
  },
  tags: ["audio", "wireless", "travel"]
});
```

Find products in one category below a price:

```javascript
db.products.find(
  {
    category: "electronics",
    price: { $lt: 5000 }
  },
  {
    name: 1,
    price: 1,
    category: 1,
    _id: 0
  }
);
```

Update one product's price:

```javascript
db.products.updateOne(
  { _id: "product-501" },
  { $set: { price: 3299 } }
);
```

A document model does not mean “no schema”. The database may enforce validation rules, and the application must still define required fields, types, allowed values and version changes. Flexible documents without governance can drift into inconsistent structures that are difficult to query.

### Embedding related data

Suppose an order contains a small list of order lines. If the application usually retrieves the order together with all its lines, embedding may fit:

```json
{
  "_id": "order-9001",
  "customer_id": "customer-204",
  "status": "confirmed",
  "lines": [
    {
      "product_id": "product-501",
      "product_name": "Wireless Headphones",
      "quantity": 1,
      "unit_price": 3499
    },
    {
      "product_id": "product-502",
      "product_name": "Cotton Shirt",
      "quantity": 2,
      "unit_price": 899
    }
  ]
}
```

The order and its small line-item list are stored together. This can make a common order read simple and can allow a database to update the document atomically according to its document-level guarantees.

Notice that the line items copy the product name and unit price. That is deliberate historical information: if the catalogue price changes tomorrow, the old order should still show the price accepted at checkout. This is not an accidental duplication to be removed blindly.

### Referencing related data

If many records share a large or frequently changing object, embedding it everywhere may cause repeated updates. Instead, store an identifier:

```json
{
  "_id": "review-7001",
  "customer_id": "customer-204",
  "product_id": "product-501",
  "rating": 5,
  "comment": "Comfortable for long journeys."
}
```

The product details remain in the product collection. The application retrieves the product separately or uses the document database's supported join-like feature when appropriate.

### Embedding or referencing?

| Situation | Often consider |
|---|---|
| Child data is small and normally read with its parent | Embedding |
| Child data grows without a practical bound | Referencing |
| One object is shared by many parents | Referencing |
| A historical snapshot must not change with the current source | Embedding a deliberate snapshot |
| Related data needs independent lifecycle, permissions or queries | Referencing |
| A common read needs one self-contained aggregate | Embedding |

These are design signals, not rigid rules. Document size limits, atomic update boundaries, query patterns and product capabilities matter.

## Graph databases

A graph database makes relationships first-class parts of the model. It represents information using:

- **Nodes:** entities such as people, products, accounts or places.
- **Edges / relationships:** connections between nodes, such as follows, purchased, belongs to or transferred to.
- **Properties:** values attached to nodes or relationships, such as a person's name or the date of a purchase.

For example:

```text
(Customer A) --PURCHASED--> (Product X)
(Customer A) --FOLLOWS----> (Customer B)
(Customer B) --PURCHASED--> (Product Y)
(Product X)  --IN_CATEGORY-> (Audio)
```

The important part is not merely storing the entities. It is being able to follow the paths between them.

### A small graph query

The following uses Cypher, a query language used by Neo4j. The labels and relationship types are part of this example's model.

Create a few nodes and relationships:

```cypher
CREATE
  (a:Customer {customerId: "A", name: "Amina"}),
  (b:Customer {customerId: "B", name: "Bilal"}),
  (x:Product {productId: "X", name: "Headphones"}),
  (y:Product {productId: "Y", name: "Travel Bag"}),
  (a)-[:PURCHASED]->(x),
  (b)-[:PURCHASED]->(x),
  (b)-[:PURCHASED]->(y),
  (a)-[:FOLLOWS]->(b);
```

Find products purchased by customers that Amina follows:

```cypher
MATCH
  (a:Customer {customerId: "A"})-[:FOLLOWS]->(followed:Customer)
  -[:PURCHASED]->(p:Product)
RETURN DISTINCT p.name;
```

The query follows a path from Amina to a customer she follows, then from that customer to purchased products. It is a relationship traversal, not a conventional join across a fixed list of tables.

### Where graph databases fit

- Social networks and recommendation relationships.
- Fraud investigations that follow connections among accounts, devices and transactions.
- Knowledge graphs linking concepts, documents, people and organisations.
- Network topology and dependency relationships.
- Route and relationship exploration where paths matter.

A graph database is not automatically the best choice whenever data contains relationships. Relational databases represent relationships well through foreign keys and joins. Graph storage becomes especially attractive when multi-step, variable-length relationship traversal is central to the application and must be performed repeatedly.

## Relational databases remain important

Relational databases organise data into tables with defined columns, keys and constraints. They are especially useful when data integrity, transactions and well-defined relationships are central.

Consider an order system:

- Customers have stable identities.
- Orders belong to customers.
- Order lines refer to products.
- Stock must not become negative.
- Refunds and financial records need careful transaction rules.

A relational design can express these rules using foreign keys, unique constraints, CHECK constraints and transactions. Many relational systems also support JSON columns, full-text search, geospatial data and other capabilities. A relational database is not limited to rigid, simple tables.

### A practical comparison

| Model | Data shape | Natural access pattern | Typical strengths | Important trade-off |
|---|---|---|---|---|
| Relational | Tables and declared relationships | Joins, constraints, transactions | Integrity, flexible queries, mature transaction model | Some specialised access patterns need additional modelling or indexes |
| Key-value | Key mapped to value | Retrieve or change by known key | Simple, fast direct access; useful expiry and cache patterns | Rich querying may be limited or product-specific |
| Document | Nested documents | Retrieve and update a self-contained aggregate; filter document fields | Flexible record shape, natural nested structures | Cross-document relationships and consistency need deliberate design |
| Graph | Nodes, edges and properties | Follow relationships and paths | Relationship traversal and connected-data queries | Modelling, indexing and operational choices differ from table-oriented systems |

No row in this table says that one database is universally faster or more scalable. Performance and guarantees depend on the actual product, configuration, workload, data distribution and operating environment.

## Consistency and transactions: verify the actual guarantee

Do not assume that every NoSQL system is eventually consistent or that every relational system provides identical behaviour. Database products offer different consistency levels and transaction scopes.

Ask these questions before selecting a product:

- Does a read immediately after a successful write have to see that write?
- Can a transaction update multiple documents, keys or graph elements atomically?
- What happens when a network partition separates replicas?
- Can reads be served from replicas that are behind the latest write?
- What ordering guarantees exist for concurrent updates?
- How are conflicts detected and resolved?
- What durability guarantee applies after a successful acknowledgement?

For example, a session cache may tolerate a short delay or loss of a non-critical key. A bank transfer cannot simply accept a missing debit or duplicated credit. Choose guarantees based on the business rule, not on a general label such as SQL or NoSQL.

The CAP theorem is often mentioned in distributed database discussions. At a high level, during a network partition a distributed system must make trade-offs between giving a consistent response and remaining available for every request. CAP is not a simple menu where a database permanently chooses any two of three properties under all conditions. Normal operating conditions, replication protocols, quorum settings and consistency models need to be considered separately.

## Polyglot persistence: more than one database model

**Polyglot persistence** means using different data stores for different parts of an application when the benefits justify the added complexity.

A shopping platform might use:

- A relational database for customers, orders, inventory and payment state.
- A key-value store for short-lived sessions and cache entries.
- A document store for a catalogue with category-specific attributes.
- A graph database for a recommendation or relationship-exploration workload.

This does not mean every application needs four databases. Every additional store creates another system to secure, monitor, back up, update, recover and explain. Data must move between systems, and the application must handle partial failure.

Start with the simplest architecture that meets the requirements. Add a specialised store only when a measured access pattern or operational requirement justifies it.

## Worked design: choose storage for a shopping platform

Assume a platform needs to support these features:

1. Checkout must preserve stock and order correctness.
2. Sessions expire after a period of inactivity.
3. Product categories have different attributes.
4. Recommendations explore products purchased by similar customers.

A reasonable initial design is:

**Orders and stock — relational.** These are connected business records with important integrity constraints and transaction requirements.

**Sessions — key-value.** The application knows the session key and needs to retrieve or expire the associated value. The store's persistence and eviction settings must match the session's role.

**Product catalogue — relational or document.** A relational schema with optional attributes can work well when reporting, constraints and cross-category queries dominate. A document model can fit when category-specific attributes vary and the product aggregate is usually read together. Compare the actual queries before deciding.

**Recommendations — graph or analytical computation.** A graph model may fit when multi-hop relationships are the central query. A batch recommendation pipeline or relational approach may be more appropriate for simpler product similarity. The choice depends on relationship depth, freshness, scale and explainability requirements.

This design uses more than one model only where a clear access pattern supports it. It must also define which system owns each piece of truth and how updates are synchronised.

## Common mistakes and misconceptions

- **“NoSQL means no schema.”** Every useful system has structure and rules, even if some are enforced in the application.
- **“NoSQL is always faster.”** A direct key lookup may suit a key-value store, but joins, constraints, queries and workload shape can reverse a simplistic benchmark.
- **“Relational databases cannot store documents.”** Many relational systems support JSON and other specialised types.
- **“Embedding is always better than joins.”** Embedded data can grow, duplicate shared information and make independent updates difficult.
- **“A graph database is required for every relationship.”** Relational joins can handle many connected-data tasks very well.
- **“A cache is a permanent source of truth.”** Cache eviction, expiration, failure and recovery must be considered.
- **“All NoSQL databases are eventually consistent.”** Consistency guarantees vary by system and configuration.
- **“Using multiple databases is automatically a modern architecture.”** Each extra system adds operational and integration cost.

## Practical exercise: model four requirements

For each scenario, recommend a database model and justify one alternative you would not choose first.

**Scenario A — Session service:** The application retrieves session state using a known random session key. Sessions expire after 30 minutes. A session is normally loaded and saved as one unit.

**Scenario B — Variable product catalogue:** Electronics, clothing and furniture have different attributes. A product page usually retrieves all attributes for one product together, while the team needs to filter products by category and selected fields.

**Scenario C — Financial orders:** An order has several line items. Stock changes must be safe under concurrent checkouts, and payment and refund records must remain consistent.

**Scenario D — Fraud relationship investigation:** An investigator starts from an account and explores accounts sharing devices, addresses or unusual transaction relationships across several steps.

For every scenario, state:

1. The principal read and write patterns.
2. The model you recommend first.
3. The consistency and transaction guarantees you need.
4. One disadvantage of your choice.
5. What evidence would cause you to choose a different model.

### Exercise review guide

- A commonly suitable first option is a key-value store with expiry support, provided its persistence and recovery behaviour meet the session requirement.
- B may fit a document database, or a relational design with carefully modelled optional attributes. Index and query requirements decide.
- C is a strong relational use case because integrity, constraints and transactions are central.
- D may fit a graph model because the investigator repeatedly follows multi-step relationships. A relational model may still be suitable if the paths are shallow or the dataset and queries are modest.

Alternative answers can be valid when the reasoning is clear and the guarantees are checked against the chosen product.

## Knowledge check

1. What does a key-value database use to retrieve a stored value?
2. What is the difference between embedding and referencing in a document model?
3. What are nodes and edges in a graph database?
4. Why might an application use a relational database for orders but a key-value store for sessions?
5. Name two risks created by embedding an unbounded list inside a document.
6. Does a graph database make every relationship query faster than a relational join? Explain.
7. What does schema flexibility change, and what responsibilities remain?
8. Why must a team define which system owns the truth when it uses multiple databases?
9. A cache loses a key after restart. Is that necessarily a data-loss incident? Explain.
10. What questions should be asked about transaction and consistency guarantees before choosing a NoSQL product?

### Answers and reasoning

1. A unique key supplied by the application or client.
2. Embedding stores related data within the same document. Referencing stores an identifier that points to a separate record or document.
3. Nodes represent entities; edges represent relationships between those entities. Both may carry properties.
4. Orders need strong business integrity and coordinated transactions; sessions are often independent values retrieved by known keys and may benefit from expiry.
5. The document may grow beyond practical or supported limits, and updates may become large or expensive. Independent child access and updates can also become awkward.
6. No. Graph storage is useful when multi-hop traversal is central, but the product, indexes, data shape and query pattern determine performance.
7. It permits record shapes to vary more easily, but validation, required fields, versioning, query conventions and data quality still need governance.
8. Without a clear owner, systems can disagree about current values and updates can overwrite one another or arrive out of order.
9. Not necessarily. If the key was deliberately cached or temporary session state and the recovery design allows it, loss may be acceptable. If it was the only copy of critical business information, it is a serious design failure.
10. Ask what a successful write acknowledgement guarantees, what reads can observe, which operations are atomic, how replicas behave during failures, how conflicts are handled and what durability and recovery guarantees apply.

## Lesson summary

Key-value stores fit direct lookup by known key. Document stores fit records that naturally form nested aggregates and may have category-specific shapes. Graph databases fit workloads where following relationships and paths is central. Relational databases remain strong when joins, constraints and transaction integrity dominate.

Choose from the workload, data relationships and required guarantees. Define the source of truth, measure the trade-offs and keep the architecture no more complicated than the requirements justify.

## Key terminology recap

- **Key-value:** retrieve a value using a key.
- **Document:** store a structured nested record.
- **Graph:** model entities and relationships as nodes and edges.
- **Embedding:** store related data inside the parent document.
- **Referencing:** link to data stored separately.
- **Traversal:** follow relationships through a graph.
- **Polyglot persistence:** use more than one data-store model where justified.
- **Consistency:** the guarantee governing which writes a read can observe.

## Further reading

- MongoDB Manual — Documents: https://www.mongodb.com/docs/manual/core/document/
- Redis documentation — Data types: https://redis.io/docs/latest/develop/data-types/
- Neo4j Cypher Manual — Graph concepts: https://neo4j.com/docs/cypher-manual/current/
- PostgreSQL documentation — JSON Types: https://www.postgresql.org/docs/current/datatype-json.html
- Martin Kleppmann, *Designing Data-Intensive Applications* — data models, replication and consistency.
