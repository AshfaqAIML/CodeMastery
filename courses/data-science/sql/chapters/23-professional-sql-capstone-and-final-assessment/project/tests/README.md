# Northstar capstone acceptance tests

This directory contains deterministic acceptance checks for the Lesson 3 sample dataset and the Lesson 5 reporting views.

## Preconditions

Use a dedicated PostgreSQL development or test database. Before running the tests:

1. Apply migrations 001–005 from ../migrations.
2. Apply the staging schema and load scripts from ../load.
3. Import the six CSVs from ../data using batch DEMO-2026-01.
4. Validate and classify the data, then load valid records to the six northstar tables.
5. Install the reporting roles and views from ../security/001_create_reporting_roles_and_views.sql.

The test expects the exact Northstar fictional sample identifiers. Do not run it against a shared database that contains a different set of records using those identifiers.

## Run

~~~bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 001_capstone_acceptance_tests.sql
~~~

The script runs inside a transaction and rolls back at the end. It is read-only. An assertion failure raises an exception, and psql exits with a non-zero status when ON_ERROR_STOP is enabled. A final PASS notice means the SQL assertions completed in that database; retain the actual console output with the test date and PostgreSQL version.

## Assertions covered

- Four sample orders exist: three completed and one cancelled.
- The guest order remains completed with a NULL customer reference.
- Completed-order units total 11.
- Net merchandise sales total INR 684.00.
- Average order value is INR 228.00.
- Successful captures total INR 709.00.
- Successful refunds total INR 25.00.
- Successful reversals total INR 0.00.
- Exactly one failed payment event exists and contributes zero to net payment activity.
- Net payment activity totals INR 684.00.
- No completed sample order is missing order-item rows.
- The historical unit price for the sample notebook line remains INR 110.00 while the current catalogue price is INR 120.00.
- The store reporting view returns INR 359.00 for ST-001 and INR 325.00 for ST-002.
- The analyst group has reporting-schema/view access but no operational-schema usage, direct order-table SELECT, or order-table write privileges.

## Manual integration check

The automated test inspects effective ACLs. Also connect as the actual provisioned analyst login and run:

~~~sql
SELECT * FROM northstar_reporting.store_monthly_scorecard;
~~~

This should succeed. Then run:

~~~sql
SELECT * FROM northstar.sales_order;
~~~

This should fail with a permission error. Record the results from the analyst session separately. Do not use a superuser or table owner for this manual test.

## What this test does not prove

It does not execute migrations, import CSV files, exercise every constraint with invalid input, prove backup restoration, test application authentication, or measure performance. Those activities require separate test cases and a real PostgreSQL environment. It also does not claim that CI or website integration has passed.
