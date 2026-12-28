---
lesson_id: DBMS-CH02-L01
title: "From Files to Pages"
chapter_id: DBMS-CH02
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 35
order: 1
tags: [dbms, storage, pages, files, disk, records]
---

# From Files to Pages

## Why this matters

Imagine that a library has thousands of books. A visitor asks for one particular paragraph. The librarian does not normally drive to the paper mill, request one fibre of paper, and bring that fibre back. The library has already organised books into shelves and pages. The librarian finds the right book and page, then reads the paragraph.

A database works with a similar idea. An application may ask for one customer or one order, but a database engine usually organises stored information into larger units called **pages**. It locates the page that contains the wanted record and works with that page.

This difference matters because storage is not free. Finding data on a storage device takes time, and moving data between storage and memory has a cost. Database engines are designed around those costs. Once you understand pages, later topics such as rows on disk, table storage, indexes and the buffer pool become easier to follow.

In Chapter 1, you learned that a database management system (DBMS) coordinates access to important shared information. Now we will look one level lower: how that information is arranged for storage.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a logical table or row and its physical storage.
- Define a database page and describe why database engines organise data into pages.
- Explain, with an example, why a request for one row can involve reading a whole page.
- Calculate an approximate number of records that fit on a page.
- Distinguish a database page from a file-system block or a physical disk sector.
- Explain why page size is specific to a database product and configuration.

## Prerequisites

You should know what a database, DBMS, table and row are. You do not need to know how a hard disk or a database engine works. Every new storage term is introduced below.

## Start with the logical view

When you use SQL, you usually think in terms of tables. A table is an organised collection of rows, and each row contains values for columns.

For example, a shop might have a Customers table:

| customer_id | customer_name | city |
|---:|---|---|
| 201 | Amina | Srinagar |
| 202 | Bilal | Anantnag |
| 203 | Hina | Baramulla |
| 204 | Sameer | Srinagar |

This is the **logical view**: the way a person or application describes the information. The application can ask for customer 203 without needing to know where the information is stored.

But a storage device does not understand a SQL table. At the lower level, it stores bytes. A **byte** is a small unit of digital information. A file is a named collection of bytes managed by the operating system. Database software uses files and other storage arrangements underneath, but it organises the data inside them for database work.

That gives us two useful viewpoints:

| View | What you think about | Example |
|---|---|---|
| Logical view | Tables, rows, columns and relationships | Customer 203 is Hina |
| Storage view | Files, pages, record locations and bytes | Hina's record is stored inside one database page |

The database engine connects these views. You ask for a logical row; the engine works out where the required information lives in its physical storage.

## What is a database page?

A **database page** is a unit of storage that a database engine manages and moves between storage and memory. Memory is the computer's working area, where the processor can access information much faster than it can normally access long-term storage.

Think of a page as one sheet in a numbered notebook. The notebook may contain many sheets, and each sheet may contain several entries. The database engine keeps track of which page contains which stored items.

Pages are usually a fixed size within a database installation or storage structure. Fixed-size units make it easier for the engine to organise space, locate records and move data in predictable chunks. A page is not the same thing as a row: one page can contain several rows, along with information the database needs to manage them.

The exact page format depends on the database product and its storage engine. Do not assume that every DBMS uses the same page size or places records in exactly the same way.

### A page is a container, not a single row

Consider a simplified page that contains four customer rows:

~~~text
Database file
┌───────────────────────────────────────────┐
│ Page 0                                    │
│  [customer 201] [customer 202]            │
│  [customer 203] [customer 204]            │
├───────────────────────────────────────────┤
│ Page 1                                    │
│  [customer 205] [customer 206]            │
│  [customer 207] [customer 208]            │
├───────────────────────────────────────────┤
│ Page 2                                    │
│  [customer 209] [customer 210]            │
│  [customer 211] [customer 212]            │
└───────────────────────────────────────────┘
~~~

This is an illustration, not a promise that every database stores four rows per page. Real pages contain headers, record-location information, free space and other details. Row sizes also vary. The diagram simply shows the central idea: a page is a container that can hold multiple records.

A **record** is the stored representation of one logical item, such as one customer row. In this course, you can initially think of a row as the table-level view and a record as its stored representation. The next lesson examines record layout in more detail.

![A database page is a storage unit containing multiple records; the DBMS locates the required page and works with the requested row.](./01-pages-and-rows.svg)

## Why not read only the requested row?

Suppose an application runs a query that asks for customer 203. The application thinks in terms of one row:

~~~sql
SELECT customer_id, customer_name, city
FROM customers
WHERE customer_id = 203;
~~~

The database engine has to find where that row is stored. If the row is inside Page 0, the engine works with Page 0. The storage request is normally organised around the page, rather than asking the storage device to transfer only the exact bytes belonging to that one row.

This may sound wasteful at first. Why move a page when the application needs only one row?

There are good reasons:

1. **Storage transfers have overhead.** It is often more efficient to move a useful-sized block of data than to arrange a separate tiny transfer for every requested field.
2. **Nearby records may be needed next.** A query might ask for more than one row, or a later operation may need another row that shares the same page.
3. **The engine manages space in page-sized units.** It can track free space, record locations and changes consistently within a known container.
4. **Pages can be reused from memory.** When a page is already in the database's memory cache, the engine may not need to fetch it from long-term storage again.

The application still receives only the columns and rows requested by its query. Reading or caching a page does not mean the application is automatically shown every row on that page. The DBMS controls which records are returned.

### What if the requested row is not already in memory?

At a simplified level, the process looks like this:

1. The application sends its query to the DBMS.
2. The DBMS works out which page contains the wanted record.
3. It checks whether that page is already available in its memory area.
4. If the page is not available there, the engine requests it from its storage files.
5. The page is brought into memory, where the engine can inspect its records.
6. The engine returns the requested result to the application.

This is a teaching model, not a complete description of every engine's internal steps. Modern operating systems and storage devices also use caches. Therefore, a database page request does not always cause a physical disk operation: the data might already be available in memory elsewhere in the system.

The important idea is that the database engine's unit of organisation is a page. The physical journey may involve several layers of caching and storage.

## A worked example: estimating rows per page

Let's make the page idea measurable.

Imagine a simplified database that uses pages of 4,096 bytes. A byte is a unit of digital storage. For this exercise, assume:

- Total page size: 4,096 bytes.
- Space reserved for page management information: 256 bytes.
- Average space used by each stored record, including the record's own small overhead: 96 bytes.

The space available for records is:

\[
4,096 - 256 = 3,840\text{ bytes}
\]

Now divide that space by the assumed record size:

\[
3,840 \div 96 = 40\text{ records}
\]

In this simplified example, one page can hold about 40 records.

Suppose the table contains 400 records and every page is filled to this assumed capacity:

\[
400 \div 40 = 10\text{ pages}
\]

A full table scan would need to examine the pages holding those records. In this idealised example, that means about 10 page reads, not 400 separate row reads.

A **table scan** is an operation that examines the table's records to find the rows that match a condition. You will study scans and query execution in a later chapter.

### Important limits of the calculation

This arithmetic is a learning model, not a storage estimator for a real database. Actual capacity can be lower or vary because:

- A page has a header and other management information.
- The database may use a slot or pointer entry for each record.
- Records may have different lengths.
- Some values may be stored outside the main row area or in another form.
- Alignment, free space, updates and deleted records affect available capacity.
- The engine may intentionally leave room for future changes.

The formula is still useful for understanding the relationship:

\[
\text{Approximate records per page}
=
\left\lfloor
\frac{\text{page size} - \text{reserved space}}
{\text{average record size}}
\right\rfloor
\]

The floor symbol means round down to a whole record. A page cannot store part of a record in this simple calculation.

## Page size is not universal

Different database products make different storage decisions. For example, the PostgreSQL documentation describes its table and index pages as fixed-size pages, usually 8 kilobytes in a standard build. The page size can differ when the server is compiled with a different setting.

MySQL's InnoDB storage engine has a different default: its documentation describes a 16-kilobyte page by default, with other page sizes available when the instance is created.

These are examples, not rules for all databases. The lesson is not to memorise 8 KB or 16 KB. The lesson is to check the documentation for the database and storage engine you are actually using.

| Product example | Documented page-size detail |
|---|---|
| PostgreSQL | Usually 8 KB; a different size can be selected when compiling the server |
| MySQL InnoDB | 16 KB by default; other supported sizes can be selected when creating the instance |

Why does page size matter? A larger page can contain more records, but it may also bring more unrelated data into memory for a query that needs only a small amount. A smaller page can reduce that extra data for some workloads, but the engine may need to manage or transfer more pages to cover the same amount of information. Database designers and engine developers balance these costs.

Do not confuse a database page with the block size used by a file system or storage device. They belong to different layers. A database page is a unit understood by the DBMS. A file-system block or device sector is a unit used lower down by the operating system or storage hardware. These sizes do not have to be identical.

## From a table to a page: the connection

A SQL table is a logical object. It does not follow that one table always equals one simple operating-system file.

A database might organise its stored data into one or more files, segments or tablespaces. A **tablespace** is a named storage area that a database can use to organise where objects are stored. Different database products organise these areas differently.

For now, keep the distinction clear:

- A table describes the data the application works with.
- A page is a unit the storage engine uses to organise stored items.
- A file or tablespace is part of the lower-level arrangement that holds database pages.

The next lesson will look more closely at how a row is represented inside a page. Another lesson will connect table definitions with the files and storage areas a database creates. We will not assume those details before studying them.

## Practical exercise: calculate a small table's page count

A training centre stores 600 learner records. For a simplified exercise, assume:

- Each page has 8,192 bytes.
- Page management information uses 512 bytes.
- Each record uses an average of 128 bytes, including its record overhead.

Work through the questions before reading the answer guidance.

1. How many bytes remain for records on each page?
2. How many records fit on one page under these assumptions?
3. How many pages are needed for 600 records if all pages are filled to that capacity?
4. If a query asks for one learner, does the database's storage engine necessarily move only that learner's exact bytes?
5. If a query must inspect every learner and there is no helpful index, why is thinking in pages more useful than counting 600 individual row reads?

### Extension

Repeat the calculation after changing the average record size to 160 bytes. Does the number of records per page increase or decrease? Explain why.

## Answer guidance

1. Available space is \(8,192 - 512 = 7,680\) bytes.
2. \(7,680 \div 128 = 60\) records per page in this simplified model.
3. \(600 \div 60 = 10\) pages.
4. No. The engine organises storage access around pages. It can work with the page containing the learner and return only the requested result. The exact physical I/O path depends on caching and the database implementation.
5. The table's records are grouped into pages. A scan generally works through the pages that contain the table's data, so the page count helps estimate the storage work more sensibly than pretending each row is an independent disk transfer.
6. With 160 bytes per record, \(7,680 \div 160 = 48\) records per page. More space per record means fewer records fit on each page.

For question 4, remember the difference between what the application receives and what the storage engine manages. A query can return one row even though the engine has read or already cached a larger page.

## Common mistakes

- **Thinking a database page is the same as a table row.** A page is a container; it can hold multiple records.
- **Assuming every page has the same size in every DBMS.** Page size depends on the product, storage engine and configuration.
- **Assuming one SQL table always maps to one file.** Storage organisation varies by database system.
- **Believing every page read must reach the physical disk.** The page may already be available in a database cache, operating-system cache or another storage layer.
- **Confusing database pages with hardware sectors or file-system blocks.** They belong to different layers of the storage system.
- **Treating the worked capacity calculation as an exact prediction.** Real records and page layouts include details that the simplified calculation leaves out.
- **Assuming the application sees every row on a page.** The DBMS returns the rows and columns requested by the query, not every item it happened to manage together.

## Summary

A table and its rows are the logical way an application describes data. A database engine stores that information using lower-level structures. One important structure is a **page**: a unit of storage that the engine manages and moves between storage and memory.

A page can contain several records and management information. As a result, a query asking for one row can involve locating and working with the page that contains it. This does not mean the application receives all the rows from that page, and it does not mean every page request causes a physical disk read.

Page sizes differ between database products and configurations. Thinking in pages helps explain storage efficiency, table scans and caching. In the next lesson, we will examine the records inside a page in greater detail.

## Key terminology

- **Byte:** A unit of digital information used to measure data size.
- **Logical view:** The tables, rows and columns through which an application or person describes data.
- **Physical storage:** The files, pages and bytes in which the database actually keeps information.
- **Database page:** A unit of storage organised and managed by a database engine.
- **Record:** The stored representation of one logical item, such as a table row.
- **Memory:** The computer's working area for data currently being used.
- **Table scan:** An operation that examines table records to find rows matching a condition.
- **Tablespace:** A database-managed storage area used to organise where data objects are stored.
- **Page size:** The amount of storage space in one database page.
- **Cache:** A faster storage area that keeps data available for reuse and can avoid a slower retrieval.

## Knowledge assessment

1. What is the difference between the logical view of a table and its physical storage?
2. Define a database page in your own words.
3. Why can a query that returns one row involve a page-sized storage operation?
4. Does reading a page mean the application receives every row stored on that page? Explain.
5. A page has 2,048 bytes. Assume 128 bytes are reserved and each record uses 64 bytes. How many records fit in the simplified model?
6. If a table has 1,000 records and the model allows 40 records per page, how many pages are needed when all pages are filled to capacity?
7. Why is it inaccurate to claim that every DBMS uses an 8 KB page?
8. How is a database page different from a file-system block or a disk sector?
9. Why might a database page request be served without accessing the physical storage device?
10. Why should the worked records-per-page formula be treated as an estimate rather than an exact description of a real table?

## Further reading

- PostgreSQL documentation, **Database Page Layout**: https://www.postgresql.org/docs/current/storage-page-layout.html
- MySQL Reference Manual, **InnoDB Startup Configuration — Page Size Configuration**: https://dev.mysql.com/doc/refman/8.4/en/innodb-init-startup-configuration.html
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — the chapters introducing database storage structures.
