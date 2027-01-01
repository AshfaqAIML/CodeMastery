---
lesson_id: MACHINE-LEARNING-EDA-CH04-L03
title: "Exploring Categories and Missingness"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 3
tags: "eda,categorical-data,frequency,missingness,category-imbalance"
---

# Exploring Categories and Missingness

## Why this matters

A shop dataset may contain a region column with values such as North, South, East and West. One category may appear thousands of times, while another appears only a few times. A column may also have missing values concentrated in a particular region.

These patterns matter. A model trained on a dataset with very few examples from one group may perform poorly for that group. Missingness may also reveal how or when information was collected.

This lesson focuses on diagnosing categorical columns and missingness patterns. It does not teach how to correct or impute the values; the earlier data-cleaning lesson covers those treatment decisions.

## Learning objectives

By the end of this lesson, you should be able to:

- Count category frequencies and calculate their proportions.
- Distinguish common, rare and unexpectedly inconsistent categories.
- Choose a readable way to display category counts.
- Calculate missing-value percentages by column and by group.
- Explain why missingness patterns can matter for model development.
- Recognise when small category counts make conclusions uncertain.

## Prerequisites

Chapter 2 — Data: The Raw Material, especially cleaning and categorical values. Chapter 3 — pandas and Matplotlib basics.

## Count categories

A **categorical feature** groups observations into named values, such as region, product type, payment method or membership level.

Use `value_counts()` to count each category:

~~~python
import pandas as pd

orders = pd.DataFrame({
    "region": ["North", "South", "North", "East", "North", "South", "West"],
    "payment": ["Cash", "Card", "UPI", "UPI", "Cash", "Card", "Cash"],
})

print(orders["region"].value_counts())
print(orders["region"].value_counts(normalize=True).round(3))
~~~

The first result shows counts. The second shows proportions between zero and one. Multiply a proportion by 100 to express it as a percentage.

![Category counts and proportions reveal whether observations are concentrated in a few groups.](./03-category-frequency-bars.svg)

## Choose a useful chart

A bar chart is a good choice for showing counts across named categories:

~~~python
counts = orders["region"].value_counts()

ax = counts.plot(kind="bar")
ax.set_title("Orders recorded by region")
ax.set_xlabel("Region")
ax.set_ylabel("Number of records")
ax.tick_params(axis="x", rotation=0)
~~~

When there are many categories, a long bar chart becomes difficult to read. Consider showing a small set of the most common categories and a separately calculated count for the remaining categories. Do not silently remove the rare categories from the underlying dataset.

Avoid pie charts for long lists of categories or values that are close together. Comparing bar lengths is usually easier than comparing similar angles.

## Rare categories need attention

A rare category is not necessarily a problem. It may describe a real but uncommon event, such as a specialist product or an unusual payment type.

However, very small categories can cause problems:

- A model may have too few examples to learn a reliable pattern.
- A group metric may change substantially when one record changes.
- A category may be a spelling variation rather than a genuine group.
- A category that is rare in training may be common in future data.

Inspect the labels and counts. Do not merge categories simply to make the chart tidy. A category change should reflect the meaning of the data and be documented.

## Inspect missing values

A **missing value** is an absent value, often represented as `NaN` in pandas. Earlier lessons explained why blanks can have different causes and why zero should not be used as an automatic replacement.

EDA asks a further question: how much information is missing, and where does that missingness occur?

~~~python
missing_count = orders.isna().sum()
missing_percent = orders.isna().mean().mul(100)

missing_summary = pd.DataFrame({
    "missing_count": missing_count,
    "missing_percent": missing_percent.round(1),
})

print(missing_summary)
~~~

Because pandas treats `True` as 1 and `False` as 0 in numerical summaries, the mean of `isna()` gives the proportion of missing values.

![A missingness summary shows how many values are absent in each column.](./03-missingness-by-column.svg)

## Missingness by group

A column may be missing overall in 5% of rows but in 30% of one region. The overall percentage hides this difference.

~~~python
orders = pd.DataFrame({
    "region": ["North", "North", "North", "South", "South", "South", "East", "East"],
    "customer_age": [24, None, 31, None, None, 42, 27, 30],
})

missing_by_region = (
    orders.assign(age_missing=orders["customer_age"].isna())
    .groupby("region")["age_missing"]
    .agg(["sum", "mean", "count"])
)

missing_by_region["missing_percent"] = (
    missing_by_region["mean"] * 100
)

print(missing_by_region)
~~~

This gives the missing count, missing proportion and group size. A percentage based on two observations is much less stable than a percentage based on thousands. Always read the count alongside the percentage.

![Missingness can be concentrated in one group even when the overall percentage looks small.](./03-missingness-by-group.svg)

## What missingness might mean

Missingness can happen because:

- a question was not asked of everyone;
- a device did not record a measurement;
- a form field was optional;
- a system migration lost part of the information;
- a value becomes available only after a later event.

A pattern may be informative, but it does not reveal its own cause. For example, older customers may have more missing age data because a data-entry system changed during a particular time period. The missingness pattern could then be connected to collection practices rather than customer behaviour.

Do not make a causal claim from a missingness chart. Ask how the field was collected and whether the process changed.

## Diagnose without changing the data

This lesson stops at diagnosis. If a chart shows that one category has inconsistent labels, or if a field is missing more often in one group, write down the finding and refer to the cleaning workflow.

Do not fill blanks, collapse rare categories or delete records simply because a plot looks untidy. Those are decisions that require context and a documented reason.

## Practical exercise

A dataset contains a column for customer region and another for preferred contact method. It also contains a numerical customer-age column with some missing values.

1. Calculate the counts and percentages for region.
2. Draw a bar chart for contact method.
3. Calculate the missing count and percentage for age.
4. Calculate the age-missing percentage by region.
5. Report each group's count as well as its percentage.
6. Write two possible explanations for different missingness rates, without claiming either is proven.
7. State one question you would ask the data owner before deciding how to treat missing values.

### Answer guidance

Use `value_counts()` and `value_counts(normalize=True)` for categories. Use `isna().sum()` and `isna().mean()` for missingness. To calculate group missingness, create a Boolean missingness column and group it by region. Interpret percentages alongside counts and ask how the field was collected.

## Common mistakes

- Reporting only percentages without group counts.
- Treating every rare category as an error.
- Merging category labels without confirming they mean the same thing.
- Filling missing values before understanding their pattern.
- Assuming missingness in one group proves discrimination or a particular cause.
- Using a pie chart for many similar-sized categories.
- Hiding rare categories without stating that the chart is showing only a subset.

## Summary

Category counts and proportions reveal which groups dominate a dataset and which are rare. Missingness summaries show how much information is absent, while grouped missingness checks reveal where it is concentrated. Always interpret percentages with their denominators and investigate collection practices before changing data.

## Key terminology

- **Categorical feature:** A variable containing group names or labels.
- **Frequency:** The number of times a category appears.
- **Proportion:** A count divided by the total number of observations.
- **Rare category:** A category with few observations in the dataset.
- **Missingness:** The pattern of absent values in a dataset.
- **Denominator:** The total number of observations used to calculate a proportion or percentage.
- **Group-level missingness:** Missingness measured separately within each category or group.

## Knowledge check

1. How do counts differ from proportions?
2. Why should a missing percentage be shown with the group size?
3. Is a rare category always invalid?
4. Why may missingness differ across regions?
5. Does a high missingness rate prove the field should be deleted?
6. Why does this lesson diagnose missingness rather than automatically fill it?

**Answers:** 1. A count is a number of records; a proportion is a share of the total. 2. A small denominator makes the percentage less stable. 3. No. 4. Collection processes, system changes or group differences may affect recording. 5. No; the field's usefulness and reason for missingness matter. 6. Treatment requires context and belongs to the documented cleaning process.

## Further reading

- [pandas: Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- [pandas: Series.value_counts](https://pandas.pydata.org/docs/reference/api/pandas.Series.value_counts.html)
