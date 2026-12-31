---
lesson_id: SQL-CH17-L01
chapter_id: SQL-CH17
course_id: SQL
title: "Importing CSV Data with COPY and Staging Tables"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 1
tags: [sql, postgresql, csv, copy, staging]
---

# Importing CSV Data with COPY and Staging Tables

## Why This Lesson Matters

A spreadsheet can look tidy and still be a risky database import. A date column may contain two formats, a price may contain a currency symbol, and an empty cell may mean either “not supplied” or “not applicable”. If those values are loaded straight into a carefully typed production table, one unexpected value can stop the import or encourage someone to weaken the table's rules.

A professional import separates **arrival** from **acceptance**. First, preserve what the source sent. Then inspect it, decide what each value means, and only after that move valid records into curated tables. This lesson builds that repeatable landing process with PostgreSQL's COPY command and a staging table.

Think of staging as a receiving desk in a warehouse. Every parcel is logged before staff decide which shelf it belongs on. The receiving desk does not rewrite labels or throw away a parcel just because its label is unusual.

## Learning Objectives

By the end, you can:

- Explain the difference between server-side COPY and the psql client command \copy.
- Prepare a staging table that preserves imported values as text.
- Import a CSV with an explicit column list and format options.
- Distinguish a file header, an empty field, a quoted value, and a database NULL.
- Record a batch identity and verify that the expected rows arrived.
- Explain why a staging load is not proof that data is valid.

## Prerequisites

You should understand INSERT, transactions, table definitions, constraints, and explicit type conversion from Chapters 6, 7, and 14. The examples use PostgreSQL and the psql command-line client. The \copy command is a psql instruction, not SQL sent to the server.

## The Import Pipeline

![A CSV import moves through source review, raw staging, profiling, and curation.](../assets/01-csv-to-staging-pipeline.svg)

The safe sequence is:

1. Keep an untouched copy of the source file and record where it came from.
2. Create or select a staging table designed for the source's raw shape.
3. Load the file with an explicit list of input columns.
4. Record the batch and basic load metrics.
5. Profile the rows before attempting conversion or cleanup.
6. Promote only accepted rows into a typed, constrained destination.

A staging table is not a permanent excuse to store everything as text. It is a controlled boundary between an unpredictable external format and a database model that expects dependable values.

## COPY and \copy Are Different

PostgreSQL COPY moves rows between a table and a file or stream. When COPY names a filename, the PostgreSQL server reads that path. The file must be visible to the server process and permitted by its operating-system and database privileges.

The psql command \copy instead reads or writes a file on the computer running psql and streams the data through the database connection. This is usually convenient when the CSV is on your laptop but the database is hosted elsewhere.

![Server-side COPY reads from the database server; psql \copy reads from the client machine.](../assets/02-copy-server-vs-psql-client.svg)

Server-side example:

~~~sql
COPY staging_order_rows
    (source_order_id, customer_email, order_date_text, amount_text, status_text)
FROM '/srv/imports/orders.csv'
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');
~~~

For a local file in psql, use a client-side command:

~~~text
\copy staging_order_rows (source_order_id, customer_email, order_date_text, amount_text, status_text) FROM 'C:/data/orders.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')
~~~

Do not paste the second command into an application as if it were ordinary SQL. It is interpreted by psql. Other database clients may provide their own import interface.

## Design a Staging Table for Inspection

For the first landing table, make source values text. Include metadata that helps explain where a row came from. A generated identity value gives each landed row a local identifier; it does not claim that the source order identifier is valid or unique.

~~~sql
CREATE TABLE staging_order_rows (
    staging_row_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    batch_id text NOT NULL DEFAULT 'unassigned',
    source_file text NOT NULL DEFAULT 'unknown',
    loaded_at timestamptz NOT NULL DEFAULT now(),
    source_order_id text,
    customer_email text,
    order_date_text text,
    amount_text text,
    status_text text
);
~~~

The table has a stable local row key, a batch label, a source filename, and the original source fields. Date and amount remain text because conversion is a later decision. Do not add a UNIQUE constraint to a raw source identifier until you have measured whether the source actually obeys that rule.

The import command names the five file columns explicitly. This prevents a future metadata column from accidentally changing the expected CSV mapping:

~~~text
\copy staging_order_rows (source_order_id, customer_email, order_date_text, amount_text, status_text) FROM 'orders.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')
~~~

After the load, label the batch and source file:

~~~sql
UPDATE staging_order_rows
SET batch_id = 'orders-2026-12-31-a',
    source_file = 'orders.csv'
WHERE batch_id = 'unassigned'
  AND source_file = 'unknown';
~~~

In a real import tool, pass these identifiers as parameters or load into a dedicated batch-specific table. The example is a simple teaching workflow; do not use a broad UPDATE like this when multiple imports can run at the same time.

## CSV Is a Format, Not “Text Split on Commas”

A comma can appear inside a quoted field. A quote can be escaped. A newline can appear inside a quoted value. Splitting a row on commas is therefore not a reliable CSV parser.

PostgreSQL's CSV mode understands quoting and escaping. It also has explicit rules for NULL representation. By default, an unquoted empty CSV field is interpreted as NULL, while a quoted empty field is an empty string. If the source uses a special marker such as the word NULL, configure the NULL option to match the producer's contract.

![Quoted fields and NULL markers affect how CSV fields are interpreted.](../assets/03-csv-null-and-quote-semantics.svg)

~~~sql
COPY staging_order_rows (source_order_id, customer_email, order_date_text, amount_text, status_text)
FROM '/srv/imports/orders-with-null-marker.csv'
WITH (FORMAT csv, HEADER true, NULL 'NULL', ENCODING 'UTF8');
~~~

This command expects the input stream to follow the agreed convention. Never choose a NULL marker by guesswork. Ask the source owner or inspect a representative file. A literal customer value equal to the marker can otherwise be misread as missing data.

The CSV header is a row of labels, not a guarantee that values are mapped by matching column names. Use an explicit column list and verify the file layout. Review encoding, delimiter, decimal separator, date format, quote rules, and line endings before loading a large batch.

## Verify the Load

A successful COPY means PostgreSQL accepted the input structure and conversions required by the destination columns. It does not mean that the customer email is real, the order date is sensible, or the amount is within business limits. That is why the staging columns remain permissive.

~~~sql
SELECT
    batch_id,
    source_file,
    count(*) AS landed_rows,
    min(loaded_at) AS first_loaded_at,
    max(loaded_at) AS last_loaded_at
FROM staging_order_rows
GROUP BY batch_id, source_file
ORDER BY max(loaded_at) DESC;
~~~

Inspect a small sample:

~~~sql
SELECT
    staging_row_id, source_order_id, customer_email,
    order_date_text, amount_text, status_text
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
ORDER BY staging_row_id
LIMIT 20;
~~~

Keep an external record of the original filename, file size, source system, arrival time, expected row count, and—where your process supports it—a cryptographic file checksum. These details help distinguish a bad source file from a failed or repeated load.

![Each import batch should be traceable from file identity to row counts and review status.](../assets/04-batch-load-audit-trail.svg)

## Common Mistakes

- **Loading straight into a production table.** One malformed amount or date can stop the job. Stage first, then validate.
- **Using COPY with a laptop path on a remote server.** The server cannot automatically see a path from your workstation. Use \copy or a supported client import tool.
- **Assuming CSV is simple comma splitting.** Quoted commas, escaped quotes, and embedded newlines break that shortcut.
- **Leaving out a column list.** A schema change can shift the file-to-column mapping. Name the columns explicitly.
- **Treating row count as quality.** A batch can contain every row and still have invalid, duplicated, or semantically incorrect values.
- **Rerunning an import without a batch plan.** Repeated loads can double the data. Make batch identity and reprocessing behaviour explicit.

## Practice Exercises

**Exercise A — Choose the import command.** Your CSV is stored on your Windows laptop and PostgreSQL runs on a managed cloud host. Which command family is appropriate, and why?

**Exercise B — Design a raw stage.** A supplier sends product code, product name, quantity, unit price, and supplied date. Which columns should initially be text, and what metadata would you add?

**Exercise C — Review CSV semantics.** The source uses the literal string NULL for missing prices. What must be agreed before configuring the COPY NULL option?

## Worked Answers

**A.** Use the database client's client-side import function or psql \copy. A server-side COPY filename refers to a path accessible by the database server, not your local workstation.

**B.** Keep all five source fields as text in the raw stage. Add a generated staging row identifier, batch identifier, source filename, and load timestamp. Convert quantity, price, and date only after profiling.

**C.** Confirm that the producer uses NULL as a reserved missing-value marker and never as a legitimate price value. Confirm quoting rules as well. Preserve a source copy so the interpretation can be reviewed.

## Operational Checklist

Before a production import, confirm the file owner, source-system version, arrival date, expected row count, character encoding, delimiter, quote/escape convention, NULL marker, and column order. Record whether the import is a new batch, a replay, or a correction. A replay should not silently create a second copy of the same business events. A correction should have an explicit precedence rule.

After loading, compare the observed row count with the source manifest or upstream control total. Review a sample from the beginning, middle, and end of the file rather than inspecting only the first few lines. Capture the command or client configuration used so another operator can reproduce the same import. Keep the raw source file immutable and restrict access to it when it contains personal or commercially sensitive information.

Staging is a deliberate boundary, not a dumping ground. Define its retention period, access controls, and cleanup policy. Keep sufficient lineage to explain how a curated row was derived without retaining raw sensitive data forever. If a batch fails, mark it failed and investigate rather than changing source values invisibly and rerunning the same identifier.

## Summary

COPY is PostgreSQL's table/file transfer command. Server-side COPY reads a server-visible path; psql \copy reads a client-visible path. CSV parsing must respect quoting, escaping, encoding, and NULL conventions. A staging table preserves source values and load metadata so profiling and cleaning can happen deliberately. A successful load is only the beginning of data-quality work.

## Key Terminology

- **COPY:** PostgreSQL command for moving rows between a table and a file or stream.
- **\copy:** psql client command that reads or writes a file on the client machine.
- **CSV:** A delimited text format with defined quoting and escaping rules.
- **Staging table:** A controlled landing area for raw imported records.
- **Batch:** A named group of rows imported together from one source delivery.
- **Source metadata:** Information such as file name, arrival time, and source-system identity.
- **NULL marker:** A source representation agreed to mean a missing database value.

## Knowledge Check

1. Why is \copy often easier than server-side COPY for a local CSV and hosted database?
2. Why should imported dates and amounts remain text during the first landing?
3. Does HEADER true guarantee that CSV fields are mapped by their header names?
4. Why can a comma-delimited file not safely be parsed by splitting each line on commas?
5. What is the difference between a quoted empty field and an unquoted empty field under PostgreSQL's default CSV NULL rules?
6. What does a successful COPY statement prove—and what does it not prove?
7. Name three batch metadata fields that help reproduce an import.
8. Why should a repeated import have an explicit batch/reprocessing policy?

## Further Reading

- [PostgreSQL — COPY](https://www.postgresql.org/docs/current/sql-copy.html)
- [PostgreSQL — psql reference](https://www.postgresql.org/docs/current/app-psql.html)
- [PostgreSQL — Database constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
