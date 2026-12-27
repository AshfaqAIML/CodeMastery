---
lesson_id: PYTHON-ENGINEERING-CH03-L10
title: "GroupBy & Aggregations"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 10
tags: "python-mastery"
original_slug: "chapter-34-groupby-aggregations"
---

**Summary.** In data analysis, we often need to summarize data by categories.
**Prerequisites.** None recorded.

---

# GroupBy & Aggregations

## Concept Explanation

In data analysis, we often need to summarize data by categories.

### Example questions:

- What is the average salary by department?

- What is the total sales by product?

- Which city has the highest revenue?

To answer such questions, Pandas provides a powerful feature called GroupBy.

### GroupBy allows us to:

### Split data into groupsApply calculations to each groupCombine results

### This process is often called:

### Split → Apply → Combine

GroupBy is one of the most important tools for business analytics.

## Example Dataset

### Example employee dataset:

```py
import pandas as pddata = { "Department": ["IT","IT","HR","HR","Finance"], "Employee": ["Ali","Sara","John","Aisha","David"], "Salary": [5000,6000,4000,4500,7000]}df = pd.DataFrame(data)print(df)
```

### Output:

Department Employee SalaryIT Ali 5000IT Sara 6000HR John 4000HR Aisha 4500Finance David 7000

## Basic GroupBy

### Group by department:

### df.groupby("Department")

This creates groups internally.

To see results, we apply an aggregation function.

### Example:

### df.groupby("Department").mean()

### Output:

### DepartmentFinance 7000HR 4250IT 5500

## Aggregation Functions

### Common aggregation functions include:

### summeancountmaxminmedian

### Examples:

### Total salary by department:

### df.groupby("Department")["Salary"].sum()

### Maximum salary:

### df.groupby("Department")["Salary"].max()

### Count employees:

### df.groupby("Department")["Employee"].count()

## Grouping by Multiple Columns

Sometimes data must be grouped by more than one column.

### Example dataset:

```py
data = { "Department":["IT","IT","HR","HR"], "Gender":["M","F","M","F"], "Salary":[5000,6000,4000,4500]}df = pd.DataFrame(data)
```

### Group by department and gender:

### df.groupby(["Department","Gender"]).mean()

### Output:

### Department GenderHR F 4500 M 4000IT F 6000 M 5000

## Multiple Aggregations

Pandas allows applying multiple calculations at once.

### Example:

### df.groupby("Department")["Salary"].agg(["mean","max","min"])

### Output:

### Department mean max minFinance 7000 7000 7000HR 4250 4500 4000IT 5500 6000 5000

## Resetting Index

GroupBy often creates a new index.

### To convert it back into a normal table:

### df.groupby("Department").mean().reset_index()

This is commonly used when preparing reports.

## Filtering Groups

Sometimes we want to filter groups based on conditions.

### Example:

### df.groupby("Department").filter(lambda x: x["Salary"].mean() > 5000)

This keeps departments with average salary greater than 5000.

## Transforming Data

GroupBy can also transform data.

### Example:

Add column showing department average salary.

### df["Dept_Avg"] = df.groupby("Department")["Salary"].transform("mean")

### Result:

Department Employee Salary Dept_AvgIT Ali 5000 5500IT Sara 6000 5500HR John 4000 4250HR Aisha 4500 4250Finance David 7000 7000

## Pivot Tables

Pivot tables summarize data similar to Excel.

### Example:

### pd.pivot_table(df, values="Salary", index="Department", aggfunc="mean")

### Output:

### DepartmentFinance 7000HR 4250IT 5500

Pivot tables are widely used in business reporting.

## Real-World Example

### Sales dataset:

```py
data = { "Product":["Laptop","Laptop","Phone","Phone"], "Region":["North","South","North","South"], "Sales":[1000,1200,800,900]}df = pd.DataFrame(data)
```

### Total sales by product:

### df.groupby("Product")["Sales"].sum()

### Sales by region:

### df.groupby("Region")["Sales"].sum()

### Product-region analysis:

### df.groupby(["Product","Region"])["Sales"].sum()

## Business Analytics Use Cases

### GroupBy is used for:

Sales analysisCustomer segmentationRevenue reportsPerformance metricsFinancial analysis

It is one of the most frequently used Pandas operations in real companies.

## Common Mistakes

Forgetting aggregation function.

### Example:

### df.groupby("Department")

This does not show results until aggregation is applied.

Confusing count() and size().

Ignoring missing values before aggregation.

## Interview Questions

### Common questions include:

- What is GroupBy in Pandas?

- Explain Split-Apply-Combine

- Difference between agg() and transform()

- What are pivot tables?

- How do you perform multiple aggregations?

### Example question:

Explain the purpose of GroupBy in data analysis.

### Answer:

It allows data to be grouped by categories and aggregated to generate insights.

## Practice Questions

- Calculate average salary by department.

- Count employees per department.

- Find maximum sales by region.

- Apply multiple aggregations using agg().

- Create a pivot table.

## Mini Project

## Sales Performance Analysis

### Dataset:

```py
data = { "Region":["North","North","South","South"], "Sales":[1000,1500,1200,1700]}df = pd.DataFrame(data)
```

### Total sales by region:

### df.groupby("Region")["Sales"].sum()

### Average sales:

### df.groupby("Region")["Sales"].mean()

## Key Takeaways

GroupBy is a powerful Pandas tool used to summarize and analyze data by categories.

### Important concepts include:

Split-Apply-CombineAggregation functionsMultiple groupingPivot tablesData transformations

GroupBy is essential for business analytics, reporting, and data exploration, making it a core skill for data analysts.

## Summary

The GroupBy operation in Pandas is a powerful tool used to organize and summarize data based on categories. It allows analysts to group rows that share the same values in a column and then perform calculations on each group.

GroupBy follows the concept known as Split–Apply–Combine. First, the dataset is split into groups based on a chosen column. Then a function such as sum, mean, or count is applied to each group. Finally, the results are combined into a summarized output.

Using GroupBy, analysts can perform many types of aggregation operations. Common aggregation functions include sum, mean, count, minimum, maximum, and median. These operations help transform large datasets into meaningful summaries.

GroupBy can also be used with multiple columns, allowing more detailed analysis by grouping data across multiple categories at the same time. Pandas also allows multiple aggregation functions to be applied simultaneously using the agg() function.

Another useful feature is data transformation, where group-level statistics can be added back to the original dataset using functions such as transform(). This helps compare individual values with group-level metrics.

GroupBy operations are frequently used in business analytics for tasks such as sales analysis, employee performance reports, revenue breakdowns, and customer segmentation.

Pandas also provides pivot tables, which summarize data in a format similar to Excel pivot tables and allow flexible reporting and data summarization.

Because it allows large datasets to be quickly summarized and analyzed by categories, GroupBy is considered one of the most important operations in data analysis using Pandas.

