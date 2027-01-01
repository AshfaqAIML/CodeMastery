---
lesson_id: MACHINE-LEARNING-EXP20-L01
title: "Design a Three-Project ML Portfolio"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 1
tags: "portfolio,capstone,project-charter,problem-framing,project-selection"
---

# Design a Three-Project ML Portfolio

## Why this matters

A portfolio should show more than the ability to call fit and predict. It should demonstrate that you can choose a suitable problem, understand the data, select an evaluation design, justify a model, inspect errors and explain what should happen next.

One polished project can demonstrate depth. A portfolio of carefully chosen projects can also show that you understand different problem shapes. This chapter develops three complementary projects:

- **Project A — Operational classification:** predict whether a service request will need extended handling.
- **Project B — Demand forecasting:** estimate future daily demand using only information available before each forecast.
- **Project C — Rare-event detection:** identify unusual sensor episodes and present them for human review.

The project data used in the worked examples are synthetic so the code can run without external downloads. For your own portfolio, replace them with licensed public data or data you have permission to use, and document the source honestly.

## Learning objectives

By the end of this lesson, you should be able to:

- Design a portfolio that demonstrates different ML problem types.
- Write a concise project charter for each project.
- Define the unit, target, prediction time and decision supported.
- Choose an evaluation method appropriate to the data-generating process.
- Identify a baseline and a meaningful success measure.
- Plan a staged project with explicit evidence and stop conditions.

## Prerequisites

You should understand classification, regression, time-series basics, train/test separation, clustering or anomaly detection, and the earlier chapters on evaluation, responsible ML and engineering.

## Three projects, three different questions

The three projects are deliberately different. A random train/test split may be reasonable for some independent records, but it can be misleading for forecasting. A rare-event detector may need event-level evaluation rather than ordinary accuracy. The project question determines the method.

![Three complementary capstone projects cover operational classification, demand forecasting and rare-event detection.](./01-three-project-portfolio.svg)

| Project | Unit | Main question | Evaluation emphasis |
|---|---|---|---|
| A: Service request classification | One request | Which requests are likely to need extended handling? | Average precision, recall at review capacity, calibration |
| B: Demand forecasting | One store-day | How much demand is expected for a future day? | MAE, seasonal-naive comparison, rolling-origin validation |
| C: Sensor rare-event detection | One asset-time interval or episode | Which unusual patterns require investigation? | Event recall, false episodes, detection delay |

The three projects should share a consistent quality standard while using task-specific evaluation. Do not compare a classification F1 score directly with a forecasting MAE as though they were the same kind of evidence.

## Write a project charter

A project charter is a one-page agreement that explains what the project is trying to do and how it will be judged. It should be written before the model search begins.

Each charter should include:

1. **Context:** who experiences the problem and why it matters.
2. **Decision:** what action may follow a model result.
3. **Prediction unit:** exactly what one input example represents.
4. **Target and horizon:** the outcome and when it is measured.
5. **Prediction moment:** when the system must produce its result.
6. **Available information:** which features are legitimately known at that time.
7. **Baseline:** the simple method that the candidate must beat or complement.
8. **Evaluation:** the split strategy and metrics selected before model comparison.
9. **Constraints:** latency, data permission, interpretability, cost or human-review capacity.
10. **Out-of-scope use:** what the project does not claim to solve.

![A project charter links the decision, prediction contract, baseline, evaluation design and scope boundary.](./01-project-charter.svg)

## A simple charter data structure

This example uses Python's dataclasses to record each project's central requirements. It is not a full project-management system; it makes important omissions visible before implementation.

~~~python
from dataclasses import dataclass

@dataclass(frozen=True)
class ProjectCharter:
    name: str
    task_type: str
    prediction_unit: str
    target: str
    prediction_time: str
    baseline: str
    primary_metric: str
    split_strategy: str
    decision_supported: str
    out_of_scope: str

    def validate(self) -> None:
        fields = vars(self)
        empty = [key for key, value in fields.items() if not value.strip()]
        if empty:
            raise ValueError(f"Charter fields are missing: {empty}")

        allowed = {"classification", "forecasting", "anomaly_detection"}
        if self.task_type not in allowed:
            raise ValueError(f"task_type must be one of {sorted(allowed)}")

        if self.task_type == "forecasting" and "time" not in self.split_strategy.lower():
            raise ValueError("Forecasting needs a time-aware split strategy.")

projects = [
    ProjectCharter(
        name="Service request triage",
        task_type="classification",
        prediction_unit="One accepted service request",
        target="Extended handling within the agreed service window",
        prediction_time="Immediately after request acceptance",
        baseline="Historical rate by request category",
        primary_metric="Average precision",
        split_strategy="Chronological holdout by request date",
        decision_supported="Prioritise a human review queue",
        out_of_scope="Automated denial or replacement of a human decision",
    ),
    ProjectCharter(
        name="Daily demand planning",
        task_type="forecasting",
        prediction_unit="One store and one future day",
        target="Number of units sold during that day",
        prediction_time="End of the previous day",
        baseline="Same weekday from the previous week",
        primary_metric="Mean absolute error",
        split_strategy="Rolling-origin time validation",
        decision_supported="Inform inventory planning",
        out_of_scope="Guaranteeing sales or replacing supply-chain judgement",
    ),
    ProjectCharter(
        name="Equipment anomaly review",
        task_type="anomaly_detection",
        prediction_unit="One sensor reading and one event episode",
        target="Unusual operating episode requiring inspection",
        prediction_time="At the time of a sensor reading",
        baseline="Asset-specific robust reference range",
        primary_metric="Event recall and false episodes per week",
        split_strategy="Chronological reference, calibration and evaluation",
        decision_supported="Create a technician review alert",
        out_of_scope="Claiming that every anomaly is a confirmed failure",
    ),
]

for project in projects:
    project.validate()
    print(project.name, "— charter valid")
~~~

The validation rule for forecasting is intentionally simple. A full project should validate the actual timestamp ordering, forecast horizon and data availability, not rely only on a descriptive string.

## Choose projects that reveal different skills

A balanced portfolio should not contain three nearly identical tabular classifiers with different names. It should show that you can adapt your workflow.

Project A demonstrates:
- Binary classification and imbalanced outcome handling.
- Chronological data splitting.
- A baseline and a review-capacity decision.
- Error analysis and calibration.

Project B demonstrates:
- Lagged features and seasonal baselines.
- Rolling-origin evaluation.
- Forecast horizon and error by time period.
- Uncertainty and operational interpretation.

Project C demonstrates:
- Reference and calibration periods.
- Threshold choice under limited review capacity.
- Point alerts converted into episodes.
- False-alert burden and event-level evaluation.

A portfolio can contain a fourth project from NLP, computer vision, causal inference or recommender systems, but only when the project question and data justify it. Depth and credible evidence matter more than the number of repositories.

## Set realistic scope

A capstone should fit the available time and compute. Start with a minimum credible result:
- One well-defined target.
- One dataset with documented provenance.
- One baseline.
- One candidate model.
- One honest evaluation procedure.
- One concise limitations report.

Add complexity only after the baseline experiment works. Deep learning, a large cloud service or a complex frontend does not improve a project if the target is poorly defined or the evaluation leaks information.

## Common mistakes

- Choosing projects only because their titles sound impressive.
- Building three copies of the same classification workflow.
- Writing a business goal without a measurable target.
- Using random splitting for a process where the future must be predicted.
- Selecting metrics after seeing which one makes the model look strongest.
- Treating synthetic demonstrations as proof about actual customers or equipment.
- Starting implementation before checking data permission and feasibility.

## Practical exercise

Complete a charter for each of the three projects. Ask a peer to identify one leakage risk, one weak baseline and one unsupported claim in each charter. Revise the evaluation plan before writing model code.

## Knowledge check

1. Why does a portfolio benefit from different problem types?
2. What is the role of a project charter?
3. Why does forecasting need a time-aware evaluation design?
4. Why is a sensor anomaly alert not automatically a confirmed fault?
5. What should a minimum credible capstone contain?

## Summary

A strong portfolio demonstrates adaptable problem-solving rather than repeated model fitting. The three projects in this chapter cover classification, forecasting and rare-event detection. Each needs a precise decision, unit, target, prediction time, baseline and task-appropriate evaluation plan.

## Further reading

- Machine Learning Chapter 11 — Capstone Project.
- Machine Learning Chapter 10 — Model Evaluation and Validation.
- Machine Learning Chapter 14 — Advanced Anomaly Detection and Rare-Event Learning.
- Machine Learning Chapter 17 — Explainable AI and Responsible Machine Learning.
