---
lesson_id: MACHINE-LEARNING-EDA-CH04-L01
title: "Planning an Exploratory Data Analysis"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 1
tags: "eda,exploratory-data-analysis,analysis-plan,data-understanding"
---

# Planning an Exploratory Data Analysis

## Why this matters

Imagine receiving a spreadsheet with 200,000 customer orders. You could immediately create twenty charts, but what would you learn from them? Without a question, it is easy to spend time on patterns that do not matter and miss the information needed for the actual decision.

Exploratory data analysis (EDA) is more useful when it begins with a plan. The plan does not have to be complicated. It should explain what you are investigating, which records are included, what one row represents, and what evidence would help answer the question.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of EDA and how it differs from data cleaning and model evaluation.
- Turn a broad topic into one or more answerable analysis questions.
- Define the population, time period and unit of observation.
- Identify the columns and summaries needed for a question.
- Create a simple EDA checklist and record decisions.
- Separate observations from interpretations and recommendations.

## Prerequisites

Chapter 2 — Data: The Raw Material, especially table grain and feature/target selection. Chapter 3 — Python and the ML Development Environment.

## What is EDA?

**Exploratory data analysis** is the process of investigating data using summaries, tables, visualisations and comparisons. It helps you understand what is present before deciding what a model or formal analysis should do.

EDA is not one specific chart or library function. It is a way of asking and checking questions.

EDA can help you discover:

- which values are common or rare;
- whether numerical values are highly skewed;
- whether categories have unexpected spellings or many rare values;
- whether missing information is concentrated in certain groups;
- whether two variables appear to move together;
- whether some parts of the population are poorly represented;
- whether the dataset actually contains information needed for the intended task.

![A planned EDA process moves from a question to checks, evidence and documented next steps.](./01-eda-investigation-workflow.svg)

A report should keep a direct observation separate from a proposed explanation and a recommended next check.

![An observation is separated from interpretation and the next evidence check.](./01-observation-interpretation-next-step.svg)

## EDA, cleaning and evaluation are different jobs

These tasks are related, but they are not interchangeable.

| Activity | Main question | Example |
|---|---|---|
| EDA | What patterns and limitations are in the data? | Are delivery times different across regions? |
| Data cleaning | Which data-quality issues need treatment? | Is a negative package weight invalid? |
| Model evaluation | How well does a fitted model predict unseen examples? | What is the model's MAE on the test set? |

EDA may reveal a problem that requires cleaning. It may also reveal that a question cannot be answered with the available data. EDA does not mean changing every unusual value, and a good-looking exploratory chart does not prove that a model will generalise.

## Start with a precise question

A broad topic such as “customer behaviour” is not yet an analysis question.

Make it more specific:

- How many orders are recorded each month?
- Which product categories account for the largest number of orders?
- How does average order value vary across regions?
- Is delivery duration associated with delivery distance?
- Are missing customer-age values concentrated in a particular region?

A useful question names the thing being studied and the comparison or summary required. When possible, specify the time period and unit.

For example:

**Question:** How did the number of completed shop orders vary by month during the recorded calendar year?

Before answering, ask whether the dataset contains completed orders, whether the date column is the completion date, and whether all months are represented.

## Define the population and the unit of observation

The **population of interest** is the group or set of events you want to understand. The dataset may contain all of that population, or only a sample.

The **unit of observation** tells you what one row represents. Chapter 2 introduced this idea because row counts can be misunderstood when one customer has many orders or one order contains several product lines.

Suppose a table contains order lines. Counting rows answers “How many product lines were recorded?” It does not automatically answer “How many orders were completed?” or “How many customers purchased?”

Write these statements before exploring:

- Population: which people, objects or events matter?
- Dataset coverage: which of them are actually recorded?
- Unit of observation: what does one row represent?
- Time window: which dates are included?
- Analysis question: what do you want to discover?

## Create an EDA plan

A small plan prevents random chart creation.

| Question | Data needed | First check | Possible limitation |
|---|---|---|---|
| How do orders vary by month? | Order date and order ID | Count orders by month | Missing dates or incomplete months |
| Which category is most common? | Product category | Count and percentage by category | Inconsistent category labels |
| Does distance relate to delivery duration? | Distance and duration | Scatter plot | Other factors may influence duration |
| Are records missing more often in one region? | Region and missingness flag | Missing percentage by region | Small group counts |

Notice that each question has an initial check and a possible limitation. This makes it easier to judge whether the evidence is sufficient.

## Work with a small example

The code below creates a tiny dataset in memory. The values are illustrative, not real shop records.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106],
    "month": ["Jan", "Jan", "Feb", "Feb", "Mar", "Mar"],
    "region": ["North", "South", "North", "East", "South", "East"],
    "category": ["Books", "Books", "Home", "Books", "Home", "Sports"],
    "delivery_days": [2, 4, 3, 5, 4, 2],
})

# State what one row represents.
print("Rows:", len(orders))
print("Unique order IDs:", orders["order_id"].nunique())

# First question: how many recorded orders in each month?
print(orders.groupby("month")["order_id"].nunique())
~~~

This code answers a narrow question about the number of recorded orders in each month. It does not explain why the counts differ or prove that the shop's real demand changed.

## Keep an observation log

An **observation** is a statement directly supported by a table or chart. An **interpretation** suggests what the observation might mean. A **recommendation** proposes an action.

For example:

- Observation: “The recorded order count is lower in March than in January.”
- Interpretation: “Demand may have decreased, or the dataset may contain incomplete March records.”
- Recommendation: “Check whether the data export includes all March orders before making a demand decision.”

These statements are not interchangeable. The interpretation acknowledges alternative explanations, and the recommendation asks for a further check rather than assuming the cause.

## Practical exercise

A library provides a table of book loans. Each row may represent one loan. The columns include loan date, branch, book category, loan duration and return status.

Write a short EDA plan with:

1. A population of interest.
2. The unit of observation.
3. A time period to investigate.
4. Three precise analysis questions.
5. The columns needed for each question.
6. One first check or chart for each question.
7. One limitation that could affect each answer.

### Answer guidance

A suitable plan might ask how loans vary by month, which categories are most borrowed, and whether loan duration differs across branches. Before counting loans, confirm that each row really represents one loan and that the date field is complete. A branch with fewer recorded loans may be smaller, have incomplete records or serve fewer people; the counts alone do not establish the reason.

## Common mistakes

- Creating charts before stating the question.
- Confusing row count with the number of customers, orders or people.
- Treating the available dataset as if it were automatically the entire population.
- Assuming a pattern explains its own cause.
- Writing recommendations as if they were direct observations.
- Mixing exploratory findings with final test-set model performance.
- Failing to record the time period or filtering conditions used.

## Summary

EDA is an organised investigation of data using summaries, tables and charts. Begin with a clear question, define the population and unit of observation, identify the required columns, and record possible limitations. Distinguish what the data show from what you think may explain the pattern.

A plan makes EDA more efficient and helps prevent unsupported conclusions.

## Key terminology

- **Exploratory data analysis (EDA):** Investigation of data through summaries, tables, charts and comparisons.
- **Population:** The full group of people, objects or events of interest.
- **Sample:** The subset of the population observed in the dataset.
- **Unit of observation:** What one row represents.
- **Observation:** A statement directly supported by the data.
- **Interpretation:** A possible explanation of an observed pattern.
- **Analysis plan:** A list of questions, required data, checks and limitations.

## Knowledge check

1. What is the main purpose of EDA?
2. Why should you write an analysis question before creating charts?
3. What is the difference between a population and a sample?
4. Why does the unit of observation matter?
5. Is “sales fell because customers disliked the product” an observation or an interpretation?
6. Does EDA replace model evaluation?

**Answers:** 1. Understand the contents, patterns and limitations of data. 2. It keeps exploration focused on relevant evidence. 3. Population is the full group of interest; sample is the observed subset. 4. It determines what counts and comparisons mean. 5. An interpretation, and it may be unsupported. 6. No.

## Further reading

- [OpenIntro: Introduction to Modern Statistics](https://www.openintro.org/book/ims/)
- [pandas: Getting started](https://pandas.pydata.org/docs/getting_started/)
