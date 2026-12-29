---
lesson_id: DBMS-CH08-L04
title: "Replication Concepts"
chapter_id: DBMS-CH08
course_id: DBMS
status: completed
order: 4
difficulty: intermediate
estimated_time: "100–130 minutes"
---

# Lesson 4 — Replication Concepts

## Lesson Overview

A backup is a protected recovery copy. A restore rebuilds a database from that copy. Replication solves a different problem: it keeps another database server receiving changes from a source server so that the second server can be ready for read-only work or, with an appropriate failover process, can take over if the primary fails.

This lesson connects the previous lesson's backup and restore work with PostgreSQL high availability. You will learn what a primary and standby do, how PostgreSQL streams write-ahead log (WAL) records, and why asynchronous and synchronous replication offer different trade-offs.

You will also compare physical streaming replication with logical replication, learn how to inspect replication health, and study the operational risks around replication slots, lag, promotion, and split-brain failures.

We will use safe read-only monitoring queries and timeline exercises. We will not stop, kill, promote, or reconfigure a real production server.

## Why This Lesson Matters

Imagine a busy shop. Its order database runs on one server. If that server becomes unavailable, the shop cannot safely accept new orders until the database service returns.

A second server can help. It may already have a copy of the database and may be continuously receiving changes from the first server. If the first server fails, the second can potentially become the new primary.

But "there is a second server" is not enough. We must ask:

- How does it receive changes?
- How far behind is it?
- Are the latest committed transactions already on it?
- Can applications read from it safely?
- Who detects that the primary has failed?
- Who is allowed to promote the standby?
- How is the old primary prevented from accepting writes after promotion?
- What happens if the network is slow, disconnected, or partitioned?

Replication is an engineering process, not simply a second copy of a database.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain replication using the primary and standby model.
- Describe the flow of physical streaming replication from WAL generation to WAL replay.
- Distinguish physical replication from logical publication/subscription replication.
- Explain asynchronous and synchronous replication and compare their data-loss and latency trade-offs.
- Describe warm standby, hot standby, promotion, failover, switchover, and split-brain risk.
- Explain what replication slots protect and why they can consume disk space.
- Inspect physical replication health using PostgreSQL monitoring views and functions.
- Recognise why replication is not a replacement for backups.
- Identify the main configuration components required for a physical standby without changing a live server.
- Design a simple replication topology and state what it can and cannot guarantee.

## Prerequisites

You should understand transactions and commit durability, WAL records and checkpoints, crash recovery, logical and physical backups, and the idea of a network connection between two server processes.

The previous lesson used **pg_dump** and **pg_restore** to protect one database. This lesson explains how servers can keep another copy more current than a periodic backup.

---

## First Principle: Replication Is Not Backup

A backup is a separately protected recovery point. Replication is a stream of changes sent to another server.

Think of two shop ledgers. A backup is a dated photocopy stored in a safe place. Replication is a second clerk continuously copying each new entry into another ledger.

If the first clerk makes a valid but mistaken entry and the second clerk copies it, both ledgers now contain the mistake. If someone deletes the wrong records and commits that deletion, replication can copy the deletion too.

The same problem occurs with database replication:

- An accidental DELETE can be replicated.
- A mistaken UPDATE can be replicated.
- A valid DROP TABLE can be reflected in the replica's state.
- A logical or application-level error can be copied to another server.
- A compromised account with permission to make changes may damage both copies.

Replication can improve availability and provide additional read capacity. A backup protects against a different category of failures.

**Keep both:** a tested backup-and-restore process and a well-monitored replication design.

## The Primary and Standby Model

In PostgreSQL physical replication, the **primary** is the server that accepts normal read-write transactions. A **standby** follows the primary by receiving and replaying WAL records.

The terms describe roles, not permanent machines. After a planned or unplanned role change, the former standby may become the primary.

### Primary

The primary accepts normal application writes, generates WAL records for database changes, sends WAL to connected physical standbys, and can serve ordinary read queries.

### Standby

A physical standby starts from a valid base backup of the primary, receives WAL through an archive or streaming connection, replays WAL to keep its data files current, and can serve read-only queries when hot standby is enabled. It can be promoted if the failover procedure authorises it.

### Warm standby and hot standby

A **warm standby** follows the primary but does not accept normal read queries. It is mainly prepared to take over.

A **hot standby** also follows the primary and can accept read-only queries while recovery continues.

Hot standby can be useful for reports, dashboards, and read-heavy work. However, a query sent to a standby may see slightly older data than a query sent to the primary because the standby may not have replayed the latest WAL yet.

### The replication path

![Physical streaming replication topology](./lessons/04-replication-topology.svg)

The essential flow is:

1. An application changes data on the primary.
2. PostgreSQL generates WAL records.
3. A WAL sender process transmits WAL to a standby.
4. A WAL receiver process on the standby receives the stream and writes it to the standby's WAL area.
5. The standby's recovery process replays the WAL records.
6. Read-only queries on a hot standby see the state that has been replayed there.

The receiver writing WAL and the standby applying WAL are different stages. A standby may have received a record but not replayed it yet. This difference explains the separate receive, write, flush, and replay locations in PostgreSQL monitoring.

---

## Physical Streaming Replication

Physical replication copies the database's physical WAL changes. Think of it as copying the exact sequence of internal page-level changes rather than translating them into separate SQL instructions.

PostgreSQL uses WAL sender and WAL receiver processes to stream the log from the primary to the standby.

### Why the standby needs a base backup first

A stream of changes is not a complete database by itself. The standby needs a consistent starting database state.

The normal setup therefore begins with a physical base backup, often created using **pg_basebackup**. The standby then uses archived or streamed WAL to advance from that starting point.

This connects directly to Lesson 3:

- The base backup supplies the starting cluster.
- WAL supplies the later physical changes.
- The standby replays those changes to stay close to the primary.

A physical standby is a copy of the database cluster, not just one selected table or one chosen database.

### The main configuration components

A production administrator needs to configure the primary and standby deliberately. This is a conceptual checklist, not a complete copy-and-paste deployment guide.

| Component | Where it matters | Why it is needed |
|---|---|---|
| **wal_level = replica** | Primary | Enables the WAL information required for physical replication. |
| **max_wal_senders** | Primary | Sets how many concurrent WAL sender and related streaming backup connections can be supported. |
| **max_replication_slots** | Primary | Allows the required replication slots to be created. |
| Replication login role | Primary | Gives the standby a dedicated account with REPLICATION and LOGIN privileges. |
| pg_hba.conf replication rule | Primary | Controls which hosts can connect for replication. |
| **pg_basebackup** | Setup process | Creates the standby's initial physical copy. |
| **standby.signal** | Standby data directory | Requests standby mode when the server starts. |
| **primary_conninfo** | Standby | Tells the standby how to connect to the upstream primary. |
| **primary_slot_name** | Standby, when using a slot | Identifies the physical replication slot the standby should use. |

A replication account has powerful access to the WAL stream. Treat it as a privileged service identity. Use a dedicated role, strong authentication, protected secrets, network restrictions, and encrypted connections according to the organisation's security design.

### A simplified authentication rule

The primary's pg_hba.conf may contain a rule conceptually like this:

~~~text
# Example only: replace the account and network with approved values.
host    replication    standby_user    192.0.2.20/32    scram-sha-256
~~~

This says that a host at the example address may connect for replication as the named role using SCRAM password authentication. The address is reserved for documentation examples; it is not a real deployment address.

Do not expose a replication role to the public internet. A real deployment should use private networking or a secure network path, limit allowed source hosts, and protect passwords or certificates.

### How the standby joins

After the base backup has been restored to the standby, it is configured with its upstream connection details. The presence of **standby.signal** tells PostgreSQL to start in standby mode.

The standby first processes WAL available from its configured archive or local WAL area. It then connects to the primary and streams more WAL if streaming has been configured.

The standby continues this process until it is stopped or promoted.

---

## Physical Replication Slots

A replication slot is like a reserved place in the primary's log history. It tells PostgreSQL that a consumer still needs particular WAL records.

Without a suitable retention mechanism, the primary may remove old WAL segments before a disconnected standby has received them. The standby can then be unable to continue from the missing segment unless the required WAL is available from an archive.

A physical replication slot helps by preventing the primary from recycling WAL that the standby still needs.

### Why slots are useful

A slot can preserve required WAL while a standby is temporarily disconnected, reduce the chance that a short network outage forces a full standby rebuild, and keep the primary informed about the WAL position still required by the standby.

### Why slots can become dangerous

A slot cannot know whether its consumer is permanently abandoned. If a standby stays offline and the slot continues retaining WAL, the primary's **pg_wal** directory can grow.

If storage fills up, the primary itself can be endangered.

The safe habit is not "create a slot and forget it." Monitor slot activity and retained WAL, define capacity limits, alert on long inactivity, and remove slots only after confirming that no required standby or subscriber still depends on them.

PostgreSQL provides settings such as **max_slot_wal_keep_size** to limit the WAL that slots may retain. A limit is a safety control, but it can also mean a severely lagging standby loses access to required WAL and must be repaired or rebuilt.

### Safe inspection query

Run this on an authorised primary:

~~~sql
SELECT
    slot_name,
    slot_type,
    active,
    restart_lsn,
    wal_status
FROM pg_replication_slots
ORDER BY slot_name;
~~~

The view can show the slots and whether they are active. The exact columns available depend on PostgreSQL version, so check your server's documentation before using a query on an older release.

A slot with **active = false** is not automatically safe to delete. It may belong to a temporarily disconnected standby or a logical subscriber that still needs its change stream.

---

## Asynchronous and Synchronous Replication

The most important replication trade-off is between waiting for the standby and allowing the primary to continue without waiting.

### Asynchronous replication

PostgreSQL streaming replication is asynchronous by default.

In asynchronous replication, the primary can complete a transaction commit without waiting for the standby to confirm that it has received or replayed the transaction's WAL.

Advantages:

- Lower commit latency.
- The application is less dependent on a standby's response time.
- A temporary standby or network problem may not stop normal commits on the primary.

Risk:

- The standby can lag behind.
- If the primary fails suddenly, some transactions that the primary had acknowledged may not yet be present on the standby.
- Promoting a lagging standby can therefore lose recently committed transactions.

### Synchronous replication

Synchronous replication makes selected primary commits wait for confirmation from one or more synchronous standbys.

This can strengthen the durability guarantee, but it increases commit latency and can make writes wait when the required standby is unavailable.

The setting **synchronous_standby_names** identifies which standby servers can participate as synchronous standbys. The setting **synchronous_commit** determines how far the commit must progress before the primary reports success.

### The synchronous_commit acknowledgement levels

| Setting | What must happen before success is reported | Important meaning |
|---|---|---|
| **off** | The commit does not wait for local WAL flush | Recent acknowledged work can be lost after a crash, although database consistency is preserved. |
| **local** | Local WAL is flushed on the primary | It does not wait for replication confirmation. |
| **remote_write** | A synchronous standby reports that it has written the commit record to its operating system | Weaker than a standby disk flush; an OS-level crash on that standby can still lose the data. |
| **on** | A synchronous standby reports that the commit record has been flushed to durable storage there | Stronger remote durability; this is the normal synchronous replication setting when a synchronous standby is configured. |
| **remote_apply** | The synchronous standby reports that it has replayed the transaction | The transaction has become visible to queries on that standby. |

If **synchronous_standby_names** is empty, remote modes do not create a remote wait. The local durability behavior is what matters.

### The latency trade-off

Suppose a primary is in Srinagar and a synchronous standby is in another region. A transaction may have to wait for a network round trip and the remote server's WAL processing before the commit can finish.

A slower or unreliable network can therefore increase commit latency. Synchronous replication is a business and architecture choice, not a setting to turn on without measuring the effects.

### Multiple synchronous standbys

PostgreSQL can use priority-based selection or quorum-based selection.

- A priority-based configuration selects a standby from an ordered list.
- A quorum-based configuration can wait for a required number of standbys from a group.

These approaches are useful for designs with several standby servers, but the number of acknowledgements required must be planned carefully. A commit can wait if the required number of synchronous standbys is not available.

Do not assume that simply having two standby servers means every commit is durably stored on both. The active synchronous configuration determines the actual guarantee.

---

## Physical Replication Versus Logical Replication

PostgreSQL supports two important replication styles. They solve related but different problems.

### Physical replication

Physical replication follows the physical WAL stream. It keeps a standby cluster close to the primary cluster at the storage level.

Typical uses:

- High availability.
- Whole-cluster standby.
- Read-only reporting from a hot standby.
- A physical starting point for failover or disaster-recovery design.

Physical replication generally requires the primary and standby to use compatible physical storage formats and the same PostgreSQL major version.

### Logical replication

Logical replication sends changes to selected tables using a publish-and-subscribe model.

The source database defines a **publication**. The destination database defines a **subscription** that connects to the publisher and requests one or more publications.

Think of physical replication as copying every instruction in the database's internal construction log. Logical replication is more like sending a list of business changes for selected tables.

Logical replication is useful when you need only selected tables or data copied, data movement between PostgreSQL major versions, a feed of changes for analytics or another application, or a controlled path to copy data between different environments.

### Basic logical replication vocabulary

| Term | Meaning |
|---|---|
| Publisher | The PostgreSQL server that exposes a publication. |
| Publication | A named set of tables or changes that can be sent to subscribers. |
| Subscriber | The server that defines a subscription and receives the published changes. |
| Subscription | The configuration that connects to a publisher and applies its changes. |
| Replication identity | The information used to identify rows for updates and deletes, usually a primary key. |
| Logical replication slot | A retained stream position that lets the subscriber continue consuming changes. |

Logical replication normally begins by copying an initial snapshot of the published table data. After that copy, changes made on the publisher are sent continually and applied on the subscriber.

### What logical replication does not copy automatically

This is an important boundary.

In PostgreSQL:

- Schema definitions and DDL commands are not replicated by logical replication.
- Sequence increments are not continuously replicated in the same way as table row changes.
- Large objects are not replicated.
- The subscriber's target tables must exist and be compatible with the incoming data.
- Conflicting writes on a subscriber can cause replication conflicts.

The initial schema can be copied separately, for example by using **pg_dump --schema-only**. Subsequent schema changes must be planned and applied to both sides in a safe order.

For a failover design that depends on logical replication, sequence values must be considered explicitly. A subscriber's sequence may be behind the row values even when table rows have replicated correctly.

### Quick comparison

| Question | Physical streaming replication | Logical replication |
|---|---|---|
| What is sent? | Physical WAL changes | Logical row changes for published objects |
| Scope | Whole cluster | Selected tables/changes |
| Initial state | Physical base backup | Initial table snapshot and compatible schema |
| Can it replicate between major versions? | Generally no; physical formats must match | Commonly used for supported cross-major-version replication |
| Does it replicate DDL automatically? | Physical changes are part of WAL stream | No; schema changes need separate management |
| Common use | Standby, high availability, whole-cluster copy | Selective data distribution, migrations, analytics |

Neither approach is a magical merge system. A simple primary/standby design normally has one write authority. If applications write to both sides without a deliberate conflict-management design, the system can create inconsistent or conflicting data.

---

## Read Scaling and Read-Your-Writes Consistency

A hot standby can serve read-only queries while it replays WAL. This can move some reporting or dashboard work away from the primary.

But a replica is not necessarily current at the exact instant a query arrives.

Imagine this application sequence:

1. A customer places an order on the primary.
2. The application receives a successful commit response.
3. The application immediately reads the order from a hot standby.
4. The standby has not replayed the order's WAL yet.

The read can temporarily fail to find the just-created order.

This is a read-after-write consistency problem. Applications must account for it.

Possible strategies include:

- Send a user's immediate follow-up read to the primary.
- Use a synchronous **remote_apply** policy where the application's requirement and latency budget justify it.
- Wait until the standby has replayed at least the required WAL location before routing the read.
- Use a consistency-aware routing layer.

Do not send every query to a standby just because it is available. Consider data freshness, query conflict behavior, capacity, and the application workflow.

---

## Replication Lag and Monitoring

Replication is not healthy merely because the standby process exists. You must know whether WAL is being sent, received, flushed, and replayed.

Think of a courier carrying a document:

- **Sent**: the courier has been given the document.
- **Written**: the receiving office has copied it into its working area.
- **Flushed**: the received copy has been made durable.
- **Replayed**: the receiving office has applied the instruction to its own records.

PostgreSQL exposes these stages through monitoring views.

### 1. Inspect connected standbys on the primary

Run on the primary:

~~~sql
SELECT
    application_name,
    client_addr,
    state,
    sync_state,
    sent_lsn,
    write_lsn,
    flush_lsn,
    replay_lsn,
    write_lag,
    flush_lag,
    replay_lag
FROM pg_stat_replication;
~~~

Important fields:

- **application_name** identifies the connected standby.
- **state** shows whether it is starting, catching up, or streaming.
- **sync_state** indicates whether it is asynchronous, synchronous, or a synchronous candidate.
- **sent_lsn** indicates how far WAL has been sent.
- **write_lsn** indicates how far the standby has written WAL.
- **flush_lsn** indicates how far the standby has flushed WAL.
- **replay_lsn** indicates how far the standby has applied WAL.

This view reports directly connected standbys. It does not automatically show every downstream standby in a cascading topology.

### 2. Inspect the WAL receiver on a standby

Run on the standby:

~~~sql
SELECT *
FROM pg_stat_wal_receiver;
~~~

This view shows the WAL receiver process and its connection state. A status of **streaming** is a sign that the receiver is actively streaming WAL.

A missing row does not by itself prove corruption. The server may not be configured as a streaming standby, it may be disconnected, or it may be using an archive at that moment.

### 3. Check whether the server is in recovery

Run on the server you are inspecting:

~~~sql
SELECT pg_is_in_recovery();
~~~

A physical standby in recovery normally reports **true**. A promoted primary reports **false** after it leaves recovery.

This is a useful classification check, but it does not tell you whether the replication design is safe or whether the node is sufficiently caught up to promote.

### 4. Compare received and replayed WAL positions

On the standby:

~~~sql
SELECT
    pg_last_wal_receive_lsn() AS last_received,
    pg_last_wal_replay_lsn() AS last_replayed;
~~~

If the received position is ahead of the replayed position, the standby has WAL waiting to be applied.

An administrator can compare primary and standby LSN positions, but LSN differences are byte distances, not automatically time-based lag. They should be interpreted together with workload, network throughput, storage performance, and replay activity.

A timestamp-based estimate can also be misleading when the primary has been idle. A standby that has no new WAL to replay may be completely caught up even if the timestamp of the last replayed transaction is old.

### 5. Monitor replication slots

On the primary:

~~~sql
SELECT
    slot_name,
    slot_type,
    active,
    restart_lsn,
    wal_status
FROM pg_replication_slots;
~~~

Look for inactive slots that are retaining WAL longer than expected. Review the slot owner and consumer before changing or dropping anything.

### A monitoring checklist

| Signal | Possible explanation | What to inspect next |
|---|---|---|
| No connected standby row | Standby disconnected, not configured, or not directly connected | Network, authentication, WAL sender and receiver logs |
| State remains catchup | Standby is still processing older WAL | WAL volume, network, disk I/O, replay speed |
| Sent position ahead of write position | Network or receiver-side pressure | Connection health, bandwidth, receiver logs |
| Write position ahead of flush position | WAL has been written but not fully flushed | Standby storage and flush activity |
| Flush position ahead of replay position | WAL received durably but not fully applied | Replay workload and hot-standby conflicts |
| Slot inactive with growing retained WAL | Consumer may be disconnected or abandoned | Consumer state, slot retention, available disk |
| Standby is connected but stale reads occur | Replication is asynchronous or replay is delayed | Application read routing and replay position |

Monitoring is an ongoing task. A single query snapshot is useful for diagnosis, but alerts should use measured trends, thresholds, and the importance of the application.

---

## Promotion, Switchover, and Failover

A standby does not become the primary merely because the old primary stops responding. A role transition must be deliberate.

### Promotion

Promotion moves a standby out of recovery so that it becomes a normal writable primary.

PostgreSQL provides mechanisms such as **pg_ctl promote** and **pg_promote()** to trigger promotion. Promotion should only happen when the administrator or failover system has established that the old primary cannot continue accepting conflicting writes.

### Failover

Failover is the emergency transition to a standby after a primary failure.

A complete failover process usually needs:

1. Detect that the primary is unavailable.
2. Determine which standby is the safest candidate to promote.
3. Prevent the old primary from continuing to accept writes.
4. Promote the chosen standby.
5. Route applications to the new primary.
6. Monitor the new primary.
7. Rebuild or rejoin a standby so that redundancy is restored.

PostgreSQL provides the database-level replication and promotion mechanisms. It does not provide all external failure-detection, fencing, and network-routing software needed for a complete automatic failover system.

### Switchover

A switchover is a planned role change, often used for maintenance or testing.

Because it is planned, administrators can confirm the standby is caught up, stop or redirect application writes safely, wait for the desired WAL state, promote the standby, route applications to it, and rebuild or reconfigure the old primary as a standby.

A routine switchover test is useful because an untested failover procedure is only a document, not proven operational capability.

### Split-brain: the critical danger

Split-brain happens when two servers both behave as if they are the active primary.

Imagine the original primary loses network connectivity to the standby but remains reachable by some applications. The standby may be promoted by an automatic failover manager. If the old primary continues accepting writes, two independent histories can be created.

This can lead to conflicting transactions and difficult or impossible data reconciliation.

A safe design needs **fencing**: a reliable mechanism that prevents the old primary from serving writes once a new primary has taken over. This may involve powering off or isolating the old server, revoking its write path, or using suitable infrastructure controls. The exact method depends on the platform.

**Never promote a standby while the old primary might still be accepting writes, unless a tested fencing mechanism has first made that impossible.**

### Rejoining the former primary

After promotion, the old primary has a history that may diverge from the new primary. It cannot simply be started as if nothing happened.

It may need to be rewound with a suitable tool such as **pg_rewind**, if its requirements are met, or recreated from a fresh base backup.

Before a failover, administrators should plan how the old primary will be removed from service and later reintroduced as a standby.

---

## What Replication Does Not Guarantee

Replication is powerful, but its boundaries must be clear.

### It does not replace a backup

A logical mistake or accidental deletion can be replicated. A separate backup gives you another recovery point.

### Asynchronous replication does not guarantee zero data loss

A primary can acknowledge a transaction before the standby has received or flushed it. If the primary fails before the required WAL reaches the standby, the latest transactions may be absent from the promoted server.

### Synchronous replication is not a complete disaster plan

Synchronous replication can wait for confirmation from a standby, but a catastrophic event can affect both sites, storage systems, credentials, or network paths. A synchronous design still needs independent backups, tested recovery, appropriate physical separation, and operational controls.

### Replication does not automatically route applications

The application or a connection-routing layer must know which endpoint is writable. A standby that has been promoted must be reachable by clients, and clients must stop writing to the former primary.

### Replication does not automatically provide multi-primary conflict resolution

The normal physical primary/standby model has a single writable primary. Logical replication can support more flexible data flows, but bidirectional writes introduce conflict and sequence-management problems that require deliberate design.

### Replication does not remove the need for security

WAL contains information about database changes and can expose sensitive data. Replication credentials must be protected, network access controlled, and transport secured.

---

## Worked Example A — An Online Shop With One Primary and One Standby

A small shop runs its primary in one server room. It has a standby in a separate location. The application writes all orders to the primary. The standby is configured for hot standby and can serve reports.

Assume the shop uses asynchronous physical streaming replication.

### Starting state

The primary and standby have the same data at LSN 8/10000000.

### A new transaction

A customer places an order. The primary commits it, and the transaction's WAL advances to 8/10012000.

### The standby is behind

The standby has only replayed up to 8/10008000.

The application reads from the primary and sees the new order. A report query on the standby may not see it yet because the standby has not replayed the relevant WAL.

### Primary failure

Suppose the primary becomes permanently unavailable before the standby receives and replays the remaining WAL.

If the standby is promoted, the order transaction may not be present there. This is possible with asynchronous replication.

### What the administrator should do

The operator must establish that the old primary is not still writable, select the best available standby, promote it, route applications to it, and record the recovery point. After the event, the system needs a new standby and a separate review of any transactions that were acknowledged by the old primary but absent on the promoted server.

The point is not to memorise the sample LSN values. It is to reason about the gap between the primary's commit position and the standby's receive and replay positions.

## Worked Example B — Choosing Between Async, Sync, and Logical Replication

A growing service has three needs:

1. Its order-writing path must have strong durability.
2. Its analytics team wants a subset of order data for reporting.
3. It wants to avoid slow commits during periods when the reporting server is offline.

A reasonable starting design is to consider separate replication purposes:

- A physical standby for whole-cluster high availability, with an explicit decision about asynchronous or synchronous commit behavior.
- A logical publication for the tables required by analytics.
- Independent backups and WAL archiving for recovery from deletion, corruption, or other data loss.

The design still needs careful analysis:

- If synchronous replication is required for orders, the network round-trip delay and availability of synchronous standbys must be understood.
- If analytics uses a logical subscriber, schema changes and sequence state must be handled separately.
- If reporting queries read a delayed subscriber, the report must accept that data may be behind the source.
- If the primary is promoted, logical subscribers and their replication slots need a failover plan as well.

There is no one replication setting that solves every requirement. Separate the problems and choose the mechanism for each one.

---

## Practical Lab A — Read a Replication Topology

This lab is a safe design exercise. It does not require you to create a standby or change server configuration.

Study the topology:

| Node | Role | What it does |
|---|---|---|
| Server A | Primary | Accepts writes and sends WAL |
| Server B | Physical hot standby | Receives and replays WAL; serves read-only reports |
| Server C | Logical subscriber | Receives selected order-table changes |
| Backup storage | Independent backup location | Holds backups and archived WAL |

### Tasks

1. Identify the only node that should accept ordinary application writes in this design.
2. Which node can serve read-only reports?
3. Which node receives only the selected published table changes?
4. Which resource protects against accidental deletion being replicated to the standby?
5. What must be checked before promoting Server B?
6. What must be prepared if Server A later returns?
7. Why might a report on Server B temporarily omit an order that was just committed on Server A?
8. What does Server C still need when a table's schema changes on Server A?

### Expected reasoning

- Server A is the only normal write primary.
- Server B is the hot standby and may serve read-only reports.
- Server C is the logical subscriber for selected data.
- The independent backup location protects against replicated mistakes.
- The administrator must establish which standby is most up to date and fence the old primary.
- The former primary must be rewound or rebuilt as a standby.
- Server B may not have replayed the latest WAL yet.
- The subscriber's schema must be updated separately because logical replication does not replicate DDL.

## Practical Lab B — Inspect a Configured Environment (Read-Only)

Use this lab only on a training environment or a server you are authorised to inspect. The queries are observational. Do not promote the standby, edit configuration, create replication slots, or change replication settings as part of this lab.

### Step 1 — Identify each server

On each server, run:

~~~sql
SELECT
    inet_server_addr() AS server_address,
    inet_server_port() AS server_port,
    pg_is_in_recovery() AS is_in_recovery;
~~~

Record which server is the primary and which is in recovery.

### Step 2 — Inspect connected physical standbys on the primary

Run:

~~~sql
SELECT
    application_name,
    client_addr,
    state,
    sync_state,
    sent_lsn,
    write_lsn,
    flush_lsn,
    replay_lsn
FROM pg_stat_replication;
~~~

Record the application name, state, synchronous state, and four WAL positions.

If no rows are returned, do not immediately assume an error. The server may not have a directly connected physical standby.

### Step 3 — Inspect the WAL receiver on the standby

Run:

~~~sql
SELECT *
FROM pg_stat_wal_receiver;
~~~

Look at the status, sender host, slot name, and received WAL positions.

### Step 4 — Inspect replication slots on the primary

Run:

~~~sql
SELECT
    slot_name,
    slot_type,
    active,
    restart_lsn,
    wal_status
FROM pg_replication_slots;
~~~

Record whether any slot is inactive. Do not drop or alter any slot.

### Step 5 — Compare receive and replay locations on the standby

Run:

~~~sql
SELECT
    pg_last_wal_receive_lsn() AS last_received,
    pg_last_wal_replay_lsn() AS last_replayed;
~~~

Explain what it means if the receive position is ahead of the replay position.

### Step 6 — Write a short replication health report

Your report should state which node is primary, which node is standby, whether the standby is connected and streaming, whether it is receiving WAL, whether it is replaying WAL, whether there are inactive replication slots, and what additional evidence you would collect before declaring the system safe for failover.

If you do not have access to a configured replica, complete the same report from the supplied worked examples and identify each piece of information as hypothetical.

---

## Common Replication Misunderstandings

| Misunderstanding | Correction |
|---|---|
| "Replication is the same as backup." | Replication follows changes; independent backups protect against replicated mistakes and loss of the cluster. |
| "A standby is automatically a primary if the primary fails." | A failover system must detect failure, select a standby, prevent split-brain, promote, and route clients. |
| "Asynchronous replication cannot lose committed transactions." | A transaction can be acknowledged before its WAL reaches the standby. |
| "Synchronous replication has no performance cost." | Commits wait for remote acknowledgement, which adds network and standby latency. |
| "Every read from a hot standby is current." | A hot standby can lag behind the primary and return slightly older data. |
| "A replication slot is always harmless." | An inactive slot can retain WAL and fill the primary's storage. |
| "Physical replication copies only one database." | Physical replication follows the entire PostgreSQL cluster. |
| "Logical replication copies all schema changes." | Logical replication does not replicate DDL automatically. |
| "A logical subscriber's sequence will always be current." | Incremental sequence changes are not replicated like table row changes. |
| "Two nodes can both be primary after a network split." | A safe design prevents this with a tested fencing and failover process. |
| "PostgreSQL includes a complete automatic failover manager." | PostgreSQL provides promotion and replication mechanisms; external failure detection and orchestration are required. |
| "A replica in another room is automatically a disaster-recovery plan." | A complete plan also needs independent backups, network and identity controls, operational procedures, and restore/failover tests. |

## Practice Exercises

Attempt these before reading the answer guidance.

### Exercise 1 — Physical or logical?

A team needs a whole-cluster standby that can be promoted if the primary fails. Should it begin with physical or logical replication? Explain.

### Exercise 2 — Selected tables

An analytics team needs only the orders and products tables from an operational database. Which replication style may be more suitable, and what is its basic model?

### Exercise 3 — The delayed standby

The primary has committed an order, but the standby has not replayed the corresponding WAL. Can a report on the standby fail to see the order? Why?

### Exercise 4 — Asynchronous data loss

A primary acknowledges a transaction, then fails before the standby receives the transaction's WAL. What could happen when the standby is promoted?

### Exercise 5 — Synchronous commit

Why does synchronous replication usually add latency to a write transaction?

### Exercise 6 — remote_write versus on

What is the key durability difference between remote_write and on for a synchronous standby?

### Exercise 7 — remote_apply

Why might an application choose remote_apply for a particular read-after-write workflow?

### Exercise 8 — Replication slot

A standby has been disconnected for several days. The primary's pg_wal directory is growing.

What should the administrator inspect, and why should they not blindly delete files from pg_wal?

### Exercise 9 — Logical DDL

A publisher adds a column to a table. Why might the subscriber's apply process stop with an error?

### Exercise 10 — Failover safety

A monitoring tool cannot contact the primary, but the old primary might still be accepting application writes over another network path. Should the standby be promoted immediately? Explain the danger and the safety step required.

---

## Answer Guidance

### Exercise 1

Physical replication is the normal starting choice for a whole-cluster standby. It follows the physical WAL stream and keeps the standby's cluster close to the primary's state.

### Exercise 2

Logical replication may be a better fit. The publisher defines a publication for the selected tables, and the subscriber creates a subscription to receive their initial data and subsequent changes.

### Exercise 3

Yes. A hot standby may serve read-only queries while it is still applying WAL. If it has not replayed the transaction's WAL, the row may not yet be visible on that standby.

### Exercise 4

The standby may not contain the acknowledged transaction. If it is promoted, that transaction may be absent from the new primary because asynchronous replication does not wait for remote receipt or flush before the original commit succeeds.

### Exercise 5

The primary waits for a response from a remote standby. At minimum, that adds network round-trip time and the remote server's WAL processing time required by the selected acknowledgement mode.

### Exercise 6

remote_write waits for the standby to write the commit record to its operating system, but not necessarily flush it to durable storage. on waits for the standby to flush the commit record to durable storage.

### Exercise 7

remote_apply waits until the standby has replayed the transaction, making it visible to standby queries. This can help an application read from that standby after a write without observing the old state.

### Exercise 8

Inspect the slot's activity, restart LSN, WAL status, retention settings, and available disk. A replication slot may be preserving WAL required by the standby. Manually deleting WAL can break replication or recovery. Determine whether the standby can reconnect or needs a planned rebuild before making changes.

### Exercise 9

Logical replication does not replicate DDL. The subscriber table must be updated separately so it can accept the incoming row data. Schema changes should be coordinated on both sides.

### Exercise 10

No. Promoting while the old primary might still accept writes creates a split-brain risk. The operator must first fence or isolate the old primary, confirm the candidate standby is suitable, and then promote according to a tested procedure.

---

## Knowledge Assessment

Try to answer each question without notes.

1. What is replication, and how does it differ from a backup?
2. What is the role of a primary server?
3. What is the role of a physical standby?
4. What is the difference between a warm standby and a hot standby?
5. Why does a physical standby need an initial base backup?
6. What do WAL sender and WAL receiver processes do?
7. What does standby.signal request?
8. What is the purpose of primary_conninfo?
9. Why should a replication user be dedicated and protected?
10. What does a physical replication slot preserve?
11. Why can an inactive replication slot be dangerous?
12. What is the default replication mode for PostgreSQL streaming replication?
13. What is the main risk of asynchronous replication during failover?
14. What does synchronous replication add to a transaction commit?
15. What is the difference between remote_write and on?
16. What extra guarantee does remote_apply provide?
17. What is the difference between physical and logical replication?
18. What are publisher, publication, subscriber, and subscription?
19. Does logical replication automatically copy DDL?
20. Why might a logical subscriber have an out-of-date sequence value?
21. What does pg_stat_replication show?
22. What does pg_stat_wal_receiver show?
23. What does pg_is_in_recovery() help identify?
24. What is replication lag?
25. What is promotion?
26. What is the difference between failover and switchover?
27. What is split-brain?
28. Why is fencing important?
29. Why should replication never be treated as the only backup?
30. Name two important checks before promoting a standby.

### Answers and Explanations

1. **Replication sends changes to another server; a backup is a separately protected recovery copy.** Replication improves availability or read capacity, while backups protect against a different set of failures.
2. **The primary accepts ordinary read-write application transactions and generates the WAL that replicas follow.**
3. **A physical standby receives and replays WAL to maintain a copy of the primary's cluster.**
4. **A warm standby follows the primary but does not serve normal read queries; a hot standby also accepts read-only queries while recovery continues.**
5. **A WAL stream is a sequence of changes, not a complete database.** The base backup supplies the consistent starting state.
6. **The WAL sender transmits WAL from the primary; the WAL receiver on the standby receives and writes it.** The standby recovery process then replays it.
7. **It requests standby mode when the cluster starts.**
8. **It tells the standby how to connect to its upstream primary.**
9. **The replication role can read the WAL stream, which may contain sensitive information.** Credentials and source-host access must be tightly controlled.
10. **It reserves WAL that a standby or subscriber still needs.** This helps prevent the primary from recycling required log segments too early.
11. **If the consumer stays disconnected, the slot may retain large amounts of WAL and fill the primary's storage.**
12. **Asynchronous replication.**
13. **The primary may have acknowledged transactions that the standby has not received or flushed.** Those transactions may be absent after promotion.
14. **It makes selected commits wait for a configured acknowledgement from one or more synchronous standbys.**
15. **remote_write waits for the remote operating-system write; on waits for the remote WAL flush to durable storage.**
16. **remote_apply waits for the standby to replay the transaction so that it is visible to standby queries.**
17. **Physical replication follows physical WAL changes for the cluster; logical replication sends selected logical data changes for published objects.**
18. **The publisher offers a publication; the subscriber defines a subscription to receive and apply it.**
19. **No.** Schema definitions and DDL must be managed separately.
20. **Incremental sequence changes are not replicated like table rows.** The subscriber's sequence state may need to be refreshed before writes or failover.
21. **It reports each directly connected standby's WAL sender state and the sent, written, flushed, and replayed positions.**
22. **It reports the state and connection information of the standby's WAL receiver.**
23. **It helps identify whether the current server is still in recovery, as a physical standby normally is.**
24. **It is the gap between the primary's generated or sent WAL and the standby's received, flushed, or replayed WAL positions.**
25. **Promotion moves a standby out of recovery so that it becomes a writable primary.**
26. **Failover is an unplanned emergency role change; switchover is a planned role change.**
27. **Split-brain occurs when two servers both act as active primaries and accept conflicting writes.**
28. **Fencing ensures the former primary cannot continue accepting writes after a new primary takes over.**
29. **A mistaken or malicious change can be replicated.** A backup provides a separate recovery point from before that change.
30. **Confirm the old primary is fenced and check that the candidate standby is the most suitable available node, including its receive/replay position and health.**

---

## Lesson Summary

Replication keeps another server receiving changes from a source. In PostgreSQL's common physical primary/standby design, the primary generates WAL, the standby receives it, and the standby replays it.

Remember:

- Replication and backups protect against different risks; use both.
- A physical standby starts from a base backup and follows the primary's WAL stream.
- A hot standby can serve read-only queries, but those queries may see data that is slightly behind the primary.
- PostgreSQL physical streaming replication is asynchronous by default.
- Synchronous replication makes commits wait for remote acknowledgement, increasing latency but strengthening the durability guarantee.
- remote_write, on, and remote_apply wait for different remote stages.
- Physical replication copies the cluster at the physical WAL level.
- Logical replication uses publications and subscriptions to send selected table changes.
- Logical replication does not automatically replicate DDL, and sequence state needs special care.
- Replication slots preserve required WAL but can fill the primary's disk if consumers stay disconnected.
- Monitor the primary with pg_stat_replication and the standby with pg_stat_wal_receiver.
- Promote a standby only through a tested failover procedure that fences the old primary.
- PostgreSQL supplies replication and promotion mechanisms, but external failure detection and orchestration are needed for automatic failover.
- Restore drills, independent backup storage, monitoring, and written operational procedures remain essential.

### The One-Sentence Test

Replication keeps another server close to the primary's changing state, but a safe design still needs a clear durability choice, lag monitoring, a tested failover process, split-brain prevention, and independent backups.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Replication | Sending database changes to another server so it can maintain a related copy of the data. |
| Primary | The normal read-write server that generates WAL. |
| Standby | A server that receives and replays changes from a primary. |
| Warm standby | A standby that follows the primary but does not serve normal read queries. |
| Hot standby | A standby that can serve read-only queries while replaying WAL. |
| Physical replication | Replication of physical WAL changes for a whole cluster. |
| Logical replication | Replication of selected logical table changes through publications and subscriptions. |
| WAL sender | Primary-side process that sends WAL to a standby. |
| WAL receiver | Standby-side process that receives the WAL stream. |
| Replication slot | A persistent position that reserves required WAL for a replication consumer. |
| Replication lag | The delay or position gap between the primary and the standby. |
| Asynchronous replication | Replication where the primary does not wait for the standby before acknowledging a commit. |
| Synchronous replication | Replication where selected commits wait for configured standby confirmation. |
| Publisher | A logical replication source that defines publications. |
| Publication | A set of tables or changes made available for logical subscribers. |
| Subscriber | A logical replication destination that receives publications. |
| Subscription | The subscriber-side configuration for receiving and applying published changes. |
| Promotion | Moving a standby out of recovery so it becomes a writable primary. |
| Failover | Emergency role change from an unavailable primary to a standby. |
| Switchover | Planned role change between primary and standby. |
| Split-brain | A failure in which two nodes both act as active primaries. |
| Fencing | A safeguard that prevents the former primary from accepting writes after failover. |
| RPO | Recovery Point Objective: the maximum acceptable recent-data loss. |
| RTO | Recovery Time Objective: the target time to restore service. |
| Hot-standby feedback | A mechanism that informs the primary about row versions a standby still needs for its queries. |
| Cascading replication | A standby forwarding WAL to one or more downstream standbys. |

## Further Reading

These official PostgreSQL 19 references were used to verify this lesson:

- [PostgreSQL — High Availability, Load Balancing, and Replication](https://www.postgresql.org/docs/19/high-availability.html): primary/standby design, hot standby, replication trade-offs, and high availability.
- [PostgreSQL — Log-Shipping Standby Servers](https://www.postgresql.org/docs/19/warm-standby.html): standby operation, streaming replication, replication slots, synchronous replication, and read-your-writes consistency.
- [PostgreSQL — Replication Configuration](https://www.postgresql.org/docs/19/runtime-config-replication.html): WAL sender, slot, and primary/standby settings.
- [PostgreSQL — Failover](https://www.postgresql.org/docs/19/warm-standby-failover.html): promotion, fencing, failover orchestration, and rejoining the former primary.
- [PostgreSQL — Logical Replication](https://www.postgresql.org/docs/19/logical-replication.html): publisher/subscriber model, initial snapshot, and logical data changes.
- [PostgreSQL — Logical Replication Restrictions](https://www.postgresql.org/docs/19/logical-replication-restrictions.html): schema, DDL, sequence, large-object, and other limitations.
- [PostgreSQL — Monitoring Database Activity](https://www.postgresql.org/docs/19/monitoring-stats.html): pg_stat_replication, pg_stat_wal_receiver, and replication-slot statistics.

**Chapter complete:** the next step is the consolidated Chapter 8 knowledge check, followed by Chapter 9 in the DBMS course.
