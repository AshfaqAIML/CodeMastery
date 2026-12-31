# Northstar reporting security

This folder contains the one-time PostgreSQL setup for the capstone's read-only reporting boundary.

## Roles

- northstar_report_owner — NOLOGIN group role. It owns the reporting schema and views and has SELECT on the six Northstar operational tables.
- northstar_analyst — NOLOGIN group role. It has USAGE on northstar_reporting and SELECT on approved views only.
- northstar_analyst_app — example LOGIN identity created separately by the database administrator and granted membership in northstar_analyst.

## Installation

Apply this script only once in a dedicated capstone database after the five destination migrations have been applied:

~~~bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 001_create_reporting_roles_and_views.sql
~~~

The installer must be able to create roles and set role northstar_report_owner after creating it. A trusted database administrator can perform the operation. Do not grant superuser to an application or reporting identity.

The script creates four reporting views:
- store_monthly_scorecard
- product_performance
- customer_activity
- payment_reconciliation_by_order

The views are ordinary PostgreSQL views owned by northstar_report_owner. PostgreSQL checks access to their underlying relations using the view owner's privileges. That owner has SELECT on the six base tables; northstar_analyst has no direct base-table privileges and is not granted USAGE on the northstar schema.

The script uses a security-barrier view option. This is an additional view planning boundary, not a replacement for role privileges or a complete row-level security model.

## Provision a login

Create the login identity in the target database environment. This example intentionally contains no password:

~~~sql
CREATE ROLE northstar_analyst_app LOGIN;
GRANT northstar_analyst TO northstar_analyst_app;
GRANT CONNECT ON DATABASE northstar_capstone TO northstar_analyst_app;
~~~

Replace northstar_capstone with the actual database name. Configure authentication through a secret manager, password prompt, certificate, or the platform's approved identity mechanism. Never commit credentials to the repository.

## Manual permission verification

Connect using the actual analyst login and run the allowed query:

~~~sql
SELECT *
FROM northstar_reporting.store_monthly_scorecard
ORDER BY month_start, store_code;
~~~

Then run the direct-table query:

~~~sql
SELECT *
FROM northstar.sales_order;
~~~

The view query should succeed. The operational-table query should fail with a permission error. Perform this check using the analyst identity, not a superuser, database owner, or role that inherits additional privileges.

The automated Lesson 5 tests inspect effective privileges using has_schema_privilege and has_table_privilege. They do not replace a manual integration test with the real login.

## Scope and limitations

The model is read-only and shared: every analyst sees the same approved reporting views. There is no tenant or region ownership attribute in the capstone, so row-level security is not implemented. If different analysts need different rows, define the row-ownership rule and the identity context first, then add and test an appropriate RLS policy.

This is a teaching setup, not a complete enterprise identity or audit design. Review role memberships, database CONNECT grants, default privileges, backups, and deployment ownership in the actual environment.
