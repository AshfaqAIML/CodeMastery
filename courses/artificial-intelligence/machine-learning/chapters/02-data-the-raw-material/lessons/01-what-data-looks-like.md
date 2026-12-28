---
lesson_id: MACHINE-LEARNING-CH02-L01
title: "What Data Looks Like"
chapter_id: MACHINE-LEARNING-CH02
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 25
order: 1
tags: "datasets,tabular-data,rows,columns,data-types"
---

# What Data Looks Like

## Why this matters

A machine-learning model cannot learn from a business question written in a meeting note. It needs examples in a form that a computer can inspect. Before choosing an algorithm, you need to understand what each example represents, what each column records, and whether the information is trustworthy.

Think about a school attendance register. Each line describes a student on a particular day. The columns might record the student number, date, class, and whether the student was present. A sales spreadsheet works in the same way: each row records an event or object, and each column records one property of it.

This lesson teaches you to read that structure carefully. It does not yet decide which columns a model should use; that is the focus of the next lesson.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a dataset is and identify its rows and columns.
- Describe what one row represents, including the table's level of detail.
- Recognise common data types and explain why units and formats matter.
- Distinguish a table's column names from the meaning of the information they contain.
- Inspect a small CSV file using Python's standard library.
- Identify basic questions to ask about a dataset's source, coverage and quality.

## Prerequisites

Chapter 1: A Tour of Machine Learning. No programming experience is required for the first half of this lesson. The optional Python demonstration uses only Python's built-in CSV tools.

## A dataset is a collection of examples

A **dataset** is an organised collection of information gathered for a particular purpose. It might contain records of house sales, student attendance, product orders, medical measurements, or weather observations.

Imagine that a shop owner wants to understand daily sales. A notebook with one line per sale is already a simple dataset. A spreadsheet with the same information arranged into columns is easier to inspect and process.

A **table** is a common way to organise a dataset:

- A **row** contains one record or example.
- A **column** contains one kind of information recorded for each row.
- A **cell** is one value at the meeting point of a row and a column.
- A **header** gives a name to each column.

![A table with rows as individual records and columns as recorded properties.](./01-table-rows-and-columns.svg)

For example:

| Order ID | Date | Product | Quantity | Unit price (₹) |
|---|---|---|---:|---:|
| O-101 | 2026-12-01 | Notebook | 2 | 45 |
| O-102 | 2026-12-01 | Pen | 5 | 10 |
| O-103 | 2026-12-02 | Notebook | 1 | 45 |
| O-104 | 2026-12-02 | Folder | 3 | 30 |

This table has four rows of order records and five columns. The value in the Quantity column for order O-102 is 5.

The table is small enough to read by eye. Real datasets can contain thousands or millions of rows, but the same basic structure applies.

## What exactly does one row represent?

Before you count rows, ask a more important question:

**What is one row in this dataset supposed to describe?**

This is called the **unit of observation** or the **grain** of the table. In everyday language, it is the level of detail represented by one row.

For the example above, one row represents one product line in an order. It does not necessarily represent one complete customer order. An order containing three different products might occupy three rows.

That difference matters. Suppose the shop owner counts rows and calls the result the number of customers. The result would be wrong because one customer can make many orders and one order can contain several products.

Here are different possible grains for the same shop:

| Table name | One row represents | Example question |
|---|---|---|
| Order lines | One product within one order | How many units of each product were sold? |
| Orders | One completed order | What is the value of each order? |
| Customers | One customer | How often does each customer shop? |
| Daily sales | One shop on one calendar day | How much did the shop sell each day? |

The columns must make sense for the chosen grain. A daily-sales table should not contain a different row for every individual pen sold unless it is actually an order-line table.

**Practical rule:** write one sentence beginning “One row represents…” before analysing a new dataset. If you cannot finish that sentence confidently, find out more about the data before modelling.

## Columns describe properties

A column records a particular property of the row. In data work, a property is often called a **variable** because its value can vary from one record to another.

For the shop table:

- Order ID identifies the order line.
- Date records when the sale happened.
- Product records what was sold.
- Quantity records how many units were sold.
- Unit price records the price of one unit.

Column names should be clear. A column called Amount is less helpful than Unit price (₹), because Amount could mean the unit price, the line total, a discount, or the payment received.

A **data dictionary** is a small guide that explains what each column means. It may record the data type, unit, allowed values, and how the value was collected.

| Column | Meaning | Type | Notes |
|---|---|---|---|
| order_id | Unique order-line identifier | Text | Not a measurement |
| date | Date the sale was recorded | Date | Local shop date |
| product | Product name | Category | Expected to match the product list |
| quantity | Number of units sold | Whole number | Must be greater than zero |
| unit_price | Price for one unit | Decimal number | Indian rupees |

A good data dictionary prevents assumptions. For example, it tells you whether a price is in rupees or paise, whether a date is the order date or delivery date, and whether a blank means unknown or not applicable.

## Common kinds of values

Columns can contain different kinds of information. Recognising the kind helps you read and prepare the data correctly.

### Numbers

**Numerical data** represents an amount or measurement.

Examples include quantity, age, distance, temperature and price. Some numerical values are counts, such as the number of books borrowed. Others are measurements, such as a distance of 3.5 kilometres.

Do not assume that every column containing digits is a meaningful quantity. A phone number, postal code or student ID may look numeric but is usually an identifier. Adding two phone numbers has no useful meaning.

### Categories

**Categorical data** represents a group or type.

Examples include product category, payment method, city, or attendance status. A column may contain values such as Cash, Card and UPI. These are names of categories, not quantities.

Some categories have a natural order. For example, a satisfaction scale may use Poor, Fair, Good and Excellent. Other categories, such as payment methods, have no natural order.

### Dates and times

Dates and times describe when something happened. They must be interpreted carefully because formats differ.

For example, 04/05/2026 could mean 4 May or April 5 depending on the convention. A date should be stored and documented consistently. Time zones may also matter when records come from different regions.

### Text

Free-form text includes comments, product descriptions, customer messages and support tickets. A text column may contain useful information, but it is not the same as a simple category. Text often needs additional processing before a model can use it.

### Images, audio and other files

Not all datasets are neat spreadsheets. Images, voice recordings, documents and sensor streams are also data. They may be stored as files, with a table containing a file path and other information about each item.

For example, a medical image dataset might have one row per scan, while the image itself is stored in a separate file. The table helps identify the patient or scan; the file contains the image data.

## A second example: student attendance

Consider this table:

| Student ID | Date | Class | Attendance |
|---|---|---|---|
| S-014 | 2026-12-01 | 8A | Present |
| S-022 | 2026-12-01 | 8A | Absent |
| S-014 | 2026-12-02 | 8A | Present |
| S-031 | 2026-12-01 | 8B | Present |

What does one row represent? It represents one student's attendance record on one date.

Notice that Student S-014 appears twice. That is not automatically a duplicate. The student has a record for two different dates. A duplicate is a repeated record that violates the table's intended identity rules, not simply a repeated value in one column.

This example also shows why the row identity may involve more than one column. Student ID alone is not unique in this table because a student appears on many dates. The combination of Student ID and Date may be the key that identifies one attendance record.

## Read a CSV file with Python

A **CSV file** is a plain-text format that stores rows of values separated by commas. CSV stands for comma-separated values. It is often used to move table data between spreadsheet software and programming tools.

The following demonstration is complete and uses only Python's standard library:

~~~python
import csv
from io import StringIO

csv_text = """order_id,product,quantity,unit_price
O-101,Notebook,2,45
O-102,Pen,5,10
O-103,Folder,3,30
"""

file_like_object = StringIO(csv_text)
reader = csv.DictReader(file_like_object)

rows = list(reader)

print("Number of records:", len(rows))
print("Column names:", reader.fieldnames)

for row in rows:
    quantity = int(row["quantity"])
    unit_price = float(row["unit_price"])
    line_total = quantity * unit_price

    print(row["order_id"], row["product"], line_total)
~~~

The program prints the number of records, the column names, and the line total for each product row.

Two important details:

1. Values read from a CSV file initially arrive as text. The program converts Quantity to an integer and Unit price to a decimal number before calculating.
2. The conversion is valid because the sample file contains clean values. Real files may contain blanks, currency symbols or unexpected words. You must inspect them before assuming every conversion will succeed.

You can save the CSV text above as a file and open it in spreadsheet software. The rows and columns remain the same.

## A dataset can be large and still be poor

More rows do not automatically mean better data. Imagine trying to predict the future demand for winter jackets using records collected only during summer. The table may contain a million rows, but it may not represent the conditions the model will face.

Ask these questions before trusting a dataset:

- **Source:** Who collected the data, and for what purpose?
- **Coverage:** Which people, places, products or time periods are represented?
- **Missing groups:** Who or what is absent?
- **Time:** Is the data recent enough for the intended decision?
- **Measurement:** Were values recorded in a consistent way?
- **Permissions:** Are you allowed to use the data for this purpose?
- **Privacy:** Does it contain personal information that must be protected?

A dataset collected from only one neighbourhood might not describe an entire country. A customer survey answered only by people who chose to respond may not represent every customer. These are coverage and selection problems, not problems that can be fixed merely by choosing a more complicated algorithm.

## Practical exercise

A community library provides the following records:

| Member ID | Visit date | Books borrowed | Membership type |
|---|---|---:|---|
| M-101 | 2026-11-01 | 2 | Adult |
| M-102 | 2026-11-01 | 0 | Student |
| M-101 | 2026-11-08 | 1 | Adult |
| M-103 | 2026-11-08 | 3 | Student |

Complete the tasks before reading the answer guidance:

1. State what one row represents.
2. Count the number of rows and columns.
3. Identify one numerical column, one category column and one date column.
4. Explain why Member ID is repeated without automatically making the table incorrect.
5. Suggest a suitable combination of columns that could identify one visit record.
6. Write one question you would ask the library before using this dataset to study member behaviour.

### Answer guidance

1. One row represents one library visit record for one member on one date.
2. There are four records and four columns.
3. Books borrowed is numerical; Membership type is categorical; Visit date is a date.
4. A member can visit more than once, so the same ID can appear on several dates.
5. Member ID plus Visit date may identify a visit, provided a member cannot have two separate visit records on the same date. If that can happen, another field is needed.
6. Useful questions include whether every visit is recorded, whether cancelled visits are included, and whether the dates use the same local time convention.

## Common mistakes

- **Calling every row a customer.** A row represents whatever the table's grain says it represents.
- **Treating every digit as a quantity.** IDs and postal codes may be labels, not measurements.
- **Assuming a repeated ID is a duplicate.** The same person or object can have multiple legitimate records.
- **Ignoring units.** A value of 10 could mean 10 rupees, 10 paise, 10 kilograms or 10 years.
- **Assuming a blank has one universal meaning.** It might mean unknown, not collected, not applicable or not entered.
- **Trusting a dataset because it is large.** Coverage, collection methods and relevance matter too.

## Summary

A dataset is a collection of records. In a table, rows represent examples or events and columns record their properties. The meaning of a row depends on the table's grain. Columns can hold numbers, categories, dates, text or references to files. Column names alone are not enough: a data dictionary should explain meanings, units and allowed values.

Before modelling, inspect the source, coverage, time period and measurement process. A large dataset can still be unsuitable if it does not represent the problem you want to solve.

## Key terminology

- **Dataset:** An organised collection of examples or records.
- **Table:** Data arranged into rows and columns.
- **Row / record:** One example or recorded event.
- **Column / variable:** One kind of information recorded for every row.
- **Cell:** One value at a row and column intersection.
- **Grain / unit of observation:** What one row represents.
- **Header:** The name at the top of a column.
- **Data dictionary:** A guide explaining columns, meanings, units and allowed values.
- **Numerical data:** Values that represent amounts or measurements.
- **Categorical data:** Values that represent groups or types.
- **CSV:** A plain-text table format using comma-separated values.
- **Coverage:** The people, places, events or time periods represented by the data.
- **Identifier:** A value used to distinguish a record or object.

## Knowledge assessment

1. What is the difference between a row and a column?
2. Why should you describe a table's grain before counting records?
3. A table contains a column named Customer ID. Why is it not automatically a numerical measurement?
4. A student ID appears on five rows with five different dates. Is that necessarily a duplicate? Explain.
5. Name three things a useful data dictionary should record.
6. Give one example each of numerical, categorical and date data.
7. Why can a dataset with many rows still be unsuitable for a prediction problem?
8. What is one risk of using a date column without knowing its format or time zone?

## Further reading

- pandas, [Intro to data structures](https://pandas.pydata.org/docs/user_guide/dsintro.html)
- Kaggle, [Pandas](https://www.kaggle.com/learn/pandas)
- scikit-learn, [Machine learning: the problem setting](https://scikit-learn.org/stable/tutorial/basic/tutorial.html)
