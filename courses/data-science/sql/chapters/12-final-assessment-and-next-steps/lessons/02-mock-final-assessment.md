---
lesson_id: SQL-CH12-L02
title: "Mock Final Assessment"
chapter_id: SQL-CH12
course_id: SQL
status: completed
difficulty: "advanced"
estimated_minutes: 120
order: 2
tags: "sql,postgresql,mock-exam,assessment,query-writing,answer-key"
---

# Mock Final Assessment

## Why This Lesson Matters

The previous lesson asked you to review your skills chapter by chapter. This lesson checks whether you can use those skills together under assessment conditions.

A **mock final assessment** is a practice examination that resembles a final test but is used for learning before a formal assessment. Think of it as a practice match before a tournament: it reveals where your preparation is strong and where you need more work.

This paper covers the whole SQL course, from tables and SELECT statements to transactions, analytical SQL, application safety, and the capstone. It includes objective questions, short explanations, and practical SQL tasks. Complete the questions before opening the answer guidance.

## Learning Objectives

By the end of this lesson, you should be able to:

- Attempt a balanced assessment covering all twelve chapters.
- Interpret SQL questions and choose an appropriate query pattern.
- Write multi-table, aggregate, CTE, window, and transaction statements.
- Explain database design, index, application-security, and reporting decisions.
- Mark your own work consistently using a published rubric.
- Turn mistakes into specific revision tasks.

## Prerequisites

Complete the course-wide self-assessment in Lesson 1. You should have access to PostgreSQL for the practical section. The first two parts can be attempted without a database, but the practical section should be executed when possible.

## Examination Instructions

| Item | Details |
|---|---|
| Total marks | 100 |
| Suggested time | 120 minutes |
| Part A | 24 multiple-choice questions, 2 marks each = 48 |
| Part B | 4 short-response questions, 3 marks each = 12 |
| Part C | 4 practical SQL tasks, 10 marks each = 40 |
| Allowed resources | Closed notes for the first attempt; PostgreSQL for Part C |
| Recommended pass target | 70 marks, with no unsafe transaction or application-security response left uncorrected |

The 70-mark target is a practice benchmark for this course, not an accredited certification or a guarantee of job readiness. A learner can reach 70 while still having a serious weakness in one topic. Review each section and the safety-related questions separately.

Do not read the answer guidance until you have attempted all three parts. If you cannot execute SQL during the first attempt, write the query on paper and mark the database execution evidence as not yet checked.

## Part A — Multiple Choice

Choose one best answer for each question. Each correct answer is worth 2 marks.

### Question 1 — Database foundations

Which statement best describes the relationship between SQL and a DBMS?

A. SQL is the physical storage device used by every database.

B. A DBMS is software that manages databases; SQL is a language used to define, query, and modify data in systems that support it.

C. SQL and a DBMS are two names for the same programming language.

D. A DBMS is only a spreadsheet with more rows.

### Question 2 — Selecting and filtering

You need the name and price columns from products, but only for products priced above 500. Which clause filters rows?

A. SELECT

B. WHERE

C. ORDER BY

D. GROUP BY

### Question 3 — NULL

Which condition correctly finds rows where customer_id is missing?

A. customer_id = NULL

B. customer_id <> NULL

C. customer_id IS NULL

D. customer_id = 'NULL'

### Question 4 — INNER JOIN

What does an INNER JOIN return when a row in the left table has no matching row in the right table?

A. The left row with NULLs for the right table.

B. The unmatched left row is excluded from the result.

C. The query always returns an error.

D. The row is returned twice.

### Question 5 — LEFT JOIN and counting

You LEFT JOIN customers to orders and want to count only matching orders. Which expression is normally appropriate?

A. COUNT(*)

B. COUNT(o.order_id)

C. COUNT(c.customer_id)

D. SUM(o.order_id)

### Question 6 — WHERE and HAVING

Which clause filters groups after aggregation?

A. WHERE

B. ORDER BY

C. HAVING

D. LIMIT

### Question 7 — NOT IN and NULL

A subquery used by NOT IN returns at least one NULL value. What is the important risk?

A. PostgreSQL deletes the NULL value automatically.

B. The condition can evaluate to UNKNOWN and unexpectedly return no rows.

C. The query becomes a LEFT JOIN.

D. The subquery is converted into a table constraint.

### Question 8 — EXISTS

When is EXISTS a natural choice?

A. When you need to test whether at least one related row exists.

B. When you need to sort the output alphabetically.

C. When you need to convert text to a date.

D. When you need to commit a transaction.

### Question 9 — Transactions

What does ROLLBACK do to changes made in the current uncommitted transaction?

A. It permanently saves all changes.

B. It reverses the transaction's uncommitted changes.

C. It deletes the database.

D. It changes a primary key into a foreign key.

### Question 10 — Keys

What is the main purpose of a foreign key?

A. To make every query use an index scan.

B. To enforce a relationship by requiring referenced values to exist in the related key.

C. To encrypt a column.

D. To sort records automatically.

### Question 11 — Constraints

Which constraint is best suited to prevent a product price from being negative?

A. CHECK

B. ORDER BY

C. LIMIT

D. DISTINCT

### Question 12 — Views

What is an ordinary PostgreSQL view primarily?

A. A named query that can be used like a table in queries.

B. A separate copy of every source row that is refreshed automatically.

C. A database backup.

D. A type of foreign key.

### Question 13 — Indexes

Which statement about indexes is most accurate?

A. Every index makes every query faster.

B. Indexes can speed up suitable reads but require storage and add work to data changes.

C. An index guarantees that PostgreSQL will never perform a sequential scan.

D. An index removes duplicate rows from a table.

### Question 14 — Query plans

Which command actually executes a statement while reporting its plan and measured runtime information?

A. EXPLAIN

B. EXPLAIN ANALYZE

C. DESCRIBE ONLY

D. SHOW INDEXES

### Question 15 — Window functions

What is a key difference between a window function and GROUP BY aggregation?

A. A window function can calculate across related rows while retaining the individual result rows.

B. A window function always deletes duplicate rows.

C. GROUP BY always returns every original row.

D. Window functions cannot use ORDER BY.

### Question 16 — Date ranges

For a timestamp column, why is a half-open range often preferred for a calendar day?

A. It avoids needing an index.

B. It includes the start and excludes the next period's start, avoiding fragile end-of-day precision.

C. It converts all timestamps to text.

D. It ignores the time portion.

### Question 17 — Cohort retention

In a standard cohort-retention report, what is normally the denominator for each cohort's retention percentage?

A. The number of events in that month.

B. The number of users active in the previous month.

C. The original number of users in that cohort.

D. The number of rows in the entire database.

### Question 18 — Funnels

A four-stage funnel is intended to measure users who complete stages A, B, C, and D in that order. What must the query consider?

A. Only whether each event exists somewhere in the table.

B. The event order and the defined time window between qualifying stages.

C. The alphabetic order of event names.

D. The number of database indexes.

### Question 19 — SQL injection

How should an application pass a user-supplied value into a SQL statement?

A. Concatenate the value directly into the SQL string.

B. Use a parameterised query and pass the value separately.

C. Remove all spaces and then concatenate it.

D. Convert the value to uppercase.

### Question 20 — Dynamic identifiers

An application needs to choose a sort column from a user request. Which approach is safest?

A. Bind the column name as though it were an ordinary value parameter.

B. Insert any supplied text into ORDER BY.

C. Map an allowed request value to a fixed, allow-listed SQL identifier.

D. Remove punctuation and trust the remaining text.

### Question 21 — Keyset pagination

What does a keyset pagination cursor normally contain?

A. The last row's values for the ordering columns, including a unique tie-breaker.

B. The database password.

C. The total number of rows in every table.

D. Only the first row's display label.

### Question 22 — Dataset grain

A retail dataset has one row per invoice product line. What does COUNT(*) count?

A. Distinct customers.

B. Distinct invoices.

C. Product-line rows.

D. Product categories.

### Question 23 — Validation

You calculate monthly totals and want to check them. Which validation is strongest?

A. Change the result until it looks reasonable.

B. Compare the monthly sum with an independently written total over the same filtered rows and explain any difference.

C. Remove every row that creates an unexpected value.

D. Assume the query is right because PostgreSQL executed it.

### Question 24 — Interpretation

A historical dataset shows that two measures rose during the same months. What can you safely conclude from this fact alone?

A. One measure caused the other to rise.

B. The relationship will continue next year.

C. The measures rose together in the observed data; the result alone does not prove causation.

D. The dataset contains every factor that influenced both measures.

## Part B — Short Responses

Answer each question in approximately 3–6 sentences. Each question is worth 3 marks.

### Question 25 — Safe data modification

Describe a safe process for updating several customer records. Include a preview, a transaction, verification, and the decision to commit or roll back.

### Question 26 — Table design and normalisation

A single table stores order_id, customer_name, customer_phone, product_name, quantity, and unit_price on every product line. Explain why this design can cause update problems and outline a more suitable set of related tables.

### Question 27 — Application queries and ORM trade-offs

Explain why an application should bind query values instead of concatenating user input. Then give one situation where an ORM is useful and one situation where a carefully written SQL query may be clearer or more suitable.

### Question 28 — Indexes and performance

A developer adds five indexes to a table because one report is slow. Explain why that is not a reliable tuning strategy. Name two things you would inspect before deciding which index, if any, should remain.

## Part C — Practical SQL Tasks

Use PostgreSQL. The tasks share a small teaching schema. Run the setup once in a disposable practice database. The table names end in _exam to make their purpose clear.

### Setup — Create and Load the Practice Tables

~~~sql
CREATE SCHEMA IF NOT EXISTS sql_final_exam;

DROP TABLE IF EXISTS sql_final_exam.order_items_exam;
DROP TABLE IF EXISTS sql_final_exam.orders_exam;
DROP TABLE IF EXISTS sql_final_exam.products_exam;
DROP TABLE IF EXISTS sql_final_exam.customers_exam;

CREATE TABLE sql_final_exam.customers_exam (
    customer_id INTEGER PRIMARY KEY,
    customer_name TEXT NOT NULL,
    country TEXT NOT NULL
);

CREATE TABLE sql_final_exam.products_exam (
    product_id INTEGER PRIMARY KEY,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0)
);

CREATE TABLE sql_final_exam.orders_exam (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL
        REFERENCES sql_final_exam.customers_exam (customer_id),
    ordered_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL
        CHECK (status IN ('completed', 'pending', 'cancelled'))
);

CREATE TABLE sql_final_exam.order_items_exam (
    order_item_id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL
        REFERENCES sql_final_exam.orders_exam (order_id),
    product_id INTEGER NOT NULL
        REFERENCES sql_final_exam.products_exam (product_id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0)
);

INSERT INTO sql_final_exam.customers_exam
    (customer_id, customer_name, country)
VALUES
    (1, 'Asha', 'India'),
    (2, 'Bilal', 'India'),
    (3, 'Chen', 'United Kingdom'),
    (4, 'Daria', 'India');

INSERT INTO sql_final_exam.products_exam
    (product_id, product_name, category, unit_price)
VALUES
    (10, 'Blue Pen', 'Stationery', 10.00),
    (20, 'Notebook', 'Stationery', 40.00),
    (30, 'Canvas Bag', 'Accessories', 100.00);

INSERT INTO sql_final_exam.orders_exam
    (order_id, customer_id, ordered_at, status)
VALUES
    (100, 1, TIMESTAMPTZ '2026-01-04 10:00:00+05:30', 'completed'),
    (101, 1, TIMESTAMPTZ '2026-02-02 11:00:00+05:30', 'completed'),
    (102, 2, TIMESTAMPTZ '2026-02-05 12:00:00+05:30', 'pending'),
    (103, 3, TIMESTAMPTZ '2026-02-20 13:00:00+05:30', 'cancelled');

INSERT INTO sql_final_exam.order_items_exam
    (order_item_id, order_id, product_id, quantity, unit_price)
VALUES
    (1, 100, 10, 2, 10.00),
    (2, 100, 20, 1, 40.00),
    (3, 101, 30, 1, 100.00),
    (4, 102, 10, 5, 10.00),
    (5, 103, 20, 2, 40.00);
~~~

The setup is deliberately small and deterministic. One customer has no orders, one has only a pending order, and one has only a cancelled order. These differences help test whether your joins and filters preserve the intended customer population.

### Question 29 — Customer order summary

Write a query that returns every customer, including customers with no completed orders. Show:

- customer ID and name;
- number of completed orders;
- total value of completed order lines.

Use only orders whose status is completed. A customer's count and total should be zero when they have no completed orders. Return one row per customer.

**Marks (10):** correct LEFT JOIN and filter placement (3); correct distinct order count (2); correct line-value sum and zero handling (3); correct grouping and output grain (2).

### Question 30 — Average order value with a CTE

Calculate the average completed order value. First calculate one total per completed order, then calculate the average of those order totals. Return the number of completed orders and the average value to two decimal places.

Do not average individual product-line values. The unit of the average is one order.

**Marks (10):** correct completed-order filter (2); one row per order in the CTE (3); correct outer average and count (3); appropriate numeric rounding and explanation of grain (2).

### Question 31 — Rank products by completed sales value

Write a query that ranks products by total completed sales-line value, highest first. Include product ID, product name, total value, and rank. Use a window function. The output should include every product that has at least one completed sales line.

**Marks (10):** correct joins and completed filter (3); correct grouped product total (3); correct ranking window (2); meaningful ordering and output (2).

### Question 32 — Make and verify a change safely

Create and load this disposable stock table:

~~~sql
DROP TABLE IF EXISTS sql_final_exam.stock_exam;

CREATE TABLE sql_final_exam.stock_exam (
    product_id INTEGER PRIMARY KEY,
    units_in_stock INTEGER NOT NULL CHECK (units_in_stock >= 0)
);

INSERT INTO sql_final_exam.stock_exam (product_id, units_in_stock)
VALUES (10, 8), (20, 3);
~~~

Write a transaction that reduces product 10's stock by 2 only when at least 2 units are available. Return the updated row, inspect the value inside the transaction, then roll back. Finally, run a SELECT after rollback and confirm that the original stock value remains 8.

**Marks (10):** transaction boundaries (2); safe predicate and update (3); RETURNING or in-transaction verification (2); rollback (1); correct explanation of the final value (2).

## Stop Here Before Reading the Answer Guidance

Complete Parts A, B, and C. Record your time and any question you could not answer. Do not award yourself marks for a query that you copied without understanding.

## Answer Guidance and Marking Key

### Part A — Multiple-Choice Answers

| Question | Answer | Explanation |
|---:|:---:|---|
| 1 | B | A DBMS manages databases; SQL is a language used to work with data in a supporting DBMS. |
| 2 | B | WHERE filters rows before grouping and final output. |
| 3 | C | NULL is tested with IS NULL, not ordinary equality. |
| 4 | B | INNER JOIN returns matching combinations only. |
| 5 | B | COUNT(o.order_id) counts non-null matching order IDs and returns zero for an unmatched customer group. |
| 6 | C | HAVING filters groups after aggregation. |
| 7 | B | NULL in a NOT IN list can make comparisons UNKNOWN. NOT EXISTS is often clearer for anti-join logic. |
| 8 | A | EXISTS tests whether the subquery returns at least one row. |
| 9 | B | ROLLBACK undoes uncommitted work in the current transaction. |
| 10 | B | A foreign key enforces a valid reference to a key in another table. |
| 11 | A | CHECK can enforce a rule such as unit_price >= 0. |
| 12 | A | An ordinary view stores a query definition; it does not ordinarily store a separate copy of the query result. |
| 13 | B | Indexes have read benefits for suitable plans but consume space and add write and maintenance costs. |
| 14 | B | EXPLAIN ANALYZE executes the statement and reports measured plan information. |
| 15 | A | Window calculations preserve individual result rows while evaluating across a related set of rows. |
| 16 | B | A half-open range includes the start and excludes the next period's boundary. |
| 17 | C | Standard retention uses the original cohort size as its denominator. |
| 18 | B | A funnel must respect ordered stages and the stated conversion window. |
| 19 | B | Bound parameters keep values separate from SQL statement structure. |
| 20 | C | SQL identifiers are not ordinary bound values; choose from a strict allow-list and compose safely. |
| 21 | A | The cursor carries the last row's ordering values and a tie-breaker that defines a stable continuation point. |
| 22 | C | COUNT(*) counts rows, and each row represents one product line in this example. |
| 23 | B | A matching independent calculation provides evidence that the result follows the same definition. |
| 24 | C | Co-movement in observed data does not, by itself, establish cause. |

### Part B — Short-Response Marking Guide

**Question 25 — Safe data modification (3 marks)**

Award up to one mark for each element:

- Preview the target rows with a SELECT using the intended WHERE condition and verify the expected row count.
- Start a transaction, perform the UPDATE with a narrow predicate, and use RETURNING or a follow-up SELECT to inspect the changed rows.
- Commit only after the result is correct; otherwise roll back. The transaction should remain short and should not include time spent waiting for a user.

A strong answer also mentions a backup or tested recovery process for high-impact changes and using a least-privilege database role.

**Question 26 — Table design and normalisation (3 marks)**

Award up to one mark for each element:

- Repeating customer and product details on every order line can create update, insert, and deletion anomalies.
- Separate customers, orders, products, and order_items according to their natural row grain.
- Use primary keys and foreign keys to connect the tables; keep quantity and the agreed line-price snapshot on the order item when that value represents the price at the time of purchase.

**Question 27 — Application queries and ORM trade-offs (3 marks)**

Award up to one mark for each element:

- Bind data values separately so user input cannot change the SQL statement's structure.
- Identify a suitable ORM use, such as routine CRUD operations over mapped application entities.
- Identify a suitable handwritten SQL use, such as a complex report, window query, or carefully tuned query where explicit SQL makes the intended operation clearer.

A complete answer should distinguish bound values from identifiers such as dynamic column names, which require a safe allow-list or identifier-composition mechanism.

**Question 28 — Indexes and performance (3 marks)**

Award up to one mark for each element:

- Indexes consume storage and add write and maintenance cost; they are not automatically useful for every query.
- Inspect the actual query, filters, joins, sort, data distribution, and EXPLAIN or EXPLAIN ANALYZE plan.
- Compare candidate indexes against the workload and check whether the plan and measured performance improve.

Suitable evidence includes estimated versus actual rows, scan types, join strategy, buffer activity, and the index's use across read and write operations. A sequential scan can be correct for a query that reads a large share of a table.

### Part C — Practical Solutions

**Question 29 — One row per customer**

One correct solution is:

~~~sql
SELECT
    c.customer_id,
    c.customer_name,
    COUNT(DISTINCT o.order_id) AS completed_order_count,
    COALESCE(
        SUM(oi.quantity * oi.unit_price),
        0
    ) AS completed_line_value
FROM sql_final_exam.customers_exam AS c
LEFT JOIN sql_final_exam.orders_exam AS o
    ON o.customer_id = c.customer_id
   AND o.status = 'completed'
LEFT JOIN sql_final_exam.order_items_exam AS oi
    ON oi.order_id = o.order_id
GROUP BY
    c.customer_id,
    c.customer_name
ORDER BY
    c.customer_id;
~~~

Expected rows:

| Customer | Completed orders | Completed line value |
|---|---:|---:|
| Asha | 2 | 160.00 |
| Bilal | 0 | 0 |
| Chen | 0 | 0 |
| Daria | 0 | 0 |

The status filter is in the JOIN condition. Placing o.status = 'completed' in the WHERE clause would remove customers without completed orders and defeat the purpose of the LEFT JOIN. COUNT(DISTINCT o.order_id) protects the order count from being repeated once for each product line. The SUM is a line-value total; it does not include taxes or shipping.

**Question 30 — Average order value**

One correct solution is:

~~~sql
WITH completed_order_totals AS (
    SELECT
        o.order_id,
        SUM(oi.quantity * oi.unit_price) AS order_value
    FROM sql_final_exam.orders_exam AS o
    JOIN sql_final_exam.order_items_exam AS oi
        ON oi.order_id = o.order_id
    WHERE o.status = 'completed'
    GROUP BY o.order_id
)
SELECT
    COUNT(*) AS completed_order_count,
    ROUND(AVG(order_value), 2) AS average_order_value
FROM completed_order_totals;
~~~

Expected result:

| completed_order_count | average_order_value |
|---:|---:|
| 2 | 80.00 |

Order 100 totals 60.00 and order 101 totals 100.00. The average is (60 + 100) / 2 = 80.00. The CTE has one row per completed order, so AVG calculates an order-level average rather than a product-line average.

**Question 31 — Rank products**

One correct solution is:

~~~sql
WITH product_sales AS (
    SELECT
        p.product_id,
        p.product_name,
        SUM(oi.quantity * oi.unit_price) AS total_value
    FROM sql_final_exam.products_exam AS p
    JOIN sql_final_exam.order_items_exam AS oi
        ON oi.product_id = p.product_id
    JOIN sql_final_exam.orders_exam AS o
        ON o.order_id = oi.order_id
    WHERE o.status = 'completed'
    GROUP BY
        p.product_id,
        p.product_name
)
SELECT
    product_id,
    product_name,
    ROUND(total_value, 2) AS total_value,
    RANK() OVER (
        ORDER BY total_value DESC
    ) AS value_rank
FROM product_sales
ORDER BY value_rank, product_id;
~~~

Expected ranking:

| Product | Total completed line value | Rank |
|---|---:|---:|
| Canvas Bag | 100.00 | 1 |
| Notebook | 40.00 | 2 |
| Blue Pen | 20.00 | 3 |

Pending and cancelled orders are excluded. The window function ranks the grouped product totals; it does not replace the GROUP BY that first calculates one total per product.

**Question 32 — Safe transaction**

One correct solution is:

~~~sql
BEGIN;

UPDATE sql_final_exam.stock_exam
SET units_in_stock = units_in_stock - 2
WHERE product_id = 10
  AND units_in_stock >= 2
RETURNING product_id, units_in_stock;

SELECT product_id, units_in_stock
FROM sql_final_exam.stock_exam
WHERE product_id = 10;

ROLLBACK;

SELECT product_id, units_in_stock
FROM sql_final_exam.stock_exam
WHERE product_id = 10;
~~~

Inside the transaction, the updated value is 6. After ROLLBACK, the final SELECT returns 8 because the change was not committed. The predicate units_in_stock >= 2 prevents the update from making stock negative. For a real application, the program should also check whether exactly one expected row was changed and handle the no-match case.

### Marking the Practical Queries

Equivalent SQL is acceptable when it returns the required result and follows the same safety and grain rules. Do not require the exact aliases or formatting in the sample solution. Deduct marks when a query gets a plausible number for the wrong reason, such as losing customers from a LEFT JOIN or calculating an average over product lines instead of orders.

## Interpret Your Score

| Score | Practice interpretation | Recommended action |
|---:|---|---|
| 90–100 | Strong course-level performance | Review any missed questions, then extend the capstone |
| 80–89 | Good working understanding | Practise the weaker chapter outcomes and repeat missed tasks |
| 70–79 | Developing competency | Identify repeated error patterns and complete targeted revision |
| 50–69 | Important gaps remain | Revisit the relevant chapters and repeat practical tasks |
| 0–49 | Rebuild the foundations before progressing | Return to Chapters 1–4, then continue in order with guided exercises |

These bands are a study guide, not a formal grade or employment guarantee. Also inspect the question groups: a score of 85 does not compensate for an unsafe transaction answer or an application query vulnerable to injection.

A useful review records:

- The question number and topic.
- The incorrect choice or failed query.
- Why the answer was wrong.
- Which lesson explains the skill.
- A new practice task.
- The date and result of a second attempt.

## Common Mistakes

| Mistake | Why it affects the result | Better habit |
|---|---|---|
| Reading the answer key before attempting questions | You measure recognition instead of recall | Attempt first and mark honestly |
| Guessing a query's result without checking grain | A plausible total may count the wrong thing | State what one row represents at every stage |
| Using COUNT(*) after an outer join without checking matches | Unmatched rows can be counted as one result row | Count a non-null key from the matching table |
| Filtering the right table in WHERE after a LEFT JOIN | Preserved rows may disappear | Place match restrictions in ON when preserving the left side |
| Averaging detail rows instead of order totals | The result weights orders with more lines differently | Aggregate at the intended unit first |
| Using ROLLBACK after committing | A committed transaction is no longer undone by that rollback | Verify before COMMIT |
| Treating EXPLAIN ANALYZE as a harmless estimate | It executes the statement | Use care with data-changing statements |
| Adding indexes without a workload | Write cost and storage can increase without a useful read benefit | Measure candidate changes |
| Concatenating user input into SQL | It can allow input to alter the statement | Bind values and allow-list identifiers |
| Treating the mock score as certification | It is a learning diagnostic | Keep evidence and repeat weak tasks |

## Practical Exercise

Use the exam as a repeatable learning cycle:

1. Complete all 32 questions without opening the answer key.
2. Record your total time and marks in each part.
3. Run the Part C setup and four tasks in PostgreSQL.
4. Compare your results with the sample output.
5. Mark each missed answer and write the reason it was missed.
6. Choose three weak outcomes from the course's chapter map.
7. Revisit the matching lessons and write a new, slightly different query.
8. Retake only the missed question types after revision.
9. Compare the second attempt with the first.
10. Save both attempts in your SQL learning portfolio.

### Answer Guidance

The answer key above gives the expected objective answers, acceptable concepts for short responses, complete SQL solutions, and expected results for the practical dataset. Alternative solutions can earn full credit if they preserve the required result grain, metric definitions, filtering rules, and transaction behaviour.

For the practical section, the most important checks are: every customer appears in Question 29; only completed orders contribute to totals; Question 30 calculates one total per order before averaging; Question 31 ranks product-level totals after grouping; and Question 32 returns stock to 8 after rollback.

## Knowledge Check

1. How many marks is the mock assessment worth?
2. Why does the paper include objective, written, and practical questions?
3. Why must you attempt the paper before reading the answer key?
4. What result grain is required in Question 29?
5. Why is the status filter part of the LEFT JOIN condition in Question 29?
6. What does the CTE represent in Question 30?
7. Why is RANK applied after grouping in Question 31?
8. What stock value should appear inside the Question 32 transaction?
9. What stock value should appear after rollback?
10. Why is a score alone not enough to decide whether you are ready to use SQL safely?

### Check Your Understanding

1. 100 marks.
2. They test recall, explanation, and the ability to write and verify SQL.
3. The attempt measures what you can retrieve and apply independently.
4. One row per customer.
5. It keeps customers with no completed orders in the LEFT JOIN result.
6. One row per completed order with its calculated line-value total.
7. Product totals must exist before they can be ranked against each other.
8. 6.
9. 8.
10. A total can hide a critical weakness in transactions, data safety, or application security.

## Summary

The mock assessment brings together the course's core SQL skills. It checks database foundations, filtering, joins, aggregation, subqueries, data changes, schema design, views, indexes, analytical queries, application safety, capstone reasoning, and final learning decisions. Attempt the paper before reading the solutions. Check not only whether a query returns the expected number, but also whether it uses the correct row grain and rules. Use mistakes to choose focused revision tasks; a practice score is useful only when it changes what you practise next.

## Key Terminology

| Term | Meaning |
|---|---|
| Mock final assessment | Practice examination covering the course outcomes |
| Marking rubric | Published rules for awarding marks |
| Objective question | Question with a defined correct option or answer |
| Practical task | Exercise requiring a query, program, or database operation |
| Result grain | What one row in a query result represents |
| Answer guidance | Explanations and sample solutions used to review an attempt |
| Diagnostic score | A result used to identify strengths and gaps |
| Revision task | A focused activity that addresses a specific mistake |
| LEFT JOIN preservation | Keeping all rows from the left input even when no match exists |
| Order-level average | Average calculated after reducing detail rows to one result per order |

## Further Reading

- [PostgreSQL Documentation: SELECT](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL Documentation: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
- [PostgreSQL Documentation: Window Functions](https://www.postgresql.org/docs/current/tutorial-window.html)
- The SQL course chapters 1–11 and the learner's capstone portfolio.
