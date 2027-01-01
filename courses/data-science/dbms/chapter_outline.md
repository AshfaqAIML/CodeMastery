# DBMS — Chapter Outline

 curriculum/dbms-22-chapters-visual-expansion
> Course ID `DBMS` · domain `data-science` · 22 chapters · 90 lessons (3 published; 41 completed manuscripts; 46 planned).
=======
> Course ID `DBMS` · domain `data-science` · 12 chapters · 47 lessons (3 published; 32 completed manuscripts; 12 planned).
 main
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

A beginner-to-professional pathway covering database foundations, storage, relational modelling, normalisation, query execution, indexing, transactions, recovery, shared access, database families, relational theory, architecture, integrity, advanced normal forms, programmability, concurrency, security, administration, distributed systems, migrations, a capstone and final assessment.
## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what a database management system does that files cannot: safe concurrent access, transactions and crash recovery.
- Design relational schemas: keys, relationships and normalisation applied to real requirements.
- Predict query behaviour: how the engine executes a query and what indexes actually do.
- Administer the basics that matter: users and permissions, backups, and the modern database families' trade-offs.

## Complete Chapter Index

### Chapter 1 — What a DBMS Is

- **Directory:** `chapters/01-what-a-dbms-is`
- **Purpose:** Define the DBMS by the guarantees it gives, preview its three famous levers — normalisation, transactions and indexing — and tour the database family tree.
- **Learning objectives:**
  - Explain the guarantees a database system adds over raw files.
  - Explain why structured, non-redundant design pays for itself at preview level.
  - Explain the transaction promise and its four guarantees at preview level.
  - Explain how indexes make lookups fast and what they cost at preview level.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** files vs database systems; concurrency and recovery; database families.
- **Lessons:**
  - 1. What a DBMS Is, and Why It Isn't Just a File *(completed)*
  - 2. Normalization *(published)*
  - 3. ACID and Transactions *(published)*
  - 4. Indexing *(published)*
  - 5. A Tour of Database Types *(completed)*
- **Practical work:** Learners attempt a multi-user update on a shared CSV and record the corruption, then repeat it on a real database.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain the guarantees a database system adds over raw files?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| How A Dbms Manages Data | 01-how-a-dbms-manages-data.svg | Existing original course diagram. |
| Database Family Models | 05-database-family-models.svg | Existing original course diagram. |

### Chapter 2 — How Databases Store Data

- **Directory:** `chapters/02-how-databases-store-data`
- **Purpose:** Open the storage engine: pages, records and the buffer pool — the machinery behind every query you will ever write.
- **Learning objectives:**
  - Explain the page model and why databases never read 'a row' from disk.
  - Explain record layout, headers and the cost of variable-length fields.
  - Connect CREATE TABLE to the files and pages it creates.
  - Explain how a database caches pages and why repeated reads are much faster.
- **Concepts:** pages and files; record layout; disk vs memory; buffering.
- **Lessons:**
  - 1. From Files to Pages *(completed)*
  - 2. Rows and Records on Disk *(completed)*
  - 3. How Tables Live on Disk *(completed)*
  - 4. The Buffer Pool, Gently *(completed)*
- **Practical work:** Learners compute how many rows fit on a page for a fixed schema and predict read counts for a scan.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What a DBMS Is)
- **Expected competencies:** Can you, in your own words and without notes, explain the page model and why databases never read 'a row' from disk?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Pages And Rows | 01-pages-and-rows.svg | Existing original course diagram. |
| Record Layout | 02-record-layout.svg | Existing original course diagram. |
| Table To Storage | 03-table-to-storage.svg | Existing original course diagram. |
| Buffer Pool Cache | 04-buffer-pool-cache.svg | Existing original course diagram. |

### Chapter 3 — Relational Modelling

- **Directory:** `chapters/03-relational-modelling`
- **Purpose:** Turn real-world requirements into honest schemas: entities, relationships, keys and diagrams that survive review.
- **Learning objectives:**
  - Extract things and connections from a written requirement.
  - Choose primary keys deliberately and connect tables with foreign keys.
  - Read and draw entity-relationship diagrams that others can use.
  - Get one-to-one, one-to-many and many-to-many right with join tables.
- **Concepts:** entities and relationships; primary and foreign keys; ER diagrams; cardinality.
- **Lessons:**
  - 1. Entities and Relationships *(completed)*
  - 2. Keys: Primary and Foreign *(completed)*
  - 3. ER Diagrams, Read and Drawn *(completed)*
  - 4. Cardinality in Practice *(completed)*
- **Practical work:** Learners model a real business brief (a clinic, a store, a school) and defend every table and key.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (How Databases Store Data)
- **Expected competencies:** Can you, in your own words and without notes, extract things and connections from a written requirement?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Training Centre Entities | 01-training-centre-entities.svg | Existing original course diagram. |
| Primary Foreign Keys | 02-primary-foreign-keys.svg | Existing original course diagram. |
| Training Centre Erd | 03-training-centre-erd.svg | Existing original course diagram. |
| Cardinality And Junction Table | 04-cardinality-and-junction-table.svg | Existing original course diagram. |

### Chapter 4 — Normalisation, Properly

- **Directory:** `chapters/04-normalisation-properly`
- **Purpose:** Take the published preview to working skill: the normal forms by example, and the deliberate decision to denormalise.
- **Learning objectives:**
  - Reproduce insert, update and delete anomalies in a redundant table.
  - Apply each normal form with everyday examples and clear rules.
  - Trade integrity for read speed on purpose, with the costs written down.
  - Verify the normalised design against the anomaly checklist.
- **Concepts:** redundancy and anomalies; 1NF to 3NF; denormalisation.
- **Lessons:**
  - 1. Why Redundancy Hurts *(completed)*
  - 2. First to Third Normal Form *(completed)*
  - 3. Denormalisation, Deliberately *(completed)*
  - 4. Anomalies You Now Avoid *(completed)*
- **Practical work:** Learners normalise a messy table through the forms step by step, then justify one deliberate denormalisation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Relational Modelling)
- **Expected competencies:** Can you, in your own words and without notes, reproduce insert, update and delete anomalies in a redundant table?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Redundancy Anomalies | 01-redundancy-anomalies.svg | Existing original course diagram. |
| Normal Forms Decomposition | 02-normal-forms-decomposition.svg | Existing original course diagram. |
| Denormalisation Decision Flow | 03-denormalisation-decision-flow.svg | Existing original course diagram. |
| Schema Audit Checklist | 04-schema-audit-checklist.svg | Existing original course diagram. |

### Chapter 5 — How Queries Execute

- **Directory:** `chapters/05-how-queries-execute`
- **Purpose:** Follow a query through the engine: parse, plan, execute — and read the plan the way professionals tune with.
- **Learning objectives:**
  - Follow one SQL statement through parsing, planning and execution.
  - Explain scans, joins and sorts as the engine's building blocks.
  - Interpret EXPLAIN output and find the expensive step.
  - Apply the standard tuning moves and measure each one.
- **Concepts:** parse and plan; operators; query plans; tuning basics.
- **Lessons:**
  - 1. How a Query Gets Executed *(completed)*
  - 2. The Operators That Do the Work *(completed)*
  - 3. Reading Query Plans *(completed)*
  - 4. Making Queries Faster *(completed)*
- **Practical work:** Learners read real EXPLAIN output for five queries and predict which is slowest before timing them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Normalisation, Properly)
- **Expected competencies:** Can you, in your own words and without notes, follow one SQL statement through parsing, planning and execution?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Query Execution Pipeline | 01-query-execution-pipeline.svg | Existing original course diagram. |
| Query Plan Operators | 02-query-plan-operators.svg | Existing original course diagram. |
| Reading Query Plans | 03-reading-query-plans.svg | Existing original course diagram. |
| Query Tuning Loop | 04-query-tuning-loop.svg | Existing original course diagram. |

### Chapter 6 — Indexing, Properly

- **Directory:** `chapters/06-indexing-properly`
- **Purpose:** Take the published preview into the engine: B-tree structure, index design and the writes that indexes tax.
- **Learning objectives:**
  - Explain an index as a sorted structure pointing back to rows.
  - Explain why balanced trees keep lookups logarithmic and inserts safe.
  - Design multi-column and covering indexes for real queries.
  - Quantify the write and storage costs and stop over-indexing.
- **Concepts:** index structure; B-trees; composite and covering indexes; write costs.
- **Lessons:**
  - 1. What an Index Is, Physically *(completed)*
  - 2. B-Trees, the Workhorse *(completed)*
  - 3. Composite and Covering Indexes *(completed)*
  - 4. When Indexes Hurt *(completed)*
- **Practical work:** Learners design indexes for a real query workload, then measure the write slowdown they introduced.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (How Queries Execute)
- **Expected competencies:** Can you, in your own words and without notes, explain an index as a sorted structure pointing back to rows?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| What An Index Is Physically | 01-what-an-index-is-physically.svg | Existing original course diagram. |
| B Tree Page Navigation | 02-b-tree-page-navigation.svg | Existing original course diagram. |
| Composite And Covering Indexes | 03-composite-and-covering-indexes.svg | Existing original course diagram. |
| Index Review Workflow | 04-index-review-workflow.svg | Existing original course diagram. |

### Chapter 7 — Transactions and Isolation

- **Directory:** `chapters/07-transactions-and-isolation`
- **Purpose:** Deepen the published ACID preview: isolation levels, their anomalies, and the locking machinery that enforces them.
- **Learning objectives:**
  - Use begin, commit and rollback to group work into all-or-nothing units.
  - Explain dirty, non-repeatable and phantom reads and the levels that prevent them.
  - Explain locks and the two-phase discipline that keeps schedules correct.
  - Explain deadlock detection and how multi-version concurrency avoids blocking readers.
- **Concepts:** isolation levels; read anomalies; locking; MVCC.
- **Lessons:**
  - 1. Transactions, Properly *(completed)*
  - 2. Isolation Levels and Their Anomalies *(completed)*
  - 3. Locking, Two-Phase *(completed)*
  - 4. Deadlocks and MVCC, Gently *(completed)*
- **Practical work:** Learners reproduce all four classic read anomalies with two concurrent sessions, then fix each with the right level.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Indexing, Properly)
- **Expected competencies:** Can you explain transaction boundaries, isolation anomalies, locking, deadlock recovery, and how PostgreSQL MVCC supports concurrent readers and writers?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Transaction Lifecycle | 01-transaction-lifecycle.svg | Existing original course diagram. |
| Isolation Snapshots | 02-isolation-snapshots.svg | Existing original course diagram. |
| Two Phase Locking | 03-two-phase-locking.svg | Existing original course diagram. |
| Deadlock And Mvcc | 04-deadlock-and-mvcc.svg | Existing original course diagram. |

### Chapter 8 — Reliability: Logging, Recovery, Replication

- **Directory:** `chapters/08-reliability-logging-recovery-replication`
- **Purpose:** Learn why databases survive crashes: write-ahead logging, checkpointing, backups and replication concepts.
- **Learning objectives:**
  - Explain how the log records intent before data changes and why that wins.
  - Explain PostgreSQL's checkpoint-based WAL REDO process and how transaction status and MVCC determine visibility after a crash.
  - Choose a PostgreSQL backup method, create a logical backup, restore it into a separate empty database, and verify data and constraints.
  - Explain global-object backups, physical base backups, and base-backup-plus-WAL recovery.
  - Explain physical streaming replication from WAL generation through standby replay, and distinguish warm and hot standbys.
  - Compare physical replication with logical publication/subscription replication, including schema and sequence limitations.
  - Explain asynchronous and synchronous replication, commit acknowledgement levels, and their latency/durability trade-offs.
  - Monitor replication state, lag, WAL positions, and replication-slot retention.
  - Explain promotion, failover, switchover, fencing, split-brain prevention, and why replication does not replace backups.
- **Concepts:** write-ahead logging; checkpoints; crash recovery and transaction visibility; logical and physical backups; restore verification and recovery objectives; physical streaming replication; logical publication/subscription replication; synchronous/asynchronous replication; lag, slots, and failover.
- **Lessons:**
  - 1. Write-Ahead Logging *(completed)*
  - 2. Crash Recovery *(completed)*
  - 3. Backup and Restore, Practiced *(completed)*
  - 4. Replication Concepts *(completed)*
- **Practical work:** Learners inspect WAL positions and checkpoint behaviour; create and verify a custom-format database backup; compare logical, physical, and WAL-archiving approaches; design a primary/standby topology; compare synchronous and asynchronous replication; inspect replication monitoring views; and reason about lag, slots, promotion, and split-brain safety.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Transactions and Isolation)
- **Expected competencies:** Can you explain WAL durability and crash recovery, create and verify a backup restore, compare physical and logical replication, monitor lag, choose a replication acknowledgement mode, and describe a safe failover process with independent backups?

#### Existing SVG Asset Index

| Topic | SVG filename | Visual purpose |
|---|---|---|
| Wal Write Order | 01-wal-write-order.svg | Existing original course diagram. |
| Crash Recovery Timeline | 02-crash-recovery-timeline.svg | Existing original course diagram. |
| Backup Restore Verify | 03-backup-restore-verify.svg | Existing original course diagram. |
| Replication Topology | 04-replication-topology.svg | Existing original course diagram. |

### Chapter 9 — Multi-User Databases

- **Directory:** chapters/09-multi-user-databases
- **Status:** in-progress
- **Difficulty / estimated time:** intermediate; 210 minutes.
- **Purpose:** Operate a shared database safely by separating identities, capabilities and ownership, controlling connection use, and creating an evidence trail for important changes.
- **Learning objectives:**
 curriculum/dbms-22-chapters-visual-expansion
- Create role groups that match application responsibilities rather than granting broad access.
- Prove least-privilege access with positive and negative permission tests.
- Explain how connection limits and pooling affect availability and transaction behaviour.
- Design an audit approach that records important actions without leaking secrets or collecting unnecessary data.
- **Concepts:** role membership and object privileges; least privilege and negative testing; connection pooling and exhaustion; audit events, log integrity and retention
- **Practical work:** Build a three-role application access model, test it with separate login sessions, simulate connection saturation, and inspect a structured audit trail.

#### Lesson 9.1 — Users, Roles and Grants

**Summary:** Design access with roles and grant exactly what each job needs.

**Objectives:**
- Design access with roles and grant exactly what each job needs.

**Concepts:**
- role membership and object privileges
- least privilege and negative testing
- connection pooling and exhaustion
- audit events, log integrity and retention

**Teaching sequence:**


**Worked example:** Design access with roles and grant exactly what each job needs.

**Practical:** Build a three-role application access model, test it with separate login sessions, simulate connection saturation, and inspect a structured audit trail.

**Common mistakes:** 

**Assessment:** 

**Expected outcome:** Design access with roles and grant exactly what each job needs.



#### Lesson 9.2 — Least Privilege in Practice

**Manuscript status:** completed learner-facing manuscript; not yet published on the website.

**Summary:** Restrict table, column and operation access to the minimum needed, then prove the policy with explicit allow-and-deny tests.

**Objectives:**
- Distinguish schema USAGE from table privileges.
- Grant only the table, column and operation privileges needed for a job.
- Verify effective access using both successful and failing statements.
- Explain how membership, REVOKE and default privileges affect access.

**Concepts:**
- USAGE allows a role to resolve objects in a schema but does not grant SELECT on a table.
- Column privileges can limit which fields a role can read or update.
- Default privileges apply to future objects created by a specified owner.
- Permission tests should prove both what succeeds and what must fail.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A support role may read order number, status and customer display name and update a support note, but must not read payment tokens or change invoice totals.

**Practical:** Implement support and reporting roles in PostgreSQL. Submit the grants, a permission matrix and successful and failing test statements.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Which separate privileges are needed to read a table inside a schema?; Show one operation that succeeds for support and one that must fail.; How do default privileges affect a table created later?

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/02-least-privilege-permission-matrix.svg` — A role-to-action matrix distinguishes permitted support and reporting operations from prohibited access to payment data and schema changes.

#### Lesson 9.3 — Connection Handling

**Manuscript status:** completed learner-facing manuscript; not yet published on the website.

**Summary:** Explain the cost of database sessions, identify exhaustion symptoms, and size and use a connection pool without hiding long transactions.

**Objectives:**
- Explain why active database sessions consume resources.
- Compare direct connections and pooled connections.
- Distinguish session pooling from transaction pooling.
- Diagnose connection exhaustion and idle-in-transaction sessions.

**Concepts:**
- A connection is a client session with server-side state and resource cost.
- A pool bounds database sessions and queues excess application work.
- Session, transaction and statement pooling have different state guarantees.
- Idle-in-transaction sessions can hold locks or old row versions.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** An API has six worker processes with ten request threads each. Estimate why opening sixty database sessions may be wasteful and how a bounded pool queues work.

**Practical:** Configure a small pool, generate concurrent requests, observe queueing and saturation, then document safe pool and timeout settings.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**Manuscript status:** completed learner-facing manuscript; not yet published on the website.

**SVG:** `assets/svg/03-connection-pool-request-flow.svg` — A bounded pool queues excess requests, runs short transactions and returns reusable connections.

#### Lesson 9.4 — Auditing: Who Did What

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/04-auditing-who-did-what.md`.

**Summary:** Choose database and application audit events, protect logs from tampering, and retain only the information needed for accountability.

**Objectives:**
- Distinguish diagnostic logging from an audit record.
- Select fields that establish actor, action, object, time and result.
- Compare application events with database logging and audit extensions.
- Define redaction, access and retention controls.

**Concepts:**
- An audit event records actor, object, action, time and result.
- Diagnostic logs and audit records have different purposes.
- Correlation identifiers link database activity to application requests.
- Redaction, access control and retention protect audit evidence.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A finance application records who exported a report, when it happened and whether it succeeded without copying report contents into the log.

**Practical:** Design an audit-event schema for an order system. Provide five example events, a redaction policy and retention and access rules.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/04-audit-event-lifecycle.svg` — The lifecycle diagram traces authentication, structured event capture, redaction, correlation, protected storage, authorised review, retention and pipeline monitoring.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Users, Roles and Grants | lessons/01-users-roles-grants.svg | Existing completed lesson visual. |
| Least Privilege in Practice | 02-least-privilege-permission-matrix.svg | A role-to-action matrix distinguishes permitted support and reporting operations from prohibited access to payment data and schema changes. |
| Connection Handling | 03-connection-pool-request-flow.svg | Requests wait for a limited set of connections; a checked-out connection runs a short transaction and returns to the pool. |
| Auditing: Who Did What | 04-audit-event-lifecycle.svg | A meaningful action creates a structured event that is redacted, correlated, protected, reviewed and disposed of under a retention policy. |
=======
  - Design access with roles and grant exactly what each job needs.
  - Restrict tables, columns and operations and verify with real logins.
  - Explain pools and limits and what happens when connections run out.
  - Turn on and read audit logging that stands up to review.
- **Concepts:** users and roles; least privilege; connection handling; auditing.
- **Lessons:**
  - 1. Users, Roles and Grants *(completed)*
  - 2. Least Privilege in Practice *(completed)*
  - 3. Connection Handling *(planned)*
  - 4. Auditing: Who Did What *(planned)*
- **Practical work:** Learners design a multi-role application, enforce least-privilege access at database, schema, table and column levels, configure carefully scoped defaults for future objects, and verify allowed and denied operations through real login identities.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Reliability: Logging, Recovery, Replication)
- **Expected competencies:** Can you distinguish login identities, group-style roles, role membership, object privileges and ownership, then design a clear role-based access model?
 main

### Chapter 10 — Modern Database Families

- **Directory:** chapters/10-modern-database-families
- **Status:** completed at manuscript level
- **Difficulty / estimated time:** intermediate; 240 minutes.
- **Purpose:** Choose database technologies by workload and data relationships rather than by trend. Compare operational, analytical, relational, non-relational and distributed systems with explicit trade-offs.
- **Learning objectives:**
- Distinguish transaction-processing workloads from analytical workloads using measurable characteristics.
- Explain why columnar layouts and compression help analytical scans.
- Compare document, key-value, graph and relational models by access pattern and integrity needs.
- Describe benefits and constraints of distributed SQL without treating distribution as free scale.
- **Concepts:** OLTP and OLAP workload patterns; row and column storage; document, key-value and graph models; distributed SQL and consistency
- **Practical work:** Classify contrasting workload briefs, compare row-store and column-store behaviour, and write a database selection decision that explains the rejected alternative.

#### Lesson 10.1 — OLTP versus OLAP

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/01-oltp-versus-olap.md`.

**Summary:** Classify a workload by transaction size, concurrency, latency, scan volume and analytical purpose.

**Objectives:**
- Describe common OLTP and OLAP access patterns.
- Compare latency, concurrency and scan volume.
- Explain data freshness in an analytical copy.
- Justify a platform choice using workload evidence.

**Concepts:**
- OLTP handles short concurrent business transactions.
- OLAP scans and aggregates large historical datasets.
- Operational data may be copied or transformed for analytical use.
- Analytical copies may be stale relative to the operational system.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** An online shop needs low-latency order placement and stock updates, while analysts need multi-year revenue summaries by region and product.

**Practical:** Classify four workload briefs. Recommend a primary platform and explain whether a separate analytical copy is justified.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/01-oltp-vs-olap-workloads.svg` — The diagram contrasts short concurrent transactions in an operational database with batch/CDC movement and large analytical scans in a separate analytical store, including the data-freshness gap.

#### Lesson 10.2 — Column Stores, Gently

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/02-column-stores-gently.md`.

**Summary:** Explain row-oriented and column-oriented layouts, compression, projection and vectorised processing, including write and maintenance trade-offs.

**Objectives:**
- Compare row-oriented and column-oriented physical layouts.
- Explain projection and column compression.
- Describe vectorised processing at a high level.
- Identify workloads where row stores remain useful.

**Concepts:**
- A row store groups values from one record.
- A column store groups values from the same attribute.
- Projection reads only the columns requested by a query.
- Vectorised execution processes batches of values.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A dashboard reads only date, region and sales amount from a wide event table. Compare the data a row store and a column store need to read.

**Practical:** Use a wide sample table to calculate projection for three queries and explain why point-update workloads may prefer row storage.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/02-row-store-vs-column-store.svg` — The visual compares row and column layouts, highlights the four fields needed for a dashboard, and shows row-group metadata used for data skipping.

#### Lesson 10.3 — NoSQL Families and When They Fit

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-nosql-families-and-when-they-fit.md`.

**Summary:** Compare key-value, document and graph databases by data shape, query needs, consistency expectations and operational cost.

**Objectives:**
- Describe key-value, document and graph models.
- Map a query pattern to a suitable data model.
- Explain denormalisation and relationship-traversal trade-offs.
- Identify when relational integrity and transactions remain preferable.

**Concepts:**
- Key-value retrieves a value using a key.
- Document models store structured nested records.
- Graph models represent entities and relationships as nodes and edges.
- NoSQL is a family of data models, not one replacement for relational databases.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A shopping platform uses relational orders, a document product catalogue and a key-value session store; justify each using its access pattern.

**Practical:** For four scenarios, choose relational, key-value, document or graph storage and explain one rejected alternative.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/03-nosql-data-model-families.svg` — Three panels compare key-to-value retrieval, nested document records and graph traversal, with representative access patterns and trade-offs.

#### Lesson 10.4 — Distributed SQL, Gently

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/04-distributed-sql-gently.md`.

**Summary:** Describe how SQL databases spread data across machines, including partition placement, replication, coordination, latency and failure trade-offs.

**Objectives:**
- Explain how a coordinator routes SQL to partitions.
- Distinguish partitioning, sharding and replication.
- Trace a local and a cross-shard transaction.
- Identify latency, coordination and replica-failure trade-offs.

**Concepts:**
- A coordinator routes requests to relevant data partitions.
- Replication maintains copies; partitioning distributes data.
- Cross-partition transactions require coordination.
- Distribution adds network and operational costs.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A customer transfer touches accounts on two shards. Trace why coordination is needed and why a local transaction is simpler.

**Practical:** Draw two-node placement, route three queries and document the effects of one unavailable replica and one cross-shard transfer.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/04-distributed-sql-placement.svg` — A client sends SQL to a coordinator, which routes a key-based lookup to Shard A or cross-shard work to Shards A and B; each shard has a leader and follower, and distributed transactions require coordination.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| OLTP versus OLAP | 01-oltp-vs-olap-workloads.svg | The diagram contrasts short concurrent transactions in an operational database with batch/CDC movement and large analytical scans in a separate analytical store, including the data-freshness gap. |
| Column Stores, Gently | 02-row-store-vs-column-store.svg | The visual compares row and column layouts, highlights the four fields needed for a dashboard, and shows row-group metadata used for data skipping. |
| NoSQL Families and When They Fit | 03-nosql-data-model-families.svg | Three panels compare key-to-value retrieval, nested document records and graph traversal, with representative access patterns and trade-offs. |
| Distributed SQL, Gently | 04-distributed-sql-placement.svg | A coordinator identifies the owning partitions, communicates with replicas and coordinates transaction decisions. |

### Chapter 11 — Relational Model and Algebra

- **Directory:** chapters/11-relational-model-and-algebra
- **Status:** in-progress
- **Difficulty / estimated time:** intermediate; 240 minutes.
- **Purpose:** Move from practical schema design to the formal relational model that explains what tables represent and why relational query operations compose predictably.
- **Learning objectives:**
- Describe a relation in terms of attributes, domains and tuples.
- Identify candidate keys and integrity rules that make tuples valid.
- Apply selection, projection, rename and set operations to small relations.
- Use joins and division to express multi-table and for-all query requirements.
- **Concepts:** relation schemas and tuple sets; domains, keys and integrity constraints; relational algebra operators; joins, semi-joins and division
- **Practical work:** Use a training-centre dataset to evaluate relational algebra expressions by hand, then translate the expressions into equivalent SQL shapes.

#### Lesson 11.1 — Relations, Attributes and Tuples

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/01-relations-attributes-and-tuples.md`.

**Summary:** Explain the formal relation model and distinguish a relation schema, a tuple, an attribute, a domain and a relation instance.

**Objectives:**
- Explain relations, attributes and tuples using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A schema defines named attributes and their domains
- A tuple maps each attribute to one value
- The mathematical relation is unordered and set-based; SQL commonly has bag semantics

**Teaching sequence:**
1. Begin with the practical problem that relations, attributes and tuples is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** For Learner(LearnerID, Name, JoinDate), identify the schema, one tuple, each domain and the current relation instance.

**Practical:** Write Course and Enrolment schemas, then classify statements about row order, duplicates and NULL.

**Common mistakes:** Memorising the name of relations, attributes and tuples without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of relations, attributes and tuples without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain relations, attributes and tuples, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-relation-schema-and-tuples.svg` — The diagram separates a relation schema (attribute names and domains) from its current relation instance (tuples), and identifies degree, cardinality and the unordered nature of a mathematical relation.

#### Lesson 11.2 — Keys and Integrity in the Relational Model

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/02-keys-and-integrity-in-the-relational-model.md`.

**Summary:** Explain superkeys, candidate keys, primary and alternate keys, composite keys and foreign keys as formal rules that determine whether relation instances are valid.

**Objectives:**
- Distinguish superkeys, candidate keys, primary keys, alternate keys, composite keys and foreign keys.
- Test whether an attribute set is unique and minimal.
- Explain entity integrity and referential integrity.
- Implement and test key and reference constraints in PostgreSQL.

**Concepts:** Superkeys and minimal candidate keys; selected primary and alternate keys; composite, natural and surrogate keys; functional-dependency intuition; entity integrity; referential integrity; UNIQUE, NOT NULL, CHECK and FOREIGN KEY constraints; nullable references and referential actions.

**Teaching sequence:** Start with identity ambiguity and orphan rows; define each key type; test uniqueness and minimality; model a learner-course enrolment; translate the rules into PostgreSQL constraints; inspect rejected inserts and parent deletion; complete the classification exercise and knowledge check.

**Worked example:** In Enrolment(LearnerID, CourseID, EnrolledAt), determine why (LearnerID, CourseID) is a candidate key when one enrolment per learner-course pair is allowed, and why the key must change if re-enrolment is permitted.

**Practical exercise:** Classify eight candidate enrolment rows and a parent deletion operation using composite-key, NOT NULL and foreign-key rules.

**Visual asset:** `assets/svg/02-relational-integrity-links.svg` — Learner and Course parent keys referenced by Enrolment, with valid and rejected cases.

**Assessment:** Ten knowledge-check questions with answer guidance and PostgreSQL constraint-failure demonstrations.

#### Lesson 11.3 — Relational Algebra: Selection, Projection and Sets

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-relational-algebra-selection-projection-and-sets.md`.

**Summary:** Use relational algebra to filter tuples, choose attributes, rename relations and combine compatible sets; translate logical operators into SQL.

**Objectives:**
- Explain relational algebra and its role in relational query processing.
- Distinguish selection, projection, rename, union, intersection, difference and Cartesian product.
- Evaluate expressions step by step and show intermediate relations.
- Check union compatibility and translate basic expressions into SQL.
- Explain SQL bag semantics, NULL behaviour and safe operator rewrites.

**Concepts:** Closure; selection (σ); projection (π); rename (ρ); union (∪); intersection (∩); difference (−); Cartesian product (×); union compatibility; relational set semantics versus SQL bag semantics; logical expressions versus physical execution plans.

**Teaching sequence:** Introduce relations as inputs and outputs; demonstrate selection and projection; compose operators; rename relations and attributes; combine compatible relations with set operators; calculate a Cartesian product; translate expressions into SQL; inspect duplicate and NULL differences; evaluate equivalence and operator-order examples.

**Worked example:** Evaluate π LearnerID, CourseID (σ CourseID = 501 (Enrolment)), showing the original relation, selected tuples and projected result.

**Practical exercise:** Complete six relational-algebra expressions, show each intermediate relation, and explain set compatibility, difference direction and Cartesian-product cardinality.

**Visual asset:** `assets/svg/03-basic-relational-algebra-operators.svg` — An Enrolment relation passes through selection and projection; set-operation results and Cartesian-product cardinality are also illustrated.

**Assessment:** Ten knowledge-check questions with answer guidance, including application and reasoning questions.

#### Lesson 11.4 — Joins, Semi-Joins and Relational Division

**Summary:** Use relational joins to combine related tuples and relational division to express requirements involving all members of a set.

**Objectives:**
- Explain joins, semi-joins and relational division using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Joins combine tuples that satisfy a matching predicate
- Semi-joins and anti-joins test whether matches exist
- Division represents a for-all requirement over a related set

**Teaching sequence:**
1. Begin with the practical problem that joins, semi-joins and relational division is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Find every learner enrolled in all three required safety modules and show which learners satisfy every required pair.

**Practical:** Given Learner, Enrolment and RequiredCourse relations, calculate the division result and write the equivalent SQL query shape.

**Common mistakes:** Memorising the name of joins, semi-joins and relational division without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of joins, semi-joins and relational division without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain joins, semi-joins and relational division, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-relational-joins-and-division.svg` — Learner, Enrolment and a required-course set combine to return learners connected to every required course.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Relations, Attributes and Tuples | 01-relation-schema-and-tuples.svg | The diagram separates a relation schema (attribute names and domains) from its current relation instance (tuples), and identifies degree, cardinality and the unordered nature of a mathematical relation. |
| Keys and Integrity in the Relational Model | 02-relational-integrity-links.svg | Learner and Course parent tables expose primary keys. Enrolment references both keys and uses the learner-course pair as a composite primary key. A duplicate pair and a missing learner reference are shown as rejected examples. |
| Relational Algebra: Selection, Projection and Sets | 03-basic-relational-algebra-operators.svg | The visual shows selection filtering tuples, projection retaining chosen attributes, and set operators combining compatible relations. |
| Joins, Semi-Joins and Relational Division | 04-relational-joins-and-division.svg | Learner, Enrolment and a required-course set combine to return learners connected to every required course. |

### Chapter 12 — Database Architecture and Data Independence

- **Directory:** chapters/12-database-architecture-and-data-independence
- **Status:** planned
- **Difficulty / estimated time:** intermediate; 240 minutes.
- **Purpose:** Explain how a DBMS separates user views, logical structure, physical storage and application deployment so that parts of a database system can evolve independently.
- **Learning objectives:**
- Describe external, conceptual and internal schema levels and their mappings.
- Distinguish logical data independence from physical data independence.
- Identify responsibilities of major DBMS engine components.
- Trace a client request through two-tier and three-tier architectures.
- **Concepts:** three-schema architecture; logical and physical data independence; catalog, parser, optimizer, executor and storage manager; client-server and multi-tier deployment
- **Practical work:** Draw an architecture for an order-management application and show which changes can be made at each schema or deployment layer.

#### Lesson 12.1 — The Three-Schema Architecture

 curriculum/dbms-22-chapters-visual-expansion
**Summary:** Explain external, conceptual and internal schemas and how mappings separate application views from stored representation.
=======
```text
START
  ↓ 1. What a DBMS Is
  ↓ 2. How Databases Store Data
  ↓ 3. Relational Modelling
  ↓ 4. Normalisation, Properly
  ↓ 5. How Queries Execute
  ↓ 6. Indexing, Properly
  ↓ 7. Transactions and Isolation
  ↓ 8. Reliability: Logging, Recovery, Replication
  ↓ 9. Multi-User Databases
  ↓ 10. Modern Database Families
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners attempt a multi-user update on a shared CSV and record the corruption, then repeat it on a real database.
- Chapter 2: Learners compute how many rows fit on a page for a fixed schema and predict read counts for a scan.
- Chapter 3: Learners model a real business brief (a clinic, a store, a school) and defend every table and key.
- Chapter 4: Learners normalise a messy table through the forms step by step, then justify one deliberate denormalisation.
- Chapter 5: Learners read real EXPLAIN output for five queries and predict which is slowest before timing them.
- Chapter 6: Learners design indexes for a real query workload, then measure the write slowdown they introduced.
- Chapter 7: Learners use two concurrent sessions to attempt a dirty read and reproduce non-repeatable reads, phantom reads, and a serialization anomaly; they compare PostgreSQL's isolation-level protections.
- Chapter 8: Learners crash a database mid-transaction and watch the recovery replay, then restore a backup for real.
- Chapter 9: Learners design a multi-role application, enforce least-privilege access, verify permissions through real logins, manage connection pools and examine audit records.
- Chapter 10: Learners choose a database for four realistic scenarios and defend each choice against the obvious alternative.
- Chapter 11: Learners deliver a working database with a workload-tuned index set and a written design defence.
- Chapter 12: Learners complete the consolidated assessment and grade it against written answer guidance.
 main

**Objectives:**
- Explain the three-schema architecture using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- External schemas expose role-specific views
- The conceptual schema describes the logical data model
- The internal schema describes storage structures and access paths

**Teaching sequence:**
1. Begin with the practical problem that the three-schema architecture is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A finance analyst sees a view with order date and total while the conceptual schema contains Customer, Order and LineItem tables.

**Practical:** Create a three-layer diagram for a clinic database with a patient-facing and staff-facing view.

**Common mistakes:** Memorising the name of the three-schema architecture without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of the three-schema architecture without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain the three-schema architecture, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-three-schema-architecture.svg` — Three levels show role-specific views above a shared logical schema and physical storage below.

#### Lesson 12.2 — Logical and Physical Data Independence

**Summary:** Distinguish logical and physical data independence and evaluate which changes can be hidden from applications.

**Objectives:**
- Explain logical and physical data independence using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Physical changes alter files, indexes or placement without changing the logical model
- Logical changes alter relations or attributes while preserving views where possible
- Independence reduces change propagation but does not eliminate compatibility work

**Teaching sequence:**
1. Begin with the practical problem that logical and physical data independence is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Adding an index to accelerate a report should be physically independent, while renaming a column used by an API may break clients.

**Practical:** Classify ten proposed changes and state the compatibility action required for each.

**Common mistakes:** Memorising the name of logical and physical data independence without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of logical and physical data independence without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain logical and physical data independence, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-logical-vs-physical-independence.svg` — The comparison separates changes to storage and access paths from changes to logical relations and attributes.

#### Lesson 12.3 — Inside the DBMS Engine

**Summary:** Trace a request through the catalog, parser, rewrite system, optimizer, executor, buffer manager, storage manager and transaction subsystems.

**Objectives:**
- Explain inside the dbms engine using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- The parser and analyser validate syntax and object references
- The planner chooses physical operators using statistics
- The executor, buffer and transaction managers perform and protect the work

**Teaching sequence:**
1. Begin with the practical problem that inside the dbms engine is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Trace UPDATE orders SET status='packed' WHERE order_id=42 through parsing, index access, row locking, WAL generation and commit.

**Practical:** Draw separate SELECT and UPDATE paths and label the subsystem responsible for each stage.

**Common mistakes:** Memorising the name of inside the dbms engine without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of inside the dbms engine without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain inside the dbms engine, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-dbms-engine-subsystems.svg` — The diagram connects SQL input to parsing and planning, then to execution, transaction control, buffers, storage and WAL.

#### Lesson 12.4 — Client-Server and Multi-Tier Deployment

**Summary:** Trace application requests across clients, application services, connection pools and database servers, and compare deployment choices.

**Objectives:**
- Explain client-server and multi-tier deployment using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Two-tier clients connect to database services directly
- Three-tier clients call an application service that owns database access
- Trust boundaries, pooling and network failures must be designed explicitly

**Teaching sequence:**
1. Begin with the practical problem that client-server and multi-tier deployment is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A browser calls an API; the API authenticates the user and uses a bounded connection pool with a restricted database role.

**Practical:** Draw an appointment application deployment and identify TLS, authentication, pooling and backup locations.

**Common mistakes:** Memorising the name of client-server and multi-tier deployment without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of client-server and multi-tier deployment without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain client-server and multi-tier deployment, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-client-server-three-tier.svg` — The client calls an application API which applies application rules and uses a bounded pool to reach the database.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| The Three-Schema Architecture | 01-three-schema-architecture.svg | Three levels show role-specific views above a shared logical schema and physical storage below. |
| Logical and Physical Data Independence | 02-logical-vs-physical-independence.svg | The comparison separates changes to storage and access paths from changes to logical relations and attributes. |
| Inside the DBMS Engine | 03-dbms-engine-subsystems.svg | The diagram connects SQL input to parsing and planning, then to execution, transaction control, buffers, storage and WAL. |
| Client-Server and Multi-Tier Deployment | 04-client-server-three-tier.svg | The client calls an application API which applies application rules and uses a bounded pool to reach the database. |

### Chapter 13 — Integrity Constraints and Declarative Rules

- **Directory:** chapters/13-integrity-constraints-and-declarative-rules
- **Status:** planned
- **Difficulty / estimated time:** intermediate; 240 minutes.
- **Purpose:** Turn business rules into database-enforced constraints so invalid states are rejected even when several applications or users write to the same data.
- **Learning objectives:**
- Choose suitable data types, NOT NULL, DEFAULT, CHECK and generated-column rules.
- Design primary and unique constraints that represent candidate business keys.
- Configure foreign-key actions and understand deferred checks.
- Test schema invariants and evolve constraints safely.
- **Concepts:** domain and nullability rules; unique and primary-key constraints; foreign keys and referential actions; constraint validation and invariant testing
- **Practical work:** Build an order schema whose constraints reject invalid quantities, duplicate invoice numbers, orphan order lines and impossible states.

#### Lesson 13.1 — Domain, Nullability and Check Constraints

**Summary:** Define valid attribute values using types, NOT NULL, DEFAULT, CHECK and generated expressions.

**Objectives:**
- Explain domain, nullability and check constraints using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Types constrain the shape of values
- NOT NULL expresses mandatory presence
- CHECK expresses row predicates; DEFAULT applies when a value is omitted

**Teaching sequence:**
1. Begin with the practical problem that domain, nullability and check constraints is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An order line requires quantity greater than zero; delivery date may be unknown but cannot precede the order date.

**Practical:** Write a table definition with positive quantity, non-negative amount and controlled status; test boundary values.

**Common mistakes:** Memorising the name of domain, nullability and check constraints without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of domain, nullability and check constraints without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain domain, nullability and check constraints, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-domain-and-check-constraints.svg` — Incoming values pass through type and nullability checks, then CHECK validation before being stored.

#### Lesson 13.2 — Primary, Unique and Candidate-Key Constraints

**Summary:** Translate natural and surrogate identifiers into PRIMARY KEY, UNIQUE and composite constraints.

**Objectives:**
- Explain primary, unique and candidate-key constraints using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Candidate keys are minimal unique attribute sets
- A primary key is the selected row identifier
- Alternate and composite uniqueness must be enforced during concurrent writes

**Teaching sequence:**
1. Begin with the practical problem that primary, unique and candidate-key constraints is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Customer has a generated customer_id, while email must be unique when present; Enrolment is unique by learner_id plus course_run_id.

**Practical:** Design Customer and Enrolment tables with primary and alternate unique constraints; demonstrate a concurrent duplicate attempt.

**Common mistakes:** Memorising the name of primary, unique and candidate-key constraints without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of primary, unique and candidate-key constraints without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain primary, unique and candidate-key constraints, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-primary-and-unique-constraints.svg` — The table highlights a generated primary key, a unique alternate identifier and a composite key across two attributes.

#### Lesson 13.3 — Foreign Keys and Referential Actions

**Summary:** Define parent-child relationships and select RESTRICT, CASCADE, SET NULL or SET DEFAULT deliberately.

**Objectives:**
- Explain foreign keys and referential actions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Foreign keys protect relationships between rows
- Referential actions define the response to a parent-key change
- Deferrable constraints can be checked at transaction end

**Teaching sequence:**
1. Begin with the practical problem that foreign keys and referential actions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Deleting a draft order may cascade to draft lines, while historical invoices should normally restrict or follow an explicit lifecycle policy.

**Practical:** Create a parent-child schema and test each referential action in a disposable database.

**Common mistakes:** Memorising the name of foreign keys and referential actions without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of foreign keys and referential actions without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain foreign keys and referential actions, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-foreign-key-referential-actions.svg` — One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes.

#### Lesson 13.4 — Business Invariants and Constraint Testing

**Summary:** Translate multi-field business rules into constraints or transactional logic and test their behaviour under concurrent access.

**Objectives:**
- Explain business invariants and constraint testing using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- An invariant is a condition that every committed state must satisfy
- Row checks differ from cross-row and time-range rules
- Concurrency-safe tests are needed for unique and exclusion constraints

**Teaching sequence:**
1. Begin with the practical problem that business invariants and constraint testing is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A room cannot have overlapping confirmed reservations; compare an application-only check with a database exclusion constraint over time ranges.

**Practical:** Create an invariants table with rule, scope, enforcement mechanism and a failing test for every rule.

**Common mistakes:** Memorising the name of business invariants and constraint testing without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of business invariants and constraint testing without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain business invariants and constraint testing, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-schema-invariant-test-pipeline.svg` — A business statement becomes a predicate, an enforcement mechanism, and valid, invalid and concurrent test cases.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Domain, Nullability and Check Constraints | 01-domain-and-check-constraints.svg | Incoming values pass through type and nullability checks, then CHECK validation before being stored. |
| Primary, Unique and Candidate-Key Constraints | 02-primary-and-unique-constraints.svg | The table highlights a generated primary key, a unique alternate identifier and a composite key across two attributes. |
| Foreign Keys and Referential Actions | 03-foreign-key-referential-actions.svg | One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes. |
| Business Invariants and Constraint Testing | 04-schema-invariant-test-pipeline.svg | A business statement becomes a predicate, an enforcement mechanism, and valid, invalid and concurrent test cases. |

### Chapter 14 — Functional Dependencies and Advanced Normal Forms

- **Directory:** chapters/14-functional-dependencies-and-advanced-normal-forms
- **Status:** planned
- **Difficulty / estimated time:** advanced; 300 minutes.
- **Purpose:** Extend practical normalisation into formal reasoning about keys, dependencies and decomposition so complex schemas can be reviewed rigorously.
- **Learning objectives:**
- Represent functional dependencies and compute attribute closures.
- Find candidate keys and evaluate 3NF and BCNF conditions.
- Assess lossless-join and dependency-preservation properties.
- Recognise multivalued and join dependencies and explain 4NF and 5NF.
- **Concepts:** functional dependencies and attribute closure; candidate-key derivation; 3NF and BCNF; lossless decomposition and dependency preservation; multivalued and join dependencies
- **Practical work:** Analyse a supplier-and-parts schema, derive candidate keys, decompose it and prove that the decomposition preserves intended facts.

#### Lesson 14.1 — Functional Dependencies and Attribute Closure

**Summary:** Read a functional dependency as a rule about facts and compute attribute closure to discover what an attribute set determines.

**Objectives:**
- Explain functional dependencies and attribute closure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- X → Y means equal X values imply equal Y values
- Attribute closure repeatedly applies dependencies until no attributes are added
- Dependencies must come from business meaning, not a small sample

**Teaching sequence:**
1. Begin with the practical problem that functional dependencies and attribute closure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** For CourseRun(CourseID, Term, Room, Instructor), use stated dependencies to compute the closure of (CourseID, Term).

**Practical:** Complete four closure calculations and explain one dependency that cannot be inferred from accidental sample equality.

**Common mistakes:** Memorising the name of functional dependencies and attribute closure without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of functional dependencies and attribute closure without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain functional dependencies and attribute closure, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-functional-dependency-closure.svg` — A starting attribute set gains dependent attributes in successive passes and is compared with the full schema.

#### Lesson 14.2 — Candidate Keys, 3NF and BCNF

**Summary:** Derive candidate keys from dependencies and apply the formal tests for Third Normal Form and Boyce–Codd Normal Form.

**Objectives:**
- Explain candidate keys, 3nf and bcnf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A candidate key is a minimal attribute set whose closure contains all attributes
- 3NF checks every non-trivial dependency and prime-attribute status
- BCNF requires every non-trivial determinant to be a superkey

**Teaching sequence:**
1. Begin with the practical problem that candidate keys, 3nf and bcnf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A timetable has overlapping candidate keys and a room-to-instructor dependency; determine whether it satisfies 3NF and BCNF.

**Practical:** Work through a supplied dependency set, submit all candidate keys and classify every dependency.

**Common mistakes:** Memorising the name of candidate keys, 3nf and bcnf without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of candidate keys, 3nf and bcnf without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain candidate keys, 3nf and bcnf, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-3nf-vs-bcnf-test.svg` — A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition.

#### Lesson 14.3 — Lossless Decomposition and Dependency Preservation

**Summary:** Evaluate whether decomposed relations can reconstruct the original relation without spurious tuples and whether dependencies remain enforceable.

**Objectives:**
- Explain lossless decomposition and dependency preservation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A lossless join reconstructs exactly the original tuples
- A spurious tuple is an extra combination created by an unsafe join
- Dependency preservation allows constraints to be checked without rejoining

**Teaching sequence:**
1. Begin with the practical problem that lossless decomposition and dependency preservation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Decompose EmployeeDepartment(Employee, Department, Manager) and show how an incorrect join can create an employee-manager combination that never existed.

**Practical:** Classify three proposed decompositions as lossless and dependency-preserving using small relation instances.

**Common mistakes:** Memorising the name of lossless decomposition and dependency preservation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of lossless decomposition and dependency preservation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain lossless decomposition and dependency preservation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-lossless-vs-dependency-preservation.svg` — One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local.

#### Lesson 14.4 — Multivalued Dependencies, 4NF and 5NF

**Summary:** Recognise independent multivalued facts and join dependencies, then explain when Fourth and Fifth Normal Form reduce unnecessary combinations.

**Objectives:**
- Explain multivalued dependencies, 4nf and 5nf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Multivalued dependencies represent independent sets of values
- 4NF requires non-trivial multivalued determinants to be superkeys
- 5NF addresses join dependencies that cannot be decomposed further safely

**Teaching sequence:**
1. Begin with the practical problem that multivalued dependencies, 4nf and 5nf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A lecturer has independent language and project lists; combining both creates every language-project pair even when the facts are unrelated.

**Practical:** Identify independent facts in two examples and decompose the relation; explain why the split removes a real dependency pattern.

**Common mistakes:** Memorising the name of multivalued dependencies, 4nf and 5nf without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of multivalued dependencies, 4nf and 5nf without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain multivalued dependencies, 4nf and 5nf, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-4nf-5nf-decomposition.svg` — Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Functional Dependencies and Attribute Closure | 01-functional-dependency-closure.svg | A starting attribute set gains dependent attributes in successive passes and is compared with the full schema. |
| Candidate Keys, 3NF and BCNF | 02-3nf-vs-bcnf-test.svg | A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition. |
| Lossless Decomposition and Dependency Preservation | 03-lossless-vs-dependency-preservation.svg | One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local. |
| Multivalued Dependencies, 4NF and 5NF | 04-4nf-5nf-decomposition.svg | Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs. |

### Chapter 15 — Views and Database Programmability

- **Directory:** chapters/15-views-and-database-programmability
- **Status:** planned
- **Difficulty / estimated time:** intermediate; 240 minutes.
- **Purpose:** Understand how database objects expose stable interfaces, encapsulate repeated logic and maintain derived results without turning the database into an unstructured application layer.
- **Learning objectives:**
- Create and explain views as named relational interfaces.
- Distinguish ordinary views from materialized views and define refresh strategies.
- Compare functions, procedures and triggers, including transaction implications.
- Choose which rules belong in database objects and which belong in application services.
- **Concepts:** views and updatability; materialized views and refresh; functions and procedures; triggers and generated values; database/application responsibility boundaries
- **Practical work:** Build a reporting view, refresh a materialized summary and use a trigger or procedure only where the business rule benefits from database-side enforcement.

#### Lesson 15.1 — Views as Stable Interfaces

**Summary:** Create a view that presents a useful subset or join of base tables and explain its benefits and limits.

**Objectives:**
- Explain views as stable interfaces using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A view is a named query, not necessarily stored result data
- Views can expose a narrow interface and hide unused columns
- Some simple views are updatable; grouped or joined views may not be

**Teaching sequence:**
1. Begin with the practical problem that views as stable interfaces is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Create support_order_summary with order number, customer name, date and status while excluding internal fraud notes.

**Practical:** Build support and reporting views; prove a role can read its view without direct access to every base-table field.

**Common mistakes:** Memorising the name of views as stable interfaces without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of views as stable interfaces without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain views as stable interfaces, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-view-abstraction.svg` — Application roles query a named view; the DBMS plans the view over underlying relations and exposes only selected data.

#### Lesson 15.2 — Materialized Views and Refresh Strategies

**Summary:** Explain how materialized views store derived results and choose refresh schedules or incremental maintenance based on freshness and workload.

**Objectives:**
- Explain materialized views and refresh strategies using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Materialized views store query results and need refresh
- Staleness measures the gap between stored results and source data
- Refresh frequency trades freshness against write and compute cost

**Teaching sequence:**
1. Begin with the practical problem that materialized views and refresh strategies is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A sales dashboard can tolerate five-minute delay in totals, but inventory availability cannot rely on stale data.

**Practical:** Choose refresh policies for three reporting requirements and measure refresh on a generated dataset.

**Common mistakes:** Memorising the name of materialized views and refresh strategies without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of materialized views and refresh strategies without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain materialized views and refresh strategies, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-materialized-view-refresh-cycle.svg` — Source tables change; a refresh updates the stored result and validation checks that it meets the freshness target.

#### Lesson 15.3 — Functions, Procedures and Triggers

**Summary:** Compare database functions, procedures and triggers and trace when each runs relative to a statement or transaction.

**Objectives:**
- Explain functions, procedures and triggers using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Functions return values or rows when called
- Procedures execute a sequence of operations
- Triggers run automatically on configured table events as part of statement processing

**Teaching sequence:**
1. Begin with the practical problem that functions, procedures and triggers is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A trigger records a status-change audit event, while a function returns a calculated order total to its caller.

**Practical:** Create one function and one small trigger in a practice schema; test success, failure, rollback and repeat invocation.

**Common mistakes:** Memorising the name of functions, procedures and triggers without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of functions, procedures and triggers without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain functions, procedures and triggers, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-functions-procedures-triggers.svg` — A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction.

#### Lesson 15.4 — Sequences, Generated Values and Logic Boundaries

**Summary:** Use sequences and generated columns appropriately and decide which rules belong in database logic versus application services.

**Objectives:**
- Explain sequences, generated values and logic boundaries using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Sequences generate concurrent identifiers but are not normally gapless
- Generated columns compute values from other row fields under DBMS rules
- Data invariants belong near the data; external orchestration belongs at a service boundary

**Teaching sequence:**
1. Begin with the practical problem that sequences, generated values and logic boundaries is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An order_id uses an identity generator, a line_total is derived from quantity and price, and sending an email remains an application workflow.

**Practical:** Classify ten application rules and implement an identity column plus one generated expression.

**Common mistakes:** Memorising the name of sequences, generated values and logic boundaries without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of sequences, generated values and logic boundaries without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain sequences, generated values and logic boundaries, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-database-vs-application-logic.svg` — The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Views as Stable Interfaces | 01-view-abstraction.svg | Application roles query a named view; the DBMS plans the view over underlying relations and exposes only selected data. |
| Materialized Views and Refresh Strategies | 02-materialized-view-refresh-cycle.svg | Source tables change; a refresh updates the stored result and validation checks that it meets the freshness target. |
| Functions, Procedures and Triggers | 03-functions-procedures-triggers.svg | A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction. |
| Sequences, Generated Values and Logic Boundaries | 04-database-vs-application-logic.svg | The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration. |

### Chapter 16 — Concurrency Control and Serializability

- **Directory:** chapters/16-concurrency-control-and-serializability
- **Status:** planned
- **Difficulty / estimated time:** advanced; 300 minutes.
- **Purpose:** Formalise concurrent transaction behaviour so learners can reason about schedules, serial equivalence and advanced concurrency strategies beyond individual isolation-level examples.
- **Learning objectives:**
- Represent interleaved operations as schedules and identify conflicts.
- Build a precedence graph and test conflict serializability.
- Explain predicate conflicts, serializable snapshot isolation and retries.
- Compare pessimistic and optimistic concurrency control.
- **Concepts:** transaction schedules and conflicts; conflict serializability and precedence graphs; predicate locking and SSI; optimistic concurrency and retries
- **Practical work:** Analyse inventory and booking schedules, classify them as serializable or not, and write a safe retry path for serialization failure.

#### Lesson 16.1 — Schedules, Conflicts and Anomalies

**Summary:** Represent transactions as ordered read and write operations and identify interleavings that affect correctness.

**Objectives:**
- Explain schedules, conflicts and anomalies using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A schedule orders operations from multiple transactions
- Conflicts occur when different transactions access the same data with at least one write
- A serial schedule provides a correctness reference

**Teaching sequence:**
1. Begin with the practical problem that schedules, conflicts and anomalies is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Two warehouse transactions both read stock=1 before either writes stock=0; show why two orders may reserve one item.

**Practical:** Create schedules for bank transfers and stock reservations; mark conflicts and explain possible final states.

**Common mistakes:** Memorising the name of schedules, conflicts and anomalies without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of schedules, conflicts and anomalies without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain schedules, conflicts and anomalies, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-concurrent-transaction-schedules.svg` — Separate transaction lanes show operation order on the same inventory item and how conflicting writes alter the outcome.

#### Lesson 16.2 — Conflict Serializability and Precedence Graphs

**Summary:** Build a precedence graph from conflicting operations and use cycles to decide whether a schedule is conflict-serializable.

**Objectives:**
- Explain conflict serializability and precedence graphs using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A directed edge Ti → Tj requires Ti to precede Tj
- Acyclic precedence graphs admit a serial order
- A directed cycle proves the schedule is not conflict-serializable

**Teaching sequence:**
1. Begin with the practical problem that conflict serializability and precedence graphs is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A schedule creates T1→T2 on one item and T2→T1 on another; the cycle proves it is not conflict-serializable.

**Practical:** Complete precedence graphs for four schedules and write a serial order for every acyclic graph.

**Common mistakes:** Memorising the name of conflict serializability and precedence graphs without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of conflict serializability and precedence graphs without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain conflict serializability and precedence graphs, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-precedence-graph-cycle.svg` — Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence.

#### Lesson 16.3 — Predicate Conflicts and Serializable Snapshot Isolation

**Summary:** Explain why row-level locks may not protect range-based business rules and how serializable systems detect dangerous dependency patterns.

**Objectives:**
- Explain predicate conflicts and serializable snapshot isolation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A predicate describes a set of rows, including rows not yet present
- A phantom enters a previously evaluated predicate result
- Serializable Snapshot Isolation tracks dangerous dependencies and may abort a transaction

**Teaching sequence:**
1. Begin with the practical problem that predicate conflicts and serializable snapshot isolation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Two doctors each see no appointment in a time slot and then both insert one; explain why locking only returned rows is insufficient.

**Practical:** Reproduce a write-skew or overlapping-booking scenario under a practice DBMS and document a serializable retry.

**Common mistakes:** Memorising the name of predicate conflicts and serializable snapshot isolation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of predicate conflicts and serializable snapshot isolation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain predicate conflicts and serializable snapshot isolation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-predicate-conflict-and-ssi.svg` — Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern.

#### Lesson 16.4 — Optimistic Concurrency, Retries and Idempotency

**Summary:** Compare optimistic and pessimistic concurrency approaches and design retry-safe operations that do not duplicate external effects.

**Objectives:**
- Explain optimistic concurrency, retries and idempotency using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Version columns detect stale client updates
- Conditional updates compare the expected version at write time
- Idempotency keys make retries safe for repeated commands

**Teaching sequence:**
1. Begin with the practical problem that optimistic concurrency, retries and idempotency is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An operator edits stock version 12 while another transaction commits version 13; the stale update changes no row and forces a reload.

**Practical:** Implement version-checked updates with two concurrent editors and add an idempotency key to a payment-like command.

**Common mistakes:** Memorising the name of optimistic concurrency, retries and idempotency without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of optimistic concurrency, retries and idempotency without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain optimistic concurrency, retries and idempotency, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-optimistic-concurrency-retry.svg` — A client reads a version, attempts a conditional write, checks whether one row changed and either commits or reloads with fresh state.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Schedules, Conflicts and Anomalies | 01-concurrent-transaction-schedules.svg | Separate transaction lanes show operation order on the same inventory item and how conflicting writes alter the outcome. |
| Conflict Serializability and Precedence Graphs | 02-precedence-graph-cycle.svg | Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence. |
| Predicate Conflicts and Serializable Snapshot Isolation | 03-predicate-conflict-and-ssi.svg | Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern. |
| Optimistic Concurrency, Retries and Idempotency | 04-optimistic-concurrency-retry.svg | A client reads a version, attempts a conditional write, checks whether one row changed and either commits or reloads with fresh state. |

### Chapter 17 — Database Security, Privacy and Governance

- **Directory:** chapters/17-database-security-privacy-and-governance
- **Status:** planned
- **Difficulty / estimated time:** advanced; 240 minutes.
- **Purpose:** Extend role management into a practical security model covering data sensitivity, secure transport, row-level isolation, audit evidence and responsible data lifecycle controls.
- **Learning objectives:**
- Create a database threat model and classify sensitive data.
- Explain authentication, authorization, encryption in transit and encryption at rest.
- Apply row-level security and tenant isolation without bypassing policies accidentally.
- Define retention, masking, audit and deletion controls for sensitive information.
- **Concepts:** data classification and threat modelling; credentials and encryption; row-level and column-level security; privacy, retention and governance
- **Practical work:** Design database security controls for a multi-tenant support system and test that one tenant cannot read another tenant's rows.

#### Lesson 17.1 — Threat Modelling and Data Classification

**Summary:** Identify database assets, actors, trust boundaries and threats, then classify data by confidentiality and business impact.

**Objectives:**
- Explain threat modelling and data classification using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A threat model maps assets, actors, boundaries and abuse paths
- Data classification determines required handling controls
- Preventive and detective controls produce different evidence

**Teaching sequence:**
1. Begin with the practical problem that threat modelling and data classification is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A support analyst needs customer contact details but must not see authentication tokens or full payment credentials.

**Practical:** Produce a threat model for a multi-tenant support database with assets, actors, abuse cases and mitigations.

**Common mistakes:** Memorising the name of threat modelling and data classification without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of threat modelling and data classification without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain threat modelling and data classification, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-database-threat-and-data-classification.svg` — Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary.

#### Lesson 17.2 — Authentication, Secrets and Encryption

**Summary:** Explain credential handling and database transport security, and distinguish encryption in transit from encryption at rest.

**Objectives:**
- Explain authentication, secrets and encryption using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- TLS protects data in transit between client and server
- Storage encryption protects database files or media
- Secret management controls credential creation, access, rotation and revocation

**Teaching sequence:**
1. Begin with the practical problem that authentication, secrets and encryption is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A production API reads a password from a secret store, validates the server certificate and connects with a role that cannot alter schemas.

**Practical:** Write a deployment checklist for TLS verification, credential storage, rotation, revocation and least-privilege roles.

**Common mistakes:** Memorising the name of authentication, secrets and encryption without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of authentication, secrets and encryption without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain authentication, secrets and encryption, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-database-security-layers.svg` — The stack shows identity and secret controls, encrypted transport, database authorization, protected storage and monitored audit evidence.

#### Lesson 17.3 — Row-Level Security and Tenant Isolation

**Summary:** Apply row-level policies and controlled views to isolate tenants, and test policy behaviour under the real application role.

**Objectives:**
- Explain row-level security and tenant isolation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Row-level policies filter or validate rows
- Tenant identity must come from a trusted server-side context
- Owners and bypass roles may behave differently from restricted application roles

**Teaching sequence:**
1. Begin with the practical problem that row-level security and tenant isolation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Tenant A requests an order belonging to Tenant B; the policy returns no row and rejects attempts to move records across tenants.

**Practical:** Build a two-tenant test and prove neither tenant can read or modify the other's records.

**Common mistakes:** Memorising the name of row-level security and tenant isolation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of row-level security and tenant isolation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain row-level security and tenant isolation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-row-level-tenant-isolation.svg` — Two tenant sessions query one physical table; a policy exposes only rows matching the trusted tenant context.

#### Lesson 17.4 — Privacy, Retention and Audit Governance

**Summary:** Define purpose, retention, access review and deletion controls for personal data while preserving required operational evidence.

**Objectives:**
- Explain privacy, retention and audit governance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Data minimisation limits collection and retention to a stated purpose
- Retention schedules cover source tables, logs, exports and derived copies
- Lineage identifies where sensitive data has been copied

**Teaching sequence:**
1. Begin with the practical problem that privacy, retention and audit governance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A customer requests account closure; access is disabled and data is removed or anonymised under policy without retaining unnecessary personal content in logs.

**Practical:** Create a data inventory and retention matrix for five customer fields, including backups and analytics exports.

**Common mistakes:** Memorising the name of privacy, retention and audit governance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of privacy, retention and audit governance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain privacy, retention and audit governance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-data-privacy-retention-lifecycle.svg` — Data is collected for a stated purpose, restricted to authorized use, reviewed against retention rules and deleted or anonymised under policy.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Threat Modelling and Data Classification | 01-database-threat-and-data-classification.svg | Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary. |
| Authentication, Secrets and Encryption | 02-database-security-layers.svg | The stack shows identity and secret controls, encrypted transport, database authorization, protected storage and monitored audit evidence. |
| Row-Level Security and Tenant Isolation | 03-row-level-tenant-isolation.svg | Two tenant sessions query one physical table; a policy exposes only rows matching the trusted tenant context. |
| Privacy, Retention and Audit Governance | 04-data-privacy-retention-lifecycle.svg | Data is collected for a stated purpose, restricted to authorized use, reviewed against retention rules and deleted or anonymised under policy. |

### Chapter 18 — Database Administration and Observability

- **Directory:** chapters/18-database-administration-and-observability
- **Status:** planned
- **Difficulty / estimated time:** advanced; 300 minutes.
- **Purpose:** Introduce repeatable database operations: configuration, workload observation, maintenance, capacity planning and incident response.
- **Learning objectives:**
- Describe a safe baseline for creating and configuring a database instance.
- Use system views and statistics to investigate sessions, locks and workload behaviour.
- Explain VACUUM, ANALYZE, autovacuum and index maintenance.
- Write incident runbooks for common availability and performance symptoms.
- **Concepts:** database instance and configuration; monitoring and system statistics; vacuum, analyze and maintenance; capacity and incident runbooks
- **Practical work:** Operate a practice database through a daily health review, a slow-query investigation, routine maintenance and a simulated connection incident.

#### Lesson 18.1 — Database Instance, Cluster and Configuration

**Summary:** Distinguish a server process, cluster, database and schema, and identify configuration choices that should be documented.

**Objectives:**
- Explain database instance, cluster and configuration using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A cluster contains managed database storage and configuration
- A database and schema are distinct logical boundaries
- Some parameters reload while others require restart

**Teaching sequence:**
1. Begin with the practical problem that database instance, cluster and configuration is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A PostgreSQL cluster contains separate databases for development and reporting, with schemas inside each database.

**Practical:** Create an instance inventory and safe baseline for connections, memory, logging and backups.

**Common mistakes:** Memorising the name of database instance, cluster and configuration without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of database instance, cluster and configuration without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain database instance, cluster and configuration, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-database-cluster-hierarchy.svg` — The hierarchy runs from server instance to cluster, database, schema, tables and indexes.

#### Lesson 18.2 — Monitoring Sessions, Locks and Workload

**Summary:** Use activity, wait-event and statistics views to identify busy queries, blocked sessions and connection pressure.

**Objectives:**
- Explain monitoring sessions, locks and workload using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Activity views show current backend and statement state
- Wait events identify resources a session is waiting for
- Aggregated statistics provide evidence about workload behaviour

**Teaching sequence:**
1. Begin with the practical problem that monitoring sessions, locks and workload is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A report waits behind an update left in an open transaction; learners identify the blocking session rather than tuning the waiting query.

**Practical:** Capture a monitoring snapshot during a test workload and diagnose one active query, one wait and one lock dependency.

**Common mistakes:** Memorising the name of monitoring sessions, locks and workload without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of monitoring sessions, locks and workload without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain monitoring sessions, locks and workload, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-database-observability-map.svg` — The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence.

#### Lesson 18.3 — VACUUM, ANALYZE and Routine Maintenance

**Summary:** Explain MVCC dead tuples, vacuum cleanup, planner statistics and the purpose of routine maintenance.

**Objectives:**
- Explain vacuum, analyze and routine maintenance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Updates and deletes can leave obsolete row versions
- VACUUM cleans versions that are no longer needed and maintains visibility information
- ANALYZE refreshes statistics used by the planner

**Teaching sequence:**
1. Begin with the practical problem that vacuum, analyze and routine maintenance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A frequently updated order-status table accumulates obsolete versions; the lesson explains reusable space and why it may not immediately return to the operating system.

**Practical:** Run controlled update/delete operations, inspect statistics before and after ANALYZE and explain autovacuum thresholds.

**Common mistakes:** Memorising the name of vacuum, analyze and routine maintenance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of vacuum, analyze and routine maintenance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain vacuum, analyze and routine maintenance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-vacuum-analyze-maintenance.svg` — Data changes create obsolete versions, VACUUM performs safe cleanup and ANALYZE updates statistics for planning.

#### Lesson 18.4 — Capacity, Incidents and Operational Runbooks

**Summary:** Build a runbook for connection exhaustion, disk pressure, blocking, slow queries and recovery verification.

**Objectives:**
- Explain capacity, incidents and operational runbooks using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Capacity signals include connections, disk, memory and replication lag
- Runbooks move from symptoms to evidence and controlled action
- Every recovery procedure ends with verification and documentation

**Teaching sequence:**
1. Begin with the practical problem that capacity, incidents and operational runbooks is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A database volume approaches capacity while a report query generates temporary files; the runbook distinguishes emergency containment from the permanent fix.

**Practical:** Write runbooks for connection exhaustion and a blocked transaction, including evidence, action, rollback and verification.

**Common mistakes:** Memorising the name of capacity, incidents and operational runbooks without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of capacity, incidents and operational runbooks without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain capacity, incidents and operational runbooks, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-database-incident-runbook.svg` — The path identifies a symptom, gathers logs and metrics, chooses a safe action, verifies the result and records prevention work.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Database Instance, Cluster and Configuration | 01-database-cluster-hierarchy.svg | The hierarchy runs from server instance to cluster, database, schema, tables and indexes. |
| Monitoring Sessions, Locks and Workload | 02-database-observability-map.svg | The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence. |
| VACUUM, ANALYZE and Routine Maintenance | 03-vacuum-analyze-maintenance.svg | Data changes create obsolete versions, VACUUM performs safe cleanup and ANALYZE updates statistics for planning. |
| Capacity, Incidents and Operational Runbooks | 04-database-incident-runbook.svg | The path identifies a symptom, gathers logs and metrics, chooses a safe action, verifies the result and records prevention work. |

### Chapter 19 — Distributed Databases and Scaling

- **Directory:** chapters/19-distributed-databases-and-scaling
- **Status:** planned
- **Difficulty / estimated time:** advanced; 300 minutes.
- **Purpose:** Build a practical mental model of distributed storage and coordination, separating partitioning, replication, consistency and distributed transactions.
- **Learning objectives:**
- Distinguish table partitioning, sharding and replication.
- Explain consistency, availability and partition tolerance in failure scenarios.
- Describe quorum and consensus as coordination tools.
- Trace a distributed transaction and identify cross-shard coordination cost.
- **Concepts:** partitioning, sharding and replication; consistency and quorum; distributed transactions and two-phase commit; routing, rebalancing and hot partitions
- **Practical work:** Design a two-shard order dataset, choose a replication policy and trace a node failure and a cross-shard transfer.

#### Lesson 19.1 — Partitioning, Sharding and Replication

**Summary:** Compare how data is divided, placed and copied, and select the mechanism that addresses a scaling or availability problem.

**Objectives:**
- Explain partitioning, sharding and replication using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Partitioning divides a logical dataset into pieces
- Sharding places partitions on separate nodes
- Replication maintains additional copies of data

**Teaching sequence:**
1. Begin with the practical problem that partitioning, sharding and replication is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A retailer partitions orders by month for maintenance and distributes customer ranges across nodes to spread writes.

**Practical:** Draw a placement plan for a large order table and state which problem partitioning, sharding and replication each address.

**Common mistakes:** Memorising the name of partitioning, sharding and replication without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of partitioning, sharding and replication without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain partitioning, sharding and replication, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-partition-shard-replica.svg` — The comparison shows one table split into partitions, partitions distributed across nodes and a shard copied to a replica.

#### Lesson 19.2 — Consistency Models, Quorums and Failure

**Summary:** Explain strong and eventual consistency and use a quorum example to reason about read and write acknowledgement during node failure.

**Objectives:**
- Explain consistency models, quorums and failure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Consistency models define when changes become visible
- A quorum requires a subset of replicas to acknowledge an operation
- A network partition separates nodes that cannot coordinate normally

**Teaching sequence:**
1. Begin with the practical problem that consistency models, quorums and failure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A profile update reaches two of three replicas while one node is unreachable; compare quorum and stale reads.

**Practical:** Calculate majority quorums for three and five nodes and explain behaviour under two network partitions.

**Common mistakes:** Memorising the name of consistency models, quorums and failure without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of consistency models, quorums and failure without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain consistency models, quorums and failure, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-replica-quorum-consistency.svg` — Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition.

#### Lesson 19.3 — Distributed Transactions and Two-Phase Commit

**Summary:** Trace a transaction that touches multiple participants and explain prepare, commit, coordinator failure and operational cost.

**Objectives:**
- Explain distributed transactions and two-phase commit using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Participants vote during prepare
- The coordinator persists one commit or abort decision
- Prepared transactions can retain locks while waiting for a final decision

**Teaching sequence:**
1. Begin with the practical problem that distributed transactions and two-phase commit is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A transfer debits an account on shard A and credits an account on shard B; trace what happens if one shard votes no or the coordinator fails.

**Practical:** Draw the two-phase commit message sequence for three participants and label failure and recovery points.

**Common mistakes:** Memorising the name of distributed transactions and two-phase commit without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of distributed transactions and two-phase commit without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain distributed transactions and two-phase commit, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-two-phase-commit-sequence.svg` — The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort.

#### Lesson 19.4 — Routing, Rebalancing and Hot Partitions

**Summary:** Design shard keys and routing rules, detect hot partitions, and explain the operational steps needed to rebalance data safely.

**Objectives:**
- Explain routing, rebalancing and hot partitions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A shard key maps records and requests to nodes
- Hot keys concentrate traffic even when row counts appear balanced
- Rebalancing copies data, catches up writes, verifies placement and changes routing

**Teaching sequence:**
1. Begin with the practical problem that routing, rebalancing and hot partitions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A celebrity customer generates many writes; learners evaluate why hashing only by customer_id may still concentrate load.

**Practical:** Create a shard-key decision record with locality, hot-key risk and a safe rebalance plan.

**Common mistakes:** Memorising the name of routing, rebalancing and hot partitions without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of routing, rebalancing and hot partitions without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain routing, rebalancing and hot partitions, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-shard-routing-rebalance.svg` — Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Partitioning, Sharding and Replication | 01-partition-shard-replica.svg | The comparison shows one table split into partitions, partitions distributed across nodes and a shard copied to a replica. |
| Consistency Models, Quorums and Failure | 02-replica-quorum-consistency.svg | Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition. |
| Distributed Transactions and Two-Phase Commit | 03-two-phase-commit-sequence.svg | The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort. |
| Routing, Rebalancing and Hot Partitions | 04-shard-routing-rebalance.svg | Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover. |

### Chapter 20 — Schema Evolution and Migration Lifecycle

- **Directory:** chapters/20-schema-evolution-and-migration-lifecycle
- **Status:** planned
- **Difficulty / estimated time:** advanced; 240 minutes.
- **Purpose:** Teach safe database change as a versioned production process, including compatibility, data backfills, migration testing and deployment sequencing.
- **Learning objectives:**
- Represent schema changes as versioned and reviewable migration files.
- Use expand-migrate-contract for rolling application deployments.
- Test migrations against realistic data and measure lock and rewrite risks.
- Choose rollback or roll-forward procedures and detect schema drift.
- **Concepts:** migration versioning and ordering; expand-migrate-contract; backfills and compatibility; migration tests and production release controls
- **Practical work:** Plan a production-safe change that replaces a legacy customer field while old and new application versions run concurrently.

#### Lesson 20.1 — Versioned Schema Migrations

**Summary:** Explain why schema changes need ordering, review and repeatability, and build a migration history for a small application.

**Objectives:**
- Explain versioned schema migrations using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A migration records a versioned schema or data change
- A migration history table records applied versions
- Schema drift occurs when actual and expected structures diverge

**Teaching sequence:**
1. Begin with the practical problem that versioned schema migrations is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Add preferred_name to Customer using a migration and confirm a new environment reaches the same schema by applying the full history.

**Practical:** Write two ordered migrations, apply them to clean and populated databases and compare the resulting schema.

**Common mistakes:** Memorising the name of versioned schema migrations without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of versioned schema migrations without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain versioned schema migrations, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-versioned-migration-history.svg` — Ordered migration files are applied to a database and a history table records every successful version.

#### Lesson 20.2 — Expand-Migrate-Contract and Backfills

**Summary:** Use compatibility-first schema changes so old and new application versions can coexist while data is copied or transformed.

**Objectives:**
- Explain expand-migrate-contract and backfills using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Expand adds the new representation without deleting the old one
- Backfills populate new fields in bounded, resumable batches
- Contract removes old fields only after all consumers migrate

**Teaching sequence:**
1. Begin with the practical problem that expand-migrate-contract and backfills is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Replace full_name with given_name and family_name while two application versions are serving traffic.

**Practical:** Write an expand-migrate-contract plan with deployment order, backfill checkpoints, validation queries and drop criteria.

**Common mistakes:** Memorising the name of expand-migrate-contract and backfills without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of expand-migrate-contract and backfills without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain expand-migrate-contract and backfills, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-expand-migrate-contract.svg` — The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation.

#### Lesson 20.3 — Migration Testing, Rollback and Roll-Forward

**Summary:** Test schema changes on representative data, examine lock and rewrite risks, and plan recovery that does not rely on wishful reversal.

**Objectives:**
- Explain migration testing, rollback and roll-forward using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Tests must include populated and empty schemas
- DDL may take locks or rewrite large tables
- Roll-forward may be safer when new data cannot be reversed

**Teaching sequence:**
1. Begin with the practical problem that migration testing, rollback and roll-forward is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Adding a NOT NULL field to a large table requires a staged backfill and validation rather than assuming the DDL is instantaneous.

**Practical:** Create migration tests for clean, populated, interrupted and post-migration states; document recovery options.

**Common mistakes:** Memorising the name of migration testing, rollback and roll-forward without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of migration testing, rollback and roll-forward without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain migration testing, rollback and roll-forward, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-migration-validation-and-recovery.svg` — Validation checks schema state, representative data, lock impact, failure handling and post-change invariants.

#### Lesson 20.4 — Zero-Downtime Releases and Schema Governance

**Summary:** Coordinate application releases, feature flags, compatibility windows and schema deprecation so changes remain controlled.

**Objectives:**
- Explain zero-downtime releases and schema governance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Rolling deployments run old and new application versions together
- Feature flags control transition behaviour
- Schema owners define compatibility, monitoring and removal criteria

**Teaching sequence:**
1. Begin with the practical problem that zero-downtime releases and schema governance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A new service version writes a new address structure while an older version is still serving requests; both remain compatible until rollout completes.

**Practical:** Create a release plan with deployment order, feature flags, monitoring signals, owner and legacy-column removal criteria.

**Common mistakes:** Memorising the name of zero-downtime releases and schema governance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of zero-downtime releases and schema governance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain zero-downtime releases and schema governance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-zero-downtime-schema-release.svg` — The sequence shows expansion, compatible deployment, adoption monitoring and delayed removal until every consumer has migrated.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Versioned Schema Migrations | 01-versioned-migration-history.svg | Ordered migration files are applied to a database and a history table records every successful version. |
| Expand-Migrate-Contract and Backfills | 02-expand-migrate-contract.svg | The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation. |
| Migration Testing, Rollback and Roll-Forward | 03-migration-validation-and-recovery.svg | Validation checks schema state, representative data, lock impact, failure handling and post-change invariants. |
| Zero-Downtime Releases and Schema Governance | 04-zero-downtime-schema-release.svg | The sequence shows expansion, compatible deployment, adoption monitoring and delayed removal until every consumer has migrated. |

### Chapter 21 — Capstone Project

- **Directory:** chapters/21-capstone-project
- **Status:** planned
- **Difficulty / estimated time:** advanced; 720 minutes.
- **Purpose:** Design, implement, secure, operate and defend a complete database for a realistic application using relational, transactional and operational skills.
- **Learning objectives:**
- Convert a written domain brief into requirements, ER diagrams and a justified relational schema.
- Implement keys, constraints, migrations and realistic sample data.
- Build a representative workload and validate transaction behaviour.
- Apply roles, connection management, backup and monitoring controls.
- Tune the workload using plans and measurements, then defend design trade-offs.
- **Concepts:** requirements and data modelling; schema implementation and constraints; workload and transaction testing; security and operational readiness; performance evidence and design defence
- **Practical work:** Deliver a working training-centre or order-management database with schema scripts, migrations, sample data, workload queries, role tests, backup verification and a measured performance report.

#### Lesson 21.1 — Model a Real Domain

**Summary:** Turn a written brief into a domain model, relationship diagram, candidate keys and an initial normalised schema.

**Objectives:**
- Explain model a real domain using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Requirements reveal entities, events and business rules
- The grain defines what one row represents
- Keys and cardinality express identity and relationship rules

**Teaching sequence:**
1. Begin with the practical problem that model a real domain is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Model a training centre with learners, instructors, course runs, enrolments, payments and certificates; define each table's row meaning.

**Practical:** Submit a requirements table, ER diagram, proposed relations, key choices and assumptions for stakeholder confirmation.

**Common mistakes:** Memorising the name of model a real domain without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of model a real domain without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain model a real domain, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-capstone-requirements-to-data-model.svg` — The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema.

#### Lesson 21.2 — Build the Schema and Enforce Integrity

**Summary:** Implement the approved schema using versioned DDL, keys, constraints and an initial migration.

**Objectives:**
- Explain build the schema and enforce integrity using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- DDL creates database objects and rules
- Constraints encode business invariants at the data boundary
- Migration ordering respects dependencies

**Teaching sequence:**
1. Begin with the practical problem that build the schema and enforce integrity is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Implement Learner, Course, CourseRun and Enrolment with keys, fee and status constraints, creating objects in dependency order.

**Practical:** Commit schema and migration files; provide one successful insert and one rejected insert for every important invariant.

**Common mistakes:** Memorising the name of build the schema and enforce integrity without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of build the schema and enforce integrity without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain build the schema and enforce integrity, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-capstone-schema-integrity.svg` — The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests.

#### Lesson 21.3 — Load Data and Implement the Workload

**Summary:** Load representative data and implement core reads and writes with transaction boundaries and automated checks.

**Objectives:**
- Explain load data and implement the workload using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Parent rows load before dependent rows
- Reproducible seed data enables repeatable tests
- Business operations should use transaction boundaries that match their invariants

**Teaching sequence:**
1. Begin with the practical problem that load data and implement the workload is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An enrolment transaction checks seat availability, creates an enrolment and updates the seat count without allowing two concurrent sessions to reserve the final seat.

**Practical:** Load reproducible data, run workload scripts and provide evidence for success, invalid operations and rollback.

**Common mistakes:** Memorising the name of load data and implement the workload without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of load data and implement the workload without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain load data and implement the workload, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-capstone-data-load-workload.svg` — Deterministic data generation, dependency-ordered loading and integrity checks precede the representative application workload.

#### Lesson 21.4 — Secure and Operate the Database

**Summary:** Create application roles, protect sensitive data, control connections, verify backups and monitor operational health.

**Objectives:**
- Explain secure and operate the database using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Object ownership differs from application privileges
- Least-privilege roles separate writing and reporting capabilities
- A backup is proven only by a verified restore

**Teaching sequence:**
1. Begin with the practical problem that secure and operate the database is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** The application role can create orders but cannot alter tables; reporting can read an approved view; migrations use a separate owner role.

**Practical:** Submit grants, a permission test matrix, backup and restore evidence, and a short operational health report.

**Common mistakes:** Memorising the name of secure and operate the database without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of secure and operate the database without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain secure and operate the database, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-capstone-security-operations.svg` — The deployment identifies the schema owner, restricted application and reporting roles, protected backup destination and monitoring evidence.

#### Lesson 21.5 — Tune and Defend the Design

**Summary:** Measure the stated workload, inspect query plans, create only justified indexes and defend the final architecture with evidence.

**Objectives:**
- Explain tune and defend the design using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A baseline captures the initial workload performance
- Query plans reveal operators and estimated work
- Index decisions trade read speed against write and storage costs

**Teaching sequence:**
1. Begin with the practical problem that tune and defend the design is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A composite index improves enrolment lookups but increases insert cost; the report explains whether the workload justifies it.

**Practical:** Submit schema and migrations, tests, access matrix, restore proof, query plans, benchmark table and design defence.

**Common mistakes:** Memorising the name of tune and defend the design without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of tune and defend the design without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain tune and defend the design, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/05-capstone-performance-defence.svg` — Baseline and tuned plans are compared alongside read benefit, write cost, storage cost and the decision to keep or revert.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Model a Real Domain | 01-capstone-requirements-to-data-model.svg | The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema. |
| Build the Schema and Enforce Integrity | 02-capstone-schema-integrity.svg | The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests. |
| Load Data and Implement the Workload | 03-capstone-data-load-workload.svg | Deterministic data generation, dependency-ordered loading and integrity checks precede the representative application workload. |
| Secure and Operate the Database | 04-capstone-security-operations.svg | The deployment identifies the schema owner, restricted application and reporting roles, protected backup destination and monitoring evidence. |
| Tune and Defend the Design | 05-capstone-performance-defence.svg | Baseline and tuned plans are compared alongside read benefit, write cost, storage cost and the decision to keep or revert. |

### Chapter 22 — Final Assessment and Next Steps

- **Directory:** chapters/22-final-assessment-and-next-steps
- **Status:** planned
- **Difficulty / estimated time:** advanced; 300 minutes.
- **Purpose:** Verify the learner's ability to reason about database behaviour, design a sound schema, secure it, investigate performance and choose a sensible next learning path.
- **Learning objectives:**
- Audit mastery against every course outcome and identify gaps.
- Complete a timed assessment covering concepts, SQL interpretation and applied reasoning.
- Solve an integrated case involving modelling, integrity, concurrency, security and recovery.
- Select a next specialisation using demonstrated strengths and a concrete portfolio plan.
- **Concepts:** outcome-based self-assessment; written and practical assessment; integrated database case analysis; professional pathways and portfolio evidence
- **Practical work:** Complete a readiness checklist, a timed written and practical assessment, and an integrated database case before choosing the next specialisation.

#### Lesson 22.1 — Consolidated Self-Assessment

**Summary:** Review every course outcome, classify evidence of mastery and create a targeted remediation plan.

**Objectives:**
- Explain consolidated self-assessment using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Competency evidence is an artefact or performance demonstrating a skill
- A mastery gap is an outcome not yet explained or performed reliably
- A remediation plan defines practice and a test of improvement

**Teaching sequence:**
1. Begin with the practical problem that consolidated self-assessment is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A learner can explain ACID but has not reproduced an isolation anomaly; conceptual confidence and practical evidence must be assessed separately.

**Practical:** Complete an outcome matrix with evidence, confidence, gaps and a practical test for improvement.

**Common mistakes:** Memorising the name of consolidated self-assessment without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of consolidated self-assessment without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain consolidated self-assessment, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-dbms-outcome-mastery-map.svg` — The matrix connects modelling, storage, query, indexing, transactions, recovery, security and operations to artefacts or remediation tasks.

#### Lesson 22.2 — Mock Final Assessment

**Summary:** Complete a timed written assessment and a practical database task, then mark the work against explicit criteria.

**Objectives:**
- Explain mock final assessment using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- An assessment blueprint defines course-outcome coverage
- A rubric states the criteria for quality
- Practical validation proves database behaviour

**Teaching sequence:**
1. Begin with the practical problem that mock final assessment is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A mock exam asks for an order schema, transaction-anomaly analysis and a recovery method for a short incident.

**Practical:** Complete the timed paper and a practical task in a fresh database; submit answers, SQL and a self-marked rubric.

**Common mistakes:** Memorising the name of mock final assessment without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of mock final assessment without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain mock final assessment, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-final-assessment-blueprint.svg` — The assessment includes knowledge questions, applied scenarios, a practical database task and evidence-based reflection.

#### Lesson 22.3 — Integrated DBMS Case Study

**Summary:** Solve one integrated case requiring schema design, constraints, workload reasoning, transaction safety, recovery and access control.

**Objectives:**
- Explain integrated dbms case study using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- An integrated scenario combines several course competencies
- Trade-off analysis compares benefits, risks and costs
- Acceptance evidence demonstrates the design meets requirements

**Teaching sequence:**
1. Begin with the practical problem that integrated dbms case study is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A clinic appointment system must prevent double booking, protect patient notes, survive failed updates and support daily reporting.

**Practical:** Produce an ER diagram, schema sketch, integrity rules, transaction explanation, role matrix, backup plan and performance test.

**Common mistakes:** Memorising the name of integrated dbms case study without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of integrated dbms case study without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain integrated dbms case study, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-integrated-case-study-path.svg` — The case combines modelling, constraints, transaction safety, security, recovery and measured performance.

#### Lesson 22.4 — Where DBMS Skills Take You Next

**Summary:** Choose a focused next step in database administration, backend engineering, data engineering or database internals and define a portfolio artefact.

**Objectives:**
- Explain where dbms skills take you next using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Database administrators focus on reliability, access, maintenance and recovery
- Backend engineers focus on data models and service transaction boundaries
- Data engineers focus on ingestion, transformation, warehouses and distributed workloads

**Teaching sequence:**
1. Begin with the practical problem that where dbms skills take you next is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A learner with strong schema and transaction reasoning but limited operational experience chooses a database operations project with monitoring and restore verification.

**Practical:** Write a one-page next-step plan with pathway, rationale, portfolio deliverable and acceptance checklist.

**Common mistakes:** Memorising the name of where dbms skills take you next without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of where dbms skills take you next without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain where dbms skills take you next, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-dbms-professional-pathways.svg` — Shared database foundations branch into database administration, backend engineering, data engineering and database internals.

#### Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Consolidated Self-Assessment | 01-dbms-outcome-mastery-map.svg | The matrix connects modelling, storage, query, indexing, transactions, recovery, security and operations to artefacts or remediation tasks. |
| Mock Final Assessment | 02-final-assessment-blueprint.svg | The assessment includes knowledge questions, applied scenarios, a practical database task and evidence-based reflection. |
| Integrated DBMS Case Study | 03-integrated-case-study-path.svg | The case combines modelling, constraints, transaction safety, security, recovery and measured performance. |
| Where DBMS Skills Take You Next | 04-dbms-professional-pathways.svg | Shared database foundations branch into database administration, backend engineering, data engineering and database internals. |

## Course Progression Map

1–8. Foundations: DBMS, storage, relational modelling, normalisation, query execution, indexing, transactions and recovery.
9. Multi-User Databases
10. Modern Database Families
11. Relational Model and Algebra
12. Database Architecture and Data Independence
13. Integrity Constraints and Declarative Rules
14. Functional Dependencies and Advanced Normal Forms
15. Views and Database Programmability
16. Concurrency Control and Serializability
17. Database Security, Privacy and Governance
18. Database Administration and Observability
19. Distributed Databases and Scaling
20. Schema Evolution and Migration Lifecycle
21. Capstone Project
22. Final Assessment and Next Steps

## Assessment Framework

Lesson assessments test explanation and application; chapter assessments combine concepts, scenarios and practical work; the capstone integrates design, integrity, workload, security, backup and performance; the final assessment combines written reasoning and a practical case.

## Visual Learning Framework

Every visualisable planned lesson in Chapters 9–22 has an original SVG under its chapter assets/svg directory and an exact lesson reference. Existing completed lesson assets are preserved. New diagrams use responsive viewBoxes, accessible titles and descriptions, readable labels and no external dependencies.

## Chapter Completion Requirements

- 22 meaningful chapters, within the mandatory 18–25 range.
- 4–8 purposeful lessons per chapter.
- Every planned lesson has objectives, concepts, teaching sequence, worked example, practical task, common mistakes, assessment and expected outcome.
- Every planned lesson with a visual concept has its own original SVG and exact lesson reference.
- Completed and published manuscripts remain unchanged.
- Planned manuscripts remain planned until fully written, reviewed and verified.

> **DBMS target:** 22 chapters · 90 lessons · 47 planned lessons · 87 SVG assets (31 existing + 56 new).
> **Status:** lesson specifications and SVG assets are generated; live publication is not yet verified.
