---
chapter_id: MACHINE-LEARNING-EDA-CH04
chapter_number: 4
title: "Understanding and Exploring Data"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
order: 4
---

# Chapter 4 — Understanding and Exploring Data

## Chapter Overview

Before choosing an algorithm, investigate the information the algorithm will receive. Exploratory data analysis, usually shortened to **EDA**, is the practical process of asking questions of a dataset, calculating useful summaries, drawing charts and recording what the evidence does and does not show.

You have already learned how a dataset is structured, how to choose features and a target, how to recognise data-quality problems, and how to protect an unseen evaluation set. You have also learned the mathematical meaning of averages, spread, probability and vectors, and how to inspect a table and create basic plots in Python.

This chapter builds on those foundations. It focuses on how to conduct an organised investigation: understand numerical distributions, inspect categories and missingness, study relationships, compare groups, assess whether a sample represents the population of interest, and communicate findings without overclaiming.

## Why This Chapter Matters

A dataset can look clean and still be unsuitable for a prediction task. Averages can hide important groups. A relationship can be driven by a third variable. A sample can omit the people or situations the model will later encounter. A chart can look impressive while answering no useful question.

EDA helps you discover these issues before they become model errors. It does not prove that a model will work, and it does not replace validation. It helps you decide what to investigate next and whether the data can support the question you want to ask.

## Prerequisites

- Chapter 2 — Mathematics for Machine Learning: descriptive statistics, distributions, probability, vectors and functions.
- Chapter 3 — Python and the ML Development Environment: NumPy, pandas, Matplotlib and basic scikit-learn workflow.
- Chapter 2's original data-preparation lessons: table grain, features and labels, cleaning decisions and honest splitting.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Plan an EDA investigation around a clear question, a defined population and a stated prediction or analysis goal.
- Use numerical summaries and plots together to describe feature distributions.
- Inspect category frequencies, rare categories and missingness patterns.
- Explore relationships using scatter plots, grouped summaries, box plots and cross-tabulations.
- Recognise confounding, Simpson's paradox at an introductory level, and the difference between association and causation.
- Compare data coverage across groups and time periods to identify possible sampling bias.
- Distinguish a real pattern from a pattern created by small sample sizes, unusual records or selective data collection.
- Produce a concise, reproducible EDA report that separates observations, interpretations, limitations and next steps.

## Chapter Concepts

1. Planning an EDA investigation
2. Exploring numerical distributions
3. Exploring categories and missingness
4. Exploring relationships between variables
5. Comparing groups and multivariable patterns
6. Sampling bias, coverage and data representativeness
7. A reproducible end-to-end EDA report

## Lessons

1. [Planning an Exploratory Data Analysis](./lessons/01-planning-an-exploratory-data-analysis.md) — **review manuscript**
2. [Exploring Numerical Distributions](./lessons/02-exploring-numerical-distributions.md) — **review manuscript**
3. [Exploring Categories and Missingness](./lessons/03-exploring-categories-and-missingness.md) — **review manuscript**
4. [Exploring Relationships Between Variables](./lessons/04-exploring-relationships-between-variables.md) — **review manuscript**
5. [Comparing Groups and Multivariable Patterns](./lessons/05-comparing-groups-and-multivariable-patterns.md) — **review manuscript**
6. [Sampling Bias and Data Representativeness](./lessons/06-sampling-bias-and-representativeness.md) — **review manuscript**
7. [Building a Reproducible EDA Report](./lessons/07-building-a-reproducible-eda-report.md) — **review manuscript**

## Practical Activities

Use a small, clearly labelled retail dataset to:

1. Write the analysis question, unit of observation, target if applicable, population and period covered.
2. Compare mean and median with a histogram and box plot; explain any skew or unusual values.
3. Calculate category counts and proportions, then inspect whether missingness differs across categories.
4. Compare two numerical variables with a scatter plot and correlation summary; list alternative explanations.
5. Group a numerical outcome by region and product category, then inspect whether the overall pattern differs by subgroup.
6. Compare the records collected with the population the analysis is meant to represent.
7. Produce an EDA report with charts, observations, limitations and proposed next checks.

## Chapter Assessment

Suggested assessment: 50 points.

- 8 points: question framing, population and unit of observation
- 8 points: numerical distributions and summary interpretation
- 7 points: categorical and missingness analysis
- 8 points: bivariate relationship analysis
- 7 points: grouped and multivariable comparisons
- 5 points: coverage and sampling-bias reasoning
- 7 points: final report quality, reproducibility and cautious conclusions

The final report must include the dataset description, analysis questions, key tables and charts, written observations, limitations and next steps. Every chart must have a clear title, labelled axes and units where applicable. Synthetic teaching data must be identified as synthetic.

## Key Takeaways

- EDA starts with a question; a large collection of charts is not a plan.
- Numerical summaries and plots complement each other. Neither is sufficient alone.
- Missingness can differ between groups and may reveal how data were collected.
- Correlation and visible patterns do not establish causation.
- Overall summaries can hide subgroup differences.
- A large dataset is not automatically representative of the people or events that matter.
- EDA findings are provisional. They guide cleaning, feature design and modelling, but must be checked with appropriate validation.
- A good EDA report explains what was observed, what remains uncertain and what should happen next.

## Further Reading

- pandas, [Visualisation](https://pandas.pydata.org/docs/user_guide/visualization.html)
- Matplotlib, [Pyplot tutorial](https://matplotlib.org/stable/tutorials/pyplot.html)
- scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
- OpenIntro, [Introduction to Modern Statistics](https://www.openintro.org/book/ims/)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)

## Integration Note

This chapter is staged under `expansion-drafts/` because the original 12-chapter source sequence is still being mapped into the proposed 20-chapter curriculum. Its intended position is Chapter 4, after Mathematics and the ML development environment. Existing lesson paths, IDs and published content remain unchanged. This chapter is not registered in the website and is not published.
