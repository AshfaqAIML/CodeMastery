---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L06
title: "Error Handling & Logging"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "python-backend-foundation"
original_slug: "chapter-6-error-handling-logging"
---

**Summary.** An exception is an error that occurs during program execution.
**Prerequisites.** None recorded.

---

# Error Handling & Logging

### (try/except, Custom Exceptions, Logging System)

## Introduction (Why This Matters in Backend)

### Backend systems run continuously and handle:

- User requests

- Database operations

- External API calls

- File processing

### In real-world systems, errors are unavoidable:

- Database connection fails

- Invalid user input

- API timeout

- Unexpected bugs

### 👉 If errors are not handled properly:

- Your application crashes

- Users get poor experience

- Debugging becomes difficult

### 👉 Logging is equally important:

- Helps track issues

- Helps monitor system behavior

- Helps in production debugging

### Real Backend Scenario:

### A user sends wrong data:

- Without error handling → server crashes

- With error handling → meaningful response returned

### 👉 Backend goal:

### ✔ Handle errors gracefully

### ✔ Never crash the system

### ✔ Log everything important

## Core Concepts

## What is an Exception?

An exception is an error that occurs during program execution.

### Example:

### x = 10 / 0 # ZeroDivisionError

### Common Exceptions:

## try / except (Basic Error Handling)

### Syntax:

### try: risky_codeexcept Exception: handle_error

### Example:

### try: x = int("abc")except ValueError: print("Invalid number")

### Multiple Exceptions:

try: x = int("abc")except ValueError: print("Value error")except TypeError: print("Type error")

### Catch All Exception:

### try: x = 10 / 0except Exception as e: print(e)

### Backend Insight:

- Always catch specific exceptions first

- Use general exception only when needed

## else and finally (Advanced Flow Control)

### else block

### Runs when no exception occurs

### try: x = 10 / 2except: print("Error")else: print("Success")

### finally block

### Runs always (cleanup code)

try: file = open("test.txt")except: print("Error")finally: print("Closing resources")

### Backend Use:

- Closing DB connections

- Releasing resources

- Logging completion

## Raising Exceptions (raise keyword)

You can manually raise exceptions.

### Example:

```py
def withdraw(amount): if amount < 0: raise ValueError("Invalid amount")
```

### Why Important:

- Enforce business rules

- Validate data

## Custom Exceptions (Very Important)

Custom exceptions allow creating meaningful error types.

### Example:

```py
class InsufficientBalance(Exception): passdef withdraw(balance, amount): if amount > balance: raise InsufficientBalance("Not enough money")
```

### Backend Use Cases:

- Payment errors

- Authentication errors

- Validation errors

## Logging (Critical in Production)

Printing is not enough in backend systems.

### 👉 Use logging instead

### Basic Logging:

```py
import logginglogging.basicConfig(level=logging.INFO)logging.info("App started")logging.error("Something failed")
```

### Logging Levels:

### Example:

### logging.debug("Debug info")logging.warning("Warning message")

## Logging to File

logging.basicConfig( filename="app.log", level=logging.INFO)logging.info("Saved to file")

## Structured Logging (Backend Best Practice)

### Instead of plain text:

```py
logging.info(f"User {user_id} logged in")
```

### Better approach:

- Include context

- Use JSON logging (advanced systems)

## Exception Handling + Logging Together

### Example:

```py
import loggingdef divide(a, b): try: return a / b except Exception as e: logging.error(f"Error: {e}") return None
```

### Backend Insight:

- Always log errors

- Never silently ignore exceptions

## Real-World Examples

### Example 1: API Error Handling

```py
def get_user(user_id): try: return {"id": user_id} except Exception: return {"error": "User not found"}
```

### Example 2: Database Error Handling

```py
def fetch_data(): try: # simulate DB call raise Exception("DB error") except Exception as e: logging.error(e)
```

### Example 3: Validation

```py
def validate_age(age): if age < 0: raise ValueError("Age cannot be negative")
```

### Example 4: Logging User Activity

```py
def login(user): logging.info(f"{user} logged in")
```

## Code Examples (Important Patterns)

### Pattern 1: Safe Execution Wrapper

```py
def safe_execute(func): try: return func() except Exception as e: logging.error(e)
```

### Pattern 2: Retry Mechanism

```py
def retry(func): for _ in range(3): try: return func() except: continue
```

### Pattern 3: Input Validation

```py
def process(age): if not isinstance(age, int): raise TypeError("Age must be integer")
```

### Pattern 4: Graceful API Response

```py
def api_handler(): try: return {"data": "success"} except: return {"error": "failed"}
```

## Common Mistakes

### ❌ Using bare except

### except: pass # ❌ hides errors

### ❌ Not logging errors

### ❌ Catching too broad exceptions

### ❌ Ignoring exceptions silently

### ❌ Using print instead of logging

## Interview Questions with Answers

### Q1: What is exception handling?

### Handling runtime errors without crashing program

### Q2: Difference between error and exception?

- Error → severe problem

- Exception → can be handled

### Q3: What is finally block?

### Always executes, used for cleanup

### Q4: What is raise?

### Used to manually throw exception

### Q5: Why use custom exceptions?

### Better readability and control

### Q6: Why logging is important?

- Debugging

- Monitoring

- Production tracking

### Q7: Difference between logging and print?

- logging → structured, configurable

- print → simple output

### Q8: What are logging levels?

### DEBUG, INFO, WARNING, ERROR, CRITICAL

## Summary (Quick Revision)

- Exception = runtime error

- Use:

- try → risky code

- except → handle error

- finally → cleanup

- Raise exceptions for validation

- Custom exceptions improve clarity

- Logging is essential for backend

- Use logging instead of print

- Never ignore errors silently

