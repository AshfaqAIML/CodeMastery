---
lesson_id: MACHINE-LEARNING-ENS-CH09-L04
title: "AdaBoost: Learning from Earlier Mistakes"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 4
tags: "adaboost,boosting,weak-learner,sample-weights,decision-stumps"
---

# AdaBoost: Learning from Earlier Mistakes

## Why this matters

Imagine a team reviewing exam questions. The first reviewer makes mistakes on several difficult questions. The next reviewer is asked to pay extra attention to the questions that were missed. Reviewers are added in stages, and the final decision combines their judgements.

AdaBoost, short for **Adaptive Boosting**, follows a related idea. It builds an ensemble sequentially. Examples that are misclassified receive greater influence in later rounds, encouraging the next weak learner to focus on cases the current ensemble handles poorly.

## Learning objectives

- Explain boosting as sequential model construction.
- Describe how AdaBoost changes the influence of training examples.
- Explain the role of weak learners, learning rate and number of estimators.
- Train AdaBoostClassifier using shallow decision trees.
- Recognise the sensitivity of boosting to noisy labels and outliers.
- Distinguish AdaBoost from bootstrap aggregation.

## Prerequisites

You should understand decision-tree classifiers, class labels, a train/validation split and the difference between bagging and boosting.

## The boosting sequence

A boosting ensemble begins with a simple learner. It then adds another learner that pays attention to errors made by the current ensemble. The later learner does not replace the earlier one; it adds another contribution.

![AdaBoost increases the training influence of examples that earlier learners classify incorrectly.](./04-adaboost-example-weights.svg)

A common teaching example uses a **decision stump**, a decision tree with only one split. A stump is deliberately simple. Each additional stump contributes to the final prediction, with its contribution depending on how useful it is.

The exact update equations include weighted error and learner weights. You do not need to derive the full optimisation procedure to understand the central behaviour: mistakes change the training emphasis for later rounds, and the final ensemble combines the sequence.

![AdaBoost adds weak learners one after another, with each stage depending on the preceding ensemble.](./04-adaboost-stages.svg)

## How is AdaBoost different from bagging?

| Feature | Bagging | AdaBoost |
|---|---|---|
| Training relationship | Members can be trained independently | Learners are added sequentially |
| Training emphasis | Different bootstrap samples | Greater focus on examples handled poorly |
| Combination | Vote or average | Weighted combination of learners |
| Main intuition | Stabilise an unstable learner | Build a stronger learner stage by stage |
| Typical sensitivity | Can be robust through averaging | Can be sensitive to noisy or mislabeled examples |

AdaBoost is not simply a random forest with a different name. A random forest can train trees independently; AdaBoost's later stages depend on earlier results.

## Fit AdaBoostClassifier

This example uses the breast-cancer dataset bundled with scikit-learn and shallow decision trees as the base learners.

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import AdaBoostClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

stump = DecisionTreeClassifier(
    max_depth=1,
    random_state=42,
)

model = AdaBoostClassifier(
    estimator=stump,
    n_estimators=100,
    learning_rate=0.5,
    random_state=42,
)
model.fit(X_train, y_train)

predicted = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(
    y_test, predicted,
    target_names=data.target_names,
    zero_division=0,
))
print("Boosting stages used:", len(model.estimators_))
~~~

The `estimator` parameter is the current scikit-learn API name for the base learner. Older tutorials may show a parameter called `base_estimator`; do not copy older syntax without checking the installed version.

## Learning rate and number of learners

Two important settings are:

- `n_estimators`: maximum number of weak learners to add.
- `learning_rate`: scales the contribution of each learner.

A smaller learning rate usually requires more stages to produce a similar cumulative change. A larger learning rate lets each stage have more influence, which may produce a useful fit quickly or may overreact to the training examples.

Tune the two settings together using development data. There is no universally correct number of stumps or learning rate.

## When AdaBoost can struggle

AdaBoost may pay increasing attention to examples that are difficult for a reason that cannot be learned, such as an incorrect label or an extreme outlier. Those examples can dominate later rounds and reduce generalisation.

Inspect the data and labels before assuming a more powerful boosting model will solve the problem. The class-imbalance lesson covers class weighting and resampling; AdaBoost's example weighting is not a universal substitute for those strategies.

## Practical exercise

1. Fit one decision stump and an AdaBoostClassifier with 25, 75 and 150 estimators.
2. Compare validation performance using the same split.
3. Try learning rates 0.1, 0.5 and 1.0.
4. Inspect examples that remain difficult for the ensemble.
5. Explain why one mislabeled point can receive increasing influence.
6. Compare the training sequence with the independent trees in a random forest.

### Answer guidance

Use validation data to select the number of estimators and learning rate. A larger number of stages does not guarantee a better model. If a few examples dominate the later updates, inspect them for data errors, ambiguous labels or genuine rare patterns before drawing a conclusion.

## Common mistakes

- Describing AdaBoost as independent bootstrap training.
- Assuming each new weak learner replaces the previous one.
- Believing every difficult example is informative rather than possibly mislabeled.
- Increasing the number of learners without validation.
- Copying obsolete scikit-learn constructor parameters.
- Treating example reweighting as an automatic class-imbalance solution.

## Summary

AdaBoost builds a classification ensemble in stages. Later weak learners pay more attention to examples that previous learners handled poorly, and the final decision combines their weighted contributions. The learning rate and number of learners control the process. Noisy labels and outliers can be given too much influence, so data quality and validation matter.

## Key terminology

- **AdaBoost:** Adaptive Boosting, a sequential ensemble method.
- **Weak learner:** A relatively simple model that contributes to an ensemble.
- **Decision stump:** A one-split decision tree.
- **Sample weight:** A value controlling how strongly a training example influences fitting.
- **Boosting stage:** One learner added to the current ensemble.
- **Learning rate:** A factor that scales each learner's contribution.

## Knowledge check

1. What happens to examples misclassified by earlier AdaBoost stages?
2. Why are shallow trees common base learners?
3. How does AdaBoost differ from bagging?
4. What does the learning rate control?
5. Why can mislabeled examples be troublesome?
6. What is the current scikit-learn parameter for the base learner?

**Answers:** 1. Their influence is increased in later stages. 2. They are simple weak learners that can be combined. 3. AdaBoost is sequential; bagging trains members independently on resampled data. 4. The contribution of each added learner. 5. They may receive increasing emphasis despite being impossible or harmful to fit. 6. `estimator`.

## Further reading

- Scikit-learn, [AdaBoost](https://scikit-learn.org/stable/modules/ensemble.html#adaboost).
- Scikit-learn, [AdaBoostClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.AdaBoostClassifier.html).
