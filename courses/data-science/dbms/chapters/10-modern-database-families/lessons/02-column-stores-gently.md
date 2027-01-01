---
lesson_id: DBMS-CH10-L02
title: "Column Stores, Gently"
chapter_id: DBMS-CH10
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 2
---

# Column Stores, Gently

## Why this lesson matters

Imagine a sales table with 40 columns and 80 million rows. A dashboard needs only three fields: the sale date, the region and the amount.

In a row-oriented layout, values belonging to each record are stored together. Reading a small number of columns across millions of records may still require the engine to move through pages containing many other fields. In a column-oriented layout, values from the same field are stored together in column segments. A query that needs only three columns can often avoid reading the other 37.

This is one reason column-oriented storage is common in analytical systems. It is not automatically better for every job. A customer profile page that reads or updates one complete record may be better served by a row-oriented design.

This lesson explains how the physical layout changes the work a database performs, why compression is often effective, how columnar engines process batches of values, and where the trade-offs appear.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between row-oriented and column-oriented physical layouts.
- Describe projection and why reading fewer columns can reduce I/O.
- Explain row groups, metadata and data skipping at a high level.
- Recognise common column-compression techniques and their trade-offs.
- Describe vectorised processing without assuming that every engine behaves identically.
- Identify workloads where row storage, column storage or a combination is appropriate.

## Prerequisites and terminology

You should understand tables, rows, columns, SELECT queries, filtering and aggregation. Lesson 10.1 introduced the difference between OLTP and OLAP workloads.

| Term | Plain meaning |
|---|---|
| Row store | A physical layout that keeps the fields of one record together. |
| Column store | A physical layout that keeps values from the same field together in column segments. |
| Projection | Choosing which columns a query returns, usually through its SELECT list. |
| Row group | A horizontal chunk of rows in a columnar file or storage layout. |
| Column chunk | The values for one column inside a row group. |
| Encoding | A way of representing values compactly, sometimes by storing a pattern rather than every value. |
| Compression | Reducing the number of bytes required to store data. |
| Zone map | Metadata such as minimum and maximum values for a data block, used to decide whether that block may contain matching rows. |
| Vectorised execution | Processing batches of column values together instead of repeatedly handling one complete row at a time. |
| SIMD | “Single Instruction, Multiple Data”: a family of CPU capabilities that can apply an operation to multiple values in one instruction. |

## Row-oriented storage

A row-oriented design stores the values for one record together. Consider these sales records:

| sale_id | sale_date | region | product | units | amount |
|---:|---|---|---|---:|---:|
| 101 | 2026-01-03 | North | Book | 2 | 500 |
| 102 | 2026-01-04 | South | Game | 1 | 900 |
| 103 | 2026-01-04 | North | Book | 3 | 750 |

A simplified row-oriented representation is:

```text
Record 101: [101, 2026-01-03, North, Book, 2, 500]
Record 102: [102, 2026-01-04, South, Game, 1, 900]
Record 103: [103, 2026-01-04, North, Book, 3, 750]
```

The row's fields are found together. This can be convenient when an application needs most of a record, such as loading an order with its status, customer reference and total.

Many relational databases use row-oriented table storage as a common default. For example, PostgreSQL's standard heap table layout stores table tuples (rows) on pages. That does not mean every relational database uses the same physical design, nor that a PostgreSQL query always reads every column from disk: indexes, the buffer cache, TOAST, visibility rules and other optimisations also affect the work.

## Column-oriented storage

A column-oriented layout groups values by field:

```text
sale_id:   [101, 102, 103]
sale_date: [2026-01-03, 2026-01-04, 2026-01-04]
region:    [North, South, North]
product:   [Book, Game, Book]
units:     [2, 1, 3]
amount:    [500, 900, 750]
```

The rows still represent the same three sales. Only the physical arrangement has changed.

A column store can read the `region` and `amount` segments without needing to decode every field in every record. It must still identify the correct rows and apply the filter, but the irrelevant columns may be skipped entirely.

This layout is attractive for analytical queries that examine many records but use a relatively small set of columns. It is less naturally suited to workloads that frequently fetch and change many individual records across many columns, although real systems use different techniques to support writes.

## Projection: read only the columns you need

In relational algebra, projection means selecting attributes from a relation. In SQL, the SELECT list expresses the columns returned by the query.

Consider a wide event table:

```sql
SELECT
    region,
    SUM(units * unit_price) AS gross_sales
FROM sales_event
WHERE event_date >= DATE '2026-01-01'
GROUP BY region;
```

The query needs `region`, `units`, `unit_price` and `event_date`. It does not need a customer's email, delivery note, browser details, campaign text or the other fields in a wide record.

A columnar reader can take advantage of this projection by reading only the required column chunks. A row-oriented engine may also avoid fetching some values through indexes, covering access paths or other techniques, so do not assume that a row store must always read every byte of every row. The benefit depends on the engine, query plan, table layout, compression, cache state and storage medium.

**A useful rule:** column storage is particularly attractive when a query reads a small fraction of columns over a large fraction of rows.

## Row groups and skipping unnecessary data

Large columnar datasets are normally divided into chunks so a query engine can work on manageable pieces. In Parquet, for example, a file contains row groups. Each row group contains column chunks, and each chunk contains pages.

A simplified structure looks like this:

```text
sales.parquet
|
+-- Row Group 1
|   +-- sale_date column chunk
|   +-- region column chunk
|   +-- amount column chunk
|
+-- Row Group 2
|   +-- sale_date column chunk
|   +-- region column chunk
|   +-- amount column chunk
|
+-- File metadata and statistics
```

The engine can use metadata to avoid reading chunks that cannot contain a query's results. For instance, imagine a row group records dates only between 1 January and 31 March. A query requesting dates in October does not need that row group if the metadata is trustworthy and the filter can be applied safely.

A **zone map** is a simple form of block-level summary, often containing a minimum and maximum value. A date range filter can skip a block whose maximum date is earlier than the requested range. Other formats and engines store richer statistics, indexes or filters.

Data skipping is most useful when values are arranged so that a block's statistics are selective. If every block contains a random mixture of dates from the entire year, minimum and maximum values overlap heavily and fewer blocks can be skipped. Sorting or partitioning data by useful attributes can improve pruning, but it introduces loading and maintenance choices.

## Why columns often compress well

Compression works best when the values being stored have patterns that can be represented with fewer bytes. Column layouts expose repeated values and similar data types next to one another.

Consider a region column:

```text
North, North, North, South, South, East, East, East
```

Instead of storing the full text repeatedly, an encoding may create a small dictionary:

```text
Dictionary:
0 = North
1 = South
2 = East

Encoded values:
0, 0, 0, 1, 1, 2, 2, 2
```

This is dictionary encoding. It can be effective when the number of distinct values is small compared with the number of rows.

Other common techniques include:

**Run-length encoding (RLE).** Store a value and the number of times it repeats. The region sequence above can be represented as `North × 3, South × 2, East × 3`. It works well when equal values appear in long runs.

**Delta encoding.** Store differences between successive values rather than each full value. For example, sorted timestamps or increasing identifiers may have small differences that need fewer bits than the original values.

**Bit packing.** Store small integer values using only the bits required for their range rather than a wider fixed representation.

**General-purpose compression.** Algorithms such as Snappy, Zstandard or gzip can compress encoded column pages further. Different codecs trade storage size against compression and decompression speed.

Compression is not guaranteed to be excellent. A high-cardinality column containing mostly unique random strings may compress poorly. Sorting, dictionary size, data type and codec all influence the result.

## Why compression can improve query performance

Compression is not only about saving disk space. When fewer bytes must be read from storage, a query can sometimes complete faster because it moves less data through the storage and memory hierarchy.

There is a trade-off: the engine must decode compressed values before using them. A very CPU-intensive codec may reduce disk traffic but consume more processing time. Analytical systems therefore choose encodings and compression methods with both storage and query cost in mind.

A useful way to think about the total cost is:

```text
Query cost ≈ data read + decompression + filtering
             + joins/aggregation + result transfer
```

This is a simplified mental model, not a database cost formula. Query planners account for many additional factors such as parallel workers, memory, cache, statistics and network transfer.

## Vectorised execution: work on batches

A row-at-a-time executor conceptually processes one record, performs its operations, then moves to the next record. A vectorised engine processes a batch of values from one or more columns.

For example, to calculate `units * unit_price` for a batch:

```text
units:       [2, 1, 3, 4]
unit_price:  [250, 900, 250, 100]
                 |
                 v
multiplication
                 |
                 v
line_value:  [500, 900, 750, 400]
```

The engine can apply the same operation to a group of values, reducing per-row overhead and making good use of CPU caches. Some implementations can use SIMD instructions to process multiple compatible values at once. Whether SIMD is used depends on the engine, data types, hardware and execution path; “columnar” does not guarantee that every instruction is vectorised.

Vectorised execution is a processing strategy. Columnar storage is a data layout. They often work well together, but they are not the same concept. An engine can use a vectorised execution model over data that is not stored permanently in columnar format.

## Worked example: a wide sales dataset

A reporting team stores these fields for each event:

| Field | Purpose | Needed for regional sales summary? |
|---|---|---|
| event_id | Unique event identifier | No |
| event_date | Date of the sale | Yes, for filtering |
| region | Sales region | Yes, for grouping |
| product_id | Product identifier | No |
| units | Number of units | Yes |
| unit_price | Price per unit | Yes |
| customer_email | Customer contact | No |
| delivery_note | Delivery instructions | No |
| browser_details | Technical telemetry | No |
| campaign_text | Marketing attribution text | No |

For a summary of gross sales by region, the query needs five fields only if the report includes event identity or product breakdown; for the query below it needs exactly four: event_date, region, units and unit_price.

The dataset can be created and queried with DuckDB. DuckDB is used here as an example analytical engine with Parquet support. PostgreSQL's standard heap table layout is row-oriented; these Parquet commands should be run in DuckDB, not pasted into a plain PostgreSQL session.

### Create a small dataset

```sql
CREATE TABLE sales_event (
    event_id        BIGINT,
    event_date      DATE,
    region          VARCHAR,
    product_id      INTEGER,
    units           INTEGER,
    unit_price      DECIMAL(10, 2),
    customer_email  VARCHAR,
    delivery_note   VARCHAR,
    browser_details VARCHAR,
    campaign_text   VARCHAR
);

INSERT INTO sales_event VALUES
    (1, DATE '2026-01-03', 'North', 10, 2, 250.00, 'a@example.test', 'Leave at desk', 'Chrome / Windows', 'winter launch'),
    (2, DATE '2026-01-04', 'South', 20, 1, 900.00, 'b@example.test', 'Call on arrival', 'Firefox / Linux', 'clearance'),
    (3, DATE '2026-01-04', 'North', 10, 3, 250.00, 'c@example.test', 'Front door', 'Chrome / Android', 'winter launch'),
    (4, DATE '2026-02-11', 'East', 30, 4, 100.00, 'd@example.test', 'Reception', 'Safari / macOS', 'new customer'),
    (5, DATE '2026-03-02', 'South', 20, 2, 900.00, 'e@example.test', 'Side entrance', 'Edge / Windows', 'clearance');
```

### Run the analytical query

```sql
SELECT
    region,
    SUM(units * unit_price) AS gross_sales
FROM sales_event
WHERE event_date >= DATE '2026-01-01'
  AND event_date <  DATE '2026-04-01'
GROUP BY region
ORDER BY region;
```

Expected result:

| region | gross_sales |
|---|---:|
| East | 400.00 |
| North | 1250.00 |
| South | 2700.00 |

The query uses only four of the ten fields. A columnar engine can focus its reads on those columns instead of decoding the unrelated customer and browser fields.

### Write a Parquet file and query it

```sql
COPY sales_event
TO 'sales_event.parquet'
(FORMAT PARQUET);
```

Then query the file:

```sql
SELECT
    region,
    SUM(units * unit_price) AS gross_sales
FROM read_parquet('sales_event.parquet')
WHERE event_date >= DATE '2026-01-01'
  AND event_date <  DATE '2026-04-01'
GROUP BY region
ORDER BY region;
```

The result should match the table query. Parquet is a columnar file format, not a database server. DuckDB is the query engine reading the file. This distinction matters: the file format determines how data is represented; the engine decides how to plan and execute the query.

To inspect the plan and runtime in DuckDB:

```sql
EXPLAIN ANALYZE
SELECT
    region,
    SUM(units * unit_price) AS gross_sales
FROM read_parquet('sales_event.parquet')
WHERE event_date >= DATE '2026-01-01'
  AND event_date <  DATE '2026-04-01'
GROUP BY region;
```

The plan helps you see which operators were used. With only five rows, this is a correctness exercise, not a meaningful performance benchmark. Real performance comparisons require a larger dataset, repeated runs, controlled cache conditions and measurements of bytes read, CPU time and elapsed time.

## When row storage is still a good choice

Row-oriented storage remains useful when applications frequently fetch or change complete records, when transactions modify a small number of rows, or when the data size and workload do not justify a separate analytical engine.

Examples include:

- Updating one customer's address.
- Loading a complete order for a checkout page.
- Changing one account balance inside a transaction.
- Fetching a support ticket with several related fields.
- Enforcing transactional rules across related records.

A row store can also serve analytical queries, especially when the dataset is small, indexes are appropriate or reports are not competing with important transactions. A column store may support updates, but frequent small updates can require extra machinery, such as delete markers, delta stores, compaction or background merging, depending on the product.

## Trade-offs to remember

| Concern | Column-oriented strength | Possible cost or limitation |
|---|---|---|
| Narrow analytical queries | Reads only selected column chunks | Less advantage when queries need nearly every column |
| Compression | Similar values and types can compress well | High-cardinality or random values may compress poorly |
| Large scans | Sequential column reads can be efficient | Small point lookups may need extra structures or work |
| Aggregation | Batch/vectorised processing can reduce overhead | CPU decoding and memory layout still matter |
| Updates | Bulk loads and append-heavy ingestion can be efficient | Frequent scattered row updates may be expensive |
| Data skipping | Statistics can avoid irrelevant blocks | Overlapping min/max ranges reduce pruning |
| Storage | Less data may need to be stored or read | Compression and metadata add CPU and maintenance work |

Do not conclude that a column store is always faster. Performance depends on the query mix, physical ordering, compression, hardware, memory, concurrency, update pattern and engine implementation.

## Practical exercise: choose the layout

A company has a table with 25 columns and 30 million customer activity events. A daily dashboard needs only event date, region, device type and event count. The support team also needs to open one customer's complete activity record and occasionally correct a record.

Complete these tasks:

1. Identify which part of the workload is analytical and which part is operational.
2. List the columns required for the dashboard.
3. Explain why a columnar layout may reduce the data read by the dashboard.
4. Explain why a row-oriented table may remain useful for retrieving and correcting one complete event.
5. Describe how sorting by event date could help a date-range report.
6. Name two reasons why a compressed column might still require substantial processing.
7. Recommend one layout or a two-store design, and state the trade-off you accept.

### Exercise review guide

A strong answer separates the broad dashboard scan from the point lookup/update. It identifies projection, data skipping and compression as potential benefits, but does not claim a guaranteed speed-up. A two-store design may be sensible when reporting interferes with operational work, but it adds data movement, consistency and maintenance responsibilities.

## Knowledge check

1. What is the physical difference between row-oriented and column-oriented storage?
2. What does projection allow a columnar query engine to avoid reading?
3. What information might a zone map store, and how can it help a query?
4. Why can a column of repeated region names compress well?
5. Explain the difference between dictionary encoding and run-length encoding.
6. What is vectorised execution, and how is it different from columnar storage?
7. Why might a row store be preferable for a frequent single-record update?
8. Does writing a Parquet file create a database server? Explain.
9. A date filter scans almost every row group. Give one possible reason.
10. A query returns only three columns from a 30-column table. Does this alone prove that a columnar engine will be faster? Why or why not?

### Answers and reasoning

1. A row store groups fields from one record together; a column store groups values from the same field together.
2. It can avoid reading column chunks for fields that the query does not use.
3. A zone map may store minimum and maximum values for a block. If a filter cannot match that range, the engine can skip the block.
4. Many values repeat, so an encoding can store a small set of distinct names and compact references to them.
5. Dictionary encoding maps distinct values to codes. Run-length encoding stores a value and the count of consecutive repetitions.
6. Vectorised execution processes batches of values. Columnar storage is how data is laid out; the two often complement each other but are not identical.
7. A row store keeps a record's fields together, which can suit a workload that repeatedly reads or changes a small number of complete records.
8. No. Parquet is a file format. A query engine such as DuckDB, Spark or another compatible system reads it.
9. The data may be unsorted or mixed so that each row group's minimum and maximum range overlaps the filter. The zone maps then cannot skip much.
10. No. The engine, indexes, cache, compression, physical layout, filter selectivity, row-group organisation and hardware all influence performance.

## Lesson summary

A row store keeps one record's fields together. A column store groups values by field, which can help analytical queries that scan many records but need only a few columns. Columnar files often organise data into row groups and use statistics to skip irrelevant chunks. Repeated values and predictable sequences can be compressed, and vectorised engines can process batches efficiently. These advantages come with trade-offs for point lookups, scattered updates, decoding and maintenance. Choose a layout from measured access patterns, not from a slogan.

## Key terminology recap

- **Row store:** record fields are stored together.
- **Column store:** values from the same field are stored together.
- **Projection:** selecting the columns a query needs.
- **Row group:** a chunk of rows containing separate column chunks.
- **Zone map:** block-level statistics used to skip data.
- **Dictionary encoding:** representing repeated values by compact codes.
- **Run-length encoding:** storing consecutive repetitions as a value and count.
- **Vectorised execution:** processing batches of values together.
- **Parquet:** a columnar file format, not a database server.

## Further reading

- PostgreSQL documentation — Database Page Layout: https://www.postgresql.org/docs/current/storage-page-layout.html
- DuckDB documentation — File Formats and Parquet: https://duckdb.org/docs/stable/guides/performance/file_formats
- Apache Parquet documentation: https://parquet.apache.org/docs/
- ClickHouse engineering guide — Columnar Storage Formats: https://clickhouse.com/resources/engineering/columnar-storage-formats
