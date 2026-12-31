---
lesson_id: SQL-CH21-L02
chapter_id: SQL-CH21
course_id: SQL
title: "Views and Row-Level Security"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 2
tags: [sql, postgresql, security, views, row-level-security, rls]
---

# Views and Row-Level Security

![Views as controlled database interfaces](../assets/05-view-as-controlled-interface.svg)

## Learning Objectives

By the end of this lesson, learners should be able to create views as controlled data interfaces, explain view-owner and invoker behaviour, configure row-level security policies, and test permitted and denied access with representative roles.

## Prerequisites

Learners should understand SELECT queries, joins, schemas, roles, and table privileges. The preceding lesson on least-privilege access provides the role and grant foundations.

## Why views and row-level security matter

A database table may contain far more information than a particular user or application should see. A customer-support employee might need to see an order number, status, and delivery date, but not payment credentials or internal fraud notes. A regional manager might need sales records for their own region without being able to query another region's records.

Two PostgreSQL features help implement these boundaries:

- A **view** presents a query as a named database object. It can expose selected columns, calculated values, filtered rows, or a combination of tables.
- **Row-level security (RLS)** applies policies that determine which rows a role can see or modify through ordinary table operations.

Views and RLS solve related but different problems. A view is often used to provide a stable, restricted interface to data. RLS enforces row access rules at the table level. They can be combined, but their security behaviour depends on view options, ownership, privileges, and the role executing the underlying query.

## Creating a view as a data interface

Suppose an order table contains private and operational fields:

```sql
CREATE SCHEMA sales;

CREATE TABLE sales.orders (
    order_id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id    bigint NOT NULL,
    region_code    text NOT NULL,
    status         text NOT NULL,
    order_total    numeric(12, 2) NOT NULL,
    payment_token  text,
    internal_note  text,
    created_at     timestamptz NOT NULL DEFAULT now()
);
```

A support team may only need a subset of these columns. Create a view that exposes the required fields:

```sql
CREATE VIEW sales.support_orders AS
SELECT
    order_id,
    customer_id,
    status,
    order_total,
    created_at
FROM sales.orders;
```

Then grant access to the view rather than to the underlying table:

```sql
GRANT USAGE ON SCHEMA sales TO support_reader;
GRANT SELECT ON sales.support_orders TO support_reader;
REVOKE ALL ON sales.orders FROM support_reader;
```

The view becomes a controlled interface. The support role can query the exposed columns without receiving direct table privileges. A view can also join multiple tables, rename columns, compute derived values, and hide implementation details from applications.

![Table columns exposed through a restricted view](../assets/06-view-column-projection.svg)

A view is not automatically a complete security boundary. Its behaviour depends on whether it is a normal view or a security-invoker view, who owns it, and which privileges are checked when the underlying relations are accessed.

## View security: owner and invoker

By default, PostgreSQL views use the privileges of the view owner when checking access to underlying relations. This can allow a user with permission to select from the view to access selected data even when that user lacks direct privileges on the base table. That is useful for controlled interfaces, but it means the view definition and owner privileges must be reviewed carefully.

PostgreSQL also supports security-invoker views:

```sql
CREATE VIEW sales.my_orders
WITH (security_invoker = true) AS
SELECT
    order_id,
    customer_id,
    status,
    order_total
FROM sales.orders;
```

With `security_invoker = true`, underlying permission checks use the invoking user rather than the view owner. This changes the security model: callers generally need the necessary privileges on underlying objects. It is not a magic way to hide data from a caller who already has broad base-table privileges.

Another important option is `security_barrier`. It is designed to prevent certain query transformations from allowing potentially leaky functions or operators to observe rows that a view's WHERE condition would otherwise filter. It can be relevant when a view is intended to enforce row filtering. It may affect query optimisation, so use it deliberately and test performance.

```sql
CREATE VIEW sales.public_order_summary
WITH (security_barrier = true) AS
SELECT
    order_id,
    region_code,
    status,
    created_at
FROM sales.orders
WHERE status <> 'cancelled';
```

Do not confuse `security_barrier` with RLS. A security-barrier view controls how the view's conditions interact with query optimisation; it does not replace a complete access policy.

## Updatable views and controlled writes

Some simple PostgreSQL views are automatically updatable. For example, a view based on one table that selects a subset of columns and does not contain grouping, aggregates, DISTINCT, or other disqualifying constructs may support INSERT, UPDATE, and DELETE.

```sql
CREATE VIEW sales.order_status_editor AS
SELECT order_id, status
FROM sales.orders;

GRANT SELECT, UPDATE (status)
ON sales.order_status_editor
TO order_status_editor;
```

The exact privileges required for operations through a view depend on the view and PostgreSQL's privilege checks. Test the behaviour with the actual application role. For more complex write logic, use an `INSTEAD OF` trigger on the view or a carefully designed function, but these introduce additional security and maintenance considerations.

A view that exposes only a subset of columns does not necessarily mean the user is permitted to update only those columns through every possible path. Ensure the role has no direct base-table privileges that bypass the view's intended boundary.

## Row-level security fundamentals

RLS lets you define policies that filter which rows a role may access or change. Enable it on a table:

```sql
ALTER TABLE sales.orders ENABLE ROW LEVEL SECURITY;
```

When RLS is enabled, normal access to rows is governed by applicable policies. If RLS is enabled and no policy permits an operation, PostgreSQL applies default-deny behaviour for roles subject to RLS. Table owners normally bypass RLS unless row security is forced. Superusers and roles with the `BYPASSRLS` attribute also bypass it.

![RLS policy evaluation and default deny](../assets/07-rls-policy-gate.svg)

This makes role design critical. An application must not connect as the table owner or as a superuser if the intention is to enforce RLS for that application. A dedicated runtime role should have only the table privileges and policy access it needs.

## A policy for regional access

Assume each user is assigned a region. For illustration, the current database session uses a setting called `app.region_code`. A policy can compare each row's region with that setting:

```sql
CREATE POLICY orders_region_read
ON sales.orders
FOR SELECT
TO regional_reader
USING (
    region_code = current_setting('app.region_code', true)
);
```

The `USING` expression determines which existing rows are visible or eligible for an operation. The second argument to `current_setting` makes the setting lookup return NULL rather than raising an error if the setting is missing. A comparison to NULL does not evaluate to true, so the policy does not expose rows when the setting is absent.

Grant ordinary table privileges as well:

```sql
GRANT SELECT ON sales.orders TO regional_reader;
```

RLS does not replace ordinary privileges. A query generally needs both the table privilege and an applicable RLS policy.

A session setting is only trustworthy if the application controls how it is set. If a user can freely choose their own region setting, they may simply change it to another region. Do not treat a client-controlled custom setting as proof of identity or authorization. For a robust multi-tenant system, derive tenant identity from a trusted authentication layer and ensure untrusted clients cannot select arbitrary tenant context. Common approaches include tightly controlled connection handling, separate database identities for tenants or trusted services, and carefully designed functions or policies. Test the design under the exact connection-pooling model used in production.

## USING and WITH CHECK

RLS policies can define both visibility rules and rules for new row values:

- `USING` controls which existing rows are visible or eligible for UPDATE and DELETE.
- `WITH CHECK` controls which proposed rows may be inserted or produced by an update.

For example, permit a regional writer to insert orders only into its assigned region:

```sql
CREATE POLICY orders_region_insert
ON sales.orders
FOR INSERT
TO regional_writer
WITH CHECK (
    region_code = current_setting('app.region_code', true)
);
```

An update policy may use both clauses:

```sql
CREATE POLICY orders_region_update
ON sales.orders
FOR UPDATE
TO regional_writer
USING (
    region_code = current_setting('app.region_code', true)
)
WITH CHECK (
    region_code = current_setting('app.region_code', true)
);
```

The first condition limits which existing rows can be targeted. The second prevents an update from moving a row into a region the role is not authorised to write. If `WITH CHECK` is omitted for an applicable policy, PostgreSQL's policy rules determine the check expression from the USING expression where appropriate; explicitly specifying it often makes the intended boundary easier to review.

![USING versus WITH CHECK](../assets/08-using-vs-with-check.svg)

## Policy commands and combination rules

A policy can apply to all commands or to a specific command:

```sql
CREATE POLICY orders_region_access
ON sales.orders
FOR ALL
TO regional_operator
USING (
    region_code = current_setting('app.region_code', true)
)
WITH CHECK (
    region_code = current_setting('app.region_code', true)
);
```

Policies can be permissive or restrictive. Permissive policies are combined using OR: a row is allowed if at least one applicable permissive policy allows it. Restrictive policies are combined using AND with the permissive result: every applicable restrictive policy must also allow the row. At least one permissive policy must allow access for a row to pass the policy set.

This distinction matters when policies are added over time. A new permissive policy may widen access because it adds another OR condition. A restrictive policy can narrow access by adding an additional AND condition.

![Permissive OR and restrictive AND policy logic](../assets/09-policy-combination.svg)

Do not assume that multiple policies automatically make security stricter. Review the policy combination type, command, target roles, USING expression, and WITH CHECK expression together.

## FORCE ROW LEVEL SECURITY and ownership

Table owners ordinarily bypass RLS. To subject the owner to policies during normal access, use:

```sql
ALTER TABLE sales.orders FORCE ROW LEVEL SECURITY;
```

This can be useful for tests and some application designs, but it does not force superusers or roles with `BYPASSRLS` to obey policies. It also does not remove the need to keep the application role separate from the owner.

A good deployment pattern is:

- A migration or owner role owns tables and applies schema changes.
- A runtime role receives only required DML privileges.
- RLS policies target the runtime role or a dedicated group role.
- Tests connect as the real runtime role, not as the owner.
- Administrative bypass roles are restricted and audited.

## Inspecting and testing policies

List policies through PostgreSQL's catalogue view:

```sql
SELECT
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'sales'
ORDER BY tablename, policyname;
```

Inspect table-level RLS flags:

```sql
SELECT
    n.nspname AS schema_name,
    c.relname AS table_name,
    c.relrowsecurity AS rls_enabled,
    c.relforcerowsecurity AS rls_forced
FROM pg_class AS c
JOIN pg_namespace AS n
    ON n.oid = c.relnamespace
WHERE n.nspname = 'sales'
  AND c.relkind IN ('r', 'p');
```

Test both positive and negative cases:

1. A regional user can see rows belonging to the assigned region.
2. The same user cannot see another region's rows.
3. An insert into the permitted region succeeds.
4. An insert into a different region is rejected.
5. An update cannot move a row outside the permitted region.
6. A user with no applicable policy sees no rows when RLS is enabled.
7. The application role is not the table owner and has no RLS bypass attribute.

Use separate test transactions and realistic roles. Testing as a superuser gives misleading results because superusers bypass RLS.

## Views and RLS together

A view can reduce the columns exposed to a user, while RLS limits the rows that reach the query. For example, a regional support view can expose only safe order fields while RLS on the base table restricts the records to the user's region.

However, the combination must be designed with view ownership and invoker behaviour in mind. In particular, PostgreSQL's view owner privilege model can affect how underlying RLS policies are applied. When a view is intended to preserve the caller's security context, consider `security_invoker = true` and test with the actual caller. Ensure the caller has the underlying privileges needed by that model. For every security-sensitive view, test as a low-privilege role and verify that neither view ownership nor a bypass-capable role defeats the intended RLS boundary.

## Common mistakes

- **Treating a view as automatically secure:** a view's owner and options affect underlying privilege checks.
- **Granting base-table access as well as view access:** users may bypass the restricted projection.
- **Using the table owner as the application login:** owners normally bypass RLS.
- **Trusting a client-controlled tenant setting:** users may change the context to access another tenant's rows.
- **Forgetting WITH CHECK:** users may be able to create or move rows outside their permitted scope if the policy is incomplete.
- **Assuming policies combine with AND:** permissive policies combine with OR.
- **Testing only as an administrator:** superuser and bypass roles do not represent ordinary application behaviour.
- **Assuming RLS grants table privileges:** normal GRANT statements are still required.

## Practical exercise

Create a table containing orders for at least three regions. Create a non-owner role named `regional_reader` and a separate role for the table owner. Enable RLS and write a SELECT policy that limits the reader to one region.

Then add a view that exposes only order ID, status, total, and creation date. Test access through the view and directly against the base table. Try changing the session region setting and explain why a client-controlled value is not a trustworthy authorization mechanism in a real multi-tenant application.

Extend the exercise with an INSERT policy using WITH CHECK. Verify that the role cannot insert a row for a different region. Finally, inspect the policy catalogue and record which role owns the table, which role queries it, and whether the view uses invoker security.

## Knowledge check

1. How does a view differ from row-level security?
2. What is the default privilege behaviour for a normal PostgreSQL view's underlying relations?
3. What does `security_invoker = true` change?
4. What is the purpose of `USING` in an RLS policy?
5. How does `WITH CHECK` protect inserted or updated row values?
6. How are permissive and restrictive policies combined?
7. Which important roles can bypass RLS?
8. Why is a client-controlled tenant identifier insufficient as the sole basis for authorization?

## Key takeaways

- Views provide named query interfaces that can expose selected columns and computed data.
- A view's owner and security options affect how underlying privileges are checked.
- RLS filters rows according to policies but does not replace ordinary table privileges.
- USING controls eligible existing rows; WITH CHECK constrains proposed row values.
- Permissive policies combine with OR, while restrictive policies add AND requirements.
- Table owners ordinarily bypass RLS; superusers and BYPASSRLS roles bypass it as well.
- Test security boundaries using the actual low-privilege application roles and realistic connection context.
