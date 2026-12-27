---
lesson_id: PYTHON-ENGINEERING-CH03-L09
title: "Data Cleaning & Missing Values"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "python-mastery"
original_slug: "chapter-33-data-cleaning-missing-values"
---

**Summary.** In real-world data analysis, datasets are rarely perfect. Data often contains errors, inconsistencies, duplicates, and missing values. The process of identifying and fixing these problems is called data cleaning.
**Prerequisites.** None recorded.

---

# Data Cleaning & Missing Values

## Concept Explanation

In real-world data analysis, datasets are rarely perfect. Data often contains errors, inconsistencies, duplicates, and missing values. The process of identifying and fixing these problems is called data cleaning.

Data cleaning is one of the most important steps in data analysis because poor-quality data can lead to incorrect insights and misleading results.

### Common data problems include:

### Missing valuesDuplicate recordsIncorrect formatsOutliersInconsistent data

Analysts typically spend 60–80% of their time cleaning data before performing analysis.

## Types of Data Issues

Real datasets often contain several types of issues.

### Missing Data

Some fields may not contain values.

### Example:

### Name Age SalaryAli 25 5000Sara NaN 6000John 28 NaN

### Duplicate Data

The same record appears multiple times.

### Example:

### Ali 25Ali 25Ali 25

### Incorrect Data Types

### Example:

### Age column stored as string instead of integer

### Outliers

Values that are extremely different from other observations.

### Example:

### Salary: 5000, 5200, 5100, 100000

## Loading Data

### Example dataset:

```py
import pandas as pddf = pd.read_csv("data.csv")
```

### View data:

### df.head()

### Check structure:

### df.info()

These steps help understand the dataset before cleaning.

## Identifying Missing Values

### Check missing values:

### df.isnull()

### Count missing values:

### df.isnull().sum()

### Example output:

### Name 0Age 2Salary 1

This shows which columns contain missing values.

## Handling Missing Values

There are several strategies for handling missing data.

### Removing Missing Rows

### df.dropna()

This removes rows containing missing values.

### Removing Missing Columns

### df.dropna(axis=1)

This removes columns containing missing values.

### Filling Missing Values

Replace missing values with a constant.

### df.fillna(0)

### Filling with Mean Value

### df["Age"].fillna(df["Age"].mean())

This replaces missing values with the column average.

### Forward Fill

### df.fillna(method="ffill")

Copies the previous value.

### Backward Fill

### df.fillna(method="bfill")

Copies the next value.

## Removing Duplicate Records

### Duplicate rows can be removed using:

### df.drop_duplicates()

### Check duplicates:

### df.duplicated()

Duplicates can distort analysis results, so removing them is important.

## Fixing Data Types

Sometimes data is stored in incorrect formats.

### Example:

### df["Age"].astype(int)

### Convert to datetime:

### df["Date"] = pd.to_datetime(df["Date"])

Correct data types improve analysis accuracy.

## Handling Outliers

Outliers are extreme values that can distort analysis.

### Example:

### Salary: 5000, 5200, 5100, 100000

### Detect outliers:

### df.describe()

### Remove outliers using filtering:

### df[df["Salary"] < 20000]

## Renaming Columns

Columns may need clearer names.

### Example:

```py
df.rename(columns={"sal":"Salary"})
```

## Standardizing Data

Data may contain inconsistent formats.

### Example:

### USAU.S.AUnited States

### Standardization:

### df["Country"].replace("U.S.A","USA")

This improves data consistency.

## Handling String Data

### Convert text to lowercase:

### df["Name"].str.lower()

### Remove extra spaces:

### df["Name"].str.strip()

String cleaning is important in many datasets.

## Real-World Data Cleaning Workflow

### Typical data cleaning steps include:

Load datasetInspect dataIdentify missing valuesFix data typesRemove duplicatesHandle outliersStandardize valuesValidate results

This workflow prepares data for analysis.

## Real-World Example

### Example dataset:

```py
data = { "Name":["Ali","Sara","Ali","John"], "Age":[25,None,25,30], "Salary":[5000,6000,5000,None]}df = pd.DataFrame(data)
```

### Check missing values:

### df.isnull().sum()

### Fill missing values:

### df["Age"].fillna(df["Age"].mean())

### Remove duplicates:

### df.drop_duplicates()

## Common Mistakes

Deleting too much data.

Dropping rows without considering impact.

Ignoring missing values.

Missing data must always be addressed.

Using incorrect imputation strategies.

Mean replacement may not always be appropriate.

## Interview Questions

### Common interview questions include:

- What is data cleaning?

- Why is missing data important?

- How do you handle missing values?

- What are outliers?

- How do you detect duplicates?

### Example question:

### Why is data cleaning important in data analysis?

### Answer:

Because poor data quality leads to inaccurate insights and incorrect decisions.

## Practice Questions

- Identify missing values in a dataset.

- Replace missing values with column mean.

- Remove duplicate rows.

- Convert a column to datetime format.

- Detect outliers in a dataset.

## Mini Project

## Employee Data Cleaning

### Dataset:

```py
data = { "Name":["Ali","Sara","Ali","John"], "Age":[25,None,25,30], "Salary":[5000,6000,5000,None]}df = pd.DataFrame(data)
```

### Tasks:

### Remove duplicates:

### df.drop_duplicates()

### Fill missing age:

### df["Age"].fillna(df["Age"].mean())

### Fill missing salary:

### df["Salary"].fillna(df["Salary"].median())

## Key Takeaways

Data cleaning is a critical step in the data analysis pipeline.

### Important tasks include:

Handling missing valuesRemoving duplicatesFixing data typesHandling outliersStandardizing data

Clean data ensures accurate analysis, reliable insights, and better decision-making.

## Summary

Data cleaning is the process of identifying and correcting errors or inconsistencies in a dataset before performing analysis. In real-world projects, raw data is often incomplete, inconsistent, or inaccurate, making cleaning an essential step in the data analysis workflow.

Common data issues include missing values, duplicate records, incorrect data types, outliers, and inconsistent formatting. These problems can significantly affect the accuracy of analysis, so they must be handled carefully.

One of the most frequent issues in datasets is missing data, where certain values are not recorded. Pandas provides functions such as isnull() to detect missing values and dropna() or fillna() to handle them. Missing values can be removed, replaced with constants, or filled using statistical measures such as the mean or median of a column.

Another common issue is duplicate records, which occur when the same row appears multiple times in a dataset. These duplicates can be identified using duplicated() and removed using drop_duplicates().

Data cleaning also involves ensuring that data types are correct, such as converting text values to numeric types or dates using functions like astype() and to_datetime().

In addition, analysts must handle outliers, which are extreme values that differ significantly from other data points and may distort analysis results. Outliers can be detected using summary statistics or filtering techniques.

Cleaning also includes standardizing and formatting data, such as removing extra spaces, converting text to lowercase, and ensuring consistent naming conventions.

Because accurate analysis depends on high-quality data, data cleaning is considered one of the most critical stages of the data analysis process, ensuring that insights derived from the data are reliable and meaningful.

