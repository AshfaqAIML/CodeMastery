# Northstar Retail — Capstone Stakeholder Handover

**Project:** SQL Course Chapter 23 capstone  
**Database model:** PostgreSQL, schema northstar  
**Business scenario:** Fictional multi-store retailer  
**Currency and reporting calendar:** INR and UTC  
**Status:** Project documentation and SQL deliverables authored; live database execution and deployment evidence must be completed in a PostgreSQL environment.

## Executive summary

Northstar Retail needs consistent reporting for store performance, product sales, customer-reference activity, and payment-event reconciliation. The capstone defines a six-entity relational model, protects it with PostgreSQL constraints and ordered migrations, stages source CSV files before loading, retains invalid records in quarantine, and supplies a documented analytical query portfolio.

A separate reporting schema exposes approved views to a read-only analyst role. The project also includes deterministic acceptance SQL and an independent review checklist. The expected results below are calculated from the fictional sample files and the metric definitions. They are not represented as output from an executed production database.

## Delivered project components

| Component | Location | Purpose |
|---|---|---|
| Requirements and data model | Chapter 23, Lesson 1 | Defines scope, entities, grain, business rules, and acceptance criteria |
| Schema migrations | project/migrations/ | Creates the six Northstar destination tables and reporting indexes |
| Staging and loading | project/load/ and project/data/ | Preserves CSV values, validates input, quarantines rejected rows, and reconciles the batch |
| Analytical portfolio | project/queries/ | Supplies fourteen documented report and review queries |
| Reporting security | project/security/ | Creates non-login group roles and controlled reporting views |
| Acceptance tests | project/tests/ | Checks sample measures, key business rules, view outputs, and role privileges |
| Final lesson and handover | Chapter 23, Lesson 5 and this document | Explains review, evidence, and stakeholder communication |

## Business definitions

- **Completed order:** a sales_order row whose order_status is completed.
- **Net merchandise sales:** sum of each completed order line's ROUND(quantity × unit_price_at_sale − line_discount_amount, 2).
- **Units sold:** sum of quantity on completed order lines.
- **Average order value:** completed-order net merchandise sales divided by the count of completed orders.
- **Net payment activity:** successful captures less successful refunds and reversals; failed events contribute zero.
- **Guest purchase:** a completed order whose customer_id is NULL. It remains part of store and product sales, but it is not attributed to an identified customer.

Reporting periods use UTC half-open intervals. All monetary values in this scoped project are INR. Historical selling prices are retained on sales-order items rather than inferred from the current product catalogue.

## Expected sample results

The fictional teaching dataset contains:
- 2 stores;
- 2 customer references;
- 3 products;
- 4 sales orders;
- 4 order items;
- 5 payment events.

| Measure | Expected result |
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

Store scorecard:
- ST-001 — Northstar Central: INR 359.00 net merchandise sales, 2 completed orders, 10 units, INR 179.50 AOV.
- ST-002 — Northstar Riverside: INR 325.00 net merchandise sales, 1 completed order, 1 unit, INR 325.00 AOV.

The sample's merchandise and payment totals happen to agree. Real systems may have settlement delays, partial captures, fees, deposits, tips, chargebacks, and other events. This teaching result is not an accounting policy or a guarantee that sales and payment totals should always be equal.

## Security model

The analyst accesses four approved views through the northstar_analyst group role. A separate northstar_report_owner role has the base-table read privileges needed to own and execute those views. The analyst does not receive direct access to the northstar operational schema or write privileges on operational tables.

Login identities are provisioned separately from the group roles. Credentials are not stored in the repository. The current model is shared read-only access; row-level security is not enabled because the capstone has no tenant, region, or record-ownership rule.

## Acceptance and evidence status

The repository contains SQL scripts for the following checks:
- sample order counts and statuses;
- completed-order quantities, net merchandise sales, and AOV;
- payment captures, refunds, reversals, failures, and net activity;
- guest-order behaviour;
- historical price preservation;
- store reporting-view totals;
- analyst view access and denial of operational table access.

**Important:** the presence of test scripts means the tests have been authored. It does not mean they have been executed. Attach the actual psql output, PostgreSQL version, source batch ID, run date, and reviewer sign-off after executing them in a dedicated test database.

## Scope exclusions and limitations

- No live point-of-sale or payment-gateway integration.
- No real customer names, phone numbers, email addresses, addresses, or card details.
- No inventory ERP, purchasing, tax filing, payroll, or accounting-ledger replacement.
- One reporting currency only; no foreign-exchange conversion.
- The sample covers one reporting month and does not demonstrate month-over-month growth or repeat-customer behaviour.
- The current reporting role is shared; regional or tenant-specific row restrictions would require a new ownership model and RLS design.
- The sample dataset is too small to justify production indexes or performance claims.
- The test script does not replace migration tests, backup/restore tests, application authentication tests, or a security review of the deployment environment.

## Release checklist

Before any production proposal, the responsible team should:
1. Build a clean PostgreSQL database and apply all five schema migrations.
2. Apply staging and loading scripts, import the sample, and retain batch reconciliation output.
3. Apply the reporting security script with an approved administrative identity.
4. Provision a dedicated analyst login using the organisation's secret-management process.
5. Run the automated acceptance test and retain its output.
6. Run the portfolio queries and reconcile results to source expectations.
7. Verify allowed and denied actions using the actual analyst login.
8. Test backups and restoration, review monitoring, and document an operational recovery path.
9. Review query plans on representative data and workload.
10. Obtain independent approval for data definitions, privileges, and release readiness.

## Handover decision

The content and SQL artefacts define a reproducible educational capstone. A technical release decision remains pending until the database scripts, tests, analyst login, operational controls, and recovery process have been executed and reviewed in the target environment.
