---
lesson_id: MACHINE-LEARNING-EXP18-L01
title: "From Use Case to a Prediction Contract"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 1
tags: "problem-framing,prediction-contract,requirements,acceptance-criteria"
---

# From Use Case to a Prediction Contract

## Why this matters

A machine-learning project can fail before the first model is trained. A team may optimise the wrong target, predict too early or too late, use information that would not exist at decision time, or report a metric that does not represent the cost of an incorrect prediction.

An **ML problem contract** turns a loosely worded request into an agreed technical specification. It connects the real decision to the prediction unit, target, prediction moment, available inputs, output, evaluation rule and limitations. The contract does not guarantee that ML is appropriate. It makes the assumptions visible so the team can test them before investing in a model.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a business or research objective from a prediction task.
- Define the prediction unit, target, horizon and prediction moment.
- Identify which information is available at prediction time.
- Specify an output contract and acceptance criteria.
- Write down a non-ML baseline and a decision rule.
- Recognise when a problem is not ready for machine learning.

## Prerequisites

You should understand supervised learning, features, labels, classification and regression. You should also be able to read a simple tabular dataset.

## Start with the decision, not the algorithm

Suppose a delivery company says: “We want AI to reduce late deliveries.” That sentence is a goal, not yet a machine-learning specification. Several different tasks might support it:

- Predict whether an order will arrive late.
- Estimate the number of minutes an order will be delayed.
- Identify routes where operational intervention may help.
- Forecast demand so capacity can be planned earlier.

These targets require different labels, data and decisions. The prediction itself does not reduce delays. A person or process must be able to act on it.

Ask five questions before choosing an algorithm:

1. **Who uses the output?** Name the role or system that consumes it.
2. **What decision follows?** Describe the action, not merely the displayed score.
3. **When is the decision made?** State the exact prediction moment.
4. **What is the unit?** One order, one customer, one machine-hour or one patient visit?
5. **What happens when the model is wrong?** Describe false alarms, missed events and the cost of delay.

![A practical problem contract connects the real decision to the prediction task and measurable acceptance criteria.](./01-problem-to-contract.svg)

## Define the prediction contract

A useful contract includes these fields:

| Field | Question | Delivery example |
|---|---|---|
| Decision | What action may the output support? | Assign an order to a review queue |
| Prediction unit | What does one row represent? | One accepted order |
| Prediction moment | When must the score exist? | Immediately after order acceptance |
| Target | What outcome is being predicted? | Arrival later than promised time |
| Horizon | Over what period is the outcome measured? | Before the committed arrival deadline |
| Features | What information is available then? | Distance estimate, order hour, route zone |
| Output | What does the model return? | Probability of late arrival |
| Action rule | How is the output used? | Review when probability exceeds a justified threshold |
| Evaluation | How is usefulness measured? | Average precision, recall at review capacity, calibration |
| Limitations | Where is the model not validated? | New zones and exceptional-weather events |

The prediction moment is crucial. A feature may be statistically predictive but unavailable when the decision is made. For example, actual delivery duration is a form of target leakage if the system is expected to predict lateness before the delivery is complete.

## Make the target and time boundary precise

Write a target definition that another engineer can implement without guessing. “Late” could mean one minute after the promised deadline, fifteen minutes after it or a status code entered by a staff member. Those definitions can produce different labels.

A target definition should specify:
- The source field or event used to build the label.
- The rule for positive and negative outcomes.
- The handling of cancelled, incomplete or disputed records.
- The time window and any exclusions.
- The date on which the label is considered final.

Then create a feature-availability table. For each candidate feature, record when it becomes known and whether it can change after the prediction moment.

![A prediction-time boundary separates permitted inputs from future information that would leak the target.](./01-prediction-time-boundary.svg)

## Define success beyond one metric

A model's score is only one part of a decision. If an operations team can manually review at most 100 orders a day, recall at that review capacity may matter more than a default threshold of 0.5. If missed events are much more expensive than a false alert, the threshold and evaluation plan should reflect that.

Write acceptance criteria before model selection. An example may include:
- The model must outperform a simple operational baseline on a pre-agreed metric.
- Recall must be reported at a fixed review capacity.
- Probability quality must be evaluated if probabilities are used.
- Performance must be reported across relevant operational segments.
- The final test set must remain untouched until model selection is complete.
- A named owner must approve the use case and limitations.

A baseline could be the current rule-based process, a majority-class prediction, a simple linear model or a seasonal average. The baseline tests whether added complexity earns its place.

## A small executable prediction contract

The code below uses a Python dataclass to make requirements explicit. It checks for incomplete specifications and candidate features that are not available by the prediction time.

Install nothing: this example uses the Python standard library.

```python
from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True)
class FeatureRequirement:
    name: str
    available_at: str

@dataclass(frozen=True)
class PredictionContract:
    decision: str
    prediction_unit: str
    target: str
    prediction_time: str
    horizon: str
    output_name: str
    evaluation_metric: str
    features: tuple[FeatureRequirement, ...]

    def validate(self):
        required = {
            "decision": self.decision,
            "prediction_unit": self.prediction_unit,
            "target": self.target,
            "prediction_time": self.prediction_time,
            "horizon": self.horizon,
            "output_name": self.output_name,
            "evaluation_metric": self.evaluation_metric,
        }
        empty = [name for name, value in required.items() if not value.strip()]
        if empty:
            raise ValueError(f"Missing contract fields: {empty}")

        prediction_time = datetime.fromisoformat(self.prediction_time)
        unavailable = []
        for feature in self.features:
            available = datetime.fromisoformat(feature.available_at)
            if available > prediction_time:
                unavailable.append(feature.name)
        if unavailable:
            raise ValueError(
                "Features are not available at prediction time: "
                + ", ".join(unavailable)
            )

contract = PredictionContract(
    decision="Prioritise orders for an operations review queue",
    prediction_unit="One accepted delivery order",
    target="Arrival after the promised deadline",
    prediction_time="2026-04-01T10:00:00",
    horizon="Until the promised delivery deadline",
    output_name="late_arrival_probability",
    evaluation_metric="Average precision and recall at review capacity",
    features=(
        FeatureRequirement("order_hour", "2026-04-01T09:58:00"),
        FeatureRequirement("estimated_distance_km", "2026-04-01T09:59:00"),
    ),
)
contract.validate()
print("Prediction contract: VALID")
print("Target:", contract.target)
print("Prediction unit:", contract.prediction_unit)
print("Features:", [feature.name for feature in contract.features])
```

The timestamps are illustrative. A real project should use an agreed timezone and handle event-time versus processing-time semantics. The contract check is a guardrail, not a proof that the feature values are accurate or legally appropriate.

## When ML is not the right tool

A rule may be cheaper, safer and easier to explain when a process is stable and the decision can be expressed directly. A project may also lack reliable labels, permission to use necessary data, a feasible intervention or enough examples of the outcome. The correct engineering decision may be to improve data collection, redesign the workflow or stop the ML project.

## Common mistakes

- Starting with an algorithm before defining the decision.
- Using a target label that different teams interpret differently.
- Ignoring when features become available.
- Treating a prediction score as an action or intervention.
- Choosing a success metric after seeing model results.
- Omitting a simple baseline or the consequences of mistakes.

## Practical exercise

Choose a real problem that could be addressed with supervised learning. Write a one-page prediction contract containing all fields from the table. For each feature, record its availability time. Add a baseline and two acceptance criteria. Ask another learner to identify an ambiguous term or a feature that might leak future information.

## Knowledge check

1. What is the difference between a business objective and a prediction target?
2. Why must the prediction moment be explicit?
3. What is the prediction unit?
4. Why should acceptance criteria be chosen before model comparison?
5. Name two reasons why an ML project may not be appropriate.

## Summary

A strong ML project begins with a precise prediction contract. The contract establishes who uses the output, what is predicted, when the prediction occurs, which features are available and how success will be judged. It is the agreement that guides the engineering work in every later lesson.

## Further reading

- Google, *Rules of Machine Learning* — problem framing and practical ML system guidance.
- Chip Huyen, *Designing Machine Learning Systems* — problem formulation and data-centric design.
- scikit-learn User Guide — choosing estimators and evaluation strategies.
