---
lesson_id: MACHINE-LEARNING-EDA-CH04-L05
title: "Comparing Groups and Multivariable Patterns"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 50
order: 5
tags: "eda,groupby,segments,multivariable-analysis,simpsons-paradox"
---

# Comparing Groups and Multivariable Patterns

## Why this matters

A shop may report that one region has a higher average order value than another. But perhaps that region mainly serves business customers, while the other mainly serves individual customers. When you compare similar types of customers, the difference may become smaller or even reverse.

A single overall number can hide important group differences. This lesson teaches you to examine segments and multiple variables together without treating every discovered pattern as a reliable explanation.

## Learning objectives

By the end of this lesson, you should be able to:

- Create grouped summaries using pandas.
- Compare group sizes and distributions rather than averages alone.
- Examine a numerical outcome across two categorical variables.
- Recognise interactions at an exploratory level.
- Explain Simpson's paradox with a simple example.
- Avoid making strong claims from many unplanned comparisons.

## Prerequisites

Lessons 2–4 of this chapter: numerical distributions, categories and relationships. Basic pandas groupby operations from Chapter 3.

## Start with a group summary

A **group** is a subset of observations sharing a category, such as region, product type or customer segment.

Suppose a shop wants to compare order values by region:

~~~python
import pandas as pd

orders = pd.DataFrame({
    "region": ["North", "North", "North", "South", "South", "South"],
    "order_value": [120, 150, 180, 100, 160, 220],
})

summary = orders.groupby("region")["order_value"].agg(
    ["count", "mean", "median", "min", "max"]
)
print(summary)
~~~

The count tells you how many records contribute to each summary. The mean and median describe the centre in different ways. The minimum and maximum help show the range, but may be sensitive to unusual observations.

Do not rank groups using an average alone. Inspect sample size and spread too.

![Grouped summaries compare the centre and spread of several categories.](./05-grouped-summary-comparison.svg)

## Compare more than one category

Now suppose order value differs by customer type as well as region.

~~~python
orders = pd.DataFrame({
    "region": ["North", "North", "North", "South", "South", "South",
               "North", "North", "South", "South"],
    "customer_type": ["Business", "Business", "Individual", "Business",
                      "Individual", "Individual", "Individual", "Business",
                      "Business", "Individual"],
    "order_value": [500, 520, 80, 480, 90, 100, 70, 510, 470, 95],
})

summary = orders.groupby(["region", "customer_type"])["order_value"].agg(
    ["count", "mean", "median"]
)
print(summary)
~~~

This table compares combinations of region and customer type. It may explain why an overall regional average differs: one region may contain more business customers with larger orders.

Before interpreting the pattern, check that each group has enough observations. A mean based on one record is simply that record's value.

## Visualise group combinations

A grouped box plot or a point plot can help compare distributions. Keep categories readable and avoid plotting so many groups that the chart becomes difficult to interpret.

~~~python
import matplotlib.pyplot as plt

groups = [
    orders.loc[
        (orders["region"] == region)
        & (orders["customer_type"] == customer_type),
        "order_value",
    ]
    for region in ["North", "South"]
    for customer_type in ["Business", "Individual"]
]

fig, ax = plt.subplots()
ax.boxplot(groups)
ax.set_xticks(
    [1, 2, 3, 4],
    ["North\nBusiness", "North\nIndividual",
     "South\nBusiness", "South\nIndividual"],
)
ax.set_ylabel("Order value (₹)")
ax.set_title("Order value by region and customer type")
plt.show()
~~~

The plot reveals how the distributions differ across combinations. It does not show that changing a customer's type or region would cause the order value to change.

![A multigroup comparison separates region-level summaries by customer type.](./05-multigroup-comparison.svg)

## Interaction: when a relationship differs by group

An **interaction** is a situation where the relationship between two variables changes depending on another variable.

For example, the relationship between advertising spending and sales may be different for online and physical stores. A single overall relationship may not describe either group well.

In EDA, look for interaction patterns by drawing separate plots or calculating summaries for relevant groups. Treat the pattern as a hypothesis for further investigation, not proof that the third variable changes the causal effect.

## Simpson's paradox

**Simpson's paradox** is a pattern where a relationship seen in separate groups changes or reverses when the groups are combined. This can happen because the groups have different sizes or different underlying characteristics.

A simplified illustration:

- Group A may have a higher success rate than Group B within each of two categories.
- When the categories are combined, Group A may appear to have a lower overall success rate because its observations are concentrated in the harder category.

The lesson is not that averages are useless. It is that the group composition matters. Always ask whether the groups are comparable and whether an important variable changes their mix.

![An overall comparison can differ from comparisons made within separate groups.](./05-simpsons-paradox-illustration.svg)

## Avoid searching until something looks significant

If you compare enough categories, some differences will appear by chance. This is especially likely when groups are small or when dozens of comparisons are made without a prior question.

A responsible EDA report should:

- state why each group comparison was selected;
- show the number of observations in each group;
- avoid highlighting only the largest difference;
- describe comparisons as exploratory when they were not planned in advance;
- seek independent evidence before turning a pattern into a business or scientific claim.

EDA is allowed to generate new questions. It should not disguise a chance discovery as a confirmed result.

## Practical exercise

A training centre records course type, delivery mode and final assessment score.

1. Calculate the count, mean and median score by delivery mode.
2. Repeat the comparison by course type and delivery mode.
3. Draw a grouped visualisation.
4. Identify any difference between the overall and within-course comparisons.
5. Explain why group sizes are important.
6. Write one possible interaction hypothesis.
7. State what additional evidence would be needed before claiming that delivery mode causes a score difference.

### Answer guidance

Use `groupby(["course_type", "delivery_mode"])` and include `count`, `mean` and `median`. Compare the grouped results with the overall mode summary. Any observed difference may be influenced by course difficulty, prior knowledge, attendance, instructor or student selection. The data alone do not establish causation.

## Common mistakes

- Comparing group means without checking group sizes.
- Treating a group with one or two records as a stable segment.
- Assuming an overall pattern must hold within every group.
- Treating a visual interaction as proof of a causal interaction.
- Performing dozens of comparisons and reporting only the most dramatic.
- Ignoring changes in group composition.
- Confusing exploratory patterns with confirmed statistical results.

## Summary

Grouped summaries reveal how numerical outcomes vary across categories. Comparing multiple categories can uncover patterns hidden by an overall average. Interactions describe relationships that vary across groups, and Simpson's paradox illustrates how an overall pattern can differ from subgroup patterns.

Always show counts, inspect distributions and be clear about the exploratory nature of the findings.

## Key terminology

- **Group:** A subset of observations sharing a category or condition.
- **Segment:** A group defined for a particular analysis purpose.
- **Grouped summary:** Statistics calculated separately for each group.
- **Interaction:** A pattern where one relationship differs across levels of another variable.
- **Simpson's paradox:** A reversal or change in a pattern when separate groups are combined.
- **Group composition:** The mix of observations within each group.
- **Multiple comparisons:** Many separate comparisons made within one analysis.

## Knowledge check

1. Why should a grouped mean be accompanied by a count?
2. What is an interaction in exploratory analysis?
3. What does Simpson's paradox warn us about?
4. Can a grouped box plot prove a causal effect?
5. Why can many unplanned comparisons be misleading?
6. What should you inspect when an overall pattern differs from subgroup patterns?

**Answers:** 1. To understand how much evidence contributes to the mean. 2. A relationship changes across groups. 3. Combined summaries may hide or reverse subgroup patterns. 4. No. 5. Chance differences become likely. 6. Group sizes, group composition, distributions and potential confounders.

## Further reading

- [pandas: Group by: split-apply-combine](https://pandas.pydata.org/docs/user_guide/groupby.html)
- [OpenIntro: Introduction to Modern Statistics](https://www.openintro.org/book/ims/)
