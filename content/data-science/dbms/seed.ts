/**
 * DBMS publication adapter. Subject stays COMING_SOON while 56 lessons are planned.
 * This file is a staging adapter; it has not been run against a database in this PR.
 */
import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { readFileSync } from "node:fs"
import { resolve, posix } from "node:path"
import { subjectsPart1 } from "../../../prisma/seed-subjects-1"

const subject: any = {
  "slug": "dbms",
  "name": "DBMS",
  "tagline": "Understand how database systems store, protect, query and coordinate data.",
  "description": "A 22-chapter Database Management Systems course covering storage, relational design, normalisation, query execution, indexing, transactions, recovery, access control, relational theory, architecture, integrity, programmability, concurrency, security, administration, distributed databases, schema evolution, a capstone and final assessment. The source library contains 31 completed manuscripts, three preserved original introductions and 56 planned lesson pages.",
  "icon": "Database",
  "color": "oklch(0.7 0.13 200)",
  "category": "Data",
  "order": 9,
  "status": "COMING_SOON",
  "modules": [
    {
      "slug": "chapter-01",
      "title": "Chapter 1 — What a DBMS Is",
      "summary": "Define the DBMS by the guarantees it gives, preview its three famous levers — normalisation, transactions and indexing — and tour the database family tree.",
      "order": 1,
      "difficulty": "beginner",
      "estimatedMinutes": 150,
      "tutorials": [
        {
          "slug": "what-a-dbms-is-and-why-it-isnt-just-a-file",
          "title": "What a DBMS Is, and Why It Isn't Just a File",
          "summary": "Explain the guarantees a database system adds over raw files.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/01-what-a-dbms-is/lessons/01-what-a-dbms-is-and-why-it-isnt-just-a-file.md"
        },
        {
          "slug": "normalization",
          "title": "Normalization",
          "summary": "Explain why structured, non-redundant design pays for itself at preview level.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "legacySlug": "normalization"
        },
        {
          "slug": "acid-and-transactions",
          "title": "ACID and Transactions",
          "summary": "Explain the transaction promise and its four guarantees at preview level.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "legacySlug": "acid-and-transactions"
        },
        {
          "slug": "indexing",
          "title": "Indexing",
          "summary": "Explain how indexes make lookups fast and what they cost at preview level.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "legacySlug": "indexing"
        },
        {
          "slug": "a-tour-of-database-types",
          "title": "A Tour of Database Types",
          "summary": "Place relational, document, key-value and graph families on an honest map.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 5,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/01-what-a-dbms-is/lessons/05-a-tour-of-database-types.md"
        }
      ]
    },
    {
      "slug": "chapter-02",
      "title": "Chapter 2 — How Databases Store Data",
      "summary": "Open the storage engine: pages, records and the buffer pool — the machinery behind every query you will ever write.",
      "order": 2,
      "difficulty": "beginner",
      "estimatedMinutes": 160,
      "tutorials": [
        {
          "slug": "from-files-to-pages",
          "title": "From Files to Pages",
          "summary": "Explain the page model and why databases never read 'a row' from disk.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/02-how-databases-store-data/lessons/01-from-files-to-pages.md"
        },
        {
          "slug": "rows-and-records-on-disk",
          "title": "Rows and Records on Disk",
          "summary": "Explain record layout, headers and the cost of variable-length fields.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/02-how-databases-store-data/lessons/02-rows-and-records-on-disk.md"
        },
        {
          "slug": "how-tables-live-on-disk",
          "title": "How Tables Live on Disk",
          "summary": "Connect CREATE TABLE to the files and pages it creates.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/02-how-databases-store-data/lessons/03-how-tables-live-on-disk.md"
        },
        {
          "slug": "the-buffer-pool-gently",
          "title": "The Buffer Pool, Gently",
          "summary": "Explain how a database caches pages and why repeated reads are much faster.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/02-how-databases-store-data/lessons/04-the-buffer-pool-gently.md"
        }
      ]
    },
    {
      "slug": "chapter-03",
      "title": "Chapter 3 — Relational Modelling",
      "summary": "Turn real-world requirements into honest schemas: entities, relationships, keys and diagrams that survive review.",
      "order": 3,
      "difficulty": "beginner",
      "estimatedMinutes": 180,
      "tutorials": [
        {
          "slug": "entities-and-relationships",
          "title": "Entities and Relationships",
          "summary": "Extract things and connections from a written requirement.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/03-relational-modelling/lessons/01-entities-and-relationships.md"
        },
        {
          "slug": "keys-primary-and-foreign",
          "title": "Keys: Primary and Foreign",
          "summary": "Choose primary keys deliberately and connect tables with foreign keys.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/03-relational-modelling/lessons/02-keys-primary-and-foreign.md"
        },
        {
          "slug": "er-diagrams-read-and-drawn",
          "title": "ER Diagrams, Read and Drawn",
          "summary": "Read and draw entity-relationship diagrams that others can use.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/03-relational-modelling/lessons/03-er-diagrams-read-and-drawn.md"
        },
        {
          "slug": "cardinality-in-practice",
          "title": "Cardinality in Practice",
          "summary": "Get one-to-one, one-to-many and many-to-many right with join tables.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/03-relational-modelling/lessons/04-cardinality-in-practice.md"
        }
      ]
    },
    {
      "slug": "chapter-04",
      "title": "Chapter 4 — Normalisation, Properly",
      "summary": "Take the published preview to working skill: the normal forms by example, and the deliberate decision to denormalise.",
      "order": 4,
      "difficulty": "beginner",
      "estimatedMinutes": 210,
      "tutorials": [
        {
          "slug": "why-redundancy-hurts",
          "title": "Why Redundancy Hurts",
          "summary": "Reproduce insert, update and delete anomalies in a redundant table.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/04-normalisation-properly/lessons/01-why-redundancy-hurts.md"
        },
        {
          "slug": "first-to-third-normal-form",
          "title": "First to Third Normal Form",
          "summary": "Apply each normal form with everyday examples and clear rules.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/04-normalisation-properly/lessons/02-first-to-third-normal-form.md"
        },
        {
          "slug": "denormalisation-deliberately",
          "title": "Denormalisation, Deliberately",
          "summary": "Trade integrity for read speed on purpose, with the costs written down.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/04-normalisation-properly/lessons/03-denormalisation-deliberately.md"
        },
        {
          "slug": "anomalies-you-now-avoid",
          "title": "Anomalies You Now Avoid",
          "summary": "Verify the normalised design against the anomaly checklist.",
          "difficulty": "beginner",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/04-normalisation-properly/lessons/04-anomalies-you-now-avoid.md"
        }
      ]
    },
    {
      "slug": "chapter-05",
      "title": "Chapter 5 — How Queries Execute",
      "summary": "Follow a query through the engine: parse, plan, execute — and read the plan the way professionals tune with.",
      "order": 5,
      "difficulty": "intermediate",
      "estimatedMinutes": 210,
      "tutorials": [
        {
          "slug": "how-a-query-gets-executed",
          "title": "How a Query Gets Executed",
          "summary": "Follow one SQL statement through parsing, planning and execution.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/05-how-queries-execute/lessons/01-how-a-query-gets-executed.md"
        },
        {
          "slug": "the-operators-that-do-the-work",
          "title": "The Operators That Do the Work",
          "summary": "Explain scans, joins and sorts as the engine's building blocks.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/05-how-queries-execute/lessons/02-the-operators-that-do-the-work.md"
        },
        {
          "slug": "reading-query-plans",
          "title": "Reading Query Plans",
          "summary": "Interpret EXPLAIN output and find the expensive step.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/05-how-queries-execute/lessons/03-reading-query-plans.md"
        },
        {
          "slug": "making-queries-faster",
          "title": "Making Queries Faster",
          "summary": "Apply the standard tuning moves and measure each one.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/05-how-queries-execute/lessons/04-making-queries-faster.md"
        }
      ]
    },
    {
      "slug": "chapter-06",
      "title": "Chapter 6 — Indexing, Properly",
      "summary": "Take the published preview into the engine: B-tree structure, index design and the writes that indexes tax.",
      "order": 6,
      "difficulty": "intermediate",
      "estimatedMinutes": 210,
      "tutorials": [
        {
          "slug": "what-an-index-is-physically",
          "title": "What an Index Is, Physically",
          "summary": "Explain an index as a sorted structure pointing back to rows.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/06-indexing-properly/lessons/01-what-an-index-is-physically.md"
        },
        {
          "slug": "b-trees-the-workhorse",
          "title": "B-Trees, the Workhorse",
          "summary": "Explain why balanced trees keep lookups logarithmic and inserts safe.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/06-indexing-properly/lessons/02-b-trees-the-workhorse.md"
        },
        {
          "slug": "composite-and-covering-indexes",
          "title": "Composite and Covering Indexes",
          "summary": "Design multi-column and covering indexes for real queries.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/06-indexing-properly/lessons/03-composite-and-covering-indexes.md"
        },
        {
          "slug": "when-indexes-hurt",
          "title": "When Indexes Hurt",
          "summary": "Quantify the write and storage costs and stop over-indexing.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/06-indexing-properly/lessons/04-when-indexes-hurt.md"
        }
      ]
    },
    {
      "slug": "chapter-07",
      "title": "Chapter 7 — Transactions and Isolation",
      "summary": "Deepen the published ACID preview: isolation levels, their anomalies, and the locking machinery that enforces them.",
      "order": 7,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "transactions-properly",
          "title": "Transactions, Properly",
          "summary": "Use begin, commit and rollback to group work into all-or-nothing units.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/07-transactions-and-isolation/lessons/01-transactions-properly.md"
        },
        {
          "slug": "isolation-levels-and-their-anomalies",
          "title": "Isolation Levels and Their Anomalies",
          "summary": "Explain dirty, non-repeatable and phantom reads and the levels that prevent them.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/07-transactions-and-isolation/lessons/02-isolation-levels-and-their-anomalies.md"
        },
        {
          "slug": "locking-two-phase",
          "title": "Locking, Two-Phase",
          "summary": "Explain locks and the two-phase discipline that keeps schedules correct.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/07-transactions-and-isolation/lessons/03-locking-two-phase.md"
        },
        {
          "slug": "deadlocks-and-mvcc-gently",
          "title": "Deadlocks and MVCC, Gently",
          "summary": "Explain deadlock detection and how multi-version concurrency avoids blocking readers.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/07-transactions-and-isolation/lessons/04-deadlocks-and-mvcc-gently.md"
        }
      ]
    },
    {
      "slug": "chapter-08",
      "title": "Chapter 8 — Reliability: Logging, Recovery, Replication",
      "summary": "Learn why databases survive crashes: write-ahead logging, checkpointing, backups and replication concepts.",
      "order": 8,
      "difficulty": "intermediate",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "write-ahead-logging",
          "title": "Write-Ahead Logging",
          "summary": "Explain how the log records intent before data changes and why that wins.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/08-reliability-logging-recovery-replication/lessons/01-write-ahead-logging.md"
        },
        {
          "slug": "crash-recovery",
          "title": "Crash Recovery",
          "summary": "Explain redo and undo recovery from a crash, step by step.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/08-reliability-logging-recovery-replication/lessons/02-crash-recovery.md"
        },
        {
          "slug": "backup-and-restore-practiced",
          "title": "Backup and Restore, Practiced",
          "summary": "Take a consistent backup and prove it by restoring it.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/08-reliability-logging-recovery-replication/lessons/03-backup-and-restore-practiced.md"
        },
        {
          "slug": "replication-concepts",
          "title": "Replication Concepts",
          "summary": "Explain primary/standby replication and what it does and does not guarantee.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/08-reliability-logging-recovery-replication/lessons/04-replication-concepts.md"
        }
      ]
    },
    {
      "slug": "chapter-09",
      "title": "Chapter 9 — Multi-User Databases",
      "summary": "Operate a shared database safely by separating identities, capabilities and ownership, controlling connection use, and creating an evidence trail for important changes.",
      "order": 9,
      "difficulty": "intermediate",
      "estimatedMinutes": 210,
      "tutorials": [
        {
          "slug": "users-roles-and-grants",
          "title": "Users, Roles and Grants",
          "summary": "Design access with roles and grant exactly what each job needs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "sourcePath": "courses/data-science/dbms/chapters/09-multi-user-databases/lessons/01-users-roles-and-grants.md"
        },
        {
          "slug": "least-privilege-in-practice",
          "title": "Least Privilege in Practice",
          "summary": "Restrict table, column and operation access to the minimum needed, then prove the policy with explicit allow-and-deny tests.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/09-multi-user-databases/lessons/02-least-privilege-in-practice.md",
          "visual": {
            "filename": "02-least-privilege-permission-matrix.svg",
            "title": "Least-privilege permission matrix",
            "description": "A role-to-action matrix distinguishes permitted support and reporting operations from prohibited access to payment data and schema changes."
          }
        },
        {
          "slug": "connection-handling",
          "title": "Connection Handling",
          "summary": "Explain the cost of database sessions, identify exhaustion symptoms, and size and use a connection pool without hiding long transactions.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/09-multi-user-databases/lessons/03-connection-handling.md",
          "visual": {
            "filename": "03-connection-pool-request-flow.svg",
            "title": "Application requests flow through a bounded connection pool",
            "description": "Requests wait for a limited set of connections; a checked-out connection runs a short transaction and returns to the pool."
          }
        },
        {
          "slug": "auditing-who-did-what",
          "title": "Auditing: Who Did What",
          "summary": "Choose database and application audit events, protect logs from tampering, and retain only the information needed for accountability.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/09-multi-user-databases/lessons/04-auditing-who-did-what.md",
          "visual": {
            "filename": "04-audit-event-lifecycle.svg",
            "title": "Audit events move from capture to protected review",
            "description": "A meaningful action creates a structured event that is redacted, correlated, protected, reviewed and disposed of under a retention policy."
          }
        }
      ]
    },
    {
      "slug": "chapter-10",
      "title": "Chapter 10 — Modern Database Families",
      "summary": "Choose database technologies by workload and data relationships rather than by trend. Compare operational, analytical, relational, non-relational and distributed systems with explicit trade-offs.",
      "order": 10,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "oltp-versus-olap",
          "title": "OLTP versus OLAP",
          "summary": "Classify a workload by transaction size, concurrency, latency, scan volume and analytical purpose.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/10-modern-database-families/lessons/01-oltp-versus-olap.md",
          "visual": {
            "filename": "01-oltp-vs-olap-workloads.svg",
            "title": "OLTP and OLAP optimise for different work",
            "description": "The comparison contrasts small concurrent transactional changes with large analytical scans, aggregations and historical comparisons."
          }
        },
        {
          "slug": "column-stores-gently",
          "title": "Column Stores, Gently",
          "summary": "Explain row-oriented and column-oriented layouts, compression, projection and vectorised processing, including write and maintenance trade-offs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/10-modern-database-families/lessons/02-column-stores-gently.md",
          "visual": {
            "filename": "02-row-store-vs-column-store.svg",
            "title": "The same records can be laid out by row or by column",
            "description": "One panel groups fields record by record; another groups values column by column to illustrate projection and avoided reads."
          }
        },
        {
          "slug": "nosql-families-and-when-they-fit",
          "title": "NoSQL Families and When They Fit",
          "summary": "Compare key-value, document and graph databases by data shape, query needs, consistency expectations and operational cost.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/10-modern-database-families/lessons/03-nosql-families-and-when-they-fit.md",
          "visual": {
            "filename": "03-nosql-data-model-families.svg",
            "title": "Three NoSQL families organise information in different ways",
            "description": "The illustration contrasts a key-to-value lookup, a nested document and a graph of connected entities."
          }
        },
        {
          "slug": "distributed-sql-gently",
          "title": "Distributed SQL, Gently",
          "summary": "Describe how SQL databases spread data across machines, including partition placement, replication, coordination, latency and failure trade-offs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/10-modern-database-families/lessons/04-distributed-sql-gently.md",
          "visual": {
            "filename": "04-distributed-sql-placement.svg",
            "title": "A distributed SQL query is routed to data partitions and replicas",
            "description": "A coordinator identifies the owning partitions, communicates with replicas and coordinates transaction decisions."
          }
        }
      ]
    },
    {
      "slug": "chapter-11",
      "title": "Chapter 11 — Relational Model and Algebra",
      "summary": "Move from practical schema design to the formal relational model that explains what tables represent and why relational query operations compose predictably.",
      "order": 11,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "relations-attributes-and-tuples",
          "title": "Relations, Attributes and Tuples",
          "summary": "Explain the formal relation model and distinguish a relation schema, a tuple, an attribute, a domain and a relation instance.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/11-relational-model-and-algebra/lessons/01-relations-attributes-and-tuples.md",
          "visual": {
            "filename": "01-relation-schema-and-tuples.svg",
            "title": "A relation schema defines attributes and a relation instance contains tuples",
            "description": "The table shows typed attributes, key identity and individual tuples, while a side label distinguishes schema from instance."
          }
        },
        {
          "slug": "keys-and-integrity-in-the-relational-model",
          "title": "Keys and Integrity in the Relational Model",
          "summary": "Explain superkeys, candidate keys, primary keys and referential integrity as formal rules on valid relation instances.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/11-relational-model-and-algebra/lessons/02-keys-and-integrity-in-the-relational-model.md",
          "visual": {
            "filename": "02-relational-integrity-links.svg",
            "title": "Keys and foreign keys connect valid relation instances",
            "description": "A parent Learner relation supplies a key; Enrolment rows reference that key. Duplicate identifiers and missing references are invalid."
          }
        },
        {
          "slug": "relational-algebra-selection-projection-and-sets",
          "title": "Relational Algebra: Selection, Projection and Sets",
          "summary": "Evaluate selection, projection, rename, union, difference and Cartesian product as operations that transform relations.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/11-relational-model-and-algebra/lessons/03-relational-algebra-selection-projection-and-sets.md",
          "visual": {
            "filename": "03-basic-relational-algebra-operators.svg",
            "title": "Relational algebra transforms an input relation into a result relation",
            "description": "The visual shows selection filtering tuples, projection retaining chosen attributes, and set operators combining compatible relations."
          }
        },
        {
          "slug": "joins-semi-joins-and-relational-division",
          "title": "Joins, Semi-Joins and Relational Division",
          "summary": "Use relational joins to combine related tuples and relational division to express requirements involving all members of a set.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/11-relational-model-and-algebra/lessons/04-joins-semi-joins-and-relational-division.md",
          "visual": {
            "filename": "04-relational-joins-and-division.svg",
            "title": "Joins combine matching rows while division checks every required relationship",
            "description": "Learner, Enrolment and a required-course set combine to return learners connected to every required course."
          }
        }
      ]
    },
    {
      "slug": "chapter-12",
      "title": "Chapter 12 — Database Architecture and Data Independence",
      "summary": "Explain how a DBMS separates user views, logical structure, physical storage and application deployment so that parts of a database system can evolve independently.",
      "order": 12,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "the-three-schema-architecture",
          "title": "The Three-Schema Architecture",
          "summary": "Explain external, conceptual and internal schemas and how mappings separate application views from stored representation.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/12-database-architecture-and-data-independence/lessons/01-the-three-schema-architecture.md",
          "visual": {
            "filename": "01-three-schema-architecture.svg",
            "title": "External, conceptual and internal schemas separate views from storage",
            "description": "Three levels show role-specific views above a shared logical schema and physical storage below."
          }
        },
        {
          "slug": "logical-and-physical-data-independence",
          "title": "Logical and Physical Data Independence",
          "summary": "Distinguish logical and physical data independence and evaluate which changes can be hidden from applications.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/12-database-architecture-and-data-independence/lessons/02-logical-and-physical-data-independence.md",
          "visual": {
            "filename": "02-logical-vs-physical-independence.svg",
            "title": "Logical and physical changes affect different schema layers",
            "description": "The comparison separates changes to storage and access paths from changes to logical relations and attributes."
          }
        },
        {
          "slug": "inside-the-dbms-engine",
          "title": "Inside the DBMS Engine",
          "summary": "Trace a request through the catalog, parser, rewrite system, optimizer, executor, buffer manager, storage manager and transaction subsystems.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/12-database-architecture-and-data-independence/lessons/03-inside-the-dbms-engine.md",
          "visual": {
            "filename": "03-dbms-engine-subsystems.svg",
            "title": "A DBMS request crosses query, transaction and storage subsystems",
            "description": "The diagram connects SQL input to parsing and planning, then to execution, transaction control, buffers, storage and WAL."
          }
        },
        {
          "slug": "client-server-and-multi-tier-deployment",
          "title": "Client-Server and Multi-Tier Deployment",
          "summary": "Trace application requests across clients, application services, connection pools and database servers, and compare deployment choices.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/12-database-architecture-and-data-independence/lessons/04-client-server-and-multi-tier-deployment.md",
          "visual": {
            "filename": "04-client-server-three-tier.svg",
            "title": "A three-tier application places database access behind a trusted service",
            "description": "The client calls an application API which applies application rules and uses a bounded pool to reach the database."
          }
        }
      ]
    },
    {
      "slug": "chapter-13",
      "title": "Chapter 13 — Integrity Constraints and Declarative Rules",
      "summary": "Turn business rules into database-enforced constraints so invalid states are rejected even when several applications or users write to the same data.",
      "order": 13,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "domain-nullability-and-check-constraints",
          "title": "Domain, Nullability and Check Constraints",
          "summary": "Define valid attribute values using types, NOT NULL, DEFAULT, CHECK and generated expressions.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/13-integrity-constraints-and-declarative-rules/lessons/01-domain-nullability-and-check-constraints.md",
          "visual": {
            "filename": "01-domain-and-check-constraints.svg",
            "title": "Domain rules reject invalid values at the database boundary",
            "description": "Incoming values pass through type and nullability checks, then CHECK validation before being stored."
          }
        },
        {
          "slug": "primary-unique-and-candidate-key-constraints",
          "title": "Primary, Unique and Candidate-Key Constraints",
          "summary": "Translate natural and surrogate identifiers into PRIMARY KEY, UNIQUE and composite constraints.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/13-integrity-constraints-and-declarative-rules/lessons/02-primary-unique-and-candidate-key-constraints.md",
          "visual": {
            "filename": "02-primary-and-unique-constraints.svg",
            "title": "Primary and alternate unique keys protect different business identifiers",
            "description": "The table highlights a generated primary key, a unique alternate identifier and a composite key across two attributes."
          }
        },
        {
          "slug": "foreign-keys-and-referential-actions",
          "title": "Foreign Keys and Referential Actions",
          "summary": "Define parent-child relationships and select RESTRICT, CASCADE, SET NULL or SET DEFAULT deliberately.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/13-integrity-constraints-and-declarative-rules/lessons/03-foreign-keys-and-referential-actions.md",
          "visual": {
            "filename": "03-foreign-key-referential-actions.svg",
            "title": "Foreign-key actions control what happens to dependent rows",
            "description": "One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes."
          }
        },
        {
          "slug": "business-invariants-and-constraint-testing",
          "title": "Business Invariants and Constraint Testing",
          "summary": "Translate multi-field business rules into constraints or transactional logic and test their behaviour under concurrent access.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/13-integrity-constraints-and-declarative-rules/lessons/04-business-invariants-and-constraint-testing.md",
          "visual": {
            "filename": "04-schema-invariant-test-pipeline.svg",
            "title": "Business invariants become explicit schema rules and repeatable tests",
            "description": "A business statement becomes a predicate, an enforcement mechanism, and valid, invalid and concurrent test cases."
          }
        }
      ]
    },
    {
      "slug": "chapter-14",
      "title": "Chapter 14 — Functional Dependencies and Advanced Normal Forms",
      "summary": "Extend practical normalisation into formal reasoning about keys, dependencies and decomposition so complex schemas can be reviewed rigorously.",
      "order": 14,
      "difficulty": "advanced",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "functional-dependencies-and-attribute-closure",
          "title": "Functional Dependencies and Attribute Closure",
          "summary": "Read a functional dependency as a rule about facts and compute attribute closure to discover what an attribute set determines.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/14-functional-dependencies-and-advanced-normal-forms/lessons/01-functional-dependencies-and-attribute-closure.md",
          "visual": {
            "filename": "01-functional-dependency-closure.svg",
            "title": "Attribute closure repeatedly applies dependencies until no attributes appear",
            "description": "A starting attribute set gains dependent attributes in successive passes and is compared with the full schema."
          }
        },
        {
          "slug": "candidate-keys-3nf-and-bcnf",
          "title": "Candidate Keys, 3NF and BCNF",
          "summary": "Derive candidate keys from dependencies and apply the formal tests for Third Normal Form and Boyce–Codd Normal Form.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/14-functional-dependencies-and-advanced-normal-forms/lessons/02-candidate-keys-3nf-and-bcnf.md",
          "visual": {
            "filename": "02-3nf-vs-bcnf-test.svg",
            "title": "Normal-form tests inspect each non-trivial dependency's determinant",
            "description": "A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition."
          }
        },
        {
          "slug": "lossless-decomposition-and-dependency-preservation",
          "title": "Lossless Decomposition and Dependency Preservation",
          "summary": "Evaluate whether decomposed relations can reconstruct the original relation without spurious tuples and whether dependencies remain enforceable.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/14-functional-dependencies-and-advanced-normal-forms/lessons/03-lossless-decomposition-and-dependency-preservation.md",
          "visual": {
            "filename": "03-lossless-vs-dependency-preservation.svg",
            "title": "Lossless reconstruction and dependency preservation are separate tests",
            "description": "One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local."
          }
        },
        {
          "slug": "multivalued-dependencies-4nf-and-5nf",
          "title": "Multivalued Dependencies, 4NF and 5NF",
          "summary": "Recognise independent multivalued facts and join dependencies, then explain when Fourth and Fifth Normal Form reduce unnecessary combinations.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/14-functional-dependencies-and-advanced-normal-forms/lessons/04-multivalued-dependencies-4nf-and-5nf.md",
          "visual": {
            "filename": "04-4nf-5nf-decomposition.svg",
            "title": "Independent multivalued facts should not be stored as artificial combinations",
            "description": "Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs."
          }
        }
      ]
    },
    {
      "slug": "chapter-15",
      "title": "Chapter 15 — Views and Database Programmability",
      "summary": "Understand how database objects expose stable interfaces, encapsulate repeated logic and maintain derived results without turning the database into an unstructured application layer.",
      "order": 15,
      "difficulty": "intermediate",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "views-as-stable-interfaces",
          "title": "Views as Stable Interfaces",
          "summary": "Create a view that presents a useful subset or join of base tables and explain its benefits and limits.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/15-views-and-database-programmability/lessons/01-views-as-stable-interfaces.md",
          "visual": {
            "filename": "01-view-abstraction.svg",
            "title": "A view exposes a controlled query interface over base relations",
            "description": "Application roles query a named view; the DBMS plans the view over underlying relations and exposes only selected data."
          }
        },
        {
          "slug": "materialized-views-and-refresh-strategies",
          "title": "Materialized Views and Refresh Strategies",
          "summary": "Explain how materialized views store derived results and choose refresh schedules or incremental maintenance based on freshness and workload.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/15-views-and-database-programmability/lessons/02-materialized-views-and-refresh-strategies.md",
          "visual": {
            "filename": "02-materialized-view-refresh-cycle.svg",
            "title": "Materialized results move through source change, refresh and freshness checks",
            "description": "Source tables change; a refresh updates the stored result and validation checks that it meets the freshness target."
          }
        },
        {
          "slug": "functions-procedures-and-triggers",
          "title": "Functions, Procedures and Triggers",
          "summary": "Compare database functions, procedures and triggers and trace when each runs relative to a statement or transaction.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/15-views-and-database-programmability/lessons/03-functions-procedures-and-triggers.md",
          "visual": {
            "filename": "03-functions-procedures-triggers.svg",
            "title": "Explicit routine calls differ from event-driven trigger execution",
            "description": "A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction."
          }
        },
        {
          "slug": "sequences-generated-values-and-logic-boundaries",
          "title": "Sequences, Generated Values and Logic Boundaries",
          "summary": "Use sequences and generated columns appropriately and decide which rules belong in database logic versus application services.",
          "difficulty": "intermediate",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/15-views-and-database-programmability/lessons/04-sequences-generated-values-and-logic-boundaries.md",
          "visual": {
            "filename": "04-database-vs-application-logic.svg",
            "title": "Database and application layers own different responsibilities",
            "description": "The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration."
          }
        }
      ]
    },
    {
      "slug": "chapter-16",
      "title": "Chapter 16 — Concurrency Control and Serializability",
      "summary": "Formalise concurrent transaction behaviour so learners can reason about schedules, serial equivalence and advanced concurrency strategies beyond individual isolation-level examples.",
      "order": 16,
      "difficulty": "advanced",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "schedules-conflicts-and-anomalies",
          "title": "Schedules, Conflicts and Anomalies",
          "summary": "Represent transactions as ordered read and write operations and identify interleavings that affect correctness.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/16-concurrency-control-and-serializability/lessons/01-schedules-conflicts-and-anomalies.md",
          "visual": {
            "filename": "01-concurrent-transaction-schedules.svg",
            "title": "Transactions interleave reads and writes on shared records",
            "description": "Separate transaction lanes show operation order on the same inventory item and how conflicting writes alter the outcome."
          }
        },
        {
          "slug": "conflict-serializability-and-precedence-graphs",
          "title": "Conflict Serializability and Precedence Graphs",
          "summary": "Build a precedence graph from conflicting operations and use cycles to decide whether a schedule is conflict-serializable.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/16-concurrency-control-and-serializability/lessons/02-conflict-serializability-and-precedence-graphs.md",
          "visual": {
            "filename": "02-precedence-graph-cycle.svg",
            "title": "A precedence graph captures required transaction order",
            "description": "Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence."
          }
        },
        {
          "slug": "predicate-conflicts-and-serializable-snapshot-isolation",
          "title": "Predicate Conflicts and Serializable Snapshot Isolation",
          "summary": "Explain why row-level locks may not protect range-based business rules and how serializable systems detect dangerous dependency patterns.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/16-concurrency-control-and-serializability/lessons/03-predicate-conflicts-and-serializable-snapshot-isolation.md",
          "visual": {
            "filename": "03-predicate-conflict-and-ssi.svg",
            "title": "Predicate conflicts can occur even when two transactions find no matching row",
            "description": "Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern."
          }
        },
        {
          "slug": "optimistic-concurrency-retries-and-idempotency",
          "title": "Optimistic Concurrency, Retries and Idempotency",
          "summary": "Compare optimistic and pessimistic concurrency approaches and design retry-safe operations that do not duplicate external effects.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/16-concurrency-control-and-serializability/lessons/04-optimistic-concurrency-retries-and-idempotency.md",
          "visual": {
            "filename": "04-optimistic-concurrency-retry.svg",
            "title": "Optimistic updates validate the expected version before commit",
            "description": "A client reads a version, attempts a conditional write, checks whether one row changed and either commits or reloads with fresh state."
          }
        }
      ]
    },
    {
      "slug": "chapter-17",
      "title": "Chapter 17 — Database Security, Privacy and Governance",
      "summary": "Extend role management into a practical security model covering data sensitivity, secure transport, row-level isolation, audit evidence and responsible data lifecycle controls.",
      "order": 17,
      "difficulty": "advanced",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "threat-modelling-and-data-classification",
          "title": "Threat Modelling and Data Classification",
          "summary": "Identify database assets, actors, trust boundaries and threats, then classify data by confidentiality and business impact.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/17-database-security-privacy-and-governance/lessons/01-threat-modelling-and-data-classification.md",
          "visual": {
            "filename": "01-database-threat-and-data-classification.svg",
            "title": "Data classification guides controls applied to database assets",
            "description": "Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary."
          }
        },
        {
          "slug": "authentication-secrets-and-encryption",
          "title": "Authentication, Secrets and Encryption",
          "summary": "Explain credential handling and database transport security, and distinguish encryption in transit from encryption at rest.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/17-database-security-privacy-and-governance/lessons/02-authentication-secrets-and-encryption.md",
          "visual": {
            "filename": "02-database-security-layers.svg",
            "title": "Database security uses layered controls around identity, transport and storage",
            "description": "The stack shows identity and secret controls, encrypted transport, database authorization, protected storage and monitored audit evidence."
          }
        },
        {
          "slug": "row-level-security-and-tenant-isolation",
          "title": "Row-Level Security and Tenant Isolation",
          "summary": "Apply row-level policies and controlled views to isolate tenants, and test policy behaviour under the real application role.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/17-database-security-privacy-and-governance/lessons/03-row-level-security-and-tenant-isolation.md",
          "visual": {
            "filename": "03-row-level-tenant-isolation.svg",
            "title": "Row-level policies restrict each tenant to its own rows",
            "description": "Two tenant sessions query one physical table; a policy exposes only rows matching the trusted tenant context."
          }
        },
        {
          "slug": "privacy-retention-and-audit-governance",
          "title": "Privacy, Retention and Audit Governance",
          "summary": "Define purpose, retention, access review and deletion controls for personal data while preserving required operational evidence.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/17-database-security-privacy-and-governance/lessons/04-privacy-retention-and-audit-governance.md",
          "visual": {
            "filename": "04-data-privacy-retention-lifecycle.svg",
            "title": "Personal data follows an explicit use, retention and disposal lifecycle",
            "description": "Data is collected for a stated purpose, restricted to authorized use, reviewed against retention rules and deleted or anonymised under policy."
          }
        }
      ]
    },
    {
      "slug": "chapter-18",
      "title": "Chapter 18 — Database Administration and Observability",
      "summary": "Introduce repeatable database operations: configuration, workload observation, maintenance, capacity planning and incident response.",
      "order": 18,
      "difficulty": "advanced",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "database-instance-cluster-and-configuration",
          "title": "Database Instance, Cluster and Configuration",
          "summary": "Distinguish a server process, cluster, database and schema, and identify configuration choices that should be documented.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/18-database-administration-and-observability/lessons/01-database-instance-cluster-and-configuration.md",
          "visual": {
            "filename": "01-database-cluster-hierarchy.svg",
            "title": "Database objects sit inside a cluster and server environment",
            "description": "The hierarchy runs from server instance to cluster, database, schema, tables and indexes."
          }
        },
        {
          "slug": "monitoring-sessions-locks-and-workload",
          "title": "Monitoring Sessions, Locks and Workload",
          "summary": "Use activity, wait-event and statistics views to identify busy queries, blocked sessions and connection pressure.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/18-database-administration-and-observability/lessons/02-monitoring-sessions-locks-and-workload.md",
          "visual": {
            "filename": "02-database-observability-map.svg",
            "title": "Monitoring connects sessions, waits, query statistics and storage health",
            "description": "The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence."
          }
        },
        {
          "slug": "vacuum-analyze-and-routine-maintenance",
          "title": "VACUUM, ANALYZE and Routine Maintenance",
          "summary": "Explain MVCC dead tuples, vacuum cleanup, planner statistics and the purpose of routine maintenance.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/18-database-administration-and-observability/lessons/03-vacuum-analyze-and-routine-maintenance.md",
          "visual": {
            "filename": "03-vacuum-analyze-maintenance.svg",
            "title": "Routine maintenance cleans obsolete versions and refreshes planner statistics",
            "description": "Data changes create obsolete versions, VACUUM performs safe cleanup and ANALYZE updates statistics for planning."
          }
        },
        {
          "slug": "capacity-incidents-and-operational-runbooks",
          "title": "Capacity, Incidents and Operational Runbooks",
          "summary": "Build a runbook for connection exhaustion, disk pressure, blocking, slow queries and recovery verification.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/18-database-administration-and-observability/lessons/04-capacity-incidents-and-operational-runbooks.md",
          "visual": {
            "filename": "04-database-incident-runbook.svg",
            "title": "An incident runbook collects evidence before a controlled response",
            "description": "The path identifies a symptom, gathers logs and metrics, chooses a safe action, verifies the result and records prevention work."
          }
        }
      ]
    },
    {
      "slug": "chapter-19",
      "title": "Chapter 19 — Distributed Databases and Scaling",
      "summary": "Build a practical mental model of distributed storage and coordination, separating partitioning, replication, consistency and distributed transactions.",
      "order": 19,
      "difficulty": "advanced",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "partitioning-sharding-and-replication",
          "title": "Partitioning, Sharding and Replication",
          "summary": "Compare how data is divided, placed and copied, and select the mechanism that addresses a scaling or availability problem.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/19-distributed-databases-and-scaling/lessons/01-partitioning-sharding-and-replication.md",
          "visual": {
            "filename": "01-partition-shard-replica.svg",
            "title": "Partitioning, sharding and replication solve different placement problems",
            "description": "The comparison shows one table split into partitions, partitions distributed across nodes and a shard copied to a replica."
          }
        },
        {
          "slug": "consistency-models-quorums-and-failure",
          "title": "Consistency Models, Quorums and Failure",
          "summary": "Explain strong and eventual consistency and use a quorum example to reason about read and write acknowledgement during node failure.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/19-distributed-databases-and-scaling/lessons/02-consistency-models-quorums-and-failure.md",
          "visual": {
            "filename": "02-replica-quorum-consistency.svg",
            "title": "Quorum rules determine which replica acknowledgements are sufficient",
            "description": "Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition."
          }
        },
        {
          "slug": "distributed-transactions-and-two-phase-commit",
          "title": "Distributed Transactions and Two-Phase Commit",
          "summary": "Trace a transaction that touches multiple participants and explain prepare, commit, coordinator failure and operational cost.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/19-distributed-databases-and-scaling/lessons/03-distributed-transactions-and-two-phase-commit.md",
          "visual": {
            "filename": "03-two-phase-commit-sequence.svg",
            "title": "Two-phase commit coordinates a prepare vote followed by a final decision",
            "description": "The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort."
          }
        },
        {
          "slug": "routing-rebalancing-and-hot-partitions",
          "title": "Routing, Rebalancing and Hot Partitions",
          "summary": "Design shard keys and routing rules, detect hot partitions, and explain the operational steps needed to rebalance data safely.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/19-distributed-databases-and-scaling/lessons/04-routing-rebalancing-and-hot-partitions.md",
          "visual": {
            "filename": "04-shard-routing-rebalance.svg",
            "title": "Shard routing locates data and rebalancing changes placement safely",
            "description": "Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover."
          }
        }
      ]
    },
    {
      "slug": "chapter-20",
      "title": "Chapter 20 — Schema Evolution and Migration Lifecycle",
      "summary": "Teach safe database change as a versioned production process, including compatibility, data backfills, migration testing and deployment sequencing.",
      "order": 20,
      "difficulty": "advanced",
      "estimatedMinutes": 240,
      "tutorials": [
        {
          "slug": "versioned-schema-migrations",
          "title": "Versioned Schema Migrations",
          "summary": "Explain why schema changes need ordering, review and repeatability, and build a migration history for a small application.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/20-schema-evolution-and-migration-lifecycle/lessons/01-versioned-schema-migrations.md",
          "visual": {
            "filename": "01-versioned-migration-history.svg",
            "title": "Schema migrations create a recorded sequence of database versions",
            "description": "Ordered migration files are applied to a database and a history table records every successful version."
          }
        },
        {
          "slug": "expand-migrate-contract-and-backfills",
          "title": "Expand-Migrate-Contract and Backfills",
          "summary": "Use compatibility-first schema changes so old and new application versions can coexist while data is copied or transformed.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/20-schema-evolution-and-migration-lifecycle/lessons/02-expand-migrate-contract-and-backfills.md",
          "visual": {
            "filename": "02-expand-migrate-contract.svg",
            "title": "Expand, migrate and contract separates compatible schema-change stages",
            "description": "The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation."
          }
        },
        {
          "slug": "migration-testing-rollback-and-roll-forward",
          "title": "Migration Testing, Rollback and Roll-Forward",
          "summary": "Test schema changes on representative data, examine lock and rewrite risks, and plan recovery that does not rely on wishful reversal.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/20-schema-evolution-and-migration-lifecycle/lessons/03-migration-testing-rollback-and-roll-forward.md",
          "visual": {
            "filename": "03-migration-validation-and-recovery.svg",
            "title": "A migration must pass structure, data, locking and recovery checks",
            "description": "Validation checks schema state, representative data, lock impact, failure handling and post-change invariants."
          }
        },
        {
          "slug": "zero-downtime-releases-and-schema-governance",
          "title": "Zero-Downtime Releases and Schema Governance",
          "summary": "Coordinate application releases, feature flags, compatibility windows and schema deprecation so changes remain controlled.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/20-schema-evolution-and-migration-lifecycle/lessons/04-zero-downtime-releases-and-schema-governance.md",
          "visual": {
            "filename": "04-zero-downtime-schema-release.svg",
            "title": "A zero-downtime schema release coordinates application versions and contract timing",
            "description": "The sequence shows expansion, compatible deployment, adoption monitoring and delayed removal until every consumer has migrated."
          }
        }
      ]
    },
    {
      "slug": "chapter-21",
      "title": "Chapter 21 — Capstone Project",
      "summary": "Design, implement, secure, operate and defend a complete database for a realistic application using relational, transactional and operational skills.",
      "order": 21,
      "difficulty": "advanced",
      "estimatedMinutes": 720,
      "tutorials": [
        {
          "slug": "model-a-real-domain",
          "title": "Model a Real Domain",
          "summary": "Turn a written brief into a domain model, relationship diagram, candidate keys and an initial normalised schema.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/21-capstone-project/lessons/01-model-a-real-domain.md",
          "visual": {
            "filename": "01-capstone-requirements-to-data-model.svg",
            "title": "A domain brief is translated into entities, relationships and a relational model",
            "description": "The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema."
          }
        },
        {
          "slug": "build-the-schema-and-enforce-integrity",
          "title": "Build the Schema and Enforce Integrity",
          "summary": "Implement the approved schema using versioned DDL, keys, constraints and an initial migration.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/21-capstone-project/lessons/02-build-the-schema-and-enforce-integrity.md",
          "visual": {
            "filename": "02-capstone-schema-integrity.svg",
            "title": "The implementation turns a logical model into enforced database rules",
            "description": "The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests."
          }
        },
        {
          "slug": "load-data-and-implement-the-workload",
          "title": "Load Data and Implement the Workload",
          "summary": "Load representative data and implement core reads and writes with transaction boundaries and automated checks.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/21-capstone-project/lessons/03-load-data-and-implement-the-workload.md",
          "visual": {
            "filename": "03-capstone-data-load-workload.svg",
            "title": "The capstone load proceeds through parent rows, child rows and validation",
            "description": "Deterministic data generation, dependency-ordered loading and integrity checks precede the representative application workload."
          }
        },
        {
          "slug": "secure-and-operate-the-database",
          "title": "Secure and Operate the Database",
          "summary": "Create application roles, protect sensitive data, control connections, verify backups and monitor operational health.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/21-capstone-project/lessons/04-secure-and-operate-the-database.md",
          "visual": {
            "filename": "04-capstone-security-operations.svg",
            "title": "The operational design separates ownership, application access and recovery",
            "description": "The deployment identifies the schema owner, restricted application and reporting roles, protected backup destination and monitoring evidence."
          }
        },
        {
          "slug": "tune-and-defend-the-design",
          "title": "Tune and Defend the Design",
          "summary": "Measure the stated workload, inspect query plans, create only justified indexes and defend the final architecture with evidence.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 5,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/21-capstone-project/lessons/05-tune-and-defend-the-design.md",
          "visual": {
            "filename": "05-capstone-performance-defence.svg",
            "title": "The final design is defended by measured performance and explicit trade-offs",
            "description": "Baseline and tuned plans are compared alongside read benefit, write cost, storage cost and the decision to keep or revert."
          }
        }
      ]
    },
    {
      "slug": "chapter-22",
      "title": "Chapter 22 — Final Assessment and Next Steps",
      "summary": "Verify the learner's ability to reason about database behaviour, design a sound schema, secure it, investigate performance and choose a sensible next learning path.",
      "order": 22,
      "difficulty": "advanced",
      "estimatedMinutes": 300,
      "tutorials": [
        {
          "slug": "consolidated-self-assessment",
          "title": "Consolidated Self-Assessment",
          "summary": "Review every course outcome, classify evidence of mastery and create a targeted remediation plan.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 1,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/22-final-assessment-and-next-steps/lessons/01-consolidated-self-assessment.md",
          "visual": {
            "filename": "01-dbms-outcome-mastery-map.svg",
            "title": "Course outcomes map to concrete evidence and remaining gaps",
            "description": "The matrix connects modelling, storage, query, indexing, transactions, recovery, security and operations to artefacts or remediation tasks."
          }
        },
        {
          "slug": "mock-final-assessment",
          "title": "Mock Final Assessment",
          "summary": "Complete a timed written assessment and a practical database task, then mark the work against explicit criteria.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 2,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/22-final-assessment-and-next-steps/lessons/02-mock-final-assessment.md",
          "visual": {
            "filename": "02-final-assessment-blueprint.svg",
            "title": "The final assessment samples concepts, design reasoning and practical execution",
            "description": "The assessment includes knowledge questions, applied scenarios, a practical database task and evidence-based reflection."
          }
        },
        {
          "slug": "integrated-dbms-case-study",
          "title": "Integrated DBMS Case Study",
          "summary": "Solve one integrated case requiring schema design, constraints, workload reasoning, transaction safety, recovery and access control.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 3,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/22-final-assessment-and-next-steps/lessons/03-integrated-dbms-case-study.md",
          "visual": {
            "filename": "03-integrated-case-study-path.svg",
            "title": "An integrated case moves from requirements through correctness, operations and evidence",
            "description": "The case combines modelling, constraints, transaction safety, security, recovery and measured performance."
          }
        },
        {
          "slug": "where-dbms-skills-take-you-next",
          "title": "Where DBMS Skills Take You Next",
          "summary": "Choose a focused next step in database administration, backend engineering, data engineering or database internals and define a portfolio artefact.",
          "difficulty": "advanced",
          "estimatedMinutes": 40,
          "order": 4,
          "tags": "dbms,database,postgresql",
          "planned": true,
          "plannedPath": "courses/data-science/dbms/chapters/22-final-assessment-and-next-steps/lessons/04-where-dbms-skills-take-you-next.md",
          "visual": {
            "filename": "04-dbms-professional-pathways.svg",
            "title": "DBMS foundations lead to several distinct professional pathways",
            "description": "Shared database foundations branch into database administration, backend engineering, data engineering and database internals."
          }
        }
      ]
    }
  ]
}

const RAW_BASE = "https://raw.githubusercontent.com/AshfaqAIML/CodeMastery/main/"
const REPO_ROOT = process.cwd()
const LEGACY_MODULE_SLUG = "fundamentals"

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? ""
  if (!url) throw new Error("DATABASE_URL is required before creating the DBMS seed client.")
  if (url.startsWith("file:")) return new PrismaClient()
  if (url.startsWith("neon://") || /neon\\.tech/.test(url)) return new PrismaClient({ adapter: new PrismaNeon({ connectionString: url }) })
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}
const db = createClient()

function parseFrontmatter(markdown: string): { meta: Record<string,string>; body: string } {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error("DBMS lesson is missing YAML frontmatter")
  const meta: Record<string,string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1,-1)
    meta[pair[1]] = value
  }
  return {meta,body:markdown.slice(match[0].length)}
}
function sectionItems(markdown: string, headings: string[]): string[] {
  for (const heading of headings) {
    const escaped = heading.replace(/[.*+?^$()|[\]\\]/g,"\\$&")
    const match = markdown.match(new RegExp("^#{2,3}\\s+"+escaped+"\\s*\\n([\\s\\S]*?)(?=^#{1,3}\\s+|$)","im"))
    if (!match) continue
    return match[1].split("\n")
      .map(line=>line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/)?.[1]?.trim())
      .filter((x):x is string=>Boolean(x))
  }
  return []
}
function lessonSummary(markdown: string, fallback: string): string {
  const match=markdown.match(/^#{2,3}\s+Why This Lesson Matters\s*\n+([\s\S]*?)(?=^#{2,3}\s+|^!\[|$)/im)
  if(!match)return fallback
  return match[1].trim().split(/\n\s*\n/)[0].replace(/\s+/g," ").slice(0,420)||fallback
}
function rewriteLocalSvgImages(markdown: string, sourcePath: string): string {
  return markdown.replace(/(!\[[^\]]*\]\()((?:\.\.\/|\.\/)+[^)\s]+\.svg)(\))/g,
    (_whole,before:string,relative:string,after:string)=>{
      const asset=posix.normalize(posix.join(posix.dirname(sourcePath),relative))
      if(!asset.startsWith("courses/data-science/dbms/"))throw new Error("DBMS SVG path escapes canonical source: "+sourcePath+" -> "+relative)
      return before+RAW_BASE+asset+after
    })
}

const baseSubject=subjectsPart1.find(item=>item.slug===subject.slug)
if(!baseSubject)throw new Error("Original DBMS base-catalog subject missing")
const legacyLessons=new Map(baseSubject.modules.flatMap(module=>module.tutorials).map(tutorial=>[tutorial.slug,tutorial] as const))

function previewContent(chapter:any,chapterNo:number,lesson:any,lessonNo:number):string {
  return "> **Coming soon** — this lesson is part of the planned DBMS curriculum. The full lesson is being written and will be published here.\\n\\n"+
    "## What this lesson will cover\\n\\n"+(lesson.summary||lesson.title)+"\\n\\n"+
    "## Where this lesson fits\\n\\nThis is lesson "+lessonNo+" of "+chapter.tutorials.length+" in **"+chapter.title+"**. "+chapter.summary+"\\n\\n"+
    "## While you wait\\n\\nThe completed lessons in this course are fully written. Follow the chapter sequence as new lessons are completed."
}
function loadLesson(chapter:any,lesson:any,chapterNo:number) {
  if(lesson.legacySlug){
    const legacy=legacyLessons.get(lesson.legacySlug)
    if(!legacy)throw new Error("Missing original DBMS introduction: "+lesson.legacySlug)
    return {title:legacy.title,summary:legacy.summary,content:legacy.content,difficulty:legacy.difficulty||"beginner",
      estimatedMinutes:legacy.estimatedMinutes||20,tags:legacy.tags||"dbms",learningObjectives:[],prerequisites:[],
      whereItFits:"Chapter "+chapterNo+" — "+chapter.title+"; preserved original introduction.",keyTakeaways:[],selfAssessment:[]}
  }
  if(lesson.planned){
    return {title:lesson.title,summary:lesson.summary,content:previewContent(chapter,chapterNo,lesson,lesson.order),
      difficulty:lesson.difficulty||"intermediate",estimatedMinutes:lesson.estimatedMinutes||40,tags:lesson.tags||"dbms,planned",
      learningObjectives:[lesson.summary],prerequisites:[],whereItFits:"Chapter "+chapterNo+" — "+chapter.title+".",keyTakeaways:[],selfAssessment:[]}
  }
  const sourcePath=lesson.sourcePath as string|undefined
  if(!sourcePath||!sourcePath.startsWith("courses/data-science/dbms/"))throw new Error("DBMS source path outside canonical directory: "+String(sourcePath))
  const raw=readFileSync(resolve(REPO_ROOT,sourcePath),"utf8"),parsed=parseFrontmatter(raw)
  const body=rewriteLocalSvgImages(parsed.body.trim(),sourcePath)
  const minutes=Number.parseInt(parsed.meta.estimated_minutes||String(lesson.estimatedMinutes||40),10)
  return {title:parsed.meta.title||lesson.title,summary:lessonSummary(body,lesson.summary||lesson.title),content:body,
    difficulty:parsed.meta.difficulty||lesson.difficulty||"beginner",
    estimatedMinutes:Number.isFinite(minutes)&&minutes>0?minutes:(lesson.estimatedMinutes||40),
    tags:parsed.meta.tags||lesson.tags||"dbms",learningObjectives:sectionItems(body,["Learning Objectives"]),
    prerequisites:sectionItems(body,["Prerequisites"]),whereItFits:"Chapter "+chapterNo+" — "+chapter.title+".",
    keyTakeaways:sectionItems(body,["Key Takeaways"]),selfAssessment:sectionItems(body,["Knowledge Check","Knowledge Check and Assessment"])}
}

async function main() {
  if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required; no target database has been selected.")
  if(subject.status!=="COMING_SOON")throw new Error("DBMS must remain COMING_SOON while planned lessons exist.")
  const all=subject.modules.flatMap((chapter:any)=>chapter.tutorials)
  const sourceCount=all.filter((x:any)=>x.sourcePath).length,legacyCount=all.filter((x:any)=>x.legacySlug).length,plannedCount=all.filter((x:any)=>x.planned).length
  if(subject.modules.length!==22||all.length!==90||sourceCount!==31||legacyCount!==3||plannedCount!==56)
    throw new Error("DBMS mapping count failure: "+JSON.stringify({chapters:subject.modules.length,lessons:all.length,sourceCount,legacyCount,plannedCount}))
  const domain=await db.domain.findUnique({where:{slug:"data-science"}})
  if(!domain)throw new Error("Data Science domain missing; run base catalog seed first.")
  const record=await db.subject.upsert({
    where:{slug:subject.slug},
    create:{slug:subject.slug,name:subject.name,tagline:subject.tagline,description:subject.description,icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,status:"COMING_SOON",published:true,domainId:domain.id},
    update:{name:subject.name,tagline:subject.tagline,description:subject.description,icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,status:"COMING_SOON",published:true,domainId:domain.id}
  })
  let preservedLegacy=0,fullManuscripts=0,plannedPreviews=0
  for(const chapter of subject.modules){
    const module=await db.module.upsert({
      where:{subjectId_slug:{subjectId:record.id,slug:chapter.slug}},
      create:{subjectId:record.id,slug:chapter.slug,title:chapter.title,summary:chapter.summary,order:chapter.order,difficulty:chapter.difficulty,estimatedMinutes:chapter.estimatedMinutes},
      update:{title:chapter.title,summary:chapter.summary,order:chapter.order,difficulty:chapter.difficulty,estimatedMinutes:chapter.estimatedMinutes}
    })
    for(const lesson of chapter.tutorials){
      const existing=await db.tutorial.findUnique({where:{subjectId_slug:{subjectId:record.id,slug:lesson.slug}},select:{id:true}})
      if(lesson.legacySlug&&existing){
        await db.tutorial.update({where:{id:existing.id},data:{moduleId:module.id,order:lesson.order,published:true}})
        preservedLegacy++;continue
      }
      const content=loadLesson(chapter,lesson,chapter.order)
      await db.tutorial.upsert({
        where:{subjectId_slug:{subjectId:record.id,slug:lesson.slug}},
        create:{subjectId:record.id,moduleId:module.id,slug:lesson.slug,title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),prerequisites:JSON.stringify(content.prerequisites),
          whereItFits:content.whereItFits,keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)},
        update:{moduleId:module.id,title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),prerequisites:JSON.stringify(content.prerequisites),
          whereItFits:content.whereItFits,keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)}
      })
      if(lesson.planned)plannedPreviews++;else fullManuscripts++
    }
  }
  const old=await db.module.findUnique({where:{subjectId_slug:{subjectId:record.id,slug:LEGACY_MODULE_SLUG}}})
  if(old){const remaining=await db.tutorial.count({where:{moduleId:old.id}});if(remaining===0)await db.module.delete({where:{id:old.id}});else console.warn("Legacy fundamentals module retained with "+remaining+" lesson(s).")}
  const checks=await Promise.all(subject.modules.map(async(chapter:any)=>{
    const module=await db.module.findUnique({where:{subjectId_slug:{subjectId:record.id,slug:chapter.slug}},select:{id:true}})
    const actual=module?await db.tutorial.count({where:{subjectId:record.id,moduleId:module.id,published:true}}):0
    return {slug:chapter.slug,expected:chapter.tutorials.length,actual}
  }))
  const moduleCount=await db.module.count({where:{subjectId:record.id}}),tutorialCount=await db.tutorial.count({where:{subjectId:record.id,published:true}})
  const mismatches=checks.filter(x=>x.actual!==x.expected)
  if(moduleCount!==22||tutorialCount!==90||mismatches.length)throw new Error("DBMS seed verification failed: "+moduleCount+" modules / "+tutorialCount+" tutorials; "+JSON.stringify(mismatches))
  console.log("DBMS seed staged successfully; subject remains COMING_SOON.")
  console.log({chapters:moduleCount,lessonSlots:tutorialCount,fullManuscripts,plannedPreviews,preservedLegacy,checks})
}
main().catch(error=>{console.error("DBMS seed failed:",error);process.exitCode=1}).finally(async()=>{await db.$disconnect()})
