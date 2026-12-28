---
lesson_id: DBMS-CH02-L03
title: "How Tables Live on Disk"
chapter_id: DBMS-CH02
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 45
order: 3
tags: [dbms, storage, tablespaces, relation-files, postgresql, mysql, indexes]
---

# How Tables Live on Disk

## Why this matters

You have now learned two important ideas:

- A database organises stored information into pages.
- A row is represented on disk as a record that can contain values and extra metadata.

The next question is natural: when you run `CREATE TABLE`, where does that table actually go?

A SQL table looks like one object. You give it a name, define columns and insert rows. But the database must translate that logical object into storage structures that can be found and managed later. Depending on the database product and its storage engine, a table's data may live in one file, several files, a shared storage area, or a combination of these.

Think about a library catalogue. A visitor sees one catalogue entry for a book. The library may keep the book in a particular room, on a shelf, in a section, and may keep its index cards somewhere else. The visitor interacts with one logical entry; the library manages several physical locations behind it.

A database works in a similar way. The SQL table is the object you work with. Files, pages, indexes and storage areas are the physical structures the database manages.

This lesson connects `CREATE TABLE` to physical storage without asking you to manage database files yourself.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a SQL table is a logical object rather than necessarily one ordinary file.
- Describe the relationship between a database, schema, table, tablespace, relation and file.
- Explain how a database product maps tables and indexes to physical storage.
- Compare PostgreSQL relation files and tablespaces with MySQL InnoDB tablespace options.
- Use a safe PostgreSQL query to inspect the reported storage path of a test table.
- Explain why database files must be managed by the DBMS rather than manually edited or moved.

## Prerequisites

You should know what a table, row, record, database page and index are. You do not need administrator access or permission to inspect a production server.

## Start with the logical objects

Consider this SQL statement:

~~~sql
CREATE TABLE orders (
    order_id BIGINT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    order_date DATE NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL
);
~~~

The statement asks the DBMS to create a table named `orders` with four columns and a primary key. At the SQL level, you can now refer to the table by its name.

A **logical object** is something that exists in the database's organised model: a table, view, index or schema, for example. You work with logical object names in SQL.

A **physical object** is something the database uses to store or manage information: a file, page, tablespace or internal storage structure.

These two views are connected, but they are not interchangeable.

| Logical idea | Meaning | Physical counterpart |
|---|---|---|
| Database | A named collection of related database objects | Product-managed directories, metadata and storage structures |
| Schema | A namespace that groups object names | Catalog metadata; not necessarily a separate folder or file |
| Table | Rows arranged according to columns | Pages and product-specific table storage |
| Index | A search structure associated with a table | Its own storage structure, as managed by the engine |
| Tablespace | A named storage area in database products that support it | One or more physical file-system locations or data files |

A useful correction: a **schema** and a **tablespace** are not the same thing. A schema groups related object names; a tablespace helps control where database objects are stored. The word *schema* is product-dependent, however. In PostgreSQL, one database can contain multiple schemas. In MySQL, `SCHEMA` is a synonym for `DATABASE`, and a database is implemented as a server-managed directory. So do not assume that the same word describes precisely the same layer in every DBMS.

## What is a tablespace?

A **tablespace** is a database-managed storage area where certain database objects can be placed. Imagine a warehouse with named rooms. A company might keep fast-moving goods in one room and archived goods in another. A database administrator can use tablespaces for a comparable kind of physical organisation.

A tablespace does not mean that the user can treat its files like ordinary folders. The DBMS keeps metadata that explains which objects belong to which storage area and how their pages are organised.

Tablespaces can help administrators:

- Place selected data on a different storage volume.
- Separate frequently used data from archival data.
- Organise storage for operational or administrative reasons.
- Manage space according to the database product's rules.

Tablespaces are optional or implemented differently across database systems. Some databases use the concept directly; some expose different storage controls; others hide the physical organisation from ordinary users.

The most important rule is this: **do not assume every SQL table gets its own tablespace or its own file.**

## A simplified route from SQL to storage

When you issue `CREATE TABLE`, the database does more than create a text file with the table name.

At a high level, the DBMS:

1. Checks the SQL statement and the permissions of the user.
2. Records the table definition in its system metadata.
3. Chooses the relevant storage engine or access method and storage location according to product rules and configuration.
4. Creates or allocates the physical storage structures it needs.
5. Makes the table available for later inserts, queries and updates.

The database's metadata is sometimes called a **system catalog** or **data dictionary**. It is information the DBMS maintains about objects such as tables, columns, indexes, users and storage locations. You can think of it as the library's catalogue of the library itself: it helps the system know what objects exist and how they are defined.

The exact sequence and internal objects differ among database products. The five steps above describe the idea, not a literal universal implementation.

![SQL table creation leads to catalog metadata and product-specific physical storage; PostgreSQL and MySQL show different storage layouts.](./03-table-to-storage.svg)

## PostgreSQL: a table is a relation with associated storage files

PostgreSQL uses the term **relation** for several kinds of database objects, including ordinary tables and indexes. For the built-in heap table storage method, an ordinary table's data is stored in relation files made up of pages.

PostgreSQL's storage documentation describes each table and index as being stored in a separate file for the built-in storage arrangements. These files are identified internally using a **filenode** number, rather than necessarily using the readable SQL table name as the file name.

The distinction matters:

- Your SQL query refers to `orders`.
- PostgreSQL's catalogs keep track of the object and its storage identity.
- The on-disk file name is based on an internal identifier.
- Operations such as `TRUNCATE`, `REINDEX`, `CLUSTER` and some `ALTER TABLE` operations can change a relation's filenode while the SQL object keeps the same identity.

In other words, the visible SQL name is not a promise about the physical file name.

### A table can have more than its main data file

PostgreSQL storage can include more than the main relation file. For example:

- The **main fork** stores the table's main data pages.
- The **free space map (FSM)** keeps information about available free space in relation pages.
- The **visibility map (VM)** tracks whether a table page is all-visible (all its tuples are visible to all transactions) and all-frozen (all its tuples have been frozen). This information can help PostgreSQL skip some work during vacuuming and some index-only scans.
- Unlogged tables and their indexes also have an **initialization fork**. It holds an empty copy of the appropriate storage structure that PostgreSQL can restore after an unclean shutdown.

These are implementation details. You do not need to inspect or edit them. They show why saying “one table equals one file” is an incomplete description.

Large PostgreSQL relation files are split into segments. The default segment size is 1 GB, so a relation can appear as a sequence of files based on the same filenode, such as a main segment followed by numbered segments. The configured segment size can differ in specially built PostgreSQL versions.

Tables may also have an associated **TOAST table** if they contain potentially large values that PostgreSQL needs to store out of line. You learned the basic reason for out-of-line storage in the previous lesson.

All of these structures are managed by PostgreSQL.

### What about indexes?

An index is not simply a column property or a label inside a table. It is a separate data structure used to find table rows efficiently. PostgreSQL stores an index as a relation with its own storage.

For example:

~~~sql
CREATE INDEX orders_customer_id_idx
ON orders (customer_id);
~~~

The SQL table `orders` and the index `orders_customer_id_idx` are distinct database objects. PostgreSQL can report a storage path for each.

This is one reason the physical disk space used by a table and its indexes is not the same as the space used by the table's main heap data alone.

## PostgreSQL example: inspect a table's reported path

The following exercise is safe for a local practice database. It creates a small test table and asks PostgreSQL to report the path it uses for the table and its index.

~~~sql
CREATE TABLE storage_lab_orders (
    order_id BIGINT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    order_date DATE NOT NULL
);

CREATE INDEX storage_lab_orders_customer_idx
ON storage_lab_orders (customer_id);

SELECT
    'storage_lab_orders' AS object_name,
    pg_relation_filepath('storage_lab_orders'::regclass) AS relative_path
UNION ALL
SELECT
    'storage_lab_orders_customer_idx',
    pg_relation_filepath('storage_lab_orders_customer_idx'::regclass);
~~~

The function `pg_relation_filepath` returns a path relative to PostgreSQL's database cluster data directory (`PGDATA`). The exact path and identifier on your computer will be different from another installation.

An illustrative result might look like this:

| object_name | relative_path |
|---|---|
| storage_lab_orders | `base/16384/24576` |
| storage_lab_orders_customer_idx | `base/16384/24580` |

These numbers are examples only. Do not expect your own database to return these exact identifiers.

There are two important limitations to understand:

1. The function reports the path for the main segment of the relation's main fork. Associated files, numbered segments and auxiliary forks can exist separately.
2. A view does not have its own table storage in the same way as a stored table, so a storage-path function can return `NULL` for a relation without storage.

The purpose of this exercise is to see that PostgreSQL manages storage paths and uses internal names. It is not an instruction to open these files with a text editor.

When you have finished the exercise, remove the practice objects:

~~~sql
DROP TABLE storage_lab_orders;
~~~

The table drop also removes the index created on it.

## PostgreSQL tablespaces: changing the storage location

PostgreSQL supports tablespaces. A database administrator can create a tablespace at an approved directory location and then assign database objects to it.

For example, a DBA might create a tablespace called `fastspace` on a suitable storage volume:

~~~sql
CREATE TABLESPACE fastspace
LOCATION '/approved/storage/fastspace';
~~~

The directory must already exist, be empty and be owned by the operating-system user that runs PostgreSQL. The path is an example placeholder; do not copy it as-is. Creating tablespaces requires elevated privileges and should be done only by an authorised database administrator.

A table can then be created in that tablespace:

~~~sql
CREATE TABLE archive_orders (
    order_id BIGINT PRIMARY KEY,
    archived_at TIMESTAMP NOT NULL
) TABLESPACE fastspace;
~~~

This changes where PostgreSQL stores the relevant database object. It does not mean that the administrator can move the directory while PostgreSQL is running, or back up the tablespace independently.

PostgreSQL's documentation warns that tablespaces are integral to the database cluster. They rely on metadata in the main data directory. Losing a tablespace can make the cluster unreadable or unable to start. Tablespace placement is therefore an administration decision, not a casual way to organise files.

For this beginner lesson, understand the purpose and the risk. You do not need to create a tablespace in your own installation.

## MySQL InnoDB: a different storage arrangement

MySQL supports different storage engines. One of its common engines is **InnoDB**. A storage engine is the component responsible for how a table's data is stored, accessed and managed.

In MySQL 8.4, an InnoDB table can belong to different tablespace types. The common arrangements include:

### File-per-table tablespace

With the default `innodb_file_per_table` setting enabled, a newly created InnoDB table normally uses a file-per-table tablespace. The data file is named after the table and uses the `.ibd` extension, inside the database's directory under the MySQL data directory.

For example, a table named `orders` in the `shop` database may have a file named `orders.ibd`. That file contains the table's data and its associated indexes.

This is a useful example where the SQL table commonly maps to a separate data file. But it is not the only possible InnoDB arrangement.

### System tablespace

InnoDB can store table and index data in its shared **system tablespace**. This storage area is made up of one or more data files, commonly including `ibdata1`.

Several database objects can use this shared storage area. A table stored there does not have its own independent file-per-table data file.

### General tablespace

A **general tablespace** is a shared InnoDB tablespace that can hold multiple tables. It can be created in a chosen location, and tables can be assigned to it.

That means an administrator may choose to keep several tables together in one shared storage area instead of having one separate tablespace per table.

| InnoDB arrangement | Physical idea | Does each table get its own file? |
|---|---|---|
| File-per-table | One `.ibd` tablespace file for a table | Typically yes |
| System tablespace | One or more shared system data files | No |
| General tablespace | Shared tablespace file for multiple tables | No |

The key lesson is not to memorise file names. It is that the same SQL concept — a table — can be placed into different physical arrangements by the database engine and its configuration.

## Compare the two products carefully

PostgreSQL and MySQL InnoDB both manage pages, tables, indexes and files, but their names and physical organisation are not identical.

| Topic | PostgreSQL (built-in heap storage) | MySQL InnoDB |
|---|---|---|
| Table storage | Relation files identified by internal filenodes | Tablespace-based organisation |
| Index storage | Index is a separate relation | Index data is stored with the table in the InnoDB tablespace |
| Common placement | Default tablespace or a user-defined tablespace | File-per-table by default, or shared system/general tablespaces |
| Multiple physical files | Main segments and auxiliary forks may exist; TOAST can add another relation | Depends on chosen tablespace and related storage structures |
| Visible SQL name as file name | Not necessarily; internal filenodes are used | File-per-table names commonly use the table name with `.ibd` |

Do not use this table to claim that all PostgreSQL tables always have the same number of files or that all MySQL tables always have one `.ibd` file. The details depend on object type, engine, version, configuration and table options.

Also, do not assume that moving a table to another tablespace automatically makes queries faster. Physical placement can help when it is matched to a real workload and suitable storage hardware, but poor placement or insufficient capacity can create operational problems.

## Why database files must not be managed manually

A database's files are not ordinary documents. The DBMS maintains relationships between:

- SQL object names and internal identifiers.
- Pages and their locations.
- Tables and indexes.
- Transaction and recovery metadata.
- Tablespaces and the files or directories that represent them.

Manually renaming, deleting, copying or editing a live database file can break those relationships and damage the database.

Use SQL and the database's supported administration tools to create tables, move objects, back up data and restore it. Do not use File Explorer or a terminal to move files inside a live database data directory.

For a backup, use a database-aware backup procedure. Copying an arbitrary file while the database is running does not automatically create a consistent backup.

## Practical exercise: trace a table from SQL to storage

Work through the scenario below.

A small shop has a database named `shop`. It contains a schema named `sales`, a table named `orders` and an index named `orders_customer_idx`.

The table definition is:

~~~sql
CREATE TABLE sales.orders (
    order_id BIGINT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL
);

CREATE INDEX orders_customer_idx
ON sales.orders (customer_id);
~~~

Answer the questions:

1. Which parts of the example are logical database objects?
2. Is the schema `sales` the same thing as a tablespace?
3. Does the SQL table name `orders` guarantee that the physical file is also named `orders`?
4. Why is the index a separate object from the table?
5. In PostgreSQL, what does a filenode help identify?
6. If the PostgreSQL table has a main relation file, a free space map and a visibility map, does that mean the table is corrupted or duplicated?
7. In MySQL InnoDB with file-per-table enabled, what kind of file is commonly created for an `orders` table?
8. Could an InnoDB table instead be placed in a shared tablespace?
9. Why is manually deleting a database file unsafe?
10. Why should you measure a workload before deciding that a separate storage location will improve performance?

### Extension: inspect PostgreSQL safely

In a PostgreSQL practice database, create the sample table and index from the earlier exercise. Run:

~~~sql
SELECT
    c.relname AS relation_name,
    pg_relation_filepath(c.oid::regclass) AS relative_path
FROM pg_class AS c
WHERE c.relname IN (
    'storage_lab_orders',
    'storage_lab_orders_customer_idx'
);
~~~

Compare the two names and the returned paths. Notice that PostgreSQL reports paths for the table and index as separate relations. Your file identifiers will be different from the illustrative output in this lesson.

Clean up by running:

~~~sql
DROP TABLE IF EXISTS storage_lab_orders;
~~~

Do not open, rename or move any file reported by the function.

## Answer guidance

1. `shop` is the database, `sales` is the schema, `orders` is the table, and `orders_customer_idx` is the index. They are logical names used by SQL.
2. No. A schema groups object names; a tablespace is a storage area.
3. No. Database products can use internal identifiers, segments and other storage structures. In PostgreSQL, filenodes are used for ordinary relation file names.
4. An index is a separate search structure used to locate table rows efficiently. It has its own storage or is stored as part of the engine's tablespace arrangement.
5. A filenode is the base identifier used to name the physical file or file segments for a PostgreSQL relation.
6. No. These are auxiliary structures managed by PostgreSQL for tasks such as tracking free space and page visibility. They are not duplicate user tables.
7. A file-per-table InnoDB table commonly uses a `.ibd` data file with the table name.
8. Yes. InnoDB supports shared system and general tablespaces.
9. The DBMS relies on internal metadata and storage relationships. Removing a file behind its back can make objects unavailable or corrupt the database.
10. Performance depends on the workload, caching, storage hardware, query plan and other factors. Physical placement is not a guaranteed speed improvement.

## Common mistakes

- **Assuming a table is always one file.** A table can use multiple files, auxiliary structures or shared storage, depending on the DBMS.
- **Assuming a schema is a physical directory.** A schema is a namespace for database objects, not automatically a folder.
- **Assuming a tablespace is the same as a database.** A tablespace controls storage placement; it does not replace the database's logical organisation.
- **Assuming an index is just a column setting.** An index is a separate database object with its own storage requirements.
- **Assuming PostgreSQL file names are the same as SQL table names.** PostgreSQL commonly identifies relation files using internal filenodes.
- **Assuming every MySQL InnoDB table uses an individual `.ibd` file.** InnoDB also supports shared system and general tablespaces.
- **Treating a reported file path as permission to edit the file.** Only the DBMS and its supported tools should manage database storage files.
- **Assuming a tablespace automatically improves speed.** It is a placement tool; performance must be measured and the storage must be reliable.

## Summary

A SQL table is a logical database object. The DBMS maps it to physical storage structures that can include pages, relation files, tablespaces, indexes and auxiliary files. The mapping depends on the database product, storage engine, version and configuration.

PostgreSQL's built-in heap storage uses relation files identified by internal filenodes. A relation can have auxiliary forks and numbered file segments, while large values may use a TOAST relation. PostgreSQL tablespaces let administrators place objects in approved locations.

MySQL InnoDB uses tablespaces. With file-per-table enabled, a table commonly has its own `.ibd` file. InnoDB can also use shared system and general tablespaces.

The important distinction is between the SQL objects you name and the physical structures the DBMS manages. Never manipulate live database files manually. Use SQL and supported backup or administration tools.

In the next lesson, you will learn how the DBMS keeps frequently used pages in memory so that repeated access does not always require slower storage reads.

## Key terminology

- **Logical object:** A named database object such as a database, schema, table or index.
- **Physical storage:** Files, pages and other structures used by the DBMS to store information.
- **System catalog / data dictionary:** Metadata maintained by the DBMS about tables, columns, indexes, users and other objects.
- **Schema:** A namespace that groups database object names.
- **Tablespace:** A database-managed storage area used to control where objects are stored.
- **Relation:** A PostgreSQL term for a table, index or other relation-like object.
- **Filenode:** PostgreSQL's internal identifier used as the base of relation file names.
- **Main fork:** PostgreSQL's primary relation storage file arrangement.
- **Free space map (FSM):** PostgreSQL structure that tracks available free space in relation pages.
- **Visibility map (VM):** PostgreSQL structure with all-visible and all-frozen bits for each table page; it can help vacuuming and index-only scans avoid unnecessary work.
- **TOAST:** PostgreSQL's mechanism for handling certain large field values through compression and/or out-of-line storage.
- **Storage engine:** The component responsible for storing and managing table data.
- **InnoDB:** A commonly used MySQL storage engine.
- **File-per-table tablespace:** An InnoDB arrangement that stores one table and its indexes in its own `.ibd` data file.
- **System tablespace:** A shared InnoDB storage area that can contain data for multiple objects.
- **General tablespace:** A shared InnoDB tablespace that can hold multiple tables.
- **Segment:** A portion of a relation's storage file; PostgreSQL can split large relation files into numbered segments.

## Knowledge assessment

1. Explain why a SQL table is not necessarily one ordinary file.
2. What is the difference between a schema and a tablespace?
3. What is the purpose of the system catalog or data dictionary?
4. What does a PostgreSQL filenode identify?
5. Name two auxiliary storage structures that PostgreSQL can associate with a table.
6. Why can a PostgreSQL table have more than one physical file?
7. What does a PostgreSQL tablespace allow a database administrator to control?
8. In MySQL InnoDB, what does file-per-table mean?
9. Name two shared InnoDB tablespace arrangements.
10. Why should database files not be renamed or moved manually while the DBMS is running?

## Further reading

- PostgreSQL documentation — Database File Layout: https://www.postgresql.org/docs/current/storage-file-layout.html
- PostgreSQL documentation — Tablespaces: https://www.postgresql.org/docs/current/manage-ag-tablespaces.html
- PostgreSQL documentation — Database Object Location Functions (`pg_relation_filepath`): https://www.postgresql.org/docs/current/functions-admin.html
- MySQL 8.4 Reference Manual — File-Per-Table Tablespaces: https://dev.mysql.com/doc/refman/8.4/en/innodb-file-per-table-tablespaces.html
- MySQL 8.4 Reference Manual — File Space Management and InnoDB tablespaces: https://dev.mysql.com/doc/refman/8.4/en/innodb-file-space.html
- MySQL 8.4 Reference Manual — Files Created by `CREATE TABLE`: https://dev.mysql.com/doc/refman/8.4/en/create-table-files.html
