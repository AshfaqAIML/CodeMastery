---
lesson_id: SQL-CH21-L04
chapter_id: SQL-CH21
course_id: SQL
title: "Secure Dynamic SQL and Privileged Routines"
status: completed
difficulty: advanced
order: 4
difficulty: advanced
estimated_minutes: 110
tags: [sql, postgresql, dynamic-sql, injection, security-definer, routines]
---

# Secure Dynamic SQL and Privileged Routines

Dynamic SQL is SQL assembled while a program or database routine is running. It is useful when a query must vary by table, column, sort direction, or optional filter. It is also a common security boundary: if untrusted input becomes part of executable SQL text, an attacker may change the meaning of the statement.

Privileged routines require even more care. A function that runs with its owner's permissions can intentionally provide controlled access to data, but a mistake can turn it into a privilege-escalation path.

This lesson focuses on PostgreSQL and develops a safe approach to dynamic statements, parameter binding, identifier handling, search paths, and SECURITY DEFINER routines.

## Learning Objectives

By the end, you should be able to:

- Explain how SQL injection happens in dynamically assembled statements.
- Separate data values from SQL identifiers and keywords.
- Use EXECUTE ... USING and format() correctly in PL/pgSQL.
- Design a SECURITY DEFINER function with a restricted search_path and minimal privileges.
- Review privileged routines for unsafe assumptions and test them using realistic roles.

## Prerequisites

Learners should understand SQL parameters, identifiers, roles, schema privileges, and transaction boundaries. The earlier lessons in this chapter establish the access-control and privacy concepts used here.

## Why dynamic SQL creates a boundary

![Static, parameterised, and dynamic SQL](../assets/15-static-parameterised-and-dynamic-sql.svg)

A normal parameterised query keeps the SQL structure separate from the values supplied at execution time. The database receives a statement template and its values independently.

Unsafe dynamic SQL often does the opposite: it concatenates user-controlled text into a statement string. If the input contains SQL syntax, the database may interpret it as part of the command rather than as an ordinary value.

<figure>
<img src="../assets/15-static-parameterised-and-dynamic-sql.svg" alt="Comparison of static parameterised SQL and unsafe concatenated dynamic SQL" />
<figcaption>Figure 15. Keep values separate from executable SQL text.</figcaption>
</figure>

Imagine an application that searches customers by email. This is unsafe:

    query_text := 'SELECT customer_id FROM customers WHERE email = '''
                  || supplied_email || '''';

The input is being treated as SQL source code. Escaping quotes manually is error-prone and should not be the normal defence.

For ordinary application queries, use the database driver's parameter-binding feature. In PL/pgSQL dynamic statements, use EXECUTE with USING for data values.

## Values and identifiers are different

![Values, identifiers, and allowlists](../assets/16-values-identifiers-and-allowlists.svg)

A SQL value is data, such as a name, date, or numeric amount. An identifier is a database object name, such as a table or column. A parameter placeholder can represent a value, but it cannot generally stand in for a table name or column name.

This distinction determines the safe construction technique:

| Dynamic element | Safe approach |
|---|---|
| Data value | Bind with USING or driver parameters |
| Table or column identifier | Validate against an allowlist, then quote as an identifier |
| SQL keyword or direction | Select from fixed application-controlled alternatives |
| Arbitrary SQL fragment | Do not accept from untrusted input |

<figure>
<img src="../assets/16-values-identifiers-and-allowlists.svg" alt="Decision flow for safe dynamic SQL elements" />
<figcaption>Figure 16. Bind values; allowlist and quote identifiers; keep keywords under application control.</figcaption>
</figure>

### Bind data values with USING

A safe PL/pgSQL example:

    CREATE OR REPLACE FUNCTION find_customer_by_email(p_email text)
    RETURNS bigint
    LANGUAGE plpgsql
    AS $$
    DECLARE
        found_id bigint;
    BEGIN
        EXECUTE
            'SELECT customer_id
             FROM app.customers
             WHERE email = $1'
        INTO found_id
        USING p_email;

        RETURN found_id;
    END;
    $$;

The placeholder $1 represents a value, and USING supplies that value separately. The schema-qualified table name also makes the intended object explicit.

For a statement that does not need dynamic structure, prefer ordinary static SQL:

    SELECT customer_id
    INTO found_id
    FROM app.customers
    WHERE email = p_email;

Dynamic SQL has planning and review costs. Do not use it merely because it looks flexible.

### Quote identifiers and validate choices

When a table or column really must vary, use format() with %I for identifiers. But quoting is not authorisation: a perfectly quoted identifier may still name a table the caller should not be allowed to access.

The example below restricts a requested sort column to an explicit allowlist:

    CREATE OR REPLACE FUNCTION list_customers(
        p_sort_column text,
        p_limit integer DEFAULT 50
    )
    RETURNS SETOF app.customers
    LANGUAGE plpgsql
    AS $$
    DECLARE
        safe_column text;
    BEGIN
        IF p_sort_column NOT IN ('customer_id', 'created_at', 'display_name') THEN
            RAISE EXCEPTION 'Unsupported sort column';
        END IF;

        IF p_limit < 1 OR p_limit > 100 THEN
            RAISE EXCEPTION 'Limit is outside the permitted range';
        END IF;

        safe_column := p_sort_column;

        RETURN QUERY EXECUTE format(
            'SELECT c.*
             FROM app.customers AS c
             ORDER BY c.%I
             LIMIT $1',
            safe_column
        )
        USING p_limit;
    END;
    $$;

The identifier is inserted using %I, while the limit remains a bound value. The allowlist ensures that the routine exposes only approved sort choices. A production implementation should also decide whether null ordering and sort direction need controlled options.

For a direction, do not interpolate arbitrary text. Convert a small input domain into a fixed literal:

    IF p_direction = 'asc' THEN
        sort_direction := 'ASC';
    ELSIF p_direction = 'desc' THEN
        sort_direction := 'DESC';
    ELSE
        RAISE EXCEPTION 'Unsupported sort direction';
    END IF;

Only the two fixed strings are allowed into the statement. Never accept a complete ORDER BY clause from an untrusted caller.

## Understanding format() placeholders

![PostgreSQL format placeholder safety](../assets/17-format-placeholder-safety.svg)

PostgreSQL format() provides useful quoting conversions:

- %I quotes an SQL identifier.
- %L quotes a literal value in SQL text.
- %s inserts text without quoting.

For dynamic statements, %I is appropriate for identifiers. %L can quote a literal, but binding values with USING is usually clearer and avoids embedding values in the SQL string. %s is dangerous when its input is not a fixed, trusted fragment.

A common mistake is using %I for a value or %L for a table name. These placeholders solve different problems.

<figure>
<img src="../assets/17-format-placeholder-safety.svg" alt="PostgreSQL format placeholders I, L and s and their safety roles" />
<figcaption>Figure 17. Choose the format conversion that matches the SQL element.</figcaption>
</figure>

## Privileged routines: SECURITY INVOKER and SECURITY DEFINER

![SECURITY DEFINER trust boundary](../assets/18-security-definer-trust-boundary.svg)

By default, PostgreSQL functions run with invoker privileges: permissions are those of the role calling the function. A SECURITY DEFINER function runs with the privileges of the function owner.

SECURITY DEFINER can be useful when callers should perform one narrowly defined operation without receiving direct privileges on the underlying table. It is also sensitive: a vulnerable function may let callers use the owner's permissions in unintended ways.

<figure>
<img src="../assets/18-security-definer-trust-boundary.svg" alt="Security definer routine as a controlled privilege boundary" />
<figcaption>Figure 18. A privileged routine should expose one narrow operation, not the owner's general authority.</figcaption>
</figure>

### A safer SECURITY DEFINER pattern

The following example is illustrative. Assume the table exists in a schema named app and the function owner is a dedicated non-login role that has only the required UPDATE privilege.

    CREATE OR REPLACE FUNCTION app.change_customer_display_name(
        p_customer_id bigint,
        p_display_name text
    )
    RETURNS boolean
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = pg_catalog, app, pg_temp
    AS $$
    BEGIN
        IF p_display_name IS NULL OR length(trim(p_display_name)) = 0 THEN
            RAISE EXCEPTION 'Display name is required';
        END IF;

        UPDATE app.customers
        SET display_name = p_display_name
        WHERE customer_id = p_customer_id;

        RETURN FOUND;
    END;
    $$;

This design uses a fixed search_path and schema-qualified table reference. It validates input and exposes a narrow operation rather than arbitrary SQL. In a real deployment, ensure untrusted roles cannot create objects in schemas searched by the routine. The temporary schema is explicitly placed last; review the exact search-path requirements for your PostgreSQL version and threat model.

Create a dedicated owner role and grant only what is needed. Conceptually:

    CREATE ROLE customer_name_function_owner NOLOGIN;
    GRANT USAGE ON SCHEMA app TO customer_name_function_owner;
    GRANT UPDATE (display_name) ON app.customers
        TO customer_name_function_owner;

The deployment role must own the function or transfer ownership to the dedicated role. Do not make the function owner a superuser or a broadly privileged application login.

### Remove default PUBLIC execution

PostgreSQL functions commonly receive EXECUTE permission for PUBLIC by default. For a privileged routine, revoke that access and grant execution only to the intended role:

    REVOKE ALL ON FUNCTION
        app.change_customer_display_name(bigint, text)
        FROM PUBLIC;

    GRANT EXECUTE ON FUNCTION
        app.change_customer_display_name(bigint, text)
        TO customer_support;

Function signatures in privilege statements must match the function's argument types. Recheck grants after replacing or deploying routines; do not assume a previous review still applies to a changed function.

## Search path and object shadowing

The search_path determines where PostgreSQL looks for unqualified object names. If a privileged function resolves an unqualified table, function, or operator through a schema writable by an untrusted role, an attacker may be able to create an object that changes what the routine executes.

Use a fixed, carefully reviewed search_path for SECURITY DEFINER functions, schema-qualify sensitive object references, and prevent untrusted roles from creating objects in trusted schemas. Avoid relying on a caller-controlled search path.

Do not assume that setting search_path alone makes a routine safe. Review every referenced object, extension, operator, type, and helper function that could be resolved through the path.

## Common mistakes

- Concatenating a supplied value into a WHERE clause instead of binding it.
- Treating identifier quoting as permission checking.
- Allowing arbitrary sort expressions or SQL fragments.
- Using %s with untrusted text.
- Creating SECURITY DEFINER functions owned by a superuser.
- Leaving EXECUTE granted to PUBLIC when it is not intended.
- Depending on an unsafe or caller-influenced search_path.
- Giving the function owner broad table privileges when column-level or narrower privileges are enough.
- Assuming that a function is safe because its body contains no obvious string concatenation; referenced objects and helper routines matter too.

## Practical lab: secure a dynamic customer search

Build a routine that accepts a permitted sort field, a direction, and a search prefix.

1. Keep the search prefix as a bound value using USING.
2. Allow only customer_id, created_at, or display_name as sort columns.
3. Allow only ASC or DESC as directions.
4. Quote the selected column with %I.
5. Validate the requested row limit.
6. Run the function as a non-owner role and confirm that it cannot read unrelated tables.
7. Attempt invalid identifiers and direction strings; confirm they are rejected before execution.

### Answer guidance

A sound implementation binds the prefix and limit, chooses the direction from two fixed strings, and inserts only the allowlisted column through %I. It does not grant the caller direct access to the underlying table unless that access is separately required. The function's owner has only the privileges needed for the operation.

## Knowledge check

1. Why can a parameter placeholder represent a value but not a table name?
2. What does %I do in PostgreSQL format()?
3. Why is identifier quoting not a substitute for an allowlist?
4. What is the privilege difference between SECURITY INVOKER and SECURITY DEFINER?
5. Why should a SECURITY DEFINER function use a controlled search_path?
6. Why should PUBLIC execution be revoked from a privileged function when not intended?
7. Why is a non-login, least-privileged function owner safer than a superuser owner?

## Key terminology

- **Dynamic SQL:** SQL text assembled and executed at runtime.
- **Parameter binding:** Supplying data values separately from SQL statement text.
- **Identifier:** A database object name such as a table or column.
- **Allowlist:** A fixed set of accepted inputs.
- **SQL injection:** Changing a statement's intended structure through untrusted input.
- **SECURITY INVOKER:** A routine that runs with the caller's privileges.
- **SECURITY DEFINER:** A routine that runs with its owner's privileges.
- **search_path:** The schema lookup order for unqualified object names.

## Key takeaways

- Bind data values; do not concatenate untrusted values into SQL.
- Identifiers cannot be bound like ordinary values: validate them against an allowlist and quote them with %I.
- Keep keywords and fragments under application control.
- Prefer static SQL when the query structure does not genuinely need to vary.
- Treat SECURITY DEFINER as a deliberate privilege boundary with a dedicated owner, narrow grants, controlled search_path, and restricted EXECUTE access.
- Test privileged routines using the roles that will actually call them, not only as an administrator.

## Chapter 21 review

This chapter has covered role and privilege design, controlled views and row-level security, privacy and auditability, and secure dynamic SQL with privileged routines. Together, these practices help define who can access data, which rows and columns they can see, how sensitive information is handled over time, and how carefully controlled operations can be exposed without granting broad direct access.

Before treating the chapter as mastered, demonstrate each control with a non-owner role, record the expected result, and test both permitted and denied operations.
