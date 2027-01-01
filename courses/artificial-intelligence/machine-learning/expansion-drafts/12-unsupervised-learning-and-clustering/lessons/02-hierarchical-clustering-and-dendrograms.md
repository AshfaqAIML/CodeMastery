---
lesson_id: MACHINE-LEARNING-EXP12-L02
title: "Hierarchical Clustering and Dendrograms"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 2
tags: "hierarchical-clustering,agglomerative-clustering,linkage,dendrogram"
---

# Hierarchical Clustering and Dendrograms

## Why this matters

Imagine arranging books into groups. First, you place the most similar books together. Then you combine small groups into larger groups. At one level, you may have many small collections; at another level, you may have only a few broad sections.

**Hierarchical clustering** builds groups at multiple levels rather than requiring one final cluster count from the beginning. Its tree-shaped result helps you investigate how individual examples and groups combine.

This lesson focuses on agglomerative hierarchical clustering, which starts with individual examples and repeatedly merges the closest clusters.

![Agglomerative hierarchical clustering begins with single examples and merges groups step by step.](./02-agglomerative-merging.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between agglomerative and divisive hierarchical clustering.
- Describe how a linkage rule defines the distance between two clusters.
- Distinguish single, complete, average and Ward linkage.
- Read the basic structure of a dendrogram.
- Explain how a dendrogram cut creates a flat clustering.
- Fit and compare hierarchical clusterings using scikit-learn and SciPy.

## Prerequisites

You should understand distance and feature scaling from Lesson 1, and basic clustering from the existing Chapter 7. You do not need prior knowledge of tree diagrams.

## What does hierarchical clustering build?

There are two broad strategies:

- **Agglomerative clustering** starts with one cluster per example and merges clusters step by step.
- **Divisive clustering** starts with all examples in one group and repeatedly splits groups into smaller ones.

This lesson uses the agglomerative approach because it is widely available in scikit-learn.

At the beginning, every example is its own cluster. At each step, the algorithm finds the pair of clusters considered closest under the selected linkage rule and merges them. The process continues until all examples are in one hierarchy.

The result can be inspected at different heights. A cut near the bottom leaves many small clusters; a cut higher up creates fewer, broader clusters.

## Linkage: how far apart are two clusters?

When comparing individual points, a distance metric gives a rule for their separation. When comparing groups of points, you need another rule: **linkage**.

### Single linkage

Single linkage uses the closest pair of points between two clusters.

It can connect long, curved or stretched groups through chains of nearby examples. This is sometimes called a chaining effect. Two groups can merge because one point from each group is close, even if much of the groups are far apart.

### Complete linkage

Complete linkage uses the farthest pair of points between two clusters.

It tends to favour compact groups because a merge is judged by the worst-separated pair. It can be sensitive to outliers because one distant observation can make a group appear far away.

### Average linkage

Average linkage uses the average distance across pairs of points from the two clusters.

It sits between the extremes of single and complete linkage, although its behaviour depends on the dataset and distance metric.

### Ward linkage

Ward linkage chooses the merge that produces the smallest increase in within-cluster sum of squared deviations. It tends to produce compact groups.

Ward linkage is tied to Euclidean geometry. In scikit-learn, Ward linkage is used with Euclidean distance rather than an arbitrary metric.

![Single, complete, average and Ward linkage use different rules to decide which two groups merge.](./02-linkage-rules.svg)

## Read a dendrogram

A **dendrogram** is a tree-shaped diagram that records the merges made by hierarchical clustering. Each leaf represents an example. Branches show when examples or groups were combined. The vertical merge height represents the distance or linkage cost at which the merge happened.

A large vertical jump can indicate that the next merge joins groups that are relatively dissimilar under the selected method. A horizontal cut below that jump may give a useful candidate number of clusters.

Do not treat the dendrogram as a proof of natural categories. The hierarchy depends on the representation, distance, linkage and sample. A different feature set or scaling choice can produce a different tree.

## Build and compare linkage methods

The example creates a two-dimensional dataset with compact groups, standardises its features and compares several linkage methods. The same prepared feature matrix is used for every method.

~~~bash
python -m pip install numpy scipy matplotlib scikit-learn
~~~

~~~python
import matplotlib.pyplot as plt

from scipy.cluster.hierarchy import dendrogram, linkage
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(
    n_samples=90,
    centers=3,
    cluster_std=0.75,
    random_state=42,
)

X_scaled = StandardScaler().fit_transform(X)

fig, axes = plt.subplots(2, 2, figsize=(12, 9))

linkage_methods = ["single", "complete", "average", "ward"]

for ax, method in zip(axes.ravel(), linkage_methods):
    Z = linkage(X_scaled, method=method, metric="euclidean")
    dendrogram(
        Z,
        ax=ax,
        no_labels=True,
        color_threshold=None,
    )
    ax.set_title(f"{method.title()} linkage")
    ax.set_xlabel("Examples")
    ax.set_ylabel("Merge distance")

plt.tight_layout()
plt.show()

# Compare one flat cut for each linkage method.
from sklearn.cluster import AgglomerativeClustering

for method in linkage_methods:
    model = AgglomerativeClustering(
        n_clusters=3,
        linkage=method,
        metric="euclidean",
    )
    labels = model.fit_predict(X_scaled)

    score = silhouette_score(X_scaled, labels)
    print(f"{method:8s} silhouette={score:.3f}")
~~~

The flat comparison fixes the requested number of clusters at three. That makes the linkage methods easier to compare, but it does not establish that three is the correct number for an unknown real dataset.

The silhouette score is only one geometric measure. It may favour compact, well-separated groups and does not measure whether the clusters answer a useful domain question.

## Choose a dendrogram cut carefully

The number of clusters is chosen by deciding where to cut the hierarchy. A practical process is:

1. Inspect the dendrogram for unusually large merge-height changes.
2. Consider several nearby cut levels.
3. Check the size of the resulting groups.
4. Compare internal validation scores.
5. Inspect cluster profiles in the original feature units.
6. Decide whether the grouping helps answer the stated question.

A dendrogram can become hard to read when there are many observations. For large datasets, consider a sample for exploratory visualisation, but do not silently treat a sample dendrogram as a complete description of the full population.

## Exercise

A dendrogram shows many small merges at low heights, followed by one much larger merge that combines two broad branches.

1. What does the larger merge height suggest?
2. How could a horizontal cut below that merge affect the number of clusters?
3. Why might single linkage produce a long chain?
4. Why is Ward linkage associated with Euclidean geometry?
5. What checks should follow a proposed dendrogram cut?

### Answer guidance

The larger merge suggests that two groups are relatively far apart under the selected linkage. A cut below it keeps the branches separate and produces more than one cluster. Single linkage uses the closest pair between groups, so a chain of intermediate examples can connect distant regions. Ward minimises increases in within-cluster squared variation and therefore relies on Euclidean geometry. Check cluster sizes, profiles, sensitivity to representation and more than one validation measure.

## Common mistakes

- **Calling a dendrogram a classification tree.** It records merges, not supervised prediction rules.
- **Assuming the tallest merge always gives the correct number of clusters.** It is a candidate signal, not a definitive answer.
- **Ignoring linkage.** Different linkage rules can produce very different hierarchies.
- **Using Ward with an arbitrary distance metric.** Ward's variance-minimising logic is based on Euclidean geometry.
- **Comparing linkage methods on differently scaled inputs.** Keep the representation consistent for a controlled comparison.
- **Assuming a small silhouette difference settles the choice.** Inspect cluster sizes and usefulness as well.

## Summary

Agglomerative hierarchical clustering starts with individual examples and repeatedly merges the closest groups under a linkage rule. Single, complete, average and Ward linkage define cluster distance differently. A dendrogram displays the sequence and height of merges, and a horizontal cut creates a flat clustering. The hierarchy is a result of the representation and settings, not proof of a unique natural grouping.

## Key terminology

- **Hierarchical clustering:** a method that creates nested groups at multiple levels.
- **Agglomerative clustering:** a bottom-up process that merges groups.
- **Divisive clustering:** a top-down process that splits groups.
- **Linkage:** the rule used to measure separation between clusters.
- **Dendrogram:** a tree-shaped diagram showing the sequence and height of cluster merges.
- **Merge height:** the linkage distance or cost at which two groups are combined.
- **Dendrogram cut:** a selected level at which the hierarchy is converted into flat cluster assignments.
- **Chaining effect:** a series of close neighbours connects regions that are far apart overall.

## Knowledge check

1. What is the starting point of agglomerative clustering?
2. How does complete linkage differ from single linkage?
3. What does the height of a dendrogram merge represent?
4. What happens when you cut a dendrogram at a lower height?
5. Why should cluster profiles be inspected after selecting a cut?

### Answers

1. Every example begins in its own cluster.
2. Complete linkage uses the farthest cross-cluster pair; single linkage uses the closest.
3. The distance or merge cost at which the two branches are combined.
4. More groups remain separate, so the flat clustering usually contains more clusters.
5. A geometric grouping needs a meaningful description and must be checked against the analysis question.

## Further reading

- scikit-learn, Agglomerative clustering: https://scikit-learn.org/stable/modules/clustering.html#hierarchical-clustering
- SciPy, Hierarchical clustering routines: https://docs.scipy.org/doc/scipy/reference/cluster.hierarchy.html
