---
lesson_id: PYTHON-ENGINEERING-CH03-L11
title: "Exploratory Data Analysis (EDA)"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 11
tags: "python-mastery"
original_slug: "chapter-35-exploratory-data-analysis-eda"
---

**Summary.** Exploratory Data Analysis (EDA) is the process of examining and understanding a dataset before performing deeper analysis or building models.
**Prerequisites.** None recorded.

---

# Exploratory Data Analysis (EDA)

## Concept Explanation

Exploratory Data Analysis (EDA) is the process of examining and understanding a dataset before performing deeper analysis or building models.

### The main goal of EDA is to:

Understand the structure of the datasetDiscover patterns and trendsDetect anomalies and outliersIdentify relationships between variables

### EDA helps analysts answer questions like:

- What does the dataset look like?

- Are there missing values?

- What patterns exist in the data?

- Which variables influence each other?

EDA is usually performed after data cleaning and before modeling or reporting.

## Typical EDA Workflow

### A standard EDA process usually follows these steps:

Load the datasetInspect structure and columnsCheck data typesAnalyze summary statisticsDetect missing valuesVisualize dataIdentify patterns and relationships

This process helps analysts gain insights about the data.

## Loading Dataset

### Example dataset:

```py
import pandas as pddf = pd.read_csv("data.csv")
```

### View first rows:

### df.head()

### Output example:

### Name Age SalaryAli 25 5000Sara 28 6000John 30 5500

## Understanding Dataset Structure

### Check information about dataset:

### df.info()

### Example output:

### RangeIndex: 100 entriesColumns: 3Name objectAge int64Salary int64

### This shows:

### Number of rowsNumber of columnsData typesMissing values

## Summary Statistics

Use describe() to view statistical summary.

### df.describe()

### Example output:

### Age Salarycount 100 100mean 27 5400min 20 4000max 35 7000

### Important statistics include:

### MeanMedianStandard deviationMinimumMaximum

These help understand data distribution.

## Checking Missing Values

Missing values must be identified during EDA.

### Check missing values:

### df.isnull().sum()

### Example output:

### Age 2Salary 1

This indicates incomplete data.

## Distribution Analysis

Understanding how values are distributed is important.

### Example:

### df["Salary"].value_counts()

This shows frequency of values.

### Another useful method:

### df["Salary"].hist()

This produces a histogram.

Histograms show how data values are distributed.

## Correlation Analysis

Correlation measures the relationship between variables.

### Example:

### df.corr()

### Example output:

### Age SalaryAge 1 0.60Salary 0.60 1

### Interpretation:

0 → no relationship1 → strong positive relationship-1 → strong negative relationship

Correlation helps identify important variables.

## Visualizing Data

Visualization helps understand data patterns.

### Common libraries:

### MatplotlibSeaborn

### Example:

```py
import matplotlib.pyplot as pltdf["Salary"].hist()plt.show()
```

This creates a histogram of salaries.

## Scatter Plots

Scatter plots help identify relationships between variables.

### Example:

### plt.scatter(df["Age"], df["Salary"])plt.show()

This shows whether salary increases with age.

## Box Plots

Box plots help detect outliers.

### Example:

```py
import seaborn as snssns.boxplot(x=df["Salary"])
```

This highlights extreme values.

## Real-World Example

### Example sales dataset:

```py
data = { "Product":["Laptop","Laptop","Phone","Phone"], "Sales":[1000,1200,800,900]}df = pd.DataFrame(data)
```

### EDA questions:

### Total sales:

### df["Sales"].sum()

### Average sales:

### df["Sales"].mean()

### Sales distribution:

### df["Sales"].hist()

## Detecting Outliers

Outliers can distort analysis.

### Example detection:

### df.describe()

If maximum value is extremely high compared to others, it may be an outlier.

Visualization using box plots also helps detect them.

## Business Insights Example

### EDA might reveal insights such as:

Sales highest in North regionMost customers aged 25–35Product A generates highest revenue

These insights help businesses make data-driven decisions.

## Common Mistakes

Ignoring missing values.

Analyzing data without visualization.

Misinterpreting correlation as causation.

Skipping data cleaning before EDA.

## Interview Questions

### Common questions include:

- What is EDA?

- Why is EDA important?

- What steps are involved in EDA?

- What is correlation analysis?

- How do you detect outliers?

### Example question:

### What is the purpose of Exploratory Data Analysis?

### Answer:

To understand the dataset, identify patterns, detect anomalies, and prepare data for deeper analysis.

## Practice Questions

- Load a dataset using Pandas.

- Display summary statistics using describe().

- Identify missing values.

- Plot a histogram for a numeric column.

- Calculate correlation between two variables.

## Mini Project

## Product Sales Exploration

### Dataset:

```py
data = { "Product":["Laptop","Phone","Tablet","Laptop"], "Sales":[1200,800,600,1500]}df = pd.DataFrame(data)
```

### Tasks:

### Average sales:

### df["Sales"].mean()

### Total sales:

### df["Sales"].sum()

### Visualize distribution:

### df["Sales"].hist()

## Key Takeaways

Exploratory Data Analysis is used to understand and explore datasets before advanced analysis.

### Key activities include:

Data inspectionStatistical summariesData visualizationCorrelation analysisOutlier detection

EDA helps analysts discover patterns, relationships, and insights, making it a critical step in the data analysis workflow.

## Summary

Exploratory Data Analysis (EDA) is the process of examining and understanding a dataset before performing deeper analysis or building models. The main purpose of EDA is to discover patterns, identify anomalies, understand relationships between variables, and gain insights about the data.

EDA usually begins by loading the dataset and inspecting its structure. Analysts use functions such as head(), info(), and describe() to view the first rows of data, check column types, and analyze summary statistics such as mean, minimum, maximum, and standard deviation.

Another important step is identifying missing values, which can affect the accuracy of analysis. Functions such as isnull() help detect missing entries in a dataset so they can be handled properly.

EDA also includes distribution analysis, which helps understand how data values are spread across a dataset. Histograms and frequency counts are commonly used to visualize distributions.

To examine relationships between variables, analysts perform correlation analysis, which measures how strongly two variables are related. Correlation values range from -1 to 1, where values closer to 1 or -1 indicate stronger relationships.

Visualization plays an important role in EDA. Tools such as Matplotlib and Seaborn allow analysts to create charts such as histograms, scatter plots, and box plots to reveal trends, relationships, and outliers in the data.

EDA also helps identify outliers, which are extreme values that differ significantly from the rest of the data and may influence analysis results.

By performing exploratory analysis, analysts gain a deeper understanding of the dataset and identify important patterns that can guide further analysis or modeling. For this reason, EDA is considered a critical step in the data analysis workflow, helping ensure that insights derived from the data are accurate and meaningful.

