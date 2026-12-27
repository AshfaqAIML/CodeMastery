---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L02
title: "Common Vulnerabilities (SQL Injection, XSS, CSRF)"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "backend-developer-interview-mastery"
original_slug: "chapter-26-common-vulnerabilities-sql-injection-xss-csrf"
---

**Summary.** Backend systems are constantly exposed to malicious attacks. If security is weak, attackers can: Steal data Modify data Take control of accounts In this chapter, you will learn three critical vulnerabilities: SQL Injection Cross-Site Scripting (XSS)…
**Prerequisites.** None recorded.

---

# Common Vulnerabilities (SQL Injection, XSS, CSRF)

## Introduction

Backend systems are constantly exposed to malicious attacks.

If security is weak, attackers can:

Steal data

Modify data

Take control of accounts

In this chapter, you will learn three critical vulnerabilities:

SQL Injection

Cross-Site Scripting (XSS)

Cross-Site Request Forgery (CSRF)

Understanding these is essential for secure backend development and interviews.

## What is a Vulnerability?

### Definition

A vulnerability is a weakness in a system that can be exploited by attackers.

## Why Security Matters

- Protect user data

- Maintain system integrity

- Prevent financial loss

- Build trust

## Part 1: SQL Injection

## What is SQL Injection?

### Definition

SQL Injection is an attack where malicious SQL code is inserted into queries to manipulate the database.

## How It Happens

When user input is directly used in SQL queries without validation.

## Example (Unsafe Code)

### query = "SELECT * FROM users WHERE username = '" + username + "'"

## Attack Input

### ' OR '1'='1

## Resulting Query

### SELECT * FROM users WHERE username = '' OR '1'='1'

This returns all users.

## Impact of SQL Injection

- Unauthorized access

- Data leakage

- Data deletion

- Full database compromise

## Prevention

### Use Parameterized Queries

### cursor.execute("SELECT * FROM users WHERE username = %s", (username,))

### Use ORM

ORM prevents direct SQL manipulation.

### Input Validation

Check and sanitize inputs.

### Least Privilege Access

Database user should have limited permissions.

## Part 2: Cross-Site Scripting (XSS)

## What is XSS?

### Definition

XSS is an attack where malicious scripts are injected into web pages and executed in users’ browsers.

## How It Happens

When user input is displayed without sanitization.

## Example

### User enters:

```html
<script>alert("Hacked")</script>
```

## Result

### Script runs in browser and can:

- Steal cookies

- Hijack sessions

- Redirect users

## Types of XSS

### Stored XSS

Malicious script stored in database.

### Reflected XSS

Script comes from request and is reflected.

### DOM-Based XSS

Client-side script injection.

## Prevention

### Input Sanitization

Remove unsafe scripts.

### Output Encoding

Escape special characters.

### Use Security Headers

### Example:

- Content-Security-Policy

### Avoid Rendering Raw HTML

## Part 3: Cross-Site Request Forgery (CSRF)

## What is CSRF?

### Definition

CSRF is an attack where a user is tricked into performing actions without their knowledge.

## How It Works

- User logs into a site

- Attacker sends malicious request

- Browser automatically includes session cookie

- Server processes request

## Example

User is logged into bank.

### Attacker tricks user to click link:

### transfer?amount=1000&to=attacker

## Result

Money transferred without user consent.

## Prevention

### CSRF Tokens

Unique token for each request.

### SameSite Cookies

Restrict cookie usage.

### Verify Request Origin

Check request source.

### Require Authentication for Sensitive Actions

## Comparison of Attacks

## Real-World Example

### E-Commerce Website

### SQL Injection

Attacker tries to access database.

### XSS

Injects script in product reviews.

### CSRF

Triggers unauthorized purchase.

## Security Best Practices

- Validate all input

- Sanitize output

- Use prepared statements

- Use HTTPS

- Implement authentication checks

- Use secure cookies

- Monitor logs

## Common Mistakes

- Trusting user input

- Not using parameterized queries

- Rendering unsafe HTML

- Not using CSRF protection

- Ignoring security testing

## Key Concepts to Remember

- SQL Injection targets database

- XSS targets browser

- CSRF targets user actions

- Input validation is critical

- Security must be built from start

## Interview Questions and Answers

### What is SQL Injection?

An attack where SQL queries are manipulated using malicious input.

### What is XSS?

Injection of scripts into web pages.

### What is CSRF?

Forcing user to perform actions without consent.

### How to prevent SQL Injection?

Use parameterized queries.

### How to prevent XSS?

Sanitize and encode output.

### How to prevent CSRF?

Use CSRF tokens.

## Interview Tip

### Explain:

- Attack

- Example

- Prevention

## Mini Practice Task

### Think:

### How would you secure a login form?

### Answer:

- Validate input

- Hash passwords

- Use prepared queries

- Protect against XSS

## Chapter Summary

## End of Part 5: Authentication and Security

## Part 6: System Design (Beginner Level)

## Key Takeaways (recorded)

- SQL Injection, XSS, CSRF are major vulnerabilities
- Each targets different part of system
- Prevention requires secure coding practices
- Security is critical in backend development

