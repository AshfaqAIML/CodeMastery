---
lesson_id: MACHINE-LEARNING-EXP13-L05
title: "Choosing an Anomaly Detection Model"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 5
tags: "anomaly-detection,isolation-forest,local-outlier-factor,elliptic-envelope,one-class-svm,detector-selection"
---

# Choosing an Anomaly Detection Model

## Why this matters

A sensor system may contain several operating modes. Some unusual readings are far from every normal observation; others sit near a dense group but are unusual compared with their local neighbours. Some data may follow a roughly elliptical distribution, while other datasets contain multiple distinct normal regimes.

No single anomaly detector is best for every structure. The important decision is to choose a method whose assumptions fit the reference data and whose output can be reviewed safely.

The introductory anomaly lesson already introduced LOF and Isolation Forest. This lesson compares detector families, their assumptions, score interpretation and practical selection trade-offs.

![Detector families view unusualness through different assumptions: global shape, local density and ease of isolation.](./05-detector-assumption-map.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish global, local, distribution-based and isolation-based anomaly detection.
- Explain the assumptions behind Isolation Forest, LOF, robust covariance and One-Class SVM.
- Identify cases where a detector's assumptions are likely to fail.
- Compare detectors using a shared reference split and score direction.
- Explain the meaning of decision scores without treating them as probabilities.
- Choose a detector family for a stated data structure and review task.

## Prerequisites

You should understand outlier detection, novelty detection, distance, local density and feature scaling from Chapter 7, Lesson 4. This lesson focuses on selecting and comparing detector families rather than repeating the introductory algorithms.

## Four useful detector perspectives

### Isolation Forest: unusual examples are easier to separate

Isolation Forest creates many random split trees. Observations that are isolated with fewer splits tend to receive stronger anomaly scores.

It can work well on tabular data with several features and does not require estimating a single global normal distribution. Its results still depend on the chosen features, subsampling, tree settings and threshold.

### Local Outlier Factor: compare local density

LOF compares the local density around an observation with the density around its neighbours. It is useful when the data has local variations in density and an observation can be unusual relative to nearby examples even if it is not globally far from the dataset.

For novelty detection, scikit-learn requires `novelty=True` and the detector is used to score new examples. The training examples and the new examples must not be confused when interpreting the output.

### Elliptic Envelope: robust distance from an elliptical reference

Elliptic Envelope estimates a robust centre and covariance for data that is approximately described by one elliptical distribution. It can be useful when the normal reference population is unimodal and reasonably elliptical.

It may perform poorly when normal data contains several modes, curved shapes or highly non-elliptical structure. A single estimated covariance cannot describe every possible normal regime.

### One-Class SVM: learn a flexible boundary

One-Class SVM estimates a boundary around a reference set. With a kernel such as the radial basis function (RBF), the boundary can be nonlinear.

Its behaviour depends on settings such as `nu` and `gamma`, feature scaling and the sample size. Kernel methods may become expensive on large datasets and require careful tuning. It does not produce a calibrated probability that an example is anomalous.

![The same unusual observation can look different under a global elliptical boundary and a local-density comparison.](./05-global-versus-local-anomalies.svg)

## Match the method to the data

| Detector family | Useful assumptions | Warning signs |
|---|---|---|
| Isolation Forest | Unusual observations can be isolated by random partitions | Important anomalies are subtle combinations that are not easy to isolate |
| LOF | Local density differences are meaningful | Neighbourhood distances are unreliable or feature space is too sparse |
| Elliptic Envelope | Normal data has one roughly elliptical distribution | Several normal modes, curved shapes, heavy tails or strong multimodality |
| One-Class SVM | A useful boundary can be learned around a representative reference set | Large sample size, poor scaling, highly variable feature quality or poorly chosen kernel settings |

There are other detector families, including histogram-based and reconstruction-based methods. This chapter focuses on the methods above as a practical starting comparison, not an exhaustive catalogue.

## Score direction is part of the model contract

Scikit-learn estimators often expose different score methods. For the novelty detectors shown here, `decision_function` is generally oriented so that larger values indicate more inlier-like observations and negative values are on the outlier side of the learned threshold.

This is not the same as a probability. A decision score is a model-specific value used to rank or separate observations. Do not compare raw decision scores across different detector families as though they share one scale.

A common reporting convention is to define:

`anomaly_score = - decision_function(X)`

Then higher values mean more unusual under that chosen convention. Document the sign and name of the score before sorting or comparing it.

## Compare detectors on a shared synthetic task

This example creates a reference population from a single Gaussian distribution and a held-out test set containing ordinary observations plus injected unusual examples. The synthetic labels are not used to fit any detector; they are used only for evaluation after scoring.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.covariance import EllipticEnvelope
from sklearn.ensemble import IsolationForest
from sklearn.metrics import precision_score, recall_score
from sklearn.neighbors import LocalOutlierFactor
from sklearn.preprocessing import RobustScaler

rng = np.random.default_rng(42)

# Reference examples represent normal behaviour.
X_reference = rng.normal(
    loc=0.0,
    scale=1.0,
    size=(1000, 4),
)

X_normal_test = rng.normal(
    loc=0.0,
    scale=1.0,
    size=(250, 4),
)

X_anomalies = rng.uniform(
    low=-5.0,
    high=5.0,
    size=(50, 4),
)

X_test = np.vstack([X_normal_test, X_anomalies])
y_test = np.concatenate([
    np.zeros(len(X_normal_test), dtype=int),
    np.ones(len(X_anomalies), dtype=int),
])

scaler = RobustScaler()
X_reference_scaled = scaler.fit_transform(X_reference)
X_test_scaled = scaler.transform(X_test)

detectors = {
    "IsolationForest": IsolationForest(
        n_estimators=250,
        contamination=0.05,
        random_state=42,
    ),
    "LOF": LocalOutlierFactor(
        n_neighbors=25,
        contamination=0.05,
        novelty=True,
    ),
    "EllipticEnvelope": EllipticEnvelope(
        contamination=0.05,
        random_state=42,
    ),
}

for name, detector in detectors.items():
    detector.fit(X_reference_scaled)

    # In this estimator family, -1 means outlier and +1 means inlier.
    predictions = detector.predict(X_test_scaled)
    anomaly_flags = predictions == -1

    precision = precision_score(
        y_test,
        anomaly_flags,
        zero_division=0,
    )
    recall = recall_score(
        y_test,
        anomaly_flags,
        zero_division=0,
    )

    # Higher score means more anomalous under this convention.
    anomaly_scores = -detector.decision_function(X_test_scaled)

    print(
        f"{name:18s} "
        f"precision={precision:.3f} "
        f"recall={recall:.3f} "
        f"mean_anomaly_score={anomaly_scores.mean():.3f}"
    )
~~~

Because the injected anomalies are generated from a broad uniform distribution and the reference data is approximately Gaussian, this experiment is relatively friendly to the methods being tested. It does not establish a universal ranking. Try multimodal normal data, curved structure, subtle anomalies or contaminated reference samples to see assumptions break.

## Contamination is not a verified anomaly rate

Several scikit-learn detectors accept a `contamination` setting. It influences the threshold used to label observations as outliers. It is not proof that the same proportion of future records is truly anomalous.

If the reference set contains unknown anomalies, the estimated normal boundary can be distorted. Consider robust data checks, trusted normal reference periods and sensitivity analysis rather than assuming that contamination is known exactly.

## A detector-selection checklist

Before selecting a model, ask:

1. Is the reference data intended to represent normal behaviour, or does it contain unknown outliers?
2. Is normal data unimodal, multimodal, elliptical, curved or locally varying in density?
3. Are distances meaningful after feature selection and scaling?
4. Is the dataset small enough for the proposed detector and kernel settings?
5. Can new observations be scored using the fitted model?
6. Does the score direction and threshold have a clear documented meaning?
7. Can a human investigate the highest-scoring alerts?

## Exercise

A machine produces two distinct normal operating modes. A team uses Elliptic Envelope and sees many observations from the second mode flagged as unusual.

1. Which assumption may have been violated?
2. Which detector families might handle multiple modes more flexibly?
3. Why should LOF be considered carefully in very high-dimensional data?
4. Why can raw anomaly scores from different detectors not be compared directly?
5. What does the contamination parameter control?

### Answer guidance

Elliptic Envelope may be trying to describe multiple normal regimes with one elliptical distribution. Isolation Forest or a local method may be more suitable candidates, depending on data geometry and scale. LOF depends on meaningful local neighbourhood distances, which can weaken in very high-dimensional spaces. Detector scores have different definitions and scales. Contamination influences a decision threshold; it does not prove the true anomaly fraction.

## Common mistakes

- **Choosing the detector with the highest score on one synthetic example.** Test the data structures that matter to the real task.
- **Assuming Elliptic Envelope describes every normal population.** Its assumptions are restrictive.
- **Treating LOF as a global distance detector.** It compares local density.
- **Comparing raw scores from different algorithms.** Align score direction and use a suitable evaluation procedure.
- **Treating contamination as ground truth.** It is a threshold-related assumption.
- **Using anomaly labels during fitting when they are supposed to be held out.** Preserve the independent evaluation boundary.

## Summary

Detector selection is an assumption-matching task. Isolation Forest isolates examples through random partitions, LOF compares local density, Elliptic Envelope models a robust elliptical reference and One-Class SVM learns a boundary. Their scores are not probabilities and do not share a common scale. Compare candidates on the same reference and evaluation design, then choose a threshold and review process that fit the intended use.

## Key terminology

- **Isolation Forest:** a detector that identifies observations that are isolated by random partitions.
- **Local Outlier Factor:** a detector comparing local density with neighbouring observations.
- **Elliptic Envelope:** a robust covariance-based detector for roughly elliptical reference data.
- **One-Class SVM:** a method learning a boundary around a reference distribution.
- **Decision function:** a model-specific value used to separate inlier-like and outlier-like observations.
- **Anomaly score:** a chosen numerical convention for ranking unusualness.
- **Contamination:** an assumed or configured outlier fraction used by some detectors to set a threshold.
- **Reference population:** the data used to represent expected or normal behaviour.

## Knowledge check

1. Which detector compares local density?
2. What kind of normal reference data suits Elliptic Envelope best?
3. Why is Isolation Forest not based on one global Gaussian assumption?
4. Does a decision score represent a calibrated probability?
5. What does `contamination` change in many scikit-learn detectors?

### Answers

1. Local Outlier Factor.
2. A roughly unimodal, elliptical distribution.
3. It uses random partition paths to isolate observations.
4. No.
5. It influences the threshold used to flag observations.

## Further reading

- scikit-learn, Novelty and outlier detection: https://scikit-learn.org/stable/modules/outlier_detection.html
- scikit-learn, IsolationForest: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html
- scikit-learn, EllipticEnvelope: https://scikit-learn.org/stable/modules/generated/sklearn.covariance.EllipticEnvelope.html
- Chapter 7, Lesson 4 — Anomaly Detection.
