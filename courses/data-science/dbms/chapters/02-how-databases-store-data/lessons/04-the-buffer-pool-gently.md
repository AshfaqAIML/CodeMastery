---
lesson_id: DBMS-CH02-L04
title: "The Buffer Pool, Gently"
chapter_id: DBMS-CH02
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 45
order: 4
tags: [dbms, memory, buffer-pool, cache, cache-hit, cache-miss, dirty-pages]
---

# The Buffer Pool, Gently

## Why this matters

You have learned how a database divides storage into pages, how records fit inside those pages, and how a table is connected to files and other physical storage structures.

Imagine a shopkeeper who keeps the most frequently requested products on the counter instead of walking to the storeroom every time a customer asks for one. The products still belong in the storeroom, but keeping popular products close makes service faster.

A database uses a similar idea. It keeps copies of recently or frequently used database pages in the computer's memory. It can then reuse those pages without requesting the same page from its data files every time.

This lesson introduces the **buffer pool** (also called a buffer cache in some systems): an area of memory used by a database engine to hold copies of pages. You will learn what happens on a cache hit or miss, what happens when the cache becomes full, and why pages changed by a query cannot simply be thrown away.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a DBMS keeps copies of database pages in memory.
- Define a buffer pool, cache hit, cache miss and eviction.
- Trace a sequence of page requests through a small buffer pool.
- Explain why a cache can improve repeated reads without guaranteeing that every query is fast.
- Distinguish a clean page from a dirty page.
- Explain why a dirty page must be safely written before its memory space is reused.
- Recognise that database caches and operating-system file caches are different layers.
- Inspect basic cache statistics in PostgreSQL or MySQL without changing server settings.

## Prerequisites

You should understand database pages, records, tables and physical storage. You do not need to know operating-system memory management or database administration.

## Memory and storage: two different jobs

A computer has several kinds of storage. For this lesson, we need to separate two of them.

**Long-term storage** is where the database keeps its data files so that information remains available after the computer is shut down. Examples include solid-state drives (SSDs) and hard disk drives (HDDs).

**Memory**, usually called RAM (random-access memory), is the computer's working space. It is much faster to access than long-term storage, but it is limited and its contents are not normally kept when the computer loses power.

Think of a kitchen:

- The pantry is like long-term storage. It holds the supplies you own.
- The worktop is like memory. It holds the ingredients you are using right now.
- You do not carry every item in the pantry onto the worktop. You keep useful items close and bring more when needed.

The database still stores its durable data in its database storage. A page in memory is a working copy used by the engine. The presence of a page in RAM does not mean the stored copy has been deleted.

## What is a buffer pool?

A **buffer pool** is an area of memory that a database engine uses to keep copies of database pages. Some products use the name *buffer pool*, while others use *buffer cache* or a product-specific setting name.

Imagine a small shelf beside a storeroom. The shelf can hold only three boxes. When a worker needs a box, they first check the shelf. If the box is there, they can use it immediately. If it is missing, they fetch it from the storeroom and place it on the shelf.

The database's version works like this:

1. A query needs a page.
2. The DBMS checks whether the page is already in its buffer area.
3. If the page is present, the engine can use the in-memory copy.
4. If the page is absent, the engine requests it from the storage layer and loads it into a buffer.
5. The engine can then work with the page in memory.

The buffer pool is managed by the database. It is not simply a folder in which an application saves files.

![A database request checks the buffer pool first. A cache hit uses the page in memory; a cache miss loads it from storage. When memory is full, another page may be evicted.](./04-buffer-pool-cache.svg)

## Cache hits and cache misses

A **cache** is a place where copies of data are kept so they can be reused more quickly. The buffer pool is one example of a database cache.

A **cache hit** happens when the requested page is already in the database's buffer area. The engine can use the copy that is already there.

A **cache miss** happens when the requested page is not in that buffer area. The engine must fetch it through the storage system and make it available in memory.

Let's use a library example. A librarian keeps recently requested books on a trolley. When someone asks for a book already on the trolley, that is like a cache hit. If the book is not there, the librarian goes to the shelf to collect it. That is like a cache miss.

| Request | Is the page already cached? | What happens? |
|---|---|---|
| Request Page A for the first time | No | Cache miss; fetch and cache Page A |
| Request Page A again | Yes | Cache hit; use the memory copy |
| Request Page B for the first time | No | Cache miss; fetch and cache Page B |
| Request Page B again | Yes | Cache hit; use the memory copy |

A hit avoids fetching that page again from the next storage layer. It does not remove all work: the DBMS must still check conditions, find the requested record, apply visibility and access rules, and produce the result.

## A worked example: a three-page buffer pool

Imagine a teaching database whose buffer pool has room for just three pages. The database has pages named A, B, C and D.

The application makes these requests in order:

~~~text
A → B → A → C → A
~~~

We will assume the buffer starts empty and that no page needs to be evicted during this sequence.

| Step | Requested page | Buffer contents after the request | Result |
|---:|---|---|---|
| 1 | A | A | Miss — fetch A |
| 2 | B | A, B | Miss — fetch B |
| 3 | A | A, B | Hit — A is already present |
| 4 | C | A, B, C | Miss — fetch C |
| 5 | A | A, B, C | Hit — A is still present |

There were five page requests:

- Three cache misses: A, B and C were loaded.
- Two cache hits: the second and third uses of A were served from the buffer pool.

The hit ratio is the number of cache hits divided by all page requests:

\[
\text{Hit ratio} = \frac{2}{5} \times 100 = 40\%
\]

In this small example, 40% of requests were hits in the database buffer pool.

This number is not a performance promise. Real database measurements involve many pages, concurrent queries, multiple cache layers and different kinds of work.

## What happens when the buffer pool becomes full?

Memory is limited. Eventually the DBMS may need a page that is not currently cached, but every buffer slot is already occupied.

The engine must choose which existing page to remove to make room. Removing a page from the cache is called **eviction**.

Imagine your three-box shelf already contains A, B and C. A worker now needs D. The shelf cannot become larger just because another box is requested. The worker must choose one box to put back in the storeroom or otherwise make room for the new box.

A database uses a **replacement policy** to make that choice. A common family of policies tries to keep recently or frequently used pages and remove pages that appear less useful.

### Least recently used: the basic idea

**Least recently used (LRU)** is a simple strategy: when space is needed, choose a page that has not been used for the longest time.

For example, suppose the buffer pool holds two pages and receives these requests:

~~~text
A → B → A → C → B
~~~

For this simplified exercise, assume a strict LRU policy.

| Step | Request | Buffer after request | Hit or miss? | Reason |
|---:|---|---|---|---|
| 1 | A | A | Miss | A is not cached |
| 2 | B | A, B | Miss | B is not cached |
| 3 | A | A, B | Hit | A is already cached and becomes most recently used |
| 4 | C | A, C | Miss | B is the least recently used page, so it is evicted |
| 5 | B | B, C | Miss | B was evicted, so it must be fetched again |

The sequence has one hit and four misses. The database fetched B twice because the limited buffer pool could not keep every requested page.

Real database engines may use more advanced policies than strict LRU. The goal is to avoid replacing useful pages just because a large scan or a one-time request has brought in many other pages.

MySQL InnoDB, for example, uses a variation of LRU with a young and old region. Newly read pages are not always treated as highly valuable immediately; this helps reduce the damage that a one-time table scan might cause to frequently used pages. PostgreSQL manages its shared buffers with its own buffer-management policy. Do not assume that every DBMS uses the same replacement algorithm.

## Why repeated queries can become faster

Suppose a shop's order history uses 200 database pages, and a report regularly reads the same 20 pages.

The first report may need to bring those pages into memory. When the report runs again soon afterward, many or all of those pages may still be cached.

The second run can avoid some storage reads. This is called a **warm cache**: useful pages are already in memory because they were accessed earlier.

A **cold cache** is a situation in which the needed pages are not yet in the database cache. A restart, a new workload or eviction can make pages unavailable in the buffer pool. "Cold" does not guarantee that every page will be fetched from the physical device, because another cache layer may still hold the data.

The important factors are:

- **Repeated access:** the same pages are requested again.
- **Working set:** the pages a workload uses regularly.
- **Cache capacity:** how much memory is available to keep those pages.
- **Replacement policy:** which pages are kept and which are removed.
- **Access pattern:** whether requests are predictable, sequential, random or spread across a very large data set.

If a workload repeatedly uses a small set of pages, a buffer pool can help a lot. If every query touches new pages from a data set much larger than available memory, many requests may continue to miss.

## A cache hit is not the same as a physical disk read being avoided

There is an important detail: the DBMS is not the only component that can cache data.

The **operating system** also manages memory and may keep recently accessed file data in its own file-system cache. That means a page can miss in the database's own buffer pool but still be available in the operating-system cache.

Consider the layers:

1. The DBMS checks its own buffer pool.
2. If the page is absent, the DBMS asks the operating system to read the relevant file data.
3. The operating system may already have the data in its file-system cache.
4. If it does not, the operating system may request data from the storage device.

This is why "database buffer miss" does not always mean "the SSD or HDD had to read the data". It means the DBMS did not find the page in its own buffer cache.

PostgreSQL explicitly relies on both its shared-buffer area and the operating-system file cache. Its documentation explains that the blks_hit statistic counts hits in PostgreSQL's buffer cache, not hits in the operating-system file cache.

This distinction is important when interpreting database performance statistics.

### Optional monitoring exercise: PostgreSQL

PostgreSQL's database statistics view reports how often blocks were already found in PostgreSQL's shared buffers and how often blocks had to be read into them. You can inspect the counters for the database to which you are connected:

~~~sql
SELECT
    datname,
    blks_hit,
    blks_read,
    ROUND(
        100.0 * blks_hit / NULLIF(blks_hit + blks_read, 0),
        2
    ) AS shared_buffer_hit_percent
FROM pg_stat_database
WHERE datname = current_database();
~~~

The calculated percentage is a shared-buffer hit ratio for the accumulated statistics shown. The counters are cumulative since their last reset and include activity from other sessions using the same database. They are not measurements for only the query you just ran. Also, a block counted in blks_read may have been supplied by the operating-system file cache rather than by the physical storage device. Do not interpret the ratio as a direct measurement of physical disk activity.

### Optional monitoring exercise: MySQL InnoDB

In MySQL 8.4, you can inspect two global InnoDB counters:

~~~sql
SHOW GLOBAL STATUS
WHERE Variable_name IN (
    'Innodb_buffer_pool_read_requests',
    'Innodb_buffer_pool_reads'
);
~~~

Innodb_buffer_pool_read_requests counts logical read requests. Innodb_buffer_pool_reads counts reads that InnoDB could not satisfy from its buffer pool and had to read from disk. These are global counters, so take two readings at different times and compare the changes while the server handles a known workload. Do not assume that the values represent only your own session.

Use these commands only to observe statistics. They do not change the buffer-pool configuration or clear the cache.

## What is a dirty page?

So far, we have talked about reading pages. Databases also change them.

When a query updates a row, the DBMS may change the page in memory. The in-memory version now contains changes that have not yet been written to the corresponding database data file. Such a page is called a **dirty page**.

A **clean page** is a page whose in-memory contents do not have pending changes that need to be written to the database data file.

Think of a document on your computer:

- The saved document on disk is the durable copy.
- The open document in memory contains the edits you are currently making.
- Until the edits have been safely saved, the memory version and the saved version are different.

A DBMS has to manage this carefully. It cannot simply remove a dirty page from memory and forget the changes.

### Why does the DBMS write dirty pages back?

The DBMS periodically writes changed pages to its data files. This process is called **flushing** or writing pages back to storage.

A simplified sequence is:

1. The DBMS loads a page into memory.
2. A transaction changes a record on that page.
3. The page in memory becomes dirty.
4. The DBMS records the necessary recovery information according to its logging rules.
5. The DBMS writes the changed page to the data file at a suitable time.
6. The in-memory page can then be considered clean, provided no new changes were made while the write was in progress.

The recovery log and the data page have different jobs. In systems that use write-ahead logging, the required log information must be safely written before the corresponding changed data page is written to the data file. This protects recovery if the computer fails between the two operations. You will study logging and recovery later in the course.

### Dirty pages and eviction

If a clean page is selected for eviction, the engine can discard its memory copy because the stored copy already contains the same page contents.

If a dirty page is selected, the engine must arrange for its changes to be safely written before the buffer space is reused. The write may be performed by a background process or another database mechanism.

The DBMS uses background writing and checkpoints to manage this work. You do not need to understand checkpoint internals yet. The important idea is that **a dirty page cannot be discarded as though its changes never happened**.

## PostgreSQL and MySQL examples

The concepts of caching, hits, misses and page replacement are common, but the actual implementation differs by database product.

### PostgreSQL: shared buffers

PostgreSQL uses a shared memory area called **shared buffers**. The shared_buffers setting controls how much memory the PostgreSQL server uses for these shared buffers. It is configured at server start.

PostgreSQL also relies on the operating system's file cache, so shared buffers are not the only place where recently accessed data may be held. A PostgreSQL cache miss can still be served from the operating-system cache rather than from the physical storage device.

PostgreSQL has background processes, including the background writer, that write dirty shared buffers to the file system when needed. Checkpoints also participate in managing how changes are written. The exact mechanics are beyond this introductory lesson.

Do not copy a memory-size recommendation from a blog without measuring your own system. PostgreSQL's documentation explains that suitable shared-buffer settings depend on available memory and the operating-system cache.

### MySQL InnoDB: the buffer pool

InnoDB has a memory area specifically called the **buffer pool**. It caches table and index data as the engine accesses it.

InnoDB manages pages using a variation of LRU. Its young and old regions help keep frequently used pages in memory while reducing the effect of a large scan that may touch many pages only once.

InnoDB also tracks dirty pages and has background work that flushes them to data files. The engine exposes status counters so administrators can observe buffer-pool activity.

Both examples implement the same broad objective: use memory to reduce unnecessary storage reads while keeping the database's stored data correct and recoverable. The configuration names and replacement details are not identical.

## Practical exercise: calculate hits, misses and evictions

A small training-centre database has a buffer pool that can hold two pages. It starts empty. For the exercise, use strict least-recently-used replacement and assume all pages are clean.

The application requests:

~~~text
P1 → P2 → P1 → P3 → P2 → P3
~~~

Answer these questions:

1. Which requests are cache misses?
2. Which requests are cache hits?
3. Which page is evicted when P3 is requested?
4. How many total hits and misses occur?
5. What is the hit ratio as a percentage?
6. If the buffer pool could hold three pages instead, how would the result change?
7. Why is strict LRU only a teaching model and not a universal database policy?

### Extension: think about changed pages

Now imagine that P1 was updated while it was in the buffer pool. It becomes dirty. The cache needs space for P3.

Explain why the DBMS cannot simply discard P1's in-memory copy without first safely preserving its changes.

## Answer guidance

Using a two-page buffer pool and strict LRU:

| Step | Request | Buffer after request | Result |
|---:|---|---|---|
| 1 | P1 | P1 | Miss |
| 2 | P2 | P1, P2 | Miss |
| 3 | P1 | P2, P1 | Hit |
| 4 | P3 | P1, P3 | Miss — P2 is evicted |
| 5 | P2 | P3, P2 | Miss — P1 is evicted |
| 6 | P3 | P2, P3 | Hit |

There are:

- 2 hits: the second request for P1 and the final request for P3.
- 4 misses: the first requests for P1, P2, P3 and the later request for P2.
- Hit ratio: \(2 \div 6 \times 100 = 33.33\%\).

With room for three pages, all three pages would be loaded during the first three unique requests. The remaining three requests would be hits. There would be three misses, three hits and a hit ratio of 50%.

Strict LRU is a simplified model. Real systems use product-specific policies, may consider scans and read-ahead, and must also manage dirty pages and concurrent access.

For the extension, a dirty page contains changes that may not yet exist in the data file. The DBMS must safely write those changes (while obeying its recovery and logging rules) before reusing the buffer space. Otherwise, an update could be lost.

## Common mistakes

- **Thinking the buffer pool replaces permanent storage.** It is a memory cache of copies; database files remain the durable storage.
- **Assuming a cache hit means the query needs no work.** The DBMS still has to interpret records, check conditions and produce results.
- **Assuming every cache miss causes a physical disk read.** The operating system may serve the file data from its own cache.
- **Assuming the buffer pool can grow without limit.** It uses memory that is also needed by the operating system and other processes.
- **Assuming every DBMS uses strict LRU.** MySQL InnoDB uses a modified LRU approach, while other engines have their own policies.
- **Assuming a dirty page can be discarded like a clean page.** Pending changes must be safely written or otherwise preserved.
- **Assuming a high hit ratio proves that every query is fast.** Query plans, CPU work, locks, network time and other factors also affect response time.
- **Increasing cache size without measuring.** Too much memory assigned to the database can leave too little for the operating system and other work.

## Summary

A buffer pool is a database-managed area of memory that keeps copies of database pages. If the requested page is already present, the DBMS records a cache hit and can use the memory copy. If it is absent, the DBMS has a cache miss and must request the page from the storage layer.

Because memory is limited, the DBMS sometimes evicts pages to make room. Replacement policies try to keep useful pages and remove less useful ones. Real database products use different policies; strict LRU is only an introductory model.

A page changed in memory is called dirty. Its changes must be safely written before the page can be discarded and its buffer reused. The DBMS uses background writing and recovery mechanisms to manage this work.

The database buffer pool is only one cache layer. The operating system may also cache file data, so a database buffer miss does not always mean that the physical disk must be accessed. A useful cache can make repeated access faster, but performance still depends on the workload, query plan, memory limits and many other factors.

You have now completed the four lessons in Chapter 2. You should be able to connect pages, records, files and memory into one basic picture of how a database stores and accesses information.

## Key terminology

- **RAM (random-access memory):** The computer's fast working memory, used while programs are running.
- **Long-term storage:** Storage such as an SSD or HDD that keeps database files when the computer is switched off.
- **Buffer pool:** A DBMS-managed memory area that holds copies of database pages.
- **Buffer cache:** Another term used for an engine-managed cache of database pages.
- **Cache:** A place where copies of data are kept for quicker reuse.
- **Cache hit:** A request for a page that is already present in the database's cache.
- **Cache miss:** A request for a page that is not currently present in the database's cache.
- **Hit ratio:** The share of cache requests satisfied by hits, expressed as a fraction or percentage.
- **Eviction:** Removing a cached page to make room for another page.
- **Replacement policy:** The rule or algorithm used to choose which cached page should be removed.
- **LRU (least recently used):** A replacement strategy that prefers removing the page that has gone longest without being used.
- **Warm cache:** A cache that already contains pages used by a workload.
- **Cold cache:** A cache that does not currently contain the pages needed by a workload.
- **Clean page:** A cached page without pending changes that need to be written to its data file.
- **Dirty page:** A cached page that has been changed in memory and has pending changes to be written.
- **Flushing:** Writing changed or otherwise required pages from memory to storage.
- **Operating-system file cache:** Memory managed by the operating system that can keep recently accessed file data.
- **Shared buffers:** PostgreSQL's shared memory area for caching database pages.
- **InnoDB buffer pool:** MySQL InnoDB's memory area for caching table and index data.

## Knowledge assessment

1. What is a buffer pool, and why does a DBMS use one?
2. Explain the difference between a cache hit and a cache miss.
3. Why can repeated access to the same pages become faster?
4. What does eviction mean?
5. How does a basic LRU policy choose a page to remove?
6. What is a dirty page?
7. Why must a dirty page be safely written before its buffer is reused?
8. How can a database cache miss be served without a physical disk read?
9. What is the difference between PostgreSQL shared buffers and the operating-system file cache?
10. Why is increasing the buffer pool size not automatically the best performance improvement?

## Further reading

- PostgreSQL documentation — Resource Consumption and shared_buffers: https://www.postgresql.org/docs/current/runtime-config-resource.html
- PostgreSQL documentation — Background Writer: https://www.postgresql.org/docs/current/runtime-config-resource.html#RUNTIME-CONFIG-RESOURCE-BACKGROUND-WRITER
- PostgreSQL documentation — The Cumulative Statistics System (pg_stat_database): https://www.postgresql.org/docs/current/monitoring-stats.html
- MySQL 8.4 Reference Manual — InnoDB Buffer Pool: https://dev.mysql.com/doc/refman/8.4/en/innodb-buffer-pool.html
- MySQL 8.4 Reference Manual — Making the Buffer Pool Scan Resistant: https://dev.mysql.com/doc/refman/8.4/en/innodb-performance-midpoint_insertion.html
- MySQL 8.4 Reference Manual — Server Status Variables: https://dev.mysql.com/doc/refman/8.4/en/server-status-variables.html
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — sections on buffer management and disk-space management.
