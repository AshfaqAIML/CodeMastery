---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L12
title: "MongoDB"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 12
tags: "backend-development-and-databases"
original_slug: "chapter-12-mongodb"
---

**Summary.** So far, you learned SQL (relational databases).
**Prerequisites.** None recorded.

---

# MongoDB

### (Documents, Collections, CRUD Operations, Aggregation, When to Use NoSQL)

## Introduction (Why This Matters in Backend)

So far, you learned SQL (relational databases).

But modern backend systems often use NoSQL databases.

### 🔹 Why NoSQL?

### Relational databases have limitations:

- Fixed schema

- Difficult scaling

- Complex joins

### 👉 NoSQL solves these problems:

- Flexible schema

- Easy horizontal scaling

- Faster for some use cases

### 🔹 What is MongoDB?

MongoDB is a NoSQL document database.

### 👉 Data is stored as:

- JSON-like documents

### 🔹 Real Backend Use:

- Social media apps

- Real-time systems

- Logs & analytics

- Product catalogs

### 👉 If you master MongoDB:

- You can build modern backend systems

- You understand NoSQL vs SQL

- You perform well in interviews

## Core Concepts

## SQL vs NoSQL (Important Comparison)

### 🔹 Backend Insight:

- SQL → structured data

- NoSQL → flexible/unstructured data

## MongoDB Data Model

### 🔹 Database → Collection → Document

### Example:

```sql
Database: shopCollection: usersDocument:{ "name": "Ali", "age": 25}
```

### 🔹 Key Difference:

### SQL:

- Tables + rows

### MongoDB:

- Collections + documents

## Installing MongoDB (Quick Setup)

### Install:

### pip install pymongo

### Connect to MongoDB:

```sql
from pymongo import MongoClientclient = MongoClient("mongodb://localhost:27017/")db = client["test_db"]
```

## CRUD Operations (Very Important)

### 🔹 Create (Insert)

```sql
collection = db["users"]collection.insert_one({"name": "Ali", "age": 25})
```

### 🔹 Read (Find)

### users = collection.find()for user in users: print(user)

### 🔹 Filter Data

```sql
collection.find({"age": 25})
```

### 🔹 Update

```sql
collection.update_one( {"name": "Ali"}, {"$set": {"age": 26}})
```

### 🔹 Delete

```sql
collection.delete_one({"name": "Ali"})
```

## Query Operators

### Common Operators:

### Example:

```sql
collection.find({"age": {"$gt": 20}})
```

## Indexing in MongoDB

### 🔹 What is Index?

### Improves query speed

### Example:

### collection.create_index("name")

### Backend Insight:

- Important for large data

- Improves performance

## Aggregation (Advanced)

### 🔹 What is Aggregation?

### Used for:

- Data processing

- Analytics

### Example:

```sql
pipeline = [ {"$match": {"age": {"$gt": 20}}}, {"$group": {"_id": "$age", "count": {"$sum": 1}}}]collection.aggregate(pipeline)
```

### 🔹 Stages:

## Embedded vs Referenced Data

### 🔹 Embedded (Nested)

```sql
{ "name": "Ali", "orders": [ {"product": "Phone"} ]}
```

### 🔹 Referenced

```sql
{ "user_id": 1}
```

### Backend Insight:

## Schema Design in MongoDB

### 🔹 Flexible Schema:

```sql
{ "name": "Ali"}{ "name": "Sara", "age": 30}
```

### 👉 Documents can have different fields

### Backend Insight:

- Flexibility = power

- But requires careful design

## When to Use MongoDB

### Use MongoDB When:

- Data is unstructured

- Rapid development needed

- High scalability required

### Avoid MongoDB When:

- Complex joins needed

- Strict schema required

## Real-World Examples

### Example 1: User Collection

```sql
collection.insert_one({"name": "Ali"})
```

### Example 2: Query Data

```sql
collection.find({"age": {"$gt": 25}})
```

### Example 3: Update Data

### collection.update_one(...)

### Example 4: Aggregation

### collection.aggregate(pipeline)

## Code Examples (Backend Patterns)

### Pattern 1: Insert

### insert_one()

### Pattern 2: Query

### find()

### Pattern 3: Update

### update_one()

### Pattern 4: Aggregate

### aggregate()

## Common Mistakes

### ❌ No indexing

### ❌ Poor schema design

### ❌ Overusing embedded documents

### ❌ Ignoring data size

### ❌ Treating MongoDB like SQL

## Interview Questions with Answers

### Q1: What is MongoDB?

### NoSQL document database

### Q2: SQL vs MongoDB?

### Tables vs documents

### Q3: What is collection?

### Group of documents

### Q4: What is document?

### JSON-like data

### Q5: What is aggregation?

### Data processing pipeline

### Q6: Embedded vs referenced?

### Nested vs linked

### Q7: When to use MongoDB?

### Flexible data

### Q8: What is indexing?

### Improves query speed

## Summary (Quick Revision)

- MongoDB = NoSQL database

- Structure:

- Database

- Collection

- Document

- CRUD:

- insert

- find

- update

- delete

- Aggregation → advanced queries

- Index → performance

### 👉 Master MongoDB =

### ✔ Modern backend systems

### ✔ Flexible data handling

### ✔ Strong interview performance 🚀

