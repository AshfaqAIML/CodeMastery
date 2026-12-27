---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L09
title: "Pandas Basics"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-9-pandas-basics"
---

**Summary.** Pandas is the most important library for data analysis and data preprocessing in AI/ML.
**Prerequisites.** None recorded.

---

# Pandas Basics

Pandas is the most important library for data analysis and data preprocessing in AI/ML.

In real-world Machine Learning projects, data is rarely clean. Before training a model, we usually:

- Load datasets

- Clean data

- Handle missing values

- Filter rows

- Group data

- Analyze trends

Pandas makes all of these tasks easy.

## What is Pandas?

## Definition

Pandas is a Python library used for data manipulation and analysis.

## Why It Is Used

### Pandas helps us work with structured data such as:

- CSV files

- Excel files

- Databases

- JSON data

## Easy Example

### Dataset:

Pandas can store this as a table and perform operations easily.

## How It Works

### Import Pandas:

```py
import pandas as pd
```

## Important Interview Questions

- What is Pandas?

- Why is Pandas used in Machine Learning?

- Difference between NumPy and Pandas?

## Short Interview Answer

Pandas is a Python library used for data analysis, cleaning, and preprocessing. It provides powerful data structures like Series and DataFrame.

## Important Notes

- Built on NumPy.

- Used in Data Science and ML.

- Excellent for tabular data.

## Common Mistakes

- Forgetting to import Pandas.

- Loading files incorrectly.

## Quick Revision Sheet

```py
import pandas as pd
```

## Series

## Definition

A Series is a one-dimensional data structure.

It is similar to a single column in a table.

## Why It Is Used

Used to store a sequence of values.

## Easy Example

```py
import pandas as pds = pd.Series([10,20,30,40])print(s)
```

### Output:

### 101 202 303 40

## How It Works

### pd.Series(data)

### Example:

### marks = pd.Series([80,90,85])

## Important Interview Questions

- What is a Series?

- Is Series one-dimensional or two-dimensional?

## Short Interview Answer

A Series is a one-dimensional labeled array used to store data.

## Important Notes

- One-dimensional

- Has indexes

- Similar to a column

## Common Mistakes

- Confusing Series with DataFrame.

## Quick Revision Sheet

### pd.Series([1,2,3])

## DataFrame

## Definition

A DataFrame is a two-dimensional table.

It is the most important Pandas data structure.

## Why It Is Used

Most datasets are stored as tables.

## Easy Example

```py
import pandas as pddata = { "Name":["Kamraan","Ali"], "Age":[24,22]}df = pd.DataFrame(data)print(df)
```

### Output:

### Name Age0 Kamraan 241 Ali 22

## How It Works

### pd.DataFrame(data)

## Important Interview Questions

- What is a DataFrame?

- Difference between Series and DataFrame?

## Short Interview Answer

A DataFrame is a two-dimensional table consisting of rows and columns.

## Important Notes

- Most used Pandas structure.

- Similar to Excel tables.

- Can contain multiple columns.

## Common Mistakes

- Confusing rows and columns.

## Quick Revision Sheet

### pd.DataFrame(data)

## Reading Data

## Definition

Reading data means loading datasets into Pandas.

## Why It Is Used

ML models need data before training.

## Easy Example

```py
import pandas as pddf = pd.read_csv("data.csv")
```

## How It Works

### CSV File:

### pd.read_csv()

### Excel File:

### pd.read_excel()

### JSON File:

### pd.read_json()

## Important Interview Questions

- How do you read a CSV file?

- How do you load data into Pandas?

## Short Interview Answer

Pandas provides functions like read_csv(), read_excel(), and read_json() to load datasets.

## Important Notes

- read_csv() is most common.

- Returns a DataFrame.

## Common Mistakes

- Wrong file path.

- Wrong delimiter.

## Quick Revision Sheet

### pd.read_csv()

## Viewing Data

## Definition

Viewing data helps understand dataset structure.

## Why It Is Used

Before analysis, we inspect the dataset.

## Easy Example

### df.head()

## How It Works

### First 5 Rows

### df.head()

### Last 5 Rows

### df.tail()

### Dataset Information

### df.info()

### Statistics

### df.describe()

## Important Interview Questions

- What does head() do?

- Difference between info() and describe()?

## Short Interview Answer

head() shows initial rows, info() displays structure, and describe() provides statistical summaries.

## Important Notes

- Used for exploration.

- Frequently asked in interviews.

## Common Mistakes

- Not checking dataset before analysis.

## Quick Revision Sheet

### df.head()df.tail()df.info()df.describe()

## Selecting Columns

## Definition

Selecting columns retrieves specific data.

## Why It Is Used

Often only a few columns are needed.

## Easy Example

### df["Name"]

### Output:

### Kamraan1 Ali

## How It Works

### Single Column:

### df["Name"]

### Multiple Columns:

### df[["Name","Age"]]

## Important Interview Questions

- How do you select a column?

- How do you select multiple columns?

## Short Interview Answer

Columns can be selected using square brackets.

## Important Notes

- Single brackets → one column.

- Double brackets → multiple columns.

## Common Mistakes

- Forgetting double brackets for multiple columns.

## Quick Revision Sheet

### df["Name"]df[["Name","Age"]]

## Filtering Data

## Definition

Filtering selects rows that meet a condition.

## Why It Is Used

Used to analyze specific records.

## Easy Example

### df[df["Age"] > 23]

### Output:

### Name AgeKamraan 24

## How It Works

### df[condition]

### Example:

### df[df["Salary"] > 50000]

## Important Interview Questions

- What is filtering?

- How do you filter rows?

## Short Interview Answer

Filtering retrieves rows that satisfy a specified condition.

## Important Notes

- Similar to SQL WHERE.

- Very common in ML preprocessing.

## Common Mistakes

- Using assignment = instead of comparison ==.

## Quick Revision Sheet

### df[df["Age"] > 20]

## Sorting Data

## Definition

Sorting arranges data in a specific order.

## Why It Is Used

Helps analyze trends and rankings.

## Easy Example

### df.sort_values("Age")

## How It Works

### Ascending:

### df.sort_values("Age")

### Descending:

### df.sort_values("Age", ascending=False)

## Important Interview Questions

- How do you sort data?

- What does ascending=False do?

## Short Interview Answer

sort_values() is used to arrange rows based on column values.

## Important Notes

- Ascending is default.

- Descending uses ascending=False.

## Common Mistakes

- Sorting wrong columns.

## Quick Revision Sheet

### df.sort_values("Age")

## GroupBy

## Definition

GroupBy groups similar records together and performs calculations.

## Why It Is Used

Useful for summarizing data.

## Easy Example

### df.groupby("Department")["Salary"].mean()

## How It Works

Group records.

Apply aggregation.

### Example:

### df.groupby("City")["Sales"].sum()

## Important Interview Questions

- What is GroupBy?

- Why is GroupBy useful?

## Short Interview Answer

GroupBy groups records and performs operations like sum, average, and count.

## Important Notes

- Frequently used in analytics.

- Similar to SQL GROUP BY.

## Common Mistakes

- Forgetting aggregation function.

## Quick Revision Sheet

### groupby()mean()sum()count()

## Missing Values

## Definition

Missing values are empty or unavailable data.

## Why It Is Used

Real-world datasets often contain missing information.

## Easy Example

### Name AgeAli 24Sara NaN

## How It Works

### Check Missing Values:

### df.isnull()

### Count Missing Values:

### df.isnull().sum()

### Remove Missing Values:

### df.dropna()

### Fill Missing Values:

### df.fillna(0)

## Important Interview Questions

- What are missing values?

- How do you handle missing values?

## Short Interview Answer

Missing values represent unavailable data and can be removed using dropna() or filled using fillna().

## Important Notes

- Very common in ML.

- Missing values affect model performance.

## Common Mistakes

- Ignoring missing values.

- Filling with incorrect values.

## Quick Revision Sheet

### isnull()dropna()fillna()

## Difference Between NumPy and Pandas

### Interview Answer

NumPy is mainly used for numerical operations, while Pandas is used for data manipulation and analysis.

## Frequently Asked Interview Questions

## Q1. What is the difference between Series and DataFrame?

### Answer

## Q2. How do you read a CSV file?

### Answer

### pd.read_csv("file.csv")

## Q3. What is GroupBy?

### Answer

GroupBy groups similar records and performs aggregate operations such as sum, average, and count.

## Q4. How do you handle missing values?

### Answer

### df.dropna()

### or

### df.fillna(value)

## Q5. Difference between Pandas and NumPy?

### Answer

NumPy is for numerical computation, while Pandas is for data analysis and manipulation.

## Chapter 1.9 Quick Revision Sheet

## Import

```py
import pandas as pd
```

## Series

### pd.Series()

## DataFrame

### pd.DataFrame()

## Read Data

### pd.read_csv()

## View Data

### df.head()df.info()df.describe()

## Filter Data

### df[df["Age"] > 20]

## Sort Data

### df.sort_values()

## Group Data

### df.groupby()

## Missing Values

### df.isnull()df.dropna()df.fillna()

## Ultimate Interview Cheat Sheet

Pandas = Data Analysis LibrarySeries:1D Data StructureDataFrame:2D TableRead Data:pd.read_csv()View Data:head()tail()info()describe()Filter:df[df["Age"] > 20]Sort:sort_values()Group:groupby()Missing Values:isnull()dropna()fillna()Most Important Pandas Object:DataFrame

## Top Interview Questions from Chapter 1.9

- What is Pandas?

- What is a Series?

- What is a DataFrame?

- How do you load a CSV file?

- What does head() do?

- What does describe() do?

- How do you filter rows?

- What is GroupBy?

- How do you handle missing values?

- Difference between NumPy and Pandas?

### Model Answer

### What is a DataFrame?

A DataFrame is a two-dimensional tabular data structure in Pandas consisting of rows and columns. It is the most commonly used data structure for data analysis and machine learning preprocessing.

## Part 1 Completed ✅

### You now know the Python topics most commonly asked in AI/ML internship interviews:

- Python Fundamentals

- Data Structures

- Functions

- OOP

- Advanced Python

- File Handling

- Exception Handling

- NumPy

- Pandas

