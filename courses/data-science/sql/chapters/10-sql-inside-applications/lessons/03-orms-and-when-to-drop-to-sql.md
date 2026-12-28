---
lesson_id: SQL-CH10-L03
title: "ORMs and When to Drop to SQL"
chapter_id: SQL-CH10
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 3
tags: "sql,python,sqlalchemy,orm,sql-core,query-design,transactions"
---

# ORMs and When to Drop to SQL

## Why This Lesson Matters

A Python application may contain dozens of database operations. Writing every statement by hand gives you direct control, but repeated code can become difficult to maintain. An **Object-Relational Mapper (ORM)** is a tool that connects database tables to objects in a programming language. It is like a translator between two filing systems: relational tables on one side and Python objects on the other.

An ORM can make routine application work clearer. It can map a product row to a Product object, manage relationships, and track changes. But it cannot make a poor query good, and it cannot replace understanding joins, indexes, transactions, or SQL itself.

This lesson uses SQLAlchemy 2.x to compare raw SQL, SQLAlchemy Core, and the ORM. You will learn when each approach is useful and how to move between them without losing control of the database.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain ORM, SQLAlchemy Core, mapped class, and Session in plain language.
- Connect SQLAlchemy 2.x to PostgreSQL using Psycopg.
- Query rows using the ORM's select construct.
- Use SQLAlchemy Core and bound text statements when they are a better fit.
- Compare ORM and handwritten SQL using practical criteria.
- Recognise common performance and lifecycle problems such as N+1 queries.
- Know when to use raw SQL for complex or database-specific operations.

## Prerequisites

You should understand Python functions and classes, SQL SELECT and JOIN, parameterised queries, transactions, and the Psycopg connection pattern from the previous lessons.

## What Is an ORM?

An ORM maps relational database records to objects in a programming language.

For example, the row:

| product_id | sku | product_name | unit_price |
|---:|---|---|---:|
| 1 | NOTE-701 | Notebook | 49.95 |

can be represented by an object with attributes such as product.product_id, product.sku, and product.unit_price.

The ORM helps construct SQL statements and convert result rows into mapped objects. It can also track changes to those objects and issue the corresponding INSERT or UPDATE operations when the transaction is flushed.

An ORM does not eliminate SQL. The database still receives SQL statements, chooses query plans, enforces constraints, and performs the work.

## SQLAlchemy Has Two Related Toolkits

SQLAlchemy provides two major ways to work with relational data:

- **Core:** a SQL toolkit that lets you build SQL expressions with Python objects while staying close to tables, columns, joins, and statements.
- **ORM:** a layer built on Core that maps rows to Python classes and tracks object changes through a Session.

Think of Core as a well-organised toolbox for assembling SQL instructions. The ORM adds a way to represent database records as application objects.

| Approach | What you work with | Useful when |
|---|---|---|
| Driver SQL | SQL strings and bound parameters | You need direct control and a small, focused query |
| SQLAlchemy Core | Tables, columns, and SQL expression objects | You want composable SQL without mapping everything to objects |
| SQLAlchemy ORM | Mapped Python classes and Session | Your application works with domain objects and relationships |

None is universally best. Choose according to the shape of the task, maintainability, observability, and performance evidence.

## Install SQLAlchemy

Install SQLAlchemy 2.x and use Psycopg 3 as the PostgreSQL driver:

~~~bash
python -m pip install "sqlalchemy>=2.0,<3.0" "psycopg[binary]"
~~~

This course uses the SQLAlchemy 2.x style with select() and Session.execute() or Session.scalars(). Older SQLAlchemy tutorials may show the legacy Query API. Learn the modern 2.x pattern for new examples.

For SQLAlchemy, use a connection URL with the Psycopg driver name:

~~~text
postgresql+psycopg://app_user:YOUR_PASSWORD@localhost:5432/shop_db
~~~

Keep the actual URL in an environment variable such as SQLALCHEMY_DATABASE_URL. Do not hard-code credentials or commit them.

## Map a Python Class to a Table

A **mapped class** is a Python class linked to a database table. SQLAlchemy's Declarative mapping style describes the table name and its columns through Python attributes.

Create a file named product_orm_demo.py:

~~~python
import os
from decimal import Decimal

from sqlalchemy import BigInteger, Numeric, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class Product(Base):
    __tablename__ = "application_products_lab"

    product_id: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
    )
    sku: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )
    product_name: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )
    unit_price: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        nullable=False,
    )


database_url = os.environ["SQLALCHEMY_DATABASE_URL"]
engine = create_engine(database_url, pool_pre_ping=True)

with Session(engine) as session:
    statement = (
        select(Product)
        .where(Product.unit_price >= Decimal("10.00"))
        .order_by(Product.product_name)
    )

    products = session.scalars(statement).all()

    for product in products:
        print(product.product_id, product.sku, product.product_name, product.unit_price)

engine.dispose()
~~~

The class describes the table that already exists from the previous lessons. It does not need to create the table for this query. The select(Product) statement asks SQLAlchemy to return Product objects. The where condition is built from mapped attributes, and SQLAlchemy binds the Decimal value separately.

The engine manages database connectivity and a connection pool. The Session is the application's unit of work for ORM operations. A Session obtains a connection when needed and manages the transaction for its database work.

## Understand the Session

A **Session** is an object that coordinates ORM queries, loaded objects, changes, and transactions. Think of it as a work folder for one database task: it keeps track of the objects you have loaded and the changes you intend to save.

For reads:

~~~python
with Session(engine) as session:
    products = session.scalars(
        select(Product).order_by(Product.product_id)
    ).all()
~~~

The Session closes at the end of the block. For changes, use an explicit transaction boundary:

~~~python
with Session(engine) as session:
    with session.begin():
        product = session.get(Product, 1)

        if product is not None:
            product.unit_price = Decimal("55.00")
~~~

When the session.begin() block ends normally, SQLAlchemy flushes pending changes and commits the transaction. If an exception escapes the block, it rolls back. The outer Session context then closes the Session.

This makes the unit of work explicit. Avoid keeping a Session open globally and sharing it among unrelated requests. A Session is intended for a bounded unit of work; concurrent tasks should not manipulate the same Session at the same time.

## SQLAlchemy Core: Build SQL Without ORM Objects

Sometimes you want SQL construction without mapping an object class. SQLAlchemy Core provides table and expression tools for this.

A compact text statement is useful when you already know the SQL you want:

~~~python
from sqlalchemy import text

statement = text(
    """
    SELECT product_id, sku, product_name, unit_price
    FROM application_products_lab
    WHERE sku = :sku
    """
)

with engine.connect() as connection:
    result = connection.execute(statement, {"sku": "NOTE-701"})
    rows = result.mappings().all()

for row in rows:
    print(row["product_id"], row["product_name"], row["unit_price"])
~~~

The :sku marker is a SQLAlchemy bind parameter. The dictionary supplies its value separately. This is the Core approach: you remain close to SQL while using the library for connection handling and parameter binding.

For larger dynamic statements, Core expression objects can compose SELECT, JOIN, WHERE, GROUP BY, and other constructs without manually concatenating SQL strings. You still need to know what SQL you intend the database to run.

## Compare the Same Question in SQL and ORM

A raw Psycopg query can be direct and easy to inspect:

~~~python
cursor.execute(
    """
    SELECT product_id, product_name, unit_price
    FROM application_products_lab
    WHERE unit_price >= %s
    ORDER BY product_name
    """,
    ("10.00",),
)
rows = cursor.fetchall()
~~~

The ORM form is:

~~~python
statement = (
    select(Product)
    .where(Product.unit_price >= Decimal("10.00"))
    .order_by(Product.product_name)
)

products = session.scalars(statement).all()
~~~

Both can express the same intent. The first returns driver rows; the second returns Product objects. The best choice depends on what the surrounding application needs.

Use handwritten SQL when:
- The query is already clear and compact.
- It uses PostgreSQL-specific features that are awkward in the ORM.
- You need precise control over a complex reporting query.
- You want a query to match a tested SQL plan or database view.
- The team can maintain the SQL and its parameter binding.

Use ORM mapping when:
- Application code naturally works with customer, order, and product objects.
- You need to manage related objects and their changes.
- The mapping removes repeated row-to-object conversion code.
- The team understands Session and relationship loading behaviour.

Use Core when:
- You want query construction from program logic but do not need domain objects.
- You need reusable SQL expressions, joins, or parameterised statements.
- A schema-centric approach is clearer than a class-based model.

A project can use all three. An ORM does not require every report and data operation to be expressed through mapped objects.

## Relationships and the N+1 Query Problem

A mapped relationship lets an application navigate between related objects. For example, an Order object may have a customer relationship. Depending on how that relationship is loaded, accessing it can cause another SQL query.

The **N+1 query problem** occurs when an application runs one query to retrieve a list of records and then runs an additional query for each record to load related data. If a page displays 100 orders and loads each customer's details separately, it can accidentally send 101 queries instead of one or a small number of queries.

The problem is not that ORMs are inherently slow. It is that the developer must understand how objects are loaded.

SQLAlchemy provides loading strategies such as selectinload and joinedload. These can reduce repeated round trips when used with an appropriate relationship mapping.

~~~python
from sqlalchemy import select
from sqlalchemy.orm import selectinload

with Session(engine) as session:
    statement = (
        select(Order)
        .options(selectinload(Order.items))
        .order_by(Order.order_id)
    )

    orders = session.scalars(statement).all()
~~~

This is an illustrative pattern: it assumes Order has a mapped items relationship. selectinload normally issues a separate query for related rows in batches rather than one query for every individual order.

Choose loading strategy from the expected result shape. joinedload can be useful for some many-to-one or small relationships, but joining collections can multiply rows in the database result. Use SQLAlchemy's documentation and inspect emitted SQL rather than assuming one strategy is always best.

## Know When to Drop to SQL

Dropping to SQL means using a handwritten statement for a particular operation while keeping the surrounding application architecture. It does not mean abandoning the ORM or writing unsafe string concatenation.

For example, a monthly sales report may be easier to express as SQL with a CTE and window function. A bulk update may be more understandable as one set-based SQL statement than as a Python loop that loads and updates thousands of objects.

You can use SQLAlchemy text with bound values:

~~~python
from sqlalchemy import text

statement = text(
    """
    SELECT
        customer_id,
        SUM(order_total) AS lifetime_value
    FROM customer_order_summary
    WHERE ordered_at >= :start_at
      AND ordered_at < :end_at
    GROUP BY customer_id
    ORDER BY lifetime_value DESC
    """
)

with engine.connect() as connection:
    rows = connection.execute(
        statement,
        {
            "start_at": "2026-01-01",
            "end_at": "2027-01-01",
        },
    ).mappings().all()
~~~

This assumes a database view or table named customer_order_summary with the listed columns. The values are still bound parameters. Do not switch back to f-strings just because the SQL is written by hand.

A useful rule is:
- Use the ORM for clear object-oriented work.
- Use Core for composable SQL when objects are unnecessary.
- Use handwritten SQL for queries whose relational shape is clearer when written directly.
- Measure and review the actual SQL when performance matters.

## The ORM Does Not Remove Database Responsibilities

Even with an ORM, you still need to understand:
- Whether the query returns the intended rows.
- Whether joins multiply rows unexpectedly.
- Whether indexes support its filters and joins.
- Whether the Session commits or rolls back changes.
- Whether relationships are loaded efficiently.
- Whether constraints and foreign keys protect the data.
- Whether parameters are bound safely.
- Whether access control restricts the rows returned.

The database remains responsible for executing SQL. If the ORM creates a query that performs poorly, the query plan still needs to be inspected.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Believing an ORM means you no longer need SQL | Generated statements can still be wrong or expensive | Learn the SQL produced by the tool |
| Sharing one Session across concurrent requests | Session state and transactions are not designed for this sharing pattern | Use a bounded Session per request or unit of work |
| Leaving a Session open indefinitely | Connections and object state may remain attached | Keep Session scope short |
| Using an ORM for every analytical query | Complex reporting can become harder to read | Use Core or raw SQL when clearer |
| Writing raw SQL with string concatenation | It reintroduces injection risk | Use bind parameters |
| Loading related rows inside a loop | It can create N+1 queries | Choose an eager loading strategy |
| Assuming selectinload and joinedload are identical | They produce different SQL and result shapes | Select from relationship cardinality and measure |
| Committing after every small change | It can split one business operation into partial states | Group related work in one transaction |
| Ignoring SQL emitted by the ORM | Hidden queries can multiply database work | Log or inspect SQL during development |
| Assuming ORM models replace constraints | Other applications can still write invalid data | Keep essential rules in PostgreSQL |

## Practical Exercise

Use the application_products_lab table.

1. Install SQLAlchemy 2.x and Psycopg 3.
2. Create a mapped Product class for the existing product table.
3. Query products with a minimum price using select(Product).
4. Run the same query using SQLAlchemy Core and text() with a bound parameter.
5. Compare both results with a direct Psycopg query.
6. Update one product inside session.begin().
7. Explain when you would use an ORM object and when you would write a SQL statement directly.
8. Describe how a loop that loads one relationship per order can create N+1 queries.
9. Explain how you would inspect the SQL emitted by the ORM before tuning performance.

### Answer Guidance

The mapped class should use the existing table name and correct column types. The ORM select uses mapped class attributes and returns Product objects. The Core text statement uses named bind parameters and returns row mappings. The direct driver statement uses Psycopg placeholders. The three approaches can return the same data but expose it differently to Python. A short Session per unit of work and explicit transaction block are preferable to a global Session. Raw SQL remains parameterised and can coexist with ORM code.

## Knowledge Check

1. What does an ORM map?
2. What is SQLAlchemy Core?
3. What is the role of a SQLAlchemy Session?
4. How does an ORM query differ from a Core text statement?
5. Why does an ORM still require SQL knowledge?
6. What is the N+1 query problem?
7. What does selectinload help with?
8. When might handwritten SQL be clearer than an ORM query?
9. Why should a Session not be shared across concurrent requests?
10. What should you inspect when an ORM-powered page is slow?

### Check Your Understanding

1. Relational database records and relationships to objects in a programming language.
2. SQLAlchemy's SQL toolkit for building and executing SQL expressions without requiring ORM-mapped objects.
3. It coordinates ORM queries, objects, changes, and transactions for a bounded unit of work.
4. ORM queries work with mapped classes and return objects; Core text executes explicit SQL and returns row data.
5. The database still executes SQL and query design, joins, indexes, and transactions still matter.
6. One list query followed by one query per record for related data.
7. It batches relationship loading to avoid one query per parent object in many common cases.
8. For complex analytical SQL, PostgreSQL-specific features, or a query whose relational shape is easier to express directly.
9. A Session holds mutable unit-of-work and transaction state and is not intended for concurrent sharing.
10. The emitted SQL, query count, result size, loading strategy, and PostgreSQL query plan.

## Summary

An ORM maps database rows to application objects and can manage changes through a Session. SQLAlchemy Core provides composable SQL without requiring object mapping. Driver SQL remains useful for direct control. Choose among them based on clarity, result shape, maintainability, and measured performance. Understand Session lifecycle, transactions, relationship loading, and the N+1 query problem. Keep parameter binding in every approach and use the database's own constraints and query plans as the source of truth.

## Key Terminology

| Term | Meaning |
|---|---|
| ORM | Tool that maps relational data to programming-language objects |
| Mapped class | Python class associated with a database table |
| SQLAlchemy Core | SQL toolkit for building and executing SQL expressions |
| Declarative mapping | SQLAlchemy style that describes tables through Python classes |
| Engine | SQLAlchemy object that manages database connectivity and pooling |
| Session | Unit-of-work object for ORM queries, changes, and transactions |
| Unit of work | Bounded set of operations managed together |
| Identity map | Session mechanism that maintains one in-memory object per database identity |
| Bind parameter | Value supplied separately from SQL statement text |
| N+1 query problem | One list query followed by one query per record for related data |
| selectinload | SQLAlchemy relationship-loading strategy that loads related rows in batches |
| joinedload | SQLAlchemy strategy that loads a relationship through a SQL join |
| Core expression | Programmatic SQL expression built with SQLAlchemy objects |
| Raw SQL | SQL statement written directly by the developer |

## Further Reading

- [SQLAlchemy 2.0: Unified Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/)
- [SQLAlchemy 2.0: ORM Querying Guide](https://docs.sqlalchemy.org/en/20/orm/queryguide/)
- [SQLAlchemy 2.0: Session Basics](https://docs.sqlalchemy.org/en/20/orm/session_basics.html)
- [SQLAlchemy 2.0: Relationship Loading Techniques](https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html)
- [SQLAlchemy 2.0: Working with Transactions and the DBAPI](https://docs.sqlalchemy.org/en/20/tutorial/dbapi_transactions.html)
