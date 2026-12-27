---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L01
title: "Password Hashing and Security"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "backend-developer-interview-mastery"
original_slug: "chapter-25-password-hashing-and-security"
---

**Summary.** Passwords are the most sensitive data in any application. If passwords are stored or handled incorrectly, it can lead to: Data breaches Account hijacking System compromise This chapter explains: How to store passwords securely What hashing is Best practices…
**Prerequisites.** None recorded.

---

# Password Hashing and Security

## Introduction

Passwords are the most sensitive data in any application.

If passwords are stored or handled incorrectly, it can lead to:

Data breaches

Account hijacking

System compromise

This chapter explains:

How to store passwords securely

What hashing is

Best practices for password security

## What is Password Hashing?

### Definition

Password hashing is the process of converting a password into an unreadable fixed-length string using a mathematical algorithm.

## Simple Explanation

### Instead of storing:

- "mypassword123"

### We store:

- "a7f5d3e9c8..."

Even if someone accesses the database, they cannot see the actual password.

## Hashing vs Encryption

## Why Not Store Plain Passwords?

### Wrong Approach

### password = "123456"

### Problems:

- Anyone with database access can see passwords

- Huge security risk

## How Hashing Works

- User enters password

- System hashes password

- Hash is stored in database

- During login:

- Input password is hashed

- Compared with stored hash

## Example Flow

### User Input → Hash Function → Stored HashLogin Input → Hash Function → Compare

## Hashing Algorithms

### Weak (Do NOT Use)

- MD5

- SHA1

### Strong (Recommended)

- bcrypt

- Argon2

- PBKDF2

## Using bcrypt in Python

### Install

### pip install bcrypt

### Hash Password

```text
import bcryptpassword = "mypassword".encode()hashed = bcrypt.hashpw(password, bcrypt.gensalt())print(hashed)
```

### Verify Password

### bcrypt.checkpw("mypassword".encode(), hashed)

## What is Salt?

### Definition

Salt is random data added to password before hashing.

### Why Important

- Prevents identical hashes

- Protects against rainbow table attacks

### Example

### Password: "123456"

### Salt added → Unique hash generated

## What is Pepper?

### Definition

Pepper is a secret value added to password before hashing.

### Difference from Salt

- Salt is stored in database

- Pepper is stored in application

## Password Security Best Practices

### Always Hash Passwords

### Never store plain passwords

### Use Strong Algorithms

### Use bcrypt or Argon2

### Use Salt

### Automatically handled by bcrypt

### Use HTTPS

### Encrypt data during transmission

### Enforce Strong Passwords

- Minimum length

- Mix of characters

### Limit Login Attempts

### Prevent brute force attacks

### Use Multi-Factor Authentication (MFA)

### Add extra layer of security

## Common Attacks

### Brute Force Attack

### Trying multiple password combinations

### Dictionary Attack

### Using common passwords

### Rainbow Table Attack

### Using precomputed hashes

## Protection Against Attacks

- Hash passwords

- Use salt

- Limit login attempts

- Use CAPTCHA

- Enable MFA

## Password Policy Example

- Minimum 8 characters

- Include uppercase, lowercase, number

- Avoid common passwords

## Backend Implementation Example

### Register User

```py
def register(password): hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()) return hashed
```

### Login User

```py
def login(password, stored_hash): return bcrypt.checkpw(password.encode(), stored_hash)
```

## Real-World Example

### Social Media App

- User signs up

- Password is hashed

- Stored in database

### Login

- Input password hashed

- Compared with stored hash

## Common Mistakes

- Storing plain passwords

- Using weak hashing algorithms

- Not using salt

- Logging passwords

- Sending passwords in URL

## Key Concepts to Remember

- Hashing is one-way

- bcrypt is recommended

- Salt improves security

- Never store plain passwords

- Always use HTTPS

## Interview Questions and Answers

### What is password hashing?

Converting password into unreadable format for secure storage.

### Why use hashing?

To protect passwords from being exposed.

### What is salt?

Random data added to password before hashing.

### Which algorithm is best?

bcrypt or Argon2.

### Difference between hashing and encryption?

Hashing is one-way, encryption is reversible.

## Interview Tip

### Explain clearly:

- Why hashing is needed

- How it works

- Security benefits

## Mini Practice Task

### Write code:

- Hash password

- Verify password

## Chapter Summary

## Key Takeaways (recorded)

- Passwords must be stored securely
- Hashing protects user data
- bcrypt is widely used
- Security is critical in backend systems

