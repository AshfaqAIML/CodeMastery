---
lesson_id: DBMS-CH08-L03
title: "Backup and Restore, Practiced"
chapter_id: DBMS-CH08
course_id: DBMS
status: completed
order: 3
difficulty: intermediate
estimated_time: "100–130 minutes"
---

# Lesson 3 — Backup and Restore, Practiced

## Lesson Overview

A database that survives a process crash is not automatically safe from a lost disk, a mistaken deletion, a damaged server, or human error. Crash recovery repairs an existing cluster using the files and WAL that remain available. A backup gives you a separate copy from which you can rebuild or recover data.

In this lesson, you will create a small practice database, take a PostgreSQL custom-format backup, restore it into a different empty database, and verify the restored rows and relationships. The restore target is deliberately separate from the source. You will not overwrite or drop the original database.

You will also compare three backup approaches: logical backups with pg_dump and pg_dumpall; physical backups of a complete PostgreSQL cluster with pg_basebackup; and continuous WAL archiving combined with a base backup for point-in-time recovery.

The main practical skill is not simply running a backup command. It is proving that the backup can be restored and that the restored data is usable.

## Why This Lesson Matters

Imagine a small shop that stores customer accounts and orders in PostgreSQL. A staff member accidentally deletes an order table. A laptop's disk stops working. An administrator changes a schema incorrectly and discovers the problem after the application has already written more data.

WAL crash recovery cannot always solve these problems. If the table has been deliberately dropped and that change is validly committed, crash recovery will preserve the committed drop. If the disk containing the only copy is lost, its local WAL is lost with it.

A backup changes the situation. It provides a separate starting point. With the right backup method and the necessary WAL archive, an administrator can restore the database to an earlier recoverable state.

There is a catch: a file that looks like a backup is not proof of a working recovery plan. The archive might be incomplete, stored on the same disk that failed, missing required roles, or impossible to restore with the available PostgreSQL version. A practical restore test reveals these problems before a real emergency.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between crash recovery and backup-based recovery.
- Choose between a logical dump, a physical base backup, and continuous WAL archiving for a stated need.
- Create a custom-format backup of one PostgreSQL database with pg_dump.
- Inspect a dump archive and restore it into a separate empty database with pg_restore.
- Verify restored rows, totals, constraints, and relationships instead of trusting a successful command alone.
- Explain why pg_dump does not back up cluster-wide roles and tablespaces.
- Describe when pg_dumpall and pg_basebackup are appropriate.
- Explain how a base backup and an unbroken WAL archive support point-in-time recovery.
- Define recovery point objective (RPO) and recovery time objective (RTO) in practical terms.
- Design a basic backup routine that includes secure storage, retention, monitoring, and restore drills.

## Prerequisites

You should understand basic SQL (CREATE, INSERT, SELECT, primary keys, and foreign keys), PostgreSQL databases and schemas, WAL and crash recovery from Lessons 1 and 2, and how to open PowerShell, Command Prompt, or a terminal.

You need a local or training PostgreSQL server and its command-line client tools: psql, createdb, pg_dump, pg_restore, and (for the optional physical-backup discussion) pg_basebackup.

---

## First Principle: A Backup Is Only Proven by a Restore

![PostgreSQL backup, restore, and verification workflow](./lessons/03-backup-restore-verify.svg)

Think of a backup like a spare key. Having a key-shaped object in a drawer does not prove it opens the door. You need to test it on the correct lock.

The same is true for database backups.

A complete backup-and-restore exercise has at least five stages:

1. Decide what data and database objects must be protected.
2. Create the backup using a method that matches the recovery requirement.
3. Store the backup somewhere protected and separate from the source.
4. Restore it into a safe target.
5. Verify the restored database against known expectations.

For important systems, record how long the backup takes and how long the restore takes. Keep the command, tool version, backup date, source version, destination version, and verification result with the backup record.

A backup command that returned exit code zero is useful evidence, but it does not replace a restore test. The restored application data, schema, permissions, extensions, and operational dependencies must also be checked.

## Three PostgreSQL Backup Approaches

PostgreSQL's main backup techniques are SQL dumps, file-system-level backups, and continuous archiving. Each solves a different problem.

### Logical backup: export database objects and data

A logical backup records the database structure and content in a form PostgreSQL can use to recreate the objects. The main command is **pg_dump**.

Think of it as copying the recipe and ingredients rather than photographing the kitchen. You can restore the recipe into a different empty kitchen and rebuild the meal.

Important characteristics:

- pg_dump backs up one database at a time.
- It creates a consistent export even while other users read or write the source database.
- It can create a plain SQL script or an archive format.
- A custom-format archive can be inspected and selectively restored with pg_restore.
- It is useful for database-level migration, selective recovery, and portable backups.
- It does not save cluster-wide roles and tablespaces; those are global objects handled separately.

The fact that pg_dump can work while other users are active does not mean every production backup strategy should rely on a nightly SQL dump alone. Backup frequency, size, recovery time, and point-in-time requirements matter.

### Physical backup: copy the database cluster

A physical backup copies the database cluster's files in the format PostgreSQL needs to run the cluster. The normal online utility is **pg_basebackup**.

Think of this as making a complete copy of a workshop, including the workbenches, tools, storage areas, and wiring, rather than writing down the recipe for one product.

Important characteristics:

- A base backup covers the whole PostgreSQL cluster, not one selected database or table.
- It is suitable as the starting point for recovery using WAL.
- It can also be used as the starting point for a physical standby.
- It requires a replication-capable connection and suitable server configuration.
- Tablespaces need attention when the backup is placed on the same host or moved to another host.

A physical backup is not a file that you should casually copy over a live data directory. A restore requires a compatible PostgreSQL environment, correct file ownership and permissions, correct tablespace locations, and the necessary WAL. It is an administrator-level recovery procedure.

### Continuous archiving: keep a sequence of WAL files

Continuous archiving saves completed WAL segments to a separate archive location. Combined with a base backup, the archived WAL can be replayed to recover changes made after the base backup.

Think of a physical base backup as a saved game and the WAL archive as the sequence of events that happened afterward. With both, you can rebuild the saved state and replay events up to a chosen point.

This approach is the foundation of PostgreSQL point-in-time recovery (PITR). It is useful when a business needs to recover to a moment before an accidental change, rather than only to the time of its last full backup.

The archive must be continuous for the required recovery range. A missing required WAL segment can prevent recovery to a later target.

### Compare the approaches

| Approach | What it protects | Common purpose | Main limitation |
|---|---|---|---|
| pg_dump | One database's logical objects and data | Portable backup, migration, selective restore | Does not include cluster-wide roles and tablespaces; large restores may take longer |
| pg_dumpall | Multiple databases and global objects in a SQL script | Cluster-wide logical export, global-object backup | Can produce large scripts and needs suitable privileges for a complete dump |
| pg_basebackup | A physical copy of the whole cluster | Full-cluster restore, PITR starting point, standby seed | Requires replication setup and correct physical restore handling |
| Base backup plus WAL archive | A physical starting point and later log history | Point-in-time recovery | Requires continuous WAL retention, monitoring, and a tested recovery process |

No single method is automatically best for every database. A small learning database may be easy to protect with pg_dump. A production system may need physical backups and WAL archiving to meet its recovery objectives.

---

## What pg_dump Includes — and What It Does Not

A logical database dump records the database objects and contents needed to reconstruct that database. This commonly includes schema definitions, table data, indexes, constraints, sequences and their saved values, views, functions, and large objects where present.

However, do not assume that one database dump is a complete copy of the PostgreSQL server installation.

| Item | Included in a normal single-database pg_dump? | Important note |
|---|---|---|
| Tables and rows | Yes | Data and definitions are dumped unless options exclude them. |
| Index definitions | Yes | Indexes are rebuilt during restore. |
| Primary and foreign keys | Yes | Constraints are recreated as part of the schema. |
| Sequence state | Yes | The sequence's saved value is part of the database dump. |
| Views and functions | Yes | Their definitions are included. |
| Large objects | Yes, unless excluded | Restore limitations apply when selecting only part of an archive. |
| Other databases in the same cluster | No | pg_dump exports one database. |
| Cluster roles and tablespaces | No | Use pg_dumpall for global objects. |
| Operating-system files and service configuration | No | Protect configuration separately. |
| Extension binaries installed on the server | No | Install compatible extension packages on the target server before restoring extension-dependent objects. |
| WAL archive for PITR | No | WAL archiving is a separate part of a physical backup/PITR plan. |

A dump can contain commands that create an extension, but it does not package the extension's operating-system library or server-side binary. A restore target must have the required extension files installed and compatible with its PostgreSQL version.

### Back up global objects when needed

PostgreSQL roles and tablespaces exist at cluster level rather than inside one database. A database dump does not contain these global objects.

The **pg_dumpall** utility can export all databases and global objects. Its **--globals-only** option exports global objects such as roles and tablespaces without dumping the databases themselves.

Example:

~~~text
pg_dumpall -h localhost -p 5432 -U postgres --globals-only -f "C:\db-backups\cluster-globals.sql"
~~~

This command normally requires elevated database privileges for a complete result. Restoring roles and tablespaces also requires suitable privileges. Protect this file: it may contain sensitive role information, including password hashes.

A global-object backup is not an excuse to restore a production cluster's roles and tablespaces blindly into a shared development server. Review the target first and restore only what is appropriate.

---

## Choose a Format: Plain SQL or Custom Archive

pg_dump can produce more than one format.

### Plain SQL format

A plain dump is a text file containing SQL statements. A person can open it in a text editor and inspect the commands, subject to its size and encoding. The normal restore tool is **psql**.

Advantages:

- Easy to inspect and search.
- Useful for small databases and simple transfers.
- The output is SQL rather than a PostgreSQL archive format.

Limitations:

- Restore is generally performed as a sequence of SQL commands.
- Selective restore and parallel restoration are less flexible.
- Large text files can be cumbersome to handle.

### Custom archive format

The custom format is created with the **-Fc** option. It is designed to work with **pg_restore**.

Advantages:

- The archive can be listed before restoring.
- You can select particular objects or sections.
- You can change the order in which items are restored.
- Parallel restoration is supported.
- The format is compressed by default.

For this lesson, use the custom format. It gives you one archive file and a clear, controlled restore into a separate database.

### A note about trust

A database dump is not guaranteed to be harmless just because it is a backup file. PostgreSQL warns that restoring a dump can cause the destination to execute code chosen by the source database superusers.

Only restore archives from sources you trust. For an unfamiliar dump, inspect its contents before executing it. The custom archive can be rendered as SQL with pg_restore's file output option for review.

---

## Practical Lab — Back Up and Restore a Shop Database

This is the main hands-on exercise. You will create a small database, export it, restore it into a different database, and verify the results.

**Safety rules for this lab**

- Use a local or disposable training PostgreSQL server.
- Do not use a production database.
- Do not drop, overwrite, or restore into the original source database.
- Keep the backup file outside PostgreSQL's data directory.
- Use a restore database name different from the source database name.
- Replace the sample login name with a role you can authenticate as.
- Restore only a dump you created and trust.

The commands below use Windows PowerShell paths. If you use Linux or macOS, substitute a suitable absolute directory path and use the same PostgreSQL utility names.

### Step 1 — Confirm your client tools and server version

Open PowerShell and run:

~~~powershell
psql --version
pg_dump --version
pg_restore --version
~~~

The versions should be compatible with the server you are backing up.

Check the server version inside psql:

~~~sql
SHOW server_version;
~~~

For the smoothest workflow, use pg_dump from the same major release as the source server, or a newer supported client. A pg_dump client cannot dump from a server whose major version is newer than the client's own major version. A dump intended for a newer PostgreSQL server is generally more practical than attempting to load it into an older major version; compatibility with older servers is not guaranteed.

### Step 2 — Create the practice database

Connect to the maintenance database named **postgres**. The role used for this step must have the CREATEDB privilege; later steps also require permission to create schemas and tables in the practice database. Use a training or administrator-approved role, not an account whose privileges you do not understand.

~~~powershell
psql -h localhost -p 5432 -U your_role -d postgres
~~~

Inside psql, create a database for the exercise:

~~~sql
CREATE DATABASE shop_training;
~~~

Exit psql with:

~~~text
\q
~~~

If the database name already exists, do not drop it just to continue. Choose a new name, such as **shop_training_lab2**, and consistently use that name in the remaining commands.

### Step 3 — Create a small schema and known data

Connect to the new practice database:

~~~powershell
psql -h localhost -p 5432 -U your_role -d shop_training
~~~

Create two related tables:

~~~sql
CREATE SCHEMA retail;

CREATE TABLE retail.customers (
    customer_id integer PRIMARY KEY,
    full_name text NOT NULL
);

CREATE TABLE retail.orders (
    order_id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    customer_id integer NOT NULL
        REFERENCES retail.customers(customer_id),
    total_amount numeric(10, 2) NOT NULL
        CHECK (total_amount >= 0)
);
~~~

Insert a few customers and orders:

~~~sql
INSERT INTO retail.customers (customer_id, full_name)
VALUES
    (1, 'Amina Khan'),
    (2, 'Yusuf Shah'),
    (3, 'Sara Mir');

INSERT INTO retail.orders (customer_id, total_amount)
VALUES
    (1, 1200.00),
    (2, 450.00),
    (1, 800.00),
    (3, 250.00);
~~~

### Step 4 — Record the expected results before taking the backup

Run:

~~~sql
SELECT
    COUNT(*) AS order_count,
    SUM(total_amount) AS total_order_value
FROM retail.orders;
~~~

Expected result:

| order_count | total_order_value |
|---:|---:|
| 4 | 2700.00 |

Now verify the relationships:

~~~sql
SELECT
    COUNT(*) AS orders_without_customer
FROM retail.orders AS o
LEFT JOIN retail.customers AS c
    ON c.customer_id = o.customer_id
WHERE c.customer_id IS NULL;
~~~

Expected result: **0**.

Also list the four orders:

~~~sql
SELECT order_id, customer_id, total_amount
FROM retail.orders
ORDER BY order_id;
~~~

Keep these results. They are your restore-verification checklist.

Exit psql:

~~~text
\q
~~~

### Step 5 — Create a backup directory outside the data directory

In PowerShell:

~~~powershell
New-Item -ItemType Directory -Force -Path "C:\db-backups" | Out-Null
~~~

This path is only an example. Use a directory you control, with enough space, that is not inside the PostgreSQL server's data directory.

For a real production system, a backup stored on the same disk as the database is not sufficient protection against disk failure. Copy or send verified backups to a separate protected storage location.

### Step 6 — Create a custom-format database backup

Run:

~~~powershell
pg_dump -h localhost -p 5432 -U your_role -Fc -f "C:\db-backups\shop_training.dump" shop_training

if ($LASTEXITCODE -ne 0) {
    throw "pg_dump failed. Do not treat this backup as successful."
}
~~~

What the options mean:

- **-h localhost** connects to the local server.
- **-p 5432** specifies the PostgreSQL port.
- **-U your_role** selects the database role used for authentication.
- **-Fc** chooses the custom archive format.
- **-f** sends the output to the named file.
- **shop_training** is the source database.

The utility may prompt for a password depending on your authentication setup. Do not put a real password directly in a script or share it in a command transcript.

A successful run should return to the PowerShell prompt without an error. Check the file:

~~~powershell
Get-Item "C:\db-backups\shop_training.dump" |
    Select-Object FullName, Length, LastWriteTime
~~~

A non-zero file size is a useful first check, but it is not proof that the archive can be restored.

### Step 7 — Inspect the archive

List the table of contents:

~~~powershell
pg_restore --list "C:\db-backups\shop_training.dump"
~~~

You should see entries for the schema, tables, data, and related objects.

You can also calculate a hash:

~~~powershell
Get-FileHash "C:\db-backups\shop_training.dump" -Algorithm SHA256
~~~

A hash is useful for checking whether a copied file changed in transit. It does not prove that the database contents are logically correct. The restore test is still required.

### Step 8 — Create a separate, empty restore database

Do not restore over **shop_training**.

Create a new database from the empty **template0** template:

~~~powershell
createdb -h localhost -p 5432 -U your_role -T template0 shop_training_restore

if ($LASTEXITCODE -ne 0) {
    throw "Could not create the separate restore database."
}
~~~

Using a fresh target avoids conflicts with existing tables and objects. The restore database must be empty for this lab.

### Step 9 — Restore the archive

Run:

~~~powershell
pg_restore --exit-on-error --verbose --no-owner --no-privileges -h localhost -p 5432 -U your_role -d shop_training_restore "C:\db-backups\shop_training.dump"

if ($LASTEXITCODE -ne 0) {
    throw "Restore failed. Inspect the first reported error before continuing."
}
~~~

Understand the important options:

- **--exit-on-error** stops the restore when an error occurs instead of continuing through the rest of the archive.
- **--verbose** prints more information about the restore process.
- **--no-owner** does not recreate ownership as it existed in the source; the restore login becomes the owner of the restored objects.
- **--no-privileges** does not replay the saved GRANT and REVOKE statements.
- **-d shop_training_restore** names the destination database.

These ownership and privilege choices are deliberate for a training restore into a separate database. A production restore may need the original roles and privileges. In that case, prepare the required roles first and use a restore plan that preserves ownership and access rules.

The source database remains unchanged.

### Step 10 — Verify the restored data

Connect to the restore database:

~~~powershell
psql -h localhost -p 5432 -U your_role -d shop_training_restore
~~~

Repeat the order summary:

~~~sql
SELECT
    COUNT(*) AS order_count,
    SUM(total_amount) AS total_order_value
FROM retail.orders;
~~~

The expected result is still four orders and a total value of 2700.00.

Check the customer references:

~~~sql
SELECT
    COUNT(*) AS orders_without_customer
FROM retail.orders AS o
LEFT JOIN retail.customers AS c
    ON c.customer_id = o.customer_id
WHERE c.customer_id IS NULL;
~~~

Expected result: **0**.

Inspect the restored rows:

~~~sql
SELECT order_id, customer_id, total_amount
FROM retail.orders
ORDER BY order_id;
~~~

Compare the output with the values you recorded before the backup.

Check that the primary key and foreign key constraints exist:

~~~sql
SELECT
    conname,
    contype
FROM pg_constraint
WHERE conrelid IN (
    'retail.customers'::regclass,
    'retail.orders'::regclass
)
ORDER BY conrelid::regclass::text, conname;
~~~

You should see the primary key constraints and the foreign key constraint. The table's amount check constraint should also appear.

Finally, collect statistics for the restored tables:

~~~sql
ANALYZE retail.customers;
ANALYZE retail.orders;
~~~

The restored tables can now be queried normally. PostgreSQL statistics used by the query planner should be refreshed after a restore when necessary.

Exit psql:

~~~text
\q
~~~

### Step 11 — Record the restore test

Write down the backup file name and location, source database and server version, pg_dump client version, backup creation date and exit status, archive file size and SHA-256 hash, restore database name, pg_restore exit status, expected and actual order count, expected and actual order total, foreign-key orphan count, and any warnings or errors.

The restore test is now meaningful because you have compared the restored contents with known expected results.

---

## Second Demonstration — Plain SQL Backup and Restore

The custom format is flexible, but it is useful to recognise a plain SQL dump.

Use the same practice database and a different backup file:

~~~powershell
pg_dump -h localhost -p 5432 -U your_role -Fp -f "C:\db-backups\shop_training.sql" shop_training

if ($LASTEXITCODE -ne 0) {
    throw "Plain SQL backup failed."
}
~~~

Create another empty destination database:

~~~powershell
createdb -h localhost -p 5432 -U your_role -T template0 shop_training_sql_restore
~~~

Restore the plain SQL script using psql:

~~~powershell
psql -X -v ON_ERROR_STOP=1 -h localhost -p 5432 -U your_role -d shop_training_sql_restore -f "C:\db-backups\shop_training.sql"

if ($LASTEXITCODE -ne 0) {
    throw "Plain SQL restore failed."
}
~~~

The options **-X** and **ON_ERROR_STOP=1** are useful for a predictable restore. The first prevents psql from loading personal startup settings from a psql configuration file. The second makes psql stop when a SQL error occurs.

Connect to **shop_training_sql_restore** and run the same verification queries. The row count, total amount, and relationship checks should match the original practice database.

### When would you choose each format?

| Need | Better starting choice |
|---|---|
| Read the generated SQL | Plain format |
| Select individual database objects during restore | Custom or directory archive |
| Parallel restore of a large archive | Custom or directory archive |
| Simple script that can be passed to psql | Plain format |
| One database backup with flexible restore options | Custom format |

The archive format is not a universal replacement for a physical backup. It solves a different problem.

---

## Cluster-Level and Physical Backup: Understand the Boundary

Your hands-on restore protected one database. What if the server contains several databases and many roles?

### Global objects with pg_dumpall

A separate global-object export can be created with:

~~~powershell
pg_dumpall -h localhost -p 5432 -U postgres --globals-only -f "C:\db-backups\cluster-globals.sql"
~~~

This is a cluster-level logical export of global objects such as roles and tablespaces. It does not include the contents of the individual databases when **--globals-only** is specified.

Treat this file as sensitive. It can contain role definitions and password hashes. Review the target cluster before restoring global objects, especially if the target already has roles with the same names.

### Physical base backup with pg_basebackup

The physical backup utility is **pg_basebackup**. It connects to a running server using the replication protocol and takes a base backup of the whole cluster.

A simplified example for a dedicated training server is:

~~~powershell
pg_basebackup -h localhost -p 5432 -U replication_backup -D "C:\db-backups\cluster-base" -Fp -X stream -P
~~~

This command is illustrative. Do not run it on an unfamiliar or production cluster without administrator approval.

The connection role must have the REPLICATION attribute or be a superuser, and the server's pg_hba.conf must allow the replication connection. Server settings such as max_wal_senders must permit the backup connection and WAL streaming.

Important details:

- The destination directory must not contain unrelated files; if it exists, it must be empty.
- **-Fp** selects the plain-file layout.
- **-X stream** streams WAL needed for the base backup through a separate replication connection.
- **-P** shows progress.
- The result is a whole-cluster physical backup, not a backup of only the shop_training database.
- If the source uses additional tablespaces, their locations must be handled deliberately. A plain backup on the same host can conflict with existing absolute tablespace paths unless tablespace mapping is configured.

After a physical backup, use the matching verification and restore procedure for that backup type. A physical restore involves a complete data-directory recovery workflow, not simply running pg_restore.

### Continuous WAL archiving and PITR

A base backup captures a starting state. An archive of WAL records provides the changes after that point.

A simple mental model:

1. Take and preserve a valid physical base backup.
2. Configure WAL archiving to copy completed WAL segments to a protected separate location.
3. Monitor the archive process and confirm that required segments are arriving.
4. Preserve the sequence of required WAL files for the recovery period.
5. In a restore environment, restore the base backup and configure recovery to obtain and replay archived WAL.
6. Stop at the chosen recovery target, then validate the restored database.

This is the basis of point-in-time recovery. It can help recover from an accidental committed change by stopping replay before that change.

The exact configuration, archive command, retention, and recovery-target settings depend on the PostgreSQL version and the organisation's infrastructure. They should be tested in a separate recovery environment before being relied on.

---

## Backup Planning: RPO and RTO

A backup schedule should answer two business questions.

### Recovery Point Objective (RPO)

RPO is the maximum amount of recent data loss the organisation is prepared to accept, measured as time.

Example: a shop can tolerate losing at most 30 minutes of order activity. Its RPO is 30 minutes. A daily backup alone would not meet that target because a failure just before the next backup could lose many hours of changes.

A shorter backup interval or continuous WAL archiving may be needed, depending on the system.

### Recovery Time Objective (RTO)

RTO is the target time within which the organisation wants the service restored.

Example: the shop wants its order system working within 2 hours after a disaster. Its RTO is 2 hours. A backup that takes 10 hours to restore does not meet this target even if it contains all the required data.

RTO depends on more than file size. It includes provisioning a restore server, copying data, replaying WAL, installing extensions, recreating configuration, checking permissions, validating application behaviour, and switching users to the recovered service.

### Simple planning table

| Question | Example answer | What it influences |
|---|---|---|
| How much recent data can we lose? | 30 minutes | Backup interval and WAL archiving |
| How quickly must service return? | 2 hours | Restore method, infrastructure, staffing, and practice |
| What must be recovered? | All databases, roles, tablespaces, extensions, and configuration | Backup scope |
| Where are backups stored? | Separate encrypted storage in another failure domain | Disaster protection |
| How long are backups kept? | Daily backups for 30 days, subject to policy | Retention and storage |
| How do we prove backups work? | Monthly restore drill with verification | Restore confidence |

These values are examples, not universal recommendations. A real organisation must agree on RPO and RTO with the people who depend on the service.

## A Practical Backup Policy

A basic policy should cover more than creating a file.

### Choose a schedule that matches the RPO

A small learning application may be backed up daily. A business that changes orders throughout the day may need more frequent backups and WAL archiving. The schedule must reflect the amount of data the business is willing to lose.

### Keep copies separate from the original

A backup stored only on the same disk or in the same machine can disappear with the source. Keep copies in a separate storage location or failure domain. Follow your organisation's rules for off-site, immutable, or object-locked storage where available.

The familiar 3-2-1 rule is a useful planning reminder: keep multiple copies, use more than one kind of storage, and keep at least one copy separate from the primary location. Treat it as a guideline to adapt, not a complete backup design.

### Protect the backup files

Database backups can contain customer records, financial data, personal information, and role definitions. Apply file permissions, encryption at rest and in transit, access logging, and a retention policy. Do not leave backup files in a public web directory or commit them to a source-code repository.

### Retain more than the latest backup

If the newest backup is corrupt or contains a mistaken change, an older backup may be needed. Keep enough history to cover the organisation's recovery requirements and legal retention policy.

### Monitor backup completion

Record command exit status, file size, creation time, available storage, and any warnings. Alert someone when a backup does not complete or the WAL archive stops receiving segments.

### Test restores regularly

A restore drill should have a named owner, a clean target, a checklist, measured restore time, data verification, and a recorded result. A backup that has never been restored is an assumption, not a proven recovery capability.

---

## Common Backup and Restore Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Treating a dump file's existence as proof | It may be incomplete or unusable. | Restore it and verify known data. |
| Assuming pg_dump saves every database in a cluster | pg_dump exports one database only. | Use pg_dumpall or a suitable cluster-level physical backup when required. |
| Assuming roles and tablespaces are inside the database dump | They are cluster-wide global objects. | Back up global objects separately and review them on restore. |
| Restoring directly over the source database during practice | A bad command can destroy the only source copy. | Restore into a separately named empty database. |
| Ignoring restore errors | A partial restore can look superficially successful. | Use exit-on-error options and inspect the first failure. |
| Using a dump from an untrusted source | Restore can execute SQL or code chosen by source superusers. | Restore only trusted backups; inspect unfamiliar archives first. |
| Keeping the only copy beside the live data directory | One disk or host failure can destroy both. | Store protected copies separately. |
| Forgetting extension packages | The SQL may refer to extensions that are not installed on the target. | Inventory and install compatible extensions before restoring. |
| Forgetting roles and privileges | Objects may restore with different ownership and access rules. | Decide whether to preserve roles/ACLs or deliberately map them. |
| Assuming WAL files alone are a complete backup | WAL needs a valid base state to replay from. | Preserve a tested base backup and the required WAL sequence. |
| Never testing restore time | RTO may be missed even with a valid file. | Run timed restore drills. |
| Deleting old backups without a retention plan | The only usable recovery point may be removed. | Define and monitor retention before deleting copies. |

## Practice Exercises

Attempt these before reading the answer guidance.

### Exercise 1 — Choose a backup approach

A small developer wants to move one database to a new PostgreSQL server. They want to recreate the tables and data without copying the entire source cluster.

Which backup approach should they investigate first, and why?

### Exercise 2 — Cluster roles

An administrator backs up the sales database with pg_dump. The destination cluster does not contain the roles that own the original tables.

Why might the restore fail or create different ownership? What should the administrator back up separately?

### Exercise 3 — Separate restore target

Why does the main lab restore into shop_training_restore instead of shop_training?

Name one problem that this choice helps prevent.

### Exercise 4 — Verify the result

The source database has four orders with a total amount of 2,700.00. The restored database has four orders, but the total is 2,450.00.

Can the administrator declare the restore successful because the row count matches? Explain.

### Exercise 5 — Plain versus custom format

A team wants to inspect the dump before restoring and selectively restore a few tables.

Which pg_dump format is a better fit, and which utility restores it?

### Exercise 6 — Point-in-time recovery

A shop takes a physical base backup on Sunday and archives WAL continuously. On Monday, someone accidentally deletes important orders.

Why might the Sunday backup plus the WAL archive allow recovery to a point just before the deletion?

### Exercise 7 — RPO and RTO

A business can lose no more than 15 minutes of new data and wants service restored within 1 hour.

Identify its RPO and RTO. Explain why a nightly logical backup alone is unlikely to satisfy the first target.

### Exercise 8 — Backup location

A server writes its only backup file to another folder on the same disk as the database.

What risk remains, and how should the backup location be improved?

### Exercise 9 — Physical backup

Does pg_basebackup export one selected database or a complete cluster? What connection permission does it need?

### Exercise 10 — Restore warning

Why should a database administrator inspect an unfamiliar dump before restoring it into a trusted environment?

---

## Answer Guidance

### Exercise 1

Start with pg_dump. It creates a logical export of one database and can be restored into another PostgreSQL database. Copying a full physical cluster is unnecessary when the goal is to move one database's logical objects and data.

### Exercise 2

pg_dump does not include cluster-wide roles and tablespaces. During restore, ownership and grants may fail if the referenced roles do not exist or the restoring user lacks permission. The administrator should export global objects with pg_dumpall --globals-only and plan role creation and privilege restoration on the destination.

### Exercise 3

A separate restore database protects the original source from accidental overwrite or destructive restore options. It also makes it possible to compare original and restored rows side by side.

### Exercise 4

No. A matching row count does not prove matching values. The total differs, so the administrator must investigate which row or value is missing or incorrect. Verification should compare more than one aggregate and should include important relationships and constraints.

### Exercise 5

The custom archive format is a good fit. Use pg_dump with -Fc to create it and pg_restore to inspect or restore it.

### Exercise 6

The base backup supplies a known consistent starting state. WAL records contain later changes. If the required WAL sequence is complete and the recovery target is configured correctly, PostgreSQL can replay forward and stop before the accidental deletion.

### Exercise 7

The RPO is 15 minutes; the RTO is 1 hour. A nightly backup can be almost a day old when a failure occurs, so it cannot by itself guarantee a maximum 15-minute data-loss window. A more frequent protection method or continuous WAL archiving may be required.

### Exercise 8

A disk failure can remove both the live database and the only backup. Store another protected copy on separate storage or in another failure domain, and test access to that copy.

### Exercise 9

pg_basebackup backs up the whole PostgreSQL cluster. It uses the replication protocol and requires a role with REPLICATION privilege or a superuser, together with suitable pg_hba.conf and server configuration.

### Exercise 10

Restoring can execute SQL or code selected by the source database superusers. An unfamiliar dump is not inherently trusted merely because it has a database-backup extension. Inspect it and verify its source before restoring it into another environment.

---

## Knowledge Assessment

Try to answer each question without notes.

1. What is the difference between crash recovery and backup-based recovery?
2. What is a logical database backup?
3. What is a physical base backup?
4. What does pg_dump export?
5. Can pg_dump export several databases in one command as a single full-cluster dump?
6. What are two common formats produced by pg_dump?
7. Which utility restores a custom-format archive?
8. Why is the custom format useful?
9. Does a normal single-database pg_dump include global roles and tablespaces?
10. What is the purpose of pg_dumpall --globals-only?
11. Why should a restore test use a separate empty database?
12. What does --exit-on-error do in pg_restore?
13. Why might a restore omit original owners and privileges?
14. What does a row-count comparison prove, and what does it not prove?
15. Why should extension packages be installed on the target before restoring extension-dependent objects?
16. What does pg_basebackup copy?
17. What connection permission is required for pg_basebackup?
18. What do you combine with a physical base backup for PITR?
19. Define RPO.
20. Define RTO.
21. Why is a backup on the same disk as the live database not enough?
22. Why should unfamiliar archives be inspected before restore?
23. Why should the restore process be timed?
24. What does a successful restore drill prove that a file-size check cannot?

### Answers and Explanations

1. **Crash recovery repairs an existing cluster using its available WAL; backup-based recovery rebuilds data from a separately stored backup.** They protect against different failures.
2. **A logical backup stores database definitions and data in a form that can recreate the objects.** It is portable and selective.
3. **A physical base backup copies the files that make up the PostgreSQL cluster.** It is a starting point for physical recovery and PITR.
4. **A single database's logical objects and data.** It does not export the entire cluster's global objects.
5. **No.** pg_dump exports one database. Use pg_dumpall for cluster-wide logical export or a physical backup strategy for the complete cluster.
6. **Plain SQL and archive formats such as custom and directory.**
7. **pg_restore.**
8. **It can be listed, selectively restored, reordered, and restored in parallel.**
9. **No.** Roles and tablespaces are global objects and need a separate global-object export or another cluster backup method.
10. **It exports global objects such as roles and tablespaces without dumping database contents.**
11. **It protects the source and avoids collisions with existing destination objects.**
12. **It stops the restore when a SQL error is encountered instead of continuing and reporting errors only at the end.**
13. **The destination may not have the same role names or privilege structure.** In a training restore, a chosen destination role can own the restored objects, but that is not identical to restoring original security settings.
14. **The count proves how many rows are present.** It does not prove that the values, relationships, constraints, indexes, or permissions are correct.
15. **The dump can include extension creation commands but not the extension's operating-system binaries.** The target needs compatible extension packages.
16. **The complete database cluster's physical files.** It is not limited to one selected database.
17. **A role with REPLICATION privilege or a superuser**, plus an allowed replication connection in pg_hba.conf and adequate server settings.
18. **Archived WAL segments in the required sequence.** They allow changes after the base backup to be replayed to a selected recovery target.
19. **Recovery Point Objective:** the maximum acceptable recent-data loss, expressed as time.
20. **Recovery Time Objective:** the target time within which the service should be restored.
21. **One disk failure can destroy both copies.** Keep a protected backup on separate storage or in another failure domain.
22. **A restore can execute SQL or code chosen by the source superusers.** Trust and inspect the source before loading it into another environment.
23. **The team must know whether it can meet the RTO.** A valid backup that takes too long to restore may not meet the business need.
24. **It demonstrates that the archive can actually rebuild usable data in a target environment and that the resulting content can be checked.** A size check cannot prove this.

---

## Lesson Summary

A database backup creates a separate recovery starting point. A restore test proves that the backup can be used.

Remember:

- Crash recovery uses the existing cluster and WAL after an unexpected stop; a backup protects against losing or damaging that cluster.
- PostgreSQL supports logical dumps, physical file-system-level backups, and continuous WAL archiving.
- pg_dump backs up one database and can create plain SQL or archive formats.
- The custom format created with -Fc is restored with pg_restore and is useful for selective or parallel restore.
- pg_dump does not save cluster-wide roles and tablespaces; pg_dumpall can export global objects.
- pg_basebackup takes a physical backup of the complete cluster and uses a replication connection.
- A valid base backup plus the required continuous WAL archive can support point-in-time recovery.
- Restore into a separate empty target when practising. Never use the original source as a disposable restore target.
- Verify row counts, values, totals, relationships, constraints, and application requirements.
- A file size or hash does not prove that a database backup can be restored.
- Protect backups with separate storage, encryption, access control, retention, monitoring, and regular restore drills.
- RPO describes acceptable data loss; RTO describes the time allowed to restore service.

### The One-Sentence Test

A database backup is only a proven recovery tool when it is stored safely, restored into a suitable environment, and checked against known data and operational requirements.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Backup | A separately stored copy or recovery starting point used to rebuild data after loss or damage. |
| Restore | Reconstructing database objects and data from a backup. |
| Logical backup | A database export of definitions and contents rather than a raw copy of cluster files. |
| Physical backup | A copy of the database cluster's physical files. |
| pg_dump | PostgreSQL utility for exporting one database. |
| pg_restore | Utility for restoring or inspecting non-plain-text pg_dump archives. |
| pg_dumpall | Utility for exporting all databases and global objects as a SQL script. |
| Global objects | Cluster-wide items such as database roles and tablespaces. |
| pg_basebackup | Utility for taking a physical base backup of an entire PostgreSQL cluster. |
| Base backup | A starting physical copy used for full-cluster recovery and PITR. |
| WAL archive | A protected sequence of completed WAL segments saved separately from the live cluster. |
| PITR | Point-in-time recovery; replaying archived WAL to a selected target after restoring a base backup. |
| RPO | Recovery Point Objective: the maximum acceptable data-loss window. |
| RTO | Recovery Time Objective: the target time to restore the service. |
| Restore drill | A planned test in which a backup is restored and its contents and restore time are verified. |
| Retention | The period for which backup copies are kept. |
| Tablespace | A named storage location within a PostgreSQL cluster. |
| Extension | Additional PostgreSQL functionality installed on the server and enabled in a database. |
| Archive format | A non-plain-text dump format that pg_restore can inspect and restore. |

## Further Reading

These official PostgreSQL 19 references were used to verify the utilities and behaviour taught in this lesson:

- [PostgreSQL — Backup and Restore](https://www.postgresql.org/docs/19/backup.html): the three main backup approaches: SQL dump, file-system-level backup, and continuous archiving.
- [PostgreSQL — pg_dump](https://www.postgresql.org/docs/19/app-pgdump.html): consistent single-database exports, custom and directory formats, compatibility, and limitations.
- [PostgreSQL — pg_restore](https://www.postgresql.org/docs/19/app-pgrestore.html): archive inspection, restore modes, error handling, and restore options.
- [PostgreSQL — pg_dumpall](https://www.postgresql.org/docs/19/app-pg-dumpall.html): cluster-wide logical exports and global objects such as roles and tablespaces.
- [PostgreSQL — pg_basebackup](https://www.postgresql.org/docs/19/app-pgbasebackup.html): physical base backups, replication access, WAL streaming, and tablespace considerations.
- [PostgreSQL — SQL Dump](https://www.postgresql.org/docs/19/backup-dump.html): restoring plain SQL files and using pg_dumpall.
- [PostgreSQL — Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/19/continuous-archiving.html): base backups, WAL archiving, and recovery targets.
- [PostgreSQL — pg_verifybackup](https://www.postgresql.org/docs/19/app-pgverifybackup.html): verifying a physical base backup's manifest and file checksums.

**Next lesson:** Replication Concepts — understand primary and standby servers, streaming WAL, synchronous and asynchronous replication, failover, and what replication does not protect you from.
