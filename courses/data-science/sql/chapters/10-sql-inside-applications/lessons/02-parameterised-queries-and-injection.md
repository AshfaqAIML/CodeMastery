---
lesson_id: SQL-CH10-L02
title: "Parameterised Queries and Injection"
chapter_id: SQL-CH10
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 2
tags: "sql,python,postgresql,parameterized-queries,sql-injection,security,psycopg"
---

# Parameterised Queries and Injection

## Why This Lesson Matters

A search box lets a user type a product name. Your Python program sends that value to PostgreSQL. The value is data, but if the program joins it directly into the SQL text, the database may mistake part of the user's input for SQL instructions.

A **parameterised query** keeps the SQL structure separate from the values supplied to it. Think of a printed form with labelled boxes: the form's structure is fixed, and the person fills in the boxes. They cannot turn the address field into a new instruction for the office.

A **SQL injection** happens when untrusted input becomes part of SQL syntax and changes the meaning of the statement. The main protection is to bind values through the database driver rather than build query text by string concatenation.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain SQL injection in plain language.
- Recognise unsafe SQL string concatenation in Python.
- Rewrite unsafe queries using Psycopg parameters.
- Explain why parameters represent values, not table names or SQL keywords.
- Safely choose dynamic identifiers and sort directions from allow-lists.
- Apply parameter binding to SELECT, INSERT, UPDATE, and DELETE.
- Understand why validation, authorisation, least privilege, and safe errors are still necessary.

## Prerequisites

You should know Python functions and strings, SQL SELECT and INSERT, and the Psycopg connection pattern from the previous lesson.

## How an Application Can Confuse Data with SQL Instructions

Suppose a product lookup accepts a SKU. The intended query is:

~~~sql
SELECT product_id, product_name, unit_price
FROM application_products_lab
WHERE sku = 'NOTE-701';
~~~

The program should treat the SKU as a value to compare. If it constructs the query by pasting user input into the SQL string, the user can supply characters that change the SQL expression.

Here is an unsafe Python example:

~~~python
sku = input("Enter SKU: ")

query = (
    "SELECT product_id, product_name, unit_price "
    "FROM application_products_lab "
    + "WHERE sku = '" + sku + "'"
)

with psycopg.connect(database_url) as connection:
    rows = connection.execute(query).fetchall()
~~~

The problem is not that the input contains punctuation. The problem is that the program merges the data into the SQL syntax before sending it to the database.

## A Harmless Injection Demonstration

In a disposable learning database, try this illustrative input:

~~~python
sku = "' OR '1'='1"
~~~

With unsafe concatenation, the resulting condition becomes conceptually:

~~~sql
WHERE sku = '' OR '1'='1'
~~~

The second condition is always true. The SELECT may return products the user did not intend to search for. This demonstration is limited to reading rows from the disposable product table; it is not a technique to use against real systems.

The application has lost the boundary between the command and the value. The database receives a statement whose logic was changed by user-supplied text.

![A fixed SQL statement and a user-supplied value travel separately through the Psycopg driver to PostgreSQL.](../assets/parameter-binding-flow.svg)

## Bind the Value Instead

With Psycopg 3, use a %s placeholder and pass the value separately:

~~~python
import os

import psycopg
from psycopg.rows import dict_row


def find_by_sku(sku: str) -> list[dict[str, object]]:
    database_url = os.environ["DATABASE_URL"]

    with psycopg.connect(database_url, row_factory=dict_row) as connection:
        cursor = connection.execute(
            """
            SELECT product_id, product_name, unit_price
            FROM application_products_lab
            WHERE sku = %s
            """,
            (sku,),
        )
        return cursor.fetchall()
~~~

The SQL structure is fixed. Psycopg sends the parameter value separately using the driver's binding mechanism. The input is treated as a SKU to compare, not as extra SQL syntax.

If the input is the illustrative string "' OR '1'='1", the query searches for a SKU with that exact value. It does not turn the condition into OR '1'='1.

Important rules:

- Keep the placeholder in the SQL string.
- Pass values as the second argument to execute.
- Use a tuple for positional values; the comma in (sku,) makes it a one-item tuple.
- Do not put quotes around %s in the SQL.
- Do not use Python's % operator, f-strings, or concatenation to substitute untrusted values.

A common mistake is writing:

~~~python
# Wrong: do not quote the placeholder.
cursor.execute("SELECT * FROM products WHERE sku = '%s'", (sku,))
~~~

The placeholder is a marker for the driver, not a string literal that you should quote.

## Named Parameters Are Also Possible

Psycopg supports named placeholders:

~~~python
cursor.execute(
    """
    SELECT product_id, product_name
    FROM application_products_lab
    WHERE sku = %(sku)s
      AND unit_price >= %(minimum_price)s
    """,
    {
        "sku": sku_value,
        "minimum_price": "10.00",
    },
)
~~~

The names in the mapping connect each placeholder to its value. Named parameters can make a longer query easier to read. They still bind values; they do not allow a dictionary value to become a table name or SQL keyword.

## Parameters Work for Writes Too

Use parameter binding for every SQL statement that contains dynamic values, not only SELECT.

INSERT:

~~~python
cursor.execute(
    """
    INSERT INTO application_products_lab (sku, product_name, unit_price)
    VALUES (%s, %s, %s)
    RETURNING product_id
    """,
    (sku, product_name, price),
)
~~~

UPDATE:

~~~python
cursor.execute(
    """
    UPDATE application_products_lab
    SET unit_price = %s
    WHERE product_id = %s
    RETURNING product_id, unit_price
    """,
    (new_price, product_id),
)
~~~

DELETE:

~~~python
cursor.execute(
    "DELETE FROM application_products_lab WHERE product_id = %s",
    (product_id,),
)
~~~

The database still checks data types and constraints. Parameter binding prevents values from changing SQL structure; it does not make an invalid price, nonexistent product, or unauthorised operation acceptable.

## Why Parameters Cannot Replace Table Names or Sort Directions

A parameter marker represents a data value. It cannot stand for a table name, column name, keyword, or sort direction.

This does not work as a way to choose a column:

~~~python
# Not a dynamic column selector.
cursor.execute(
    "SELECT product_id, product_name FROM application_products_lab ORDER BY %s",
    (requested_column,),
)
~~~

PostgreSQL interprets the placeholder as a value expression. It does not treat the value as an identifier that changes the statement structure.

If a user may choose a sort field, map their choice to an allow-list owned by the application:

~~~python
from psycopg import sql

allowed_sort_columns = {
    "name": "product_name",
    "price": "unit_price",
    "sku": "sku",
}

requested_sort = "price"
column_name = allowed_sort_columns.get(requested_sort)

if column_name is None:
    raise ValueError("Unsupported sort field.")

statement = sql.SQL(
    """
    SELECT product_id, sku, product_name, unit_price
    FROM application_products_lab
    ORDER BY {} ASC
    """
).format(sql.Identifier(column_name))

with psycopg.connect(database_url) as connection:
    rows = connection.execute(statement).fetchall()
~~~

The dictionary maps a small set of public choices to fixed, application-owned column names. sql.Identifier safely quotes the chosen identifier as a SQL identifier. It does not make every possible identifier authorised; the allow-list makes the choice narrow and intentional.

Sort direction is a keyword, not a value. Choose it from fixed code:

~~~python
direction = sql.SQL("DESC") if requested_direction == "desc" else sql.SQL("ASC")

statement = sql.SQL(
    "SELECT product_id, product_name FROM application_products_lab ORDER BY {} {}"
).format(
    sql.Identifier(column_name),
    direction,
)
~~~

Only the fixed SQL fragments ASC and DESC are selected by the program. Never pass arbitrary user text into sql.SQL. Identifiers should be composed with the driver's identifier mechanism, and supported choices should be allow-listed.

## Validation Is Useful, but It Is Not the Injection Defence

An application may check that a product ID is an integer, an email address has an expected shape, or a search term is not too long. This is useful input validation. It improves data quality and gives users helpful feedback.

It does not replace parameter binding. A string can be a valid product name and still contain punctuation. Safe query construction must not depend on guessing which characters are dangerous.

Use both:
- Parameter binding protects the SQL structure from the supplied value.
- Validation checks whether the value is acceptable for the application.
- Database constraints protect stored data.
- Authorisation checks whether the current user is allowed to perform the action.

These are separate responsibilities.

## Authentication Is Not Authorisation

A user may be authenticated—meaning the application knows who they are—but still not be authorised to read every customer's order. A safe parameterised query can prevent injection and still return data to the wrong person if the application forgets its access rule.

For example, a customer order lookup should check both the order ID and the identity of the signed-in customer:

~~~python
cursor.execute(
    """
    SELECT order_id, ordered_at
    FROM customer_orders
    WHERE order_id = %s
      AND customer_id = %s
    """,
    (requested_order_id, signed_in_customer_id),
)
~~~

This query assumes the application has already verified signed_in_customer_id from trusted authentication state. Do not accept the customer ID from a form field and assume it belongs to the current user.

The database role should also have only the permissions needed by the application. A public product search should not connect using a database owner account that can drop tables or create roles.

## Common Security Mistakes

| Mistake | Why it is unsafe | Better habit |
|---|---|---|
| Building SQL with an f-string | Input becomes part of the SQL text | Use driver parameters |
| Concatenating input into WHERE | User input can change the condition | Bind values separately |
| Quoting %s placeholders | The placeholder is not an ordinary string literal | Use an unquoted %s marker |
| Assuming parameters choose columns | A parameter is a value, not an identifier | Map choices to allow-listed identifiers |
| Passing user text to sql.SQL | It composes SQL syntax directly | Use fixed fragments and sql.Identifier |
| Relying on character filtering alone | New or overlooked inputs can bypass fragile filters | Parameterise first, validate for business rules |
| Assuming parameter binding proves access rights | A safe query can still expose another person's data | Enforce authorisation in the query and application |
| Using a database owner account for every request | A compromised app receives excessive privileges | Use a least-privilege application role |
| Revealing raw database errors | Internal details may leak | Return safe messages and log controlled diagnostics |
| Thinking stored procedures or ORMs are automatically safe | Dynamic SQL can still be assembled unsafely | Bind values in every layer |

## Practical Exercise

Use application_products_lab and Psycopg.

1. Write an unsafe SKU query using string concatenation, but do not run it against any real data or service.
2. Use the harmless illustrative input "' OR '1'='1" and explain how the condition changes.
3. Rewrite the query with a %s placeholder and a one-item tuple.
4. Try the same input again and observe that it is treated as a literal search value.
5. Parameterise an INSERT and an UPDATE statement.
6. Create a sort allow-list for product name, price, and SKU.
7. Use sql.Identifier for the selected column and fixed application-owned SQL for ASC or DESC.
8. Explain why the allow-list, parameter binding, validation, and authorisation solve different problems.

### Answer Guidance

The safe SKU query keeps a fixed WHERE sku = %s condition and passes the input separately. The illustrative string is then just a value to match. For sorting, map user-facing options to known column names and compose those identifiers with sql.Identifier. Select ASC or DESC from a fixed set in application code. Validate input for business requirements, but never rely on validation as a substitute for parameter binding. Confirm the signed-in user's permissions independently of query construction.

## Knowledge Check

1. What is SQL injection?
2. Why is string concatenation dangerous when building SQL?
3. What does a Psycopg %s placeholder represent?
4. Why must you not quote a parameter placeholder?
5. What does the second argument to execute contain?
6. Can a parameter choose a table name or ORDER BY direction?
7. What does sql.Identifier do?
8. Why should dynamic identifiers still come from an allow-list?
9. How is input validation different from parameter binding?
10. Why does parameter binding not replace authorisation?

### Check Your Understanding

1. A problem where untrusted input becomes SQL syntax and changes the statement's meaning.
2. The user value may be interpreted as part of the command.
3. A data value bound separately from the SQL text.
4. It is a driver placeholder, not a literal string marker.
5. A tuple, sequence, or mapping containing the values for the placeholders.
6. No. Parameters represent values, not SQL identifiers or keywords.
7. It safely composes a value as a SQL identifier, such as a column name.
8. Quoting prevents syntax confusion, while an allow-list ensures the application only selects approved objects.
9. Validation checks whether data meets application rules; parameter binding protects the SQL structure.
10. A correctly parameterised query can still return records the current user is not permitted to access.

## Summary

Keep SQL commands separate from user-supplied values. Psycopg parameters protect values in SELECT, INSERT, UPDATE, and DELETE statements. Parameters cannot stand for table names, column names, or sort keywords; use strict allow-lists and safe identifier composition for those structural choices. Validation, constraints, authorisation, least privilege, and safe error handling provide additional protections. Do not rely on manually escaping or filtering strings to make concatenated SQL safe.

## Key Terminology

| Term | Meaning |
|---|---|
| SQL injection | Changing the meaning of a SQL statement through untrusted input |
| Parameterised query | SQL statement whose data values are bound separately |
| Parameter marker | Placeholder in SQL that receives a separately supplied value |
| Bound parameter | Value passed through the database driver's parameter mechanism |
| SQL syntax | The structure and instructions that make up a SQL statement |
| Identifier | Database object name such as a table or column |
| sql.Identifier | Psycopg utility for safely composing a SQL identifier |
| Allow-list | Explicit list of accepted values or choices |
| Input validation | Checking whether input meets application rules |
| Authentication | Establishing who the user is |
| Authorisation | Deciding what that user is allowed to do |
| Least privilege | Giving an application or role only the permissions it needs |
| SQLSTATE | Structured code describing a database error condition |

## Further Reading

- [OWASP: SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [Psycopg 3 Documentation: Passing Parameters to SQL Queries](https://www.psycopg.org/psycopg3/docs/basic/params.html)
- [Psycopg 3 Documentation: SQL Composition](https://www.psycopg.org/psycopg3/docs/api/sql.html)
- [PostgreSQL Documentation: Database Roles and Privileges](https://www.postgresql.org/docs/current/user-manag.html)
