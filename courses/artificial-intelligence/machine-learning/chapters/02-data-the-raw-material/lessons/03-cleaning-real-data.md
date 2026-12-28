---
lesson_id: MACHINE-LEARNING-CH02-L03
title: "Cleaning Real Data"
chapter_id: MACHINE-LEARNING-CH02
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 35
order: 3
tags: "data-cleaning,missing-values,duplicates,outliers,pandas"
---

# Cleaning Real Data

## Why this matters

A spreadsheet can look tidy and still contain problems. A price may be stored as text, a date may use two different formats, a product may be written three different ways, or a measurement may be impossible. If you feed such data into a model without checking it, the model may learn from mistakes rather than from the real pattern.

Think of preparing ingredients before cooking. You check that the ingredients are fresh, remove packaging, measure them correctly and keep the kitchen clean. You do not quietly replace an unknown ingredient with something random and hope the meal turns out well.

**Data cleaning** is the careful process of finding and dealing with data-quality problems so that the information is usable for a defined purpose. Cleaning does not mean making every row look perfect, and it does not mean deleting every unusual value. Every change needs a reason.

## Learning objectives

By the end of this lesson, you should be able to:

- Describe a repeatable process for inspecting and cleaning a table.
- Detect missing values, duplicates, inconsistent categories and invalid measurements.
- Choose a suitable treatment for missing information instead of filling every blank with zero.
- Distinguish an impossible value from an unusual but potentially real value.
- Keep an audit trail of removed, corrected or retained records.
- Use pandas to perform a small, documented cleaning exercise.

## Prerequisites

Lessons 1 and 2: What Data Looks Like; Features and Labels. You should know the table's grain and be able to identify candidate feature columns and a target.

## Start with a question, not a delete button

Before changing a dataset, write down what the table is supposed to represent and what you need it for. The same value can be valid in one context and invalid in another.

For example, a temperature of -5°C is impossible for a warm indoor office if the column records a correctly functioning room sensor, but it is perfectly possible for an outdoor winter measurement. A quantity of -2 products sold is usually invalid, but a negative quantity might be legitimate in a table where returns are recorded as negative sales.

You need the data dictionary and the collection context before deciding.

## A repeatable cleaning workflow

Use a sequence rather than making random edits:

1. **Keep the original.** Save a read-only copy of the raw file. Never overwrite the only source.
2. **Understand the table.** Confirm the grain, column meanings, units and time period.
3. **Inspect the structure.** Check row count, column names, data types, value ranges and category frequencies.
4. **Measure missingness.** Count missing values by column and by important group.
5. **Check duplicates.** Find exact repeated rows and repeated business identifiers.
6. **Validate rules.** Check allowed categories, units, dates and logical relationships.
7. **Choose treatments.** Correct, retain, flag, impute or remove values only with a documented reason.
8. **Re-check the result.** Confirm the cleaned data satisfies the rules and record every important change.

![A practical data-cleaning workflow from preserving raw data to validation and documentation.](./03-data-cleaning-workflow.svg)

The order may change for a particular project, but preserving the original data and recording your decisions should never be skipped.

## Missing values: a blank is a question

A **missing value** is information that is absent or was not recorded. A blank cell does not explain why the information is missing.

Imagine a form with an empty field for a person's middle name. The person may not have a middle name, may have skipped the question, or the entry may have been lost. Those situations are different.

Common causes include:

- The person did not answer a question.
- A sensor failed to record a measurement.
- The field was not applicable to that record.
- Data was lost during export or joining tables.
- The value is expected later but has not happened yet.

Do not automatically replace missing values with zero. A missing age does not mean the person is zero years old. A missing temperature does not mean zero degrees.

### Common ways to handle missing information

| Treatment | When it may be appropriate | Risk to consider |
|---|---|---|
| Keep it missing | The missingness itself may be informative, or the tool can handle it | Some algorithms cannot accept missing values |
| Remove a row | Very few rows are affected and removal is defensible | You may remove an important group or bias the data |
| Remove a column | The column is mostly missing and not useful or recoverable | You may discard an important signal |
| Fill with a known value | A valid business rule supplies the value | The chosen value may be wrong for some records |
| Fill with a summary such as the median | A numerical feature needs a simple replacement | A summary hides uncertainty and can distort the distribution |
| Add a missingness flag | The fact that a value is missing may carry information | The flag does not recover the missing measurement |

For a numerical measurement with skewed values or extreme observations, the median is often less affected by extremes than the mean. For a category, a separate value such as Unknown may be more honest than pretending the missing category was the most common one.

These are options, not automatic rules. Ask why the value is missing and whether the treatment makes sense for the task.

A missing target label is different from a missing feature. If the answer the model must learn is unknown, do not invent it. Such a row may be unsuitable for supervised training until the target can be verified, although it may still be useful for other analysis.

## Duplicates: decide what makes a record unique

A **duplicate** is a repeated record that conflicts with the intended identity of the table. Two rows with the same customer ID are not necessarily duplicates if one customer can place many orders.

Check two kinds of repetition:

- **Exact duplicates:** every relevant field is repeated.
- **Key duplicates:** the field or combination of fields that should identify one record appears more than once.

Suppose the table grain is one order line. The order-line ID should identify exactly one row. If the same order-line record appears twice because a file was appended twice, it should usually be removed after confirming the repeated rows are truly the same event.

But do not delete one of two records merely because they have the same name and date. Two customers can share a name, and two separate transactions can happen at the same time.

## Inconsistent categories and formats

The following values may all refer to the same product category:

- Notebook
- notebook
- Notebook followed by a space
- NOTEBOOK

A computer may treat them as different text values. You can standardise harmless differences such as leading spaces and letter case, but do not merge categories that have genuinely different meanings.

Other common inconsistencies include:

- Dates written as 12/03/2026 and 2026-03-12.
- Distances recorded in metres in some rows and kilometres in others.
- Prices stored as ₹500, 500.00 and the text “five hundred”.
- City names typed with spelling variations.
- Yes/No values mixed with Y/N, True/False and 1/0.

Standardisation should follow a documented rule. For example, convert all distances to kilometres after confirming the original units. Never guess a unit from the size of a number alone.

## Invalid values and unusual values

An **invalid value** violates a known rule. An **outlier** is a value that is unusually far from the others. An outlier is not automatically invalid.

Examples:

- A product quantity of -4 may violate a rule that only completed sales are recorded.
- A person recorded as 250 years old is probably a data-entry error.
- A house price far above the rest may be a legitimate luxury property.
- A temperature spike may represent a real event or a faulty sensor.

Use context, source records and domain rules to investigate unusual values. If you cannot verify a correction, mark the value as questionable or leave it unchanged with an explanation. Do not replace an outlier simply because it makes a chart look untidy.

## A worked example: inspect a messy shop table

Suppose a shop exports the following table. Each row is intended to represent one order line.

| Line ID | Product | Quantity | Unit price (₹) |
|---|---|---:|---:|
| L-01 | Notebook | 2 | 45 |
| L-02 | Pen | 3 | blank |
| L-02 | Pen | 3 | blank |
| L-03 | Folder | 0 | 30 |
| L-04 | Folder | -1 | 25 |
| L-05 | notebook  | 1 | 45 |

A careful review finds:

- L-02 is an exact repeated order-line record.
- The product value in L-05 contains extra spaces and different letter case.
- The unit price for L-02 is missing.
- A zero or negative quantity is invalid if this file records completed sales only. If it includes stock adjustments or returns, the rule must be reconsidered.

A defensible first cleaning pass would remove one verified repeated L-02 row, standardise the product text, and flag L-03 and L-04 for review. The missing price should remain missing until you know whether it can be recovered from a reliable product catalogue or treated using a justified imputation method.

The decision log might look like this:

| Record | Issue | Action | Reason |
|---|---|---|---|
| L-02 repeated row | Exact duplicate | Keep one copy and log removal | One row per order line |
| L-05 | Extra spaces and case difference | Standardise to Notebook | Same documented product category |
| L-02 price | Missing | Leave missing pending review | No verified replacement supplied |
| L-03 | Quantity is zero | Flag for review | Completed sales require quantity greater than zero |
| L-04 | Negative quantity | Flag for review | Returns are not part of this export's stated purpose |

Notice that the cleaning decision does not pretend to know the missing price. It also does not silently delete the two unusual quantities.

## Use pandas to inspect and clean

The pandas library provides tools for reading, inspecting and changing tables. Install it in your Python environment if it is not already available:

~~~bash
python -m pip install pandas
~~~

The following program is complete and creates the example table directly, so you can run it without downloading a file:

~~~python
import pandas as pd

raw = pd.DataFrame({
    "line_id": ["L-01", "L-02", "L-02", "L-03", "L-04", "L-05"],
    "product": ["Notebook", "Pen", "Pen", "Folder", "Folder", " notebook  "],
    "quantity": [2, 3, 3, 0, -1, 1],
    "unit_price": [45, None, None, 30, 25, 45],
})

print("Shape:", raw.shape)
print("\nColumn types:")
print(raw.dtypes)
print("\nMissing values:")
print(raw.isna().sum())
print("\nExact duplicate rows:")
print(raw.duplicated().sum())

# Work on a copy; preserve raw for audit and comparison.
clean = raw.copy()

# Standardise text values without changing the original table.
clean["product"] = clean["product"].str.strip().str.title()

# Convert numeric columns safely. Unreadable values become missing
# so that they can be investigated rather than silently ignored.
clean["quantity"] = pd.to_numeric(clean["quantity"], errors="coerce")
clean["unit_price"] = pd.to_numeric(clean["unit_price"], errors="coerce")

# Keep the first copy of each order-line ID and report repeated IDs.
duplicate_key = clean.duplicated(subset=["line_id"], keep="first")
duplicate_rows = clean.loc[duplicate_key].copy()
clean = clean.loc[~duplicate_key].copy()

# Flag rows that violate the stated completed-sales rule.
invalid_quantity = clean["quantity"].isna() | clean["quantity"].le(0)
rows_for_review = clean.loc[invalid_quantity].copy()
candidate_sales = clean.loc[~invalid_quantity].copy()

print("\nRepeated order-line records:")
print(duplicate_rows)

print("\nRows needing quantity review:")
print(rows_for_review)

print("\nCandidate sales after documented checks:")
print(candidate_sales)

print("\nStill-missing values in candidate sales:")
print(candidate_sales.isna().sum())
~~~

The program keeps the original table in raw. It creates a separate working copy, normalises product names, detects repeated order-line IDs, and separates records that violate the stated quantity rule.

It deliberately leaves the missing unit price unresolved. That is a useful result: the program has identified a problem without inventing a value. A later project step can decide whether to recover the value from a source record, use a training-only imputation rule, or exclude the row with a documented reason.

## Why cleaning must be repeatable

A good cleaning process can be explained and repeated. If you change the same file tomorrow, the same documented rules should produce the same result unless the source data has changed.

Keep:

- The original file or a reliable source reference.
- The code or spreadsheet steps used for cleaning.
- A list of rows removed and the reason for each removal.
- The rules used to correct categories, dates and units.
- The number of missing values before and after each step.
- The date and version of the cleaned dataset.

This record is sometimes called a **data-cleaning log** or an **audit trail**. It helps another person understand how the final table was produced.

Also protect sensitive data. Do not copy personal names, addresses, medical details or account identifiers into public examples or repositories. Use synthetic or properly de-identified data for learning exercises.

## Important: cleaning before or after splitting?

Some cleaning decisions are based only on a fixed rule, such as correcting a documented unit conversion. Other decisions learn something from the data, such as calculating the average value used to fill missing measurements.

For a fair model evaluation, a learned cleaning value must be calculated from the training data only. If you calculate a median using the full dataset before separating the test set, information from the test examples has influenced the preparation process.

The next lesson explains how to make the train, validation and test sets. The practical principle is worth remembering now: keep the final evaluation data out of every step that learns values or choices from examples.

## Practical exercise

A library has exported this table. One row should represent one book loan.

| Loan ID | Book category | Days borrowed | Fine (₹) |
|---|---|---:|---:|
| B-101 | History | 7 | 0 |
| B-102 | science | 14 | 10 |
| B-102 | science | 14 | 10 |
| B-103 | Fiction | blank | 0 |
| B-104 | Fiction | -5 | 5 |
| B-105 | History | 400 | 20 |

Complete the following:

1. Identify the likely duplicate.
2. Identify the category value that should be standardised.
3. Explain why a blank number of days should not automatically become zero.
4. Is -5 days valid under the stated table meaning? What would you do?
5. Is 400 days definitely an error? What information would help you decide?
6. Write a one-line cleaning-log entry for one decision you make.
7. Name one issue that should be resolved by checking the original library system rather than guessing.

### Answer guidance

1. One copy of B-102 is an exact repeated loan record if Loan ID is defined as unique.
2. science can be standardised to Science if category names are intended to be case-insensitive.
3. A blank means the value was not recorded; zero would mean the loan lasted no days.
4. Negative days are invalid for a completed loan duration. Flag the record and check the source rather than silently changing it.
5. Not necessarily. It could be a very overdue loan, a date-calculation error or an active loan measured so far. Check whether the duration is completed or current and inspect the original dates.
6. Example: “B-102 duplicate: removed one repeated row after confirming Loan ID is unique.”
7. Check the original start and return dates for B-104 or B-105; the correct duration cannot be safely guessed from the summary alone.

## Common mistakes

- **Replacing every blank with zero.** Missing and zero have different meanings.
- **Deleting every repeated identifier.** Decide the table grain and unique key first.
- **Removing all outliers.** An unusual value may be a real and important case.
- **Correcting values from guesswork.** Use a source record or documented business rule.
- **Cleaning the only copy.** Preserve the raw source and work on a copy.
- **Ignoring the target column.** Missing or inconsistent labels can make supervised training unreliable.
- **Computing learned replacements using all data.** Keep validation and test information out of fitted preprocessing steps.

## Summary

Data cleaning is a documented process of inspecting and addressing missing values, duplicates, inconsistent formats, invalid values and other quality problems. The right action depends on what one row represents, what the column means and how the data was collected.

Preserve the original file, inspect before changing, and record every important decision. Do not invent missing values or remove unusual records without evidence. Some cleaning steps learn statistics from the examples; those steps must be fitted using training data only.

## Key terminology

- **Data cleaning:** Finding and responsibly handling data-quality problems.
- **Missing value:** Information that is absent or not recorded.
- **Duplicate:** A repeated record that violates the table's intended identity rules.
- **Data validation:** Checking values against known rules and constraints.
- **Standardisation:** Converting values into a consistent format or representation.
- **Outlier:** A value unusually far from many other values.
- **Imputation:** Replacing missing values using a defined method.
- **Data-cleaning log / audit trail:** A record of changes and the reasons for them.
- **Raw data:** The source information before cleaning or transformation.
- **Invalid value:** A value that violates a known rule for the data.

## Knowledge assessment

1. What is data cleaning, and why should it be tied to the purpose of the dataset?
2. Give two reasons why a value might be missing.
3. Why is replacing every missing value with zero usually unsafe?
4. How do exact duplicates differ from repeated identifiers?
5. Why is an outlier not automatically a mistake?
6. What should you do when a value violates a known rule but its correct replacement is unknown?
7. Why should you preserve the raw data?
8. Why must a median used for model preprocessing be learned from training data only?

## Further reading

- pandas, [Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- pandas, [Duplicate labels](https://pandas.pydata.org/docs/user_guide/duplicates.html)
- scikit-learn, [Imputation of missing values](https://scikit-learn.org/stable/modules/impute.html)
- scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
