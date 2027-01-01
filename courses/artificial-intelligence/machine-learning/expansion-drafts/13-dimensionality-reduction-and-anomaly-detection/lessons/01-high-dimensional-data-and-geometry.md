---
lesson_id: MACHINE-LEARNING-EXP13-L01
title: "High-Dimensional Data and the Geometry Problem"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 1
tags: "high-dimensional-data,curse-of-dimensionality,distance-concentration,feature-selection,feature-extraction"
---

# High-Dimensional Data and the Geometry Problem

## Why this matters

Imagine trying to describe a house with two measurements: floor area and number of rooms. You can draw a simple two-dimensional picture and compare houses by distance. Now imagine describing each house with 500 measurements: room dimensions, materials, location indicators, energy readings, nearby services and many other fields.

More measurements can provide more information. But as the number of dimensions grows, the geometry of the data changes. Examples become sparse, neighbourhoods become harder to define, distances can become less distinguishable and models may need much more data to learn reliably.

This collection of challenges is often called the **curse of dimensionality**. It does not mean that high-dimensional data is automatically bad. It means that adding features has a cost, and a useful representation must be designed deliberately.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the curse of dimensionality in practical terms.
- Describe distance concentration and why it can weaken nearest-neighbour reasoning.
- Distinguish feature selection from feature extraction.
- Identify redundant, irrelevant and unstable features.
- Estimate why dense storage becomes expensive as the number of features grows.
- Choose a dimensionality strategy based on the purpose of the analysis.

## Prerequisites

You should understand feature vectors, numerical distance, standardisation and the introductory PCA lesson from Chapter 7, Lesson 3.

## Why high-dimensional space becomes difficult

Each feature adds another direction in which examples can vary. A two-dimensional square has area. A three-dimensional cube has volume. A space with hundreds of dimensions has a volume that is difficult to picture, but the same principle applies: the possible space grows rapidly as more dimensions are added.

If the number of observations stays fixed while the number of dimensions rises, examples occupy a much smaller fraction of the possible space. They become isolated from one another, and local neighbourhoods can contain very few observations.

This can make it difficult to estimate local density, find close neighbours or learn detailed patterns without a large amount of representative data.

## Distance concentration

An intuitive surprise in high-dimensional data is that the distance to the nearest point and the distance to the farthest point can become more similar relative to their magnitude. This behaviour is known as **distance concentration**.

If every observation is almost equally far from every other observation, "nearest" and "farthest" provide less separation. A distance-based method may still work, but the distances may carry less useful contrast.

The effect depends on the data distribution, scaling, feature dependence and distance metric. It is not a reason to reject every high-dimensional dataset. It is a reason to measure whether the chosen geometry is useful.

![Nearest and farthest distances become less distinct relative to their magnitude in a simple high-dimensional simulation.](./01-distance-concentration.svg)

### A simulation

The following experiment samples points uniformly from a unit hypercube at different dimensions. It measures pairwise distances for randomly selected pairs, then calculates the coefficient of variation: standard deviation divided by the mean.

~~~bash
python -m pip install numpy
~~~

~~~python
import numpy as np

rng = np.random.default_rng(42)

dimensions = [2, 5, 10, 25, 50, 100]
n_points = 1500
n_pairs = 8000

for dimensions_count in dimensions:
    X = rng.uniform(
        0.0,
        1.0,
        size=(n_points, dimensions_count),
    )

    left = rng.integers(0, n_points, size=n_pairs)
    right = rng.integers(0, n_points, size=n_pairs)

    # Avoid comparing each point with itself.
    same = left == right
    right[same] = (right[same] + 1) % n_points

    distances = np.linalg.norm(X[left] - X[right], axis=1)

    coefficient_of_variation = (
        distances.std() / distances.mean()
    )

    print(
        f"dimensions={dimensions_count:3d} "
        f"mean_distance={distances.mean():.3f} "
        f"distance_CV={coefficient_of_variation:.3f}"
    )
~~~

With this simple distribution, the mean distance grows, while the relative variation of distances tends to shrink as dimensions increase. This is an illustration of distance concentration, not a universal numerical law for every dataset.

## Feature selection and feature extraction

There are two broad ways to reduce the number of features.

### Feature selection

**Feature selection** keeps some original columns and removes others.

For example, a customer activity dataset may contain 200 columns. You might keep 25 features that directly describe the behaviour under investigation and exclude duplicate identifiers, near-constant fields or columns that are irrelevant to the question.

Advantages:

- The selected features retain their original meanings.
- Reports can use familiar column names and units.
- A smaller feature list may be easier to maintain.

Risks:

- A feature that looks weak alone may be useful in combination with another.
- Removing one of several correlated columns can change the representation.
- A selection rule may be unstable across samples.

### Feature extraction

**Feature extraction** creates new variables from the original columns.

PCA is one example: it constructs principal components as weighted combinations of original features. TruncatedSVD creates a lower-dimensional representation and is particularly useful with sparse matrices. Nonlinear embedding methods create coordinates that preserve selected relationships for visual exploration.

Advantages:

- Several related columns can be summarised in fewer dimensions.
- Redundant information may be compressed.
- The representation may become more manageable for later analysis.

Risks:

- New dimensions may be harder to interpret.
- Some information is lost.
- A transformation that helps visualisation may not help prediction or anomaly detection.

![Feature selection retains chosen original columns, while feature extraction creates new coordinates from the original feature space.](./01-selection-versus-extraction.svg)

## Not every feature deserves equal influence

Before applying a reduction method, review:

- **Identifiers:** customer IDs, row numbers and arbitrary codes rarely represent a meaningful numerical distance.
- **Redundancy:** highly correlated columns may count the same underlying concept multiple times.
- **Near-constant fields:** columns with almost no variation may contribute little to a distance calculation.
- **Missingness:** missing-value patterns may reflect collection rules rather than the behaviour being studied.
- **Measurement noise:** unreliable features can add variation without adding useful information.
- **Prediction-time availability:** in a predictive workflow, a feature that is unavailable when the prediction is made should not be used.
- **Sensitive proxies:** a feature can indirectly reveal information that needs careful governance.

High dimensionality is not solved merely by keeping the columns with the largest variance. A low-variance feature may contain a critical signal, and a high-variance feature may mostly contain noise.

## The memory cost of wide matrices

A dense matrix stores every value, including zeros. A float64 value usually requires eight bytes. A matrix with 100,000 rows and 10,000 columns contains one billion values, which would require approximately eight gigabytes just for the raw numeric values, before additional copies and model memory.

A sparse matrix stores only non-zero values and their positions. This can be much more efficient for text, one-hot encoded categories and other wide datasets where most entries are zero.

Do not convert a large sparse matrix to a dense array just to run a method that expects dense data. Choose a dimensionality reduction method that supports the representation.

## A practical decision sequence

1. Define the question and the meaning of one row.
2. Check whether the features express the similarity or variation you care about.
3. Remove or separately handle identifiers and invalid columns.
4. Review redundancy, missingness and feature scales.
5. Decide whether you need original-feature interpretability or a compact extracted representation.
6. Select a reduction method that supports the matrix format and sample size.
7. Measure what was retained and what was lost.
8. Check whether the reduced representation helps the intended downstream task.

## Exercise

A document dataset contains 30,000 documents and 80,000 vocabulary features. Most entries are zero.

1. Why might a dense matrix be inefficient?
2. Would feature selection or feature extraction be more appropriate if you need a compact representation of term co-occurrence?
3. Why might a distance calculation become less informative as the dimension count grows?
4. What would you inspect before deleting low-variance features?
5. Why should a two-dimensional visual embedding not automatically become the representation used by an anomaly detector?

### Answer guidance

A dense matrix would store billions of mostly zero values. Feature extraction may be appropriate for creating compact combinations of vocabulary features; TruncatedSVD is one sparse-compatible option. Distance concentration can make nearest and farthest examples less distinguishable. Before deleting low-variance features, check their domain meaning and whether rare values carry important information. A visual embedding may distort global distances and discard information relevant to anomaly scoring.

## Common mistakes

- **Assuming more features always improve a model.** Extra columns can add noise, redundancy and memory cost.
- **Assuming dimensionality reduction always improves prediction.** Reduction discards information and must be tested for the purpose.
- **Using variance as a universal measure of importance.** High variance is not the same as predictive or operational value.
- **Treating all numeric fields as meaningful distances.** IDs and arbitrary codes can distort geometry.
- **Densifying sparse data without checking memory.** This can make a previously manageable dataset impossible to process.
- **Using a visual embedding as a general-purpose feature representation.** Its objective may be limited to preserving local visual neighbourhoods.

## Summary

High-dimensional data creates geometric, statistical and computational challenges. Distances can concentrate, local neighbourhoods can become sparse, and dense matrices become expensive. Feature selection keeps chosen original columns; feature extraction creates new representations. The correct approach depends on the question, data geometry, interpretability requirement and matrix structure.

## Key terminology

- **Curse of dimensionality:** difficulties that grow as the number of features increases.
- **Distance concentration:** the tendency for pairwise distances to become less relatively varied in some high-dimensional settings.
- **Feature selection:** choosing a subset of original features.
- **Feature extraction:** constructing new features from the original data.
- **Redundant feature:** a feature that repeats information already represented by other columns.
- **Sparse matrix:** a matrix where most entries are zero and can be stored efficiently.
- **Dense matrix:** a matrix storing every value, including zero values.
- **Representation:** the way examples are encoded for an analysis or model.

## Knowledge check

1. What is one reason high-dimensional neighbourhoods can become difficult to use?
2. How does feature selection differ from feature extraction?
3. What does distance concentration mean?
4. Why can converting a sparse matrix to dense format be dangerous?
5. Why should low variance not be treated as proof that a feature is unimportant?

### Answers

1. The feature space becomes sparse and local neighbours may be less informative.
2. Selection keeps original columns; extraction creates new coordinates or features.
3. Relative differences between pairwise distances can shrink in some high-dimensional distributions.
4. It allocates memory for every value, including a very large number of zeros.
5. A low-variance feature may still carry a critical signal for the task.

## Further reading

- scikit-learn, Unsupervised dimensionality reduction: https://scikit-learn.org/stable/modules/unsupervised_reduction.html
- scikit-learn, Sparse matrices and feature extraction: https://scikit-learn.org/stable/modules/feature_extraction.html
- ISLR, *An Introduction to Statistical Learning*: https://www.statlearning.com/
