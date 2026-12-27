---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L03
title: "Statistics"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-15-statistics"
---

**Summary.** Statistics is one of the most important topics in AI/ML interviews.
**Prerequisites.** None recorded.

---

# Statistics

Statistics is one of the most important topics in AI/ML interviews.

### Machine Learning models learn patterns from data, and statistics helps us:

- Understand data

- Summarize data

- Detect outliers

- Measure spread

- Analyze distributions

### For internship interviews, the most important statistical concepts are:

- Mean

- Median

- Mode

- Variance

- Standard Deviation

## What is Statistics?

## Definition

Statistics is the science of collecting, analyzing, and interpreting data.

## Why It Is Used

Before training a Machine Learning model, we need to understand the dataset.

### Statistics helps answer questions like:

### What is the average age?How spread out is the data?Are there unusual values?

## Easy Example

### Student Marks:

### 70, 75, 80, 85, 90

Statistics helps summarize this information.

## How It Works

### Raw Data

### ↓

### Statistical Measures

### ↓

### Insights

### ↓

### Machine Learning

## Important Interview Questions

- What is statistics?

- Why is statistics important in ML?

## Short Interview Answer

Statistics helps analyze and summarize data. It forms the foundation of data analysis and machine learning.

## Important Notes

- Used in data preprocessing.

- Used in feature engineering.

- Used in model evaluation.

## Common Mistakes

- Memorizing formulas without understanding meaning.

## Quick Revision Sheet

### Statistics=Understanding Data

## Mean (Average)

## Definition

Mean is the average value of a dataset.

## Why It Is Used

Provides a central value representing the data.

## Easy Example

### Marks:

### 70, 80, 90

### Mean:

### (70 + 80 + 90) / 3= 240 / 3= 80

## How It Works

### Formula:

### Mean=Sum of Values-------------Number of Values

## Important Interview Questions

- What is mean?

- How do you calculate mean?

- What are limitations of mean?

## Short Interview Answer

Mean is the average of all values in a dataset.

## Important Notes

- Most commonly used measure.

- Sensitive to outliers.

## Common Mistakes

- Ignoring extreme values.

## Quick Revision Sheet

### Mean=Sum / Count

## Median

## Definition

Median is the middle value after sorting the data.

## Why It Is Used

Less affected by extreme values.

## Easy Example

### Dataset:

### 10, 20, 30, 40, 50

### Median:

### 30

Because it is the middle value.

### Even Number of Values

### Dataset:

### 10,20,30,40

### Median:

### (20 + 30)/2= 25

## How It Works

- Sort data.

- Find middle value.

## Important Interview Questions

- What is median?

- Why is median preferred for skewed data?

## Short Interview Answer

Median is the middle value in a sorted dataset.

## Important Notes

- Resistant to outliers.

- Useful for skewed distributions.

## Common Mistakes

- Forgetting to sort data first.

## Quick Revision Sheet

### Median=Middle Value

## Mode

## Definition

Mode is the most frequently occurring value.

## Why It Is Used

Identifies the most common observation.

## Easy Example

### Dataset:

### 10,20,20,30,40

### Mode:

### 20

because it appears most often.

## How It Works

Count occurrences.

Choose the value with the highest frequency.

## Important Interview Questions

- What is mode?

- Can a dataset have multiple modes?

## Short Interview Answer

Mode is the value that appears most frequently in a dataset.

## Important Notes

- Useful for categorical data.

- Can have multiple modes.

## Common Mistakes

- Confusing mode with median.

## Quick Revision Sheet

### Mode=Most Frequent Value

## Mean vs Median vs Mode

## Easy Example

### Dataset:

### 10,20,30,40,100

### Mean

### (10+20+30+40+100)/5= 40

### Median

### 30

### Mode

### No Mode

## Important Interview Questions

- Difference between mean, median, and mode?

- Which measure is affected most by outliers?

## Short Interview Answer

Mean is average, median is middle value, and mode is most frequent value.

## Quick Revision Sheet

## Variance

## Definition

Variance measures how spread out the data is.

## Why It Is Used

Helps understand data variability.

## Easy Example

### Dataset A:

### 49,50,51

### Dataset B:

### 10,50,90

Both have similar means.

But Dataset B is more spread out.

Variance captures this difference.

## How It Works

### Low Variance

### Values close together

### High Variance

### Values far apart

### Formula (Interview Level):

### Variance=Average of Squared DifferencesFrom Mean

## Important Interview Questions

- What is variance?

- What does high variance indicate?

## Short Interview Answer

Variance measures the spread of data around the mean.

## Important Notes

- High variance → more spread.

- Low variance → less spread.

## Common Mistakes

- Confusing variance with standard deviation.

## Quick Revision Sheet

### Variance=Spread of Data

## Standard Deviation

## Definition

Standard deviation measures how far values typically lie from the mean.

## Why It Is Used

Easier to interpret than variance.

## Easy Example

### Dataset:

### 50,52,48,51,49

Values stay close to mean.

Standard deviation is small.

### Dataset:

### 10,50,90

Values are far apart.

Standard deviation is large.

## How It Works

### Formula:

### Standard Deviation=√Variance

## Important Interview Questions

- What is standard deviation?

- Why is it preferred over variance?

## Short Interview Answer

Standard deviation measures data spread and is the square root of variance.

## Important Notes

- Easy to interpret.

- Commonly used in data analysis.

## Common Mistakes

- Thinking variance and standard deviation are identical.

## Quick Revision Sheet

### Standard Deviation=√Variance

## Outliers

## Definition

Outliers are unusual values that are very different from the rest of the data.

## Why It Is Used

Outliers can affect model performance.

## Easy Example

### Dataset:

### 20,21,22,23,500

### Here:

### 500

is an outlier.

## How It Works

### Outliers often:

- Increase mean

- Increase variance

- Increase standard deviation

## Important Interview Questions

- What is an outlier?

- Why are outliers important?

## Short Interview Answer

An outlier is a data point significantly different from other observations.

## Important Notes

- Common in real datasets.

- Must be analyzed carefully.

## Common Mistakes

- Removing outliers without investigation.

## Quick Revision Sheet

### Outlier=Unusual Value

## Statistics in Machine Learning

## Example 1: Data Cleaning

### Find:

### Missing ValuesOutliers

## Example 2: Feature Scaling

### Uses:

### MeanStandard Deviation

### Example:

### Z-Score Normalization

## Example 3: Data Understanding

### Analyze:

### Average AgeAverage SalaryAverage Sales

## Frequently Asked Interview Questions

## Q1. What is Mean?

### Answer

Mean is the average value of a dataset.

## Q2. What is Median?

### Answer

Median is the middle value in a sorted dataset.

## Q3. What is Mode?

### Answer

Mode is the most frequently occurring value.

## Q4. What is Variance?

### Answer

Variance measures how spread out the data is around the mean.

## Q5. What is Standard Deviation?

### Answer

Standard deviation is the square root of variance and measures data dispersion.

## Q6. Which is more affected by outliers: Mean or Median?

### Answer

Mean is more affected by outliers.

## Q7. Why is Standard Deviation important in ML?

### Answer

It helps understand variability and is used in feature scaling and anomaly detection.

## Chapter 2.6 Quick Revision Sheet

## Mean

### Average

### Formula:

### Sum / Count

## Median

### Middle Value

## Mode

### Most Frequent Value

## Variance

### Spread of Data

## Standard Deviation

### √Variance

## Outlier

### Unusual Data Point

## Ultimate Interview Cheat Sheet

Mean:AverageMedian:Middle ValueMode:Most Frequent ValueVariance:Measures SpreadStandard Deviation:√VarianceLow Variance:Data Close TogetherHigh Variance:Data Spread OutOutlier:Extreme ValueMean:Affected by OutliersMedian:Less Affected by OutliersMachine Learning Uses:Data AnalysisFeature ScalingOutlier DetectionData Cleaning

## Top Interview Questions from Chapter 2.6

- What is statistics?

- What is mean?

- What is median?

- What is mode?

- What is variance?

- What is standard deviation?

- What is an outlier?

- Difference between variance and standard deviation?

- Difference between mean and median?

- Which measure is most affected by outliers?

### Model Answer

### What is the difference between Mean and Median?

Mean is the average of all values, while median is the middle value in a sorted dataset. Mean is heavily affected by outliers, whereas median is more robust to extreme values.

## Part 2 Completed ✅

### You now understand the Mathematics foundation for Machine Learning:

- Linear Algebra

- Vectors

- Matrices

- Matrix Operations

- Eigenvalues & Eigenvectors

- Probability

- Conditional Probability

- Bayes Theorem

- Mean, Median, Mode

- Variance

- Standard Deviation

