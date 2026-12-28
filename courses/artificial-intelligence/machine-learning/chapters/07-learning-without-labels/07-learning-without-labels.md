---
chapter_id: MACHINE-LEARNING-CH07
chapter_number: 7
title: "Learning without Labels"
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
order: 7
---

# Chapter 7 — Learning without Labels

## Chapter Overview

Move from supervised prediction to discovering structure in data without supplied target labels. Learners explore the purpose and limits of unsupervised learning, perform k-means clustering, compress numerical data with Principal Component Analysis, and identify unusual examples using distance and local-density ideas.

The central theme is interpretation. An algorithm can produce clusters, components or anomaly flags, but the result must be checked against the data and the real-world question before anyone acts on it.

## Why This Chapter Matters

Many useful datasets do not arrive with a correct answer column. A shop may have customer behaviour but no customer categories. A factory may have sensor readings but no confirmed fault labels. A collection of documents may have many numerical features but no simple way to visualise them.

Unsupervised learning offers tools to explore these situations. It can reveal groups, create simpler representations and highlight unusual records. It cannot automatically explain what those patterns mean. This chapter teaches both the methods and the care needed to interpret them honestly.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain the difference between supervised and unsupervised learning.
- Identify clustering, dimensionality reduction and anomaly detection as distinct unsupervised tasks.
- Perform k-means assignment and centroid updates by hand.
- Compare k-means solutions using inertia, silhouette scores, cluster sizes and visual inspection.
- Explain PCA, principal components and explained variance.
- Scale features appropriately and fit PCA without including test information.
- Explain distance-based and density-based anomaly detection.
- Distinguish outlier detection from novelty detection.
- Use Local Outlier Factor on unseen examples in novelty-detection mode.
- Explain why clusters and anomaly flags require human interpretation and review.

## Prerequisites

Chapters 1–6. Learners should understand datasets, features, feature scaling, distances, model evaluation and train/test separation. Each lesson introduces its specific terms before using them.

## Chapter Concepts

1. Unsupervised learning and unlabelled data
2. Clustering and cluster interpretation
3. k-means centroids, assignment and update steps
4. Inertia, the elbow method and silhouette score
5. Dimensionality reduction and Principal Component Analysis
6. Principal components and explained variance
7. Distance-based and density-based anomaly detection
8. Outlier detection, novelty detection and review thresholds

## Lessons

1. [Learning without Labels](./lessons/01-learning-without-labels.md) — **completed manuscript**
2. [Clustering with k-Means](./lessons/02-clustering-with-k-means.md) — **completed manuscript**
3. [Seeing Structure: PCA, Gently](./lessons/03-seeing-structure-pca-gently.md) — **completed manuscript**
4. [Anomaly Detection](./lessons/04-anomaly-detection.md) — **completed manuscript**

## Practical Activities

Use a synthetic dataset or a small, documented dataset of your own.

1. Identify a problem where no target labels are available and explain what unsupervised learning can and cannot answer.
2. Scale two or more numerical features and use k-means to explore possible groups.
3. Calculate one full assignment/update round of k-means by hand.
4. Compare several k values using inertia, silhouette score, cluster sizes and visual inspection.
5. Fit PCA to a dataset with more than two numerical features and plot the first two principal components.
6. Report the cumulative explained variance and describe what information the projection may have discarded.
7. Fit a novelty detector on a reference set and score new examples.
8. Review false alarms and missed anomalies, then write down the limits of the detector.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What is the difference between supervised and unsupervised learning?
- What does clustering attempt to discover?
- Why are cluster identifiers not automatically meaningful categories?
- What is a centroid in k-means?
- What are the assignment and update steps?
- Why does inertia decrease as k increases?
- What does the silhouette score compare, and what are its limitations?
- What is a principal component?
- What does explained variance ratio measure?
- Why can feature scaling change the PCA result?
- Why should the scaler and PCA be fitted only on training data in a predictive workflow?
- What is the difference between outlier detection and novelty detection?
- How does LOF use local density?
- Why is an anomaly alert only a signal for investigation?

## Key Takeaways

- Unsupervised learning explores structure when no target labels are supplied.
- Clustering, dimensionality reduction and anomaly detection answer different questions.
- K-means is useful for compact groups but depends on k, feature scale and initialisation.
- PCA creates new directions that retain as much variance as possible, but a compressed projection can discard useful information.
- Distance and density help identify unusual observations, but an anomaly is not automatically an error.
- Human interpretation, domain context and careful evaluation are essential before acting on unsupervised results.

## Further Reading

- Scikit-learn, [Clustering](https://scikit-learn.org/stable/modules/clustering.html).
- Scikit-learn, [Principal Component Analysis](https://scikit-learn.org/stable/modules/decomposition.html#pca).
- Scikit-learn, [Novelty and outlier detection](https://scikit-learn.org/stable/modules/outlier_detection.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
