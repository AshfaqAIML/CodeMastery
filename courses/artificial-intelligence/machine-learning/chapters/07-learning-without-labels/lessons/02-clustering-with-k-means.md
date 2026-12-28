---
lesson_id: MACHINE-LEARNING-CH07-L02
title: "Clustering with k-Means"
chapter_id: MACHINE-LEARNING-CH07
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 50
order: 2
tags: "k-means,clustering,centroid,inertia,silhouette,elbow-method,feature-scaling"
---

# Clustering with k-Means

## Why this matters

Imagine that a teacher wants to arrange learners into study groups based on two measurements: how often they practise and how many exercises they complete. The teacher has no pre-existing group names. They want people with similar measurements to be placed together.

The **k-means** algorithm does a numerical version of this job. It divides data into a chosen number of groups, called clusters, by placing each example near the centre of one group.

K-means is one of the most widely taught clustering methods. It is simple enough to calculate by hand, but it also has important limitations. It needs you to choose the number of clusters, is sensitive to feature scale and starting positions, and works best when groups are reasonably compact and separated.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a centroid represents.
- Carry out the assignment and update steps of k-means by hand.
- Explain why k-means repeats its calculations.
- Define inertia and describe what the elbow method can and cannot tell you.
- Use a silhouette score as one piece of evidence when comparing cluster counts.
- Scale numerical features before applying a distance-based method when the units differ.
- Train and inspect a k-means model with scikit-learn.
- Recognise cases where k-means is a poor fit.

## Prerequisites

You should understand unlabelled data, clusters, feature values and feature scaling from Lesson 1. You should be comfortable calculating simple averages and distances.

## What is k-means?

The letter **k** represents the number of clusters you want the algorithm to create. The word **means** refers to the average position of the examples in each cluster.

If you choose k = 3, the algorithm tries to divide the data into three groups. Each group has a centre called a **centroid**. A centroid is the average position of the points assigned to its group. It does not have to be an actual example in the dataset.

The algorithm uses distance to decide which centroid is closest to each example. It then moves the centroids to the average position of their assigned examples.

![K-means repeatedly assigns examples to the nearest centroid and updates each centroid to the mean of its assigned examples.](./02-k-means-iterations.svg)

## The two repeating steps

K-means alternates between two actions.

### Assignment step

For each example, calculate its distance to each centroid and assign it to the nearest one.

In two dimensions, the ordinary Euclidean distance between points ((x_1, y_1)) and ((x_2, y_2)) is:

[
d = sqrt{(x_1-x_2)^2 + (y_1-y_2)^2}
]

You do not need to calculate every square root by hand for the whole lesson. The important idea is that the algorithm compares how far each point is from the candidate centroids.

### Update step

For each cluster, calculate the average of its assigned points. That average becomes the new centroid.

Then repeat the assignment and update steps. The points may move to different clusters because the centroids moved.

The process stops when assignments or centroids stop changing meaningfully, or when a set iteration limit is reached.

## Work through k-means by hand

Consider these six one-dimensional points:

[
1, 2, 3, 8, 9, 10
]

You want (k=2) clusters. For this hand example, choose the starting centroids:

- Centroid A = 2
- Centroid B = 9

### First assignment

Compare each point's distance to the two centroids:

| Point | Distance to A (2) | Distance to B (9) | Assignment |
|---:|---:|---:|---|
| 1 | 1 | 8 | A |
| 2 | 0 | 7 | A |
| 3 | 1 | 6 | A |
| 8 | 6 | 1 | B |
| 9 | 7 | 0 | B |
| 10 | 8 | 1 | B |

The first cluster contains 1, 2 and 3. The second contains 8, 9 and 10.

### First update

Calculate the mean of each cluster:

[
	ext{New A} = (1+2+3)/3 = 2
]

[
	ext{New B} = (8+9+10)/3 = 9
]

The new centroids are still 2 and 9, so the next assignment would not change. The algorithm has reached a stable result for this starting position.

The two clusters are:

- Cluster A: 1, 2, 3.
- Cluster B: 8, 9, 10.

This example was easy because the initial centroids were already well placed. With other starting values, k-means may need several assignment and update rounds.

## What does inertia measure?

**Inertia** is the total squared distance between each example and the centroid of its assigned cluster. It is also called within-cluster sum of squares.

A lower inertia means that examples are, on average, closer to their assigned centroids. But inertia always stays the same or decreases when you increase the number of clusters. In the extreme case of one cluster per example, inertia can become zero.

So you cannot simply pick the k with the smallest inertia. You need to balance compactness with the number of groups and the purpose of the analysis.

## The elbow method

The **elbow method** compares inertia for different values of k.

Imagine trying k = 1, 2, 3, 4, 5 and 6. Inertia usually drops sharply at first, then the improvement becomes smaller. A bend in the curve may suggest a reasonable number of clusters.

The bend is called an elbow. But real data does not always produce a clear elbow. Several values may be defensible, or none may be obvious. The elbow is a clue, not a certificate that the data contains that exact number of natural groups.

## The silhouette score

The **silhouette score** measures how close an example is to its own cluster compared with the nearest other cluster.

- A score close to +1 suggests that the example is much closer to its own cluster.
- A score around 0 suggests that it is near a boundary between groups.
- A negative score suggests that another cluster may be closer.

The overall silhouette score is the average across examples. It can help compare k-means solutions when clusters are compact and separated. It tends to favour convex, well-separated clusters and may be unsuitable for more complex shapes.

Do not choose k using one score alone. Also inspect cluster sizes, plots, original feature summaries and usefulness for the question you are trying to answer.

## A complete scikit-learn example

This example creates a synthetic dataset with three compact groups. The true group labels are not used to train k-means. We try several values of k and compare inertia and silhouette scores.

Install the packages:

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
import matplotlib.pyplot as plt

from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

# Generate feature values. The returned labels are not used by KMeans.
X, hidden_example_labels = make_blobs(
    n_samples=450,
    centers=3,
    cluster_std=[0.65, 0.8, 0.7],
    random_state=42,
)

# Scale the features before measuring distances.
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

candidate_ks = range(2, 7)
inertias = []
silhouette_scores = []

for k in candidate_ks:
    model = KMeans(
        n_clusters=k,
        n_init=10,
        random_state=42,
    )
    cluster_ids = model.fit_predict(X_scaled)

    inertias.append(model.inertia_)
    silhouette_scores.append(
        silhouette_score(X_scaled, cluster_ids)
    )

    print(
        f"k={k}: "
        f"inertia={model.inertia_:.2f}, "
        f"silhouette={silhouette_scores[-1]:.3f}"
    )

# Fit a final model for the selected value.
final_model = KMeans(
    n_clusters=3,
    n_init=10,
    random_state=42,
)
final_clusters = final_model.fit_predict(X_scaled)

fig, axes = plt.subplots(1, 2, figsize=(11, 4))

axes[0].plot(
    list(candidate_ks),
    inertias,
    marker="o",
)
axes[0].set_xlabel("Number of clusters (k)")
axes[0].set_ylabel("Inertia")
axes[0].set_title("Elbow inspection")

axes[1].plot(
    list(candidate_ks),
    silhouette_scores,
    marker="o",
)
axes[1].set_xlabel("Number of clusters (k)")
axes[1].set_ylabel("Silhouette score")
axes[1].set_title("Silhouette comparison")

plt.tight_layout()
plt.show()

plt.figure(figsize=(7, 5))
plt.scatter(
    X_scaled[:, 0],
    X_scaled[:, 1],
    c=final_clusters,
    s=24,
)
plt.scatter(
    final_model.cluster_centers_[:, 0],
    final_model.cluster_centers_[:, 1],
    marker="X",
    s=180,
    edgecolor="black",
)
plt.xlabel("Scaled feature 1")
plt.ylabel("Scaled feature 2")
plt.title("K-means result with k=3")
plt.tight_layout()
plt.show()
```

With scikit-learn 1.8.0 and the fixed random seed, the silhouette scores are approximately:

| k | Inertia | Silhouette |
|---:|---:|---:|
| 2 | 272.06 | 0.711 |
| 3 | 14.91 | 0.889 |
| 4 | 12.29 | 0.724 |
| 5 | 10.43 | 0.531 |
| 6 | 8.86 | 0.349 |

For this deliberately compact three-group dataset, k = 3 has the strongest silhouette score among the tested values and the inertia curve has a large drop before that point. This is a teaching example with known synthetic structure. Real datasets may not have a clear best value.

## Why starting positions matter

K-means starts with initial centroids. A poor starting position can lead it to a less useful final grouping.

Scikit-learn's KMeans uses multiple initialisations through the `n_init` setting. It runs the algorithm from different starting positions and keeps a solution with low inertia. Setting `random_state` makes the example reproducible.

Even with multiple initialisations, k-means can settle on a local solution rather than the globally best possible clustering. Repeating experiments with different seeds can help you see whether the result is stable.

## Important limitations

K-means is a useful first clustering method, but it has assumptions:

- You must choose the number of clusters in advance.
- It uses distance to centroids, so feature scaling matters.
- It works best for roughly compact, convex groups.
- It can struggle with long, curved or interlocking groups.
- Outliers can pull centroids away from the main group.
- Different starting positions can produce different results.
- It assigns every example to a cluster, even if an example does not fit any group well.

A density-based method such as DBSCAN can find some non-circular shapes and can mark some examples as noise. That is a different approach, which the course may revisit later.

## Common mistakes

- **Choosing k because inertia is smallest.** Inertia keeps decreasing as k increases.
- **Treating the elbow as an exact answer.** It is a visual clue and may be ambiguous.
- **Ignoring feature units.** Scaling is usually important when numerical features have different ranges.
- **Forgetting multiple initialisations.** Starting centroids can affect the final result.
- **Calling a centroid a real example.** It is an average position and may not correspond to an actual record.
- **Assuming every cluster has business meaning.** Interpret and verify each cluster.
- **Using k-means for any shape.** It is best suited to compact, roughly convex clusters.

## Practical exercise

A small shop has six customers described by monthly visits:

[
1, 2, 3, 8, 9, 10
]

Use k-means with (k=2) and starting centroids 2 and 9.

1. Assign each customer to the nearest starting centroid.
2. Calculate the new centroid for each group.
3. Check whether another assignment round would change anything.
4. Explain what inertia measures.
5. Explain why inertia alone cannot choose k.
6. Name two situations where k-means might be a poor choice.

### Answer guidance

The first three points are assigned to centroid 2 and the last three to centroid 9. Their means remain 2 and 9, so the assignments are stable. Inertia measures the sum of squared distances to assigned centroids. It always tends to decrease as k increases, so it must be considered alongside silhouette, cluster sizes, visual inspection and the purpose of the analysis. K-means may be poor for curved clusters or datasets with many influential outliers.

## Summary

K-means divides data into a chosen number of clusters. It alternates between assigning examples to their nearest centroid and updating each centroid to the mean of its assigned examples. Inertia measures within-cluster squared distance, while the silhouette score compares closeness within a group with separation from the nearest other group. Feature scaling, starting positions and cluster shape all affect the result. Choose k using several forms of evidence, not one number.

## Key terminology

| Term | Meaning |
|---|---|
| k-means | A clustering algorithm that assigns examples to k groups around centroids. |
| k | The number of clusters requested. |
| Centroid | The mean position of the examples assigned to a cluster. |
| Assignment step | Placing each example in the cluster of its nearest centroid. |
| Update step | Recalculating each centroid from its assigned examples. |
| Inertia | The sum of squared distances from examples to their assigned centroids. |
| Elbow method | Comparing inertia across k values and looking for a bend in the curve. |
| Silhouette score | A measure of how well an example fits its own cluster compared with another cluster. |
| Initialisation | The starting positions of the centroids. |

## Knowledge assessment

1. What does k mean in k-means?
2. What is a centroid?
3. What are the two repeating steps in k-means?
4. Why is inertia not enough to choose the number of clusters?
5. What does a silhouette score near +1 generally suggest?
6. Why should features with very different units often be scaled?
7. Why can starting centroids influence the result?
8. Name two types of data for which k-means may be unsuitable.

## Further reading

- Scikit-learn, [K-means clustering](https://scikit-learn.org/stable/modules/clustering.html#k-means).
- Scikit-learn, [KMeans API](https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html).
- Scikit-learn, [Silhouette score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html).
