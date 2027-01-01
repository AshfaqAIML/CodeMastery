---
lesson_id: MACHINE-LEARNING-EXP16-L07
title: "Capstone: Select and Validate an Advanced Method"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 75
order: 7
tags: "advanced-ml-capstone,method-selection,assumptions,validation,project-report"
---

# Capstone: Select and Validate an Advanced Method

## Why this matters

Advanced methods are useful because they answer specialised questions. They are not useful simply because they are more complicated.

A Gaussian process can represent uncertainty over a smooth function. A semi-supervised learner can use unlabelled examples. Active learning can reduce the number of examples that need human labels. Causal inference can estimate intervention effects under a defensible identification strategy. Survival analysis can use time-to-event information when some event times are censored.

The capstone asks you to select one of these methods based on the actual question, data and assumptions. The quality of the project depends on whether the method fits the problem, not on how advanced the algorithm sounds.

## Learning objectives

- Translate a project request into a statistical question.
- Select an advanced method whose assumptions match the data.
- Define a baseline and an evaluation plan.
- Keep preprocessing and method selection separate from final evaluation.
- Check key assumptions and identify unsupported conclusions.
- Present findings, uncertainty and limitations in a reproducible report.

## Prerequisites

Complete Lessons 1–6. You should be able to build a leakage-safe pipeline and explain the key limitations of the advanced methods introduced in this chapter.

## Begin with the question

Use this decision guide:

| The project question is… | Candidate method | Essential check |
|---|---|---|
| What is the likely outcome, and how uncertain is the prediction? | Bayesian regression or Gaussian process | Predictive uncertainty and held-out error |
| Can unlabelled examples help improve a classifier? | Semi-supervised learning | Label quality and compatibility of the unlabelled pool |
| Which examples should experts label next? | Active learning | Same label budget and random-sampling baseline |
| What changed because an intervention was applied? | Causal-effect estimation | Confounding, overlap and identification strategy |
| How long until an event occurs? | Survival analysis | Censoring and model assumptions |

![The type of question determines which advanced method is a sensible candidate.](./07-advanced-method-selection.svg)

## Capstone project structure

Choose a dataset and define:
1. The unit being studied.
2. The outcome or intervention.
3. The time at which information is available.
4. What makes the problem difficult for an ordinary baseline.
5. Which advanced method is being proposed.
6. Which assumptions must hold for its output to be meaningful.

Then design the experiment:
- Define a baseline that addresses the same question.
- Split data according to the way the model will be used.
- Keep learned preprocessing inside the training workflow.
- Choose evaluation measures before inspecting final test results.
- Run diagnostics for the method's main assumptions.
- Record package versions, random seeds and data provenance.

## Worked example: choose a method for equipment reliability

A factory asks: “Which machines are likely to fail soon, and how much time might remain before failure?”

A binary classifier that predicts whether failure occurs within 30 days could be a useful operational baseline. But it discards the difference between a machine that fails tomorrow and one that fails on day 29. It can also mishandle machines that are still working when the dataset closes.

Survival analysis is a more natural candidate because it models time-to-event and can include right-censored observations. The team should define machine entry time, failure event, observation end, preventive replacement and censoring rules. It should check whether preventive maintenance is informative censoring rather than assuming it is harmless.

The model should then be compared with an appropriate baseline and evaluated on a later time period. A Cox model's hazard ratios should not be interpreted as exact failure-time predictions.

## Evidence report

Use this structure:

| Report section | Required evidence |
|---|---|
| Question | Clear statistical question and decision context |
| Data | Unit, source, time window, labels, missingness and censoring |
| Baseline | A credible simple comparison |
| Advanced method | Why this method fits the question |
| Assumptions | Key assumptions and how they were examined |
| Experiment | Splits, preprocessing, metrics, seeds and versions |
| Results | Predictive or causal estimates with uncertainty |
| Failure analysis | Subgroups, errors, missing data and alternative explanations |
| Decision | What the results support and what they do not support |
| Next step | Highest-value further test or data collection |

![A defensible advanced-method report connects the question, assumptions, evidence and limitations.](./07-advanced-method-evidence.svg)

## A small reporting helper

The following code is a simple reproducibility record. It is not a model itself. Add its output to the project report and extend it with dataset identifiers, split dates and the estimator settings used.

~~~python
import platform
import numpy as np
import scipy
import sklearn
import statsmodels

def experiment_record(
    question,
    method,
    baseline,
    metric,
    result,
    limitations,
):
    return {
        "question": question,
        "method": method,
        "baseline": baseline,
        "primary_metric": metric,
        "result": result,
        "limitations": limitations,
        "python": platform.python_version(),
        "numpy": np.__version__,
        "scipy": scipy.__version__,
        "scikit_learn": sklearn.__version__,
        "statsmodels": statsmodels.__version__,
    }

record = experiment_record(
    question="Estimate time until equipment failure",
    method="Cox proportional-hazards model",
    baseline="30-day binary failure classifier",
    metric="Concordance and time-dependent validation measures",
    result="Add the measured held-out result here",
    limitations=[
        "Check independent censoring",
        "Check proportional hazards",
        "Validate on a later operating period",
    ],
)

for key, value in record.items():
    print(f"{key}: {value}")
~~~

The example uses placeholder result text because the result must come from your own dataset and experiment. Never fill in a performance number that has not been measured.

## Common mistakes

- **Choosing an advanced method before defining the question.** Start with the decision and data.
- **Ignoring assumptions.** A technically successful fit does not establish causal identification, independent censoring or reliable pseudo-labels.
- **Comparing different targets.** Baseline and candidate must address the same outcome.
- **Using final test data for tuning.** Keep final evaluation separate.
- **Reporting one metric without context.** Explain the denominator, uncertainty and practical meaning.
- **Overstating the conclusion.** State what the experiment supports and what remains unknown.

## Practical exercise

Choose one project:
- regression with limited data and a need for uncertainty,
- classification with many unlabelled examples,
- expert labelling that is expensive,
- a treatment or policy intervention,
- or a time-to-event problem with censoring.

Write a two-page project proposal. It must include the question, method, baseline, assumptions, data split, evaluation plan and failure analysis. Implement a small experiment and provide a report with reproducible code.

### Answer guidance

A strong capstone makes the method choice follow from the question. It includes a baseline, a split that reflects deployment, tests the method's assumptions, reports uncertainty and avoids causal or operational claims that the design cannot support.

## Summary

Advanced machine-learning methods answer different questions. Bayesian models and Gaussian processes describe predictive uncertainty, semi-supervised learning uses unlabelled data, active learning chooses which examples to label, causal methods estimate intervention effects and survival analysis models time-to-event with censoring. The correct method is the one whose assumptions fit the question and whose evidence supports the intended decision.

## Key terminology

| Term | Meaning |
|---|---|
| Statistical question | Precisely defined quantity or relationship the analysis aims to estimate. |
| Identification strategy | Assumptions and design that make a causal effect estimable from observed data. |
| Censoring | Incomplete knowledge of the event time because observation ends first. |
| Label budget | Available capacity for obtaining human-verified labels. |
| Predictive uncertainty | Spread of plausible outcomes under a fitted predictive model. |
| Baseline | Credible simple method against which a more advanced method is compared. |
| External validation | Evaluation on data from a different time, site or population than the development sample. |

## Knowledge check

1. Why should the statistical question be defined before choosing a method?
2. What makes an active-learning evaluation fair?
3. What must be checked before interpreting a causal estimate?
4. Why is a censored case not a non-event?
5. What should an advanced-method report include?

### Answers

1. Different methods estimate different quantities and require different data.
2. The same initial labelled set, total label budget and untouched final test set should be used for the comparison.
3. Confounding, overlap, treatment timing, outcome definition and the identification strategy.
4. The event may happen after follow-up ends; the true event time is unknown.
5. Question, data, baseline, method, assumptions, experiment, results, limitations and next step.

## Further reading

- [Scikit-learn: Semi-supervised learning](https://scikit-learn.org/stable/modules/semi_supervised.html)
- [Scikit-learn: Gaussian Processes](https://scikit-learn.org/stable/modules/gaussian_process.html)
- [Statsmodels: Duration and survival models](https://www.statsmodels.org/stable/duration.html)
