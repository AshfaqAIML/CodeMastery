---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L07
title: "Exception Handling"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-7-exception-handling"
---

**Summary.** Exception Handling is one of the most commonly asked Python interview topics.
**Prerequisites.** None recorded.

---

# Exception Handling

Exception Handling is one of the most commonly asked Python interview topics.

### In AI/ML projects, errors can happen when:

- Reading files

- Loading datasets

- Connecting APIs

- Processing user input

- Training models

Exception handling prevents the program from crashing unexpectedly.

## Exception

## Definition

An exception is an error that occurs while a program is running.

## Why It Is Used

Without exception handling, a program stops immediately when an error occurs.

## Easy Example

### num = 10print(num / 0)

### Output:

### ZeroDivisionError

The program crashes.

## How It Works

Python detects the error and raises an exception.

### Example:

### x = 5 / 0

### Python raises:

### ZeroDivisionError

## Important Interview Questions

- What is an exception?

- Why do exceptions occur?

- What happens if exceptions are not handled?

## Short Interview Answer

An exception is a runtime error that interrupts normal program execution.

## Important Notes

- Exceptions occur during runtime.

- Unhandled exceptions stop the program.

- Python provides tools to handle them.

## Common Mistakes

- Ignoring possible errors.

- Not handling user input properly.

## Quick Revision Sheet

### Exception = Runtime Error

## try Block

## Definition

The try block contains code that may cause an exception.

## Why It Is Used

Allows Python to check for errors safely.

## Easy Example

### try: print(10 / 0)

## How It Works

- Python executes code inside try.

- If no error occurs, execution continues.

- If an error occurs, control moves to except.

## Important Interview Questions

- What is a try block?

- Why use try?

## Short Interview Answer

The try block contains code that might raise an exception.

## Important Notes

- Always followed by except or finally.

- Used to protect risky code.

## Common Mistakes

- Writing code outside try that can fail.

## Quick Revision Sheet

### try: risky_code()

## except Block

## Definition

The except block handles exceptions.

## Why It Is Used

Prevents the program from crashing.

## Easy Example

### try: print(10 / 0)except: print("Error Occurred")

### Output:

### Error Occurred

## How It Works

### When an exception occurs:

- Python skips remaining try code.

- Moves to except block.

- Executes except code.

## Important Interview Questions

- What is except?

- Why use except?

## Short Interview Answer

The except block catches and handles exceptions raised in the try block.

## Important Notes

- Prevents program crashes.

- Can catch specific exceptions.

## Common Mistakes

- Catching every exception blindly.

## Quick Revision Sheet

### except: handle_error()

## Handling Specific Exceptions

## Definition

Instead of catching all errors, we can catch specific exceptions.

## Why It Is Used

Makes debugging easier.

## Easy Example

### try: print(10 / 0)except ZeroDivisionError: print("Cannot divide by zero")

### Output:

### Cannot divide by zero

## How It Works

Python checks exception type and matches it with the corresponding except block.

## Important Interview Questions

- Why catch specific exceptions?

- What is ZeroDivisionError?

## Short Interview Answer

Specific exception handling improves code clarity and helps identify exact problems.

## Important Notes

### Common Exceptions:

### ZeroDivisionErrorValueErrorTypeErrorFileNotFoundErrorIndexErrorKeyError

## Common Mistakes

- Using a generic except for everything.

## Quick Revision Sheet

### except ValueError:

## else Block

## Definition

The else block executes only if no exception occurs.

## Why It Is Used

Separates successful code execution from error handling.

## Easy Example

### try: num = int("10")except ValueError: print("Invalid")else: print("Success")

### Output:

### Success

## How It Works

- try runs.

- No error occurs.

- else executes.

## Important Interview Questions

- When does else execute?

- Difference between else and except?

## Short Interview Answer

The else block runs only when the try block completes without any exception.

## Important Notes

- Executes after try.

- Executes only if no error occurs.

## Common Mistakes

- Assuming else runs after except.

## Quick Revision Sheet

### else: success_code()

## finally Block

## Definition

The finally block always executes, whether an exception occurs or not.

## Why It Is Used

Useful for cleanup tasks.

## Easy Example

### try: print(10 / 0)except: print("Error")finally: print("Finished")

### Output:

### ErrorFinished

## How It Works

Python executes finally before exiting the try-except structure.

## Important Interview Questions

- What is finally?

- When is finally executed?

## Short Interview Answer

The finally block always executes regardless of whether an exception occurs.

## Important Notes

### Used for:

- Closing files

- Releasing resources

- Database cleanup

## Common Mistakes

- Assuming finally runs only after exceptions.

## Quick Revision Sheet

### finally: cleanup()

## Multiple Exceptions

## Definition

One try block can handle multiple exception types.

## Why It Is Used

Different errors require different handling.

## Easy Example

try: num = int(input())except ValueError: print("Invalid Number")except ZeroDivisionError: print("Division Error")

## How It Works

Python checks exceptions from top to bottom.

## Important Interview Questions

- Can one try have multiple except blocks?

- Why use multiple except blocks?

## Short Interview Answer

Multiple except blocks allow different handling for different error types.

## Important Notes

- More readable.

- Easier debugging.

## Common Mistakes

- Wrong order of exception blocks.

## Quick Revision Sheet

### except ValueError:except TypeError:

## Raising Exceptions

## Definition

The raise keyword creates an exception manually.

## Why It Is Used

Used when custom validation fails.

## Easy Example

### age = -5if age < 0: raise ValueError("Age cannot be negative")

### Output:

### ValueError

## How It Works

Python immediately stops execution and raises the specified exception.

## Important Interview Questions

- What does raise do?

- Why manually raise exceptions?

## Short Interview Answer

The raise keyword generates an exception manually when a specific condition is violated.

## Important Notes

- Useful for validation.

- Improves code quality.

## Common Mistakes

- Raising the wrong exception type.

## Quick Revision Sheet

### raise ValueError()

## Custom Exceptions

## Definition

Custom exceptions are user-defined exceptions.

## Why It Is Used

Allows meaningful error messages for specific applications.

## Easy Example

```py
class InvalidAgeError(Exception): pass
```

## How It Works

```py
class InvalidAgeError(Exception): passage = -5if age < 0: raise InvalidAgeError("Invalid Age")
```

## Important Interview Questions

- What is a custom exception?

- Why create custom exceptions?

## Short Interview Answer

A custom exception is a user-defined exception class created for specific application errors.

## Important Notes

- Inherits from Exception.

- Improves readability.

## Common Mistakes

- Forgetting to inherit from Exception.

## Quick Revision Sheet

```py
class MyError(Exception): pass
```

## Frequently Asked Interview Questions

## Q1. Difference between Syntax Error and Exception?

### Answer

### Example:

```py
print("Hello"
```

Syntax Error.

### / 0

Exception.

## Q2. Difference between try and except?

### Answer

- try contains risky code.

- except handles errors.

## Q3. When is finally executed?

### Answer

Always.

Even if an exception occurs.

## Q4. Why use custom exceptions?

### Answer

To provide meaningful and application-specific error messages.

## Q5. What does raise do?

### Answer

It manually triggers an exception.

## Chapter 1.7 Quick Revision Sheet

## try

### try:

Risky code.

## except

### except:

Handles errors.

## else

### else:

Runs if no error occurs.

## finally

### finally:

Always runs.

## raise

### raise ValueError()

Creates exception manually.

## Custom Exception

```py
class MyError(Exception): pass
```

## Common Python Exceptions

ValueErrorTypeErrorIndexErrorKeyErrorFileNotFoundErrorZeroDivisionErrorAttributeErrorImportError

## Ultimate Interview Cheat Sheet

try → Risky Codeexcept → Handle Errorelse → Runs if no Errorfinally → Always Runsraise → Create ExceptionValueError → Wrong ValueTypeError → Wrong TypeIndexError → Invalid IndexKeyError → Missing Dictionary KeyFileNotFoundError → File MissingZeroDivisionError → Divide by ZeroCustom Exception:class MyError(Exception)

## Top Interview Questions from Chapter 1.7

- What is an exception?

- Why use exception handling?

- What is a try block?

- What is an except block?

- What is else used for?

- What is finally used for?

- What does raise do?

- What is a custom exception?

- Difference between Syntax Error and Exception?

- Why should we catch specific exceptions?

### Model Answer

### Why should we catch specific exceptions instead of using a generic except?

Specific exceptions make debugging easier, improve code readability, and allow different handling for different types of errors.

