---
lesson_id: MACHINE-LEARNING-EXP05-L05
title: "Investigate and Treat Outliers"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 35
order: 5
tags: "outliers,robust-statistics,clipping,winsorisation,data-quality"
---

# Investigate and Treat Outliers

## Why this matters

A delivery time of 240 minutes may look extreme when most deliveries take less than an hour. It could be a broken sensor, a wrong unit, a legitimate remote destination or a major disruption. The number alone does not tell you which explanation is correct.

Outlier treatment is a decision under uncertainty. If you delete every unusual observation, you may remove the very situations the model must learn to handle.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a data error from a valid extreme observation.
- Use summary statistics and the interquartile range to flag unusual values.
- Compare retention, correction, flagging, clipping and robust modelling.
- Explain the limitations of automatic outlier rules.
- Fit data-derived thresholds on training data only.
- Report the effect of an outlier treatment.

## An outlier is not automatically an error

An **outlier** is an observation that is unusually distant from much of the data under a chosen definition. The definition depends on the feature, population and method.

Consider these examples:

- A recorded customer age of 430 is likely invalid under an ordinary human-age definition.
- A delivery time of 240 minutes may be a legitimate rare event.
- An order value of ₹150,000 may be a luxury purchase rather than a mistake.
- A sensor value of 999 may be an error code rather than a real measurement.

An unusual value should trigger an investigation, not an automatic delete instruction.

## Use context before a numerical rule

Start with the data dictionary, unit, source system and business process. Check whether the value violates a documented rule. Compare the record with its source, relevant groups and nearby observations.

The same numeric value can be normal in one context and invalid in another. An outdoor temperature below zero is reasonable in winter; an indoor freezer reading of 80°C may indicate a serious sensor or unit problem.

The first cleaning lesson already explains data-quality investigation. Here the emphasis is on deciding whether a rare but valid observation should be represented differently for a model.

## The IQR rule as a flagging tool

The interquartile range is:

`IQR = Q3 - Q1`

A common exploratory rule flags values below:

`Q1 - 1.5 × IQR`

or above:

`Q3 + 1.5 × IQR`

This rule creates a convenient flag. It does not establish that a row is wrong or should be removed.

~~~python
import pandas as pd

delivery_minutes = pd.Series([
    18, 21, 24, 25, 27, 28, 30, 31, 33, 35,
    36, 38, 41, 44, 47, 52, 65, 78, 120, 240
])

q1 = delivery_minutes.quantile(0.25)
q3 = delivery_minutes.quantile(0.75)
iqr = q3 - q1

lower = q1 - 1.5 * iqr
upper = q3 + 1.5 * iqr

flagged = delivery_minutes[
    (delivery_minutes < lower) | (delivery_minutes > upper)
]

print("Lower fence:", lower)
print("Upper fence:", upper)
print("Flagged values:", flagged.tolist())
~~~

The result depends on the data distribution and the chosen convention. A naturally heavy-tailed feature may produce many legitimate values beyond the fences.

![Outlier review separates unusual observations from verified errors before choosing a treatment.](./05-outlier-review-process.svg)

## Treatment options

| Option | What it does | When it may be reasonable | Risk |
|---|---|---|---|
| Retain | Keep the value unchanged | It is valid and important to the task | Can strongly affect some models |
| Correct | Replace an error using a verified source | The original value is demonstrably wrong | Guessing a correction creates false data |
| Flag | Add a feature recording an unusual value | The unusual condition may carry information | A flag can become a proxy for source or group |
| Clip / cap | Limit values to selected lower and upper thresholds | A model is too sensitive to extremes and the threshold is defensible | Hides the magnitude beyond the cap |
| Transform | Compress a skewed distribution, such as with a log | Values are positive and multiplicative scale is meaningful | Changes interpretation and may not suit negatives |
| Use a robust model or loss | Reduce sensitivity to extreme residuals | Extreme outcomes are valid but influence ordinary fitting too strongly | Does not fix incorrect records |

**Clipping** is sometimes called winsorisation when extreme values are replaced by percentile-based limits. If thresholds are estimated from the data, learn them from training data only.

## A training-only clipping example

This simple example estimates the 5th and 95th percentiles from the training values and applies the same limits to a new batch.

~~~python
import numpy as np

train = np.array([10, 12, 14, 15, 16, 18, 20, 22, 24, 150], dtype=float)
future = np.array([8, 17, 90, 200], dtype=float)

lower, upper = np.quantile(train, [0.05, 0.95])

train_clipped = np.clip(train, lower, upper)
future_clipped = np.clip(future, lower, upper)

print("Training limits:", lower, upper)
print("Clipped training:", train_clipped)
print("Clipped future:", future_clipped)
~~~

The future values do not determine the thresholds. This preserves the training boundary. In a production workflow, record the fitted limits, the reason for choosing them and how many future observations are clipped.

## Compare the effect rather than hiding it

Before adopting a treatment, compare:

- Number and percentage of observations affected.
- Which groups or time periods are affected.
- Model performance and error patterns before and after treatment.
- Whether the treatment changes the representation of important rare events.
- Whether the threshold is stable across training samples or time periods.

If capping 3% of delivery times improves average validation error but makes the model much worse for genuinely late deliveries, the decision may be unacceptable for the business. A single aggregate score cannot show every consequence.

## Avoid leakage when detecting or clipping

A global percentile or IQR threshold is learned from the dataset. If you calculate it using training, validation and test together, information from the evaluation sets influences the transformation.

For a fair evaluation:

1. Split data using the strategy chosen for the problem.
2. Estimate any data-derived threshold on the training data.
3. Apply the stored threshold to validation and test data.
4. Compare candidate treatments using validation or cross-validation.
5. Keep the final test set untouched until the chosen approach is fixed.

A threshold that comes from a documented physical or business limit may be a fixed rule rather than a learned statistic. It still needs to be justified and available in the deployment setting.

## Practice task — high order values

A retailer's order values range from ₹150 to ₹45,000. A few orders exceed ₹200,000. Create a review table with at least three possible explanations and select an action for each. Do not assume all high values are incorrect.

**Answer guidance:** Confirm whether the values represent the expected currency and whether refunds, bulk orders or multiple currencies are included. A verified currency conversion error may be corrected from source. A legitimate bulk order should usually remain, perhaps with a transformation or robust model. An unresolved suspicious record should be flagged and investigated, not silently deleted.

![Different treatments preserve or modify different aspects of an unusual observation.](./05-outlier-treatment-options.svg)

## Knowledge check

1. Does the IQR rule prove that an observation is invalid?
2. What is the difference between correction and clipping?
3. Why might deleting extreme delivery times damage the model?
4. When should clipping thresholds be estimated?
5. What should be reported when an outlier treatment is introduced?

## Summary

Outliers are unusual observations, not automatic mistakes. Investigate their source and meaning before selecting a treatment. Retain valid rare events when they matter, correct only with evidence, and fit any data-derived threshold on training data alone.

## Glossary

- **Outlier:** an observation unusually distant from much of a dataset under a chosen method.
- **IQR:** the difference between the third and first quartiles.
- **Clipping:** limiting values to lower and upper thresholds.
- **Winsorisation:** replacing extreme values with selected boundary values.
- **Robust method:** a method designed to be less sensitive to unusual observations.

## Further reading

- scikit-learn — robust scaling and preprocessing: https://scikit-learn.org/stable/modules/preprocessing.html
- NIST/SEMATECH e-Handbook — exploratory data analysis: https://www.itl.nist.gov/div898/handbook/eda/eda.htm
