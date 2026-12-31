---
lesson_id: SQL-CH22-L03
chapter_id: SQL-CH22
course_id: SQL
title: "Testing SQL Queries and Data Transformations"
status: completed
difficulty: intermediate
estimated_minutes: 120
order: 3
tags: [sql, postgresql, testing, pgtap, data-quality, regression]
---

# Testing SQL Queries and Data Transformations

## Lesson purpose

A SQL statement can execute successfully and still produce the wrong answer. It may double-count rows after a join, treat missing values incorrectly, shift events into the wrong reporting period, or silently stop returning a category after a schema change. Database testing checks more than whether a statement runs: it checks whether the result matches the business rule and continues to do so as the system changes.

This lesson builds a practical testing approach for PostgreSQL queries, database objects, migrations, and data transformations. You will learn to write repeatable tests, compare complete result sets, create useful test fixtures, check data-quality rules, and make failures understandable.

## Learning Objectives

By the end of this lesson, you should be able to:

- Distinguish schema, behaviour, integration, migration, and data-quality tests.
- Test exact query results, including duplicates and NULL values.
- Build deterministic fixtures and isolate tests from one another.
- Use PostgreSQL assertions and introduce pgTAP for database-focused tests.
- Test transformations with boundary cases and business invariants.
- Test migrations from both a clean database and a previous schema version.
- Design tests that provide useful failure diagnostics rather than only a pass/fail count.

## Prerequisites

Learners should be able to write SELECT queries, joins, aggregates, constraints, and transactions. Familiarity with schema migrations will help with the migration-testing section.

## Why successful execution is not proof of correctness

Consider a report that calculates each customer's paid-order total. The query may compile and return rows, but an extra join to order items could multiply an order's total once for every item. The result is valid SQL and invalid business information.

Different failure types require different tests:

| Test category | What it checks | Example |
|---|---|---|
| Schema test | Database objects and constraints exist | `customer.email_address` is NOT NULL |
| Behaviour test | A query or function returns the intended result | Paid orders are included; cancelled orders are excluded |
| Integration test | Several database components work together | A view joins customers and orders correctly |
| Migration test | Schema changes work from expected starting states | Previous release upgrades to the new schema |
| Data-quality test | Stored data satisfies agreed rules | Every order references an existing customer |
| Regression test | A previously correct behaviour remains correct | Monthly revenue still matches approved totals |

Testing should be connected to a requirement. “The query returns 20 rows” is not a useful acceptance rule unless the expected number is genuinely part of the requirement. A better assertion states what those rows represent and what values they must contain.

## Build a repeatable test fixture

A **test fixture** is the controlled data and database setup required by a test. A good fixture is small enough to understand, but rich enough to exercise the rule.

Suppose an order report must include paid orders and ignore cancelled orders. Create a compact fixture:

```sql
CREATE TEMP TABLE test_order (
    order_id integer PRIMARY KEY,
    customer_id integer NOT NULL,
    status text NOT NULL,
    total_amount numeric(10, 2) NOT NULL
);

INSERT INTO test_order
    (order_id, customer_id, status, total_amount)
VALUES
    (1, 10, 'paid',      50.00),
    (2, 10, 'paid',      75.00),
    (3, 10, 'cancelled', 20.00),
    (4, 20, 'paid',       0.00);
```

Now define the expected report:

```sql
SELECT
    customer_id,
    COUNT(*) AS paid_order_count,
    SUM(total_amount) AS paid_order_total
FROM test_order
WHERE status = 'paid'
GROUP BY customer_id
ORDER BY customer_id;
```

Expected rows:

| customer_id | paid_order_count | paid_order_total |
|---:|---:|---:|
| 10 | 2 | 125.00 |
| 20 | 1 | 0.00 |

The fixture deliberately includes a cancelled order and a zero-value paid order. If the test only contains ordinary positive paid orders, it will not reveal whether the query handles those cases correctly.

A reliable fixture should be:
- **Deterministic:** the same setup produces the same values every run.
- **Minimal:** every row exists for a reason that can be explained.
- **Isolated:** one test does not depend on data left by another.
- **Representative:** important edge cases and business exceptions are included.
- **Safe:** test data and test credentials cannot accidentally modify production data.

Use temporary tables for small query exercises where appropriate. For integration tests, use a dedicated test database or an isolated schema with a controlled setup and teardown process.

## Compare query results, not just row counts

A row-count assertion can miss incorrect values. Two reports can each return two rows while containing different customers or totals.

For exact result comparisons, use a trusted expected result. PostgreSQL's `EXCEPT ALL` is useful because it preserves duplicate multiplicity. Compare in both directions:

- Expected minus actual identifies missing rows.
- Actual minus expected identifies unexpected rows.

Example:

```sql
WITH actual AS (
    SELECT
        customer_id,
        COUNT(*) AS paid_order_count,
        SUM(total_amount) AS paid_order_total
    FROM test_order
    WHERE status = 'paid'
    GROUP BY customer_id
),
expected (customer_id, paid_order_count, paid_order_total) AS (
    VALUES
        (10, 2::bigint, 125.00::numeric),
        (20, 1::bigint,   0.00::numeric)
),
missing AS (
    SELECT * FROM expected
    EXCEPT ALL
    SELECT * FROM actual
),
unexpected AS (
    SELECT * FROM actual
    EXCEPT ALL
    SELECT * FROM expected
)
SELECT 'missing' AS problem, *
FROM missing

UNION ALL

SELECT 'unexpected' AS problem, *
FROM unexpected;
```

A correct result produces no rows. During investigation, the returned rows show exactly which values are missing or unexpected.

Why use `EXCEPT ALL` rather than ordinary `EXCEPT`? Ordinary `EXCEPT` removes duplicates. If a query accidentally returns the same row twice, a set-only comparison can hide the duplication. `EXCEPT ALL` compares multiplicities as well.

If order is part of the contract, compare results with a complete, deterministic `ORDER BY` that includes tie-breaker columns. If order is not part of the contract, do not let an incidental row order cause a test failure.

![Expected and actual SQL result comparison](../assets/09-expected-actual-result-comparison.svg)

## Test schema and constraints

Some requirements belong in the database schema rather than only in application code. Tests should verify that the protections actually exist.

For example, a customer table may require a primary key, a non-null email address, and a unique email address:

```sql
CREATE TABLE test_customer (
    customer_id integer PRIMARY KEY,
    email_address text NOT NULL UNIQUE
);
```

A schema test should check the required objects and constraints. Without a dedicated test framework, you can inspect PostgreSQL catalogues or write assertions in a test harness. For a database-specific test suite, pgTAP provides purpose-built functions.

### A first pgTAP test

pgTAP is an extension that provides assertion functions for PostgreSQL. It must be installed and enabled in the target test database before the test script can use it.

```sql
CREATE EXTENSION IF NOT EXISTS pgtap;

BEGIN;

SELECT plan(3);

SELECT has_table(
    'public',
    'customer',
    'customer table exists'
);

SELECT has_column(
    'public',
    'customer',
    'email_address',
    'customer email column exists'
);

SELECT col_not_null(
    'public',
    'customer',
    'email_address',
    'customer email address is required'
);

SELECT * FROM finish();

ROLLBACK;
```

The plan declares how many assertions the test expects to run. The tests check that the table exists, the column exists, and the column is declared NOT NULL. `finish()` reports the outcome and can also be configured to raise an exception on failure.

This example uses schema-object assertions. pgTAP also supports scalar comparisons such as `is()`, and query-result comparisons such as `results_eq()`. Be deliberate about ordering: `results_eq()` compares result rows in order, so queries need a complete ordering. Use a set- or bag-comparison function when row ordering is not part of the requirement.

Do not assume pgTAP exists in every production database. Treat it as a test dependency and provision it in a dedicated test environment.

## Test transformations with business rules

A transformation is a query that changes the representation or meaning of data for a downstream use: cleaning imported values, calculating totals, classifying records, grouping events, or building a reporting table.

Start by stating the rule in plain language. For example:

> A valid sales report includes paid orders only, assigns each order to the reporting month in UTC, and calculates totals from the stored order amount without silently dropping zero-value orders.

Turn each clause into a test:
- A paid order is included.
- A cancelled or pending order is excluded.
- An order exactly at the start of a month belongs to that month.
- An order at the start of the next month does not belong to the previous month.
- A zero-value paid order remains present in the count.
- A missing timestamp follows an explicitly defined rule rather than disappearing unexpectedly.

### Boundary tests

Most defects occur near boundaries: just before and after a date cutoff, around zero, at a maximum length, with an empty string, or when a NULL appears.

For a monthly report, half-open time intervals are often safer than trying to construct the last possible instant of a month:

```sql
WHERE created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'
```

Test a row exactly at each boundary, not only a row in the middle of the month. If the business reporting calendar uses a local time zone, define the zone in the requirement and test the UTC instants that represent its local boundaries.

### Test NULL deliberately

NULL is not the same as zero, an empty string, or the text 'NULL'. Use explicit expectations for missing values.

```sql
SELECT
    COUNT(*) AS all_rows,
    COUNT(discount_amount) AS rows_with_discount,
    COUNT(*) FILTER (WHERE discount_amount IS NULL) AS rows_without_discount
FROM test_order;
```

If the business rule says a missing discount means no discount, use `COALESCE` deliberately and test it. Do not replace NULL values with zero simply to make a test pass; first decide what missing means in the data model.

### Invariants and reconciliation

An **invariant** is a condition that should remain true for every valid dataset. Examples include:

- No order has a negative total if negative totals are prohibited by the business model.
- Every order has a matching customer.
- A unique business identifier appears at most once.
- The number of accepted plus rejected import rows equals the number of source rows, after accounting for explicitly documented duplicates.
- A summary total reconciles to the eligible source records.

A reconciliation test for a customer summary could compare the sum of customer totals with the total of all eligible paid orders. Both calculations must use the same filters, time zone, currency, and rounding policy. Otherwise the test can fail for a reason unrelated to the transformation.

![Transformation testing from source data to expected output](../assets/10-transformation-test-pipeline.svg)

## Isolate tests and control side effects

Tests that share mutable data can pass or fail depending on execution order. Use a predictable setup and cleanup strategy.

For short database tests, a transaction can isolate test inserts:

```sql
BEGIN;

INSERT INTO test_customer (customer_id, email_address)
VALUES (9001, 'fixture@example.test');

-- Run assertions that depend on this fixture.

ROLLBACK;
```

The rollback removes ordinary transactional changes made in that transaction. However, not every observable effect is rolled back. PostgreSQL sequence values are not reclaimed when a transaction rolls back, so gaps in generated identifiers are normal. Do not write tests that expect identity values to restart after rollback.

A rollback also does not undo an email, HTTP request, file write, or any other external side effect triggered by application code. Keep database tests free of uncontrolled external calls, or replace those dependencies with an explicit test boundary.

For more complex suites:
- Give each test a clean database, schema, or isolated fixture namespace.
- Avoid hard-coded IDs that can collide with parallel tests.
- Clean up created objects even when an assertion fails.
- Do not rely on the order in which test files happen to execute.
- Use separate database credentials with only the permissions the test requires.

Savepoints can help recover within a transaction after a deliberately tested failure. They are not a substitute for a good test harness, and they do not make external side effects reversible.

## Test stored functions, views, and application workflows

A SQL function can be tested at several levels.

**Scalar behaviour:** call the function with a normal input and compare the result with an expected value. Then test NULL, boundary, and invalid inputs where relevant.

**Set-returning behaviour:** compare the complete returned relation with a known expected result, including duplicate behaviour and ordering requirements.

**View behaviour:** verify both its result and the permissions of the roles that are expected to use it. A view that returns the right rows as its owner may behave differently for an application role.

**Workflow behaviour:** test the actual sequence used by the application. For example, creating an order, adding order items, and reading the resulting total should be tested as a coherent operation when that is the business contract.

Avoid testing only a simplified copy of the production SQL. A test is most valuable when it exercises the actual view, function, prepared statement, or application repository method that will run in production.

## Test migrations as well as final schema state

A migration can work on a brand-new database and fail when upgrading a database that contains real historical rows. Test both paths:

1. Build a clean database and apply every migration from the beginning.
2. Restore or create a database at the previous supported schema version and apply the new migration.
3. Verify the expected schema objects and constraints.
4. Verify the data backfill and reconciliation rules.
5. Run application queries against the migrated schema.
6. Record runtime and any lock-sensitive operation in the release evidence.

A successful clean install does not prove that an upgrade path is safe. Old data may contain duplicates, invalid values, or NULLs that the new constraint rejects. Migration tests should include representative historical edge cases.

![Two migration test paths](../assets/11-migration-test-paths.svg)

## Keep test results deterministic

A deterministic test gives the same answer when its inputs and environment are the same. ![Isolated and deterministic SQL test cases](../assets/12-test-isolation-and-determinism.svg)

Avoid accidental dependence on:

- The current date and time. Pass an explicit timestamp into the transformation or use a controlled test fixture.
- The session time zone. Set it explicitly when the reporting rule requires it.
- Row order without an `ORDER BY`.
- Random values without a fixed seed or recorded fixture.
- Locale- or collation-dependent comparisons without a declared expectation.
- Shared data that another test can change.

Do not force production code to use a fake global clock merely for testing. Prefer explicit parameters or a clearly separated clock abstraction where time is a business input.

## Practical lab: test a monthly paid-order report

Use the following source rows:

```sql
CREATE TEMP TABLE source_order (
    order_id integer PRIMARY KEY,
    status text NOT NULL,
    created_at timestamptz NOT NULL,
    total_amount numeric(10, 2) NOT NULL
);

INSERT INTO source_order VALUES
    (1, 'paid',      '2026-01-01 00:00:00+00', 100.00),
    (2, 'paid',      '2026-01-31 23:59:59+00',  25.00),
    (3, 'cancelled', '2026-01-15 12:00:00+00',  80.00),
    (4, 'paid',      '2026-02-01 00:00:00+00',  40.00),
    (5, 'paid',      '2026-01-20 12:00:00+00',   0.00);
```

Create the report:

```sql
SELECT
    DATE_TRUNC('month', created_at AT TIME ZONE 'UTC')::date
        AS report_month,
    COUNT(*) AS paid_order_count,
    SUM(total_amount) AS paid_order_total
FROM source_order
WHERE status = 'paid'
  AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-03-01 00:00:00+00'
GROUP BY 1
ORDER BY 1;
```

### Lab tasks

1. Write the expected January and February output by hand before running the query.
2. Compare actual and expected results in both directions with `EXCEPT ALL`.
3. Prove that the cancelled order is excluded.
4. Prove that the zero-value paid order is still counted.
5. Add a row exactly at the February boundary and check that it appears in February, not January.
6. Change the reporting time zone to a named business zone and design a boundary fixture for the local month transition.
7. Create one deliberately incorrect version of the query, such as removing the status filter, and verify that your test fails.
8. Write one schema assertion and one data-quality assertion for the source table.

Your submission should include the test fixture, the query under test, the expected output, the assertions, and a brief note explaining what each test protects against.

## Common testing mistakes

| Mistake | Why it is weak | Better approach |
|---|---|---|
| Checking only that SQL executes | Wrong results can still execute | Assert the business result |
| Checking only row count | Values and duplicate rows can be wrong | Compare complete results |
| Using `EXCEPT` without considering duplicates | Duplicate errors may be hidden | Use `EXCEPT ALL` both ways |
| Testing only ordinary values | Boundary and NULL errors remain | Add edge-case fixtures |
| Reusing shared mutable test data | Test order affects outcomes | Isolate setup and cleanup |
| Testing only clean installs | Upgrade failures remain | Test previous-schema upgrades |
| Relying on current time or row order | Results become flaky | Freeze inputs and order explicitly |
| Treating rollback as universal undo | Sequences and external effects persist | Identify non-transactional effects |

## Knowledge check

**1. Why is a successful SQL execution not enough to prove correctness?**

Because the statement can execute while returning the wrong rows, values, grouping, or business interpretation.

**2. Why compare query results in both directions?**

One direction finds missing expected rows; the other finds unexpected actual rows.

**3. Why can `EXCEPT ALL` be more useful than `EXCEPT` for tests?**

It preserves duplicate multiplicity, so duplicate-row defects are less likely to be hidden.

**4. What makes a fixture deterministic?**

It uses controlled inputs and setup so repeated runs produce the same result.

**5. Why test migrations from a previous schema version?**

Historical data and existing constraints can expose failures that do not appear on an empty database.

**6. Does transaction rollback restore sequence values to their previous numbers?**

No. PostgreSQL sequence values are not rolled back; gaps are normal.

**7. What must be true before using pgTAP assertions?**

The pgTAP extension must be available and enabled in the test database.

## Lesson takeaways

- Test the business rule, not merely whether SQL parses or executes.
- Use small, deterministic fixtures that include meaningful edge cases.
- Compare complete results and account for duplicate multiplicity.
- Test schema rules, query behaviour, data invariants, integrations, and migration paths.
- Use pgTAP when database-specific assertions make the suite clearer.
- Isolate tests and remember that transaction rollback does not undo sequence allocation or external side effects.
- Make test failures diagnostic and repeatable so a future maintainer can identify the defect.

## Further reading

- [pgTAP documentation](https://pgtap.org/documentation.html) — assertion functions, query comparisons, and test runners.
- [PostgreSQL SELECT documentation](https://www.postgresql.org/docs/current/sql-select.html) — set-operation semantics, including `EXCEPT ALL`.
- [PostgreSQL SAVEPOINT documentation](https://www.postgresql.org/docs/current/sql-savepoint.html) — recovering within a transaction.
- [PostgreSQL transaction management](https://www.postgresql.org/docs/current/tutorial-transactions.html) — transaction boundaries and rollback behaviour.
