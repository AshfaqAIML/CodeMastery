---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L06
title: "File Handling"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-6-file-handling"
---

**Summary.** File handling is a very important topic in AI/ML because datasets are usually stored in files such as:
**Prerequisites.** None recorded.

---

# File Handling

File handling is a very important topic in AI/ML because datasets are usually stored in files such as:

- CSV files

- JSON files

- Text files

- Excel files

To train ML models, we often need to read data from files and save results back to files.

## Definition

File handling means reading data from files and writing data to files.

## Why It Is Used

- Store data permanently

- Read datasets

- Save model outputs

- Save logs and reports

## Easy Example

### Suppose you have a file:

### student.txtKamraanAliSara

Python can read this file and display its contents.

## How It Works

### Basic steps:

- Open file

- Read or write data

- Close file

### file = open("student.txt", "r")print(file.read())file.close()

## Important Interview Questions

- What is file handling?

- Why is file handling important in ML?

- What are common file types used in ML?

## Short Interview Answer

File handling allows programs to read and write data from files. It is important because datasets and model outputs are usually stored in files.

## Important Notes

- Files store data permanently.

- Common formats: CSV, JSON, TXT.

- Always close files after use.

## Common Mistakes

- Forgetting to close files.

- Opening files with the wrong mode.

## Quick Revision Sheet

### open()read()write()close()

## Opening Files

## Definition

The open() function is used to open a file.

## Why It Is Used

Before reading or writing a file, Python must open it.

## Easy Example

### file = open("data.txt", "r")

## How It Works

### Syntax:

### open(filename, mode)

### Example:

### file = open("student.txt", "r")

## Important Interview Questions

- What does open() do?

- What arguments does open() take?

## Short Interview Answer

The open() function opens a file and returns a file object that can be used for reading or writing.

## Important Notes

- First argument → filename

- Second argument → mode

## Common Mistakes

- Wrong filename.

- Wrong file path.

## Quick Revision Sheet

### open("file.txt", "r")

## File Modes

## Definition

File modes determine how a file is opened.

## Why It Is Used

Different tasks require different modes.

## Easy Example

### Reading:

### open("file.txt", "r")

### Writing:

### open("file.txt", "w")

## Common Modes

## Important Interview Questions

- Difference between r and w?

- What is append mode?

- What is binary mode?

## Short Interview Answer

File modes specify whether a file should be read, written, appended, or created.

## Important Notes

- r → Read only

- w → Overwrites existing file

- a → Adds new content

## Common Mistakes

- Accidentally overwriting files using w.

## Quick Revision Sheet

### rwaxrbwb

## Reading Files

## Definition

Reading means retrieving data from a file.

## Why It Is Used

Used to load datasets and stored information.

## Easy Example

### File:

### Hello World

### Python:

### file = open("data.txt", "r")print(file.read())file.close()

### Output:

### Hello World

## How It Works

### Read Entire File

### file.read()

### Read One Line

### file.readline()

### Read All Lines

### file.readlines()

## Important Interview Questions

- What is read()?

- Difference between read() and readline()?

## Short Interview Answer

The read() method reads the entire file, while readline() reads one line at a time.

## Important Notes

- read() returns a string.

- readlines() returns a list.

## Common Mistakes

- Reading huge files entirely into memory.

## Quick Revision Sheet

### read()readline()readlines()

## Writing Files

## Definition

Writing means saving data into a file.

## Why It Is Used

Used for reports, logs, predictions, and outputs.

## Easy Example

### file = open("data.txt", "w")file.write("Hello")file.close()

## How It Works

### file.write("Text")

If the file doesn't exist, Python creates it.

## Important Interview Questions

- What does write() do?

- What happens if file doesn't exist?

## Short Interview Answer

The write() method stores data in a file. If the file does not exist, Python creates it.

## Important Notes

- write() returns number of characters written.

- w mode overwrites old data.

## Common Mistakes

- Accidentally deleting old content.

## Quick Revision Sheet

### write()

## Append Mode

## Definition

Append mode adds new data without deleting existing data.

## Why It Is Used

Useful for logs and records.

## Easy Example

### file = open("log.txt", "a")file.write("New Entry\n")file.close()

## How It Works

New content is added at the end of the file.

## Important Interview Questions

- Difference between write and append?

- When should append mode be used?

## Short Interview Answer

Append mode adds data to the end of a file without removing existing content.

## Important Notes

- Existing data remains safe.

- Used for logs.

## Common Mistakes

- Using write mode instead of append mode.

## Quick Revision Sheet

### open("file.txt", "a")

## Using With Statement

## Definition

The with statement automatically closes files.

## Why It Is Used

Safer and cleaner than manually calling close().

## Easy Example

### with open("data.txt", "r") as file: print(file.read())

## How It Works

### After the block ends:

### close()

is automatically called.

## Important Interview Questions

- Why use with?

- What advantage does with provide?

## Short Interview Answer

The with statement automatically handles file closing and prevents resource leaks.

## Important Notes

- Recommended approach.

- Cleaner code.

## Common Mistakes

- Forgetting indentation.

## Quick Revision Sheet

### with open() as file:

## CSV Files

## Definition

CSV stands for Comma-Separated Values.

Used heavily in Machine Learning.

## Why It Is Used

Most datasets are stored in CSV format.

## Easy Example

### CSV File:

### Name,AgeKamraan,24Ali,22

## How It Works

### Reading CSV:

```py
import csvwith open("data.csv") as file: reader = csv.reader(file) for row in reader: print(row)
```

### Output:

### ['Name', 'Age']['Kamraan', '24']['Ali', '22']

## Important Interview Questions

- What is a CSV file?

- Why are CSV files popular in ML?

## Short Interview Answer

CSV files store tabular data and are widely used for machine learning datasets.

## Important Notes

- Lightweight

- Easy to read

- Compatible with Pandas

## Common Mistakes

- Forgetting commas.

- Incorrect column formats.

## Quick Revision Sheet

```py
import csvcsv.reader()
```

## JSON Files

## Definition

JSON stands for JavaScript Object Notation.

It stores data in key-value format.

## Why It Is Used

Widely used in APIs and web applications.

## Easy Example

```py
{ "name": "Kamraan", "age": 24}
```

## How It Works

### Reading JSON:

```py
import jsonwith open("data.json") as file: data = json.load(file)print(data)
```

### Output:

```py
{'name': 'Kamraan', 'age': 24}
```

## Important Interview Questions

- What is JSON?

- Difference between CSV and JSON?

## Short Interview Answer

JSON stores data in key-value format and is commonly used for APIs and configuration files.

## Important Notes

- Human-readable

- Supports nested structures

- Common in web applications

## Common Mistakes

- Invalid JSON syntax.

- Missing quotes.

## Quick Revision Sheet

```py
import jsonjson.load()json.dump()
```

## Difference Between CSV and JSON

## Frequently Asked Interview Questions

## Q1. What is the difference between read(), readline(), and readlines()?

### Answer

## Q2. What is the advantage of using with?

### Answer

It automatically closes files and prevents memory/resource leaks.

## Q3. Difference between write mode and append mode?

### Answer

## Q4. What is a CSV file?

### Answer

A CSV file stores tabular data separated by commas and is widely used in machine learning datasets.

## Q5. What is JSON?

### Answer

JSON is a lightweight key-value data format widely used in APIs and web applications.

## Chapter 1.6 Quick Revision Sheet

## Open File

### open("file.txt", "r")

## Read File

### read()readline()readlines()

## Write File

### write()

## Append File

### open("file.txt", "a")

## With Statement

### with open() as file:

## CSV

```py
import csvcsv.reader()
```

## JSON

```py
import jsonjson.load()json.dump()
```

## Ultimate Interview Cheat Sheet

open() → Open fileread() → Read entire filereadline() → Read one linereadlines() → Read all linesw → Writer → Reada → Appendwith → Auto close fileCSV → Tabular DataJSON → Key-Value Datacsv.reader()json.load()json.dump()

## Top Interview Questions from Chapter 1.6

- What is file handling?

- What does open() do?

- Difference between read(), readline(), and readlines()?

- Difference between w and a mode?

- What is append mode?

- Why use with statement?

- What is CSV?

- What is JSON?

- Difference between CSV and JSON?

- Why are CSV files common in ML?

