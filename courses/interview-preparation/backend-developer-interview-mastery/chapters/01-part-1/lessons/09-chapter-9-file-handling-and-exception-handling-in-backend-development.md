---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01-L09
title: "File Handling and Exception Handling in Backend Development"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH01
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "backend-developer-interview-mastery"
original_slug: "chapter-9-file-handling-and-exception-handling-in-backend-development"
---

**Summary.** Backend systems often need to: Read and write files Store logs Handle user-uploaded files Prevent crashes due to unexpected errors This chapter covers two critical concepts: File Handling Exception Handling Both are essential for building reliable and…
**Prerequisites.** None recorded.

---

# File Handling and Exception Handling in Backend Development

## Introduction

Backend systems often need to:

Read and write files

Store logs

Handle user-uploaded files

Prevent crashes due to unexpected errors

This chapter covers two critical concepts:

File Handling

Exception Handling

Both are essential for building reliable and production-ready backend systems.

## Part 1: File Handling

## Definition

### File handling is the process of:

- Creating files

- Reading files

- Writing to files

- Updating files

## Why File Handling is Important in Backend

### Backend applications use file handling for:

- Storing logs

- Uploading user files (images, PDFs)

- Reading configuration files

- Temporary data storage

## Types of Files

### Text Files

- .txt

- .csv

- .log

### Binary Files

- Images (.jpg, .png)

- Videos

- PDFs

## Basic File Operations

## Opening a File

### file = open("data.txt", "r")

### Modes:

- "r" → Read

- "w" → Write (overwrite)

- "a" → Append

- "rb" → Read binary

- "wb" → Write binary

## Reading a File

### file = open("data.txt", "r")content = file.read()print(content)file.close()

## Writing to a File

### file = open("data.txt", "w")file.write("Hello Backend")file.close()

## Appending to a File

### file = open("data.txt", "a")file.write("\nNew line added")file.close()

## Better Approach: Using with

### with open("data.txt", "r") as file: content = file.read()

### Why use this:

- Automatically closes file

- Safer and cleaner

## Reading Line by Line

### with open("data.txt", "r") as file: for line in file: print(line)

## Working with CSV Files

```text
import csvwith open("data.csv", "r") as file: reader = csv.reader(file) for row in reader: print(row)
```

## Working with JSON Files

```text
import jsonwith open("data.json", "r") as file: data = json.load(file)
```

## Writing JSON

```text
import jsondata = {"name": "Kamraan"}with open("data.json", "w") as file: json.dump(data, file)
```

## File Handling in Backend

### Logging

### Backend stores logs in files:

- Errors

- Requests

- Debug info

### File Upload

### Users upload:

- Images

- Documents

### Backend stores them on:

- Server

- Cloud storage

### Configuration Files

### Backend reads:

- API keys

- Database configs

## Common Mistakes in File Handling

- Not closing files

- Overwriting important data

- Not handling file not found error

- Using wrong file mode

## Part 2: Exception Handling

## Definition

Exception handling is used to handle errors gracefully without crashing the program.

## Why Exception Handling is Important

- Prevents application crashes

- Improves user experience

- Helps debugging

- Ensures system stability

## Basic Syntax

### try: # risky codeexcept: # handle error

## Example

### try: num = int("abc")except: print("Conversion failed")

## Handling Specific Exceptions

### try: num = int("abc")except ValueError: print("Invalid number")

## Multiple Exceptions

try: x = int("10") y = 10 / 0except ValueError: print("Value error")except ZeroDivisionError: print("Division by zero")

## Using else Block

### try: x = int("10")except ValueError: print("Error")else: print("Success")

## Using finally Block

try: file = open("data.txt")except: print("Error")finally: print("This always runs")

## Raising Exceptions

```py
def check_age(age): if age < 18: raise ValueError("Age must be 18+")
```

## Custom Exceptions

```py
class CustomError(Exception): passraise CustomError("Something went wrong")
```

## Exception Handling in Backend

### API Error Handling

### Example:

```py
def get_user(id): if id != 1: raise Exception("User not found")
```

### Database Errors

- Connection failure

- Query errors

### File Errors

- File not found

- Permission denied

## Real-World Example: Login API

```py
def login(username, password): try: if username != "admin": raise Exception("User not found") return "Login success" except Exception as e: return str(e)
```

## Best Practices

### For File Handling

- Always use with

- Validate file paths

- Handle exceptions

### For Exception Handling

- Catch specific exceptions

- Do not use generic except everywhere

- Log errors

- Return meaningful messages

## Common Mistakes

- Using bare except

- Ignoring errors

- Not logging exceptions

- Exposing internal errors to users

## Key Concepts to Remember

- File handling manages file operations

- Exception handling prevents crashes

- Always use safe coding practices

- Backend must handle errors gracefully

## Interview Questions and Answers

### What is file handling?

File handling is the process of reading, writing, and managing files in a system.

### Why use with open()?

It automatically closes the file and is safer.

### What is exception handling?

It is a way to handle errors without crashing the program.

### What is the difference between except and finally?

- except handles errors

- finally always executes

### Why is exception handling important in backend?

It ensures reliability and prevents system crashes.

## Interview Tip

### Always explain:

- Real-world use case

- Example

- Why it is important

## Mini Practice Task

### Write code:

- Read a file

- Handle file not found error

### Example:

try: with open("data.txt", "r") as file: print(file.read())except FileNotFoundError: print("File not found")

## Chapter Summary

## Next Chapter

### Writing Clean Code and Best Practices

## Key Takeaways (recorded)

- File handling is used for reading and writing data
- Exception handling ensures stability
- Both are critical for backend systems
- Proper error handling improves reliability

