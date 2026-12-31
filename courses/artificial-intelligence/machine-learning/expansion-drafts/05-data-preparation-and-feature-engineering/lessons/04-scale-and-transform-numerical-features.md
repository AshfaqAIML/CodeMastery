---
lesson_id: MACHINE-LEARNING-EXP05-L04
title: "Scale and Transform Numerical Features"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 4
tags: "feature-scaling,standardisation,min-max,robust-scaling,skew"
---

# Scale and Transform Numerical Features

## Why this matters

Imagine comparing two distances: one measured in kilometres and one in metres. The journey may be exactly the same, but the numbers look very different. Some learning algorithms respond to the size of the numbers, not just to the underlying meaning.

Scaling and distribution transformations can make features easier for particular algorithms to use. They can also change the interpretation of a coefficient or hide the original measurement scale. A transformation should solve a defined problem, not be applied just because a model tutorial includes it.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why numerical feature scales matter for some algorithms.
- Compare standardisation, min-max scaling and robust scaling.
- Recognise skewed distributions and consider an appropriate transformation.
- Explain why scaling is important for distance-based and many gradient-based models.
- Explain why tree-based models often need less numerical scaling.
- Fit data-dependent scalers using training data only.

## Scale is not the same as meaning

Suppose a delivery model uses:

- distance in kilometres, ranging from 0.5 to 45;
- order value in rupees, ranging from 100 to 25,000;
- dispatch hour, ranging from 0 to 23.

The larger numbers in order value do not automatically make order value more important. They may simply use a larger unit. If an algorithm calculates distances between rows, the order-value column could dominate the distance because of its numerical scale.

**Feature scaling** changes the numerical range or spread of a feature. It does not make the feature more informative, correct an invalid value or remove a bias in the data.

![Three features with different units and ranges before scaling, followed by a common scale.](./04-why-scale-features.svg)

## Standardisation

**Standardisation** subtracts a feature's mean and divides by its standard deviation:

`z = (x - mean) / standard_deviation`

After standardisation, a value indicates how far it is from the training mean in standard-deviation units. The transformed feature often has a mean near 0 and a standard deviation near 1 on the data used to fit the scaler.

~~~python
import numpy as np
from sklearn.preprocessing import StandardScaler

X_train = np.array([[2.0], [4.0], [6.0], [8.0]])
X_future = np.array([[10.0]])

scaler = StandardScaler()
train_scaled = scaler.fit_transform(X_train)
future_scaled = scaler.transform(X_future)

print("Training mean learned:", scaler.mean_[0])
print("Training scale learned:", scaler.scale_[0])
print("Training values:", train_scaled.ravel())
print("Future value:", future_scaled.ravel())
~~~

Standardisation is commonly useful for linear models with regularisation, support vector machines, principal component analysis and many neural-network optimisation settings. It is also often a reasonable scale choice for distance-based methods, although the best representation depends on the features and task.

Standardisation does not make a skewed distribution symmetric. A few extreme values can still influence the mean and standard deviation.

## Min-max scaling

**Min-max scaling** maps values into a selected interval, often 0 to 1:

`x_scaled = (x - training_min) / (training_max - training_min)`

It can be useful when a model or workflow benefits from a bounded feature range.

~~~python
import numpy as np
from sklearn.preprocessing import MinMaxScaler

X_train = np.array([[10.0], [20.0], [30.0], [40.0]])
X_new = np.array([[50.0]])

scaler = MinMaxScaler()
train_scaled = scaler.fit_transform(X_train)
new_scaled = scaler.transform(X_new)

print("Training range:", scaler.data_min_[0], "to", scaler.data_max_[0])
print("Training values:", train_scaled.ravel())
print("New value:", new_scaled.ravel())
~~~

Notice that 50 becomes larger than 1 because the maximum value was learned from the training data and the new value exceeds that range. This is not a bug. It is a reminder that scaling does not guarantee future data stays inside the training interval.

Min-max scaling is sensitive to extreme values because the minimum and maximum determine the transformation.

## Robust scaling

**Robust scaling** commonly uses the median and interquartile range (IQR). The IQR is the third quartile minus the first quartile.

`x_robust = (x - training_median) / training_IQR`

Because the median and IQR are less sensitive to a small number of extreme observations than the mean and standard deviation, robust scaling can be useful when a feature has outliers that are legitimate or not yet resolved.

~~~python
import numpy as np
from sklearn.preprocessing import RobustScaler

X_train = np.array([[10.0], [11.0], [12.0], [13.0], [100.0]])
X_new = np.array([[15.0]])

scaler = RobustScaler()
train_scaled = scaler.fit_transform(X_train)
new_scaled = scaler.transform(X_new)

print("Training median:", scaler.center_[0])
print("Training IQR:", scaler.scale_[0])
print("Scaled training values:", train_scaled.ravel())
print("Scaled new value:", new_scaled.ravel())
~~~

Robust scaling does not remove the extreme observation or prove that it is valid. It simply uses a centre and spread that are less affected by it.

![Standard, min-max and robust scaling compared by their learned centres and sensitivity to extremes.](./04-scaling-methods-comparison.svg)

## Skewed distributions and transformations

A numerical feature is **skewed** when its distribution has a longer tail on one side. Transaction values, waiting times and customer spending are often right-skewed: most values are relatively small, while a few are much larger.

A log transformation can compress large positive values:

`x_transformed = log(1 + x)`

The +1 allows zero values to be included. It does not make negative values valid; decide how to handle negative values based on the feature's meaning.

~~~python
import numpy as np

order_values = np.array([100, 120, 140, 180, 250, 400, 900, 5000], dtype=float)
log_values = np.log1p(order_values)

print("Original:", order_values)
print("Log transformed:", np.round(log_values, 2))
~~~

A log transformation changes how differences are represented. A change from 100 to 200 and a change from 2,000 to 2,100 do not have the same transformed difference as they do on the original scale. This may be useful for modelling relative changes, but it can make explanations less direct.

Other power transformations can help with positive or mixed-sign data, but they introduce additional modelling choices. Always inspect the before-and-after distributions and retain the original units for reporting where needed.

## Which algorithms care about scale?

| Algorithm family | Does scaling commonly matter? | Reason |
|---|---|---|
| k-nearest neighbours | Yes | Distances can be dominated by large-scale features |
| Support vector machines | Usually | Geometry and optimisation depend on feature magnitudes |
| Regularised linear models | Usually | Penalties can treat coefficients unevenly when feature scales differ |
| PCA | Usually | Large-variance features can dominate components |
| Neural networks | Often | Feature scales can affect optimisation and numerical stability |
| Decision trees | Usually less | Splits compare thresholds within one feature at a time |
| Random forests / tree boosting | Usually less | Tree splits are largely invariant to monotonic rescaling of one feature |

This table is a guide, not an absolute law. Tree models may still benefit from transformations for other reasons, and scaling does not resolve poor feature definitions.

## Train-only fitting applies to scalers too

A scaler learns statistics such as the mean, standard deviation, minimum, maximum, median or IQR. Calculate these using training data only.

Do not scale the full dataset first and then create a train/test split. That allows evaluation data to influence the learned scale. Use `fit_transform` on the training set and `transform` on validation, test and future data.

The existing Chapter 8 *Preprocessing Pipelines* lesson demonstrates how to keep this sequence inside a pipeline and cross-validation. This lesson focuses on choosing the method rather than repeating the full pipeline implementation.

## Exercise — choose a transformation

For each situation, recommend a starting point and explain the limitation:

1. A k-nearest-neighbours model uses distance in kilometres and annual spending in rupees.
2. A tree-based classifier uses customer age and transaction value.
3. A regularised linear model uses two numerical columns with very different units.
4. A strictly positive transaction-value feature has a long right tail.
5. A feature contains valid extreme values and must retain their order.

**Answer guidance:** Scaling is usually important in 1 and 3. It is often unnecessary solely for tree splits in 2. A log transformation may be worth evaluating in 4. Robust scaling may be a candidate in 5, but the correct choice depends on the model and whether the extremes are valid.

## Knowledge check

1. What information does standardisation use when it is fitted?
2. Why can min-max scaling produce a future value above 1?
3. Which statistics make robust scaling less sensitive to extremes?
4. Why can a tree model often work without standard scaling?
5. Why should distribution plots be compared before and after a transformation?

## Summary

Scaling changes the numerical representation of a feature, not its underlying truth. Choose a method based on the algorithm, feature distribution and interpretation requirements. Fit every data-dependent scaler on training data and apply it unchanged to evaluation and future data.

## Glossary

- **Standardisation:** centring and scaling using the mean and standard deviation.
- **Min-max scaling:** mapping values using a fitted minimum and maximum.
- **Robust scaling:** centring and scaling using robust statistics such as median and IQR.
- **Skew:** asymmetry in a distribution.
- **IQR:** the third quartile minus the first quartile.
- **Log transformation:** a transformation that compresses large positive values.

## Further reading

- scikit-learn — preprocessing data: https://scikit-learn.org/stable/modules/preprocessing.html
- scikit-learn — StandardScaler: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html
- scikit-learn — RobustScaler: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.RobustScaler.html
