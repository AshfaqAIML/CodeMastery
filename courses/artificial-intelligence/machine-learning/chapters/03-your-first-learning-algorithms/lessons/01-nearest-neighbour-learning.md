---
lesson_id: MACHINE-LEARNING-CH03-L01
title: "Nearest-Neighbour Learning"
chapter_id: MACHINE-LEARNING-CH03
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 35
order: 1
tags: "knn,nearest-neighbours,distance,regression,scaling"
---

# Nearest-Neighbour Learning

## Why this matters

Imagine moving to a new town and wanting to estimate the rent for an apartment. You find three apartments nearby that are similar in size and condition. Their rents give you a reasonable starting estimate for the apartment you are considering.

Nearest-neighbour learning uses this same idea. It looks at examples that are most similar to a new example and uses their known answers to make a prediction.

This is one of the easiest machine-learning methods to understand because you can perform a prediction by hand. You will calculate distances, choose nearby examples, and combine their answers before asking Python to do the same work.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain nearest-neighbour learning using an everyday analogy.
- Calculate the distance between simple examples.
- Use k nearest examples to estimate a numerical target.
- Explain how changing k changes a prediction.
- Describe why feature scale, irrelevant columns and high-dimensional data matter.
- Train and use a k-nearest-neighbour regressor in scikit-learn.

## Prerequisites

Chapter 2 — Data: The Raw Material. You should know what rows, features and labels are, how to separate X from y, and why model evaluation needs unseen examples.

## The idea: ask nearby examples

**Nearest-neighbour learning** makes a prediction for a new example by finding similar examples in the training data. The word *neighbour* means an example that is close according to a chosen distance rule.

Think about asking three nearby shopkeepers what a fair price is for a used bicycle. You would pay more attention to shopkeepers selling bicycles of a similar type and condition than to someone selling a completely different product.

In machine learning, each recorded example has feature values. The algorithm compares the new example's feature values with the examples it already has. It finds the closest ones and uses their known labels to make a prediction.

The method is commonly called **k-nearest neighbours**, shortened to **kNN**:

- **Nearest** means closest according to a distance measure.
- **Neighbours** are the training examples selected as similar.
- **k** is the number of neighbours to use.

If k = 1, the prediction uses the single closest example. If k = 3, it uses the three closest examples. The value of k is chosen by the person building the model; it is not automatically discovered by the algorithm.

![A new query point uses its three closest training examples to form a prediction.](./01-knn-neighbours.svg)

## A small house-price example

Suppose a learner collects records of houses in the same general area. To keep the first calculation simple, use only floor area as the feature.

| House | Floor area (m²) | Recorded sale price (₹ lakh) |
|---|---:|---:|
| A | 50 | 20 |
| B | 60 | 24 |
| C | 70 | 28 |
| D | 80 | 31 |
| E | 90 | 35 |

A new house has an area of 75 square metres. We want an estimated sale price.

### Step 1: Calculate distances

There is only one feature, so distance is the difference between the two areas:

[
d(x, x_i) = |x - x_i|
]

For the new house, x = 75:

| Training house | Area | Distance from 75 |
|---|---:|---:|
| A | 50 | 25 |
| B | 60 | 15 |
| C | 70 | 5 |
| D | 80 | 5 |
| E | 90 | 15 |

The closest two examples are C and D, both at a distance of 5. The next closest is either B or E, both at a distance of 15. A tie at the boundary can be handled by the implementation's neighbour selection; to keep the hand calculation clear, assume B is selected as the third neighbour.

### Step 2: Choose k = 3

The selected sale prices are:

- House C: ₹28 lakh
- House D: ₹31 lakh
- House B: ₹24 lakh

With equal weighting, the prediction is their average:

[
hat{y} = rac{28 + 31 + 24}{3}
= rac{83}{3}
approx 27.67
]

The estimated price is approximately **₹27.67 lakh**.

This is a model prediction, not a promise of the price. The small example ignores factors such as exact location, age, condition, legal status and market timing. Real house-price work needs much more careful data.

## What happens when k changes?

The number of neighbours controls how local the prediction is.

- With a very small k, the model listens to only a few examples. A single unusual example can strongly affect the result.
- With a larger k, the model averages over more examples. The prediction may become smoother, but it can include examples that are less similar to the new case.

For the same 75 m² house:

| k | Neighbour prices used | Prediction |
|---:|---|---:|
| 1 | one closest example | ₹28 lakh or ₹31 lakh, depending on tie handling |
| 3 | 28, 31, 24 | ₹27.67 lakh |
| 5 | 20, 24, 28, 31, 35 | ₹27.60 lakh |

The table demonstrates that changing k changes which examples influence the answer. A value of k = 1 can be very sensitive to one training record. A value of k = 5 is more stable in this small table, but may blur local differences.

There is no single best k for every dataset. It should be selected using training and validation data, not by repeatedly checking the final test set. Chapter 2 explained why the test set must remain outside development decisions.

## How distance is measured

For one numerical feature, distance is simple subtraction. With several numerical features, the algorithm needs a rule for combining differences.

A common rule is **Euclidean distance**. It is the straight-line distance between two points, like measuring the shortest route across an open field rather than walking along street corners.

For two features, such as floor area and distance to the city centre:

[
d(a,b) = sqrt{(a_1-b_1)^2 + (a_2-b_2)^2}
]

For more features, the same idea extends by adding the squared difference for each feature before taking the square root.

The choice of distance matters. Two houses may be close in floor area but far apart in location. Two customers may be similar in purchase frequency but very different in spending. The distance rule defines what the model considers “similar”.

## Why feature scale matters

Imagine comparing two things:

- Floor area, measured in square metres, may range from 30 to 300.
- Number of bedrooms may range from 1 to 6.

If you calculate distance directly, a difference of 100 square metres can dominate a difference of 2 bedrooms. This is not automatically wrong, but it means the scale of the measurements controls their influence.

A common solution is **feature scaling**. Scaling changes numerical features to comparable ranges. One popular method, standardisation, subtracts the training mean and divides by the training standard deviation:

[
z = rac{x - mu}{sigma}
]

Here, μ is the mean and σ is the standard deviation calculated from the training data. After standardisation, a value indicates how far it is from the training mean in standard-deviation units.

Important: learn the mean and standard deviation from training data only, then apply those same values to validation and test data. Chapter 2 introduced this training boundary; later you will use preprocessing pipelines to make it safer.

## Other practical considerations

### Unhelpful features

If you include an irrelevant column, the distance may treat examples as different for a reason that has nothing to do with the target. A random record number should not normally make two houses less similar.

Select features based on the prediction question, the prediction time and evidence about what matters. Do not include columns just because they exist.

### Missing values

A distance calculation usually needs numerical values. Missing measurements therefore need a defined treatment before the model can compare examples. Use a training-fitted imputation step rather than filling blanks with arbitrary values.

### Many features

When a dataset has a very large number of features, distances can become less useful: many points may seem similarly far apart. This is often called the **curse of dimensionality**. In beginner language, adding more and more measurements can make “nearby” examples harder to distinguish meaningfully.

### Prediction cost and storage

Many nearest-neighbour methods keep the training examples and search them when a new prediction arrives. This makes the method easy to update by adding examples, but prediction can require searching a large collection. Efficient search structures can help, but they do not remove every scaling limit.

## Train a kNN regressor in Python

The scikit-learn library provides KNeighborsRegressor for numerical predictions. Install the libraries if necessary:

~~~bash
python -m pip install numpy scikit-learn
~~~

This example reproduces the house-price table:

~~~python
import numpy as np
from sklearn.neighbors import KNeighborsRegressor

# One feature: floor area in square metres.
X_train = np.array([[50], [60], [70], [80], [90]], dtype=float)

# Target: historical sale price in lakh rupees.
y_train = np.array([20, 24, 28, 31, 35], dtype=float)

model = KNeighborsRegressor(n_neighbors=3, weights="uniform")
model.fit(X_train, y_train)

new_house = np.array([[75]], dtype=float)
prediction = model.predict(new_house)

print(f"Estimated price: ₹{prediction[0]:.2f} lakh")
~~~

Because the query is exactly between two training examples and the third-neighbour boundary also contains a tie, an implementation may choose a particular tied record when selecting the three neighbours. If you need to reproduce a hand-selected tie exactly, inspect the neighbour indices with the kneighbors method and document the tie rule. The main lesson is that tie handling is part of the prediction procedure, not a hidden guarantee of a unique answer.

Now compare several values of k:

~~~python
for k in [1, 3, 5]:
    model = KNeighborsRegressor(n_neighbors=k)
    model.fit(X_train, y_train)
    value = model.predict([[75]])[0]
    print(f"k={k}: ₹{value:.2f} lakh")
~~~

You should inspect which neighbours the library selected if a tie occurs. Small examples make the method transparent, while a real project needs more data and a validation process.

## A quick preview of classification

So far, the target has been a number, so we used kNN regression. Nearest neighbours can also predict a category. In that case, the model can look at the neighbours' known categories and choose the most common one.

For example, if three nearby email examples have labels Spam, Spam and Not spam, a simple majority vote predicts Spam. This is called k-nearest-neighbour classification. You will study classification carefully in Chapter 4.

## Practical exercise

A learner wants to estimate the monthly rent of a 65 m² apartment. Use this small set of examples:

| Apartment | Area (m²) | Monthly rent (₹ thousand) |
|---|---:|---:|
| A | 45 | 8 |
| B | 55 | 10 |
| C | 60 | 11 |
| D | 70 | 13 |
| E | 80 | 16 |

Complete these tasks before reading the guidance:

1. Calculate the distance from 65 m² to each apartment.
2. Identify the two closest apartments.
3. Use k = 3, choosing C, D and B, to calculate the average-rent prediction.
4. Calculate the prediction using all five apartments (k = 5).
5. Explain one reason why the result is only an estimate.
6. Name two additional house features that might improve a real rent model.

### Answer guidance

1. The distances are 20, 10, 5, 5 and 15.
2. C and D are tied as the two closest. B is one possible third neighbour at distance 10; E is also at distance 10.
3. Using C, D and B gives (11 + 13 + 10) / 3 = 34 / 3, or about ₹11.33 thousand per month.
4. Using all five gives (8 + 10 + 11 + 13 + 16) / 5 = 58 / 5 = ₹11.60 thousand.
5. The examples are few and omit important factors such as exact location, building condition, furnishing, floor, transport access and date.
6. Possible answers include locality, building age, number of bedrooms, furnishing, floor number and distance to transport.

## Common mistakes

- **Thinking k is the number of features.** k is the number of neighbours used for a prediction.
- **Assuming the nearest example is always representative.** It may be unusual or recorded incorrectly.
- **Forgetting that scale affects distance.** Large-range measurements can dominate small-range measurements.
- **Using every column.** Irrelevant inputs can make similarity misleading.
- **Treating the prediction as a guaranteed value.** Neighbours provide an estimate based on recorded examples.
- **Choosing k by the test score repeatedly.** Use validation data for model choices.
- **Assuming ties cannot happen.** Two examples may be equally distant from the query.

## Summary

k-nearest neighbours predicts a new example from the labels of the k most similar training examples. For numerical targets, a common method is to average the neighbours' target values. The distance rule and the number of neighbours determine which examples influence the prediction.

The method is simple and intuitive, but it is sensitive to feature scaling, irrelevant inputs, noisy examples and large numbers of features. Always define meaningful features, handle missing values carefully and choose k using development data rather than the final test set.

## Key terminology

- **Nearest-neighbour learning:** Predicting from training examples that are closest to a new example.
- **k-nearest neighbours (kNN):** A method that uses a chosen number k of nearby examples.
- **Neighbour:** A training example selected because it is close to the query.
- **Distance metric:** A rule for measuring how different two examples are.
- **Euclidean distance:** Straight-line distance between numerical points.
- **Feature scaling:** Changing numerical feature ranges so they are more comparable.
- **Standardisation:** Subtracting a training mean and dividing by a training standard deviation.
- **kNN regression:** Predicting a number from the target values of nearby examples.
- **kNN classification:** Predicting a category from the labels of nearby examples.
- **Curse of dimensionality:** The difficulty of using distance meaningfully as the number of features becomes very large.
- **Tie:** A situation where two or more examples have the same distance or vote count.

## Knowledge assessment

1. Explain k-nearest neighbours in your own words.
2. What does k control?
3. A new house is 75 m². Why might two houses both be equally close?
4. How does kNN regression normally combine the target values of its neighbours?
5. Why can feature scaling change a kNN prediction?
6. Why should an ID column usually be excluded from a distance calculation?
7. Name one advantage and two limitations of nearest-neighbour learning.
8. What is the difference between kNN regression and kNN classification?

## Further reading

- scikit-learn, [Nearest Neighbors user guide](https://scikit-learn.org/stable/modules/neighbors.html)
- scikit-learn, [KNeighborsRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsRegressor.html)
- scikit-learn, [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html)
