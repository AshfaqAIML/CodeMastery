---
lesson_id: DBMS-CH09-L02
title: "Least Privilege in Practice"
chapter_id: DBMS-CH09
course_id: DBMS
status: completed
 curriculum/dbms-22-chapters-visual-expansion
difficulty: "intermediate"
estimated_minutes: 55
=======
 main
order: 2
difficulty: intermediate
estimated_time: "150–180 minutes"
tags: [dbms, postgresql, security, least-privilege, grants, column-privileges, role-testing]
---

# Lesson — Least Privilege in Practice

A database account should be able to do its job—and little else. A support employee may need to see an order's status and add a note. That does not mean the same account should be able to read payment references, change invoice totals, or create database objects.

curriculum/dbms-22-chapters-visual-expansion
This lesson turns that idea into a working permission design. You will grant access at the correct level, test what is allowed, deliberately test what must be denied, and make sure future tables do not accidentally receive wider access than intended.

The examples use PostgreSQL. The ideas—separate identities, narrowly scoped permissions, positive and negative tests, and controlled ownership—apply to database security more broadly, although exact syntax differs between products.
=======
A database role should receive only the access needed to do its job — and no extra power simply because granting it is convenient. A reporting analyst may need to read order totals without seeing private customer notes. An order-entry service may need to add an order and change its status, but it should not be able to delete every order or rewrite a price after approval.

This design principle is called **least privilege**. It turns the role model from the previous lesson into a practical security boundary.

You will work through five connected ideas:

- Access is checked at several layers: database, schema, table, and sometimes individual columns.
- Table-wide permissions and column permissions are different; a narrow column grant does not cancel a broader table grant.
- Sequences and other supporting objects may need their own permissions.
- Permissions for existing objects and permissions for objects created in the future must be managed separately.
- A permission design is not proven by reading its GRANT statements. It must be tested while connected as the actual login identities.

The lab uses PostgreSQL and a fictional order-management application. It creates a read-only analyst and an order operator, gives each a different permission set, and tests both allowed and rejected actions.

The goal is to make access deliberate, understandable, and testable. Connection limits and pooling are covered in the next lesson.

## Why This Lesson Matters

Imagine a shop with three staff members. The cashier can create an order. The accountant can read sales totals. The stock manager can update product quantities. None of them needs the master key to every room.

A database is similar. A broad permission may make an application error disappear today, but it can also make a small software bug or stolen credential much more damaging tomorrow.

Suppose an order-entry application is allowed to read every customer field, insert orders, change prices, delete orders, create tables, and grant access to other users. The application only needs to create an order and update its status. Every extra permission increases the possible damage from a defect, a compromised account, or a mistaken command.

Least privilege asks a simple question:

> What is the smallest set of database actions this identity needs to complete its real job?

The answer should be written down, granted explicitly, and tested.
 main

## Learning Objectives

By the end of this lesson, you should be able to:

curriculum/dbms-22-chapters-visual-expansion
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
=======
- Explain least privilege using a practical example.
- Separate database CONNECT, schema USAGE, table privileges, and column privileges.
- Give different application roles only the operations they require.
- Explain when column-level privileges help and when they do not provide protection.
- Recognise that sequence privileges are separate from table privileges.
- Use PUBLIC, GRANT, and REVOKE carefully.
- Set default privileges for objects created in the future without assuming existing objects are changed.
- Verify permissions with PostgreSQL privilege-checking functions and psql commands.
- Test allowed and denied operations through separate login connections.
- Explain why SET ROLE testing is useful but is not a replacement for testing the real login identity.

## Prerequisites

You should already understand the previous lesson, **Users, Roles and Grants**. In particular, you should know the difference between a LOGIN role used as a connection identity, a NOLOGIN role used to collect permissions, role membership, an object privilege such as SELECT, and ownership of a database object.

You should also be comfortable running basic SQL in PostgreSQL and connecting with psql or a database client.

No production database is required. Use a disposable learning database or a database where you have permission to create roles and schemas. Do not run the lab in a shared production environment.

---

## Least Privilege: Give Each Job Only What It Needs

**Least privilege** means giving an identity the minimum permissions needed for its approved work. It does not mean giving no permissions. It means giving a precise set of permissions that matches a real responsibility.

Consider these jobs:

| Job | Needs | Does not need |
|---|---|---|
| Reporting analyst | Read order totals and selected customer details | Change orders, view private notes, create tables |
| Order operator | Read orders, add orders, update order status | Read every customer field, delete orders, change prices |
| Database object owner | Create and maintain application tables | Be used as the normal application login |

The key is to describe permissions in terms of tasks rather than job titles. Two people called analysts may do different work. Two applications may have different risks even if both read data.

### Start with a permission inventory

Before writing SQL, answer four questions for each identity:

1. Which database must it connect to?
2. Which schema must it use?
3. Which objects must it access?
4. Which operations must it perform on those objects?

A **schema** is a named area inside a database that contains objects such as tables and views. It is like a department's labelled cabinet. A table is one particular record collection inside that cabinet.

The following diagram shows the access layers. Passing one layer does not automatically grant access through the next one.

![The database, schema, table, and column access layers](./02-least-privilege-access-layers.svg)

### The access layers

| Layer | Privilege or control | What it permits |
|---|---|---|
| Server connection | Authentication rules | The client may attempt to establish a connection using the supplied identity. |
| Database | CONNECT | The role may connect to the named database. |
| Schema | USAGE | The role may refer to objects through the schema, subject to object privileges. |
| Schema | CREATE | The role may create objects in the schema. |
| Table or view | SELECT, INSERT, UPDATE, DELETE, and others | The role may perform the named operation on the object. |
| Table column | SELECT, INSERT, UPDATE, REFERENCES on named columns | The role may perform the supported operation only for the named columns, unless a broader table grant also applies. |

These layers are separate.

A role may authenticate successfully and connect to a database but still fail to read a table. It may have SELECT on a table but still be unable to reach it because it lacks USAGE on the containing schema.

Likewise, schema USAGE does not grant permission to read every table in that schema. It only allows the role to look up objects there; object privileges are still checked separately.

### CONNECT is not a promise that every query will work

PostgreSQL commonly grants CONNECT and TEMPORARY on databases to PUBLIC by default. PUBLIC is an implicit group containing all roles, including roles created later. An administrator may change those defaults.

For a database where connection access is managed explicitly, an administrator can grant CONNECT to selected roles:

~~~sql
GRANT CONNECT ON DATABASE training_db
TO access_lab_analyst, access_lab_operator;
~~~

Replace training_db with the actual database name. Do not revoke CONNECT from PUBLIC on a shared database without first checking every application's access requirements. A careless global revoke can disconnect services that were relying on the existing grant.

The important lesson is that database connection access is only one part of authorization. It is not a shortcut around schema and table permissions.

---

## Keep Login Identities Separate from Permission Groups

The previous lesson introduced login roles and non-login group-style roles. Keep that separation when applying least privilege.

A **login identity** represents the connection made by a person or application. A **capability role** collects permissions for a specific job. An **owner role** owns the application's database objects.

![Login identities, capability roles, and a separate owner role](./03-least-privilege-role-separation.svg)

A simple model is:

- access_lab_analyst — a login used by the reporting analyst.
- access_lab_operator — a login used by the order-entry service.
- access_lab_readers — a non-login role holding approved reading permissions.
- access_lab_order_entry — a non-login role holding approved order-entry permissions.
- access_lab_owner — a non-login role that owns the application objects.

The analyst becomes a member of access_lab_readers. The operator becomes a member of access_lab_order_entry. The owner role is not used as an application login.

In modern PostgreSQL, the membership options can make the intended behaviour explicit:

~~~sql
GRANT access_lab_readers TO access_lab_analyst
WITH INHERIT TRUE, SET FALSE, ADMIN FALSE;

GRANT access_lab_order_entry TO access_lab_operator
WITH INHERIT TRUE, SET FALSE, ADMIN FALSE;
~~~

This example means:

- INHERIT TRUE: the login can use the capability role's privileges automatically.
- SET FALSE: the login cannot deliberately switch to that role with SET ROLE through this membership.
- ADMIN FALSE: the login cannot grant or revoke membership in that capability role.

The options are not interchangeable. INHERIT concerns automatic use of privileges. SET controls the ability to change the active role. ADMIN delegates membership administration.

Per-membership INHERIT and SET options are supported in PostgreSQL 16 and later. Check the documentation for the server's major version before reusing the exact syntax on older servers.

A login that inherits a permission group does not become the owner of objects owned by that group. Membership, privilege and ownership remain different concepts.

---

## Table Privileges and Column Privileges

A **table privilege** applies to the table as a whole. A **column privilege** applies only to particular columns for the operations that support column-level control.

The distinction is useful when a table contains fields with different sensitivity levels.

Imagine this customers table:

| customer_id | full_name | email | internal_note |
|---:|---|---|---|
| 101 | Amina Yusuf | amina@example.test | Requires a call before delivery |
| 102 | Bilal Ahmed | bilal@example.test | Payment arrangement recorded |

A reporting analyst may need customer IDs and names to group orders. The analyst may not need email addresses or internal notes.

A table-wide SELECT grant would expose all columns:

~~~sql
GRANT SELECT ON TABLE access_lab.customers
TO access_lab_readers;
~~~

A column-level grant can be narrower:

~~~sql
GRANT SELECT (customer_id, full_name)
ON TABLE access_lab.customers
TO access_lab_readers;
~~~

The analyst can now read the named columns through the granted role:

~~~sql
SELECT customer_id, full_name
FROM access_lab.customers;
~~~

But this query should fail for the analyst:

~~~sql
SELECT email
FROM access_lab.customers;
~~~

And this query should also fail because it requests a column that has not been granted:

~~~sql
SELECT *
FROM access_lab.customers;
~~~

The asterisk requests every column. The role does not have permission to read all of them.

### Which operations support column-level privileges?

PostgreSQL supports column-level forms for SELECT, INSERT, UPDATE, and REFERENCES. Operations such as DELETE and TRUNCATE are table-level operations. You cannot grant a role permission to delete only one particular column from a row. DELETE removes rows, not individual column values.

### A critical rule: a narrow grant does not cancel a broad grant

Suppose a role receives table-wide SELECT from one grant and column-level SELECT on only two columns from another. The table-wide grant still allows the role to read the full table.

A column grant does not subtract permissions from a broader table grant.

This is why a security review must inspect all sources of access:

- direct grants to the login role;
- grants to roles it belongs to;
- grants to PUBLIC;
- inherited grants through membership chains;
- object ownership and powerful role attributes.

Do not assume that one narrow GRANT statement proves the result is narrow.

### Column-level INSERT and UPDATE

Column privileges are also useful for limiting what an application can change.

For example, an order-entry service may be allowed to insert an order's customer, total and status, and later update only the status:

~~~sql
GRANT INSERT (order_id, customer_id, order_total, status)
ON TABLE access_lab.orders
TO access_lab_order_entry;

GRANT UPDATE (status)
ON TABLE access_lab.orders
TO access_lab_order_entry;
~~~

The application can update status but cannot update order_total unless another grant supplies that permission.

For an INSERT statement, list the columns the application is permitted to supply. A column with a default can be omitted so that the database supplies the value. The identity used for the lab has no permission to change an unlisted column.

---

## Supporting Objects Need Their Own Permissions

A common mistake is to grant access to a table and assume that every object used by that table is covered.

A **sequence** is a database object that generates a series of values, often used for identifiers. A table may use a sequence through a SERIAL column or an explicit nextval call.

Table privileges and sequence privileges are separate.

For example, an application may be allowed to insert into a table but still fail when it tries to obtain the next sequence value. When an application genuinely needs direct sequence access, grant the required sequence privilege separately:

~~~sql
GRANT USAGE ON SEQUENCE access_lab.orders_order_id_seq
TO access_lab_order_entry;
~~~

The actual sequence name depends on the table definition. Do not guess it; inspect the table or sequence definition first.

PostgreSQL identity columns have their own insertion behaviour, so a direct grant on the underlying identity sequence is not normally needed just to insert a row while allowing the database to generate the identity value. The lab below uses ordinary integer identifiers to keep the privilege exercise visible and avoid hiding sequence behaviour inside an identity definition.

Other objects can also have their own privileges: functions, procedures, types, schemas and databases. Always identify the object an application is trying to use before granting access.

---

## PUBLIC, GRANT, and REVOKE: Check the Whole Permission Picture

### PUBLIC means every role

PUBLIC is not the same as a schema named public. It is a special grantee that represents all roles.

For example:

~~~sql
GRANT SELECT ON TABLE access_lab.orders TO PUBLIC;
~~~

This makes the table readable by all roles, including roles created in the future, subject to the other access checks. It is usually too broad for private application data.

Check whether PUBLIC has been granted access before assuming that a named role is the only way to reach an object.

### REVOKE removes a grant; it does not erase every possible access path

This statement removes a SELECT grant made directly to a role:

~~~sql
REVOKE SELECT ON TABLE access_lab.orders
FROM access_lab_analyst;
~~~

But the analyst may still have SELECT through access_lab_readers or PUBLIC. A revoke can also be affected by grant-option and grantor relationships.

The correct question is not only, “Did I revoke this grant?” It is, “Can this identity still reach the object through any other grant or membership?”

### ALL PRIVILEGES is not ownership

This statement grants the privileges available for the object type:

~~~sql
GRANT ALL PRIVILEGES ON TABLE access_lab.orders
TO access_lab_operator;
~~~

It does not make access_lab_operator the owner. Ownership includes powers such as changing or dropping the object definition that are not ordinary table privileges.

For least-privilege design, avoid ALL PRIVILEGES unless the role genuinely needs every available privilege. Name the required operations instead.

### GRANT OPTION delegates power

WITH GRANT OPTION allows the recipient of an object privilege to grant that privilege to other roles. This is a delegation feature, not a normal requirement for an application account.

~~~sql
GRANT SELECT ON TABLE access_lab.orders
TO access_lab_operator
WITH GRANT OPTION;
~~~

Do not add WITH GRANT OPTION just to make a permission error disappear. It lets the grantee spread the permission to other roles and makes the access graph harder to control.

---

## Existing Objects and Future Objects Are Different

A grant on all current tables does not automatically apply to tables created next week.

For existing tables, an administrator can grant a privilege to every table currently in a schema:

~~~sql
GRANT SELECT ON ALL TABLES IN SCHEMA access_lab
TO access_lab_readers;
~~~

This statement affects the objects that exist when it runs. It is not a standing rule for every future table.

PostgreSQL provides **default privileges** for future objects. These are permissions automatically applied when a specified role creates new objects.

For example:

~~~sql
ALTER DEFAULT PRIVILEGES
FOR ROLE access_lab_owner
IN SCHEMA access_lab
GRANT SELECT ON TABLES TO access_lab_readers;
~~~

This says that tables and other table-like objects created in the access_lab schema by access_lab_owner should receive SELECT for access_lab_readers.

There are three important details:

1. Default privileges do not change existing objects. Grant access to current tables separately.
2. The rule applies to objects created by the specified owner role. A different role creating a table does not automatically use access_lab_owner's defaults.
3. Schema USAGE is still separate. A role needs the ability to use the schema as well as the privilege on the new object.

For a future sequence, a separate default privilege rule may be appropriate:

~~~sql
ALTER DEFAULT PRIVILEGES
FOR ROLE access_lab_owner
IN SCHEMA access_lab
GRANT USAGE ON SEQUENCES TO access_lab_order_entry;
~~~

Only add this if the application really needs to use those sequences. Default privileges are a convenience for predictable future objects, not a reason to grant broad access in advance.

![Existing objects and future objects receive permissions through different mechanisms](./06-default-privileges-future-objects.svg)

---

## Practical Lab: Build and Test a Three-Role Application

The lab creates a small order-management schema. One login can report on selected customer details and orders. Another can insert orders and update order status. Neither login owns the tables.

Run the commands in a disposable training database. You need an administrator account that is authorised to create roles and set the object-owner role. Do not run the role-creation commands on a shared or production system without approval.

### Part A — Create the roles

Run as a database administrator:

~~~sql
CREATE ROLE access_lab_owner NOLOGIN;
CREATE ROLE access_lab_readers NOLOGIN;
CREATE ROLE access_lab_order_entry NOLOGIN;

CREATE ROLE access_lab_analyst LOGIN;
CREATE ROLE access_lab_operator LOGIN;
~~~

Set passwords interactively in psql rather than placing passwords in a script or repository:

~~~text
\password access_lab_analyst
\password access_lab_operator
~~~

The psql command prompts for the password without requiring it to be stored in the lesson file. In a real application, use an approved secret-management process.

Assign each login to its capability role:

~~~sql
GRANT access_lab_readers TO access_lab_analyst
WITH INHERIT TRUE, SET FALSE, ADMIN FALSE;

GRANT access_lab_order_entry TO access_lab_operator
WITH INHERIT TRUE, SET FALSE, ADMIN FALSE;
~~~

The two logins now inherit different permission groups. Neither is a member of the owner role.

### Part B — Create the schema and tables as the owner

Create a schema owned by the non-login owner role:

~~~sql
CREATE SCHEMA access_lab AUTHORIZATION access_lab_owner;
~~~

Now act as the owner role. The administrator running this lab must be allowed to set the role:

~~~sql
SET ROLE access_lab_owner;
~~~

Create the tables:

~~~sql
CREATE TABLE access_lab.customers (
    customer_id integer PRIMARY KEY,
    full_name text NOT NULL,
    email text NOT NULL UNIQUE,
    internal_note text
);

CREATE TABLE access_lab.orders (
    order_id integer PRIMARY KEY,
    customer_id integer NOT NULL
        REFERENCES access_lab.customers(customer_id),
    order_total numeric(10, 2) NOT NULL
        CHECK (order_total >= 0),
    status text NOT NULL
        CHECK (status IN ('pending', 'approved', 'cancelled')),
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

Insert a small sample:

~~~sql
INSERT INTO access_lab.customers
    (customer_id, full_name, email, internal_note)
VALUES
    (101, 'Amina Yusuf', 'amina@example.test', 'Call before delivery'),
    (102, 'Bilal Ahmed', 'bilal@example.test', 'Internal payment note');

INSERT INTO access_lab.orders
    (order_id, customer_id, order_total, status)
VALUES
    (5001, 101, 1250.00, 'pending'),
    (5002, 102, 780.00, 'approved');
~~~

Return to the administrator's normal role:

~~~sql
RESET ROLE;
~~~

The owner role owns the schema and tables. The analyst and operator roles do not.

### Part C — Grant only the required access

Give both capability roles access to the schema name, but do not give either role CREATE on the schema. Run the grant as the schema owner:

~~~sql
SET ROLE access_lab_owner;

GRANT USAGE ON SCHEMA access_lab
TO access_lab_readers, access_lab_order_entry;
~~~

The analyst may read the customer identifier and name, but not email or internal notes. The analyst may read orders:

~~~sql
GRANT SELECT (customer_id, full_name)
ON TABLE access_lab.customers
TO access_lab_readers;

GRANT SELECT
ON TABLE access_lab.orders
TO access_lab_readers;
~~~

The operator may read orders, insert the named order fields, and update only the status:

~~~sql
GRANT SELECT
ON TABLE access_lab.orders
TO access_lab_order_entry;

GRANT INSERT (order_id, customer_id, order_total, status)
ON TABLE access_lab.orders
TO access_lab_order_entry;

GRANT UPDATE (status)
ON TABLE access_lab.orders
TO access_lab_order_entry;

RESET ROLE;
~~~

Do not grant the operator access to the customers table just because an order references a customer. The application can use the customer identifier it already has. If the actual workflow needs to look up customer data, grant only the specific columns and operations required by that workflow.

For a database that uses explicit CONNECT grants, the administrator should also grant CONNECT to the two login roles on the intended database. Do this only after checking the database's current access policy.

### Part D — Set one carefully chosen default for future tables

If the owner role will create new reporting tables in this schema and analysts should read them, configure a default privilege:

~~~sql
SET ROLE access_lab_owner;

ALTER DEFAULT PRIVILEGES
FOR ROLE access_lab_owner
IN SCHEMA access_lab
GRANT SELECT ON TABLES TO access_lab_readers;
~~~

This does not grant access to the two tables already created. Those required explicit grants in Part C.

For a clean demonstration, create a future table while acting as the owner:

~~~sql
CREATE TABLE access_lab.monthly_summary (
    summary_month date PRIMARY KEY,
    order_count integer NOT NULL
);

INSERT INTO access_lab.monthly_summary
    (summary_month, order_count)
VALUES
    ('2026-01-01', 2);

RESET ROLE;
~~~

The future table receives the default SELECT grant because it was created by access_lab_owner in the named schema. The analyst still needs schema USAGE, which was granted earlier.

### Part E — Inspect the permissions before testing

Use psql to inspect table privileges:

~~~text
\dp access_lab.*
~~~

Inspect the roles and their attributes:

~~~text
\du access_lab_*
~~~

You can also ask PostgreSQL whether an identity has a particular privilege:

~~~sql
SELECT
    has_schema_privilege(
        'access_lab_analyst',
        'access_lab',
        'USAGE'
    ) AS analyst_can_use_schema,
    has_column_privilege(
        'access_lab_analyst',
        'access_lab.customers',
        'full_name',
        'SELECT'
    ) AS analyst_can_read_name,
    has_column_privilege(
        'access_lab_analyst',
        'access_lab.customers',
        'email',
        'SELECT'
    ) AS analyst_can_read_email,
    has_table_privilege(
        'access_lab_analyst',
        'access_lab.orders',
        'SELECT'
    ) AS analyst_can_read_orders;
~~~

Expected result:

| Check | Expected |
|---|---|
| Analyst can use access_lab schema | true |
| Analyst can read customers.full_name | true |
| Analyst can read customers.email | false |
| Analyst can read access_lab.orders | true |

For the operator, check the permitted and unpermitted columns:

~~~sql
SELECT
    has_column_privilege(
        'access_lab_operator',
        'access_lab.orders',
        'status',
        'UPDATE'
    ) AS operator_can_update_status,
    has_column_privilege(
        'access_lab_operator',
        'access_lab.orders',
        'order_total',
        'UPDATE'
    ) AS operator_can_update_total,
    has_table_privilege(
        'access_lab_operator',
        'access_lab.orders',
        'DELETE'
    ) AS operator_can_delete_orders;
~~~

Expected result:

| Check | Expected |
|---|---|
| Operator can update status | true |
| Operator can update order_total | false |
| Operator can delete orders | false |

Privilege-checking functions are useful evidence, but they do not replace testing the workflow through the actual login.

### Part F — Test using the actual analyst login

Open a separate psql connection as the analyst. Replace training_db with the database used for the lab:

~~~text
\connect training_db access_lab_analyst
~~~

Enter the analyst password if prompted. Confirm the connected identity:

~~~sql
SELECT
    SESSION_USER AS login_identity,
    CURRENT_USER AS active_identity;
~~~

The analyst should be able to read the permitted customer columns:

~~~sql
SELECT customer_id, full_name
FROM access_lab.customers
ORDER BY customer_id;
~~~

This query should be denied because email was not granted:

~~~sql
SELECT email
FROM access_lab.customers;
~~~

And this query should also be denied because SELECT * requests columns the analyst cannot read:

~~~sql
SELECT *
FROM access_lab.customers;
~~~

The analyst should be able to read the future summary table. This confirms that the default privilege was applied when the owner created it:

~~~sql
SELECT summary_month, order_count
FROM access_lab.monthly_summary;
~~~

The analyst should also be able to read orders:

~~~sql
SELECT order_id, customer_id, order_total, status
FROM access_lab.orders
ORDER BY order_id;
~~~

But inserting a new order should fail:

~~~sql
INSERT INTO access_lab.orders
    (order_id, customer_id, order_total, status)
VALUES
    (5003, 101, 200.00, 'pending');
~~~

The analyst role has no INSERT permission. That failure is the expected result.

### Part G — Test using the actual operator login

Open another psql connection as the operator:

~~~text
\connect training_db access_lab_operator
~~~

Confirm the identity:

~~~sql
SELECT
    SESSION_USER AS login_identity,
    CURRENT_USER AS active_identity;
~~~

The operator should be able to create an order:

~~~sql
INSERT INTO access_lab.orders
    (order_id, customer_id, order_total, status)
VALUES
    (5003, 101, 200.00, 'pending');
~~~

The operator should be able to update the status:

~~~sql
UPDATE access_lab.orders
SET status = 'approved'
WHERE order_id = 5003;
~~~

But this update should fail because order_total was not granted for UPDATE:

~~~sql
UPDATE access_lab.orders
SET order_total = 1.00
WHERE order_id = 5003;
~~~

This delete should also fail:

~~~sql
DELETE FROM access_lab.orders
WHERE order_id = 5003;
~~~

And the operator should not be able to read the customers table:

~~~sql
SELECT customer_id, full_name
FROM access_lab.customers;
~~~

The role has schema USAGE but no SELECT on that table. These are separate permissions.

### What the lab proves

![A repeatable workflow for checking permissions with the real login identities](./05-testing-real-login-permissions.svg)

A good result includes both successful and rejected tests:

- The analyst can read only the approved customer fields and order data.
- The analyst cannot insert orders.
- The operator can insert an order and update its status.
- The operator cannot change the order total or delete an order.
- The operator cannot read the customers table.
- Neither application login owns the schema or tables.
- The future summary table receives its default SELECT grant because the owner role created it.

Do not treat an expected permission-denied message as a failed lab. It is evidence that a boundary is working.

---

## A Permission Matrix Makes Reviews Easier

A permission matrix is a small table that records who may do what. It is easier to review than a long list of GRANT statements.

![The least-privilege permission matrix for the training application](./04-least-privilege-permission-matrix.svg)

For the lab, the intended result is:

| Capability | Analyst | Operator | Owner |
|---|---:|---:|---:|
| Connect using a login identity | Yes | Yes | No |
| Use the access_lab schema | Yes | Yes | Yes |
| Read selected customer columns | Yes | No | Yes |
| Read orders | Yes | Yes | Yes |
| Insert orders | No | Yes | Yes |
| Update order status | No | Yes | Yes |
| Update order total | No | No | Yes |
| Delete orders | No | No | Yes |
| Create application tables | No | No | Yes |
| Own application objects | No | No | Yes |

The table describes the lab's intended design, not a universal production policy. An actual application may require different rights.

When reviewing a real system, record the reason for each Yes. If nobody can explain why a role needs a permission, investigate before keeping it.

## Common Mistakes

### Giving SELECT on every table because one report needs data

This can expose personal or internal columns that the report never uses. Begin with the precise tables and columns required.

### Granting CREATE on a schema to an application login

An application that only inserts and updates business rows usually does not need to create new tables, views or other objects. Keep schema ownership and deployment responsibilities separate.

### Assuming table permission includes sequence permission

Sequences are separate objects. Diagnose the exact failure and grant only the necessary sequence privilege.

### Assuming a grant on all current tables covers future tables

It does not. Use ALTER DEFAULT PRIVILEGES for future objects, and remember that the rule is associated with the role that creates them.

### Granting to PUBLIC for convenience

PUBLIC includes every role, including future identities. A grant to PUBLIC can silently make a private object available to a much wider audience.

### Testing only as an administrator

A superuser can bypass ordinary permission checks. Tests run as an administrator do not prove that an application login has the correct restrictions.

### Treating SET ROLE as a complete login test

SET ROLE helps inspect a role's effective permissions. It does not reproduce every property of a fresh connection, such as the authenticated identity, connection rules, password authentication, or application connection configuration. Test with the actual login as well.

### Assuming REVOKE removes every route to a privilege

The same access may still come from another group role, a direct grant, or PUBLIC. Inspect the complete role and privilege path.

### Using ALL PRIVILEGES to avoid thinking

ALL PRIVILEGES may grant more than the application needs. Prefer named permissions that match the approved tasks.

---

## Exercises

Complete these exercises before reading the answer guidance.

### Exercise 1 — Classify the layers

A role can connect to a database but cannot query a table. List the next two access layers you should inspect and explain what each one controls.

### Exercise 2 — Protect a customer table

A reporting user needs customer_id and full_name but must not read email or internal_note. Write a column-level grant for the required fields.

### Exercise 3 — Limit an operator

An application may insert order_id, customer_id, order_total and status. It may later update only status. Write the two GRANT statements needed.

### Exercise 4 — Find the hidden broad grant

A user has a column-level SELECT grant on full_name. The user can still run SELECT * successfully. Give two likely causes.

### Exercise 5 — Existing or future?

An administrator runs GRANT SELECT ON ALL TABLES IN SCHEMA reports TO report_readers. A new table is created tomorrow. Does the new table automatically receive the grant? Explain the appropriate PostgreSQL feature for future objects.

### Exercise 6 — Sequence failure

An application can insert into a table but receives a permission error when it calls nextval on a sequence. Explain why the table grant did not solve the sequence error and name the type of object privilege to inspect.

### Exercise 7 — Audit the role design

A reporting login has LOGIN, CREATEDB, CREATEROLE, SELECT on every table, and membership ADMIN TRUE on an application-owner role. Identify at least four reasons this is broader than an ordinary reporting job needs.

### Exercise 8 — Verify a denied update

The operator can update status but cannot update order_total. Which PostgreSQL privilege-checking function can verify a column-level UPDATE permission? Write a query for both columns.

### Exercise 9 — Explain the difference

In your own words, explain why a NOLOGIN owner role can be safer than making an application login the owner of every table.

### Exercise 10 — Design a small permission matrix

Choose a school, shop, clinic or library. Define three jobs, list the objects each job must use, and specify the operations each job needs. Mark at least three permissions that should be denied.

---

## Answer Guidance

### Exercise 1

Inspect schema USAGE and the required table privilege. Schema USAGE allows the role to refer to objects in the schema. A table privilege such as SELECT allows it to read rows from that table. Database CONNECT does not grant either one.

### Exercise 2

~~~sql
GRANT SELECT (customer_id, full_name)
ON TABLE customers
TO report_readers;
~~~

Do not also grant table-wide SELECT to the same role or to a role it inherits, because that broader permission would make the other columns readable.

### Exercise 3

~~~sql
GRANT INSERT (order_id, customer_id, order_total, status)
ON TABLE orders
TO order_entry;

GRANT UPDATE (status)
ON TABLE orders
TO order_entry;
~~~

The application receives only the named column operations. It does not receive DELETE or table-wide UPDATE.

### Exercise 4

The role may have table-wide SELECT from a direct grant, a group role, or PUBLIC. A different membership path may also supply broader access. Inspect all effective grants, not only the narrow grant you intended to create.

### Exercise 5

No. GRANT ON ALL TABLES IN SCHEMA affects tables that exist when the command runs. ALTER DEFAULT PRIVILEGES configures access for future objects created by a specified role. The future creator must match the role whose defaults are configured.

### Exercise 6

A sequence is a separate database object. The table grant does not automatically grant permission to call sequence functions. Inspect the sequence's privileges and grant the required sequence privilege, commonly USAGE when the application needs nextval.

### Exercise 7

Possible issues include CREATEDB allowing database creation, CREATEROLE giving role-administration power, SELECT on every table exposing fields irrelevant to reports, and ADMIN TRUE on an owner role allowing the login to delegate membership in that role. A reporting job normally should not be an object owner or receive unrelated administrative attributes.

### Exercise 8

Use has_column_privilege:

~~~sql
SELECT
    has_column_privilege(
        'order_operator', 'orders', 'status', 'UPDATE'
    ) AS can_update_status,
    has_column_privilege(
        'order_operator', 'orders', 'order_total', 'UPDATE'
    ) AS can_update_total;
~~~

The expected result is true for status and false for order_total, assuming no other grants provide those permissions.

### Exercise 9

A non-login owner role separates object ownership from the identity used by the application. The application can be limited to its working privileges. A compromise of its login does not automatically provide the owner's object-management rights.

### Exercise 10

Answers vary. A strong matrix explains each required permission and identifies actions each job must not perform. It distinguishes login identities, capability roles and object ownership.

---

## Knowledge Assessment

Choose the best answer for each question.

**1. What does least privilege mean?**

A. Give every role no access.

B. Give each identity only the permissions required for its approved job.

C. Give every role SELECT so errors are avoided.

D. Use only superuser accounts.

**2. Which privilege allows a role to refer to objects through a schema?**

A. CREATE DATABASE.

B. LOGIN.

C. USAGE on the schema.

D. UPDATE on the table.

**3. Does database CONNECT automatically permit SELECT on every table?**

A. Yes.

B. Only for tables in the public schema.

C. No; schema and object privileges are separate.

D. Only for login roles.

**4. Which statement creates a column-level reading grant?**

A. GRANT SELECT ON DATABASE training_db.

B. GRANT SELECT (full_name) ON TABLE customers TO report_readers.

C. GRANT LOGIN ON customers TO report_readers.

D. GRANT USAGE ON TABLE customers.

**5. A role has table-wide SELECT and a narrow column-level SELECT grant. Which permission applies?**

A. The narrow grant cancels the table grant.

B. The table-wide grant still permits reading the table's columns.

C. Neither grant works.

D. PostgreSQL randomly chooses one.

**6. Which operation cannot be limited to one column using column-level privileges?**

A. SELECT.

B. INSERT.

C. UPDATE.

D. DELETE.

**7. Does a table grant automatically grant access to a sequence used by the table?**

A. Yes, always.

B. No; sequences have separate privileges.

C. Only when the sequence is empty.

D. Only for superusers.

**8. What does a grant to PUBLIC mean?**

A. Only the database owner can use it.

B. Every role can receive the privilege, including roles created later.

C. Only roles in the public schema can use it.

D. It grants ownership.

**9. What does GRANT SELECT ON ALL TABLES IN SCHEMA do?**

A. Grants SELECT on current tables in that schema.

B. Automatically grants SELECT on every table created forever.

C. Grants CREATE on the schema.

D. Makes the grantee the schema owner.

**10. Which PostgreSQL feature sets privileges for future objects created by a role?**

A. SET ROLE.

B. ALTER DEFAULT PRIVILEGES.

C. CREATE USER.

D. EXPLAIN.

**11. Which statement about default privileges is correct?**

A. They automatically change every existing table.

B. They apply to future objects created by the specified role.

C. They grant schema USAGE automatically.

D. They replace all ordinary GRANT commands.

**12. Why should an application login usually not own all its tables?**

A. Owners cannot query tables.

B. Ownership provides object-management powers beyond ordinary data access.

C. PostgreSQL requires all tables to be owned by superusers.

D. Non-login roles cannot own objects.

**13. Which grant option allows a role to pass an object privilege to another role?**

A. WITH GRANT OPTION.

B. WITH LOGIN.

C. WITH CONNECT.

D. WITH CREATE.

**14. A user still has SELECT after a direct SELECT grant is revoked. What should be checked?**

A. The screen resolution.

B. PUBLIC and all role-membership paths that may provide SELECT.

C. Whether the table has an index.

D. Whether the user has a primary key.

**15. Why is testing through the actual login important?**

A. Administrators cannot run SELECT.

B. A superuser may bypass normal permission checks, and a real login also tests the actual connection identity.

C. GRANT statements cannot be inspected.

D. Column privileges are ignored during a real connection.

### Knowledge Assessment — Answer Key

| Question | Answer | Explanation |
|---|---|---|
| 1 | B | Least privilege matches permissions to the identity's approved job. |
| 2 | C | Schema USAGE permits object lookup through the schema. |
| 3 | C | CONNECT, schema USAGE and table privileges are different checks. |
| 4 | B | The column list limits the SELECT grant to full_name. |
| 5 | B | A broader table-level grant continues to provide access. |
| 6 | D | DELETE removes rows and is a table-level operation. |
| 7 | B | A sequence is a separate object with separate privileges. |
| 8 | B | PUBLIC includes every role, including future roles. |
| 9 | A | The command affects tables that exist when it is run. |
| 10 | B | ALTER DEFAULT PRIVILEGES configures grants for future objects. |
| 11 | B | The rule is connected to the role that creates the objects. |
| 12 | B | Ownership includes powers to alter or drop the object. |
| 13 | A | GRANT OPTION delegates an object privilege. |
| 14 | B | Access may still come from another role or PUBLIC. |
| 15 | B | Testing as a real login verifies the actual identity and its effective permissions. |

---

## Lesson Summary

Least privilege means giving every login and application only the access it needs for its approved work.

PostgreSQL checks access at several layers. Authentication determines whether a connection identity is accepted. Database CONNECT controls access to a database. Schema USAGE allows a role to refer to objects through a schema. Table and column privileges control the operations that role may perform.

Table-wide permissions are broader than column permissions. A narrow column grant does not cancel a broader table grant received directly, through membership, or from PUBLIC. Sequence permissions are separate from table permissions.

PUBLIC represents every role. GRANT OPTION delegates a privilege to other roles. REVOKE removes a grant, but another grant path may continue to provide access. ALL PRIVILEGES does not make a role the owner of an object.

For existing objects, grant the required privileges directly or to all current objects in a schema. For future objects, configure ALTER DEFAULT PRIVILEGES for the role that will create them. Schema USAGE remains a separate requirement.
 main

A secure design separates login identities, non-login capability roles and a non-login object-owner role. It is verified by checking privilege functions and by connecting as the actual application logins to test both permitted and rejected operations.

curriculum/dbms-22-chapters-visual-expansion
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
=======
## Key Terminology
 main

| Term | Plain-language meaning |
|---|---|
| Least privilege | Giving an identity only the permissions required for its approved job. |
| Database CONNECT | Permission to connect to a named database. |
| Schema USAGE | Permission to refer to objects through a schema. |
| Schema CREATE | Permission to create objects in a schema. |
| Table privilege | Permission such as SELECT, INSERT, UPDATE or DELETE on a table. |
| Column privilege | Permission for a supported operation on named columns. |
| Sequence | A database object that generates a sequence of values. |
| PUBLIC | An implicit group that includes every database role. |
| GRANT OPTION | Permission to pass an object privilege to other roles. |
| Permission path | A direct or indirect route through which a role receives access. |
| Default privileges | Rules that assign privileges to future objects created by a specified role. |
| Capability role | A non-login role that collects permissions for a job or task. |
| Owner role | A role that owns database objects and has object-management powers. |
| Privilege matrix | A table showing which jobs may perform which operations. |
| Privilege-checking function | A PostgreSQL function that reports whether a role has a particular permission. |

curriculum/dbms-22-chapters-visual-expansion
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
=======
## What Comes Next

The next lesson is **Connection Handling**. It explains why applications should not open unlimited database connections, how connection pools reuse a limited number of connections, and how to reason about connection limits, waiting requests and exhausted pools.

## Further Reading

The SQL statements in this lesson follow PostgreSQL 19 documentation. Check the documentation for the exact major version installed on your own server before applying role and privilege commands.

- PostgreSQL 19 — Privileges: https://www.postgresql.org/docs/19/ddl-priv.html
- PostgreSQL 19 — GRANT: https://www.postgresql.org/docs/19/sql-grant.html
- PostgreSQL 19 — REVOKE: https://www.postgresql.org/docs/19/sql-revoke.html
- PostgreSQL 19 — ALTER DEFAULT PRIVILEGES: https://www.postgresql.org/docs/19/sql-alterdefaultprivileges.html
- PostgreSQL 19 — Privilege Inquiry Functions: https://www.postgresql.org/docs/19/functions-info.html
- PostgreSQL 19 — Schemas: https://www.postgresql.org/docs/19/ddl-schemas.html
- PostgreSQL 19 — Role Membership: https://www.postgresql.org/docs/19/role-membership.html
- Database System Concepts, by Silberschatz, Korth and Sudarshan — background on database security and access control.
 main
