---
lesson_id: MACHINE-LEARNING-ENS-CH09-L01
title: "Ensemble Learning: Why Combine Models?"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 1
tags: "ensemble-learning,bagging,boosting,diversity,bias,variance"
---

# Ensemble Learning: Why Combine Models?

## Why this matters

Imagine asking five people to estimate the number of sweets in a jar. One person may count too quickly, another may misjudge the size, and a third may be unusually accurate. Their estimates can differ. Taking a sensible average may be more stable than relying on one person's guess.

An ensemble follows a related idea. It combines predictions from multiple models, often called **base learners** or **members**. The aim is not simply to have many models. The members should contribute useful information and, in many methods, make different kinds of mistakes.

## Learning objectives

By the end of this lesson, you should be able to:
- Explain what an ensemble is and why combining models can help.
- Distinguish bagging, boosting, voting and stacking.
- Explain why diversity matters.
- Describe how averaging may reduce variance.
- Identify why combining several poor or highly similar models may not help.
- Decide what should be recorded when comparing an ensemble with a single model.

## A collection of learners

A single model maps an input to a prediction. An ensemble takes predictions from several fitted models and combines them using a defined rule.

For classification, a combination may use:
- A majority vote over predicted labels.
- An average of class-probability estimates.
- A second model that learns how to combine the members' outputs.

![Ensemble methods combine several model predictions using different strategies.](./01-ensemble-learning-map.svg)

The combination rule is part of the model. A group of predictions is not automatically an ensemble until a method defines how those predictions are used.

## Why does combining models sometimes help?

A model's prediction error can be understood in several ways. A useful high-level distinction is:

- **Bias:** systematic error from a model that is too restricted to represent the pattern.
- **Variance:** sensitivity to the particular training sample. A different sample may produce a noticeably different model.
- **Noise:** unpredictable variation or ambiguity in the data that a model cannot fully remove.

A highly flexible decision tree can have low training error but change a lot when the training examples change. Averaging many trees trained on different samples can reduce some of this variation.

The benefit depends on the members' errors. If every model makes exactly the same mistake, combining them does not remove that mistake. If errors differ, their effects can partly cancel.

![Ensembles benefit when members make different errors rather than repeating the same mistake.](./01-diversity-and-errors.svg)

## Diversity is useful, not a goal by itself

Models can be made different through:
- Training on different bootstrap samples.
- Considering different random subsets of features.
- Using different algorithm families.
- Changing model settings or training subsets.

Diversity alone does not guarantee accuracy. A collection of models that each performs poorly may still perform poorly together. The goal is useful diversity among competent members.

For example, a random forest creates diversity by changing the rows and candidate features seen by each tree. A voting classifier can create diversity by combining different families such as a linear model, a tree ensemble and a support vector machine.

## Four common ways to combine models

| Method | How learners are combined | Relationship between learners |
|---|---|---|
| Bagging | Average or vote across models trained on resampled data | Usually trained independently |
| Boosting | Add learners in sequence, with later learners improving the current ensemble | Sequential |
| Voting | Combine predictions from separately fitted classifiers | Members can be different algorithms |
| Stacking | Train a second-level model on out-of-fold predictions from base learners | A meta-model learns the combination |

These families solve related but different problems. A random forest is a bagging-style tree ensemble. AdaBoost and gradient boosting are sequential boosting methods. Voting and stacking can combine model families.

## A small manual vote

Suppose five classifiers predict whether a support ticket belongs to the billing team:

| Model | Prediction |
|---|---|
| A | Billing |
| B | Technical |
| C | Billing |
| D | Billing |
| E | Delivery |

A hard majority vote predicts Billing because three of the five classifiers chose that category.

This result does not prove that the vote is correct. The models may share the same blind spot, the training labels may be wrong, or the classes may overlap. An ensemble still requires honest evaluation on examples that were not used to fit or tune it.

## A first ensemble in Python

This example compares a single decision tree with a random forest on the same stratified split. The details of bootstrap samples and random feature selection are covered in the next lesson.

~~~python
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target,
    test_size=0.25, stratify=iris.target, random_state=42
)

candidates = {
    "single_tree": DecisionTreeClassifier(
        max_depth=4, random_state=42
    ),
    "random_forest": RandomForestClassifier(
        n_estimators=150,
        max_features="sqrt",
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1,
    ),
}

for name, model in candidates.items():
    model.fit(X_train, y_train)
    predicted = model.predict(X_test)
    print(name, round(accuracy_score(y_test, predicted), 3))
~~~

The split and dataset are small, so this is a teaching demonstration rather than evidence that forests always outperform one tree. Repeat comparisons on representative development data and record the spread of scores across folds.

## When an ensemble may not be worthwhile

An ensemble can require more memory, more compute and more effort to explain. If a single model already meets the requirements, combining many models may add complexity without meaningful improvement. In a high-stakes application, a small performance gain may not justify a difficult-to-audit system.

Compare the ensemble with a credible simpler alternative. Consider training time, prediction latency, model size, stability, interpretability and the availability of features when predictions are made.

## Practical exercise

1. Fit a shallow decision tree and a random forest on the same split.
2. Record each model's score and training time.
3. Repeat the comparison across several stratified folds.
4. Explain whether the forest's results are more stable.
5. Describe one way the forest creates diversity.
6. Name one operational cost that might make the single tree preferable.

### Answer guidance

The results depend on the chosen dataset and random seeds. A forest often reduces the instability of an individual tree by combining diverse trees, but it also stores and evaluates more learners. The strongest answer compares repeated validation results and operational costs rather than selecting the largest one-off score.

## Common mistakes

- Assuming more models always means a better result.
- Combining members that all make the same systematic mistake.
- Comparing an ensemble and a single model on different data partitions.
- Ignoring fit time, prediction time and memory.
- Treating a vote as proof that a prediction is correct.
- Calling bagging and boosting the same procedure.

## Summary

An ensemble combines multiple learners through a voting, averaging or learned combination rule. Its success depends on both the quality of the members and the usefulness of their differences. Bagging fits members independently on resampled data; boosting adds members sequentially; voting combines predictions; stacking learns a second-level combination. Always compare the extra complexity with the value it provides.

## Key terminology

- **Ensemble:** A predictive model that combines multiple learners.
- **Base learner:** One fitted model that contributes to an ensemble.
- **Diversity:** Differences in the behaviour or errors of ensemble members.
- **Bias:** Systematic error caused by an overly restrictive model.
- **Variance:** Sensitivity to the particular training sample.
- **Bagging:** Training learners on resampled datasets and combining their predictions.
- **Boosting:** Adding learners sequentially to improve an existing ensemble.
- **Voting:** Combining class labels or class scores from different classifiers.
- **Stacking:** Learning a combination rule from base-model predictions.

## Knowledge check

1. What is an ensemble?
2. Why can averaging diverse models reduce variance?
3. What happens if every member makes the same systematic mistake?
4. How does bagging differ from boosting?
5. What does stacking learn?
6. Name two costs that should be measured alongside predictive performance.

**Answers:** 1. A model combining several learners. 2. Their differing sample-specific errors may partly cancel. 3. The ensemble may repeat that mistake. 4. Bagging fits members independently on resampled data; boosting adds members sequentially. 5. A meta-model that combines base predictions. 6. Examples include training time, inference time, memory and explanation cost.

## Further reading

- Scikit-learn, [Ensemble methods](https://scikit-learn.org/stable/modules/ensemble.html).
- Hastie, Tibshirani and Friedman, [The Elements of Statistical Learning](https://hastie.su.domains/ElemStatLearn/).
