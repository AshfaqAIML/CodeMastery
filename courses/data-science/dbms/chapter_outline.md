# DBMS — Chapter Outline

> Course ID `DBMS` · domain `data-science` · 12 chapters · 47 lessons (3 published; 32 completed manuscripts; 12 planned).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Normalization, ACID, indexing, transactions, and concurrency. How real databases are designed. Designing databases that scale. The course is designed as a complete beginner-to-competency journey: What a DBMS Is → How Databases Store Data → Relational Modelling → Normalisation, Properly → How Queries Execute → Indexing, Properly → Transactions and Isolation → Reliability: Logging, Recovery, Replication → Multi-User Databases → Modern Database Families → Capstone Project → Final Assessment and Next Steps.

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

### Chapter 9 — Multi-User Databases

- **Directory:** `chapters/09-multi-user-databases`
- **Purpose:** Run a database others can safely use: users, roles, permissions and the audit trail that answers 'who did what'.
- **Learning objectives:**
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

### Chapter 10 — Modern Database Families

- **Directory:** `chapters/10-modern-database-families`
- **Purpose:** Place the relational model in the wider world: OLTP versus OLAP, column stores, NoSQL families and distributed SQL.
- **Learning objectives:**
  - Explain why operational and analytical workloads want different systems.
  - Explain columnar layout and why analytics love it.
  - Compare document, key-value and graph stores honestly, without fashion.
  - Explain the consistency trade-offs that come with spreading a database out.
- **Concepts:** OLTP vs OLAP; column stores; NoSQL families; distributed SQL.
- **Lessons:**
  - 1. OLTP versus OLAP *(planned)*
  - 2. Column Stores, Gently *(planned)*
  - 3. NoSQL Families and When They Fit *(planned)*
  - 4. Distributed SQL, Gently *(planned)*
- **Practical work:** Learners choose a database for four realistic scenarios and defend each choice against the obvious alternative.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Multi-User Databases)
- **Expected competencies:** Can you, in your own words and without notes, explain why operational and analytical workloads want different systems?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Design, build and defend one real database end to end: schema, indexes, transactions and a tuning report.
- **Learning objectives:**
  - Turn a written brief into a normalised, key-correct schema.
  - Implement the schema, load realistic data and write the core queries.
  - Index for a stated workload, measure and defend every design choice.
- **Concepts:** schema design; index tuning; design defence.
- **Lessons:**
  - 1. Model a Real Domain *(planned)*
  - 2. Build and Load It *(planned)*
  - 3. Tune and Defend the Design *(planned)*
- **Practical work:** Learners deliver a working database with a workload-tuned index set and a written design defence.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Modern Database Families)
- **Expected competencies:** Can you, in your own words and without notes, turn a written brief into a normalised, key-correct schema?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner toward data engineering or deeper database internals.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue toward data engineering or database internals with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where DBMS Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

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

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important DBMS terminology (for example: files vs database systems, concurrency and recovery, database families, pages and files, record layout, disk vs memory, buffering, entities and relationships) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches how database systems work and how to design for them. Writing SQL queries in depth belongs to the SQL course; running databases in production at scale belongs to the Data Engineering course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
