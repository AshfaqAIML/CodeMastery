---
lesson_id: MACHINE-LEARNING-CH07-L01
title: "Learning without Labels"
chapter_id: MACHINE-LEARNING-CH07
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 1
tags: "unsupervised-learning,unlabelled-data,clustering,dimensionality-reduction,anomaly-detection"
---

# Learning without Labels

## Why this matters

Imagine that a librarian receives 500 books with no shelf labels. The librarian can still notice that some books have similar topics, sizes or reading levels. They can place similar books near each other, find unusual books and create a simpler map of the collection.

The librarian is not checking answers supplied by someone else. They are looking for patterns in the information already available.

This is the central idea of **unsupervised learning**. It is a type of machine learning in which we give a model examples and their features, but we do not give it the correct answer for each example. The model tries to find structure in the data.

Chapter 6 showed how a neural network learns from examples. This chapter steps back from predicting a known answer and asks a different question: what useful structure is already present when the answers are not supplied?

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between supervised and unsupervised learning.
- Describe what an unlabelled dataset contains.
- Explain clustering, dimensionality reduction and anomaly detection.
- Give examples of useful questions that unsupervised learning can explore.
- Explain why a cluster number is not automatically a real-world category.
- Recognise the limits of evaluating an unsupervised result when no correct labels are available.
- Prepare a small dataset for an unsupervised experiment without treating discovered patterns as proven facts.

## Prerequisites

You should understand rows, features and numerical measurements from Chapter 2. Chapters 3–6 introduced prediction, models and evaluation. This lesson introduces a different kind of question rather than repeating supervised classification.

## Supervised and unsupervised learning

In **supervised learning**, the dataset contains both the input features and the correct answer, called the label.

Suppose a dataset contains customer records:

| Customer | Monthly visits | Monthly spending | Cancelled? |
|---|---:|---:|---|
| A | 8 | 120 | No |
| B | 2 | 25 | Yes |
| C | 10 | 145 | No |

The feature columns describe the customers. The final column supplies the known outcome. A supervised model can learn to predict whether a new customer may cancel.

In **unsupervised learning**, the correct answer column is not supplied to the model:

| Customer | Monthly visits | Monthly spending |
|---|---:|---:|
| A | 8 | 120 |
| B | 2 | 25 |
| C | 10 | 145 |

The model can look for customers with similar behaviour. It does not know what a "loyal customer" or "at-risk customer" means unless a person investigates the patterns and gives them a justified interpretation.

![Unsupervised learning starts with examples and features but no supplied answer column, then searches for clusters, compressed representations or unusual records.](./01-unsupervised-learning-map.svg)

## Three common unsupervised questions

Unsupervised learning is not one single algorithm. It is a family of methods used for different purposes.

### Find groups: clustering

**Clustering** means organising examples into groups based on similarity.

For example, a shop may have customer records containing visit frequency, average spending and product variety. A clustering method may find groups whose behaviour is similar.

The output is usually a cluster assignment such as 0, 1 or 2. Those numbers are identifiers created by the algorithm. Cluster 2 is not automatically "the best customers", and cluster 0 is not automatically "the least valuable customers".

A person must inspect the original features, check whether the groups are stable and decide whether the patterns are useful for a real purpose.

The next lesson studies k-means, one common clustering method.

### Make data simpler: dimensionality reduction

A dataset can have many features. A customer record may contain hundreds of measurements. A photograph may contain thousands or millions of pixel values.

**Dimensionality reduction** means representing the data with fewer numerical values while trying to preserve useful information.

Think of describing a long journey with a simple map. The map does not preserve every detail of every road, but it can make the main structure easier to see.

The next-but-one lesson introduces **Principal Component Analysis (PCA)**, a method that creates new directions in the data and uses a smaller number of them to represent each example.

### Find unusual examples: anomaly detection

**Anomaly detection** looks for examples that differ noticeably from most of the data.

A bank may look for unusual transaction patterns. A factory may search for sensor readings that differ from normal machine behaviour. A website may investigate a sudden burst of unusual traffic.

An unusual example is not automatically wrong, dangerous or fraudulent. It may be a genuine rare event, a new behaviour, a measurement mistake or simply a valid example that is not well represented by the usual data.

The final lesson in this chapter studies distance and density ideas for finding unusual records.

## What does "similar" mean?

An unsupervised method needs a way to compare examples. Similarity may be measured using distance, density or another mathematical relationship.

Suppose a shop records two measurements for each customer:

- Number of visits in a month.
- Average amount spent per visit.

A customer with 9 visits and an average spend of 110 may be considered closer to a customer with 8 visits and an average spend of 105 than to one with 1 visit and an average spend of 15.

This sounds straightforward, but a feature's scale can change the result. If one feature ranges from 0 to 10 and another ranges from 0 to 100,000, a distance calculation may be dominated by the larger numbers.

**Feature scaling** changes numerical ranges so that a feature measured in large units does not automatically dominate one measured in smaller units. It is often important before distance-based clustering and anomaly detection.

Scaling is not a magic correction. You must still decide which features are meaningful, whether unusual values should be retained and whether the selected distance measure fits the problem.

## A small experiment: discover groups without using answers

The following example creates two-dimensional points around three centres. The dataset generator returns a class identifier as well, but we deliberately do not pass that identifier to k-means.

This is important: the algorithm receives only the feature values. It discovers groups from their geometry, not from the hidden example labels.

Install the packages:

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
import matplotlib.pyplot as plt

from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

# Create example feature values.
# The returned true_labels are deliberately not used by the model.
X, true_labels = make_blobs(
    n_samples=450,
    centers=3,
    cluster_std=[0.65, 0.8, 0.7],
    random_state=42,
)

# Scale the features before using a distance-based method.
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# K-means receives only X_scaled, not true_labels.
model = KMeans(
    n_clusters=3,
    n_init=10,
    random_state=42,
)
cluster_ids = model.fit_predict(X_scaled)

print("Number of examples:", len(X))
print("Cluster sizes:", model.cluster_centers_.shape[0])
print("Examples in each discovered cluster:")

for cluster_id in range(3):
    count = (cluster_ids == cluster_id).sum()
    print(f"Cluster {cluster_id}: {count}")

plt.figure(figsize=(7, 5))
plt.scatter(
    X_scaled[:, 0],
    X_scaled[:, 1],
    c=cluster_ids,
    s=24,
)
plt.scatter(
    model.cluster_centers_[:, 0],
    model.cluster_centers_[:, 1],
    marker="X",
    s=180,
    edgecolor="black",
)
plt.xlabel("Scaled feature 1")
plt.ylabel("Scaled feature 2")
plt.title("Groups discovered without using supplied labels")
plt.tight_layout()
plt.show()
```

The three clusters should appear as groups in the plot. The large X marks show the cluster centres, also called **centroids**.

The cluster numbers can be permuted between runs or implementations. A model that calls one group "0" has not discovered that the group is objectively first or most important.

## What can you honestly conclude?

Unsupervised learning can help you explore, summarise and investigate data. It does not automatically reveal the truth.

After a clustering experiment, you might say:

- "This method divided the records into three groups using these features."
- "The first group has a higher average visit count than the other groups."
- "The grouping is sensitive to the selected feature scales."
- "We need more evidence before using these groups to change customer treatment."

Avoid statements such as:

- "The algorithm discovered three natural customer types."
- "This group is definitely high value."
- "The unusual records are fraud."

Those statements require additional evidence, domain knowledge and, where appropriate, labelled review data.

## How do we judge an unsupervised result?

In supervised learning, we can compare predictions with known labels. In unsupervised learning, we often do not have a correct answer column.

This makes evaluation harder. We may examine:

- Whether the groups are compact and separated under the chosen distance.
- Whether similar results appear across different samples or random initialisations.
- Whether the groups make sense to people who understand the domain.
- Whether the result is useful for a clearly defined task.
- Whether the result changes dramatically when a feature, distance measure or scaling method changes.

For clustering, a metric such as the **silhouette score** compares how close an example is to its own group with how close it is to another group. It can help compare some clustering results, but it is not a universal measure of truth. It tends to favour compact, separated groups and may not suit every shape of cluster.

A high score can still describe a meaningless grouping if the features do not represent a useful question.

## Common mistakes

- **Calling unsupervised learning label-free truth discovery.** It finds patterns under chosen assumptions; people must interpret the results.
- **Treating cluster IDs as meaningful categories.** The numbers are arbitrary identifiers.
- **Ignoring feature scale.** Distance-based methods can be dominated by large numerical ranges.
- **Assuming every example belongs to a useful group.** Some methods force every example into a cluster even when the data has no clear groups.
- **Calling every unusual record an error.** Rare observations may be important and valid.
- **Using a metric as the only judge.** Mathematical scores do not replace domain understanding.
- **Passing known labels into an unsupervised algorithm.** Keep target information separate when the goal is to discover structure without labels.

## Practical exercise

A library has one row per member with these features:

- Number of visits in the last three months.
- Number of books borrowed.
- Average number of days a borrowed book is kept.

No member categories have been supplied.

1. Write one useful question that clustering could help explore.
2. Name one feature that may need scaling and explain why.
3. Explain why a cluster numbered 0 cannot automatically be called "frequent readers".
4. Describe two checks you would perform before acting on the discovered groups.
5. Give one question dimensionality reduction could help answer.
6. Give one example of an unusual record that deserves investigation but is not necessarily an error.

### Answer guidance

A useful clustering question could be: "Do members show different borrowing patterns based on visits, borrowing frequency and time between returns?" The three features have different ranges and units, so scaling may be appropriate before a distance-based method. A person must inspect average feature values and stability before naming a cluster. An unusual member record might show an unusually high number of loans because the person is a volunteer or staff member, rather than because the data is wrong.

## Summary

Unsupervised learning searches for structure when the dataset does not supply the correct answer for each example. Clustering finds groups, dimensionality reduction creates simpler representations, and anomaly detection flags unusual observations. The output depends on the chosen features, scales and assumptions. Cluster identifiers are not real-world meanings, and unusual examples are not automatically errors. Interpret and verify patterns before using them.

## Key terminology

| Term | Meaning |
|---|---|
| Unsupervised learning | Learning patterns from data without supplied target labels. |
| Unlabelled data | Examples that contain features but no supplied correct answer. |
| Clustering | Grouping examples based on similarity. |
| Cluster | A group of examples produced by a clustering method. |
| Centroid | The centre of a cluster in the feature space. |
| Dimensionality reduction | Representing data with fewer numerical dimensions. |
| Anomaly detection | Finding examples that differ from most observations. |
| Feature scaling | Transforming numerical features so their ranges are more comparable. |
| Silhouette score | A measure comparing within-cluster closeness with separation from another cluster. |

## Knowledge assessment

1. What information is present in an unlabelled dataset?
2. How does unsupervised learning differ from supervised learning?
3. What is clustering used for?
4. What is dimensionality reduction?
5. Why is a cluster number not a real-world category?
6. Why can feature scaling affect distance-based methods?
7. Why is an unusual example not automatically a data error?
8. Name two ways to investigate whether an unsupervised result is useful.

## Further reading

- Scikit-learn, [Clustering](https://scikit-learn.org/stable/modules/clustering.html).
- Scikit-learn, [Unsupervised dimensionality reduction](https://scikit-learn.org/stable/modules/unsupervised_reduction.html).
- Scikit-learn, [Novelty and outlier detection](https://scikit-learn.org/stable/modules/outlier_detection.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
