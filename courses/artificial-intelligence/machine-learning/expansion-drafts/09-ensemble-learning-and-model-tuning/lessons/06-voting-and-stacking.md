---
lesson_id: MACHINE-LEARNING-ENS-CH09-L06
title: "Voting and Stacking Classifiers"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 6
tags: "voting,stacking,meta-model,out-of-fold,predict-proba"
---

# Voting and Stacking Classifiers

## Why this matters

Suppose three specialists review the same support request. One is good at spotting billing issues, another recognises technical problems, and a third handles delivery questions. A team can combine their decisions using a fixed voting rule. Alternatively, it can learn from earlier cases when each specialist tends to be correct and give their outputs to a second decision model.

These approaches correspond to **voting** and **stacking**. They are useful when different model families capture different aspects of the data.

## Learning objectives

- Explain hard voting and soft voting.
- Identify when soft voting requires probability estimates.
- Describe stacking and the role of a meta-model.
- Explain out-of-fold predictions and why they prevent leakage.
- Build VotingClassifier and StackingClassifier pipelines.
- Recognise why combining similar or poorly validated models may not help.

## Prerequisites

You should understand individual classifiers, predict and predict_proba, train/test separation, cross-validation and the earlier ensemble foundations lesson.

## Hard voting

In hard voting, each member predicts a class label. The ensemble chooses the label with the largest number of votes.

Imagine three models predict a class for one observation:

| Model | Predicted class |
|---|---|
| A | Billing |
| B | Technical |
| C | Billing |

The hard vote returns Billing. The models do not need to provide probabilities.

![Hard voting counts class labels from several classifiers and selects the majority.](./06-voting-combination.svg)

A tie requires a defined implementation rule and can depend on the estimator. Do not assume that a tied vote has a meaningful confidence level.

## Soft voting

In soft voting, each model contributes a probability estimate for each class. The ensemble averages or weights those probabilities, then selects the class with the largest combined score.

For example, two classes A and B receive these outputs:

| Model | P(A) | P(B) |
|---|---:|---:|
| A | 0.70 | 0.30 |
| B | 0.40 | 0.60 |
| Mean | 0.55 | 0.45 |

The soft vote selects A. Soft voting uses more information than each model's single chosen label, but it relies on probability estimates that are meaningful enough to combine. An estimator's predict_proba output is not automatically calibrated. Probability calibration is a separate evaluation topic.

## Build a voting classifier

All members below can produce probabilities. Scaling is included for the logistic-regression and support-vector members; the random forest does not require it, but putting each transformation inside its own pipeline keeps the model definitions explicit.

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

members = [
    ("logistic", make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000, random_state=42),
    )),
    ("forest", RandomForestClassifier(
        n_estimators=150, max_features="sqrt",
        random_state=42, n_jobs=-1,
    )),
    ("svm", make_pipeline(
        StandardScaler(),
        SVC(probability=True, C=1.0, random_state=42),
    )),
]

hard_vote = VotingClassifier(estimators=members, voting="hard")
soft_vote = VotingClassifier(estimators=members, voting="soft")

for name, model in [
    ("hard", hard_vote),
    ("soft", soft_vote),
]:
    model.fit(X_train, y_train)
    predicted = model.predict(X_test)
    print(name, round(accuracy_score(y_test, predicted), 3))
~~~

This is a compact API demonstration. A careful comparison should also measure member models separately, use the same folds, and evaluate whether the ensemble provides a stable improvement.

## What is stacking?

Stacking trains a second-level model, known as a **meta-model**, to combine the outputs of the base estimators.

The meta-model should learn from predictions made on examples that the base models did not use to fit themselves. These are called **out-of-fold (OOF) predictions**. Cross-validation produces them by repeatedly fitting a base model on some folds and predicting the held-out fold.

![Stacking uses out-of-fold base predictions to train a meta-model without using in-sample predictions.](./06-stacking-out-of-fold.svg)

If the meta-model is trained on the same examples that fitted the base learners, it may see unrealistically strong in-sample predictions. The meta-model can then learn a combination rule that does not work on unseen cases.

Scikit-learn's StackingClassifier builds cross-validated predictions for the final estimator when fitted normally. Avoid the prefit mode unless the data separation is carefully designed.

## Build a stacking classifier

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import StratifiedKFold, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

base_models = [
    ("logistic", make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000, random_state=42),
    )),
    ("forest", RandomForestClassifier(
        n_estimators=150, max_features="sqrt",
        random_state=42, n_jobs=-1,
    )),
    ("svm", make_pipeline(
        StandardScaler(),
        SVC(probability=True, random_state=42),
    )),
]

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
stack = StackingClassifier(
    estimators=base_models,
    final_estimator=LogisticRegression(max_iter=2000),
    cv=cv,
    stack_method="auto",
    n_jobs=-1,
)
stack.fit(X_train, y_train)

predicted = stack.predict(X_test)
print("Stacking accuracy:", round(
    accuracy_score(y_test, predicted), 3
))
~~~

The meta-model is logistic regression in this example. The base estimators are trained to generate out-of-fold predictions for its training data, then refitted on the full training set for the final prediction workflow.

## Choosing between voting and stacking

| Method | Combination rule | Main advantage | Main risk |
|---|---|---|---|
| Hard voting | Majority class label | Simple; no probability output needed | Discards score information |
| Soft voting | Average/weighted class probabilities | Uses more information from each member | Depends on probability quality and comparable class order |
| Stacking | Meta-model learns from OOF outputs | Can learn which members help in different regions | More complex; requires careful cross-validation |

Before stacking, ask whether the base models are genuinely different and whether there is enough data to train them and the meta-model. A small dataset can make the meta-level learning unstable.

## Practical exercise

1. Fit the logistic-regression, random-forest and SVM members individually.
2. Build hard and soft voting classifiers.
3. Build a StackingClassifier with five-fold internal cross-validation.
4. Compare every member and combined method using the same external validation design.
5. Record fit and prediction time.
6. Explain why the meta-model must use out-of-fold rather than in-sample base predictions.
7. Discuss when a simpler voting model is preferable to stacking.

### Answer guidance

Do not assume the ensemble is better merely because it contains several methods. Compare with each member and a baseline using the same folds. Stacking is more flexible but adds training cost and an additional source of overfitting. A stable voting ensemble can be easier to maintain and explain.

## Common mistakes

- Using soft voting with a member that cannot produce probabilities.
- Assuming every probability output is calibrated.
- Training the stacking meta-model on base-model predictions from the same rows used to fit those base models.
- Comparing member models on different data splits.
- Adding several nearly identical models without a reason.
- Ignoring the additional prediction latency of a multi-model system.

## Summary

Voting combines labels or probability estimates using a fixed rule. Stacking trains a meta-model from out-of-fold predictions generated by the base learners. Soft voting can use more information than hard voting, but depends on probability quality. Stacking can learn a more flexible combination, but its internal cross-validation must be designed correctly to avoid leakage.

## Key terminology

- **Hard voting:** Combining predicted class labels by majority vote.
- **Soft voting:** Combining class-probability estimates.
- **Stacking:** Training a meta-model on predictions from base models.
- **Meta-model:** The second-level estimator that learns how to combine base predictions.
- **Out-of-fold prediction:** A prediction for an example from a model that did not train on that example.
- **Stack method:** The type of base-model output used to train the meta-model.

## Knowledge check

1. What does hard voting combine?
2. What does soft voting combine?
3. Why must soft-voting members support predict_proba?
4. What is a meta-model?
5. What does out-of-fold mean?
6. Why can in-sample stacking predictions create leakage?

**Answers:** 1. Class labels. 2. Class-probability estimates. 3. It averages probability vectors. 4. A second-level model that learns how to combine base outputs. 5. A prediction for a fold not used to fit that base model. 6. The base learner may produce overly optimistic training predictions, so the meta-model learns from unrealistic inputs.

## Further reading

- Scikit-learn, [Voting classifier](https://scikit-learn.org/stable/modules/ensemble.html#voting-classifier).
- Scikit-learn, [Stacking classifiers](https://scikit-learn.org/stable/modules/ensemble.html#stacking).
- Scikit-learn, [VotingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingClassifier.html).
- Scikit-learn, [StackingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.StackingClassifier.html).
