---
lesson_id: PYTHON-BACKEND-DEVELOPMENT-CH02-L04
title: "Object Relational Mapping (ORM)"
chapter_id: PYTHON-BACKEND-DEVELOPMENT-CH02
course_id: PYTHON-BACKEND-DEVELOPMENT
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 13
order: 4
tags: "python-backend-development"
original_slug: "chapter-16-object-relational-mapping-orm"
---

**Summary.** Modern backend applications frequently interact with relational databases to store and retrieve structured data. Traditionally, developers write SQL queries directly to communicate with a database. While SQL provides powerful capabilities, managing large…
**Prerequisites.** None recorded.

---

# Object Relational Mapping (ORM)

## Concept Introduction

Modern backend applications frequently interact with relational databases to store and retrieve structured data. Traditionally, developers write SQL queries directly to communicate with a database. While SQL provides powerful capabilities, managing large codebases with raw SQL can become complex, repetitive, and difficult to maintain.

To simplify database interactions, developers often use Object Relational Mapping (ORM) frameworks.

### Definition

Object Relational Mapping (ORM) is a programming technique that allows developers to interact with a relational database using object-oriented programming constructs instead of writing raw SQL queries.

ORM systems map database tables to programming language classes and map rows in those tables to objects. This allows developers to manipulate database records using familiar programming structures such as:

- classes

- objects

- attributes

- methods

### For example, instead of writing a SQL query such as:

```py
SELECT * FROM users;
```

### An ORM allows the same operation using object-oriented syntax:

### session.query(User).all()

### ORM frameworks provide several advantages:

- improved code readability

- reduced boilerplate SQL

- database abstraction

- easier schema management

- improved maintainability

One of the most widely used ORM libraries in Python is SQLAlchemy.

## Why This Concept Is Important

Backend systems often contain large volumes of database interactions. Writing raw SQL for every operation can lead to repetitive code and increased complexity.

ORM frameworks address these issues by providing higher-level abstractions for database operations.

Understanding ORM systems is important for several reasons.

### Simplified Database Interaction

ORM frameworks allow developers to work with database records as objects rather than raw SQL queries.

### Improved Code Maintainability

Object-oriented models make database operations easier to manage and maintain.

### Database Independence

ORMs allow developers to switch between database systems with minimal changes to application code.

### Increased Productivity

ORMs automate many repetitive database tasks.

### Integration with Backend Frameworks

Modern Python frameworks such as FastAPI and Django integrate closely with ORM systems.

### Schema Evolution

ORM tools often support database migrations, allowing developers to modify database structures safely over time.

Because of these benefits, ORM frameworks are widely used in modern backend applications.

## Core Theory

This section explains the theoretical foundation of Object Relational Mapping and how ORM frameworks operate.

## What is an ORM

ORM bridges the gap between object-oriented programming languages and relational database systems.

In object-oriented programming, data is represented using classes and objects. In relational databases, data is organized in tables and rows.

ORM systems map these two structures together.

### Example mapping:

### Python class:

```py
class User: id name
```

### Database table:

ORM frameworks automatically convert database rows into objects and vice versa.

## SQLAlchemy Overview

SQLAlchemy is one of the most powerful ORM frameworks in the Python ecosystem.

### It provides two major components:

- SQLAlchemy Core

- SQLAlchemy ORM

SQLAlchemy Core provides lower-level database access tools.

SQLAlchemy ORM provides object-oriented database mapping capabilities.

### Key features include:

- declarative model definitions

- session management

- query building

- relationship mapping

- database migrations

### SQLAlchemy supports multiple database systems including:

- PostgreSQL

- MySQL

- SQLite

- Oracle

## Database Models

In ORM systems, database tables are represented by models, which are Python classes that inherit from a base ORM class.

### Example SQLAlchemy model:

```py
class User(Base): __tablename__ = "users"
```

Each attribute in the class corresponds to a database column.

### Example:

### id = Column(Integer, primary_key=True)name = Column(String)

ORM models allow developers to define database structures directly in application code.

## CRUD Operations using ORM

ORM frameworks provide convenient methods for performing CRUD operations.

### CRUD stands for:

Instead of writing SQL statements, developers use ORM methods.

### Example:

### session.add(user)session.commit()

ORM queries are typically constructed using Python expressions.

## Relationships and Joins

Relational databases often contain multiple tables with relationships between them.

ORM frameworks provide tools to represent these relationships using object references.

### Common relationship types include:

ORM relationships simplify complex queries by automatically handling joins between tables.

## Migrations with Alembic

Database schemas evolve over time as applications grow.

### Developers may need to:

- add columns

- remove fields

- modify table structures

Manually updating production databases can be risky.

Alembic is a database migration tool designed for SQLAlchemy.

### Alembic allows developers to:

- track schema changes

- generate migration scripts

- apply database upgrades safely

Migration tools ensure that database changes remain synchronized with application code.

## Key Concepts and Components

## Practical Example

Consider a backend system for an online blogging platform.

### The system contains two main entities:

- Users

- Posts

Each user can create multiple posts.

### Database structure:

### Users table:

### Posts table:

Using ORM models, developers can represent this structure directly in Python classes.

The application can retrieve posts and associated users without writing complex SQL queries.

## Code Examples

### Example: SQLAlchemy ORM Models

from sqlalchemy import Column, Integer, String, ForeignKeyfrom sqlalchemy.orm import relationshipfrom sqlalchemy.ext.declarative import declarative_baseBase = declarative_base()class User(Base): __tablename__ = "users" id = Column(Integer, primary_key=True) name = Column(String) posts = relationship("Post", back_populates="author")class Post(Base): __tablename__ = "posts" id = Column(Integer, primary_key=True) title = Column(String) user_id = Column(Integer, ForeignKey("users.id")) author = relationship("User", back_populates="posts")

### Example CRUD operations:

new_user = User(name="Alice")session.add(new_user)session.commit()users = session.query(User).all()user = session.query(User).first()user.name = "Updated Name"session.commit()session.delete(user)session.commit()

## Code Walkthrough

### Import SQLAlchemy Components

### from sqlalchemy import Column, Integer, String

These classes define database column types.

### Declarative Base

### Base = declarative_base()

The base class used for all ORM models.

### User Model

```py
class User(Base):
```

Defines a table representing users.

### Table Name

### __tablename__ = "users"

Specifies the database table name.

### Column Definitions

### id = Column(Integer, primary_key=True)

Defines a primary key column.

### Relationship

### posts = relationship("Post")

Represents a one-to-many relationship.

### CRUD Operations

ORM methods such as add, query, and delete perform database operations.

## Real-World Applications

ORM frameworks are widely used in production software systems.

### Web Applications

Frameworks like Django use built-in ORMs to manage databases.

### Microservices

ORMs simplify data access in distributed services.

### Data Platforms

ORM models define structured datasets.

### Enterprise Systems

Large organizations rely on ORM frameworks for maintainable data layers.

### SaaS Platforms

Software-as-a-Service systems manage large datasets using ORM abstractions.

## Common Mistakes Beginners Make

### Overusing ORM Abstractions

Some queries are better written using raw SQL.

### Ignoring Query Performance

ORM queries can generate inefficient SQL if not used carefully.

### Improper Relationship Design

Incorrect relationship definitions can lead to complex query behavior.

### Missing Indexes

ORM models should still include database performance considerations.

### Large Uncontrolled Queries

Fetching too many records can slow down applications.

## Best Practices Used by Professionals

Professional developers follow several guidelines when using ORM frameworks.

- design clean and simple models

- use migrations to manage schema changes

- optimize queries for performance

- limit returned data using pagination

- use indexes for frequently queried columns

- monitor database performance

## Performance and Optimization Notes

ORM systems provide convenience but must be used carefully to maintain performance.

### Query Optimization

Avoid unnecessary queries.

### Lazy vs Eager Loading

Choose appropriate loading strategies for relationships.

### Indexing

Database indexes improve query speed.

### Batch Operations

Perform bulk operations when handling large datasets.

### Connection Pooling

Reuse database connections to reduce overhead.

## Summary

This chapter introduced the concept of Object Relational Mapping (ORM) and its role in modern backend development.

ORM frameworks provide powerful abstractions that simplify database interactions while maintaining the flexibility of relational databases.

When used correctly, ORMs enable developers to build maintainable, scalable, and efficient backend systems.

## Practice Questions

## Multiple Choice Questions

- What does ORM stand for?

**A Object Runtime Mapping**

**B Object Relational Mapping**

**C Object Resource Management**

**D Object Repository Model**

- **Answer: B**

- Which Python library is a popular ORM?

**A NumPy**

**B Pandas**

**C SQLAlchemy**

**D Matplotlib**

- **Answer: C**

- In ORM, a class usually represents a:

**A query**

**B table**

**C database server**

**D index**

- **Answer: B**

- Which tool manages database migrations?

**A Redis**

**B Alembic**

**C Flask**

**D Docker**

- **Answer: B**

- CRUD stands for:

**A Create, Read, Update, Delete**

**B Copy, Run, Update, Delete**

**C Create, Run, Update, Deploy**

**D Compile, Read, Update, Delete**

- **Answer: A**

## Short Answer Questions

- What problem does ORM solve in backend development?

- What is a database model in SQLAlchemy?

- Why are database migrations important?

## Coding Exercise

Create a SQLAlchemy ORM model for a Student Management System with the following tables:

- Students

- Courses

### Requirements:

- Each student can enroll in multiple courses.

- Define the relationship between the tables.

- Insert sample records and retrieve them using ORM queries.

### Example output:

### Student: AliceCourse: Python Programming

## Part V — Security and Authentication

## Introduction

Security is one of the most critical aspects of backend development. Modern backend systems often handle sensitive information such as user credentials, personal data, financial records, and confidential business information. If security mechanisms are poorly implemented, these systems can become vulnerable to attacks that compromise data integrity and user privacy.

Part V focuses on security and authentication, which are essential for protecting backend applications and ensuring that only authorized users can access specific resources. While previous parts of this book explored programming, web communication, APIs, and databases, this section introduces the techniques used to secure backend systems against common threats.

Backend developers are responsible for implementing safeguards that prevent unauthorized access, protect sensitive data, and ensure that users interact with the system safely. Achieving this requires a strong understanding of authentication systems, authorization models, and common web security vulnerabilities.

This part of the book explains the fundamental concepts required to build secure backend applications and protect them from real-world security threats.

## The Importance of Security in Backend Systems

Backend systems frequently serve as the central authority for storing and managing sensitive data. If attackers gain unauthorized access to backend systems, they may be able to:

- access confidential user information

- manipulate application data

- disrupt services

- steal financial information

- impersonate legitimate users

For this reason, backend developers must implement security measures that ensure:

- users are properly authenticated

- access to resources is strictly controlled

- sensitive data is protected during transmission

- malicious input is detected and rejected

Security must be considered at every stage of backend development, from API design to database access.

## Authentication and Authorization

Two fundamental concepts in backend security are authentication and authorization.

Although these terms are sometimes used interchangeably, they represent different processes.

### Authentication

Authentication is the process of verifying the identity of a user or system.

### Examples of authentication methods include:

- username and password login

- JSON Web Token (JWT) authentication

- OAuth authentication

- multi-factor authentication

### Authentication answers the question:

### “Who is the user?”

### Authorization

Authorization determines what actions an authenticated user is allowed to perform.

### Examples include:

- restricting administrative actions to administrators

- allowing users to access only their own data

- controlling access to protected resources

### Authorization answers the question:

### “What is the user allowed to do?”

A secure backend system must implement both authentication and authorization mechanisms.

## Common Security Threats in Backend Systems

Backend developers must protect applications from a wide range of security vulnerabilities.

### Some of the most common threats include:

### SQL Injection

SQL injection occurs when attackers manipulate database queries by inserting malicious input.

### Example attack scenario:

### username: admin' --password: anything

If input is not properly validated, attackers may gain unauthorized access to the database.

### Cross-Site Request Forgery (CSRF)

CSRF attacks trick users into performing unintended actions on a web application while they are authenticated.

### Cross-Origin Resource Sharing (CORS) Misconfiguration

Improper CORS settings may allow unauthorized domains to access backend APIs.

### Credential Theft

Weak password storage or insecure authentication mechanisms can expose user credentials.

### API Abuse

Attackers may attempt to overwhelm APIs by sending excessive numbers of requests.

To protect systems from these threats, backend developers must implement strong security practices.

## Topics Covered in Part V

Part V contains two chapters that focus on the most important aspects of backend security.

## Chapter 17 — Authentication and Authorization

This chapter introduces the mechanisms used to verify user identities and control access to system resources.

### Readers will learn about:

- the difference between authentication and authorization

- secure password hashing techniques

- JSON Web Token (JWT) authentication

- OAuth authentication systems

- role-based access control (RBAC)

- token expiration and refresh mechanisms

- secure user management practices

These tools allow backend systems to securely identify users and manage access permissions.

## Chapter 18 — Security in Backend Applications

Beyond authentication, backend systems must implement additional protections against common web vulnerabilities.

### This chapter explores:

- HTTPS and SSL encryption

- protecting APIs from unauthorized access

- preventing SQL injection attacks

- cross-site request forgery (CSRF) protection

- cross-origin resource sharing (CORS) configuration

- input validation techniques

- API rate limiting

These practices help ensure that backend applications remain secure and resilient against malicious activity.

## Skills Developed in This Part

### After completing Part V, readers will be able to:

- implement secure authentication systems

- manage user permissions using authorization mechanisms

- protect APIs from common web security threats

- safely store and validate user credentials

- secure communication between clients and servers

- prevent common vulnerabilities such as SQL injection and CSRF

These skills are essential for building backend systems that protect user data and maintain trust in real-world applications.

## Preparing for the Next Part

Once backend systems are secure, the next challenge is ensuring that they perform efficiently under heavy workloads.

Part VI focuses on performance and scalability, introducing techniques that allow backend systems to handle large volumes of traffic and complex processing tasks.

### In the next section, readers will learn about:

- caching systems for improving performance

- background task processing

- asynchronous programming in Python

These technologies help backend applications operate efficiently and scale as user demand grows.

## Key Takeaways (recorded)

- Key topics included:
- the principles of ORM
- SQLAlchemy as a Python ORM framework
- defining database models
- performing CRUD operations
- managing relationships between tables
- handling database migrations with Alembic

## Self-Assessment (recorded)

- A Object Runtime Mapping
- B Object Relational Mapping
- C Object Resource Management
- D Object Repository Model (Answer: B)
- A NumPy
- B Pandas
- C SQLAlchemy
- D Matplotlib (Answer: C)
- A query
- B table

