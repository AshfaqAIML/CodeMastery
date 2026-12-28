---
lesson_id: MACHINE-LEARNING-CH07-L04
title: "Anomaly Detection"
chapter_id: MACHINE-LEARNING-CH07
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 50
order: 4
tags: "anomaly-detection,outlier-detection,novelty-detection,distance,density,local-outlier-factor,isolation-forest"
---

# Anomaly Detection

## Why this matters

Imagine that a factory records the temperature and vibration of a machine every minute. Most readings form familiar patterns. One reading suddenly shows an unusual combination of high temperature and strong vibration.

The reading deserves attention, but it does not prove that the machine is broken. It may be a sensor problem, a real fault, a rare operating condition or a normal event that has not been seen before.

**Anomaly detection** is the process of finding observations that look unusual compared with the rest of the data. It is useful for creating alerts and investigation queues, but a model's alert is not a final explanation.

This lesson brings together two useful ideas: distance and density. It also introduces Local Outlier Factor (LOF), which checks whether a point is unusually sparse compared with its neighbours, and Isolation Forest, which looks for points that are easy to separate from the rest.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between an outlier and a novelty.
- Describe distance-based and density-based anomaly detection.
- Calculate a simple distance by hand and compare it with a reference group.
- Explain how Local Outlier Factor compares local density.
- Explain the basic idea behind Isolation Forest.
- Use scikit-learn's LocalOutlierFactor in novelty-detection mode.
- Understand why feature scaling and the expected anomaly rate affect the result.
- Explain why an anomaly score is an investigation signal, not proof of wrongdoing.

## Prerequisites

You should understand distance and feature scaling from earlier chapters, clustering from Lesson 2 and dimensionality reduction from Lesson 3. The model in this lesson does not need target labels to learn ordinary patterns.

## What is an anomaly?

An **anomaly** is an observation that differs noticeably from the pattern of most other observations.

In a bank transaction dataset, an anomaly might be a payment with an unusually large amount, a rare location and an unusual time. In a factory, it might be a sensor reading that differs from the machine's normal operating range.

An unusual point can have several explanations:

- A data-entry mistake.
- A failed or miscalibrated sensor.
- A genuine but rare event.
- A new behaviour that was not represented in earlier data.
- A normal event whose context is not captured by the features.

Anomaly detection does not automatically tell us which explanation is correct.

## Outlier detection and novelty detection

These two tasks are related, but they describe different data situations.

### Outlier detection

In **outlier detection**, the reference dataset may already contain unusual observations. The algorithm tries to identify examples that differ from the main body of the training data.

You might use it to inspect an existing dataset before deciding which records require further review.

### Novelty detection

In **novelty detection**, you have a reference dataset that is intended to represent normal behaviour. You train the detector on that reference data and then examine new observations to see whether they look unusual.

For example, you may train on several weeks of stable machine readings, then score new readings as they arrive.

The distinction matters when using software. Scikit-learn's LocalOutlierFactor has different methods available for ordinary outlier detection and novelty detection. In novelty mode, predictions should be made on new, unseen examples rather than the same examples used for fitting.

## Distance: how far is the example from normal data?

A simple way to look for unusual observations is to calculate their distance from other examples.

For example, suppose typical machine readings are near:

[
(20, 4), (21, 5), (22, 4)
]

A new reading is:

[
(40, 18)
]

Using Euclidean distance, the distance between ((40,18)) and ((22,4)) is:

[
d = sqrt{(40-22)^2 + (18-4)^2}
]

[
d = sqrt{324 + 196} = sqrt{520} approx 22.8
]

This is much farther from the typical readings than the readings are from one another. It is a candidate for investigation.

Distance depends on scale. If the first feature is temperature in hundreds and the second is vibration measured in tiny fractions, the large-scale feature can dominate. Scale numerical features appropriately before distance-based comparisons.

Distance also depends on the shape of the normal data. A point can be far from the global centre but still fit a legitimate rare group. That is why a single global distance threshold may not be enough.

## Density: how crowded is the neighbourhood?

**Density** describes how many examples are found in a region of the feature space.

Imagine a busy street and a quiet side road. If nearly every nearby point belongs to a dense group, one isolated point may be unusual. But if the point sits in a neighbourhood that is naturally sparse, it may not be unusual at all.

A density-based method compares an example with its neighbours. It asks whether the example's local region is much less crowded than the local regions around nearby points.

![Anomaly detection compares distance and local density: a remote point and a point in a sparse local neighbourhood are candidates for investigation.](./04-anomaly-distance-density.svg)

## Local Outlier Factor

**Local Outlier Factor (LOF)** compares the local density around a point with the local density around its neighbours.

- If a point has a similar density to nearby points, it may be ordinary.
- If the point is much less dense than its neighbours, it may be an outlier.
- A point can be in a globally sparse region and still be ordinary if the surrounding region is similarly sparse.

LOF is useful because some datasets contain several groups with different densities. A single global distance threshold may not describe all those groups well.

The parameter `n_neighbors` controls how many nearby examples are considered. A small value focuses on a very local neighbourhood; a larger value considers a broader region. The appropriate value depends on the data.

Scikit-learn uses `-1` to indicate an outlier and `1` to indicate an inlier in its prediction output.

## Isolation Forest

**Isolation Forest** uses a different idea. It builds many random decision trees that split the feature space. Unusual points are often separated from other examples after fewer splits because they occupy less crowded regions.

The algorithm measures how quickly examples become isolated across the trees. Shorter average paths indicate a stronger anomaly signal.

Isolation Forest is a practical option for larger and higher-dimensional datasets. Its results still depend on the features and the expected anomaly rate, and it does not explain the real-world reason that an observation is unusual.

## Train a novelty detector on normal reference data

The following example creates two common groups of normal machine readings. It then creates additional unusual readings for a held-out test set.

The detector is fitted only on the normal reference readings. It never receives the hidden labels that identify the synthetic anomalies. Those labels are used only after prediction to inspect the demonstration's result.

We use a **RobustScaler**, which scales features using the median and interquartile range. This can be less affected by extreme values than ordinary standardisation.

Install the packages:

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import make_blobs
from sklearn.model_selection import train_test_split
from sklearn.neighbors import LocalOutlierFactor
from sklearn.preprocessing import RobustScaler

# Generate reference examples representing normal behaviour.
X_normal, _ = make_blobs(
    n_samples=700,
    centers=[(0, 0), (4, 4)],
    cluster_std=[0.45, 0.65],
    random_state=42,
)

# Split normal examples into a reference set and normal test examples.
X_train, X_normal_test = train_test_split(
    X_normal,
    test_size=0.25,
    random_state=42,
)

# Create unusual examples for demonstration.
rng = np.random.default_rng(42)
X_anomalies = rng.uniform(
    low=-3.5,
    high=7.5,
    size=(25, 2),
)

# The test set contains normal examples and injected anomalies.
X_test = np.vstack([X_normal_test, X_anomalies])

# This flag is used only to review the synthetic demonstration later.
# It is not passed to the scaler or the anomaly detector.
known_anomaly = np.concatenate([
    np.zeros(len(X_normal_test), dtype=int),
    np.ones(len(X_anomalies), dtype=int),
])

# Fit scaling only on normal reference data.
scaler = RobustScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# novelty=True means the model is trained on reference data
# and used to score new, unseen examples.
detector = LocalOutlierFactor(
    n_neighbors=20,
    contamination="auto",
    novelty=True,
)
detector.fit(X_train_scaled)

predictions = detector.predict(X_test_scaled)
flagged = predictions == -1

# Review the synthetic test labels after detection.
true_anomalies = known_anomaly == 1

true_alerts = np.sum(flagged & true_anomalies)
false_alerts = np.sum(flagged & ~true_anomalies)
missed_anomalies = np.sum(~flagged & true_anomalies)

print("New examples:", len(X_test))
print("Flagged as unusual:", flagged.sum())
print("Injected anomalies detected:", true_alerts)
print("Normal examples flagged:", false_alerts)
print("Injected anomalies missed:", missed_anomalies)

plt.figure(figsize=(7, 5))
plt.scatter(
    X_test[~flagged, 0],
    X_test[~flagged, 1],
    label="Not flagged",
    s=24,
)
plt.scatter(
    X_test[flagged, 0],
    X_test[flagged, 1],
    label="Flagged for review",
    marker="x",
    s=55,
)
plt.xlabel("Feature 1")
plt.ylabel("Feature 2")
plt.title("Novelty detection with Local Outlier Factor")
plt.legend()
plt.tight_layout()
plt.show()
```

With scikit-learn 1.8.0 and the fixed seed, the example flags 25 of the 200 test examples. It detects 20 of the 25 injected anomalies and also flags five normal examples. This is a useful reminder: an anomaly detector can miss unusual examples and produce false alarms.

The hidden labels were used only to review the synthetic experiment after the detector made its predictions. In a real unlabelled project, you often do not know which flagged observations are truly anomalous until people investigate them.

## Why the alert threshold matters

An anomaly detector often produces a score or decision value. A threshold separates observations that are flagged from those that are not.

The expected fraction of anomalies is sometimes called **contamination**. It is a setting or assumption used by several detectors to decide where the threshold should be. It is not a guarantee that the same fraction of future examples will be genuinely anomalous.

A low threshold may create many false alarms. A high threshold may miss important rare events. Choose the threshold based on operational capacity, review cost and the consequences of missing an event. Keep a record of how that choice was made.

## Verify before acting

An anomaly detector should normally create a list for investigation, not trigger irreversible action by itself.

A good review process may include:

1. Confirm that the measurement is valid and the sensor or data pipeline is working.
2. Compare the observation with similar examples and recent history.
3. Check whether the event is explained by a known operating condition.
4. Ask a domain expert to review high-impact alerts.
5. Record the investigation outcome.
6. Use reviewed examples to improve features, thresholds and future evaluation.

In fraud, health, safety or other high-impact settings, a model flag is only one piece of evidence. It should not be treated as a verdict.

## Common mistakes

- **Calling every anomaly an error.** Some rare events are valid and important.
- **Confusing outlier detection with novelty detection.** One examines a possibly contaminated reference dataset; the other scores new examples against a reference set.
- **Ignoring feature scale.** Distance and neighbourhood methods can be distorted by different units.
- **Using the training data as the novelty test set.** In LOF novelty mode, use prediction methods on unseen examples.
- **Treating contamination as a known truth.** It is a threshold assumption, not a guarantee about future data.
- **Assuming LOF and Isolation Forest explain the cause.** They identify unusual patterns, not their real-world reason.
- **Taking action from an alert alone.** Review the record and check relevant context.
- **Ignoring the number of false alarms.** Investigation teams have limited time, so alert volume matters.

## Practical exercise

A factory monitors machine temperature and vibration. Most readings are around 20–25 degrees and 3–6 vibration units. A new reading is 45 degrees and 18 vibration units.

1. Calculate the Euclidean distance from the new reading (45, 18) to a normal reference point (22, 4).
2. Explain why distance alone may not be enough if the factory has two different types of machines.
3. Explain what local density means in LOF.
4. Describe the difference between outlier detection and novelty detection.
5. Explain why an anomaly flag should be reviewed before a machine is stopped.
6. Name one reason a normal reading might be flagged and one reason a true anomaly might be missed.

### Answer guidance

The distance is:

[
sqrt{(45-22)^2 + (18-4)^2}
= sqrt{529 + 196}
= sqrt{725}
approx 26.9
]

The reading is far from this reference point, but another machine type might have a different normal operating range. LOF compares the local density of a point with the density around its neighbours. Outlier detection examines a potentially contaminated existing dataset, while novelty detection checks new examples against a reference dataset. A sensor fault, operating change or rare but valid event can cause a false alert; a subtle anomaly may remain close to normal examples and be missed.

## Summary

Anomaly detection finds examples that differ from most observations. Distance methods look for points far from reference examples, while density methods compare how crowded a point's neighbourhood is. LOF measures local density differences, and Isolation Forest looks for observations that are easy to isolate with random splits. Outlier detection and novelty detection describe different reference-data situations. Scaling, threshold choices and domain context all matter. An alert should begin an investigation, not replace one.

## Key terminology

| Term | Meaning |
|---|---|
| Anomaly | An observation that differs noticeably from the main pattern. |
| Outlier detection | Finding unusual examples in a dataset that may already contain outliers. |
| Novelty detection | Checking new examples against a reference dataset intended to represent normal behaviour. |
| Distance-based detection | Looking for examples that are far from other observations. |
| Density | How crowded a region of the data is. |
| Local Outlier Factor | A method that compares a point's local density with its neighbours' density. |
| Isolation Forest | A method that uses random splits to isolate unusual examples. |
| Contamination | An assumed or estimated proportion of outliers used by some methods to set a threshold. |
| False alarm | A normal example incorrectly flagged as unusual. |
| Missed anomaly | An unusual example that the detector does not flag. |

## Knowledge assessment

1. What is an anomaly?
2. What is the difference between outlier detection and novelty detection?
3. Why is distance sensitive to feature scaling?
4. What does Local Outlier Factor compare?
5. How does Isolation Forest identify unusual observations?
6. What does the contamination setting influence?
7. Why should LOF in novelty mode be evaluated on unseen examples?
8. Why is an anomaly alert not proof of fraud, failure or misconduct?

## Further reading

- Scikit-learn, [Novelty and outlier detection](https://scikit-learn.org/stable/modules/outlier_detection.html).
- Scikit-learn, [LocalOutlierFactor API](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.LocalOutlierFactor.html).
- Scikit-learn, [IsolationForest API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
