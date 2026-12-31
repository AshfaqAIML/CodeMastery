---
chapter_id: MACHINE-LEARNING-EXP06
title: "Supervised Learning Fundamentals"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 280
order: 6
tags: "supervised-learning,targets,labels,regression,classification,loss,training"
---

# Chapter 6 — Supervised Learning Fundamentals

## Chapter purpose

Supervised learning is the process of learning a relationship from examples that include both the information available to a model and the outcomes we want it to predict. The idea sounds simple: show examples, compare predictions with known answers, and improve the model. In practice, success depends on defining the right prediction problem, creating a defensible target, selecting a suitable output type, understanding what a model learns, and checking whether the labels are trustworthy.

This chapter builds those foundations before the course studies additional regression and classification algorithms. It is deliberately model-agnostic: it does not teach the internal mathematics of linear regression, logistic regression, decision trees or nearest neighbours. Those subjects already have dedicated lessons or will be covered in the following algorithm chapters.

## Learner profile and prerequisites

This chapter is for learners who understand a dataset as examples and features, can distinguish the feature table `X` from a target `y`, and have practised making an honest train/validation/test split.

**Prerequisites:** Chapter 2 — Data: The Raw Material; Chapter 3 — Your First Learning Algorithms; and the Chapter 4–5 expansion drafts when those are integrated. Prior knowledge of calculus or advanced statistics is not required.

## Learning outcomes

By the end of this chapter, learners will be able to:

- Explain what makes a learning problem supervised and how labelled examples support learning.
- Distinguish features, targets, predictions, labels, model parameters and hyperparameters.
- Write a precise target definition that specifies the prediction unit, event, observation window, prediction moment and label rule.
- Decide whether a problem is naturally framed as regression or classification and recognise multi-class and multi-label variations.
- Explain the general role of a model's hypothesis, fitting procedure and prediction interface without confusing these ideas with a specific algorithm.
- Describe how a training objective uses prediction errors to guide fitting and distinguish a loss function from a reporting metric.
- Identify label noise, ambiguous labels, delayed outcomes, inconsistent annotation and target leakage.
- Produce a supervised-learning problem brief and an experiment plan that can be implemented and evaluated responsibly.

## Chapter map

| Lesson | Title | Main competency |
|---|---|---|
| 1 | Learn from Labelled Examples | Understand the supervised-learning paradigm and the role of labelled examples |
| 2 | Define the Target Before Training | Specify prediction unit, event, horizon, label rule and prediction moment |
| 3 | Choose Regression or Classification | Match the target and decision need to the correct prediction task |
| 4 | What a Model Learns | Understand hypotheses, parameters, fitting and prediction |
| 5 | Training Objectives and Loss | Understand how training objectives guide learning and differ from reporting metrics |
| 6 | Labels, Noise and Ground Truth | Audit label reliability, ambiguity, delay and leakage |
| 7 | Design a Supervised Learning Experiment | Convert a real question into a complete, reviewable learning brief |

## Detailed lesson specifications

### Lesson 1 — Learn from Labelled Examples

**Purpose:** Introduce supervised learning as learning from examples that pair permitted inputs with known outcomes. Learners understand why the label is essential and how a model uses repeated examples to estimate a predictive relationship.

**Topics:** examples and labelled examples; feature table and target; input–output relationship; supervised versus unsupervised learning; training examples and prediction examples; what a model can and cannot infer; interpolation and limits of the observed data.

**Practical work:** Classify sample projects as supervised or not, identify their candidate inputs and outcomes, and explain what the model receives during training versus prediction.

**Assessment evidence:** A short explanation of a supervised task, including its input information, label and intended future prediction.

### Lesson 2 — Define the Target Before Training

**Purpose:** Show that target design is a modelling decision, not a column-selection afterthought. An unclear label produces an unclear task even when the algorithm is implemented correctly.

**Topics:** unit of prediction; event definition; outcome window; prediction moment; target horizon; binary label rules; positive class meaning; delayed and incomplete outcomes; target contract; target proxies and future information.

**Practical work:** Write a target contract for a delivery-delay prediction problem, identifying which fields exist at dispatch and exactly how late delivery is labelled.

**Assessment evidence:** A target specification with unit, event, time window, cutoff, rule, source and known exclusions.

### Lesson 3 — Choose Regression or Classification

**Purpose:** Help learners choose an output type that matches the real question, not just the data type of a convenient column.

**Topics:** numerical targets; categorical targets; continuous quantities and counts; binary and multi-class classification; multi-label tasks; ordinal targets; turning predictions into decisions; risks of arbitrary thresholds; target and metric alignment.

**Practical work:** Reframe business questions as regression, classification or a different task, then defend the choice and define the predicted output.

**Assessment evidence:** A task-selection table with target type, model output and downstream decision.

### Lesson 4 — What a Model Learns

**Purpose:** Build an algorithm-independent mental model of learning. Learners see a model as a parameterised function that maps permitted inputs to an output, with fitting and prediction as separate operations.

**Topics:** model family; hypothesis or functional form; parameters; hyperparameters; fitting; prediction/inference; learned versus fixed information; model state; deterministic and stochastic fitting; scikit-learn estimator conventions.

**Practical work:** Read a small estimator workflow and label the feature input, target, model object, fit operation and prediction output without explaining the chosen algorithm's internals.

**Assessment evidence:** A labelled model workflow diagram and a short explanation of parameters versus hyperparameters.

### Lesson 5 — Training Objectives and Loss

**Purpose:** Explain how learning is guided by an objective that penalises mistakes. Learners distinguish an optimisation objective used during fitting from the metrics used to report performance or make business decisions.

**Topics:** per-example loss; aggregate training objective; empirical risk; task-specific loss families; asymmetry of error costs; loss versus metric; regularisation preview; why minimising training loss does not guarantee usefulness on new examples.

**Practical work:** Compare two hypothetical loss rules for a delivery task and explain why the business consequences of over-prediction and under-prediction may differ.

**Assessment evidence:** A reasoned objective choice with an explicit link to the prediction task and the intended evaluation metric.

### Lesson 6 — Labels, Noise and Ground Truth

**Purpose:** Make label quality a first-class part of supervised learning. Learners investigate how labels are created, where disagreement or error arises, and why a model cannot reliably learn a target that is poorly defined.

**Topics:** operational labels and measured outcomes; annotation guidelines; inter-annotator disagreement; label noise; systematic label bias; delayed labels; incomplete follow-up; weak labels; label audits; target leakage; outcome definitions that change over time.

**Practical work:** Audit sample support-ticket labels, identify ambiguous categories and design a consistent annotation rule and adjudication process.

**Assessment evidence:** A label-quality checklist and a documented decision for uncertain or unavailable outcomes.

### Lesson 7 — Design a Supervised Learning Experiment

**Purpose:** Bring the chapter together. Learners turn a practical question into an experiment plan that clearly states the task, permitted features, target, split logic, candidate model, objective, evaluation plan and risks.

**Topics:** problem brief; prediction contract; feature/target separation; split strategy; baseline reference; model fitting and prediction; validation; final test discipline; reproducibility; decision record and handoff.

**Practical work:** Create a supervised-learning experiment brief for predicting customer churn or delivery delay. Learners must state what a prediction means, when it is made, which target rule is used, what information can be supplied, and how the experiment will be judged.

**Assessment evidence:** A complete experiment brief and a reproducible workflow outline. The detailed baseline techniques remain in the existing *Baselines First* lesson; detailed train/test splitting remains in Chapter 2; detailed algorithm studies remain in their own chapters.

## Chapter project — Predict a delivery delay at dispatch

### Scenario

A courier service wants to estimate whether a parcel will arrive after its promised delivery window. The estimate must be available when the parcel is dispatched, so the operations team can decide whether to intervene.

### Project requirements

Learners must define:

1. **Prediction unit:** one parcel delivery, not one customer or one daily route.
2. **Prediction moment:** dispatch confirmation.
3. **Target event:** arrival after the promised delivery window.
4. **Outcome window:** dispatch until the agreed delivery deadline plus the organisation's defined grace rule, if any.
5. **Label rule:** specify precisely when the target is 1 (late) and 0 (not late); specify how cancelled, returned, missing or still-in-transit orders are treated.
6. **Permitted features:** only information available at dispatch, such as route distance, region, promised window, dispatch hour and verified prior customer history.
7. **Forbidden inputs:** actual arrival time, final delivery duration, late-status field, post-delivery review or any value created after the prediction moment.
8. **Task type:** binary classification, because the immediate output is a late/not-late category. A different business request—such as predicting minutes late—would be a regression framing.
9. **Evaluation design:** choose a split that reflects how future parcels arrive; keep any final test period or group isolated according to the problem's dependency structure.
10. **Experiment record:** document model candidate, baseline comparison, evaluation metric, software environment, random seed and known limitations.

### Required project outputs

- A one-page supervised-learning problem brief.
- A target contract with time boundaries and edge-case rules.
- A permitted-feature / prohibited-feature table.
- A label-quality review of at least ten example records.
- An experiment-flow diagram showing data split, model fitting, validation and final test.
- A short risk statement covering label noise, leakage, representativeness and intended use.

### Suggested assessment rubric

| Criterion | Weight |
|---|---:|
| Precise prediction unit, event and target definition | 25% |
| Correct regression/classification framing and output | 15% |
| Valid point-in-time feature set and leakage exclusions | 20% |
| Label-quality and edge-case handling | 15% |
| Evaluation and experiment design | 15% |
| Clear documentation and reproducibility | 10% |

## Assessment blueprint

- 10 concept questions on supervised learning, target design, model components and objective functions.
- 3 scenario questions requiring regression/classification framing.
- 1 target-contract exercise.
- 1 label-quality and leakage audit.
- 1 integrated supervised-learning experiment brief.

## Key terminology

| Term | Meaning |
|---|---|
| Supervised learning | Learning a predictive relationship from examples with known outcomes |
| Label | The known outcome associated with a training example |
| Target | The variable or outcome a supervised model is intended to predict |
| Feature | An input variable supplied to a model |
| Prediction unit | The entity or event for which one prediction is produced |
| Prediction moment | The time at which the prediction must be available |
| Target horizon | The future period during which the outcome is observed |
| Model parameter | A value learned by fitting a model to training data |
| Hyperparameter | A configuration choice set outside the ordinary fitting process |
| Loss function | A rule that assigns a penalty to a prediction error during training |
| Empirical risk | The average or aggregate loss over the observed training examples |
| Label noise | Incorrect, inconsistent or uncertain target values |
| Target leakage | Unavailable or outcome-derived information entering model inputs or development |
| Ground truth | The best available reference outcome used to train or assess a model |

## References and further learning

- scikit-learn User Guide — Supervised learning: https://scikit-learn.org/stable/supervised_learning.html
- scikit-learn User Guide — Model evaluation: https://scikit-learn.org/stable/model_evaluation.html
- scikit-learn User Guide — Choosing the right estimator: https://scikit-learn.org/stable/machine_learning_map.html
- Google Machine Learning Crash Course — Framing: https://developers.google.com/machine-learning/crash-course/framing
- Google Machine Learning Crash Course — Classification: https://developers.google.com/machine-learning/crash-course/classification

## Existing course material and boundaries

This chapter intentionally connects to existing material rather than duplicating it:

- **Chapter 2 — Data: The Raw Material:** dataset structure, features and labels, cleaning and honest data splits.
- **Chapter 3 — Your First Learning Algorithms:** nearest-neighbour regression, linear regression, squared error, underfitting and overfitting.
- **Chapter 4 — Classification, Properly:** logistic regression and decision trees, probability scores and classification decisions.
- **Chapter 5 — Evaluation, Properly:** cross-validation, confusion matrices, ROC/AUC and leakage.
- **Chapter 8, Lesson 2 — Preprocessing Pipelines:** fitting preprocessing inside a pipeline.
- **Chapter 9, Lesson 1 — Baselines First:** regression and classification reference strategies.
- **Chapter 9, Lesson 2 — Debugging a Model That Won't Learn:** troubleshooting data, loss, optimisation and train/validation behaviour.

This chapter supplies the shared conceptual foundation that sits before these specialised studies. It does not move or rewrite any existing canonical lesson.

## Status and integration note

This manuscript is a review-stage expansion draft. It is stored under `expansion-drafts/` with provisional lesson IDs. It does not renumber the existing 12-chapter course, register lessons in the website, edit generated deployment seeds or claim publication. A complete migration map must account for current lesson IDs and dependencies before canonical integration.
