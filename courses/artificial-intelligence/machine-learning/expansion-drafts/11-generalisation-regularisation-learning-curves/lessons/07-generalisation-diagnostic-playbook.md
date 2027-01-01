---
lesson_id: MACHINE-LEARNING-EXP11-L07
title: "A Generalisation Diagnostic Playbook"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 7
tags: "diagnostic-workflow,generalisation,learning-curves,validation,model-selection"
---

# A Generalisation Diagnostic Playbook

## Why this matters

A model's poor validation result can have several causes. The features may be weak, the model may be too restricted, the model may be fitting sample-specific details, the labels may be noisy or the validation design may not match the real task.

Changing random settings until the score improves is not a reliable diagnosis. A good practitioner treats each experiment as a question: what do I believe is wrong, what evidence would support that explanation, and what one change could test it?

This final lesson combines the chapter's tools into a repeatable diagnostic process.

![A generalisation diagnostic workflow moves from task definition to evidence, one controlled experiment and final reporting.](./07-generalisation-diagnostic-flow.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Follow a consistent sequence for diagnosing weak generalisation.
- Use baselines, train/validation evidence, learning curves, validation curves and stability checks together.
- Match a proposed intervention to the evidence that motivates it.
- Design one controlled follow-up experiment at a time.
- Preserve a final test partition until model and workflow choices are fixed.
- Write a concise report that separates observations, interpretations and recommendations.

## Prerequisites

You should have completed Lessons 1–6 in this chapter and understand the earlier course material on data preparation, model fitting, evaluation and hyperparameter search.

## Start with the prediction question

Before studying the model, state the task in one or two sentences:

- What is one prediction about?
- What is the target?
- At what moment must the prediction be made?
- Which inputs would genuinely be available at that moment?
- What does a useful prediction mean for the person or system using it?

A model may appear to generalise poorly because the training data and validation data represent different prediction settings. A random split may be inappropriate for repeated customers, patients, devices or time-ordered records. A model may also look unexpectedly strong because a feature contains information that would not exist at prediction time.

Check the prediction unit, target timing and feature availability before changing model complexity. Chapter 2 and Chapter 8 introduced these controls; Chapter 10 covers evaluation designs for changing populations and external settings.

## Establish a fair baseline

A **baseline** is a simple reference method that helps you decide whether the candidate model adds useful value. In regression, a median or mean predictor can be a sensible starting point. In classification, a majority-class baseline or a task-appropriate simple rule may be useful.

Compare the baseline and candidate on the same development partitions, using the same metric and preprocessing rules where relevant. If the candidate does not improve on a reasonable baseline, first check the task definition, data, features, labels and split. A complex model is not automatically the next step.

## Read absolute performance and the gap together

Use one metric whose meaning matches the task. For regression MAE, lower is better. For classification, select class-aware metrics where the class distribution and error costs require them.

Ask both:

1. Is validation performance good enough for the task?
2. How different is validation performance from training performance?

| Observed evidence | Possible explanation | Next investigation |
|---|---|---|
| High training and high validation error, with a small gap | Underfitting, weak features, noisy labels or a difficult task | Inspect data and feature information; try a justified increase in capacity |
| Very low training error and much worse validation error | Overfitting, sample sensitivity or a split mismatch | Inspect learning curves, capacity controls, sample size and the split design |
| Validation performance improves as training size grows | More representative examples may be useful | Estimate the cost and availability of suitable additional data |
| Validation error rises as complexity increases | The extra capacity may be fitting sample-specific detail | Prefer a simpler region or test an appropriate regularisation control |
| Predictions change substantially across repeated samples | Model or data may be unstable | Inspect influential examples, sparse groups, data volume and model assumptions |
| Both baseline and candidate are poor | The problem may be in the data, target or information available | Revisit the prediction question before switching algorithms |

These patterns are not automatic diagnoses. A high error may be an unavoidable consequence of the task, and a small gap does not prove that the model is useful.

## Use the tools for different questions

The chapter's diagnostic tools are complementary:

- **Train/validation comparison:** is the fitted performance carrying over to separate examples?
- **Learning curve:** does performance change as training sample size grows?
- **Validation curve:** does changing one capacity setting help or hurt?
- **Bias–variance reasoning:** is the model systematically missing a pattern, or does it change with the sample?
- **Stability check:** do predictions or learned patterns change across repeated training samples?
- **Chapter 10 evaluation tools:** how reliable is the final performance estimate, and does it transfer to the intended population?

Do not force every project to use every chart. Choose a tool because it answers a specific question.

![Different diagnostic observations lead to different next experiments; the diagram does not imply one automatic remedy.](./07-evidence-to-next-experiment.svg)

## Run one controlled experiment at a time

A useful experiment record contains:

| Field | What to write |
|---|---|
| Observation | What did the current evidence show? |
| Hypothesis | What do you think explains it? |
| Intervention | What single change will you test? |
| Fixed elements | What will remain unchanged? |
| Evaluation design | Which training/validation scheme and metric will be used? |
| Expected evidence | What result would support the hypothesis? |
| Actual result | What happened? |
| Decision | Keep, reject or refine the intervention, and why? |

For example, if training error is low and validation error is much higher, a hypothesis might be that a deep tree is too sensitive to individual training examples. A controlled experiment could compare a small, justified range of depths using the same folds and MAE. Keep all other decisions fixed. If the new results do not support the hypothesis, do not keep changing the story to fit the score.

## A reproducible baseline comparison

The following script sets aside a final test sample first, then estimates development performance with cross-validation. It compares a median baseline with a scaled Ridge model. The final test set is created but deliberately not used in this diagnostic script.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.datasets import make_friedman1
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import KFold, cross_validate, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_friedman1(
    n_samples=1200,
    n_features=8,
    noise=2.0,
    random_state=42,
)

# Reserve final test data before any model comparison.
X_dev, X_test, y_dev, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
)

cv = KFold(n_splits=5, shuffle=True, random_state=42)

models = {
    "median baseline": DummyRegressor(strategy="median"),
    "scaled Ridge": make_pipeline(
        StandardScaler(),
        Ridge(alpha=2.0),
    ),
}

for name, estimator in models.items():
    result = cross_validate(
        estimator,
        X_dev,
        y_dev,
        cv=cv,
        scoring="neg_mean_absolute_error",
        return_train_score=True,
        n_jobs=-1,
    )

    train_mae = -result["train_score"].mean()
    valid_mae = -result["test_score"].mean()
    gap = valid_mae - train_mae

    print(
        f"{name:16s} "
        f"train MAE={train_mae:.3f} "
        f"validation MAE={valid_mae:.3f} "
        f"gap={gap:.3f}"
    )

# Do not use X_test or y_test to choose models or settings.
# After the complete workflow is selected, refit that workflow
# on all development data and evaluate the final test set once.
~~~

The code provides an initial comparison and a consistent gap calculation. It does not claim that Ridge is the correct model for every regression problem. The next step would depend on the observed scores, the learning curve, model assumptions and task requirements.

## Complete the chapter project

Use a regression problem with at least several hundred examples. A public dataset is allowed if its licence and source are documented. Synthetic data is acceptable for practising the workflow, but it must be labelled synthetic in the report.

Your submission should contain:

1. **Problem brief:** prediction unit, target, prediction time, intended user and success metric.
2. **Data note:** source, licence, target quality, feature availability, missingness and limitations.
3. **Split plan:** development and final test partitions, plus a justification for the cross-validation strategy.
4. **Baseline comparison:** one suitable baseline and at least one candidate model.
5. **Generalisation analysis:** training/validation results and gap convention.
6. **Learning curve:** training and validation performance over sample sizes.
7. **Validation curve:** one justified capacity or regularisation setting varied over a defensible range.
8. **Bias/variance reasoning:** diagnosis supported by several pieces of evidence.
9. **Stability check:** repeated fitting on altered training samples with the same anchor examples.
10. **Experiment log:** at least two hypotheses, interventions and decisions.
11. **Limitations:** what the experiment does not establish.
12. **Final test record:** confirmation that the final test data was used only after the workflow was frozen.

## A worked diagnostic scenario

Consider a hypothetical regression project with the following observations:

- The candidate model has a much lower training MAE than validation MAE.
- The learning curve shows that validation MAE improves when more training examples are used.
- The validation curve shows that very deep trees reduce training MAE but increase validation MAE.
- Repeated-sample fitting shows substantial prediction spread for the deepest tree.

A reasonable interpretation is that the current model may be too flexible for the available sample, and that representative additional data may also help. A sensible next experiment would compare a simpler tree region or a justified ensemble/regularisation approach, while keeping the same validation design. The evidence does not prove that simply collecting more rows will solve the task, nor does it establish an exact future performance level.

## Common mistakes

- **Changing the model before checking the task and data.** A wrong target or invalid feature can defeat every algorithm.
- **Optimising one score in isolation.** Absolute performance, gap, baseline and task cost all matter.
- **Treating one curve as a complete diagnosis.** Curves depend on the estimator, metric, split and data.
- **Changing many settings simultaneously.** You lose the ability to interpret what caused the result.
- **Repeating experiments until one looks favourable.** Record all meaningful attempts and avoid adapting indefinitely to one validation sample.
- **Using the final test set as another validation set.** Keep it separate until the workflow is frozen.
- **Reporting only a best score.** Explain the evidence, assumptions, limitations and decision.

## Summary

A generalisation diagnosis begins with the prediction question and split design, establishes a baseline, and reads training/validation performance alongside learning, validation and stability evidence. Each experiment should test one clear hypothesis while keeping other conditions consistent. The final test partition is used only after the workflow is fixed. A good report separates what was observed from what was inferred and what should happen next.

## Key terminology

- **Diagnostic workflow:** a documented sequence for investigating a model's behaviour.
- **Baseline:** a simple reference method used to judge whether a candidate adds value.
- **Controlled experiment:** a comparison where the intended change is isolated and other important conditions are held constant.
- **Intervention:** the specific model, data or process change being tested.
- **Experiment log:** a record of hypotheses, settings, evidence and decisions.
- **Final holdout:** a dataset kept separate until the model-development workflow is selected.

## Knowledge check

1. Why should the prediction question be checked before model complexity?
2. Why compare a candidate model with a baseline?
3. Which diagnostic tool changes the sample size?
4. Which diagnostic tool changes a single hyperparameter?
5. Why is the final test sample kept untouched during development?
6. What should an experiment record contain?

### Answers

1. A wrong prediction unit, target time or unavailable feature cannot be fixed by changing model complexity.
2. The baseline shows whether the candidate adds useful predictive value.
3. A learning curve.
4. A validation curve.
5. Repeated choices based on test feedback would make it part of the development process rather than an independent final check.
6. Observation, hypothesis, intervention, fixed elements, evaluation design, expected evidence, actual result and decision.

## Further reading

- scikit-learn, Model selection and evaluation: https://scikit-learn.org/stable/model_selection.html
- scikit-learn, Learning curve: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.learning_curve.html
- scikit-learn, Validation curve: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.validation_curve.html
- ISLR, *An Introduction to Statistical Learning*: https://www.statlearning.com/
