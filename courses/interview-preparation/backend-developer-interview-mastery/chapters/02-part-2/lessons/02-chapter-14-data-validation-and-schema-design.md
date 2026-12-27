---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L02
title: "Data Validation and Schema Design"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "backend-developer-interview-mastery"
original_slug: "chapter-14-data-validation-and-schema-design"
---

**Summary.** In backend development, data comes from external sources: Users Frontend applications APIs This data can be: Incorrect Incomplete Malicious To handle this, backend systems use: Data validation Schema design These ensure that only correct and safe data enters…
**Prerequisites.** None recorded.

---

# Data Validation and Schema Design

## Introduction

In backend development, data comes from external sources:

Users

Frontend applications

APIs

This data can be:

Incorrect

Incomplete

Malicious

To handle this, backend systems use:

Data validation

Schema design

These ensure that only correct and safe data enters the system.

## What is Data Validation?

### Definition

### Data validation is the process of checking whether incoming data is:

- Correct

- Complete

- In the expected format

## Simple Example

### User sends:

```text
{ "email": "abc", "age": -5}
```

### Problems:

- Invalid email

- Invalid age

Validation ensures this data is rejected.

## Why Data Validation is Important

- Prevents invalid data

- Improves system reliability

- Enhances security

- Reduces bugs

- Ensures database consistency

## Types of Validation

### Required Field Validation

Check if required fields exist.

### Example:

- Name must not be empty

### Type Validation

Check data type.

### Example:

- Age must be integer

- Email must be string

### Format Validation

Check structure of data.

### Example:

- Email format

- Phone number

### Range Validation

Check value limits.

### Example:

- Age must be between 0 and 100

### Length Validation

Check size of input.

### Example:

- Password must be at least 8 characters

### Custom Validation

Custom business rules.

### Example:

- Username must be unique

## What is Schema?

### Definition

A schema defines the structure of data.

### It specifies:

- Fields

- Data types

- Validation rules

## Simple Explanation

Schema is like a blueprint for data.

### Example:

- User must have name, email, password

- Each field has rules

## Schema in FastAPI (Pydantic)

### Basic Schema Example

from pydantic import BaseModelclass User(BaseModel): name: str email: str age: int

## Adding Validation Rules

### Example

from pydantic import BaseModel, Fieldclass User(BaseModel): name: str = Field(min_length=3) email: str age: int = Field(gt=0, lt=100)

### Explanation

- name must be at least 3 characters

- age must be between 1 and 99

## Email Validation

### from pydantic import EmailStrclass User(BaseModel): email: EmailStr

## Optional Fields

from typing import Optionalclass User(BaseModel): name: str phone: Optional[str] = None

## Default Values

```py
class User(BaseModel): is_active: bool = True
```

## Nested Schemas

### Example

```py
class Address(BaseModel): city: str zip: strclass User(BaseModel): name: str address: Address
```

## List Validation

### from typing import Listclass User(BaseModel): hobbies: List[str]

## Custom Validation

from pydantic import validatorclass User(BaseModel): age: int @validator("age") def check_age(cls, value): if value < 18: raise ValueError("Must be adult") return value

## Using Schema in FastAPI

from fastapi import FastAPIapp = FastAPI()@app.post("/users")def create_user(user: User): return user

### What Happens Internally

- Request received

- Data validated automatically

- Error returned if invalid

- Clean data passed to function

## Example Error Response

```text
{ "detail": [ { "msg": "value is not a valid email" } ]}
```

## Request vs Response Schema

### Request Schema

Used for incoming data.

### Response Schema

Used to control output.

### @app.get("/users", response_model=User)def get_user(): return user_data

## Real-World Example: Registration API

### Schema

```py
class RegisterUser(BaseModel): username: str = Field(min_length=3) email: EmailStr password: str = Field(min_length=8)
```

### Validation Rules

- Username minimum length

- Valid email

- Strong password

## Schema Design Best Practices

### Keep Schemas Simple

Do not overload with unnecessary fields.

### Separate Schemas

### Example:

- UserCreate

- UserResponse

### Do Not Expose Sensitive Data

### Never return:

- Passwords

- Tokens

### Reuse Schemas

Avoid duplication.

### Use Validation Rules

Always validate input.

## Difference Between Schema and Model

## Common Mistakes

- Not validating input

- Trusting user data

- Mixing schema and database model

- Returning sensitive data

- Ignoring validation errors

## Key Concepts to Remember

- Validation ensures correct data

- Schema defines structure

- Pydantic is used in FastAPI

- Validation happens automatically

- Secure systems require strong validation

## Interview Questions and Answers

### What is data validation?

It is the process of ensuring input data is correct and safe.

### What is schema?

A schema defines the structure and rules of data.

### What is Pydantic?

A library used for data validation in FastAPI.

### Why is validation important?

To prevent errors, ensure security, and maintain data consistency.

### Difference between request and response schema?

- Request schema validates input

- Response schema controls output

## Interview Tip

### When answering:

- Define clearly

- Give example

- Mention security importance

## Mini Practice Task

### Create schema:

- Name (min length 3)

- Age (greater than 18)

### Example:

```py
class Person(BaseModel): name: str = Field(min_length=3) age: int = Field(gt=18)
```

## Chapter Summary

## Key Takeaways (recorded)

- Data validation ensures safe input
- Schema defines data structure
- Pydantic simplifies validation
- Strong validation improves backend quality

