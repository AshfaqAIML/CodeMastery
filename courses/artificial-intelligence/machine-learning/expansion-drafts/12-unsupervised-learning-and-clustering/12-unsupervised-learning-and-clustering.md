---
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
title: "Unsupervised Learning and Clustering"
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 350
order: 12
tags: "unsupervised-learning,clustering,hierarchical-clustering,dbscan,gaussian-mixtures,cluster-validation"
---

# Chapter 12 — Unsupervised Learning and Clustering

## Why this chapter matters

A dataset does not always arrive with a correct answer column. A shop may have records of how customers use its services, but no agreed customer categories. A hospital may have measurements describing patient journeys, but no label that says which patterns should be grouped together. A researcher may have observations and want to explore whether they form meaningful groups.

Clustering is one way to investigate such questions. It tries to group examples that are similar under a chosen representation and similarity rule. The important phrase is **under a chosen representation**. An algorithm does not discover a single unquestionable truth hidden inside a table. It finds structure according to the features, distance, assumptions and settings supplied to it.

The existing course introduced k-means. This chapter broadens the toolkit:

- Hierarchical clustering builds nested groups and allows you to inspect different levels.
- DBSCAN finds dense regions and can leave isolated examples unassigned to a cluster.
- Gaussian mixture models estimate overlapping probability distributions and provide soft membership.
- Cluster validation compares the geometry, separation, stability and usefulness of candidate groupings.
- Cluster profiling translates numerical group assignments into cautious descriptions that can be checked by people with domain knowledge.

You will not be asked to select an algorithm because it produces the most attractive plot. You will learn to state the question, choose the representation, compare plausible methods and explain what the result does—and does not—support.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain why clustering results depend on the selected features, transformations and similarity measure.
- Describe hierarchical agglomeration, linkage rules and dendrograms.
- Use DBSCAN and explain the roles of `eps` and `min_samples`.
- Explain DBSCAN's core, border and noise points, including the meaning of the label `-1`.
- Fit Gaussian mixture models and explain soft membership probabilities.
- Compare candidate clusterings using internal scores, external labels when trustworthy, and stability evidence.
- Profile discovered groups using interpretable original feature values.
- Identify common clustering limitations, including scale sensitivity, density assumptions, unstable results and unjustified cluster labels.
- Design a reproducible investigation that separates algorithm output from human interpretation.

## Prerequisites

You should understand rows and features, numerical scaling, basic distances, and the purpose of unsupervised learning. Revisit existing Chapter 7, Lesson 2 for the introductory k-means procedure, inertia and silhouette score. This chapter assumes that you can read basic Python and use pandas and scikit-learn.

## Chapter roadmap

| Lesson | Main coverage | Practical output |
|---:|---|---|
| 1. Clustering Begins with Representation | Prediction questions vs exploratory grouping; feature selection; scaling; distance and similarity; shape assumptions | A documented representation and distance choice |
| 2. Hierarchical Clustering and Dendrograms | Agglomerative merging; single, complete, average and Ward linkage; dendrogram reading and cutting | A dendrogram and a linkage comparison |
| 3. Density-Based Clustering with DBSCAN | Density, core/border/noise points; `eps`; `min_samples`; parameter sensitivity and limitations | A DBSCAN parameter investigation |
| 4. Probabilistic Clustering with Gaussian Mixtures | Mixture components; soft membership; covariance structures; EM intuition; AIC and BIC | A Gaussian-mixture model comparison |
| 5. Evaluating Clustering Results | Silhouette, Calinski–Harabasz, Davies–Bouldin; trusted external labels; stability and metric limits | A multi-evidence comparison table |
| 6. Profiling and Interpreting Clusters | Sizes, distributions, original units, naming, uncertainty, usefulness and responsible communication | A cluster profile and interpretation note |
| 7. An End-to-End Clustering Investigation | Problem framing, representation, candidate methods, evaluation, profiling, limitations and handoff | A reproducible clustering report |

## Chapter project — investigate patterns in service-use data

Use the synthetic customer activity dataset introduced in Lesson 7 or select a real dataset whose source, licence and row meaning are documented. You are exploring structure, not predicting a known target.

Your report must include:

1. The question you are investigating and why grouping might be useful.
2. A clear definition of one row and the population represented.
3. A feature list with exclusions and reasons.
4. A documented scaling or transformation decision.
5. At least three plausible clustering candidates, including at least one method other than k-means.
6. A comparison that includes internal scores and visual or descriptive checks.
7. A stability check or a clear explanation of why one was not feasible.
8. A profile of each selected cluster using original feature units.
9. Limitations, including the fact that an algorithmic group is not automatically a real-world category.
10. A recommended use, a human review step and one situation where the result should not be used.

### Assessment rubric

| Component | Points |
|---|---:|
| Question, population and row meaning | 10 |
| Feature representation and distance/scaling rationale | 15 |
| Correct use of clustering algorithms | 15 |
| Validation evidence and metric limitations | 20 |
| Stability or sensitivity analysis | 10 |
| Cluster profiles in interpretable units | 15 |
| Responsible interpretation and limitations | 10 |
| Reproducibility and clear communication | 5 |
| **Total** | **100** |

A strong submission explains why the selected clustering is useful for the stated question. It does not claim that one algorithm has revealed the only correct grouping.

## Key terminology preview

- **Clustering:** grouping examples according to similarity under a chosen representation and method.
- **Linkage:** the rule used to define the distance between clusters during hierarchical clustering.
- **Dendrogram:** a tree-shaped diagram showing the order and merge distances of hierarchical clusters.
- **Density:** how many examples occupy a region relative to its neighbourhood.
- **Core point:** a DBSCAN example with enough neighbouring examples inside the selected radius.
- **Soft membership:** probabilities or degrees of membership across possible mixture components.
- **Internal validation:** evaluating a clustering using the feature representation and cluster assignments without known reference labels.
- **External validation:** comparing cluster assignments with independent reference labels, when those labels are meaningful and trustworthy.
- **Stability:** how consistently a clustering appears when the sample or modelling choices change.
- **Cluster profile:** a descriptive summary of the examples assigned to a cluster.

## Further reading

- scikit-learn, Clustering: https://scikit-learn.org/stable/modules/clustering.html
- scikit-learn, Gaussian mixture models: https://scikit-learn.org/stable/modules/mixture.html
- scikit-learn, Clustering performance evaluation: https://scikit-learn.org/stable/modules/clustering.html#clustering-performance-evaluation
- SciPy, Hierarchical clustering: https://docs.scipy.org/doc/scipy/reference/cluster.hierarchy.html
- Gareth James et al., *An Introduction to Statistical Learning*: https://www.statlearning.com/

## Chapter status

This chapter is a review draft in `expansion-drafts/`. It is not yet part of the canonical course outline and is not published on the CodeMastery website.
