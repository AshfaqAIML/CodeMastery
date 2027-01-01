---
lesson_id: MACHINE-LEARNING-EXP12-L01
title: "Clustering Begins with Representation"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 1
tags: "clustering,features,representation,distance,similarity,scaling"
---

# Clustering Begins with Representation

## Why this matters

Imagine sorting people into groups based on their height and the number of books they borrow. The groups you find will depend on which measurements you use and how you compare them. If you add age, income, location or a completely unrelated field, the shape of the groups can change.

Clustering does not begin when you call an algorithm. It begins when you decide what an example represents and what it means for two examples to be similar.

That decision is called the **representation** of the data. It includes the features you select, the transformations you apply and the way you measure similarity. A poor representation can produce neat-looking clusters that answer the wrong question.

![A clustering result depends on the chosen features and the similarity rule.](./01-representation-to-clusters.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a clustering algorithm does not discover a unique grouping independent of the feature representation.
- Identify the prediction unit or row meaning before selecting clustering features.
- Distinguish Euclidean distance from cosine similarity at a practical level.
- Explain why feature scaling changes distance-based clustering.
- Describe how irrelevant, duplicated or highly correlated features can distort similarity.
- Write a short justification for a feature and distance choice.

## Prerequisites

You should understand rows, columns, numerical features, unlabelled data and basic distance calculations. Revisit the existing Chapter 7, Lessons 1–2 for the introductory meaning of clustering and k-means.

## Define what one example represents

Before grouping anything, answer:

- What does one row represent: one customer, one transaction, one day, one product or one device?
- Which population does the table describe?
- Are repeated rows or repeated entities present?
- At what point in time were the measurements collected?
- What question should grouping help explore?

Suppose a shop wants to explore customer shopping patterns. One row might represent a customer over the last three months. A feature could be the number of visits, average basket value or proportion of orders returned.

If instead one row represents one individual transaction, the algorithm will group transactions rather than customers. The resulting clusters answer a different question. The row meaning must be explicit.

## Choose features for the question

A feature should be included because it provides relevant information about the similarity you want to explore.

Imagine grouping customers by shopping behaviour. Possible features include:

- Visits in a fixed time window.
- Average order value.
- Share of orders containing fresh food.
- Time since the most recent purchase.

A customer ID is normally an identifier, not a behavioural measurement. Including it as a numerical value can create meaningless distances. A postcode encoded as an integer may also create a false sense that geographic distance is a straight numerical difference between codes.

Watch for three common problems:

1. **Irrelevant features:** a column unrelated to the question adds distance without adding useful similarity.
2. **Duplicated information:** two columns measuring almost the same thing can give that concept extra weight.
3. **Missingness patterns:** missing values may reflect the data-collection process rather than the behaviour you want to group.

Feature selection is not only a technical cleaning step. It is part of defining what the clustering result will mean.

## Similarity depends on the distance rule

**Distance** is a numerical measure of how far apart two examples are in a feature space. Different measures express different ideas of similarity.

### Euclidean distance

Euclidean distance is the straight-line distance between points in numerical space. For two features:

`d(x,y) = sqrt((x_1-y_1)^2 + (x_2-y_2)^2)`

It is common in methods such as k-means and Ward hierarchical clustering. It is most intuitive when feature values are numerical, scale differences are handled and straight-line proximity is meaningful.

### Manhattan distance

Manhattan distance adds the absolute difference across features:

`d(x,y) = |x_1-y_1| + |x_2-y_2| + ...`

It can be useful when movement along feature axes is a better interpretation than straight-line distance.

### Cosine similarity

Cosine similarity compares the angle between two vectors rather than their overall length. It is often useful when direction or relative pattern matters more than magnitude, such as some document representations.

Two documents with a similar distribution of terms but different lengths can have a high cosine similarity. Two customers who spend in similar category proportions but at very different total spending levels might also be considered similar under a proportion-based representation.

There is no distance measure that is best for every problem. The choice is a modelling assumption and should be documented.

![Euclidean distance uses straight-line separation, while cosine similarity compares vector direction.](./01-euclidean-versus-cosine.svg)

## Why feature scaling matters

Suppose a dataset includes monthly visits from 0 to 30 and annual spending from 0 to 100,000. If you calculate Euclidean distance directly, spending values can dominate because their numerical differences are much larger.

**Feature scaling** changes numerical ranges so that a large unit does not automatically dominate a smaller one.

A common transformation is standardisation:

`z = (x - mean) / standard_deviation`

After standardisation, a feature is represented by its distance from its mean in standard-deviation units. This is useful for many distance-based methods, but it is not an automatic requirement for every algorithm or every feature.

Scaling also changes the meaning of distance. It says, in effect, that a one-standard-deviation difference in one feature should be compared on a similar numerical footing with a one-standard-deviation difference in another. That choice may or may not match the domain.

Use domain knowledge to decide whether features should receive equal weight, a different weight or should be transformed into meaningful ratios.

## Demonstrate how scaling changes the neighbourhood

This example creates two numerical features on very different scales. We calculate pairwise distances before and after standardisation.

Install the packages:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np
from sklearn.metrics import pairwise_distances
from sklearn.preprocessing import StandardScaler

# Rows represent four customers.
# Column 0: monthly visits; column 1: annual spend in currency units.
X = np.array([
    [2, 12000],
    [9, 12100],
    [3, 80000],
    [9, 85000],
], dtype=float)

raw_distances = pairwise_distances(X, metric="euclidean")

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
scaled_distances = pairwise_distances(
    X_scaled,
    metric="euclidean",
)

np.set_printoptions(precision=2, suppress=True)

print("Raw distances:")
print(raw_distances)

print("\nStandardised distances:")
print(scaled_distances)

print("\nNearest neighbour of row 0 before scaling:",
      np.argsort(raw_distances[0])[1])
print("Nearest neighbour of row 0 after scaling:",
      np.argsort(scaled_distances[0])[1])
~~~

The nearest neighbour can change after scaling because the distance now gives both columns a different relative influence. That is not necessarily better; it makes a different similarity assumption. The correct choice depends on what a useful customer comparison should mean.

In a real machine-learning workflow, fit the scaler only on the data used to develop the analysis and apply the fitted transformation consistently. For an unsupervised exploratory analysis, document the sample and transformation so that a later analysis can reproduce the result.

## Think about the shape you expect

Different algorithms favour different types of cluster shape:

- K-means represents each cluster with a centroid and tends to favour compact groups around those centres.
- Ward hierarchical clustering merges groups to limit the increase in within-cluster squared variation.
- DBSCAN looks for dense regions and can find non-spherical shapes when density assumptions are suitable.
- Gaussian mixture models represent clusters as probability distributions, often with elliptical shapes depending on covariance settings.

The method's assumptions should be compared with the geometry you see and the purpose of the task. A visual plot of two features is only a partial view if the clustering uses many features.

## Exercise

You want to explore customer shopping behaviour. The table contains customer ID, monthly visits, annual spending, average number of items per basket, postcode as an integer and age.

1. Which fields would you exclude initially, and why?
2. Which features might be relevant to shopping behaviour?
3. Why could annual spending dominate an unscaled Euclidean distance?
4. Would cosine similarity or Euclidean distance be more appropriate if you care about spending proportions across product categories rather than total spending? Explain.
5. What additional information would you need before choosing the distance rule?

### Answer guidance

Customer ID is an identifier, and postcode as an integer does not encode a valid numerical distance. Monthly visits, spending, basket size and possibly age may be useful depending on the question. Spending may dominate because its numerical range is much larger. Cosine similarity can be useful when relative pattern matters more than magnitude, but the representation should first express category proportions. The intended use, data types, units, missingness and domain meaning should guide the final choice.

## Common mistakes

- **Starting with an algorithm before defining the row meaning.** Customer-level and transaction-level clustering answer different questions.
- **Treating every numeric column as a useful feature.** Numeric IDs and arbitrary codes can distort distance.
- **Assuming scaling is always beneficial.** Scaling changes the similarity definition; it does not automatically improve it.
- **Counting duplicate concepts twice.** Highly correlated columns may give one behaviour extra influence.
- **Assuming a cluster is naturally present because a plot shows separated colours.** The result depends on the representation and method.
- **Using a two-dimensional plot to judge a many-feature clustering completely.** A projection can hide or distort structure.

## Summary

Clustering depends on the representation of each example and the similarity rule used to compare examples. Define the row meaning, select features that fit the question, remove identifiers that do not represent meaningful distances, and consider scale, redundancy and missingness. Euclidean distance and cosine similarity answer different questions. Record these decisions because they are part of the model.

## Key terminology

- **Representation:** the features and transformations used to describe each example for a clustering task.
- **Distance metric:** a rule that assigns a numerical distance between examples.
- **Euclidean distance:** straight-line distance in numerical feature space.
- **Cosine similarity:** similarity based on the angle between feature vectors.
- **Feature scaling:** transforming numerical columns to change their ranges or units.
- **Standardisation:** centring a feature and dividing by its standard deviation.
- **Feature redundancy:** repeated or strongly overlapping information across multiple columns.
- **Cluster geometry:** the shape and arrangement of groups in the represented feature space.

## Knowledge check

1. Why should the meaning of one row be documented first?
2. How can an identifier distort clustering?
3. What does standardisation change?
4. When can cosine similarity be more appropriate than Euclidean distance?
5. Why is a distance metric an assumption rather than a neutral choice?

### Answers

1. It defines what kind of object is being grouped.
2. Numeric identifiers can imply distances that have no real meaning.
3. It changes each feature to a scale based on its mean and standard deviation.
4. When the relative pattern or direction of the vector matters more than its magnitude.
5. It defines which differences count as meaningful similarity in the analysis.

## Further reading

- scikit-learn, Preprocessing data: https://scikit-learn.org/stable/modules/preprocessing.html
- scikit-learn, Pairwise distances: https://scikit-learn.org/stable/modules/metrics.html#pairwise-metrics-affinities-and-kernels
- Chapter 7, Lesson 2 — Clustering with k-Means, for the introductory centroid-based algorithm.
