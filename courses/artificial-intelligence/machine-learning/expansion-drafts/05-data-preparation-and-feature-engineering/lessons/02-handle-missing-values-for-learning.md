---
lesson_id: MACHINE-LEARNING-EXP05-L02
title: "Handle Missing Values for Learning"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 2
tags: "missing-values,imputation,missingness-indicator,sklearn"
---

# Handle Missing Values for Learning

## Why this matters

A blank field is not a measurement. It is evidence that a measurement was not recorded or is not available. Replacing every blank with zero may turn “unknown distance” into “the journey was zero kilometres”. That creates a false fact.

The earlier cleaning lesson explains how to inspect missingness and decide whether a source record needs correction or review. This lesson focuses on the modelling decision: how an algorithm can work with incomplete features while preserving useful information and avoiding leakage.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why missingness can have different causes.
- Distinguish missing completely at random, missing at random and missing not at random at an intuitive level.
- Compare mean, median, most-frequent and constant imputation.
- Explain when a missingness indicator may be useful.
- Use training-only imputation in scikit-learn.
- Recognise why missing targets need different treatment from missing features.

## Missingness has a cause

Suppose a delivery dataset has a missing traffic measurement. Several explanations are possible:

- The traffic sensor failed randomly.
- Data is more likely to be unavailable in remote regions.
- Measurements are missing during severe congestion because the sensor system is overloaded.

These situations are not equivalent. If missingness is related to the region, infrastructure or true traffic level, the missingness pattern may carry information or introduce bias.

Three common statistical descriptions are:

| Name | Intuitive meaning | Example |
|---|---|---|
| MCAR — Missing Completely At Random | Missingness is unrelated to the measured or unmeasured values | A random network interruption removes a few records |
| MAR — Missing At Random | Missingness is related to information that is observed | Traffic data is more often missing in a known remote region |
| MNAR — Missing Not At Random | Missingness depends on the unseen value or an unobserved cause | Very high readings are more likely to be suppressed by a failing sensor |

These labels are simplified descriptions of assumptions, not labels that can always be identified from one table. In real work, investigate the collection process and compare missingness across groups.

![Three conceptual missingness mechanisms and the kinds of causes they represent.](./02-missingness-mechanisms.svg)

## Choose an imputation rule deliberately

**Imputation** means replacing missing values with a defined estimate or placeholder so that a model can process the feature.

| Method | Suitable context | Limitation |
|---|---|---|
| Mean | Numerical values that are reasonably symmetric and not dominated by extremes | Sensitive to outliers |
| Median | Numerical values with skew or extreme observations | Can reduce variation and does not recover the true value |
| Most frequent | Categorical or discrete values when a common category is a defensible fallback | Can over-represent the most common category |
| Constant such as Unknown | Missing category is meaningful or a distinct missing state is useful | Adds a synthetic category that may be rare at prediction time |
| Keep missing | The model or method can handle missing values natively | Not every estimator supports missing inputs |

No imputer knows the missing value. It applies a consistent approximation. Always record the rule and its limitations.

### Mean and median example

~~~python
import numpy as np
from sklearn.impute import SimpleImputer

values = np.array([[10.0], [11.0], [12.0], [13.0], [100.0], [np.nan]])

mean_imputer = SimpleImputer(strategy="mean")
median_imputer = SimpleImputer(strategy="median")

mean_filled = mean_imputer.fit_transform(values)
median_filled = median_imputer.fit_transform(values)

print("Mean replacement:", mean_imputer.statistics_[0])
print("Median replacement:", median_imputer.statistics_[0])
print("Mean-filled final value:", mean_filled[-1, 0])
print("Median-filled final value:", median_filled[-1, 0])
~~~

The unusually large value 100 pulls the mean upward more strongly than the median. This does not make median universally correct; it shows why distribution shape matters.

## A missingness indicator can preserve a clue

Imagine that a customer has no recorded previous-order count. Replacing this blank with the median count may hide the fact that the customer is new or that history was unavailable.

A **missingness indicator** is an additional binary feature:

- 1 means the original value was missing.
- 0 means the original value was present.

The imputed feature gives the model a usable numerical value, while the indicator preserves the fact that the value was absent.

~~~python
import numpy as np
from sklearn.impute import SimpleImputer

train = np.array([[2.0], [np.nan], [5.0], [8.0], [np.nan]])
valid = np.array([[np.nan], [4.0]])

imputer = SimpleImputer(strategy="median", add_indicator=True)

train_ready = imputer.fit_transform(train)
valid_ready = imputer.transform(valid)

print("Training columns: imputed value, missing flag")
print(train_ready)
print("Validation:")
print(valid_ready)
~~~

The indicator is not automatically helpful. It may encode a data-collection process that changes later, or it may act as a proxy for a sensitive or unfair group. Add it only when there is a plausible reason and compare its effect during validation.

## Missing features and missing targets are different

If a feature is absent, an imputation or native missing-value method may allow the row to be used.

If a supervised target is absent, the correct answer for that training example is unknown. Do not invent a target label through ordinary feature imputation. A row with an unknown target generally cannot contribute to standard supervised loss calculation, although it may still be useful for unsupervised analysis or later label recovery.

Also be careful with rows where the target is known only after a delay. Do not treat a pending outcome as a negative outcome just because it has not yet arrived.

## Fit the imputer only on training data

Imputation values are estimated from data. Therefore, the imputer must learn from the training set and then apply the same rule to validation and test examples.

~~~python
import numpy as np
from sklearn.impute import SimpleImputer

X_train = np.array([[2.0], [4.0], [8.0], [np.nan], [10.0]])
X_valid = np.array([[np.nan], [6.0]])
X_test = np.array([[3.0], [np.nan]])

imputer = SimpleImputer(strategy="median")

X_train_ready = imputer.fit_transform(X_train)
X_valid_ready = imputer.transform(X_valid)
X_test_ready = imputer.transform(X_test)

print("Median learned from training:", imputer.statistics_[0])
print("Training:", X_train_ready.ravel())
print("Validation:", X_valid_ready.ravel())
print("Test:", X_test_ready.ravel())
~~~

The same training median is used for every set. This provides a stable rule that can be reproduced for future records.

The existing Chapter 8 lesson *Preprocessing Pipelines* shows how an imputer can be placed inside a larger pipeline. Do not fit a separate imputer on the complete dataset before splitting it.

## Group-specific imputation requires care

It may seem reasonable to replace missing distance with the median distance for the same region. This can be useful when regions genuinely have different distance distributions. However, it introduces extra questions:

- Is the region known at prediction time?
- Does every region have enough training examples?
- What happens for a region not seen during training?
- Is the group median stable across time?
- Could the group itself be a proxy for an unfair or sensitive distinction?

A group-specific rule must be learned from training data and have a fallback for groups with too few observations. It should be justified and tested rather than added automatically.

## Practical exercise — customer tenure

A subscription service has a `tenure_months` feature. Some missing values mean a customer joined before digital records began; others mean the account ID could not be matched.

Propose a strategy for each cause. Should they be treated identically? Should a missingness indicator be added? What evidence would you check before deciding?

**Answer guidance:** The causes have different meanings. A documented unknown start date may need a distinct missingness flag or a carefully justified constant/imputation approach. A failed join is a data-quality issue that may be recoverable from the source and should not automatically be imputed. Compare missingness by cohort and source system. Ensure all fitted estimates are learned from training data.

![A decision path for investigating whether a missing value can be recovered or needs a justified modelling treatment.](./02-imputation-decision-path.svg)

## Knowledge check

1. Why is replacing a missing age with zero usually misleading?
2. How does median imputation differ from mean imputation?
3. What information can a missingness indicator preserve?
4. Why should the imputer be fitted on the training set only?
5. Why is a missing target not normally imputed like a missing feature?

## Summary

Missing values have causes. Choose a treatment that is consistent with the meaning of the feature, document what it cannot recover, and consider whether missingness itself contains useful information. Fit any data-derived imputation rule on training data only and apply that rule unchanged to evaluation and future records.

## Glossary

- **Imputation:** a rule for replacing or representing missing values.
- **Missingness indicator:** a feature that records whether a value was absent.
- **MCAR:** missingness unrelated to observed or unobserved values under the stated model.
- **MAR:** missingness related to observed information.
- **MNAR:** missingness related to unseen values or unobserved factors.
- **Training-only fit:** estimating transformation parameters from training data and nowhere else.

## Further reading

- scikit-learn — imputation of missing values: https://scikit-learn.org/stable/modules/impute.html
- pandas — missing data: https://pandas.pydata.org/docs/user_guide/missing_data.html
