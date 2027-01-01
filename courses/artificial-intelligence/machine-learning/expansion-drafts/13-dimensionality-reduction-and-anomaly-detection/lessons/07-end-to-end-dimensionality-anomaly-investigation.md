---
lesson_id: MACHINE-LEARNING-EXP13-L07
title: "An End-to-End Dimensionality and Anomaly Investigation"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 7
tags: "dimensionality-reduction,anomaly-detection,project,review-pipeline,reproducibility"
---

# An End-to-End Dimensionality and Anomaly Investigation

## Why this matters

A real project rarely begins with the instruction "apply PCA and Isolation Forest." It begins with an operational question: which sensor readings deserve attention, which documents are unlike the reference collection, or which service events require investigation?

The representation, reduction method, detector and threshold should all follow from that question. A reduced representation may help visualise the data, but it may not be the best input to the anomaly detector. A high score may deserve review, but it does not identify the cause of an unusual observation.

This final lesson joins the chapter's ideas into an auditable workflow.

![The complete workflow separates representation, optional visualisation, anomaly scoring, thresholding and human investigation.](./07-dimensionality-anomaly-workflow.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Define an anomaly investigation and the meaning of one row.
- Decide whether dimensionality reduction is needed and what it is intended to achieve.
- Fit preprocessing and reduction steps without leaking held-out information.
- Compare detector families on a shared reference and evaluation design.
- Select a threshold using a normal calibration set or a documented review budget.
- Evaluate injected or known labels only after scoring.
- Keep visualisation, anomaly scoring and human review as separate stages.
- Produce a reproducible report with limitations and a monitoring plan.

## Prerequisites

Complete Lessons 1–6. You should understand high-dimensional geometry, PCA, nonlinear embeddings, sparse reductions, detector assumptions and alert review.

## The investigation sequence

1. **Define the task:** What is one observation? What kind of unusualness matters?
2. **Document the data:** Record source, units, missingness, collection process and known normal regimes.
3. **Design the representation:** Select features, handle scaling and decide whether reduction is needed.
4. **Protect evaluation data:** Separate reference, calibration and evaluation observations before fitting transformations.
5. **Fit candidate detectors:** Choose models whose assumptions match the normal reference data.
6. **Rank and threshold:** Use score direction, review capacity and validation evidence.
7. **Review findings:** Keep human-confirmed outcomes separate from model scores.
8. **Monitor:** Track alert volume, score distributions, delayed outcomes and changes in the data.
9. **Document:** Preserve versions, settings, decisions and known limits.

## Keep visualisation and scoring separate

PCA or a nonlinear embedding may help an analyst inspect the data. But a detector should not automatically be trained on the two-dimensional plot.

The visual representation may discard low-variance directions, flatten curved structure or distort global distances. Those changes could remove precisely the information needed to identify an unusual example.

A safer pattern is:

- Fit the detector on a representation chosen for the detection task.
- Fit a separate low-dimensional projection for visual inspection.
- Use visualisation as supporting evidence, not as the detector's truth source.
- Document the transformation and the reason for using it.

![Reference, calibration and evaluation data serve separate roles in a leakage-safe anomaly workflow.](./07-reference-calibration-evaluation-splits.svg)

## A reproducible synthetic workflow

This example creates a multi-regime normal reference population and an evaluation set containing additional normal readings and injected unusual readings. It fits the scaler and detector on reference data only. A separate normal calibration set defines the threshold. PCA is fitted on reference data only and used solely to visualise the test set.

The known synthetic anomaly labels are not used during fitting or threshold choice. They are used only after scoring to evaluate the demonstration.

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest
from sklearn.metrics import precision_score, recall_score
from sklearn.preprocessing import RobustScaler

rng = np.random.default_rng(42)

def make_normal(n, random_state):
    local_rng = np.random.default_rng(random_state)
    modes = local_rng.choice([0, 1], size=n, p=[0.6, 0.4])
    X = local_rng.normal(0, 1, size=(n, 8))
    X[modes == 1] += np.array([2.0, 1.0, 0.0, 0.0, 1.5, 0.0, 0.0, 1.0])
    return X

# Reference examples fit the scaler and detector.
X_reference = make_normal(1400, 10)

# Calibration data represents normal operating behaviour.
X_calibration = make_normal(400, 11)

# Evaluation data contains normal examples plus synthetic anomalies.
X_normal_test = make_normal(400, 12)
X_anomalies = rng.uniform(
    low=-5.0,
    high=5.0,
    size=(50, 8),
)

X_test = np.vstack([X_normal_test, X_anomalies])
y_test = np.concatenate([
    np.zeros(len(X_normal_test), dtype=int),
    np.ones(len(X_anomalies), dtype=int),
])

# Fit scaling only on reference data.
scaler = RobustScaler()
X_reference_scaled = scaler.fit_transform(X_reference)
X_calibration_scaled = scaler.transform(X_calibration)
X_test_scaled = scaler.transform(X_test)

# Detector learns only the reference examples.
detector = IsolationForest(
    n_estimators=300,
    contamination="auto",
    random_state=42,
)
detector.fit(X_reference_scaled)

# IsolationForest decision_function: larger means more inlier-like.
calibration_scores = detector.decision_function(
    X_calibration_scaled
)
test_anomaly_scores = -detector.decision_function(
    X_test_scaled
)

# A threshold at the 1st percentile of normal calibration scores.
# Larger anomaly scores indicate greater unusualness here.
threshold = np.quantile(
    -calibration_scores,
    0.99,
)
alert_flags = test_anomaly_scores >= threshold

precision = precision_score(
    y_test,
    alert_flags,
    zero_division=0,
)
recall = recall_score(
    y_test,
    alert_flags,
    zero_division=0,
)

print("Threshold:", round(float(threshold), 3))
print("Alerts:", int(alert_flags.sum()), "of", len(X_test))
print("Precision:", round(float(precision), 3))
print("Recall:", round(float(recall), 3))

# Fit PCA only on reference data, for visualisation only.
pca = PCA(n_components=2, random_state=42)
X_reference_plot = pca.fit_transform(X_reference_scaled)
X_test_plot = pca.transform(X_test_scaled)

plt.figure(figsize=(8, 6))
plt.scatter(
    X_test_plot[~alert_flags, 0],
    X_test_plot[~alert_flags, 1],
    label="Not alerted",
    s=18,
)
plt.scatter(
    X_test_plot[alert_flags, 0],
    X_test_plot[alert_flags, 1],
    label="Alerted for review",
    marker="x",
    s=45,
)
plt.xlabel("PCA component 1")
plt.ylabel("PCA component 2")
plt.title("Anomaly alerts shown in a separate PCA visualisation")
plt.legend()
plt.tight_layout()
plt.show()
~~~

The synthetic score threshold is calibrated using a normal calibration set and is evaluated afterwards. It is not a universal 1 percent operating rule. In a real project, select the quantile or review capacity according to the expected costs, label quality and operational constraints.

The PCA plot is separate from the Isolation Forest fitting and scoring. An observation may be alerted because of a direction not visible in the two-dimensional projection.

## Project report template

Your report should contain:

| Section | Required content |
|---|---|
| Investigation question | What kind of unusual event matters, and who will use the alert? |
| Row meaning | What does each observation represent? |
| Data source | Source, licence, measurement units, missingness and coverage |
| Feature representation | Included and excluded features, scaling and reasons |
| Dimensionality strategy | No reduction, PCA, nonlinear embedding, TruncatedSVD or projection, with justification |
| Detector candidates | Model families and their assumptions |
| Calibration | Data used to set the threshold and review capacity |
| Evaluation | Label definition, metrics, sampling design and limitations |
| Human review | Who reviews alerts, how outcomes are recorded and how disagreements are handled |
| Monitoring | Alert rate, score distribution, delayed labels and reference-data changes |
| Reproducibility | Code, package versions, random seeds, model settings and data version |

## Exercise

A team fits PCA to the entire dataset, then uses the reduced representation to train an anomaly detector. It selects the threshold after reviewing the labelled test results.

1. What information has leaked into the representation?
2. Why is choosing the threshold after test review invalidates the test as an independent evaluation?
3. Why might PCA remove a rare anomaly direction?
4. How could the team separate reference, calibration and evaluation data?
5. What should be recorded after human review?

### Answer guidance

Fitting PCA on the entire dataset allows held-out distribution information to influence the representation. Selecting the threshold after inspecting test outcomes adapts the procedure to the evaluation data. PCA maximises total variance, so rare low-variance directions can be discarded. Use reference data to fit the scaler and detector, a separate normal calibration set to select the threshold and an untouched evaluation set to assess outcomes. Record the alert-time score, model version, review result, evidence and review date.

## Common mistakes

- **Applying dimensionality reduction automatically.** Keep original features if they better preserve the signal.
- **Using the visual embedding as the detector's input without validation.** A display map can distort geometry.
- **Fitting preprocessing on evaluation data.** Fit transformations on the reference/development data only.
- **Selecting a threshold from test labels.** Threshold selection belongs in calibration or development data.
- **Reporting synthetic anomaly scores as real-world performance.** Injected anomalies are controlled illustrations.
- **Treating model scores as verified outcomes.** Human review creates a separate evidence record.
- **Ignoring alert capacity.** A detector that creates more alerts than people can examine may fail operationally.

## Summary

A complete dimensionality and anomaly investigation begins with the question and data representation. It separates reference, calibration and evaluation data, fits detector candidates using appropriate assumptions, sets thresholds from development evidence and uses dimensionality reduction for a clearly stated purpose. Anomaly scores create review priorities; people confirm what the alerts mean. The system must preserve reproducibility, limitations and monitoring.

## Key terminology

- **Reference data:** examples used to describe normal behaviour and fit the detector.
- **Calibration data:** separate examples used to choose or check a score threshold.
- **Evaluation data:** held-out examples used to assess the selected workflow.
- **Alert policy:** a documented rule for which observations enter the review queue.
- **Threshold calibration:** selecting a score boundary using development or calibration evidence.
- **Human finding:** an outcome recorded after investigation, separate from the model's score.
- **Monitoring:** observing alert volume, score distributions and delayed findings after deployment.
- **Audit trail:** a record of data, model versions, scores, reviews and decisions.

## Knowledge check

1. Why are reference, calibration and evaluation data separated?
2. Why should PCA be fitted only on reference/development data?
3. Why can anomaly detection be performed on the original features while PCA is used only for plotting?
4. What is the role of a calibration set?
5. What should a human reviewer record?
6. Why must synthetic anomaly tests be described carefully?

### Answers

1. They serve different purposes and prevent model fitting or threshold choice from using evaluation information.
2. To prevent held-out data influencing the learned representation.
3. The visual projection can distort or discard information relevant to anomaly scores.
4. It supports threshold selection or calibration using data separate from detector fitting and final evaluation.
5. The score and model version at alert time, review outcome, evidence and date.
6. Injected anomalies may be easier or more artificial than real unusual events.

## Further reading

- scikit-learn, Novelty and outlier detection: https://scikit-learn.org/stable/modules/outlier_detection.html
- scikit-learn, PCA: https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html
- NIST, AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework
