---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L11
title: "SQLAlchemy ORM"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 11
tags: "backend-development-and-databases"
original_slug: "chapter-11-sqlalchemy-orm"
---

**Summary.** So far, you learned SQL queries.
**Prerequisites.** None recorded.

---

# SQLAlchemy ORM

### (Models, Relationships, Sessions, Query Optimization)

## Introduction (Why This Matters in Backend)

So far, you learned SQL queries.

But in real backend applications, we rarely write raw SQL everywhere.

### 👉 Instead, we use ORM (Object Relational Mapping)

### 🔹 What is ORM?

### ORM allows you to:

### 👉 Interact with database using Python code instead of SQL

### Example:

### SQL:

```sql
SELECT * FROM users;
```

### ORM:

### session.query(User).all()

### 👉 Benefits:

- Cleaner code

- Less SQL writing

- Easier maintenance

### 🔹 What is SQLAlchemy?

SQLAlchemy is the most popular ORM in Python.

### Used in:

- FastAPI

- Flask

- Production systems

### 👉 If you master SQLAlchemy:

- You can build real backend systems

- You understand database abstraction

- You perform well in interviews

## Core Concepts

## ORM vs Raw SQL

### Raw SQL:

- More control

- More complex

### ORM:

- Easier to use

- Pythonic

### 👉 Best practice:

- Use ORM for most cases

- Use raw SQL for complex queries

## Creating Models (Very Important)

### 🔹 What is a Model?

### Model = Python class representing a database table

### Example:

from sqlalchemy import Column, Integer, Stringfrom sqlalchemy.orm import declarative_baseBase = declarative_base()class User(Base): __tablename__ = "users" id = Column(Integer, primary_key=True) name = Column(String)

### 🔹 Explanation:

- __tablename__ → table name

- Column → table column

- primary_key=True → unique id

## Creating Database & Tables

```sql
from sqlalchemy import create_engineengine = create_engine("sqlite:///test.db")Base.metadata.create_all(engine)
```

### 👉 Creates database tables

## Sessions (Very Important)

### 🔹 What is Session?

### Session = connection between app and database

### Example:

from sqlalchemy.orm import sessionmakerSessionLocal = sessionmaker(bind=engine)session = SessionLocal()

### 🔹 Why Session?

- Execute queries

- Manage transactions

## CRUD Operations (Core Backend Work)

### 🔹 Create (Insert)

### user = User(name="Ali")session.add(user)session.commit()

### 🔹 Read (Select)

### users = session.query(User).all()

### 🔹 Filter

### user = session.query(User).filter(User.name == "Ali").first()

### 🔹 Update

### user.name = "Sara"session.commit()

### 🔹 Delete

### session.delete(user)session.commit()

## Relationships (Very Important)

### 🔹 One-to-Many Example

from sqlalchemy import ForeignKeyfrom sqlalchemy.orm import relationshipclass User(Base): __tablename__ = "users" id = Column(Integer, primary_key=True) orders = relationship("Order", back_populates="user")class Order(Base): __tablename__ = "orders" id = Column(Integer, primary_key=True) user_id = Column(Integer, ForeignKey("users.id")) user = relationship("User", back_populates="orders")

### 🔹 Key Concepts:

- ForeignKey → links tables

- relationship() → defines relation

### Backend Insight:

- Used in almost every real app

## Lazy vs Eager Loading

### 🔹 Lazy Loading

- Loads data when accessed

### 🔹 Eager Loading

- Loads data immediately

### Example:

from sqlalchemy.orm import joinedloadsession.query(User).options(joinedload(User.orders))

### Backend Insight:

- Avoid N+1 query problem

## Query Optimization (Important)

### 🔹 Bad Query:

### session.query(User).all()

### 🔹 Better:

### session.query(User.name).all()

### 🔹 Use Filters:

### session.query(User).filter(User.age > 25)

### Backend Insight:

- Fetch only required data

## Transactions in SQLAlchemy

### try: session.add(user) session.commit()except: session.rollback()

### Backend Insight:

- Always handle transactions

## Dependency Injection with DB (FastAPI)

```py
def get_db(): db = SessionLocal() try: yield db finally: db.close()
```

### Usage:

@app.get("/users")def get_users(db = Depends(get_db)): return db.query(User).all()

## Real-World Examples

### Example 1: Create User

### user = User(name="Ali")session.add(user)session.commit()

### Example 2: Fetch Users

### session.query(User).all()

### Example 3: Relationship Query

### user.orders

### Example 4: Filter Data

### session.query(User).filter(User.name == "Ali")

## Code Examples (Important Patterns)

### Pattern 1: Model

```py
class User(Base):
```

### Pattern 2: Query

### session.query(User)

### Pattern 3: Relationship

### relationship("Order")

### Pattern 4: Transaction

### commit()

## Common Mistakes

### ❌ Not closing sessions

### ❌ Fetching unnecessary data

### ❌ Ignoring relationships

### ❌ Not handling transactions

### ❌ N+1 query problem

## Interview Questions with Answers

### Q1: What is ORM?

### Mapping between objects and database

### Q2: What is SQLAlchemy?

### Python ORM

### Q3: What is a model?

### Class representing table

### Q4: What is session?

### Database connection

### Q5: What is relationship?

### Link between tables

### Q6: What is lazy loading?

### Load data when needed

### Q7: What is eager loading?

### Load data immediately

### Q8: Why use ORM?

### Cleaner code

## Summary (Quick Revision)

- ORM = database abstraction

- SQLAlchemy = popular ORM

- Use:

- models

- sessions

- relationships

- CRUD operations:

- Create

- Read

- Update

- Delete

- Optimize queries

### 👉 Master SQLAlchemy =

### ✔ Real backend development

### ✔ Clean database code

### ✔ Strong interview performance 🚀

## 🔹 PART 3: NoSQL & Caching

