---
lesson_id: PYTHON-ENGINEERING-CH04-L05
title: "Database Integration (PostgreSQL/MySQL)"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 5
tags: "python-mastery"
original_slug: "chapter-41-database-integration-postgresql-mysql"
---

**Summary.** Most real-world backend applications need to store and retrieve data.
**Prerequisites.** None recorded.

---

# Database Integration (PostgreSQL/MySQL)

## Concept Explanation

Most real-world backend applications need to store and retrieve data.

### This data may include:

### User accountsOrdersProductsTransactionsLogs

To manage this data efficiently, applications use databases.

A database allows applications to store structured data, retrieve it quickly, update records, and maintain relationships between data items.

### In backend systems, databases are typically relational databases such as:

### PostgreSQLMySQLSQLite

Python backend applications connect to these databases to perform CRUD operations.

### CRUD stands for:

### CreateReadUpdateDelete

## Relational Databases

Relational databases store data in tables.

### Example table:

Each row is a record, and each column represents an attribute.

Tables can also be linked using relationships.

### Example:

### Users tableOrders tableProducts table

Relationships allow complex data models.

## PostgreSQL Overview

PostgreSQL is a powerful open-source relational database.

### It is widely used in:

### Enterprise applicationsFinancial systemsLarge-scale web servicesData platforms

### Advantages:

### High reliabilityStrong securityAdvanced SQL featuresScalability

PostgreSQL is commonly used with FastAPI and Flask backends.

## MySQL Overview

MySQL is another widely used relational database.

### Popular platforms using MySQL include:

### WordPressFacebook (historically)E-commerce systemsContent management systems

### Advantages:

### Easy to useHigh performanceLarge community support

MySQL is often used for web applications and APIs.

## Installing Database Connectors

Python applications use database connectors to interact with databases.

### Example connectors:

### psycopg2 → PostgreSQLmysql-connector → MySQLsqlite3 → SQLite

### Install PostgreSQL connector:

### pip install psycopg2-binary

### Install MySQL connector:

### pip install mysql-connector-python

## Connecting to PostgreSQL

### Example connection:

```py
import psycopg2conn = psycopg2.connect( database="shop", user="admin", password="password", host="localhost", port="5432")cursor = conn.cursor()
```

### Explanation:

connect() → establishes database connectioncursor() → allows executing SQL queries

## Creating Tables

### Example SQL query:

cursor.execute("""CREATE TABLE products(id SERIAL PRIMARY KEY,name TEXT,price INTEGER)""")conn.commit()

This creates a products table.

## Inserting Data

### Example:

cursor.execute("INSERT INTO products(name, price) VALUES(%s,%s)",("Laptop",1200))conn.commit()

### Insert multiple records:

products = [("Phone",800),("Tablet",600)]cursor.executemany("INSERT INTO products(name, price) VALUES(%s,%s)",products)conn.commit()

## Retrieving Data

### Example query:

### cursor.execute("SELECT * FROM products")rows = cursor.fetchall()print(rows)

### Example output:

### [(1,'Laptop',1200),(2,'Phone',800),(3,'Tablet',600)]

## Updating Records

### Example:

cursor.execute("UPDATE products SET price = 900 WHERE name='Phone'")conn.commit()

This modifies the product price.

## Deleting Records

### Example:

### cursor.execute("DELETE FROM products WHERE name='Tablet'")conn.commit()

This removes a record from the database.

## Using Database with FastAPI

### Example integration:

from fastapi import FastAPIimport psycopg2app = FastAPI()@app.get("/products")def get_products(): conn = psycopg2.connect(...) cursor = conn.cursor() cursor.execute("SELECT * FROM products") rows = cursor.fetchall() return rows

This allows APIs to retrieve database data dynamically.

## Database Connection Pooling

Opening a new connection for each request is inefficient.

Connection pooling allows applications to reuse existing connections.

### Benefits:

### Better performanceReduced latencyImproved scalability

Libraries such as SQLAlchemy and asyncpg support connection pooling.

## Real-World Backend Architecture

### Typical architecture:

Client (Browser / App) ↓API Server (FastAPI / Flask) ↓Database (PostgreSQL / MySQL)

### Flow:

### User request → API processes → Database query → Response returned

## Data Relationships Example

### Example tables:

### UsersOrdersProducts

### Relationships:

### User → many OrdersOrder → many Products

These relationships allow complex business logic.

## Common Mistakes

Not closing database connections.

Ignoring SQL injection risks.

Writing inefficient SQL queries.

Not indexing frequently queried columns.

## Interview Questions

### Common interview questions include:

- What is a relational database?

- Difference between MySQL and PostgreSQL?

- What is CRUD?

- What is database indexing?

- How does backend connect to a database?

### Example question:

### Why are databases essential in backend systems?

### Answer:

Because they store application data and allow efficient retrieval and updates.

## Practice Questions

- Connect Python to PostgreSQL database.

- Create a table using SQL.

- Insert data into the table.

- Retrieve records using SELECT.

- Update and delete records.

## Mini Project

## Product Database API

### Create table:

cursor.execute("""CREATE TABLE products(id SERIAL PRIMARY KEY,name TEXT,price INTEGER)""")

### Insert product:

cursor.execute("INSERT INTO products(name, price) VALUES(%s,%s)",("Laptop",1200))

Retrieve products via API.

## Key Takeaways

Database integration allows backend systems to store, manage, and retrieve application data.

### Important concepts include:

Relational databasesCRUD operationsDatabase connectorsSQL queriesBackend–database architecture

Databases are a core component of backend systems, enabling applications to manage large volumes of structured data.

## Summary

Backend applications need databases to store, manage, and retrieve application data such as users, products, orders, and transactions. Databases allow applications to organize data efficiently and perform operations like creating, reading, updating, and deleting records, commonly known as CRUD operations.

Most backend systems use relational databases, where data is stored in structured tables consisting of rows and columns. Each row represents a record, and columns represent attributes of the data. Tables can also be connected through relationships, allowing complex data structures such as users linked to orders or products.

Two widely used relational databases in backend development are PostgreSQL and MySQL. PostgreSQL is known for its reliability, advanced features, and scalability, making it suitable for enterprise and large-scale systems. MySQL is popular for web applications because it is easy to use, efficient, and widely supported.

Python applications interact with databases using database connectors such as psycopg2 for PostgreSQL or mysql-connector for MySQL. These connectors allow Python programs to establish database connections, execute SQL queries, and retrieve results.

Using these connectors, backend applications can perform tasks such as creating tables, inserting records, retrieving data, updating information, and deleting records. After executing database operations, changes are saved using commit commands to ensure the data is stored permanently.

In real-world backend systems, the typical architecture involves a client sending requests to an API server, which processes the request and interacts with the database to retrieve or modify data before sending a response back to the client.

Because almost every web application relies on persistent data storage, database integration is a fundamental component of backend development, enabling applications to manage and access large amounts of structured data efficiently.

