---
lesson_id: MACHINE-LEARNING-FOUNDATIONS-CH01-L02
title: "Understanding Datasets"
chapter_id: MACHINE-LEARNING-FOUNDATIONS-CH01
course_id: MACHINE-LEARNING-FOUNDATIONS
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "machine-learning-foundations"
original_slug: "chapter-2-understanding-datasets"
---

**Summary.** Imagine you are preparing for an important exam. Would you study from one page of notes, or from an entire textbook filled with examples and practice questions? Most people would choose the textbook because it contains much more information. Machine Learning…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what a dataset is.
- Identify rows, columns, records, features, and labels.
- Differentiate between features and target variables.
- Understand structured, semi-structured, and unstructured data.
- Learn why data quality is critical in Machine Learning.
- Understand training, validation, and testing datasets.
- Learn how CSV files are used in Machine Learning.
- Recognize common dataset problems such as missing values and duplicates.
- Load and inspect datasets using Python and Pandas.
- Prepare for later chapters on model training.

---

# Understanding Datasets

## Learning Objectives

## Introduction

Imagine you are preparing for an important exam.

Would you study from one page of notes, or from an entire textbook filled with examples and practice questions?

Most people would choose the textbook because it contains much more information.

Machine Learning works in a similar way.

A Machine Learning model cannot learn without examples. Those examples are stored in a dataset.

In fact, you can think of a dataset as the textbook from which the machine studies.

No matter how powerful a Machine Learning algorithm is, it cannot produce good results if the dataset is poor.

This is why people often say:

A Machine Learning model is only as good as the data it learns from.

In this chapter, we will explore datasets in detail because they form the foundation of every Machine Learning project.

## What is a Dataset?

A dataset is a collection of related information organized in a way that computers can understand and process.

In Machine Learning, a dataset contains many examples that help the model learn patterns.

Each example usually represents one observation, one event, one customer, one product, one image, or one transaction.

Think of a dataset as a digital spreadsheet.

For example, a school may maintain information about students.

This table is a dataset.

The Machine Learning model studies this information to discover relationships.

## Real-World Analogy

Imagine a teacher who wants to predict whether students will pass an exam.

### The teacher looks at previous students' records:

- Attendance

- Homework

- Study hours

- Final marks

These past records help the teacher estimate how future students might perform.

Machine Learning uses datasets in exactly the same way.

Instead of a teacher studying student records, a computer studies datasets.

## Components of a Dataset

A dataset is made up of several important parts.

Understanding these terms will make the rest of Machine Learning much easier.

## Rows

A row represents one complete observation.

Each row contains all the information about one item.

### Example:

This entire line is one row.

### Rows are also called:

- Observations

- Examples

- Instances

- Samples

These words often mean the same thing.

## Columns

A column represents one property of the data.

Each column describes one characteristic.

### Example:

### Columns include:

- Student

- Age

- Hours

- Marks

Each column stores one type of information.

## Visual Diagram

Dataset+------------------------------------------------+| Student | Age | Hours Studied | Marks |+------------------------------------------------+| Ali | 18 | 2 | 45 | ← Row| Sara | 19 | 5 | 78 || Ahmed | 18 | 6 | 85 |+------------------------------------------------+Columns│├── Student├── Age├── Hours Studied└── Marks

## Records

A record means the same thing as a row.

### For example,

This complete entry is one record.

## Features

A feature is an input variable used by the Machine Learning model.

Features help the model make predictions.

Suppose we want to predict student marks.

### Possible features are:

- Study hours

- Attendance

- Age

- Previous grades

These are the inputs.

## Labels

A label is the correct answer that the model tries to learn.

### It is also called the:

- Target

- Target variable

- Output variable

- Dependent variable

### Example:

### Here,

### Feature:

### Hours Studied

### Label:

### Marks

## Visual Understanding

Hours StudiedAttendanceHomeworkPrevious Marks │ │ ▼Machine Learning Model │ ▼Final Marks

Everything above the model is called a feature.

Everything below is called the label.

## Feature vs Label

## Multiple Features Example

Suppose we want to predict house prices.

### Features:

- Size

- Bedrooms

- Age

### Label:

- Price

The model studies how these features affect the house price.

## Structured Data

Structured data follows a fixed format.

It is organized into rows and columns.

### Examples include:

- Excel files

- CSV files

- SQL databases

- Banking records

- Student records

### Example:

Structured data is the easiest type of data for Machine Learning.

## Semi-Structured Data

Semi-structured data does not follow a strict table format but still contains organization.

### Examples include:

- JSON

- XML

- HTML

### Example JSON:

```py
{ "name": "Ali", "age": 21, "marks": 88}
```

## Unstructured Data

Unstructured data has no predefined format.

### Examples include:

- Images

- Videos

- Audio recordings

- Emails

- Social media posts

- Medical scans

- PDFs

Most of the world's data is unstructured.

Modern AI models are designed to work with this type of data.

## Comparison Table

## What is a CSV File?

### CSV stands for:

### Comma-Separated Values

A CSV file stores tabular data using commas.

### Example:

### Name,Age,MarksAli,18,45Sara,19,78Ahmed,20,90

### CSV files are widely used because they are:

- Simple

- Lightweight

- Easy to read

- Supported by almost every programming language

Many Machine Learning datasets are shared in CSV format.

## Real Public Datasets

Machine Learning researchers often use publicly available datasets.

### Some famous datasets include:

These datasets are widely used for learning and experimentation.

## Dataset Quality

Imagine trying to learn mathematics from a book full of spelling mistakes, missing pages, and incorrect answers.

### Would you become a good mathematician?

Probably not.

Machine Learning models face the same problem.

Bad data leads to bad models.

### This idea is commonly summarized as:

Garbage In, Garbage Out (GIGO).

If poor-quality data is used for training, the model will learn poor patterns and make poor predictions.

## Common Data Quality Problems

## Missing Values

Sometimes information is unavailable.

### Example:

Sara's age is missing.

## Duplicate Records

Sometimes the same record appears more than once.

Duplicates can bias the learning process and should usually be removed.

## Incorrect Data

A negative age is clearly incorrect and must be corrected or removed.

## Inconsistent Data

Although these values represent the same category, they are written differently.

They should be standardized before training.

## Dataset Splitting

A Machine Learning model should not be tested on the same data it learned from.

Instead, the dataset is divided into different parts.

## Training Dataset

Used to teach the model.

Usually the largest portion of the data.

### Typical size:

### 70%–80%

## Validation Dataset

Used during model development.

Helps compare different models and tune settings.

### Typical size:

### 10%–15%

## Testing Dataset

Used only after training is complete.

Provides an unbiased estimate of how well the model performs on unseen data.

### Typical size:

### 10%–20%

## Visual Diagram

Entire Dataset+--------------------------------+ │ ▼+-------------------------------+Training Data 70%Validation Data 15%Testing Data 15%+-------------------------------+

## Why Split the Dataset?

Suppose a student memorizes every question in a practice book.

If you ask the same questions during the exam, the student scores 100%.

But if you ask completely new questions, the student struggles.

This student has memorized rather than learned.

Machine Learning models can behave the same way.

Testing on new data tells us whether the model has truly learned.

## Python Example: Creating a Dataset

```py
import pandas as pdstudents = { "Name": ["Ali", "Sara", "Ahmed", "Fatima"], "Hours": [2, 5, 6, 3], "Marks": [45, 78, 85, 58]}df = pd.DataFrame(students)print(df)
```

### Expected Output

### Name Hours Marks0 Ali 2 451 Sara 5 782 Ahmed 6 853 Fatima 3 58

## Line-by-Line Explanation

```py
import pandas as pd
```

Imports the Pandas library.

### students = {

Creates a Python dictionary that will hold our data.

### "Name": ["Ali", "Sara", "Ahmed", "Fatima"]

Creates the Name column.

### "Hours": [2,5,6,3]

Creates the Hours feature.

### "Marks": [45,78,85,58]

Creates the Marks column, which could serve as the label in a prediction task.

### df = pd.DataFrame(students)

Converts the dictionary into a Pandas DataFrame.

```py
print(df)
```

Displays the dataset.

## Python Example: Loading a CSV File

```py
import pandas as pddf = pd.read_csv("students.csv")print(df.head())
```

### Explanation

read_csv() reads a CSV file and converts it into a DataFrame.

head() displays the first five rows of the dataset.

This is often the first step when working on a Machine Learning project.

## Mini Exercises

- Identify the features and label in a house price dataset.

- Create a dataset with five students using Pandas.

- Find two examples of structured and two examples of unstructured data.

- Explain why missing values can reduce model performance.

- Draw the dataset splitting diagram from memory.

## Common Beginner Mistakes

- Confusing rows with columns.

- Treating the label as a feature.

- Ignoring missing values.

- Training on poor-quality data.

- Forgetting to remove duplicate records.

- Testing the model on the same data used for training.

- Assuming more data always means better data.

## Best Practices

- Always inspect your dataset before training.

- Check for missing, duplicate, and inconsistent values.

- Keep features and labels clearly separated.

- Store datasets in CSV or other well-structured formats when possible.

- Split the dataset into training, validation, and testing sets before building models.

- Document the source and meaning of each feature.

## Interview Questions

- What is a dataset?

- What is the difference between a row and a column?

- What is a feature?

- What is a label or target variable?

- What is structured data?

- Give examples of unstructured data.

- Why are CSV files commonly used in Machine Learning?

- What are missing values?

- Why do we split datasets into training, validation, and testing sets?

- What does the phrase "Garbage In, Garbage Out" mean in Machine Learning?

## Quick Quiz

### A dataset is primarily a collection of:

### A. Computer programs

### B. Related data examples

### C. Machine Learning models

### D. Python libraries

### Answer: B

### Which of the following is usually the target variable in a house price prediction model?

### A. Number of bedrooms

### B. House size

### C. House price

### D. House address

### Answer: C

### Which type of data is organized into rows and columns?

### A. Structured data

### B. Unstructured data

### C. Audio data

### D. Video data

### Answer: A

### What does CSV stand for?

### A. Computer Storage Value

### B. Comma-Separated Values

### C. Common Structured Variables

### D. Column Sorted Values

### Answer: B

### Which dataset split is used to estimate a model's performance on unseen data?

### A. Training set

### B. Validation set

### C. Testing set

### D. Feature set

### Answer: C

## Chapter Summary

In this chapter, you learned that datasets are the foundation of every Machine Learning project. You explored the structure of a dataset by understanding rows, columns, records, features, labels, and target variables. You also learned the differences between structured, semi-structured, and unstructured data, along with the importance of maintaining high-quality datasets by handling missing values, duplicates, and inconsistent entries.

Additionally, you discovered why datasets are divided into training, validation, and testing sets and how CSV files are commonly used to store and exchange Machine Learning data. Finally, you created and loaded datasets using Pandas, taking your first practical steps toward working with real-world Machine Learning data.

You will explore the concepts of training, model parameters, epochs, batches, loss functions, optimization, underfitting, and overfitting, building the knowledge needed to understand how Machine Learning models are created.

## Key Takeaways (recorded)

- In the next chapter, we will use these datasets to answer an important question:
- How does a machine actually learn from data?

