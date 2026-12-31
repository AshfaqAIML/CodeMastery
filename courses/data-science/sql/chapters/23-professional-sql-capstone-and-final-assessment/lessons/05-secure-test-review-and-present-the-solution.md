---
lesson_id: SQL-CH23-L05
chapter_id: SQL-CH23
course_id: SQL
title: "Secure, Test, Review, and Present the Solution"
status: completed
difficulty: advanced
estimated_minutes: 210
order: 5
tags: [sql, postgresql, capstone, security, roles, views, testing, code-review, handover]
---

# Secure, Test, Review, and Present the Solution

![Northstar capstone moves from database controls through tests and review into a documented handover](../assets/22-northstar-capstone-release-path.svg)

## Lesson purpose

The Northstar database now has a clear business model, an implemented PostgreSQL schema, a staged data-loading workflow, and a portfolio of analytical queries. A project is not complete simply because its queries return plausible numbers. It must also control who can read the data, prove that important rules still hold, survive independent review, and communicate its limits to the people who will use it.

This final lesson turns the project into a handover package. You will create a read-only analyst access path through reporting views, test the sample dataset against its acceptance rules, review the SQL for correctness and operational risk, and prepare a stakeholder summary with evidence and open limitations.

The capstone is a learning project, not a production deployment. The scripts and checks are designed to be reproducible in a dedicated PostgreSQL development database. They still need to be executed in a real PostgreSQL environment before anyone can claim that the system has passed runtime testing.

## Learning Objectives

By the end of this lesson, you should be able to:

- Design role-based access for a reporting user without granting direct access to operational tables.
- Create controlled views owned by a dedicated reporting role.
- Explain why a shared analyst role does not require row-level security in this capstone.
- Test the schema, business measures, relationships, report views, and permissions.
- Compare actual results with deterministic sample expectations.
- Review the project across correctness, data safety, security, performance, and operability.
- Prepare release evidence and a stakeholder-facing handover.
- Distinguish authored test coverage from tests actually executed.
- State the project's assumptions, exclusions, risks, and next steps accurately.

## Prerequisites

Complete Lessons 1–4. You should understand the Northstar business requirements, six-table schema, five migrations, Lesson 3 loading workflow, and Lesson 4 analytical query portfolio. You should also understand PostgreSQL roles, grants, views, transactions, assertions, and query plans from Chapters 21 and 22.

## Define the security boundary

The project contains store, customer-reference, product, order, order-item, and payment-event records. The reporting team needs to read business summaries, but it does not need to change source records or inspect every operational column.

A safe design begins by separating responsibilities:

- **Schema owner / migration operator:** applies reviewed schema changes and manages database objects.
- **Reporting view owner:** has the minimum base-table read access needed to construct approved reporting views.
- **Analyst group role:** reads the approved reporting views.
- **Analyst login:** an individual or service identity that is a member of the analyst group role.

The analyst does not receive INSERT, UPDATE, DELETE, TRUNCATE, or direct SELECT access to the Northstar operational tables. The login identity is separate from the reusable permission group, so staff or service accounts can be rotated without rewriting the permission model.

![The report user receives access through a restricted view boundary](../assets/23-northstar-security-boundary.svg)

### Choose views instead of broad table grants

A reporting view is a named SELECT query that acts as a controlled interface. It can expose only the columns and calculations that analysts need.

The Northstar reporting schema contains four views:

| View | One row represents | Information exposed |
|---|---|---|
| store_monthly_scorecard | One store and UTC reporting month | Completed orders, units, net sales, AOV |
| product_performance | One product | Category, SKU, units, completed orders, net sales |
| customer_activity | One customer reference | Completed-order count, first/latest order, net sales |
| payment_reconciliation_by_order | One order | Merchandise sales, net payment activity, difference, failed attempts |

The customer view exposes the synthetic customer reference used in the capstone, not a name, phone number, email address, or physical address. Payment-card details do not exist in the project schema. The payment view exposes reconciliation measures rather than credentials or tokens.

The views are deliberately read-only. The analyst's job is to report, not to change source transactions. If a later application needs controlled writes, define a separate role and write path with its own requirements and tests.

### Understand view ownership

In PostgreSQL, an ordinary view normally checks access to its underlying relations using the privileges of the view owner. This allows a reporting owner with approved SELECT rights to expose selected data to an analyst who does not have direct access to the base tables.

That behaviour must be intentional:

1. Create a non-login role named northstar_report_owner.
2. Grant that role SELECT on the six Northstar base tables.
3. Create the northstar_reporting schema owned by that role.
4. Create the views while operating as northstar_report_owner.
5. Grant the non-login northstar_analyst role USAGE on the reporting schema and SELECT on the views.
6. Keep the analyst role without USAGE on the operational northstar schema and without direct table privileges.

A normal view is not automatically safe merely because it hides columns. Its owner and definition must be trusted. Keep CREATE privileges on the reporting schema restricted, review changes to view definitions, and test access using the same role that the analyst login will use.

The companion script is [001_create_reporting_roles_and_views.sql](../project/security/001_create_reporting_roles_and_views.sql). It is a one-time setup script for a fresh capstone database. Do not run it blindly in a shared environment or over objects with an unknown owner.

### Why this project does not add row-level security

Row-level security is useful when different users must see different rows, such as records separated by tenant, region, legal entity, or ownership. The current Northstar project has no agreed row-ownership attribute or analyst-to-region mapping. All analysts are permitted to read the same approved aggregate views.

Adding an RLS policy without a real row-level business rule would create a misleading security feature. It would also require a reliable way to set and verify the caller's identity context. The correct control here is a restricted view layer and read-only group role. If regional or tenant isolation becomes a requirement, add the necessary ownership model and test RLS with ordinary, non-owner roles in a later migration.

## Install the reporting access model

The security script creates two non-login group roles and a reporting schema. The essential pattern is:

~~~sql
CREATE ROLE northstar_report_owner NOLOGIN;
CREATE ROLE northstar_analyst NOLOGIN;

GRANT USAGE ON SCHEMA northstar TO northstar_report_owner;

GRANT SELECT ON TABLE
    northstar.store,
    northstar.customer,
    northstar.product,
    northstar.sales_order,
    northstar.sales_order_item,
    northstar.payment_event
TO northstar_report_owner;

CREATE SCHEMA northstar_reporting
    AUTHORIZATION northstar_report_owner;

GRANT USAGE ON SCHEMA northstar_reporting
TO northstar_analyst;
~~~

The complete script creates the reporting views while the session has set its role to northstar_report_owner. It then grants SELECT on the views to northstar_analyst and configures default privileges for future views created by that same owner role.

Default privileges are owner-specific. A future view created by a different deployment role will not automatically inherit the grant in this script. Keep the object-creation owner consistent or add a reviewed grant to the deployment process.

### Add an analyst login without storing a password in Git

The group role is not a login. Create the actual login separately in the deployment environment:

~~~sql
CREATE ROLE northstar_analyst_app LOGIN;
GRANT northstar_analyst TO northstar_analyst_app;
GRANT CONNECT ON DATABASE northstar_capstone
TO northstar_analyst_app;
~~~

The database name in the example is a placeholder. Replace it with the actual development or deployment database name. Set the login credential through a password prompt, secret manager, certificate authentication, or the hosting platform's identity mechanism. Never commit a real password to the repository.

The [security workspace README](../project/security/README.md) documents the one-time setup, membership, and manual verification commands.

## Verify what an analyst can and cannot do

A security test should prove both sides of the boundary. It is not enough to prove that the user can read the view; you must also prove that the user cannot bypass it by reading the base table.

The permission checks in the test suite verify that:

- the analyst group can use the reporting schema;
- the analyst group can SELECT from each approved reporting view;
- the analyst group cannot use the operational schema;
- the analyst group has no direct SELECT on operational tables;
- the analyst group has no INSERT, UPDATE, or DELETE privileges on reporting views.

PostgreSQL provides privilege-inspection functions such as has_schema_privilege and has_table_privilege. They allow a test to inspect the effective grant for a named role.

For a manual integration check, connect as the actual analyst login and run an approved view query:

~~~sql
SELECT *
FROM northstar_reporting.store_monthly_scorecard
ORDER BY month_start, store_code;
~~~

Then attempt a direct query against an operational table:

~~~sql
SELECT *
FROM northstar.sales_order;
~~~

The first statement should succeed. The second should fail with a permission error for the analyst identity. Do not perform this manual check as a superuser or table owner: those identities can bypass the boundary and would produce a misleading result.

![The security test checks an allowed reporting path and a denied operational path](../assets/24-northstar-access-tests.svg)

A test of the privileges is not a substitute for reviewing all role memberships. A login could inherit access from another group role. Review memberships and grants whenever a new role is added.

## Turn acceptance criteria into database tests

A **test assertion** is a statement of what must be true. For example, “the report query ran” is weak. “The January sample contains three completed orders and INR 684.00 in net merchandise sales” is testable and tied to a defined business rule.

The capstone's automated test file is [001_capstone_acceptance_tests.sql](../project/tests/001_capstone_acceptance_tests.sql). It uses PostgreSQL DO blocks and raises an exception when an assertion fails. It does not require the pgTAP extension.

The test suite checks several layers:

| Test layer | Northstar assertion |
|---|---|
| Schema and integration | Required reporting views exist |
| Behaviour | Three sample orders are completed and one is cancelled |
| Measures | Completed units, net merchandise sales, and AOV match the sample contract |
| Payment | Successful captures, refunds, reversals, and failed attempts follow the event rules |
| Relationships | No completed sample order is missing its required order-item rows |
| History | The order-line selling price remains the historical price, not the current catalogue price |
| Reporting | Store-level view totals match the expected values |
| Security | Analyst can read reporting views but not operational tables |

![Test fixtures feed assertions that return a clear pass or failure](../assets/25-northstar-test-evidence.svg)

### Test measures with known expectations

For the supplied sample data, the expected figures are:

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

These expectations come from the six fictional CSV files and the metric contract in Lesson 4. The test queries scope their checks to the sample source identifiers, so the checks can still be understood when a development database contains unrelated records.

### Compare a report to expected results

For a report with multiple rows, compare the expected and actual values rather than relying only on a total count. Chapter 22 demonstrated the two-direction EXCEPT ALL pattern. It detects both missing rows and unexpected rows while retaining duplicate multiplicity.

For the Northstar store scorecard, the expected rows are:

| Store code | Completed orders | Units | Net sales | AOV |
|---|---:|---:|---:|---:|
| ST-001 | 2 | 10 | INR 359.00 | INR 179.50 |
| ST-002 | 1 | 1 | INR 325.00 | INR 325.00 |

The automated test checks these store amounts against the reporting view. If a report changes its filter, joins, rounding rule, or status handling, the test should fail until the change is explained and the expected result is reviewed.

### Test both success and failure

A good test pack includes the cases that should be accepted and those that should be rejected:

- A guest order with a NULL customer reference is valid.
- A completed order with a missing store is invalid.
- An order item with a zero quantity is invalid.
- A discount larger than gross line value is invalid.
- A failed payment event contributes zero to net payment activity.
- A duplicate source key with the same payload is an exact repeat.
- A duplicate source key with a changed business payload is a conflict that requires review.

The schema already protects many row-level rules through constraints. The Lesson 3 validation workflow handles source rows before insertion. The Lesson 5 test suite checks important loaded-data and reporting outcomes. These are complementary controls, not interchangeable replacements.

## Keep tests isolated and repeatable

Run the test suite in a dedicated development or test database after:
1. applying the five Northstar schema migrations;
2. applying the Lesson 3 staging migration;
3. loading the six sample CSV files;
4. completing the validated parent-first inserts;
5. installing the reporting role and views.

The tests run inside a transaction and roll back at the end. The current suite is read-only: it checks existing objects and rows and does not create fixtures inside the destination schema.

For a larger test suite, consider isolated fixture schemas or temporary tables. Tests should not depend on a developer's personal records or on whichever data happens to be present in a shared environment. The sample acceptance script is intentionally specific to the known Northstar teaching records.

A failing assertion should identify the rule that failed. Do not weaken an expectation simply to make the test green. First determine whether the source batch changed, the business rule changed, or the SQL implementation is wrong.

## Conduct an independent SQL review

A code review is an independent assessment of whether the implementation satisfies its requirements and can be operated safely. The reviewer should read the business rule before reading the SQL.

The Northstar review checklist covers five areas:

| Review area | Questions |
|---|---|
| Correctness | Are order status, measure definitions, joins, row grains, NULLs, and UTC boundaries correct? |
| Data safety | Are migrations ordered and repeatable? Can a refresh create duplicates or overwrite historical sale values? |
| Security | Are group roles, view ownership, schema access, and direct table privileges appropriate? |
| Performance | Are query plans based on representative row counts and a stated workload? |
| Operability | Can another engineer rebuild the schema, load a batch, run tests, diagnose failures, and recover safely? |

![The final review examines five independent quality gates](../assets/26-northstar-review-gates.svg)

### Review the data model and metrics

Check that each important report states its output grain. Merchandise sales must come from completed order lines and the historical unit price. Payment activity must come from successful payment events using the capture/refund/reversal rules. AOV must be calculated at order grain.

Verify that report queries aggregate order items and payment events separately before comparing their totals. A direct join of two raw one-to-many child tables can multiply values. Inspect all date filters and confirm that the reporting calendar is UTC.

### Review migrations and loading

Confirm that the five schema migrations are applied in order and are immutable after use. Check the source keys for stores, products, orders, and payment events. Confirm that the loading process distinguishes exact duplicate payloads from conflicting payloads and that unmatched references are quarantined before any INNER JOIN insert could discard them.

Review the import batch summary. Every source row should have an explainable outcome: inserted, exact repeat, conflict, or rejected. The current reconciliation script reports staging and quarantine totals; the operator must also retain the duplicate and inserted counts produced by the load workflow.

### Review performance with representative data

The sample batch proves that the example reports can be reasoned about. It is too small to justify production indexing decisions or performance guarantees.

Use EXPLAIN to inspect estimated plans. Use EXPLAIN (ANALYZE, BUFFERS) in a controlled environment to collect actual row counts and buffer information. Record the database version, row counts, relevant indexes, query parameters, and workload conditions. Compare like with like. An index should be added only when evidence shows that it helps a real access path enough to justify storage and write overhead.

### Review operational readiness

A successful database build needs more than SQL files. Check:
- who owns the schema and migrations;
- where credentials are stored;
- how backups and restores are tested;
- how a failed import is resumed or rolled back;
- how database versions and applied migrations are recorded;
- how report definitions are changed and communicated;
- how access memberships are reviewed and revoked;
- who is responsible for approving a release.

The complete handover checklist is included in [docs/NORTHSTAR_CAPSTONE_STAKEHOLDER_HANDOVER.md](../../../../../../docs/NORTHSTAR_CAPSTONE_STAKEHOLDER_HANDOVER.md).

## Present the solution to a stakeholder

An engineer should not present a directory of SQL scripts as the final business outcome. A stakeholder needs to understand what the solution does, what the key numbers mean, what has been tested, and what remains outside the scope.

A concise handover should contain:

1. **Business question:** what Northstar needed to understand about stores, products, customer activity, and payment events.
2. **Solution:** a constrained relational model, staged import path, reusable reporting views, and an analytical query portfolio.
3. **Definitions:** completed orders, units, net merchandise sales, AOV, and net payment activity.
4. **Sample findings:** the expected results from the supplied teaching dataset.
5. **Controls:** schema constraints, duplicate handling, quarantine, role separation, and tests.
6. **Limitations:** one fictional period, one currency, no live point-of-sale or payment integration, and no real customer personal information.
7. **Release status:** distinguish committed files, tests authored, tests executed, and website publication.

![The handover links business findings, controls, limitations, and release evidence](../assets/27-northstar-stakeholder-handover.svg)

### Explain sample figures without overstating them

The supplied batch is deliberately small. It produces INR 684.00 in net merchandise sales across three completed orders, with an average order value of INR 228.00. Successful payment captures total INR 709.00; successful refunds total INR 25.00; the failed attempt contributes zero, leaving INR 684.00 in net payment activity.

The equality between sales and payment activity is intentional for this teaching example. Real systems may show valid timing differences, partial captures, settlement fees, deposits, tips, reversals, or other payment events. Do not present this sample as a financial reconciliation policy for a real retailer.

## Final release checklist

Before presenting the capstone as technically verified, work through these checks in a real test environment:

- [ ] Apply all five schema migrations to a clean PostgreSQL database.
- [ ] Apply the staging and import setup and load the six supplied CSVs.
- [ ] Validate, classify duplicates, resolve references, and complete the destination loads.
- [ ] Install the reporting roles and views using a database administrator.
- [ ] Connect as the actual analyst login and verify the allowed view query.
- [ ] Confirm that direct operational-table access is denied.
- [ ] Run the acceptance-test SQL and save the console output.
- [ ] Run the query portfolio and compare key outputs to the expected sample values.
- [ ] Inspect selected query plans using representative data.
- [ ] Have another reviewer complete the correctness, safety, security, performance, and operability checklist.
- [ ] Record database version, migration sequence, source batch, test date, reviewer, unresolved issues, and release decision.
- [ ] Confirm backups, restore procedure, monitoring, and application integration before any production proposal.

The checked boxes above are a learner's release procedure, not a claim that these actions have already been performed. Save actual command output and reviewer evidence as part of the final project record.

## Practical lab: secure and present Northstar

### Task A — Install the reporting roles and views

Apply the security script to a dedicated database using an administrative role that can create roles and set the reporting-owner role. Review each grant before execution.

### Task B — Provision an analyst login

Create a login role in the deployment environment, grant membership in northstar_analyst, and supply its credential through a secret-management process. Do not add a password to the repository.

### Task C — Verify permissions

Connect as the analyst login. Query the four reporting views. Confirm that direct access to northstar.sales_order and the other operational tables is denied.

### Task D — Run the acceptance tests

Run the SQL test file after the sample import and reporting views exist. Capture the output and record the PostgreSQL version. Investigate any failed assertion before changing the expected value.

### Task E — Perform the independent review

Select at least one query, one migration, one data-loading step, and the access model. Ask a reviewer to work through the five review areas and document findings.

### Task F — Prepare the stakeholder handover

Complete the handover note with actual environment details and test evidence. Clearly label unexecuted tests, missing integrations, and decisions that require business approval.

## Common mistakes

- **Giving analysts direct SELECT on all base tables:** expose only the approved reporting views.
- **Creating a view under an uncontrolled owner:** the owner determines access to underlying relations for an ordinary view.
- **Putting passwords into SQL files:** credentials belong in a secure deployment process.
- **Testing as a superuser:** privileged identities can bypass the very boundary being tested.
- **Assuming a test file has passed because it exists:** record actual execution output.
- **Checking only row counts:** compare measures and, where appropriate, complete result sets.
- **Using RLS without an ownership model:** define which rows belong to which identity before writing a policy.
- **Calling a sample-data match a production reconciliation:** explain payment timing and accounting limitations.
- **Tuning indexes from a tiny dataset:** use representative data and workload evidence.
- **Declaring production readiness after a content review:** database execution, access, backups, monitoring, deployment, and recovery require separate proof.

## Knowledge check

**1. Why does the analyst receive access to views instead of the six operational tables?**

The views expose only the approved reporting fields and measures. The analyst does not need permission to inspect or change every operational record.

**2. Why is northstar_report_owner a non-login role?**

It holds reusable object privileges and owns the reporting views. People and services use separate login identities that receive membership in the analyst group.

**3. Why does an ordinary view require careful ownership review?**

Its underlying relation privileges are normally checked using the view owner's privileges. A view created by an overly powerful or untrusted owner can expose more than intended.

**4. Why is row-level security not included in this project?**

There is no tenant, region, or row-ownership rule in the agreed data model. A restricted shared reporting interface is the appropriate current control.

**5. Why should the analyst permission test include a forbidden query?**

A permitted view query proves only that the intended path works. A denied base-table query helps prove that the analyst cannot bypass the view boundary.

**6. What is the difference between a test being authored and a test being executed?**

An authored test defines an assertion. An executed test has actually run against a stated database and produced recorded output.

**7. Why is the sample's INR 684.00 payment total not a universal finance rule?**

The sample uses a deliberately simple set of captures and refunds. Real payment operations may include timing differences, partial settlements, fees, and other event types.

**8. What evidence should accompany a production release decision?**

Migration results, test output, access checks, reviewed query plans, environment details, backup and restore evidence, monitoring arrangements, and an independent review.

## Lesson takeaways

- Separate login identities from non-login group roles.
- Give analysts access to approved views instead of operational tables.
- Ensure the view owner has only the base-table privileges needed to create those views.
- Keep credentials out of source control and test with the actual analyst identity.
- Translate business requirements into repeatable assertions with known sample expectations.
- Review correctness, data safety, security, performance, and operability independently.
- Record real execution evidence; authored scripts are not proof of successful execution.
- Present the business value, definitions, sample findings, exclusions, and unresolved risks in a clear handover.

## Key terminology

| Term | Meaning |
|---|---|
| Authentication | Establishing which identity is connecting |
| Authorization | Deciding what an identity is allowed to do |
| Group role | A reusable non-login role that collects privileges |
| Reporting view | A named query that exposes an approved set of data |
| View owner | The role whose privileges are normally used for underlying relations of an ordinary view |
| Least privilege | Giving an identity only the access needed for its task |
| Test assertion | A rule that must be true for a test to pass |
| Deterministic fixture | Controlled test data that produces repeatable expected results |
| Regression test | A test that checks previously correct behaviour still holds |
| Release evidence | Recorded proof of build, test, security, and review activities |
| Stakeholder handover | A clear explanation of the solution, findings, controls, limits, and next steps |

## Further reading

- [PostgreSQL role attributes](https://www.postgresql.org/docs/current/role-attributes.html) — login roles and role capabilities.
- [PostgreSQL privileges](https://www.postgresql.org/docs/current/ddl-priv.html) — object privileges and grants.
- [PostgreSQL CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html) — view ownership, options, and security behaviour.
- [PostgreSQL privilege inquiry functions](https://www.postgresql.org/docs/current/functions-info.html) — checking effective permissions.
- [PostgreSQL DO](https://www.postgresql.org/docs/current/sql-do.html) — executing procedural assertion blocks.
- [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html) — query-plan inspection.
