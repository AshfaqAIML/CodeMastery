---
lesson_id: PYTHON-ENGINEERING-CH01-L08
title: "Exception Handling & Custom Exceptions"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 12
order: 8
tags: "python-mastery"
original_slug: "chapter-8-exception-handling-custom-exceptions"
---

**Summary.** During program execution, errors can occur due to invalid inputs, incorrect operations, or unexpected situations. If these errors are not handled properly, the program stops immediately and crashes.
**Prerequisites.** None recorded.

---

# Exception Handling & Custom Exceptions

## Concept Explanation

During program execution, errors can occur due to invalid inputs, incorrect operations, or unexpected situations. If these errors are not handled properly, the program stops immediately and crashes.

Python uses exception handling to detect and manage runtime errors so that the program can continue running safely.

An exception is an event that occurs during program execution and disrupts the normal flow of instructions.

### Example error:

### x = int("hello")

### Output:

### ValueError: invalid literal for int()

Exception handling allows developers to catch such errors and respond appropriately instead of crashing the program.

## Real-World Analogy

Imagine a bank ATM machine.

If a user enters an invalid PIN, the machine does not crash. Instead, it displays an error message and allows the user to try again.

### User Input │Invalid PIN │Display Error │Allow Retry

Similarly, exception handling ensures programs can handle errors gracefully.

## Types of Errors in Python

Python errors generally fall into two categories.

### Syntax Errors

Syntax errors occur when Python cannot understand the code structure.

### Example:

### if x > 5 print(x)

Python cannot execute the program because the syntax is incorrect.

### Runtime Errors (Exceptions)

Runtime errors occur while the program is running.

### Example:

### / 0

### Output:

### ZeroDivisionError

These errors can be handled using exception handling.

## try and except Block

Python handles exceptions using the try and except blocks.

### Structure:

### try: risky codeexcept: error handling code

### Example:

### try: num = int(input("Enter number: "))except: print("Invalid input")

If an error occurs in the try block, Python executes the except block.

## Handling Specific Exceptions

It is better to catch specific exceptions instead of using a general except.

### Example:

### try: x = 10 / 0except ZeroDivisionError: print("Cannot divide by zero")

### Benefits:

### • clearer error handling

### • easier debugging

### • better program control

## Multiple Exceptions

A program may encounter different types of errors.

### Example:

try: num = int(input()) result = 10 / numexcept ValueError: print("Invalid number")except ZeroDivisionError: print("Division by zero not allowed")

This handles different errors separately.

## else Block

The else block runs only if no exception occurs.

### Example:

try: num = int("10")except ValueError: print("Error")else: print("Conversion successful")

### Output:

### Conversion successful

## finally Block

The finally block always executes, regardless of whether an exception occurs.

### Example:

### try: x = 10 / 2except: print("Error")finally: print("Execution finished")

### Output:

### Execution finished

The finally block is often used to release resources such as files or database connections.

## Raising Exceptions

Python allows developers to manually raise exceptions using the raise keyword.

### Example:

### age = -5if age < 0: raise ValueError("Age cannot be negative")

This allows developers to enforce rules in programs.

## Custom Exceptions

Developers can create their own exception classes.

### Example:

```py
class InvalidAgeError(Exception): pass
```

### Using the custom exception:

### age = -1if age < 0: raise InvalidAgeError("Invalid age entered")

Custom exceptions help make programs more readable and maintainable.

## Exception Hierarchy

Python exceptions follow a class hierarchy.

### Example:

BaseException │ ├── Exception │ ├── ValueError │ ├── TypeError │ ├── IndexError │ └── ZeroDivisionError

Most user-defined exceptions inherit from Exception.

## Common Built-in Exceptions

### Some frequently encountered Python exceptions include:

### ValueErrorTypeErrorIndexErrorKeyErrorZeroDivisionErrorFileNotFoundError

Understanding these helps developers debug programs effectively.

## Common Mistakes

### Catching all exceptions

### Example:

### except:

This hides important errors and makes debugging difficult.

### Ignoring errors silently

### Example:

### except: pass

This suppresses errors completely, which can cause hidden bugs.

### Overusing exceptions

Exceptions should be used for unexpected situations, not for normal program logic.

## Interview Questions

- What is an exception in Python?

- What is the difference between syntax errors and runtime errors?

- What is the purpose of the finally block?

- What is the raise statement?

- How do you create custom exceptions?

## Practice Questions

- Write a program that handles division by zero.

- Handle invalid input when converting strings to integers.

- Create a custom exception for invalid marks.

- Use try, except, else, and finally in one program.

- Demonstrate raising an exception manually.

## Mini Exercise

Create a program that safely divides two numbers.

### Example:

try: a = int(input("Enter numerator: ")) b = int(input("Enter denominator: ")) result = a / b print(result)except ZeroDivisionError: print("Cannot divide by zero")except ValueError: print("Invalid input")

This program prevents crashes and handles invalid inputs gracefully.

## Key Takeaways

Exception handling helps programs deal with errors safely and maintain stability.

### Important components include:

### tryexceptelsefinallyraisecustom exceptions

Using exception handling properly allows developers to create robust, fault-tolerant applications that behave predictably even when unexpected errors occur.

### Summary

Exceptions are errors that occur during program execution and interrupt the normal flow of a program. Python provides exception handling mechanisms to detect and manage these errors so that the program does not crash.

### Python mainly encounters two types of errors:

• Syntax errors – occur when the code structure is incorrect.

• Runtime errors (exceptions) – occur while the program is running.

### Example of a runtime error:

### / 0

This produces a ZeroDivisionError.

## try and except

Python handles exceptions using the try and except blocks.

### Structure:

### try: risky codeexcept: error handling code

### Example:

### try: x = int("hello")except ValueError: print("Invalid input")

If an error occurs inside the try block, Python executes the except block.

## Multiple Exceptions

Different types of errors can be handled separately.

### Example:

try: num = int(input()) result = 10 / numexcept ValueError: print("Invalid number")except ZeroDivisionError: print("Division by zero not allowed")

## else Block

The else block runs when no exception occurs.

### try: num = int("10")except ValueError: print("Error")else: print("Success")

## finally Block

The finally block always executes, whether an exception occurs or not.

It is commonly used for resource cleanup such as closing files or database connections.

## Raising Exceptions

Python allows programmers to manually raise errors using the raise keyword.

### Example:

### age = -5if age < 0: raise ValueError("Age cannot be negative")

## Custom Exceptions

Developers can create their own exception classes to represent specific errors.

### Example:

```py
class InvalidAgeError(Exception): pass
```

Custom exceptions help make programs more organized and readable.

## Key Idea

Exception handling helps programs handle unexpected errors safely and continue execution. By using try, except, else, finally, and custom exceptions, developers can build robust and fault-tolerant Python applications.

## Chapter 10

## File Handling & Context Managers

## Concept Explanation

Programs often need to store and retrieve data from files. File handling allows Python programs to read data from files and write data to files stored on a computer.

### Files are commonly used for:

- storing logs

- saving program output

- reading datasets

- storing configuration settings

### Python provides built-in functions for file operations such as:

### open()read()write()close()

These functions allow programs to interact with files safely and efficiently.

## Real-World Analogy

Think of a file as a notebook.

### You can:

### Open the notebookRead existing notesWrite new notesClose the notebook

Similarly, a program must open a file before reading or writing, and close it afterward.

## Opening Files

Python uses the open() function to open a file.

### Example:

### file = open("data.txt", "r")

### Syntax:

### open(filename, mode)

### Here:

### filename → name of the filemode → operation to perform

## File Modes

Different modes determine how the file will be accessed.

### Common modes include:

### Example:

### file = open("data.txt", "w")

This opens the file for writing.

## Reading Files

Python provides several methods to read file content.

### read()

Reads the entire file.

### Example:

### file = open("data.txt", "r")content = file.read()print(content)

### readline()

Reads one line at a time.

### Example:

### file.readline()

### readlines()

Reads all lines and returns a list.

### Example:

### file.readlines()

### Output example:

### ["line1\n", "line2\n", "line3\n"]

## Writing Files

Files can be written using the write() method.

### Example:

### file = open("data.txt", "w")file.write("Hello Python")

This overwrites the existing content.

### Append Mode

Append mode adds content without deleting existing data.

### Example:

### file = open("data.txt", "a")file.write("New line")

## Closing Files

After file operations are completed, the file should be closed.

### Example:

### file.close()

### Closing files is important because it:

### • frees system resources

### • ensures data is saved properly

### • prevents file corruption

## Context Managers (with Statement)

Python provides a safer way to handle files using context managers.

### Syntax:

### with open("data.txt", "r") as file: content = file.read()

### Advantages:

### • automatically closes the file

### • cleaner syntax

### • prevents resource leaks

### Flow:

### Open fileExecute blockAutomatically close file

## Writing with Context Manager

### Example:

### with open("data.txt", "w") as file: file.write("Python programming")

The file automatically closes when the block finishes.

## Working with File Paths

Files may exist in different directories.

### Example:

### open("data/info.txt")

### Absolute path example:

### C:/Users/Data/project/data.txt

Relative paths allow programs to access files within project directories.

## Handling File Exceptions

File operations can produce errors.

### Example:

### open("missing.txt")

### Output:

### FileNotFoundError

### Using exception handling:

try: with open("data.txt","r") as file: print(file.read())except FileNotFoundError: print("File not found")

## File Iteration

Files can be read line by line using loops.

### Example:

### with open("data.txt","r") as file: for line in file: print(line)

This method is memory efficient when working with large files.

## Common Mistakes

### Forgetting to close files

### Example:

### file = open("data.txt")

If the program crashes, the file may remain open.

Using with prevents this problem.

### Overwriting files unintentionally

Opening files with mode "w" deletes previous content.

### Reading large files using read()

For large files, reading line by line is more efficient.

## Interview Questions

- What is file handling in Python?

- What is the difference between read() and readline()?

- What are file modes in Python?

- What is a context manager?

- Why is the with statement recommended for file handling?

## Practice Questions

- Write a program that reads a text file.

- Write a program that writes data to a file.

- Append new content to an existing file.

- Read a file line by line.

- Handle file-not-found exceptions.

## Mini Exercise

Create a program that writes and reads a file.

### Example:

with open("notes.txt","w") as file: file.write("Python is powerful")with open("notes.txt","r") as file: print(file.read())

### Output:

### Python is powerful

This demonstrates both writing and reading operations.

## Key Takeaways

File handling allows Python programs to store and retrieve data from files.

### Important concepts include:

### open()read()write()appendclose()context managers

Using context managers ensures files are handled safely and automatically closed, making programs more reliable and maintainable.

This chapter completes the Python Foundations section, preparing the reader for more advanced topics such as data structures and algorithms in the next part.

### Summary

File handling allows Python programs to store data in files and retrieve data from them. Files are commonly used for saving program output, storing logs, reading datasets, and maintaining persistent data.

Python uses the open() function to access files.

### Example:

### file = open("data.txt", "r")

The open() function requires a file name and a mode that defines how the file will be used.

### Common file modes include:

r → read filew → write file (overwrites existing content)a → append new data to filex → create a new file

Python provides several methods for reading files.

- read() → reads the entire file

- readline() → reads one line

- readlines() → reads all lines and returns them as a list

### Example:

### file = open("data.txt", "r")content = file.read()print(content)

To write data to a file, Python uses the write() method.

### Example:

### file = open("data.txt", "w")file.write("Hello Python")

### After finishing file operations, it is important to close the file using:

### file.close()

Closing a file frees system resources and ensures that data is saved correctly.

Python provides a safer method for file handling using context managers with the with statement.

### Example:

### with open("data.txt", "r") as file: content = file.read()

The with statement automatically closes the file after the block of code finishes, making the code cleaner and safer.

File operations may sometimes cause errors such as FileNotFoundError, which can be handled using exception handling.

Understanding file handling and context managers is important because many real-world Python applications need to read from files, write results, process datasets, and store persistent data.

