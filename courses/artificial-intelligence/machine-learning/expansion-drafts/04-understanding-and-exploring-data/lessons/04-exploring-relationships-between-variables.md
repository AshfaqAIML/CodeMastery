---
lesson_id: MACHINE-LEARNING-EDA-CH04-L04
title: "Exploring Relationships Between Variables"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 4
tags: "eda,correlation,scatter-plot,bivariate-analysis,association"
---

# Exploring Relationships Between Variables

## Why this matters

A delivery manager may notice that longer routes often have longer delivery times. A school may notice that learners who complete more practice questions often score higher. These patterns can help identify useful questions for a machine-learning project.

But a relationship between two variables can be misleading. A third factor may influence both, a small number of records may dominate the pattern, or the relationship may not be straight-line. This lesson teaches you to explore relationships while being careful about what they mean.

## Learning objectives

By the end of this lesson, you should be able to:

- Choose a plot for two numerical variables or a numerical variable and a category.
- Describe the direction, form and strength of a visible association.
- Use correlation as a summary of a particular kind of linear relationship.
- Inspect grouped or categorical relationships with summaries and cross-tabulations.
- Recognise confounding and explain why association does not establish causation.
- Identify when a single summary may hide different patterns in separate groups.

## Prerequisites

Chapter 2 — Mathematics for Machine Learning, especially functions, statistics and probability. Chapter 3 — Matplotlib and pandas. Previous lessons in this chapter on numerical distributions and categories.

## Two numerical variables: use a scatter plot

A **scatter plot** places one numerical variable on the horizontal axis and another on the vertical axis. Each point represents one record.

For example, distance and delivery duration can be plotted together:

~~~python
import pandas as pd
import matplotlib.pyplot as plt

orders = pd.DataFrame({
    "distance_km": [1.2, 2.0, 2.8, 3.1, 4.0, 4.8, 5.5, 6.2],
    "delivery_minutes": [18, 20, 22, 25, 28, 31, 35, 38],
})

fig, ax = plt.subplots()
ax.scatter(orders["distance_km"], orders["delivery_minutes"])
ax.set_title("Distance and delivery duration")
ax.set_xlabel("Distance (km)")
ax.set_ylabel("Delivery duration (minutes)")
ax.grid(True, alpha=0.25)
plt.show()
~~~

Look at the overall cloud of points:

- **Direction:** does the vertical value tend to increase or decrease as the horizontal value increases?
- **Form:** does the pattern look roughly straight, curved or irregular?
- **Strength:** are the points tightly arranged around a pattern or widely scattered?
- **Unusual observations:** are there points far away from the main cloud?

![A scatter plot can show the direction, form and spread of an association.](./04-scatter-association-patterns.svg)

A visible association is a useful description. It does not tell you why the variables move together.

## Correlation as one numerical summary

The **Pearson correlation** is a number between -1 and +1 that summarises the direction and strength of a linear relationship.

- A value near +1 indicates a strong positive linear association.
- A value near -1 indicates a strong negative linear association.
- A value near 0 indicates little linear association.

A correlation near zero does not rule out a curved relationship. Pearson correlation is designed to summarise a linear pattern.

~~~python
print(orders["distance_km"].corr(orders["delivery_minutes"]))
~~~

The result should be interpreted alongside the scatter plot. A single value can hide clusters, unusual observations and nonlinear structure. A high correlation does not prove that one variable causes the other.

![Correlation describes a linear pattern, not every possible relationship.](./04-correlation-strength-patterns.svg)

## A third variable can influence both

Suppose ice-cream sales and swimming-pool visits rise together. It would be unreasonable to conclude that buying ice cream causes people to visit pools. Hot weather may increase both.

A **confounding variable** is another factor that can influence the two variables being compared, making their relationship difficult to interpret.

For a delivery example, distance and delivery duration may be associated, but route congestion, weather, vehicle type and dispatch time may also affect duration.

The scatter plot helps you notice an association. Additional data and a suitable study design are needed to investigate explanations.

## A category and a numerical variable

To compare delivery durations across regions, a box plot or grouped summary may be useful.

~~~python
import pandas as pd
import matplotlib.pyplot as plt

orders = pd.DataFrame({
    "region": ["North", "North", "North", "South", "South", "South"],
    "delivery_minutes": [20, 24, 28, 25, 31, 46],
})

summary = orders.groupby("region")["delivery_minutes"].agg(
    ["count", "median", "mean"]
)
print(summary)

fig, ax = plt.subplots()
groups = [
    orders.loc[orders["region"] == region, "delivery_minutes"]
    for region in ["North", "South"]
]
ax.boxplot(groups)
ax.set_xticks([1, 2], ["North", "South"])
ax.set_ylabel("Delivery duration (minutes)")
ax.set_title("Delivery duration by region")
plt.show()
~~~

The grouped summary gives counts and centre measures; the box plot provides a view of spread. Read them together. A median difference from three observations in each group is only a small-sample description, not a stable business conclusion.

## Two categorical variables: use a cross-tabulation

A **cross-tabulation** counts how often combinations of categories occur.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "region": ["North", "North", "South", "South", "East", "East", "North"],
    "late": ["No", "Yes", "No", "No", "Yes", "No", "No"],
})

counts = pd.crosstab(orders["region"], orders["late"])
row_percent = pd.crosstab(
    orders["region"],
    orders["late"],
    normalize="index",
).mul(100)

print(counts)
print(row_percent.round(1))
~~~

The count table shows the number of records in each combination. The row-percentage table describes the proportion within each region. State which denominator you used. Column percentages answer a different question from row percentages.

## Check the data behind the relationship

Before describing a relationship, ask:

- Do both variables refer to the same observation?
- Are the units consistent?
- Are missing values concentrated in part of the data?
- Is one unusual record dominating the pattern?
- Are the observations independent, or are there repeated customers, devices or people?
- Does the plot show a curve or separate clusters?
- Could a third variable explain part of the association?

These checks do not remove uncertainty, but they help prevent a superficial interpretation.

## Practical exercise

A sample of delivery records contains distance, duration, region and whether the order was late.

1. Draw a scatter plot of distance against duration.
2. Describe the direction and form of the visible association.
3. Calculate the Pearson correlation.
4. Compare duration across regions using group counts and medians.
5. Use a cross-tabulation to compare late status across regions.
6. Name two possible confounding variables.
7. Write one statement supported by the plots and one claim that the plots do not justify.

### Answer guidance

A supported statement might be: “In this sample, longer distances tend to occur with longer delivery durations.” An unsupported claim would be: “Distance alone causes late deliveries.” Traffic, dispatch time, weather and vehicle availability may affect both. Report group sizes and avoid strong claims from small samples.

## Common mistakes

- Treating correlation as proof of causation.
- Assuming correlation near zero means there is no relationship of any kind.
- Interpreting Pearson correlation without inspecting the scatter plot.
- Ignoring groups or unusual observations.
- Comparing percentages without stating the denominator.
- Forgetting that repeated observations from the same person or device may not be independent.
- Treating a small sample pattern as a stable population fact.

## Summary

Scatter plots help explore relationships between numerical variables. Correlation summarises a linear association, but it does not capture every pattern or explain its cause. Box plots and grouped summaries compare numerical outcomes across categories, while cross-tabulations describe combinations of categorical values.

Always look at the actual observations, check possible confounding and report the limits of the evidence.

## Key terminology

- **Bivariate analysis:** Exploration of two variables together.
- **Scatter plot:** A chart where each point represents a pair of numerical values.
- **Association:** A pattern in which variables vary together.
- **Pearson correlation:** A summary of the direction and strength of a linear relationship.
- **Confounding variable:** A third factor that influences variables being compared.
- **Cross-tabulation:** A table counting combinations of categorical values.
- **Denominator:** The total number of cases used to calculate a proportion.

## Knowledge check

1. What does a scatter plot point represent?
2. What does a Pearson correlation near -1 indicate?
3. Can a correlation near zero still accompany a curved relationship?
4. Why does association not prove causation?
5. What does a row-normalised cross-tabulation show?
6. Why should group counts accompany group percentages?

**Answers:** 1. One observation's pair of values. 2. A strong negative linear association. 3. Yes. 4. Confounding, reverse direction and other explanations may exist. 5. The distribution of categories within each row group. 6. Percentages from tiny groups can be unstable.

## Further reading

- [pandas: Correlation and covariance](https://pandas.pydata.org/docs/user_guide/basics.html#correlation)
- [OpenIntro: Introduction to Modern Statistics](https://www.openintro.org/book/ims/)
