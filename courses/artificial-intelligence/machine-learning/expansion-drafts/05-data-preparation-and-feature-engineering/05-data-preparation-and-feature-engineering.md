---
chapter_id: MACHINE-LEARNING-EXP05
title: "Data Preparation and Feature Engineering"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 260
order: 5
tags: "data-preparation,feature-engineering,encoding,scaling,imputation,feature-selection"
---

# Chapter 5 — Data Preparation and Feature Engineering

## Chapter purpose

A dataset can be correctly collected and carefully explored yet still be unsuitable for a learning algorithm. Numerical scales may be very different, categories may be stored as words, missingness may carry information, and useful patterns may be hidden in dates or combinations of columns. This chapter teaches learners to make those transformations deliberately.

The focus is **how to decide what a feature should mean and how to construct it responsibly**. It does not repeat the earlier lesson on cleaning duplicate rows, correcting malformed records or defining a table's grain. It also does not repeat the existing Chapter 8 lesson *Preprocessing Pipelines*, which demonstrates how to join transformers and a model with `ColumnTransformer` and `Pipeline`. Here, learners understand and test the individual preparation decisions before assembling them into a production-safe workflow.

## Learner profile and prerequisites

This chapter is intended for learners who can read a pandas DataFrame, distinguish input features (`X`) from the target (`y`), recognise missing values and explain why data is split before fitted transformations are learned.

**Prerequisites:** Chapter 2 — Data: The Raw Material; Chapter 3 — Your First Learning Algorithms; the staged Chapter 3 environment lessons on NumPy and pandas; and Chapter 4 — Understanding and Exploring Data.

## Learning outcomes

By the end of this chapter, learners will be able to:

- Design a transformation plan from the prediction question and the available-at-prediction-time information.
- Distinguish data cleaning from model-oriented feature preparation.
- Explain why missingness may be informative and compare defensible imputation choices.
- Select one-hot, ordinal or carefully justified alternative encoding for categorical variables.
- Decide when numerical scaling or distribution transformations help and when they are unnecessary.
- Investigate unusual observations without automatically deleting legitimate rare cases.
- Create date, ratio, count, interaction and domain-derived features without using future information.
- Apply simple feature filters and document their limitations.
- Keep every learned transformation and feature-selection decision inside the training boundary.
- Produce a feature specification that can be implemented in a scikit-learn pipeline.

## Chapter map

| Lesson | Title | Main competency |
|---|---|---|
| 1 | Build a Data Preparation Strategy | Order decisions, distinguish fixed rules from learned transformations, and protect prediction-time boundaries |
| 2 | Handle Missing Values for Learning | Choose imputation and missingness indicators based on meaning and evidence |
| 3 | Encode Categorical Features | Represent nominal, ordinal, rare and unseen categories appropriately |
| 4 | Scale and Transform Numerical Features | Match scaling and distribution transformations to the algorithm and feature shape |
| 5 | Investigate and Treat Outliers | Separate errors from rare valid cases and choose robust treatments |
| 6 | Engineer Useful Features | Derive time, ratio, count and interaction features using only available information |
| 7 | Select Features and Audit Readiness | Remove weak or invalid inputs, record decisions and prepare a reproducible feature specification |

## Detailed lesson specifications

### Lesson 1 — Build a Data Preparation Strategy

**Purpose:** Establish a repeatable decision process before changing columns. Learners map the prediction moment, data types, feature meaning, transformation timing and evaluation boundaries.

**Topics:** preparation versus cleaning; raw, validated and model-ready representations; prediction-time availability; fixed versus learned transformations; split-before-fit; transformation order; reversible and auditable changes.

**Practical work:** Create a transformation map for a delivery-delay prediction table. Identify what is known at dispatch time, what is only known after delivery, and which columns require transformation.

**Assessment evidence:** A one-page preparation plan containing the prediction moment, allowed inputs, transformation decisions and leakage risks.

### Lesson 2 — Handle Missing Values for Learning

**Purpose:** Move from general missing-data cleaning to practical, model-oriented choices. Learners decide when to impute, add an indicator, preserve missingness or exclude a feature.

**Topics:** missingness mechanisms (MCAR, MAR and MNAR at an intuitive level); mean, median, most-frequent and constant imputation; missingness indicators; missing targets; group-specific imputation risks; training-only statistics.

**Practical work:** Compare median imputation with a missingness flag on a synthetic customer dataset. Explain why a missing value is not automatically zero.

**Assessment evidence:** A missing-value decision table with justification, fitted boundary and possible bias.

### Lesson 3 — Encode Categorical Features

**Purpose:** Convert categories into representations that algorithms can use without inventing false numerical order.

**Topics:** nominal versus ordinal variables; one-hot encoding; ordinal encoding; binary flags; rare categories; unseen categories; high-cardinality caution; target encoding as an advanced technique with strict out-of-fold safeguards.

**Practical work:** Encode delivery region and satisfaction band, then inspect what information each encoding preserves or assumes.

**Assessment evidence:** An encoding decision matrix and a tested representation of training and unseen categories.

### Lesson 4 — Scale and Transform Numerical Features

**Purpose:** Understand why feature magnitude and distribution shape influence some algorithms more than others.

**Topics:** standardisation; min-max scaling; robust scaling; log and power transformations; skew; zero and negative values; distance-based and gradient-based models versus tree-based models; interpretability and unit changes.

**Practical work:** Compare raw and transformed delivery-value distributions, then reason about scaling for k-nearest neighbours, regularised linear models and decision trees.

**Assessment evidence:** A model-aware scaling recommendation with before/after summaries.

### Lesson 5 — Investigate and Treat Outliers

**Purpose:** Prevent mechanical deletion of rare but meaningful observations.

**Topics:** measurement error versus valid extremes; domain limits; IQR and robust summaries; clipping/winsorisation; transformations; robust estimators; segment-aware investigation; training-only thresholds; impact reporting.

**Practical work:** Review unusually long delivery durations and high order values. Decide which values need correction, flagging, robust treatment or retention.

**Assessment evidence:** An outlier log with evidence, action and sensitivity comparison.

### Lesson 6 — Engineer Useful Features

**Purpose:** Turn raw columns into meaningful signals while respecting when predictions are made.

**Topics:** date/time features; cyclic encoding; ratios and rates; counts and rolling summaries; interactions; domain knowledge; aggregation windows; point-in-time correctness; target leakage; feature naming and lineage.

**Practical work:** Create dispatch-hour, weekday, weekend, distance-per-stop and customer-history features from an event table. Exclude post-delivery fields.

**Assessment evidence:** A feature catalogue with formula, unit, availability time, business rationale and leakage check.

### Lesson 7 — Select Features and Audit Readiness

**Purpose:** Reduce redundant, irrelevant or invalid model inputs and prepare a defensible handoff to the pipeline workflow.

**Topics:** constant and near-constant features; duplicate columns; correlation as a diagnostic rather than a deletion law; filter and model-based selection; validation-based comparison; stability; feature availability; documentation and monitoring.

**Practical work:** Review a candidate feature set, remove identifiers and post-outcome fields, test a simple low-variance filter and write a final feature contract.

**Assessment evidence:** A signed-off feature readiness sheet and an implementation brief for the existing *Preprocessing Pipelines* lesson.

## Chapter practical project — Predict delivery delay responsibly

### Scenario

A courier service wants to estimate whether an order will arrive later than its promised delivery window. The prediction is made **when the order is dispatched**. The dataset contains order value, region, distance, dispatch time, customer history available before dispatch, traffic forecast, actual delivery duration and delivery status.

Learners must prepare features that would genuinely exist at dispatch time. Actual delivery duration, arrival time, final delay status and customer feedback after delivery are prohibited inputs because they are outcomes or post-outcome information.

### Required project outputs

1. A raw-column inventory with type, meaning, unit and availability time.
2. A missing-value plan with reasoned treatment and indicators where justified.
3. An encoding and scaling matrix tied to candidate algorithms.
4. An outlier investigation log and sensitivity comparison.
5. At least five engineered features with formulas and availability checks.
6. A feature selection record that excludes identifiers, target proxies and future information.
7. A final feature contract that can be implemented using the Chapter 8 preprocessing pipeline workflow.

### Suggested evaluation rubric

| Criterion | Weight |
|---|---:|
| Correct prediction-time boundary and leakage exclusions | 25% |
| Justified missing-value and categorical decisions | 20% |
| Model-aware numerical transformations | 15% |
| Evidence-based outlier decisions | 15% |
| Useful and reproducible engineered features | 15% |
| Clear documentation and reproducibility | 10% |

## Assessment blueprint

- 10 concept questions covering transformation choices, missingness, encoding, scaling and feature leakage.
- 3 short scenario decisions requiring learners to defend a treatment.
- 1 practical feature-audit task using the delivery-delay scenario.
- 1 written reflection: *Which feature would you remove even if it improved a validation score, and why?*

## Key terminology

| Term | Meaning |
|---|---|
| Imputation | Replacing or representing missing values using a defined rule |
| Missingness indicator | A feature recording whether an original value was absent |
| Nominal category | A category with no meaningful order |
| Ordinal category | A category with a meaningful order |
| One-hot encoding | Representing categories through separate binary indicator columns |
| Standardisation | Rescaling values using a centre and spread such as mean and standard deviation |
| Robust scaling | Scaling with statistics less sensitive to extreme values, often median and IQR |
| Feature engineering | Creating useful model inputs from available raw information |
| Feature selection | Choosing which candidate inputs to retain |
| Point-in-time correctness | Using only information that existed at the moment a prediction would be made |
| Target leakage | Allowing target or future information to influence model inputs or development |
| Feature lineage | A record of where a feature came from and how it was calculated |

## Chapter references and learning resources

Use the official documentation as a reference while completing the lessons:

- scikit-learn user guide — preprocessing data: https://scikit-learn.org/stable/modules/preprocessing.html
- scikit-learn user guide — imputation of missing values: https://scikit-learn.org/stable/modules/impute.html
- scikit-learn user guide — feature selection: https://scikit-learn.org/stable/modules/feature_selection.html
- pandas user guide — working with missing data: https://pandas.pydata.org/docs/user_guide/missing_data.html

The chapter introduces the reasoning behind transformations. The existing canonical lesson **Chapter 8, Lesson 2 — Preprocessing Pipelines** remains the reference for assembling imputation, scaling, encoding and a model into `ColumnTransformer` and `Pipeline`, including cross-validation-safe fitting. This chapter does not replace or duplicate that lesson.

## Completion checklist

- [ ] Complete all seven lessons and their exercises.
- [ ] Submit the delivery-delay feature catalogue.
- [ ] Explain every transformation and the information it learns.
- [ ] Verify that each feature exists at dispatch time.
- [ ] Produce a feature contract ready for implementation in a training pipeline.

## Status and integration note

This is a review-stage expansion manuscript under `expansion-drafts/`. It does not renumber or overwrite the existing 12-chapter canonical course, register new lesson IDs in the website, edit generated deployment seeds, or claim that the chapter is published. These changes must wait for the full 20-chapter migration map and integration audit.
