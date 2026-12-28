---
lesson_id: SQL-CH10-L01
title: "Connecting and Querying from Code"
chapter_id: SQL-CH10
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 1
tags: "sql,python,postgresql,psycopg,database-connection,application"
---

# Connecting and Querying from Code

## Why This Lesson Matters

So far, you have sent SQL to PostgreSQL from a database tool or terminal. Real applications need to do the same work when a user clicks a button, opens a page, or submits a form. A shop application might load a product, save a customer order, or show a customer's latest transactions.

A database connection is like a telephone line between your program and the database. Your program sends a request, the database processes it, and the answer comes back through that connection. A database driver is the software that lets the programming language speak the database's protocol.

In this lesson, you will connect Python to PostgreSQL using Psycopg 3, run a query, read rows, handle errors, and understand where connections and transactions belong in an application.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the roles of an application, database driver, connection, cursor, and transaction.
- Install Psycopg 3 and connect a Python program to PostgreSQL.
- Keep connection details outside source code.
- Execute SELECT and INSERT statements and read returned rows.
- Use connection context managers to commit or roll back work safely.
- Recognise why web applications need connection reuse or pooling.
- Handle database errors without exposing credentials or sensitive details.

## Prerequisites

You should know basic Python functions, variables, imports, exceptions, and SQL SELECT and INSERT statements. You should have a PostgreSQL database available locally or through a trusted host.

## How a Python Program Reaches PostgreSQL

The main parts are:

- **Application:** the Python program that performs a task, such as loading an order.
- **Driver:** a library that implements communication with a database. Psycopg is a PostgreSQL driver for Python.
- **Connection:** an active conversation with one database session.
- **Cursor:** an object used to execute a statement and inspect its result.
- **Transaction:** a group of database changes that are committed together or rolled back together.

The path looks like this:

```text
User action
   |
   v
Python application
   |
   v
Psycopg driver
   |
   v
PostgreSQL connection
   |
   v
SQL statement and parameters
   |
   v
PostgreSQL result
   |
   v
Python application
```

You still write SQL. The driver does not replace database knowledge; it transports SQL and values, and converts results into Python objects.

## Install Psycopg 3

Psycopg 3 is a PostgreSQL adapter for Python. For a first local project, install its binary distribution:

~~~bash
python -m pip install "psycopg[binary]"
~~~

The binary extra provides packaged client components for common environments, which simplifies the initial setup. In a managed production environment, follow the deployment team's policy for installing and building dependencies.

Check that Python can import it:

~~~bash
python -c "import psycopg; print(psycopg.__version__)"
~~~

This lesson uses Psycopg 3 syntax. Do not mix it with examples for the older Psycopg 2 library without checking the differences.

## Prepare a Small Practice Table

Use the PostgreSQL connection you already configured in the earlier chapters. Create a disposable table:

~~~sql
CREATE TABLE application_products_lab (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku VARCHAR(20) NOT NULL UNIQUE,
    product_name TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0)
);

INSERT INTO application_products_lab (sku, product_name, unit_price)
VALUES
    ('NOTE-701', 'Notebook', 49.95),
    ('PEN-702', 'Blue Pen', 12.50)
ON CONFLICT (sku) DO NOTHING;
~~~

The INSERT is safe to repeat because it skips rows whose SKU already exists. These records are examples only; they are separate from a production product catalogue.

## Keep Connection Details Outside Python Code

A connection requires information such as the database host, port, database name, username, and authentication method. This information is commonly called a connection string or connection URI.

Do not commit a real password to Git. Read the connection URI from an environment variable named DATABASE_URL.

For PowerShell, set it in the terminal that will run the program:

~~~powershell
$env:DATABASE_URL = "postgresql://app_user:YOUR_PASSWORD@localhost:5432/shop_db"
~~~

For a Bash-compatible terminal:

~~~bash
export DATABASE_URL="postgresql://app_user:YOUR_PASSWORD@localhost:5432/shop_db"
~~~

Replace the example role, password, host, and database name with your own local values. Do not paste a real credential into a public repository, screenshot, notebook, or chat.

The database role used by an application should have only the permissions required by that application. For example, a product catalogue page may need SELECT access but should not automatically receive permission to modify database roles or drop tables.

## Open a Connection and Read a Row

Create a file named app_read_product.py:

~~~python
import os
import sys

import psycopg
from psycopg.rows import dict_row


def find_product(product_id: int) -> dict[str, object] | None:
    database_url = os.environ.get("DATABASE_URL")
    if not database_url:
        raise RuntimeError("Set DATABASE_URL before running this program.")

    with psycopg.connect(database_url, row_factory=dict_row) as connection:
        cursor = connection.execute(
            """
            SELECT product_id, sku, product_name, unit_price
            FROM application_products_lab
            WHERE product_id = %s
            """,
            (product_id,),
        )
        return cursor.fetchone()


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python app_read_product.py PRODUCT_ID")
        return 2

    try:
        product_id = int(sys.argv[1])
        product = find_product(product_id)
        if product is None:
            print("Product not found.")
        else:
            print(product)
        return 0
    except ValueError:
        print("Product ID must be a whole number.")
        return 2
    except psycopg.Error as error:
        print(f"Database operation failed (SQLSTATE {error.sqlstate}).")
        return 1
    except RuntimeError as error:
        print(error)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
~~~

Run it with an ID that exists:

~~~bash
python app_read_product.py 1
~~~

The exact ID depends on the identity sequence in your database. If your first product has another ID, use that value.

There are several details worth noticing:

1. The program checks that DATABASE_URL exists before connecting.
2. Psycopg opens the PostgreSQL connection.
3. The SQL statement uses a parameter marker for product_id.
4. The value is passed separately in a tuple.
5. dict_row asks Psycopg to return a row that can be accessed by column name.
6. fetchone returns one row or None if no row matched.
7. The connection is closed when the with block ends.

The parameter marker in this Psycopg query is %s. It is not a Python string-format placeholder and it should not be surrounded by quotes. You will study parameter binding and injection prevention in the next lesson.

## Read Several Rows

A search page often needs several rows:

~~~python
import os

import psycopg
from psycopg.rows import dict_row


def list_products(limit: int = 20) -> list[dict[str, object]]:
    database_url = os.environ["DATABASE_URL"]

    with psycopg.connect(database_url, row_factory=dict_row) as connection:
        cursor = connection.execute(
            """
            SELECT product_id, sku, product_name, unit_price
            FROM application_products_lab
            ORDER BY product_id
            LIMIT %s
            """,
            (limit,),
        )
        return cursor.fetchall()
~~~

fetchall returns all rows from this result. That is appropriate for a deliberately small result such as a short page. Do not fetch millions of rows into memory just because fetchall is convenient. Use a suitable limit, stream or batch results when necessary, and avoid returning unbounded data to a web request.

You can also iterate over the cursor:

~~~python
with psycopg.connect(database_url, row_factory=dict_row) as connection:
    with connection.cursor() as cursor:
        cursor.execute(
            "SELECT product_id, product_name FROM application_products_lab"
        )
        for row in cursor:
            print(row["product_id"], row["product_name"])
~~~

The cursor returns rows as the program reads them. This can be useful when processing a result incrementally.

## Insert a Row and Receive Its Generated ID

Applications often need the database-generated identifier after inserting a record. PostgreSQL's RETURNING clause gives it back:

~~~python
import os

import psycopg


def add_product(sku: str, name: str, price: str) -> int:
    database_url = os.environ["DATABASE_URL"]

    with psycopg.connect(database_url) as connection:
        row = connection.execute(
            """
            INSERT INTO application_products_lab
                (sku, product_name, unit_price)
            VALUES (%s, %s, %s)
            RETURNING product_id
            """,
            (sku, name, price),
        ).fetchone()

        if row is None:
            raise RuntimeError("The insert did not return a product ID.")

        return row[0]
~~~

The connection context manager commits the transaction when the block exits normally. If an exception escapes the block, Psycopg rolls the transaction back and closes the connection. This is a useful default for a small operation that should either succeed as a unit or fail without leaving a partial transaction.

If the program performs several related changes, put them inside the same transaction deliberately. Chapter 6 introduced BEGIN, COMMIT, and ROLLBACK; those ideas still apply when SQL is executed from Python.

## Understand Context Managers and Transactions

A **context manager** is a Python object used with the with statement to manage setup and cleanup. It is like borrowing a meeting room: the room is opened for use and cleaned up when the meeting finishes, including when an error occurs.

Psycopg connection context management is important:

~~~python
with psycopg.connect(database_url) as connection:
    connection.execute(
        "UPDATE application_products_lab SET unit_price = %s WHERE sku = %s",
        ("55.00", "NOTE-701"),
    )
~~~

On normal exit, an open transaction is committed. If an exception occurs, it is rolled back. The connection is closed at the end of the block.

Do not confuse the connection context with a cursor context. The connection controls the database session and transaction lifecycle. A cursor is used to execute and fetch results. Both can be used with with blocks.

A transaction should remain short. Do not keep a database transaction open while a user reads a page, fills in a form, or waits for a remote API. Long transactions can hold resources and locks and can interfere with other work.

## Handle Errors Without Leaking Secrets

Database operations can fail because of a duplicate key, invalid data, a missing table, a network interruption, or incorrect permissions. A program should distinguish expected input errors from database failures.

Psycopg errors expose structured information such as SQLSTATE. It is often safer to record the SQLSTATE and a request identifier in application logs rather than printing the complete connection string or exposing raw database errors to an end user.

For example:

~~~python
try:
    product = find_product(1)
except psycopg.Error as error:
    logger.exception(
        "Product query failed; sqlstate=%s",
        error.sqlstate,
    )
    raise
~~~

This snippet assumes that the application has configured a Python logger named logger. In a web application, return an appropriate user-facing message while keeping diagnostic details in access-controlled logs. Do not reveal passwords, connection URIs, internal hostnames, table structure, or raw SQL errors to visitors.

## Connections, Requests, and Connection Pools

A connection represents a database session. Opening a new connection has a cost: the client and server must establish the session, authenticate, and allocate resources. A program that opens a brand-new connection for every small database operation can waste time and exhaust the server's available connections.

A **connection pool** is a managed collection of reusable database connections. Think of a taxi stand: instead of building a new vehicle for every passenger, the system reuses a vehicle after one journey ends.

A desktop script may use one short-lived connection. A web service with many concurrent requests will usually use a pool so requests can borrow and return connections. The pool size, timeouts, and total number of application workers must be planned together; increasing the pool without a limit can overload PostgreSQL.

Psycopg provides a separate pool package. Its API is not required for this first connection lesson. The important design rule is to reuse a controlled number of connections rather than opening unlimited sessions.

## A Note About Async Applications

Psycopg 3 also offers asynchronous connections for applications built around Python's asyncio. Async database access can help an application handle waiting operations without blocking the event loop, but it does not automatically make every query faster. The application must use async operations consistently and manage connection pooling and transactions correctly.

Start with ordinary synchronous code until you understand connection, transaction, and error handling. Learn asynchronous database access when the architecture requires it, not merely because the word async sounds faster.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Putting the database password in source code | Credentials can leak through Git, notebooks, or logs | Read secrets from environment or a secret manager |
| Opening a connection and never closing it | Database sessions and resources remain occupied | Use context managers or explicit cleanup |
| Fetching every row for a large table | The application can use too much memory | Apply limits or process results incrementally |
| Assuming a query returns a row | No matching record produces None from fetchone | Check for the missing-row case |
| Treating a cursor as a connection | They have different responsibilities | Use the connection for the session and transaction |
| Leaving a transaction open during user interaction | Locks and resources may remain held | Keep database work short |
| Printing raw database errors to a visitor | Internal details may be exposed | Show a safe message and log controlled diagnostics |
| Creating a new connection for every small request | Connection overhead and server load increase | Reuse connections through a controlled pool |
| Mixing Psycopg 2 and Psycopg 3 examples | APIs and context-manager behaviour differ | Check that code targets the installed major version |
| Assuming Python code replaces SQL knowledge | Incorrect joins and filters remain incorrect | Design and inspect the SQL deliberately |

## Practical Exercise

Create the application_products_lab table and add the two sample products. Then write a Python script that:

1. Reads DATABASE_URL from the environment.
2. Opens a Psycopg connection.
3. Lists products in product_id order.
4. Accepts a product ID from the command line.
5. Fetches one product and handles the not-found case.
6. Adds a new product and prints its generated ID.
7. Handles a database error without printing the connection URI.
8. Uses a context manager so the connection and transaction are closed correctly.

Next, explain how the design would change if 100 web requests arrived at the same time.

### Answer Guidance

A correct script imports psycopg, reads the connection URI from an environment variable, and uses a with block. It calls execute with a SQL statement and a separate parameter tuple, then uses fetchone or fetchall according to the expected result size. An INSERT can use RETURNING product_id. A database exception should be logged with safe diagnostic information, not exposed in full to an end user. A web service should use a bounded connection pool and short transactions instead of opening unlimited new connections.

## Knowledge Check

1. What is a database driver?
2. What is the difference between a connection and a cursor?
3. What does a database transaction do?
4. Why should DATABASE_URL not be stored in a public source file?
5. What does fetchone return when no row matches?
6. What does RETURNING provide after an INSERT?
7. What does a Psycopg connection context manager do on normal exit?
8. What happens when an exception escapes the connection context?
9. Why should a web service reuse a controlled number of connections?
10. Why should raw database errors not be shown directly to visitors?

### Check Your Understanding

1. Software that lets an application communicate with a particular database.
2. A connection represents the database session; a cursor executes statements and reads their results.
3. It groups related changes so they can be committed together or rolled back on failure.
4. A committed file can expose credentials to anyone who can read the repository.
5. None.
6. Values generated or affected by the statement, such as the new row's primary key.
7. It commits an open transaction and closes the connection.
8. The open transaction is rolled back and the connection is closed.
9. Connections have overhead and the database has finite resources.
10. Raw errors may expose internal database details, schema information, or other sensitive data.

## Summary

Applications use database drivers to send SQL and receive results. Psycopg 3 connects Python to PostgreSQL, executes statements, and returns rows. Keep credentials outside source code, use context managers to manage connection and transaction lifecycles, and fetch only the rows the application needs. A small script can use one connection, while a concurrent web service should normally use a bounded connection pool. Good application code still depends on good SQL and careful error handling.

## Key Terminology

| Term | Meaning |
|---|---|
| Application | Program that performs work for a user or another system |
| Database driver | Library that communicates with a database |
| Connection | Active session between an application and a database |
| Cursor | Object used to execute a statement and fetch its results |
| Transaction | Group of changes committed together or rolled back |
| Context manager | Python mechanism used with with to manage resources and cleanup |
| Connection URI | Text describing how to reach and authenticate with a database |
| Environment variable | Named value supplied to a running process |
| Connection pool | Managed collection of reusable database connections |
| fetchone | Reads one result row or returns None when no row remains |
| fetchall | Reads all remaining result rows |
| RETURNING | SQL clause that returns values produced or affected by a statement |
| SQLSTATE | Standardised code describing a database error condition |
| Async connection | Connection API designed for asynchronous Python code |

## Further Reading

- [Psycopg 3 Documentation: Getting Started and Basic Usage](https://www.psycopg.org/psycopg3/docs/basic/usage.html)
- [Psycopg 3 Documentation: Connection Classes](https://www.psycopg.org/psycopg3/docs/api/connections.html)
- [Psycopg 3 Documentation: Transactions](https://www.psycopg.org/psycopg3/docs/basic/transactions.html)
- [PostgreSQL Documentation: Client Authentication](https://www.postgresql.org/docs/current/client-authentication.html)
- [PostgreSQL Documentation: RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
