---
lesson_id: MACHINE-LEARNING-EXP12-L05
title: "Evaluating Clustering Results"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 5
tags: "cluster-validation,silhouette,calinski-harabasz,davies-bouldin,adjusted-rand,stability"
---

# Evaluating Clustering Results

## Why this matters

A clustering algorithm will usually return some assignments when you provide data and settings. That does not mean the result is useful.

A clustering can split one coherent group into many tiny groups, combine groups that should be separate, or create patterns that are driven by scale and noise. You need evidence to decide whether a candidate grouping is worth investigating further.

Unlike supervised prediction, clustering often has no correct label column to compare against. There is no single score that can certify a result. This lesson combines **internal validation**, **external validation** when trustworthy reference labels exist, and **stability evidence** across repeated samples.

![Cluster evaluation combines geometry, reference information where available, and stability evidence.](./05-three-evidence-families.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why clustering needs multiple kinds of evidence.
- Interpret silhouette, Calinski–Harabasz and Davies–Bouldin scores at a practical level.
- Explain how external validation differs from internal validation.
- Use Adjusted Rand Index when independent reference labels are available.
- Compare cluster assignments across repeated samples to investigate stability.
- Identify why a good internal score does not prove that clusters are useful or real.

## Prerequisites

You should understand k-means, hierarchical clustering, DBSCAN and Gaussian mixture models at an introductory level. Revisit the existing Chapter 7, Lesson 2 for the first introduction to inertia and silhouette score.

## Why there is no single clustering accuracy

In supervised classification, a known target label allows you to compare predicted labels with reference labels. In exploratory clustering, the true groups may not be known or may not exist as discrete categories.

A method can still be evaluated, but the question changes. You can inspect:

- How compact are the points inside each cluster?
- How far apart are different clusters?
- Are clusters very unbalanced in size?
- Do the results survive small sample or parameter changes?
- Do the groups have an interpretable profile?
- Do they help answer the original exploration question?

A clustering metric measures one property of a particular representation and assignment. It cannot decide whether the analysis question was meaningful.

## Internal validation metrics

Internal metrics use the feature representation and assigned cluster labels. They do not require known reference labels.

### Silhouette score

For each example, the silhouette score compares how close it is to its own cluster with how close it is to the nearest other cluster.

- Values near +1 suggest that examples are much closer to their own cluster.
- Values near 0 suggest that examples are close to a cluster boundary.
- Negative values suggest that another cluster may be closer.

The score is often useful for compact, separated groups. It may favour convex structures and can be difficult to interpret for density-based methods, highly irregular shapes or clusters with different densities.

### Calinski–Harabasz score

The **Calinski–Harabasz score** compares separation between clusters with dispersion inside clusters. Larger values are generally preferred among candidate results on the same dataset and representation.

It can favour compact, separated clusters and should not be interpreted as a universal quality measure.

### Davies–Bouldin score

The **Davies–Bouldin score** compares the within-cluster spread of groups with the distance between their centres. Smaller values are generally preferred.

It is also sensitive to the geometry and representation used. Compare candidate methods carefully rather than ranking unrelated analyses by raw scores.

![Three internal metrics emphasise different aspects of cluster compactness and separation.](./05-internal-metric-intuition.svg)

## External validation when reference labels exist

Sometimes a dataset has independently collected labels. For example, a synthetic data generator may provide the group from which each point was sampled. In a real study, a trusted external category may be available from an independent process.

These labels must not be supplied to the clustering algorithm if you want to evaluate unsupervised discovery. They are held back and used only after fitting.

The **Adjusted Rand Index (ARI)** measures agreement between two ways of grouping examples while correcting for agreement expected by chance. It is invariant to the numerical names assigned to clusters. A score near 1 indicates strong agreement; a score around 0 indicates agreement close to chance under the index's adjustment, and negative values can occur.

External labels are not always a perfect truth. An organisation's existing category may be outdated, subjective or unrelated to the behaviour you want to explore. A high ARI means the clustering agrees with those labels; it does not prove that the labels are appropriate.

## Compare candidate clusterings

This example compares k-means and agglomerative clustering on the same standardised synthetic dataset. The generator's labels are kept separate from fitting and used only for external evaluation.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.cluster import AgglomerativeClustering, KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import (
    adjusted_rand_score,
    calinski_harabasz_score,
    davies_bouldin_score,
    silhouette_score,
)
from sklearn.preprocessing import StandardScaler

X, reference_labels = make_blobs(
    n_samples=600,
    centers=3,
    cluster_std=[0.75, 0.95, 0.85],
    random_state=42,
)

X_scaled = StandardScaler().fit_transform(X)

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
}

for name, model in models.items():
    labels = model.fit_predict(X_scaled)

    silhouette = silhouette_score(X_scaled, labels)
    calinski = calinski_harabasz_score(X_scaled, labels)
    davies = davies_bouldin_score(X_scaled, labels)

    # Reference labels are not used during model fitting.
    ari = adjusted_rand_score(reference_labels, labels)

    print(
        f"{name:10s} "
        f"silhouette={silhouette:.3f} "
        f"Calinski-Harabasz={calinski:.1f} "
        f"Davies-Bouldin={davies:.3f} "
        f"ARI={ari:.3f}"
    )
~~~

These scores describe one synthetic data design. They are useful for practising the measures, not for claiming that one algorithm is best for all clustering tasks.

## Stability: would a different sample produce similar groups?

A clustering can achieve a strong internal score and still be fragile. If small changes to the sample lead to a very different grouping, the result may be sensitive to the particular examples that were collected.

One approach is to:

1. Draw repeated subsets from the same training pool.
2. Fit the same clustering procedure to each subset.
3. Assign the same fixed anchor examples using each fitted model, when the estimator supports prediction.
4. Compare the anchor assignments across runs using a label-permutation-invariant measure such as ARI.

The numerical cluster IDs may change from one run to another. That is not a problem for ARI because it compares the grouping structure rather than requiring the same numeric names.

The following example uses k-means. Some clustering algorithms do not provide a natural `predict` method for unseen examples, so their stability analysis may require a carefully defined alternative.

~~~python
import numpy as np

from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import adjusted_rand_score
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(
    n_samples=700,
    centers=3,
    cluster_std=4.0,
    random_state=42,
)

X_scaled = StandardScaler().fit_transform(X)
rng = np.random.default_rng(42)

anchor_indices = rng.choice(
    len(X_scaled),
    size=150,
    replace=False,
)
X_anchor = X_scaled[anchor_indices]

runs = []
for seed in range(20):
    subset_indices = rng.choice(
        len(X_scaled),
        size=150,
        replace=False,
    )

    model = KMeans(
        n_clusters=3,
        n_init=10,
        random_state=seed,
    )
    model.fit(X_scaled[subset_indices])
    runs.append(model.predict(X_anchor))

ari_values = []
for i in range(len(runs)):
    for j in range(i + 1, len(runs)):
        ari_values.append(
            adjusted_rand_score(runs[i], runs[j])
        )

print("Pairwise ARI comparisons:", len(ari_values))
print("Mean stability ARI:", np.mean(ari_values).round(3))
print("Minimum pairwise ARI:", np.min(ari_values).round(3))
~~~

A high pairwise ARI suggests that these fitted models assign the anchor examples similarly under this resampling design. It is not a confidence interval for a performance metric, and it does not prove accuracy or usefulness.

## Put the evidence together

Use a comparison table rather than selecting a winner from one number.

| Evidence | Question answered | Limitation |
|---|---|---|
| Silhouette | Are examples closer to their own cluster than to another? | Favours some compact geometries |
| Calinski–Harabasz | How does between-cluster separation compare with within-cluster dispersion? | Depends on centroid-like separation |
| Davies–Bouldin | How much cluster spread exists relative to centre separation? | Uses a particular compactness/separation view |
| External ARI | Does the grouping agree with independent reference labels? | Reference labels may be incomplete or inappropriate |
| Stability | Does the grouping persist across repeated samples? | Stable groups can still be wrong or unhelpful |
| Cluster profiles | Can a person describe the groups in original feature units? | Descriptions can be subjective and require review |

The final decision must return to the original question. A clustering that is slightly worse on one metric may still be more useful if it is stable, interpretable and appropriate to the data geometry.

## Exercise

Two candidate clusterings have these results:

| Evidence | Candidate A | Candidate B |
|---|---:|---:|
| Silhouette | 0.61 | 0.48 |
| Davies–Bouldin (lower is better) | 0.55 | 0.72 |
| Pairwise stability ARI | 0.42 | 0.88 |
| Cluster sizes | One tiny group | Three balanced groups |

1. Which candidate has better internal scores?
2. Which candidate is more stable?
3. Why might Candidate B still deserve investigation?
4. What other evidence would you want before deciding?

### Answer guidance

Candidate A has the stronger silhouette and Davies–Bouldin values. Candidate B has much higher stability and more balanced group sizes. Candidate A's tiny cluster may be a real small group or an artefact; inspect its profile and sensitivity. The choice depends on the purpose, representation, cluster profiles, domain review and whether the metrics fit the geometry.

## Common mistakes

- **Calling silhouette a clustering accuracy score.** It measures a geometric relationship.
- **Comparing metrics across different datasets as if they were on one universal scale.** Interpret scores within the same analysis design.
- **Using reference labels during fitting and then calling the result unsupervised.** Keep external labels out of the fit.
- **Trusting an existing category label automatically.** Reference labels can be imperfect or irrelevant.
- **Ignoring cluster size and stability.** A good average score can hide fragile or tiny groups.
- **Choosing one metric as the final judge.** Combine numerical evidence with the original question and human interpretation.

## Summary

Clustering evaluation uses several kinds of evidence because no single answer label or score is usually available. Internal metrics assess geometry, external metrics compare with independent reference labels when they are trustworthy, and stability analysis checks whether groups change across samples. Cluster sizes and profiles add context. The final choice should answer the stated question rather than maximise one statistic.

## Key terminology

- **Internal validation:** assessing a clustering using the feature representation and cluster assignments.
- **External validation:** comparing cluster assignments with independent reference labels.
- **Silhouette score:** a measure comparing within-cluster closeness with nearest alternative-cluster separation.
- **Calinski–Harabasz score:** a ratio comparing between-cluster dispersion with within-cluster dispersion.
- **Davies–Bouldin score:** a measure of cluster spread relative to separation between clusters.
- **Adjusted Rand Index:** a chance-adjusted measure of agreement between two groupings.
- **Stability analysis:** testing whether clustering assignments remain similar under changes to the sample or modelling choices.
- **Anchor examples:** fixed observations used to compare repeated fitted clusterings.

## Knowledge check

1. Why is there no single clustering accuracy score?
2. Does a high silhouette score prove that clusters are useful?
3. When should ARI be used?
4. Why should external reference labels be kept out of fitting?
5. What does a pairwise stability ARI compare?

### Answers

1. Clusterings often have no known correct class labels, and different metrics emphasise different properties.
2. No. It is one geometric score and may not reflect domain usefulness or other cluster shapes.
3. When independent reference labels are available and meaningful.
4. Otherwise the result would no longer be an independent unsupervised grouping.
5. The agreement between two sets of cluster assignments on the same anchor examples.

## Further reading

- scikit-learn, Clustering performance evaluation: https://scikit-learn.org/stable/modules/clustering.html#clustering-performance-evaluation
- scikit-learn, Adjusted Rand Index: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.adjusted_rand_score.html
- scikit-learn, Silhouette score: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html
