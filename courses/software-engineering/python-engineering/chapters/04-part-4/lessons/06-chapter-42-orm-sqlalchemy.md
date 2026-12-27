---
lesson_id: PYTHON-ENGINEERING-CH04-L06
title: "ORM & SQLAlchemy"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 6
tags: "python-mastery"
original_slug: "chapter-42-orm-sqlalchemy"
---

**Summary.** In backend development, applications often need to interact with databases. Traditionally, developers write raw SQL queries to perform operations such as inserting, retrieving, updating, or deleting data.
**Prerequisites.** None recorded.

---

# ORM & SQLAlchemy

## Concept Explanation

In backend development, applications often need to interact with databases. Traditionally, developers write raw SQL queries to perform operations such as inserting, retrieving, updating, or deleting data.

However, writing SQL directly inside application code can become complex, repetitive, and difficult to maintain in large systems.

To solve this problem, developers use ORM (Object Relational Mapping).

ORM allows developers to interact with databases using programming language objects instead of writing SQL queries manually.

### Example idea:

### Database Table → Python ClassTable Row → ObjectTable Column → Attribute

ORM makes database operations easier and more readable.

## What is SQLAlchemy

SQLAlchemy is the most widely used ORM library in Python.

### It allows developers to:

Define database tables using Python classesQuery data using Python syntaxManage database relationshipsHandle database connections efficiently

### SQLAlchemy supports many databases including:

### PostgreSQLMySQLSQLiteOracle

Because of its flexibility and power, SQLAlchemy is widely used in Flask and FastAPI applications.

## Installing SQLAlchemy

Install SQLAlchemy using pip.

### pip install sqlalchemy

### Import SQLAlchemy:

### from sqlalchemy import create_engine

## Database Engine

The first step is creating a database engine, which manages the connection to the database.

### Example:

```py
from sqlalchemy import create_engineengine = create_engine("sqlite:///store.db")
```

### Explanation:

```py
create_engine() → establishes database connectionsqlite:///store.db → database location
```

## Defining Database Models

In SQLAlchemy, tables are defined using Python classes.

### Example:

from sqlalchemy.orm import declarative_basefrom sqlalchemy import Column, Integer, StringBase = declarative_base()class Product(Base): __tablename__ = "products" id = Column(Integer, primary_key=True) name = Column(String) price = Column(Integer)

### Explanation:

## Creating Tables

Once models are defined, tables can be created in the database.

### Example:

### Base.metadata.create_all(engine)

This automatically generates database tables based on the defined models.

## Database Sessions

SQLAlchemy uses sessions to interact with the database.

### Example:

from sqlalchemy.orm import sessionmakerSession = sessionmaker(bind=engine)session = Session()

A session manages database transactions.

## Inserting Data

Example inserting a new product.

new_product = Product(name="Laptop", price=1200)session.add(new_product)session.commit()

### Explanation:

### add() → stages object for insertioncommit() → saves changes to database

## Querying Data

Example retrieving records.

### products = session.query(Product).all()print(products)

### Example output:

### [Product(id=1, name='Laptop', price=1200)]

### Querying specific data:

### session.query(Product).filter_by(name="Laptop").first()

## Updating Data

Example updating a record.

### product = session.query(Product).first()product.price = 1300session.commit()

This modifies the product price.

## Deleting Data

Example deleting a record.

### product = session.query(Product).first()session.delete(product)session.commit()

The record is removed from the database.

## Relationships Between Tables

SQLAlchemy supports relationships between tables.

### Example:

### User → OrdersOrder → Products

### Example model relationship:

from sqlalchemy import ForeignKeyfrom sqlalchemy.orm import relationshipclass Order(Base): __tablename__ = "orders" id = Column(Integer, primary_key=True) user_id = Column(Integer, ForeignKey("users.id"))

Relationships allow complex data structures.

## Advantages of ORM

Using ORM provides several benefits.

Cleaner codeLess repetitive SQLEasier maintenanceDatabase independenceObject-oriented design

ORM allows developers to focus on application logic instead of SQL syntax.

## ORM vs Raw SQL

Both approaches are useful depending on the situation.

## Using SQLAlchemy with FastAPI

### Example integration:

@app.get("/products")def get_products(): products = session.query(Product).all() return products

This endpoint retrieves products from the database.

## Real-World Backend Workflow

### Typical backend workflow:

Client request ↓API endpoint ↓SQLAlchemy query ↓Database ↓Response returned to client

ORM acts as a bridge between application logic and database.

## Common Mistakes

Forgetting to commit transactions.

Creating too many database sessions.

Ignoring database indexing.

Not handling database errors.

## Interview Questions

### Common interview questions include:

- What is ORM?

- What is SQLAlchemy?

- Difference between ORM and raw SQL?

- What is a database session?

- What is a model in SQLAlchemy?

### Example question:

### Why do developers use ORM frameworks?

### Answer:

To simplify database interaction and represent database tables as programming objects.

## Practice Questions

- Install SQLAlchemy and create a database engine.

- Define a model class for a product table.

- Insert a record using SQLAlchemy.

- Query data from the database.

- Update and delete records.

## Mini Project

## Product Management System

### Example model:

```py
class Product(Base): __tablename__ = "products" id = Column(Integer, primary_key=True) name = Column(String) price = Column(Integer)
```

### Insert product:

### product = Product(name="Laptop", price=1200)session.add(product)session.commit()

### Retrieve products:

### session.query(Product).all()

## Key Takeaways

ORM simplifies database interaction by mapping database tables to programming objects.

### Important concepts include:

### SQLAlchemy ORMModelsDatabase sessionsCRUD operationsTable relationships

SQLAlchemy helps developers build clean, maintainable, and scalable backend applications.

## Summary

ORM (Object Relational Mapping) is a technique that allows developers to interact with relational databases using programming language objects instead of writing raw SQL queries. It creates a mapping between database tables and classes in a programming language, making database operations more intuitive and easier to manage.

In ORM systems, a database table is represented as a class, each row in the table corresponds to an object, and each column becomes an attribute of that object. This approach allows developers to perform database operations using object-oriented programming concepts rather than directly writing SQL statements.

SQLAlchemy is one of the most widely used ORM libraries in Python. It provides tools to define database models using Python classes, manage database connections, execute queries, and handle relationships between tables. SQLAlchemy supports multiple relational databases such as PostgreSQL, MySQL, and SQLite, making it flexible for different backend systems.

Using SQLAlchemy, developers define models that represent database tables. These models include attributes that correspond to table columns. Once models are defined, SQLAlchemy can automatically create the corresponding tables in the database.

Database interactions are handled through sessions, which manage transactions such as inserting new records, querying data, updating values, or deleting entries. Developers create objects representing records and use session operations to store or modify them in the database.

SQLAlchemy also supports relationships between tables, enabling complex data structures such as users linked to orders or products linked to categories. This makes it suitable for building scalable and structured backend applications.

By using ORM tools like SQLAlchemy, developers can write cleaner, more maintainable code, reduce repetitive SQL queries, and integrate database logic more naturally within Python applications. For this reason, SQLAlchemy is widely used in modern backend frameworks such as Flask and FastAPI.

