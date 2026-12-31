# Northstar analytical query portfolio

This folder contains the read-only analytical SQL for Chapter 23, Lesson 4.

## Run requirements

1. Apply the five Northstar destination migrations in the migrations folder.
2. Complete the Lesson 3 staging and loading workflow.
3. Connect to the same database containing the northstar schema.
4. Run northstar_analytics_portfolio.sql in psql or a PostgreSQL client that supports ordinary SQL scripts.

The script has fourteen numbered sections. Q01–Q13 are SELECT queries. Q14 uses EXPLAIN (ANALYZE, BUFFERS) and executes its SELECT while collecting actual plan information. The file creates and changes no project tables or data.

## Query catalogue

| Query | Business question | Output grain |
|---|---|---|
| Q01 | How did each store perform in the UTC reporting month? | One row per store |
| Q02 | Which products and categories generated units and net sales? | One row per product |
| Q03 | What share of completed net merchandise sales belongs to each store? | One row per store with completed sales |
| Q04 | How did store sales move by UTC day? | One row per store and active sale date |
| Q05 | What completed activity belongs to each identified customer? | One row per customer reference |
| Q06 | In what order did each identified customer make completed purchases? | One row per customer order |
| Q07 | What is the distribution of completed order values? | One summary row |
| Q08 | What captures, refunds, reversals, and failed events occurred? | One payment summary row |
| Q09 | Do net payment activity and net merchandise sales agree by order? | One row per completed order |
| Q10 | Which products rank highest within each category? | One row per product in the top-three rank |
| Q11 | What are monthly sales, prior-month changes, and cumulative sales? | One row per month with activity |
| Q12 | What are store/category detail totals, category subtotals, and the grand total? | One row per grouping set |
| Q13 | Are any completed orders missing their required order items? | One row per exception |
| Q14 | What plan does PostgreSQL choose for a representative order lookup? | EXPLAIN plan output |

## Expected checks for the supplied sample

The six sample CSV files contain 20 source records:
- 2 stores;
- 2 customer references;
- 3 products;
- 4 orders;
- 4 order items;
- 5 payment events.

After successful loading, the main checks should be:

| Measure | Expected value |
|---|---:|
| Completed orders | 3 |
| Cancelled orders | 1 |
| Completed-order units | 11 |
| Net merchandise sales | INR 684.00 |
| Average order value | INR 228.00 |
| Successful captures | INR 709.00 |
| Successful refunds | INR 25.00 |
| Successful reversals | INR 0.00 |
| Failed payment events | 1 |
| Net payment activity | INR 684.00 |
| Completed orders without item rows | 0 |

Store scorecard:
- ST-001 — Northstar Central: 2 completed orders, 10 units, INR 359.00 net sales, INR 179.50 AOV.
- ST-002 — Northstar Riverside: 1 completed order, 1 unit, INR 325.00 net sales, INR 325.00 AOV.

Product scorecard:
- SKU-1001 — Everyday Notebook: 2 units and INR 210.00 net merchandise sales.
- SKU-1002 — Blue Ballpoint Pen: 8 units and INR 149.00 net merchandise sales.
- SKU-1003 — Steel Water Bottle: 1 unit and INR 325.00 net merchandise sales.

Order-level payment comparison:
- ORDER-9001: INR 264.00 merchandise sales and INR 264.00 net payment activity.
- ORDER-9002: INR 325.00 merchandise sales and INR 325.00 net payment activity.
- ORDER-9003: INR 95.00 merchandise sales and INR 95.00 net payment activity.

These values are test expectations derived from the fictional CSV data and the written measure definitions. They are not evidence that the SQL has been executed in a PostgreSQL instance.

## Important interpretation limits

- The sample contains January 2026 only. The monthly query cannot calculate a prior-month change for January.
- Each identified customer has one completed order in this sample. The sequence query runs, but a repeat purchase is not demonstrated.
- The daily trend's LAG compares the previous date with activity; it does not create rows for dates with no sales.
- GROUPING SETS deliberately returns detail and subtotal rows. Do not add all rows in its result together.
- The sample's equality between net merchandise sales and net payment activity is intentional. Real payment timing, fees, partial captures, and settlement rules may cause valid differences.
- The simple portfolio uses order_status = completed as the merchandise eligibility rule. It is not a replacement for an accounting ledger.

## Metric contract

- Reporting currency: INR.
- Reporting calendar and period boundaries: UTC.
- Merchandise sales: sum of ROUND(quantity * unit_price_at_sale - line_discount_amount, 2) on completed order lines.
- Payment activity: successful captures minus successful refunds and reversals; failed events contribute zero.
- Guest orders: included in store and merchandise metrics, excluded from identified-customer analysis.
- AOV: total completed-order net merchandise sales divided by completed order count.

## Evidence to keep

For each query used in the final capstone, record the query number, business question, date range, source batch, output grain, database version, run date, result summary, and any exception. Do not record credentials or real customer data.

For performance review, preserve EXPLAIN output from a representative dataset. A small teaching sample is appropriate for correctness checks but not sufficient to justify production indexing decisions.
