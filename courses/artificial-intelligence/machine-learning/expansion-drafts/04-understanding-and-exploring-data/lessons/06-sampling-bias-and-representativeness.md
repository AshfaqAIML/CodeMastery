---
lesson_id: MACHINE-LEARNING-EDA-CH04-L06
title: "Sampling Bias and Data Representativeness"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 6
tags: "eda,sampling-bias,representativeness,coverage,selection-bias"
---

# Sampling Bias and Data Representativeness

## Why this matters

Imagine a shop asks only its online customers to rate its service, then uses the results to describe every customer. People who shop only in person have no chance to answer. Even if the survey contains thousands of responses, it may not represent all customers.

Machine-learning models learn patterns from the data they receive. When the recorded examples systematically differ from the people or situations the model will encounter, a large dataset can still produce poor or unfair results.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a population, a sample and dataset coverage.
- Describe sampling bias and selection bias in plain language.
- Identify groups or time periods that may be underrepresented.
- Use group counts and proportions to compare sample coverage.
- Explain why large sample size does not automatically remove bias.
- Suggest practical questions to investigate representativeness before modelling.

## Prerequisites

Lesson 1 — Planning an Exploratory Data Analysis. Chapter 2 — Data: The Raw Material and Mathematics for Machine Learning.

## Population, sample and coverage

The **population** is the full set of people, objects or events the analysis is meant to describe. A **sample** is the subset observed and recorded.

**Coverage** describes which parts of the population are included in the data. A dataset may cover one city, selected branches, certain months or people who use a particular service.

For example, a delivery model may be intended for all orders in a country, but its training data may contain only orders from large urban areas. The data may have many rows, but it does not cover rural routes.

![A target population contains groups, while a collected sample may omit some of them.](./06-population-and-sample-coverage.svg)

## What is sampling bias?

**Sampling bias** occurs when the way observations are selected makes the sample systematically different from the population of interest.

Examples include:

- surveying only people who respond quickly;
- collecting data only from customers using a mobile application;
- excluding transactions that failed to complete;
- collecting sensor records only when a device is working;
- studying a single season and assuming the results describe the full year.

The problem is not simply that some records are missing. The selection process may make certain kinds of records more likely to appear than others.

## Compare observed coverage with a reference

Suppose a delivery company serves urban and rural areas, but the modelling table contains mostly urban orders.

~~~python
import pandas as pd

sample = pd.Series({
    "Urban": 900,
    "Rural": 100,
})

sample_percent = sample / sample.sum() * 100
print(sample_percent.round(1))
~~~

This tells us that 90% of the observed records are urban and 10% are rural. But to decide whether that is representative, we need a relevant reference.

Suppose the company has a trusted report showing that its overall orders are 60% urban and 40% rural. The comparison would be:

~~~python
reference_percent = pd.Series({
    "Urban": 60,
    "Rural": 40,
})

comparison = pd.DataFrame({
    "sample_percent": sample_percent,
    "reference_percent": reference_percent,
})

print(comparison)
~~~

The difference suggests that rural orders are underrepresented in the sample relative to the reference. The reference must itself be trustworthy and cover the same population and time period. Comparing incompatible definitions can create a false warning.

![Observed sample proportions are compared with reference population proportions.](./06-sample-vs-reference-proportions.svg)

## Check coverage across time

Data collection may change over time. A system may be introduced in one region before another, or a sensor may stop recording during a particular period.

A simple count by month can reveal gaps:

~~~python
orders["order_date"] = pd.to_datetime(orders["order_date"])

monthly_counts = (
    orders.set_index("order_date")
    .resample("MS")
    .size()
)

print(monthly_counts)
~~~

A missing month may mean no orders occurred, but it may also mean the export is incomplete or the system was offline. Verify the source before interpreting the gap.

Temporal coverage matters because demand, prices, weather, policies and user behaviour can change. A sample from one period may not reflect future conditions.

## Large samples can still be biased

A larger sample often reduces random sampling variability when the sampling process is appropriate. It does not automatically fix systematic selection problems.

If every response in a survey comes from one type of customer, collecting ten times as many responses from the same source may make the estimate more precise for that group while remaining wrong for the wider population.

Remember:

- **Sample size** asks how many observations were collected.
- **Representativeness** asks whether those observations cover the population relevant to the question.

They are different properties.

## A useful representativeness checklist

Before modelling, ask:

1. Who is the model intended to serve or predict for?
2. Which groups, regions, devices or time periods are present?
3. Which are absent or rare?
4. How were records selected, collected and filtered?
5. Were failures, cancellations or people who did not respond excluded?
6. Have collection rules changed?
7. Is there a trustworthy reference population against which coverage can be compared?
8. Will the model be used in a setting different from the one that produced the data?

If the answers reveal a gap, record it. Possible responses include collecting more representative data, narrowing the intended use, evaluating performance by group, or delaying deployment. Do not assume that simply reweighting or oversampling will solve every selection problem.

## Practical exercise

A public transport model is intended to estimate journey duration across an entire region. Its training data contains 8,000 urban journeys and 500 rural journeys. A planning report says that 55% of all journeys are urban and 45% are rural.

1. Calculate the urban and rural proportions in the training data.
2. Compare them with the reference proportions.
3. Identify which group appears underrepresented.
4. Give two possible reasons for the imbalance.
5. Explain why collecting more urban journeys alone does not necessarily solve it.
6. Suggest two checks to make before deciding how to address the coverage gap.

### Answer guidance

The sample contains 8,500 journeys. Urban is about 94.1% and rural is about 5.9%. Compared with the reference, rural journeys are substantially underrepresented. This might be because sensors are installed mainly in urban areas or rural journeys are less likely to be uploaded. Check whether the population definitions match, whether collection systems cover both groups, and whether the model is intended to serve both with similar reliability.

## Common mistakes

- Assuming a large dataset must be representative.
- Comparing percentages from populations defined differently.
- Ignoring groups or months that have few records.
- Treating a missing period as proof that no events occurred.
- Assuming a model will generalise to a group absent from training data.
- Using reweighting or oversampling without understanding why the sample is biased.
- Reporting one overall model score while ignoring important group coverage differences.

## Summary

A sample is representative only in relation to a defined population and collection process. Sampling bias occurs when selection makes some people or events systematically more likely to appear. Compare sample proportions with a trustworthy reference, inspect coverage across groups and time, and remember that more observations do not automatically correct systematic bias.

## Key terminology

- **Population:** The complete group the analysis is intended to describe.
- **Sample:** The observations collected from the population.
- **Coverage:** The groups, places and periods represented in the dataset.
- **Sampling bias:** Systematic distortion caused by the way observations are selected.
- **Selection bias:** Bias introduced when inclusion in the dataset depends on factors related to the analysis.
- **Representativeness:** How well the observed data reflect the relevant population.
- **Reference population:** A trustworthy description of the group against which sample coverage is compared.

## Knowledge check

1. What is the difference between a population and a sample?
2. What is sampling bias?
3. Why is a large sample not automatically representative?
4. What should be checked before comparing sample and reference percentages?
5. What might a missing month in a dataset mean?
6. Name one responsible response when an important group is underrepresented.

**Answers:** 1. Population is the full group; sample is the observed subset. 2. Systematic distortion from how observations are selected. 3. The selection process may still exclude important groups. 4. Definitions, time period and measurement methods. 5. No activity, incomplete export or collection failure, among other possibilities. 6. Collect representative data, narrow the intended use or assess the gap explicitly before modelling.

## Further reading

- [OpenIntro: Introduction to Modern Statistics](https://www.openintro.org/book/ims/)
- [Google Machine Learning: Dataset representation and sampling](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)
