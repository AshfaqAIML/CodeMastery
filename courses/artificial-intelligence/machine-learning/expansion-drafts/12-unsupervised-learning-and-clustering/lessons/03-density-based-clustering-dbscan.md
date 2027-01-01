---
lesson_id: MACHINE-LEARNING-EXP12-L03
title: "Density-Based Clustering with DBSCAN"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 3
tags: "dbscan,density-based-clustering,eps,min-samples,noise,core-points"
---

# Density-Based Clustering with DBSCAN

## Why this matters

Imagine a map of delivery stops. Some stops form busy neighbourhoods, while others are isolated. You may want to identify the dense neighbourhoods without deciding in advance that there must be exactly three or four groups.

**DBSCAN** is a density-based clustering method. It looks for regions where enough examples lie close to one another. It can find non-spherical shapes and can leave examples that do not belong to a dense region unassigned.

The lesson is not an anomaly-detection tutorial. DBSCAN's noise label means that an example was not assigned to a density-connected cluster under the chosen settings. It does not prove that the example is faulty, fraudulent or unusual in a business sense.

![DBSCAN grows clusters from dense core points and can leave isolated points labelled as noise.](./03-dbscan-density-regions.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain DBSCAN's density-based approach.
- Distinguish core, border and noise points.
- Explain the roles of `eps` and `min_samples`.
- Fit DBSCAN and interpret its cluster labels.
- Investigate how parameter changes affect cluster count and noise.
- Recognise limitations when clusters have very different densities or when feature scaling is inappropriate.

## Prerequisites

You should understand clustering, distances and feature scaling. Revisit Lesson 1 for the importance of representation and Lesson 2 for the difference between centroid-based and hierarchical approaches.

## The density idea

DBSCAN stands for **Density-Based Spatial Clustering of Applications with Noise**. Its central idea is that a cluster is a region with enough nearby examples.

Two settings control the method:

- **eps (`eps`):** the neighbourhood radius. It defines how close examples need to be to count as neighbours.
- **min_samples:** the minimum number of examples required within that neighbourhood for an example to qualify as a core point. The point itself is included in the count by scikit-learn.

The method uses three kinds of points:

### Core point

A **core point** has at least `min_samples` examples within its `eps` neighbourhood. It lies in a sufficiently dense region and can help expand a cluster.

### Border point

A **border point** does not have enough neighbours to be a core point, but it lies within the neighbourhood of a core point. It can be assigned to that cluster.

### Noise point

A **noise point** is not reached by a core point's density-connected region. In scikit-learn's DBSCAN output, it receives the label `-1`.

![Core, border and noise points have different roles in the density-based cluster expansion.](./03-core-border-noise.svg)

## How DBSCAN grows a cluster

At a high level:

1. Choose an unvisited example.
2. Inspect its `eps` neighbourhood.
3. If the neighbourhood is too small, mark the example as noise for now.
4. If it has enough neighbours, it is a core point and a new cluster can expand from it.
5. Add reachable neighbours and continue exploring their neighbourhoods.
6. Continue until all examples have been visited.

An example initially labelled noise may later be reached from a core point and become a border point. Therefore, the output label is determined by the density structure and the algorithm's expansion process, not by a human category.

## Why feature scaling is important

DBSCAN relies on distances. If one feature has a much larger numerical range than another, it can dominate the neighbourhood definition. A radius that works for one representation may be meaningless for another.

Scaling does not make every feature equally important in the real world. It simply changes how the numerical distances are computed. Choose features and transformations based on the question, as discussed in Lesson 1.

## Fit DBSCAN on two curved groups

This example uses a two-moons dataset, whose curved groups are difficult for a centroid-based method to represent with a small number of spherical clusters. The generated reference labels are not given to DBSCAN; they are only available as a teaching aid and are not used during fitting.

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import matplotlib.pyplot as plt

from sklearn.cluster import DBSCAN
from sklearn.datasets import make_moons
from sklearn.preprocessing import StandardScaler

X, reference_labels = make_moons(
    n_samples=500,
    noise=0.07,
    random_state=42,
)

X_scaled = StandardScaler().fit_transform(X)

model = DBSCAN(
    eps=0.22,
    min_samples=6,
)
labels = model.fit_predict(X_scaled)

cluster_ids = sorted(set(labels) - {-1})
noise_count = int((labels == -1).sum())

print("Clusters found:", len(cluster_ids))
print("Noise examples:", noise_count)

for cluster_id in cluster_ids:
    print(
        f"Cluster {cluster_id}: "
        f"{int((labels == cluster_id).sum())} examples"
    )

plt.figure(figsize=(7, 5))
plt.scatter(
    X_scaled[:, 0],
    X_scaled[:, 1],
    c=labels,
    s=24,
)
plt.title("DBSCAN on a two-moons dataset")
plt.xlabel("Standardised feature 1")
plt.ylabel("Standardised feature 2")
plt.tight_layout()
plt.show()
~~~

The chosen `eps` value is tied to the scaled feature space. Changing the scaling method, feature set or units can require different parameters.

## Investigate parameter sensitivity

DBSCAN does not ask you to specify the number of clusters directly. But its result depends strongly on `eps` and `min_samples`.

Try several radii:

~~~python
for eps in [0.12, 0.16, 0.20, 0.24, 0.28, 0.32]:
    labels = DBSCAN(
        eps=eps,
        min_samples=6,
    ).fit_predict(X_scaled)

    clusters = set(labels) - {-1}
    noise = int((labels == -1).sum())

    print(
        f"eps={eps:.2f} "
        f"clusters={len(clusters)} "
        f"noise={noise}"
    )
~~~

A radius that is too small may leave many points as noise or create many tiny clusters. A radius that is too large may merge distinct regions into one cluster. Increasing `min_samples` makes the definition of a dense region more demanding and may classify more examples as noise.

A reasonable investigation should record the parameter values, number and sizes of clusters, fraction of noise, and how stable the structure looks under small parameter changes.

## DBSCAN's strengths and limitations

**Strengths**

- It does not require the number of clusters in advance.
- It can detect non-spherical groups.
- It can leave low-density points unassigned.
- It can be useful when the data contains meaningful dense regions separated by sparse areas.

**Limitations**

- One global `eps` value may struggle when clusters have very different densities.
- Distance becomes less informative in very high-dimensional spaces.
- Results can change substantially with feature scaling and parameter settings.
- Border-point assignments can depend on the density-connected expansion.
- Large datasets may require careful memory and runtime planning.
- Noise does not mean an example is invalid or harmful.

For datasets with clusters of substantially varying density, consider whether a method designed for that structure is more suitable. Do not keep adjusting `eps` merely to make the output look like a desired answer.

## Exercise

You apply DBSCAN and observe that almost every example is labelled noise. After increasing `eps`, several small clusters appear. After increasing it again, the dataset becomes one large cluster.

1. What does `eps` control?
2. What does `min_samples` control?
3. Why can a too-small radius create many noise points?
4. Why can a too-large radius merge unrelated regions?
5. What should you inspect besides the number of clusters?

### Answer guidance

`eps` defines the neighbourhood radius, while `min_samples` determines the density threshold for core points. A radius that is too small leaves many examples without enough neighbours. A large radius connects regions that should remain separate. Inspect cluster sizes, noise fraction, domain profiles, stability to nearby settings and whether the representation makes distance meaningful.

## Common mistakes

- **Treating `-1` as a business class.** It is DBSCAN's noise label under the selected settings.
- **Assuming DBSCAN discovers the correct number of clusters.** It discovers density-connected regions under its parameters.
- **Using raw features with incompatible scales.** The neighbourhood radius can become dominated by large-valued columns.
- **Choosing `eps` solely because a desired number of clusters appears.** Check geometry and stability instead.
- **Ignoring varying densities.** A single radius may not describe every group well.
- **Calling noise points anomalies automatically.** They require separate context and review.

## Summary

DBSCAN finds clusters as dense, connected regions. Core points have enough neighbours within `eps`; border points are reached by a core point; noise points receive label `-1`. The method does not require a cluster count in advance and can find non-spherical shapes, but it is sensitive to scaling and parameter choices and may struggle with different cluster densities. Interpret its noise label as a method-specific assignment, not a real-world verdict.

## Key terminology

- **DBSCAN:** a density-based clustering method that can label low-density examples as noise.
- **Density:** how many examples occupy a neighbourhood region.
- **eps:** the radius used to define a local neighbourhood.
- **min_samples:** the minimum neighbourhood count required for a core point.
- **Core point:** an example with enough neighbours inside the chosen radius.
- **Border point:** an example reached by a core point but not dense enough to be core itself.
- **Noise point:** an example not assigned to a density-connected cluster.
- **Density-connected:** linked through a chain of core-point neighbourhoods.

## Knowledge check

1. Does DBSCAN require the number of clusters as an input?
2. What makes a point a core point?
3. What does a DBSCAN label of `-1` mean?
4. Why can a global `eps` fail when densities differ?
5. Why should the feature representation be reviewed before tuning DBSCAN?

### Answers

1. No.
2. It has at least `min_samples` examples in its `eps` neighbourhood, including itself.
3. The example was not assigned to a density-connected cluster under the chosen settings.
4. One radius may be too small for sparse groups and too large for dense groups.
5. DBSCAN's neighbourhoods are based on distances, which depend on the features, units and scaling.

## Further reading

- scikit-learn, DBSCAN: https://scikit-learn.org/stable/modules/generated/sklearn.cluster.DBSCAN.html
- scikit-learn, Clustering overview: https://scikit-learn.org/stable/modules/clustering.html
- Chapter 7, Lesson 4 — Anomaly Detection, for a separate treatment of anomaly and novelty detection.
