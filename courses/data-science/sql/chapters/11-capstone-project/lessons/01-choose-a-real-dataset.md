---
lesson_id: SQL-CH11-L01
title: "Choose a Real Dataset"
chapter_id: SQL-CH11
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 75
order: 1
tags: "sql,postgresql,capstone,dataset,data-quality,data-loading"
---

# Choose a Real Dataset

## Why This Lesson Matters

A SQL project is not successful just because its queries run. A useful project begins with data that can answer a meaningful question, preserves the meaning of the original records, and makes every important decision visible. Imagine preparing a report for a shop owner. A beautifully formatted report is still wrong when it counts cancelled orders as sales or treats every product line as a separate customer.

This lesson begins the capstone: a complete piece of work that starts with a dataset and ends with an evidence-based explanation. We will use a real public retail dataset as a shared example, while keeping the process general enough for you to choose another dataset.

## Learning Objectives

By the end of this lesson, you should be able to:

- Turn a broad topic into questions that SQL can answer.
- Evaluate a dataset's source, licence, privacy risks, coverage, and suitability.
- Describe the grain of a dataset and explain what one row represents.
- Inspect columns, data types, missing values, duplicates, and unusual values before analysis.
- Load a CSV file into PostgreSQL through a raw staging table.
- Separate the original imported data from the cleaned analysis table.
- Record enough information for another person to reproduce the load.

## Prerequisites

You should be comfortable with SELECT, WHERE, joins, aggregation, subqueries and CTEs, transactions, table constraints, date/time handling, and basic PostgreSQL use. Chapter 10 introduced safe connections from Python; this project can be completed in psql first and connected to an application later.

## The End-to-End Analysis Path

![Six stages of a defensible SQL capstone: define the question, verify the source, inspect raw data, clean and model, test queries, and present findings with caveats.](../assets/capstone-analysis-workflow.svg)

## From a Topic to a Question

A project topic is a subject. A project question tells you what you want to find out.

For example, "online shopping" is a topic. These are questions:

- How did the value of positive product lines change month by month?
- Which countries account for the largest share of positive product-line value?
- Which products have the highest quantities sold?
- How many invoice numbers are marked as cancellations?
- How does the number of repeat customers compare with the number of one-time customers?

The question determines which records and columns matter. It also determines what your result should count. A question about product quantities needs the quantity field; a question about customer repeat behaviour needs a customer identifier and a clear definition of a purchase.

A useful project question has five properties:

1. **Specific:** it names the group, measure, and period being studied.
2. **Answerable:** the dataset contains the fields needed to calculate it.
3. **Relevant:** a real reader could use the answer to understand or decide something.
4. **Bounded:** the question does not require information the dataset never collected.
5. **Testable:** you can check the result against another query or a simple calculation.

Avoid promising a conclusion before inspecting the data. "Find the reason sales fell" is not answerable from transaction rows alone. The data may show when a measure changed, but it cannot automatically explain why.

## Choose Data You Are Allowed to Use

A dataset is like a box of documents someone has handed to you. Before reading and publishing information from it, you need to know who supplied it and what conditions apply.

Check these points before downloading or loading anything:

| Check | Question to answer |
|---|---|
| Source | Who created or published the data? Is there an official source page? |
| Provenance | Where did the records come from, and how were they collected? |
| Licence | Does the licence permit the use, adaptation, and sharing planned for your project? |
| Attribution | Must the creator, paper, or repository be credited in a particular way? |
| Privacy | Does the data contain names, addresses, contact details, account IDs, or sensitive information? |
| Coverage | Which dates, regions, people, products, or events are included? |
| Definitions | Is there a data dictionary explaining the columns and codes? |
| Freshness | Is the data recent enough for the question, or is historical analysis the actual goal? |

A file being visible on the internet does not mean it is free of restrictions. Read the licence on the source page, follow its attribution terms, and do not publish private information simply because it appears in a file. For a public portfolio, prefer open data that has been deliberately released for reuse. If you use internal company data, obtain permission and remove or protect information that should not be shared.

## The Shared Dataset: UCI Online Retail

For this chapter, we use the Online Retail dataset from the UCI Machine Learning Repository:

- Source page: https://archive.ics.uci.edu/dataset/352/online%2Bretail
- Dataset citation: Chen, D. (2015). Online Retail. UCI Machine Learning Repository. DOI: https://doi.org/10.24432/C5BW33
- Licence shown by UCI: Creative Commons Attribution 4.0 International (CC BY 4.0).

UCI describes the data as transactions from a UK-based online retailer, covering the period from 1 December 2010 to 9 December 2011. Its variable listing includes:

| Source column | Meaning |
|---|---|
| InvoiceNo | Invoice identifier; a value beginning with C marks a cancellation |
| StockCode | Product code |
| Description | Product description |
| Quantity | Number of units on the invoice line |
| InvoiceDate | Date and time the transaction was generated |
| UnitPrice | Price per unit, recorded in pounds sterling |
| CustomerID | Customer identifier |
| Country | Customer's country |

This dataset is useful for practice because it contains transaction identifiers, product codes, quantities, prices, dates, and customer identifiers. It also includes cases that force us to think carefully about cancellations, negative quantities, and missing customer identifiers.

It has important limits. It is historical, it describes one retailer, it does not contain product costs or profit, and a transaction record is not proof that money was successfully settled. Do not use it to claim that a product was profitable or that a marketing campaign caused a change. The data does not contain those facts.

## Understand the Grain: What Does One Row Represent?

The **grain** of a dataset is what one row represents. Think of a printed receipt: one receipt can contain several product lines. The receipt is one invoice, but each line is a separate product entry.

For Online Retail, one row represents a product line associated with an invoice. It does not necessarily represent one complete invoice, one customer, or one unique product.

This distinction controls your SQL:

- COUNT(*) counts product-line rows.
- COUNT(DISTINCT InvoiceNo) counts distinct invoice identifiers.
- COUNT(DISTINCT CustomerID) counts distinct non-null customer identifiers.
- SUM(Quantity) adds units across the selected lines.
- SUM(Quantity * UnitPrice) calculates a line-value measure for the selected lines.

Do not assume that InvoiceNo plus StockCode is always unique. Check the actual file before choosing a unique key or removing repeated-looking rows. Two rows that look similar may be legitimate separate lines. Removing them without evidence changes the dataset.

A good first question is: "What does one row mean?" Write the answer in the project README before you start building totals.

## Prepare the File Before Importing

UCI provides the dataset as an Excel workbook. PostgreSQL's CSV import works with a CSV file, so first save a copy as CSV UTF-8 from a spreadsheet application. Keep the original downloaded workbook unchanged. Put the exported file at:

~~~text
C:/datasets/online_retail.csv
~~~

Before importing, inspect the CSV header. It should contain these eight columns in this order: InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country. The import command below maps the fields by position, so a different column order must be reflected in its column list.

Preserve identifier columns as text. An invoice or product code is an identifier, not a number for arithmetic. Customer identifiers should also remain text so their formatting is not changed by numeric conversion.

## Create a Raw Staging Table

A **staging table** is a temporary landing area for imported records. It is like an unpacking table where you place everything from a delivery before sorting it onto shelves. Keeping raw text first makes it easier to inspect unexpected values before converting them into typed columns.

Run this SQL in the project database:

~~~sql
CREATE SCHEMA IF NOT EXISTS sql_capstone;

CREATE TABLE sql_capstone.online_retail_raw (
    raw_row_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    invoice_no_text TEXT,
    stock_code_text TEXT,
    description_text TEXT,
    quantity_text TEXT,
    invoice_date_text TEXT,
    unit_price_text TEXT,
    customer_id_text TEXT,
    country_text TEXT
);
~~~

Then, in the psql terminal, run this client command on one line:

~~~psql
\copy sql_capstone.online_retail_raw (invoice_no_text, stock_code_text, description_text, quantity_text, invoice_date_text, unit_price_text, customer_id_text, country_text) FROM 'C:/datasets/online_retail.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')
~~~

The backslash command is a psql command, not ordinary SQL. It reads the file from the computer running psql and sends the rows to PostgreSQL. A server-side COPY command reads a file from the database server's filesystem instead. Use the client-side command for this local exercise.

If you run the import a second time, it appends another copy of the file. For a clean rerun in this practice database, empty the staging table first:

~~~sql
TRUNCATE TABLE sql_capstone.online_retail_raw RESTART IDENTITY;
~~~

Then run the import again. Do not truncate a shared or production table unless you own the data and have confirmed the consequences.

## Inspect Before Cleaning

First confirm that rows arrived:

~~~sql
SELECT
    COUNT(*) AS imported_rows,
    MIN(raw_row_id) AS first_staging_id,
    MAX(raw_row_id) AS last_staging_id
FROM sql_capstone.online_retail_raw;
~~~

Inspect a sample without assuming its values:

~~~sql
SELECT
    raw_row_id,
    invoice_no_text,
    stock_code_text,
    quantity_text,
    invoice_date_text,
    unit_price_text,
    customer_id_text,
    country_text
FROM sql_capstone.online_retail_raw
ORDER BY raw_row_id
LIMIT 20;
~~~

Check whether required-looking fields are blank:

~~~sql
SELECT
    COUNT(*) FILTER (
        WHERE NULLIF(BTRIM(invoice_no_text), '') IS NULL
    ) AS blank_invoice_numbers,
    COUNT(*) FILTER (
        WHERE NULLIF(BTRIM(stock_code_text), '') IS NULL
    ) AS blank_product_codes,
    COUNT(*) FILTER (
        WHERE NULLIF(BTRIM(quantity_text), '') IS NULL
    ) AS blank_quantities,
    COUNT(*) FILTER (
        WHERE NULLIF(BTRIM(invoice_date_text), '') IS NULL
    ) AS blank_dates,
    COUNT(*) FILTER (
        WHERE NULLIF(BTRIM(customer_id_text), '') IS NULL
    ) AS missing_customer_ids
FROM sql_capstone.online_retail_raw;
~~~

Check the actual text format of the dates and numbers. The date conversion format must match the file you exported. The sample conversion below uses day/month/year and a 24-hour time because the source is UK retail data. If your exported values use a different order or include seconds, change the format string after inspecting the values; never guess whether 04/05 means April 5 or May 4.

## Create a Typed Analysis Table

A **data type** tells PostgreSQL what kind of value a column stores. The cleaning step converts numeric-looking text into numbers and date text into a timestamp. Keep the original raw table so you can trace a questionable result back to the imported record.

~~~sql
CREATE TABLE sql_capstone.retail_lines (
    source_row_id BIGINT PRIMARY KEY,
    invoice_no TEXT NOT NULL,
    stock_code TEXT NOT NULL,
    description TEXT,
    quantity INTEGER NOT NULL,
    invoice_at TIMESTAMP NOT NULL,
    unit_price NUMERIC(12, 4) NOT NULL,
    customer_id TEXT,
    country TEXT
);
~~~

For rows that match the inspected source format, use an explicit conversion:

~~~sql
INSERT INTO sql_capstone.retail_lines (
    source_row_id,
    invoice_no,
    stock_code,
    description,
    quantity,
    invoice_at,
    unit_price,
    customer_id,
    country
)
SELECT
    raw_row_id,
    BTRIM(invoice_no_text),
    BTRIM(stock_code_text),
    NULLIF(BTRIM(description_text), ''),
    BTRIM(quantity_text)::INTEGER,
    TO_DATE(
        SPLIT_PART(BTRIM(invoice_date_text), ' ', 1),
        'DD/MM/YYYY'
    ) + SPLIT_PART(BTRIM(invoice_date_text), ' ', 2)::TIME,
    BTRIM(unit_price_text)::NUMERIC(12, 4),
    NULLIF(BTRIM(customer_id_text), ''),
    NULLIF(BTRIM(country_text), '')
FROM sql_capstone.online_retail_raw
WHERE NULLIF(BTRIM(invoice_no_text), '') IS NOT NULL
  AND NULLIF(BTRIM(stock_code_text), '') IS NOT NULL
  AND BTRIM(quantity_text) ~ '^[+-]?[0-9]+$'
  AND BTRIM(unit_price_text) ~ '^[+-]?[0-9]+([.][0-9]+)?$'
  AND NULLIF(BTRIM(invoice_date_text), '') IS NOT NULL;
~~~

This conversion is deliberately tied to the date format you inspected. It parses the date as DD/MM/YYYY and the time as TIME, then combines them into a timestamp without time zone. The source supplies a date and clock time but no timezone, so this preserves the recorded wall-clock value instead of silently applying the PostgreSQL session's timezone. It is not a universal parser for every CSV export. If the insert reports a date- or time-conversion error, stop and inspect the raw strings. Adjust the parsing to match the actual file, then rerun the insert into an empty analysis table. Do not change the original raw values merely to make an error disappear.

The WHERE conditions protect the integer and numeric casts from blank or non-numeric strings. They also prevent rows with missing invoice identifiers, product codes, or dates from entering this first analysis table. The raw table retains those rows for review. A production-quality pipeline would add a rejected-rows table with a documented reason for every excluded record.

Confirm the typed table:

~~~sql
SELECT
    COUNT(*) AS typed_rows,
    COUNT(DISTINCT invoice_no) AS invoice_identifiers,
    COUNT(DISTINCT customer_id) AS known_customers,
    MIN(invoice_at) AS first_timestamp,
    MAX(invoice_at) AS last_timestamp
FROM sql_capstone.retail_lines;
~~~

Compare raw and typed row counts. A difference is not automatically a failure, but you must explain it. Rows may have failed the explicit conversion rules, or the file may have been imported more than once. Investigate rather than silently accepting the difference.

## Make Business Rules Explicit

Cleaning does not mean deleting every unusual value. Some unusual records describe real business events.

For this dataset, the source explains that invoice identifiers beginning with C mark cancellations. Negative quantities may also signal returns or corrections. Missing customer IDs mean some records cannot be assigned to a known customer. These records should be described and counted, not casually erased.

For the first sales analysis in the next lesson, we will define a **positive sales line** as a row whose invoice identifier does not begin with C, whose quantity is greater than zero, and whose unit price is greater than zero. This is a chosen analytical rule, not a statement that every excluded row is invalid. A cancellation and a return diagnostic will be analysed separately.

Also record the currency. The unit price is stated in pounds sterling. Do not combine it with rupee or dollar amounts without a documented currency conversion and an exchange-rate date.

## Keep a Reproducible Project Record

Another learner should be able to understand which file you used and how it entered PostgreSQL. Record:

- Dataset title, original source URL, creator or repository, licence, and required citation.
- Download date and the exact filename you used.
- The date range and row grain described by the source.
- The CSV export settings, column order, and date-format interpretation.
- The import command and table names.
- The raw row count and typed row count.
- The rules used to exclude records from the first analysis table.
- Known limitations, including missing identifiers and historical coverage.

Do not put the dataset file, private credentials, or personal information into a public Git repository unless the licence and privacy review explicitly allow it. A source link, schema script, queries, and a small synthetic test fixture are often sufficient for another person to reproduce the project.

## A Second Example: Choosing a Dataset for a Different Question

Suppose you want to study bus reliability. A dataset containing only route names and monthly passenger totals cannot answer "How often was a bus more than ten minutes late?" It does not contain scheduled arrival time or actual arrival time.

A timetable dataset may answer which routes were planned to operate, but not whether they operated on time. For reliability, you need records at a suitable grain, such as one row per scheduled trip or stop event, with a route identifier, planned time, observed time, and a defined service date.

The lesson is general: write the question first, list the fields required, then reject a dataset that lacks the necessary evidence. Do not force an unrelated dataset to answer a question it cannot support.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Choosing a dataset because it is large | Size does not make it relevant or trustworthy | Start with a specific question |
| Treating a public download as licence-free | Reuse may have conditions | Read and record the licence |
| Treating every row as one order | One order can contain several product lines | State the dataset grain |
| Converting identifiers to numbers | Leading zeros or letter codes may be lost | Keep identifiers as text |
| Importing directly into a narrow typed table | One unexpected value can stop the whole load | Land the file in a raw text table first |
| Guessing the date format | Month and day can be reversed | Inspect actual strings and use an explicit format |
| Deleting all negative quantities | Returns or corrections may be meaningful | Keep and classify unusual records |
| Removing duplicate-looking rows automatically | Similar lines may be legitimate | Investigate the grain and source key |
| Calling positive line value profit | The dataset has no cost field | Name the measure accurately |
| Publishing customer-level records | A public dataset can still have privacy considerations | Share aggregate results and follow the licence |

## Practical Exercise

Complete the following tasks before reading the answer guidance:

1. Open the UCI Online Retail source page and record the dataset title, citation, licence, stated coverage, and eight listed columns.
2. In your own words, define what one row represents.
3. Write five business questions that the available fields can answer.
4. Write two questions that the dataset cannot answer and identify the missing fields.
5. Export the workbook to a CSV UTF-8 file at C:/datasets/online_retail.csv.
6. Create the raw staging table and import the file with psql.
7. Record the raw row count, first and last invoice dates, and missing customer-ID count.
8. Inspect several raw date strings and confirm their format before creating the typed table.
9. Create the typed table and compare its row count with the raw table.
10. Explain why a cancellation or negative quantity should be retained for inspection rather than deleted immediately.

### Answer Guidance

A good answer identifies the official UCI source and its CC BY 4.0 licence, includes the UCI dataset citation, and records the source's stated date coverage. The grain is one product line associated with an invoice, not one customer or one whole invoice. A useful question can be answered from the invoice, product, quantity, date, price, customer, or country fields. A question about profit cannot be answered because product costs are absent; a question about advertising impact cannot be answered because campaign exposure is absent.

The raw table should keep source values as text and assign a staging row identifier. The typed table should use text for identifiers, an integer for quantity, a timestamp for invoice time, and a numeric type for unit price. The raw and typed counts may differ, but every excluded row should be explainable. The date template must match the actual exported text, not a guessed locale.

## Knowledge Check

1. What is the grain of a dataset?
2. Why should you define questions before choosing a dataset?
3. Why is a public download not automatically free to republish?
4. What does one row in Online Retail represent?
5. Why should InvoiceNo and StockCode be stored as text?
6. What is a staging table?
7. Why should the raw imported data be preserved?
8. Why is an explicit date format important?
9. Why should cancellation and negative-quantity records be inspected separately?
10. What information belongs in a reproducible source record?

### Check Your Understanding

1. The meaning of one row: the unit or event represented by each record.
2. The questions determine which fields, grain, time range, and data source are required.
3. The source's licence and attribution conditions still apply, and privacy obligations may remain.
4. One product line associated with an invoice.
5. They are identifiers, may contain letters, and should not be used for arithmetic.
6. A landing table that holds imported values for inspection before conversion and cleaning.
7. It allows investigation and reprocessing without losing the original imported values.
8. A string such as 04/05/2011 can be interpreted in different day/month orders.
9. They can represent cancellations, returns, or corrections rather than ordinary positive sales.
10. Source URL, citation, licence, download date, coverage, grain, file details, import settings, row counts, and cleaning rules.

## Summary

A strong SQL capstone starts with a question and a dataset that is permitted and suitable for answering it. Check the source, licence, privacy, coverage, fields, and row grain. Preserve identifiers as text, inspect the CSV before loading, and use a raw staging table to keep the original values. Convert into a typed analysis table only after checking the data formats. Keep cancellations, returns, missing values, and unusual rows visible until you understand what they mean. Record the source and every important preparation decision so the work can be reproduced.

## Key Terminology

| Term | Meaning |
|---|---|
| Capstone | A project that combines skills learned across a course |
| Grain | What one row in a dataset represents |
| Provenance | The history and source of data |
| Licence | Rules that state how a dataset may be used or shared |
| Attribution | Credit given to the source or creator |
| Data dictionary | A description of columns, values, and meanings |
| Staging table | A landing table used before final data conversion |
| Raw data | Imported values preserved close to their source form |
| Typed table | A table whose columns use appropriate database data types |
| Data quality | How complete, valid, consistent, and suitable data is |
| Reproducibility | The ability for another person to repeat the same process |
| Cancellation | A transaction event marked as cancelled in the source |
| Analysis rule | A documented condition that defines which records contribute to a measure |

## Further Reading

- [UCI Machine Learning Repository: Online Retail](https://archive.ics.uci.edu/dataset/352/online%2Bretail)
- [PostgreSQL Documentation: COPY](https://www.postgresql.org/docs/current/sql-copy.html)
- [PostgreSQL Documentation: psql and client-side copy](https://www.postgresql.org/docs/current/app-psql.html)
- [PostgreSQL Documentation: Data Types](https://www.postgresql.org/docs/current/datatype.html)
- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Creative Commons: Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
