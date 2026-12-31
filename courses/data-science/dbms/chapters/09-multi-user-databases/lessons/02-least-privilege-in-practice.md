---
lesson_id: DBMS-CH09-L02
title: "Least Privilege in Practice"
chapter_id: DBMS-CH09
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 2
---

# Least Privilege in Practice

A database account should be able to do its job—and little else. A support employee may need to see an order's status and add a note. That does not mean the same account should be able to read payment references, change invoice totals, or create database objects.

This lesson turns that idea into a working permission design. You will grant access at the correct level, test what is allowed, deliberately test what must be denied, and make sure future tables do not accidentally receive wider access than intended.

The examples use PostgreSQL. The ideas—separate identities, narrowly scoped permissions, positive and negative tests, and controlled ownership—apply to database security more broadly, although exact syntax differs between products.

## Learning Objectives

By the end of this lesson, you should be able to:

- Distinguish schema access from table and column access.
- Grant only the operations and columns needed for a role's job.
- Explain how role membership contributes to effective permissions.
- Test both successful operations and operations that must fail.
- Explain what REVOKE changes and why inherited permissions still matter.
- Configure and review default privileges for objects created in the future.

## Prerequisites

Complete Lesson 9.1, **Users, Roles and Grants**. You should understand the difference between a login role, a group role, an object owner, and a SQL privilege.

You also need basic SQL skills: reading rows with SELECT and changing a row with UPDATE. All commands in this lesson should be practised in a disposable learning database, not in a production system.

## The Least-Privilege Rule

*Least privilege* means giving a person, application or process only the access required for its assigned task, for only as long as that access is needed.

Think of a workplace. A receptionist may see appointment times but should not open payroll records. An accountant may see invoice totals but may not change database structure. A system administrator may manage database objects, but an application should not normally connect using that administrator's account.

The database equivalent is to separate responsibilities:

| Responsibility | Example capability | Capability that should not be assumed |
|---|---|---|
| Customer support | Read approved order fields and update a support note | Read payment references or alter invoice totals |
| Reporting | Read approved reporting fields and totals | Change operational records |
| Application service | Perform the specific inserts or updates required by its API | Create roles or alter tables |
| Database owner | Own and maintain database objects | Be used as the normal application login |

A permission design is not complete just because the required query succeeds. It is complete only when the unrequired queries fail as well.

## Understand the Permission Layers

PostgreSQL checks access at more than one level. Passing one check does not automatically pass the next.

### Database connection

The role first needs permission to connect to the database. The CONNECT privilege controls this. Authentication answers a different question: whether the client has proved its identity. A role can authenticate successfully and still lack permission to use a particular schema or table.

### Schema access

A *schema* is a named container for database objects such as tables and views. The USAGE privilege on a schema allows a role to look up objects inside it by name. It does not grant permission to read or change the rows in those objects.

The CREATE privilege on a schema allows a role to create new objects there. It is not the same as being the owner of an existing table, and it should not be granted to an ordinary application role without a clear reason.

### Table privileges

A table privilege controls an operation on a table. Common examples are SELECT, INSERT, UPDATE and DELETE. Other privileges include TRUNCATE, REFERENCES and TRIGGER.

A table-level SELECT grant is broad: it allows reading every column in that table. A table-level UPDATE grant is also broad: it allows updating any column for which the operation is otherwise valid.

### Column privileges

For privileges that support column-level grants, PostgreSQL can narrow access to named columns. For example, a support role can be allowed to read an order number and status, and update only the support_note column.

Column-level grants are useful only when a broad table-level grant does not already provide the same access. A table-level SELECT grant is not cancelled by trying to revoke SELECT on one column. Start with no broad grant, then grant the specific columns needed.

### Ownership and administrative power

Ownership is not just another ordinary table privilege. The owner has inherent powers over the object, including the ability to change or remove its definition. A database superuser can also bypass ordinary privilege checks.

For that reason, application logins should not own the tables they use and should not be superusers. Keep object ownership in a separate, controlled role.

## Worked Example: A Support Team and a Reporting Team

Imagine an order database with a table named sales.orders. It contains:

- order_id — the order identifier;
- status — the current order status;
- customer_display_name — the name support staff need to recognise the customer;
- payment_reference — a sensitive payment-related reference;
- support_note — a note written by support staff;
- invoice_total — the amount used by finance and reporting.

We will create two group roles:

- app_support can read the fields needed to handle an order and update support_note.
- app_reporting can read approved reporting fields, including invoice_total, but cannot change the order.

The login roles support_login and reporting_login receive their capabilities through group-role membership. The separate db_owner role owns the schema and its tables.

### Create the practice roles and schema

Run this setup in a new practice database as a database administrator. Role names are cluster-wide, so choose different names or use a fresh local PostgreSQL instance if these names already exist. The LOGIN roles below demonstrate role structure; configure your local authentication method and credentials separately. Never put real passwords in a lesson, source file or Git commit.

```sql
CREATE ROLE db_owner NOLOGIN;
CREATE ROLE app_support NOLOGIN;
CREATE ROLE app_reporting NOLOGIN;

CREATE ROLE support_login LOGIN;
CREATE ROLE reporting_login LOGIN;

GRANT app_support TO support_login;
GRANT app_reporting TO reporting_login;

CREATE SCHEMA sales AUTHORIZATION db_owner;
```

The NOLOGIN roles are permission groups, not accounts used by a person to connect. The LOGIN roles represent the database identities used by the two application connections. Membership lets each login receive the capabilities assigned to its group role. This example assumes the login roles inherit their group-role privileges; role membership options can be configured differently, so always verify the effective result.

### Create the table as its owner

Switch to the dedicated owner role before creating the table. A database superuser can do this directly. In a more restricted environment, use an approved owner session or arrange the required role membership first.

```sql
SET ROLE db_owner;

CREATE TABLE sales.orders (
    order_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    status text NOT NULL,
    customer_display_name text NOT NULL,
    payment_reference text NOT NULL,
    support_note text,
    invoice_total numeric(12, 2) NOT NULL
        CHECK (invoice_total >= 0)
);

INSERT INTO sales.orders
    (status, customer_display_name, payment_reference, support_note, invoice_total)
VALUES
    ('Awaiting dispatch', 'Amina Khan', 'PAY-EXAMPLE-001',
     'Customer asked for an update', 1250.00);

RESET ROLE;
```

The sample payment reference is fictional. Do not use real payment credentials or secrets as practice data.

### Grant the narrow permissions

Now return to the owner role and apply the access policy. First remove any schema access that may have been granted to PUBLIC, then grant the two application groups the schema access they need.

```sql
SET ROLE db_owner;

REVOKE ALL ON SCHEMA sales FROM PUBLIC;

GRANT USAGE ON SCHEMA sales
TO app_support, app_reporting;
```

The support group receives SELECT on only the columns it needs and UPDATE on only the note column:

```sql
GRANT SELECT
    (order_id, status, customer_display_name, support_note)
ON sales.orders
TO app_support;

GRANT UPDATE (support_note)
ON sales.orders
TO app_support;
```

The reporting group receives SELECT on its approved reporting columns:

```sql
GRANT SELECT
    (order_id, status, customer_display_name, invoice_total)
ON sales.orders
TO app_reporting;

RESET ROLE;
```

Notice what is not granted:

- Neither group receives SELECT on payment_reference.
- Neither group receives UPDATE on invoice_total.
- Neither group receives CREATE on the sales schema.
- Neither group receives ownership of the orders table.
- Neither group receives a grant option that would let it pass these privileges to other roles.

This is more deliberate than granting ALL PRIVILEGES and trying to remove dangerous permissions afterwards.

## The Permission Matrix

The matrix summarises the intended result. “Allowed” means the group has the specific capability; it does not mean it has unrestricted access to the whole table.

![Least-privilege permission matrix showing the allowed and denied actions for support and reporting roles](../assets/svg/02-least-privilege-permission-matrix.svg)

**Figure:** Support can read approved order fields and update support notes. Reporting can read approved order and invoice fields. Both roles are denied access to the payment reference and invoice updates, and neither is allowed to create or alter schema objects.

## Verify Effective Permissions

Do not verify a permission design only while connected as the database owner or a superuser. Those accounts can bypass the checks that an application login must pass.

Open a separate connection as support_login. If your local setup does not yet allow that login to connect, configure its authentication securely before continuing. Then run:

```sql
SELECT
    current_user,
    pg_has_role(current_user, 'app_support', 'USAGE')
        AS receives_support_role,
    has_schema_privilege(current_user, 'sales', 'USAGE')
        AS can_use_sales_schema,
    has_column_privilege(
        current_user, 'sales.orders', 'order_id', 'SELECT'
    ) AS can_read_order_id,
    has_column_privilege(
        current_user, 'sales.orders', 'payment_reference', 'SELECT'
    ) AS can_read_payment_reference,
    has_column_privilege(
        current_user, 'sales.orders', 'support_note', 'UPDATE'
    ) AS can_update_support_note,
    has_column_privilege(
        current_user, 'sales.orders', 'invoice_total', 'UPDATE'
    ) AS can_update_invoice_total;
```

For the intended support role, the important results are:

| Check | Expected result |
|---|---|
| Receives the app_support role | true |
| Can use the sales schema | true |
| Can read order_id | true |
| Can read payment_reference | false |
| Can update support_note | true |
| Can update invoice_total | false |

These functions check effective privileges, including privileges received through role membership. They are useful for automated permission tests as well as manual investigation.

### Run an operation that should succeed

Still connected as support_login:

```sql
SELECT order_id, status, customer_display_name, support_note
FROM sales.orders;

UPDATE sales.orders
SET support_note = 'Customer contacted; dispatch date explained'
WHERE order_id = 1;
```

Both statements should succeed. The support role can read the allowed columns and update the note.

### Run operations that should fail

Run each statement separately as support_login:

```sql
SELECT payment_reference
FROM sales.orders;
```

Expected result: PostgreSQL reports a permission error because the support role has no SELECT privilege on payment_reference.

Now try to alter an invoice total:

```sql
UPDATE sales.orders
SET invoice_total = 999.00
WHERE order_id = 1;
```

Expected result: PostgreSQL reports a permission error because the support role has no UPDATE privilege on invoice_total.

A permission error here is the expected security result, not a failed lesson. It proves that the database is enforcing the boundary rather than relying only on the application's interface.

Connect separately as reporting_login and verify that it can read order_id, status, customer_display_name and invoice_total. It should not be able to read payment_reference or update support_note.

## Role Membership Changes Effective Access

A login's effective permissions are not necessarily limited to grants made directly to that login. They can also come from:

- roles of which it is a member;
- roles inherited through other memberships;
- privileges granted to PUBLIC.

This is why role membership needs the same attention as object-level grants. A carefully restricted login can still receive a broad capability through an unrelated group role.

The function pg_has_role can help inspect membership and whether a role's privileges are immediately available. Its USAGE test asks whether the privileges of the named role are available without first changing the current role. MEMBER and SET answer different questions, so do not treat them as interchangeable.

When troubleshooting, inspect the complete role-membership chain and test using the actual login. Removing one direct grant is not enough if another membership path still supplies the same privilege.

## What REVOKE Does—and Does Not Do

GRANT adds a privilege. REVOKE removes a grant from the named grantee. For example, the owner can remove the support group's note-update privilege:

```sql
REVOKE UPDATE (support_note)
ON sales.orders
FROM app_support;
```

The support login should now fail the support-note update test, provided no other role or PUBLIC grant supplies UPDATE on that column.

To restore the intended practice setup:

```sql
GRANT UPDATE (support_note)
ON sales.orders
TO app_support;
```

Three details matter:

1. REVOKE changes the grant named in the statement; it does not erase every possible route to the same permission.
2. A privilege inherited from another role or PUBLIC may still make the operation possible.
3. REVOKE does not remove object ownership. Ownership is a separate form of authority.

Avoid using broad REVOKE statements as a substitute for understanding the current grants. Inspect the grants, identify their grantors and sources, then test the effective permissions again.

## Default Privileges Apply to Future Objects

A common operational mistake is to configure permissions on today's tables and forget the next table created by a migration. PostgreSQL provides ALTER DEFAULT PRIVILEGES to define grants for future objects created by a particular role.

For example, the owner can arrange for the reporting group to read future tables created by db_owner in the sales schema:

```sql
SET ROLE db_owner;

ALTER DEFAULT PRIVILEGES IN SCHEMA sales
GRANT SELECT ON TABLES TO app_reporting;

RESET ROLE;
```

This is a rule for future tables created by db_owner in sales. It does not retroactively change the permissions on sales.orders, and it does not automatically govern tables created by a different owner role.

Create a simple future reporting table as db_owner:

```sql
SET ROLE db_owner;

CREATE TABLE sales.daily_summary (
    summary_date date PRIMARY KEY,
    order_count integer NOT NULL,
    gross_total numeric(12, 2) NOT NULL
);

RESET ROLE;
```

A new connection as reporting_login should now be able to read sales.daily_summary because the default privilege applies to that new table. The support group does not receive that reporting grant.

### A safety warning about broad defaults

The example above grants table-level SELECT on every future table created by db_owner in sales. That means every column on each such table is readable by app_reporting.

This is safe only when the schema's future tables are deliberately designed for that audience. If later tables may contain sensitive fields, do not apply a broad default SELECT grant to the entire schema. Use a separate reporting schema, explicitly grant access to approved views, or issue narrow grants after each table is reviewed.

Default privileges are a convenience for consistent access; they are not a substitute for reviewing the data model.

## Inspect Grants with PostgreSQL Tools

When using the psql terminal, these commands provide a quick view of the grants:

```psql
\dn+ sales
\dp sales.orders
```

- \dn+ displays schema information, including access privileges.
- \dp displays table, view and sequence access privileges.

For more precise automated checks, use has_schema_privilege, has_column_privilege, has_table_privilege and pg_has_role. Use has_column_privilege when your design deliberately grants only named columns.

Keep a permission matrix with the database migration or infrastructure code. Review it when a new application feature, table, column or job role is introduced. A grant that was correct six months ago may no longer match the current application.

## Common Mistakes

- **Granting ALL PRIVILEGES for convenience.** This gives an application more power than its task requires. Start from the exact operation and columns it needs.
- **Confusing schema USAGE with table SELECT.** A role can resolve a table name but still be denied access to its rows.
- **Granting table-level SELECT and trying to hide one column with REVOKE.** A broad table grant still permits the column read. Avoid the broad grant in the first place.
- **Testing only as an administrator.** An owner or superuser does not represent an ordinary application login.
- **Checking only successful operations.** A secure policy also tests that forbidden operations fail.
- **Forgetting role membership.** A permission can arrive through another group role or PUBLIC.
- **Assuming default privileges are retroactive.** They affect future objects created by the configured owner role.
- **Using the owner account for application traffic.** Application accounts should not own tables or perform schema administration.
- **Forgetting other database objects.** Table privileges do not automatically grant every related sequence privilege. Review the sequence permissions needed by the application's exact insert or sequence-use pattern.

## Practical Exercise

Design a least-privilege policy for a small clinic appointment system. It contains patients, appointments, clinician notes and invoices.

Create three group roles:

- reception_staff — may see appointment times and patient display names, and may update appointment status;
- clinicians — may see the patient and appointment details needed for care, and may update clinician notes;
- finance_reporting — may read approved invoice fields but may not change clinical notes.

Your submission should contain:

1. A permission matrix with rows for tables or columns and columns for each group role.
2. The minimum GRANT statements needed for schema, table and column access.
3. At least two successful tests for each role.
4. At least two denied-operation tests for each role.
5. A short explanation of how role membership affects effective privileges.
6. A default-privilege decision: state which owner role creates future objects and whether a broad default grant is safe for this schema.
7. A short review explaining how you would detect an accidental grant to PUBLIC.

Do not use real patient information. Use fictional test rows and a disposable database.

## Knowledge Check

**Question 1.** A role has USAGE on the sales schema but no privileges on sales.orders. Can it read rows from the table? Explain the separate checks.

**Question 2.** Support needs to update support_note but must not change invoice_total. Which PostgreSQL privilege syntax can express this boundary?

**Question 3.** A support login cannot read payment_reference directly, but it belongs to another role that has table-level SELECT on orders. What should you expect, and how would you investigate?

**Question 4.** An administrator adds a new table next week. Will an ALTER DEFAULT PRIVILEGES command affect that table if a different owner role creates it? Why?

**Question 5.** Why should a permission test include both a successful query and a query that is expected to fail?

### Worked Answers

1. No. Schema USAGE permits the role to look up objects in the schema. The role also needs the relevant table or column privilege.
2. Grant UPDATE on the named column only, such as GRANT UPDATE (support_note) ON sales.orders TO app_support. Do not grant table-level UPDATE to that role.
3. The additional role can supply the missing privilege, so the query may succeed. Inspect all role memberships and PUBLIC grants, then test the effective privilege as the actual login.
4. No. Default privileges are associated with the role that creates the object. Configure defaults for the actual owner role or explicitly grant privileges after creation.
5. A successful test proves that the required work remains possible. A denied test proves that the policy blocks access outside the role's responsibility.

## Lesson Summary

Least privilege is a design discipline, not a single SQL command.

- Schema USAGE, table privileges and column privileges answer different questions.
- Group roles make responsibilities easier to manage, but their membership paths affect effective access.
- Column-level grants can limit which fields a role reads or updates when no broad table-level grant overrides the boundary.
- Positive and negative tests should run as the actual application login.
- REVOKE removes a specified grant but does not remove other access paths or ownership.
- Default privileges apply to future objects created by a specified owner role; review their scope carefully.
- Keep application accounts separate from owners and administrators.

A good permission policy can be explained as a matrix, implemented with narrow grants and verified with repeatable tests.

## Key Terminology

| Term | Meaning |
|---|---|
| Least privilege | Giving an identity only the capabilities required for its task. |
| Schema | A named container for database objects. |
| USAGE | Schema privilege that permits object lookup; it does not grant table-row access. |
| Object privilege | Permission to perform an operation on a database object, such as SELECT or UPDATE. |
| Column privilege | A supported object privilege limited to named table columns. |
| Role membership | A relationship through which a login may receive another role's privileges. |
| Effective privilege | The permission the current identity can actually use after grants, memberships and PUBLIC are considered. |
| REVOKE | SQL command that removes a specified grant. |
| Default privileges | Grants configured for future objects created by a particular role. |
| Object owner | The role that owns an object and has inherent powers to manage its definition. |
| Negative test | A deliberate attempt that should be rejected by the database. |

## Further Reading

- PostgreSQL 19: [GRANT](https://www.postgresql.org/docs/19/sql-grant.html)
- PostgreSQL 19: [REVOKE](https://www.postgresql.org/docs/19/sql-revoke.html)
- PostgreSQL 19: [ALTER DEFAULT PRIVILEGES](https://www.postgresql.org/docs/19/sql-alterdefaultprivileges.html)
- PostgreSQL 19: [Schemas and Privileges](https://www.postgresql.org/docs/19/ddl-schemas.html)
- PostgreSQL 19: [Access Privilege Inquiry Functions](https://www.postgresql.org/docs/19/functions-info.html)
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — role-based access control and database security.
