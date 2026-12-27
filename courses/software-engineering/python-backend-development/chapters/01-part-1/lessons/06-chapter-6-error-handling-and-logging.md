---
lesson_id: PYTHON-BACKEND-DEVELOPMENT-CH01-L06
title: "Error Handling and Logging"
chapter_id: PYTHON-BACKEND-DEVELOPMENT-CH01
course_id: PYTHON-BACKEND-DEVELOPMENT
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "python-backend-development"
original_slug: "chapter-6-error-handling-and-logging"
---

**Summary.** Software systems inevitably encounter unexpected situations during execution. These situations may arise due to invalid user input, network failures, unavailable resources, database errors, or programming mistakes. If such issues are not handled properly,…
**Prerequisites.** None recorded.

---

# Error Handling and Logging

## Concept Introduction

Software systems inevitably encounter unexpected situations during execution. These situations may arise due to invalid user input, network failures, unavailable resources, database errors, or programming mistakes. If such issues are not handled properly, they can cause applications to crash or behave unpredictably.

To maintain system stability and reliability, programming languages provide mechanisms for error detection, error handling, and system monitoring. In Python, these mechanisms are implemented through exceptions and logging systems.

### Definition

Error handling is the process of detecting, managing, and responding to runtime errors in a controlled manner so that a program can continue functioning or terminate gracefully.

Logging is the process of recording application events, errors, and system activities in a structured format to assist in debugging, monitoring, and system maintenance.

### Together, error handling and logging enable developers to:

- Detect problems in applications

- Prevent system crashes

- Provide meaningful error messages

- Monitor system behavior

- Diagnose issues in production environments

In backend systems, these techniques are essential for maintaining robust, reliable, and maintainable applications.

## Why This Concept Is Important

Modern backend systems operate in complex environments involving databases, networks, external APIs, cloud services, and large user bases. Errors in such systems are unavoidable.

Proper error handling and logging are critical because they ensure that applications remain reliable and maintainable even when failures occur.

### System Stability

Unhandled errors can cause servers to crash, interrupting services for users.

Error handling ensures the system can respond gracefully to unexpected situations.

### Debugging and Troubleshooting

Logging allows developers to identify what happened during system execution.

Without logs, diagnosing production issues becomes extremely difficult.

### Monitoring and Observability

Large distributed systems rely heavily on logs to monitor system health and performance.

### Security

Logging can help detect suspicious activities such as unauthorized access attempts.

### Compliance and Auditing

Many industries require detailed logs for auditing purposes.

### Examples include:

- Financial systems

- Healthcare applications

- Payment gateways

Backend developers must therefore understand how to implement reliable error handling and structured logging mechanisms.

## Core Theory

This section explains the fundamental principles behind exception handling and logging in Python.

## Exception Handling

An exception is an event that interrupts the normal execution of a program.

### Exceptions occur when Python encounters errors such as:

- Invalid operations

- Missing files

- Network failures

- Division by zero

- Incorrect data types

Python handles exceptions using the try–except mechanism.

### Example:

### try: result = 10 / 0except ZeroDivisionError: print("Cannot divide by zero")

In this example, the program catches the error instead of crashing.

## Try, Except, Else, and Finally

Python provides a structured approach to handling exceptions.

### try

The code that may cause an exception is placed inside the try block.

### except

Handles the error if it occurs.

### else

Executes if no exception occurs.

### finally

Always executes, regardless of whether an error occurred.

### Example:

try: value = int(input("Enter a number: "))except ValueError: print("Invalid input")else: print("Valid number entered")finally: print("Program finished")

## Built-in Exceptions

Python provides many built-in exception types.

### Common examples include:

These built-in exceptions allow developers to handle specific error conditions.

## Custom Exceptions

Sometimes developers need to define application-specific errors.

Custom exceptions allow developers to create meaningful error types.

### Example:

```py
class InvalidTransactionError(Exception): pass
```

This allows backend systems to raise domain-specific errors.

### Example:

### raise InvalidTransactionError("Transaction amount cannot be negative")

## Logging Basics

Logging is used to record application events.

Python provides the built-in logging module.

### Example:

```py
import logginglogging.basicConfig(level=logging.INFO)logging.info("Application started")
```

### Logs can be written to:

- Console

- Files

- Remote log servers

## Logging Levels

Logging systems categorize messages according to severity.

### Example:

### logging.error("Database connection failed")

Using appropriate logging levels helps administrators identify problems quickly.

## Structured Logging

Structured logging stores log messages in structured formats such as JSON.

### Example:

```py
{ "level": "ERROR", "timestamp": "2026-03-10", "message": "Database connection failed"}
```

Structured logs enable better integration with monitoring tools.

### Examples include:

- ELK Stack (Elasticsearch, Logstash, Kibana)

- Datadog

- Prometheus

## Debugging Backend Applications

Debugging involves identifying and fixing errors in software systems.

### Backend debugging often involves:

- Analyzing logs

- Inspecting stack traces

- Using debugging tools

- Monitoring system metrics

### Python provides debugging tools such as:

- pdb (Python Debugger)

- IDE debugging tools

- Logging frameworks

## Key Concepts and Components

## Practical Example

Consider a backend payment processing system.

A user submits a payment request.

### Possible problems include:

- Invalid payment amount

- Network failure

- Database connection error

### Instead of crashing, the backend system should:

- Detect the error

- Handle it properly

- Record the event in logs

- Return a meaningful message to the user

This ensures the system remains stable and traceable.

## Code Examples

### Example: Backend Payment Processing with Logging

```py
import logginglogging.basicConfig( filename="app.log", level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")class InvalidPaymentError(Exception): """Custom exception for invalid payments""" passdef process_payment(amount): try: if amount <= 0: raise InvalidPaymentError("Payment amount must be positive") logging.info(f"Processing payment: {amount}") result = 1000 / amount logging.info("Payment processed successfully") return result except InvalidPaymentError as e: logging.error(f"Invalid payment: {e}") except Exception as e: logging.critical(f"Unexpected system error: {e}")process_payment(-50)
```

## Code Walkthrough

### Import Logging Module

```py
import logging
```

Provides access to Python’s logging system.

### Configure Logging

### logging.basicConfig(...)

Configures logging output format, file location, and severity level.

### Custom Exception Class

```py
class InvalidPaymentError(Exception):
```

Defines a domain-specific exception for payment validation.

### Payment Processing Function

```py
def process_payment(amount):
```

Processes a payment request.

### Raise Exception

### raise InvalidPaymentError(...)

Raises an error when payment amount is invalid.

### Logging Messages

### logging.info(...)

Logs informational events.

### Catch Errors

### except InvalidPaymentError

Handles expected application errors.

### Catch Unexpected Errors

### except Exception

Handles unexpected failures.

## Real-World Applications

Error handling and logging are essential components of modern software systems.

### Web Applications

Backend frameworks use structured logging to monitor API requests and errors.

### Microservices Architecture

Microservices rely on centralized logging systems for monitoring distributed services.

### Cloud Infrastructure

Cloud platforms analyze logs to detect failures and performance issues.

### Financial Systems

Payment systems log every transaction for auditing and compliance.

### Machine Learning Systems

Logs are used to monitor model training and data pipelines.

## Common Mistakes Beginners Make

### Ignoring Exceptions

Programs crash when errors are not handled.

### Catching Generic Exceptions

Using except: hides useful error information.

### Excessive Logging

Too many logs can make debugging difficult.

### Logging Sensitive Information

Never log passwords or personal data.

### Not Using Logging Levels

Logs should be categorized appropriately.

## Best Practices Used by Professionals

Professional developers follow several logging and error handling principles.

- Catch specific exceptions whenever possible

- Use meaningful error messages

- Log errors with context

- Avoid exposing internal errors to users

- Use structured logging formats

- Monitor logs using centralized logging systems

## Performance and Optimization Notes

Logging can affect performance in high-throughput systems.

### Avoid Excessive Debug Logging

Debug logs should be disabled in production environments.

### Use Asynchronous Logging

Large systems use asynchronous log handlers to avoid blocking operations.

### Use Log Rotation

Prevent log files from consuming excessive disk space.

### Filter Logs

Log only relevant events.

## Summary

Error handling and logging are critical for building reliable backend systems.

Proper implementation of these techniques ensures that backend applications remain stable, maintainable, and observable.

## Practice Questions

## Multiple Choice Questions

- What is an exception?

**A runtime error event**

**B database record**

**C loop structure**

**D function**

- **Answer: A**

- Which block always executes?

**A except**

**B finally**

**C try**

**D else**

- **Answer: B**

- Which logging level represents severe failure?

**A INFO**

**B DEBUG**

**C CRITICAL**

**D WARNING**

- **Answer: C**

- Which keyword raises an exception?

**A throw**

**B raise**

**C error**

**D break**

- **Answer: B**

- Which module handles logging in Python?

**A debug**

**B log**

**C logging**

**D trace**

- **Answer: C**

## Short Answer Questions

- What is the purpose of exception handling?

- What is the difference between built-in exceptions and custom exceptions?

- Why is logging important in backend systems?

## Coding Exercise

### Build a backend user authentication system with the following requirements:

- Create a custom exception InvalidLoginError.

- Write a function login(username, password).

- Raise the exception if credentials are incorrect.

- Log successful and failed login attempts.

### Example output:

### INFO: User logged in successfullyERROR: Invalid login attempt

## Key Takeaways (recorded)

- This chapter introduced:
- Exception handling
- Built-in exceptions
- Custom exceptions
- Logging mechanisms
- Logging levels
- Structured logging
- Debugging techniques

## Self-Assessment (recorded)

- A runtime error event
- B database record
- C loop structure
- D function (Answer: A)
- A except
- B finally
- C try
- D else (Answer: B)
- A INFO
- B DEBUG

