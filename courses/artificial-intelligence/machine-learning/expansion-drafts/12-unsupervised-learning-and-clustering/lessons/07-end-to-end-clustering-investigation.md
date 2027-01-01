---
lesson_id: MACHINE-LEARNING-EXP12-L07
title: "An End-to-End Clustering Investigation"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 7
tags: "clustering-workflow,project,model-comparison,cluster-validation,reproducibility"
---

# An End-to-End Clustering Investigation

## Why this matters

You have learned several ways to build clusters. The final task is to use them as part of one careful investigation.

A real clustering project rarely begins with a request such as "run DBSCAN". It begins with a question: can we explore patterns in service use, group products by observable attributes or understand how devices behave over time? The method comes later.

A defensible clustering investigation records what one row represents, why features were selected, how similarity is defined, which methods were compared, what validation evidence was collected and how people interpreted the resulting profiles.

![A complete clustering investigation moves from question to representation, methods, evidence, profiles and a documented decision.](./07-clustering-project-workflow.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Define a clustering question and the population represented by the data.
- Prepare a reproducible feature representation and scaling procedure.
- Compare centroid-based, hierarchical, density-based and probabilistic methods.
- Use internal metrics and external synthetic labels appropriately.
- Profile the selected result in original feature units.
- Record limitations and propose a human review step.
- Produce a reproducible clustering report.

## Prerequisites

Complete Lessons 1–6. You should understand feature representation, hierarchical linkage, DBSCAN, Gaussian mixtures, internal metrics, external validation and cluster profiling.

## The project sequence

Use the following order. It prevents the algorithm choice from hiding problems in the question or the data.

1. **Question:** State why groups would help and what one row represents.
2. **Population:** Document who or what appears in the table and who or what is missing.
3. **Features:** Select relevant columns and exclude identifiers or invalid codes.
4. **Transformation:** Decide how to handle missingness, skew and scale.
5. **Candidates:** Fit methods with different structural assumptions.
6. **Validation:** Compare cluster geometry, sizes, sensitivity and reference agreement where available.
7. **Profiling:** Describe groups using original feature units.
8. **Interpretation:** Decide whether any group descriptions are useful, cautious and supported.
9. **Handoff:** Record code, settings, limitations and a review plan.

## Compare several approaches

This example creates synthetic compact groups. The true generator labels are deliberately not passed to the clustering algorithms. They are used only after fitting to demonstrate external agreement.

The candidates are:

- K-means, which assigns points to the nearest centroid.
- Ward agglomerative clustering, which merges groups to limit increases in within-group squared variation.
- DBSCAN, which discovers density-connected regions and may label points as noise.
- A Gaussian mixture model, which estimates probabilistic components and returns hard labels for comparison.

![Four clustering methods use different assumptions about compact groups, nested merges, dense regions and overlapping probability components.](./07-candidate-method-comparison.svg)

Install the packages:

~~~bash
python -m pip install numpy matplotlib pandas scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.cluster import AgglomerativeClustering, DBSCAN, KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import (
    adjusted_rand_score,
    davies_bouldin_score,
    silhouette_score,
)
from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import StandardScaler

X, reference_labels = make_blobs(
    n_samples=600,
    centers=[[-2, 0], [2, 0], [0, 3]],
    cluster_std=[1.0, 1.2, 0.9],
    random_state=42,
)

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

models = {
    "k-means": KMeans(
        n_clusters=3,
        n_init=10,
        random_state=42,
    ),
    "ward": AgglomerativeClustering(
        n_clusters=3,
        linkage="ward",
    ),
    "DBSCAN": DBSCAN(
        eps=0.30,
        min_samples=6,
    ),
    "Gaussian mixture": GaussianMixture(
        n_components=3,
        n_init=10,
        random_state=42,
    ),
}

all_labels = {}

for name, model in models.items():
    if name == "Gaussian mixture":
        labels = model.fit_predict(X_scaled)
    else:
        labels = model.fit_predict(X_scaled)

    all_labels[name] = labels

    cluster_ids = set(labels) - {-1}
    cluster_count = len(cluster_ids)
    noise_count = int((labels == -1).sum())

    # Internal scores require at least two non-noise clusters.
    keep = labels != -1
    unique_kept = set(labels[keep])

    if len(unique_kept) >= 2 and keep.sum() > len(unique_kept):
        silhouette = silhouette_score(
            X_scaled[keep],
            labels[keep],
        )
        davies = davies_bouldin_score(
            X_scaled[keep],
            labels[keep],
        )
    else:
        silhouette = float("nan")
        davies = float("nan")

    # Reference labels are only used after fitting.
    ari = adjusted_rand_score(reference_labels, labels)

    print(
        f"{name:18s} "
        f"clusters={cluster_count} "
        f"noise={noise_count:3d} "
        f"silhouette={silhouette:.3f} "
        f"Davies-Bouldin={davies:.3f} "
        f"ARI={ari:.3f}"
    )

fig, axes = plt.subplots(2, 2, figsize=(10, 8))
for ax, (name, labels) in zip(axes.ravel(), all_labels.items()):
    ax.scatter(
        X_scaled[:, 0],
        X_scaled[:, 1],
        c=labels,
        s=18,
    )
    ax.set_title(name)
    ax.set_xlabel("Standardised feature 1")
    ax.set_ylabel("Standardised feature 2")

plt.tight_layout()
plt.show()
~~~

The example deliberately uses a dataset with compact, clearly separated groups. It is therefore friendly to centroid-based and Gaussian methods. A different dataset with curved shapes, uneven densities or substantial overlap may produce a different comparison. A method should be chosen because its assumptions fit the question and data, not because it wins on this demonstration.

For DBSCAN, the silhouette and Davies–Bouldin calculations above exclude noise points. State that decision whenever reporting the scores. If a large fraction of the data is noise, a score on the remaining subset can give an incomplete picture.

## Profile the selected candidate

After comparing candidates, choose one result for further interpretation. Do not pick a method only because of one metric.

Use the original features to describe the selected clusters. For example, in a customer activity analysis, report monthly visits, average order value, basket size, cluster size and within-group spread in their original units.

The profile should answer:

- What distinguishes this group from the overall dataset?
- How large is the group?
- How much variation exists inside it?
- Which examples are near group boundaries?
- Does the group remain similar under reasonable changes to the sample or settings?
- What useful question could a domain expert investigate next?

## Project report template

Your final report should include:

| Section | Required content |
|---|---|
| Question | What should the grouping help explore? |
| Row meaning | What does one observation represent? |
| Population | Where did the data come from, and what is not represented? |
| Features | Included and excluded columns with reasons |
| Similarity | Scaling, transformation and distance assumptions |
| Candidate methods | Algorithms, key settings and why they were considered |
| Validation | Internal scores, sizes, noise rate, stability and external reference evidence if available |
| Selected result | Why the grouping is useful for the stated question |
| Profiles | Original-unit summaries and variation |
| Limitations | Assumptions, sensitive proxies, missing groups and alternative explanations |
| Human review | Who should inspect the descriptions and what should not be automated? |
| Reproducibility | Data source, code, environment, seeds and model settings |

## Exercise

A project team chooses a clustering because it produces the highest silhouette score. The result contains one very small cluster, and the profile suggests that it is made up mostly of records with missing values.

1. Why is the highest silhouette not enough?
2. What might the tiny cluster represent?
3. Which data-quality checks would you perform?
4. How would you determine whether the cluster is useful?
5. What should be documented before any operational use?

### Answer guidance

The silhouette measures one aspect of geometric separation; it does not assess whether the cluster reflects meaningful behaviour. The small group may reflect missingness, an unusual measurement process or a genuine rare pattern. Inspect missing-data rates, collection rules, row sources, feature distributions and whether the group persists when missingness is handled differently. Ask domain experts what the group means and document limitations, review steps and consequences before use.

## Common mistakes

- **Starting with a preferred algorithm.** Begin with the question and data representation.
- **Using labels during unsupervised fitting.** Keep external reference labels separate until evaluation.
- **Selecting only by one internal score.** Include sizes, stability, profiles and purpose.
- **Ignoring DBSCAN noise when reporting.** State the noise count and which points were included in metric calculations.
- **Naming clusters before profiling them.** Numeric IDs are not explanations.
- **Using clusters as automatic decisions about people.** Require suitable review and governance.
- **Failing to record transformations and settings.** Clustering can be difficult to reproduce without the full setup.

## Summary

An end-to-end clustering investigation starts with a question and a clear row meaning, then documents features, transformations and similarity assumptions. It compares methods with different structural assumptions, gathers several kinds of validation evidence, profiles groups in original units and communicates limitations. The result is an exploratory model that supports further investigation—not a set of unquestionable real-world categories.

## Key terminology

- **Clustering investigation:** a documented analysis that explores groups under an explicit representation and modelling procedure.
- **Candidate method:** one algorithm and setting combination included in a comparison.
- **External reference label:** an independently supplied label used after fitting to assess agreement.
- **Noise rate:** the proportion of examples labelled as noise by a method such as DBSCAN.
- **Cluster profile:** a summary of the features and variation within an assigned group.
- **Human review:** inspection by people with relevant knowledge before interpreting or acting on a result.
- **Reproducibility:** the ability to rerun an analysis from documented data, code, settings and environment.

## Knowledge check

1. What should come before choosing a clustering algorithm?
2. Why should external labels stay out of model fitting?
3. Why compare methods with different structural assumptions?
4. Why must the DBSCAN noise count be reported?
5. What makes a clustering report reproducible?
6. Why should a cluster label not be the sole basis for an individual decision?

### Answers

1. Define the question, row meaning, population and feature representation.
2. So they remain independent evidence for external evaluation.
3. Different methods represent different cluster shapes and assumptions.
4. Noise points were not assigned to a density-connected cluster and excluding them can change metric interpretation.
5. Record the data source, code, features, transformations, settings, random seeds and environment.
6. Cluster labels are exploratory, can be unstable or biased and do not establish individual truth or causation.

## Further reading

- scikit-learn, Clustering: https://scikit-learn.org/stable/modules/clustering.html
- scikit-learn, Gaussian mixtures: https://scikit-learn.org/stable/modules/mixture.html
- scikit-learn, Clustering performance evaluation: https://scikit-learn.org/stable/modules/clustering.html#clustering-performance-evaluation
