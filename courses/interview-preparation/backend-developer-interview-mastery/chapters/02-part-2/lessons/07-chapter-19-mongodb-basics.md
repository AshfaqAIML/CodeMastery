---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L07
title: "MongoDB Basics"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "backend-developer-interview-mastery"
original_slug: "chapter-19-mongodb-basics"
---

**Summary.** MongoDB is one of the most popular NoSQL databases used in modern backend systems. It is designed for: High scalability Flexible data storage Fast performance In this chapter, you will learn: What MongoDB is How it stores data Basic operations When to use it
**Prerequisites.** None recorded.

---

# MongoDB Basics

## Introduction

MongoDB is one of the most popular NoSQL databases used in modern backend systems.

It is designed for:

High scalability

Flexible data storage

Fast performance

In this chapter, you will learn:

What MongoDB is

How it stores data

Basic operations

When to use it

## What is MongoDB?

### Definition

MongoDB is a document-based NoSQL database that stores data in JSON-like format called documents.

## Simple Explanation

### Instead of tables and rows (like SQL), MongoDB stores data as:

- Collections (like tables)

- Documents (like rows, but flexible)

## Structure of MongoDB

### Database

### Contains collections

### Collection

### Group of documents

### Document

### A JSON-like object

## Example Document

```text
{ "name": "Ali", "email": "ali@mail.com", "age": 25}
```

## MongoDB vs SQL Structure

## Why MongoDB is Used

- Flexible schema

- Handles large data

- Easy to scale

- Fast read/write

- Good for real-time apps

## Basic MongoDB Operations

## Insert Document

```text
db.users.insertOne({ name: "Ali", email: "ali@mail.com"});
```

## Find Documents

```text
db.users.find();
```

### Find One

```text
db.users.findOne({ name: "Ali" });
```

## Update Document

```text
db.users.updateOne( { name: "Ali" }, { $set: { age: 26 } });
```

## Delete Document

```text
db.users.deleteOne({ name: "Ali" });
```

## Query with Condition

```text
db.users.find({ age: { $gt: 20 } });
```

## MongoDB Data Types

- String

- Number

- Boolean

- Array

- Object

## Example with Array

```text
{ "name": "Ali", "skills": ["Python", "SQL"]}
```

## Nested Documents

```text
{ "name": "Ali", "address": { "city": "Delhi", "zip": "110001" }}
```

## Indexing in MongoDB

### What is Index?

Improves query performance.

### Example

```text
db.users.createIndex({ email: 1 });
```

## Relationships in MongoDB

### Embedded (Denormalized)

Data stored inside one document.

```text
{ "user": "Ali", "orders": [ { "item": "Phone" }, { "item": "Laptop" } ]}
```

### Referenced

Use IDs to link documents.

```text
{ "user_id": 1, "product": "Phone"}
```

## When to Use MongoDB

- Flexible data structure

- Large-scale systems

- Real-time applications

- Rapid development

## When NOT to Use MongoDB

- Strong relationships required

- Complex transactions needed

- Strict schema required

## MongoDB in Backend (Python Example)

### Using PyMongo:

```text
from pymongo import MongoClientclient = MongoClient("mongodb://localhost:27017/")db = client["test"]collection = db["users"]collection.insert_one({"name": "Ali"})
```

## Real-World Example: Social Media App

### Stores:

- Posts

- Comments

- Likes

### MongoDB is useful because:

- Data is flexible

- Structure changes often

## SQL vs MongoDB Example

### SQL

### Separate tables:

- Users

- Orders

### MongoDB

### Single document:

```text
{ "user": "Ali", "orders": [ {"item": "Phone"}, {"item": "Laptop"} ]}
```

## Advantages of MongoDB

- Flexible schema

- High performance

- Easy scaling

- Developer-friendly

## Disadvantages

- Weak relationships

- Less strict consistency

- Complex queries can be harder

## Common Mistakes

- Overusing embedded documents

- Not using indexes

- Poor data modeling

- Using MongoDB where SQL is better

## Key Concepts to Remember

- MongoDB is a NoSQL database

- Uses collections and documents

- Data stored as JSON-like structure

- Flexible and scalable

- Good for large and dynamic data

## Interview Questions and Answers

### What is MongoDB?

A document-based NoSQL database.

### What is a document?

A JSON-like data structure.

### Difference between SQL and MongoDB?

SQL uses tables, MongoDB uses documents.

### What is indexing?

Improves query performance.

### When to use MongoDB?

When flexibility and scalability are needed.

## Interview Tip

### Always explain:

- Structure (collection, document)

- Use case

- Comparison with SQL

## Mini Practice Task

### Design MongoDB structure for:

- User with orders

## Chapter Summary

## Key Takeaways (recorded)

- MongoDB is a flexible NoSQL database
- Uses documents instead of tables
- Supports fast and scalable systems
- Best for dynamic data

