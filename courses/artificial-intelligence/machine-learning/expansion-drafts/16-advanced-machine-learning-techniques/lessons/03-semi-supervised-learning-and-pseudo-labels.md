---
lesson_id: MACHINE-LEARNING-EXP16-L03
title: "Semi-Supervised Learning and Pseudo-Labels"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 3
tags: "semi-supervised-learning,pseudo-labels,self-training,label-scarcity"
---

# Semi-Supervised Learning and Pseudo-Labels

## Why this matters

A company may have thousands of product photographs but only a few hundred have been labelled. A research team may collect many sensor readings but only a small subset has been checked by an expert.

Semi-supervised learning uses both labelled and unlabelled examples. The hope is that the unlabelled examples contain information about the structure of the input data that helps the model learn a better decision boundary.

This chapter's lesson is not the same as positive–unlabelled learning from Chapter 14. Positive–unlabelled learning assumes a particular positive-label process and distinguishes confirmed positives from an unlabelled mixture. Semi-supervised learning is a broader family of methods that uses labelled and unlabelled data together under different assumptions.

## Learning objectives

- Define semi-supervised learning.
- Distinguish labelled examples from unlabelled examples.
- Explain self-training and pseudo-labels.
- Use scikit-learn's SelfTrainingClassifier.
- Identify confirmation bias and evaluate pseudo-label quality on held-out data.

## Prerequisites

You should understand classification, class probabilities, train/test separation and the positive–unlabelled distinction from Chapter 14.

## What is a pseudo-label?

A pseudo-label is a label predicted by a model and temporarily treated as a training target. A self-training algorithm typically follows these steps:

1. Train a model using the currently labelled examples.
2. Predict labels and confidence scores for the unlabelled examples.
3. Select only predictions that meet a confidence rule.
4. Add selected examples to the labelled training set with their pseudo-labels.
5. Repeat until the stopping condition is met.

The model is effectively teaching itself using predictions it is willing to trust.

![A semi-supervised dataset contains a small labelled subset and a larger unlabelled pool.](./03-semi-supervised-data-pool.svg)

## The self-training loop

Pseudo-labels can help when the model is already reasonably accurate and the unlabelled examples follow a compatible distribution. They can also create **confirmation bias**: a model makes an incorrect prediction, then trains on that incorrect prediction as though it were true.

A confidence threshold can reduce low-confidence additions, but it does not guarantee that high-confidence predictions are correct. Monitor the number of accepted pseudo-labels and evaluate the final model using labels that were not used during training.

![Self-training repeatedly predicts, filters and adds pseudo-labels to the labelled training set.](./03-pseudo-label-training-loop.svg)

## Run a semi-supervised example

The example hides the labels of most training observations. The supervised baseline uses only the labelled subset. The self-training model can also use the unlabelled training examples. The test set remains completely separate.

Install:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run:

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.semi_supervised import SelfTrainingClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression

X, y = make_classification(
    n_samples=2400,
    n_features=12,
    n_informative=7,
    n_redundant=2,
    n_clusters_per_class=2,
    class_sep=1.15,
    weights=[0.70, 0.30],
    random_state=303,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

rng = np.random.default_rng(303)
labelled_mask = rng.random(len(y_train)) < 0.20

semi_labels = y_train.copy()
semi_labels[~labelled_mask] = -1

supervised = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1500, random_state=42),
)
supervised.fit(X_train[labelled_mask], y_train[labelled_mask])

self_training_estimator = make_pipeline(
    StandardScaler(),
    SVC(C=1.0, probability=True, random_state=42),
)
self_training = SelfTrainingClassifier(
    estimator=self_training_estimator,
    threshold=0.85,
    max_iter=10,
)
self_training.fit(X_train, semi_labels)

baseline_score = balanced_accuracy_score(
    y_test,
    supervised.predict(X_test),
)
semi_score = balanced_accuracy_score(
    y_test,
    self_training.predict(X_test),
)

added = int(np.sum(self_training.transduction_ != -1))

print("Initially labelled:", int(labelled_mask.sum()))
print("Training examples:", len(y_train))
print("Pseudo-labelled or originally labelled:", added)
print("Supervised-only balanced accuracy:", round(baseline_score, 3))
print("Self-training balanced accuracy:", round(semi_score, 3))
print("Self-training iterations:", self_training.n_iter_)
~~~

With the fixed seed and scikit-learn 1.8.0, 323 of 1,800 training examples are initially labelled. Self-training accepts labels for 1,693 examples in total. The supervised-only balanced accuracy is about 0.838 and the self-training balanced accuracy is about 0.889.

The synthetic example was constructed so that the unlabelled examples are drawn from the same data-generating process. This favourable assumption may fail in practice. A real dataset can contain a different mixture of classes or operating conditions in its unlabelled pool.

## When pseudo-labelling is appropriate

Self-training is worth investigating when:
- a labelled subset is reasonably representative,
- the initial model makes useful predictions,
- unlabelled examples resemble the deployment population,
- high-confidence predictions can be checked or audited,
- and a held-out labelled evaluation set remains available.

It is risky when the first model is weak, classes are strongly imbalanced, unlabelled examples come from another population or the confidence scores are unreliable.

## Practical checks

Record the initial labelled count, class balance, confidence threshold, number of accepted pseudo-labels, class distribution of pseudo-labels, iteration count and validation performance. Where possible, manually audit a sample of pseudo-labelled examples.

Do not use the final test labels to choose the confidence threshold or decide which pseudo-labels to keep.

## Common mistakes

- **Treating unlabelled examples as confirmed negatives.** Their labels are unknown.
- **Adding every pseudo-label.** Low-confidence predictions can reinforce mistakes.
- **Trusting confidence without checking it.** A model can be confidently wrong.
- **Using unlabelled data from a different population.** The learned structure may not transfer.
- **Evaluating on training pseudo-labels.** Use a separate set with genuine labels.

## Practical exercise

A retailer has 1,000 labelled product descriptions and 50,000 unlabelled descriptions.

1. Propose a labelled/unlabelled split for development and a separate labelled test set.
2. Train a supervised baseline.
3. Add a self-training classifier with a conservative confidence threshold.
4. Record the number of accepted pseudo-labels by class.
5. Compare both methods on the same test set.
6. Manually audit a random sample of pseudo-labels and report the error rate.

### Answer guidance

Keep the final labelled test set out of both fitting and threshold selection. Compare class-aware metrics and the number of pseudo-labels accepted. A high pseudo-label count is not itself evidence of benefit; the held-out score and audit quality matter.

## Summary

Semi-supervised learning uses a labelled subset together with unlabelled examples. Self-training creates pseudo-labels from confident predictions and adds them to the training data. This can improve performance when the unlabelled data are compatible with the labelled data, but confirmation bias and distribution mismatch can make it worse. Evaluate with genuine held-out labels.

## Key terminology

| Term | Meaning |
|---|---|
| Semi-supervised learning | Learning from both labelled and unlabelled examples. |
| Pseudo-label | A model-generated label temporarily used as a training target. |
| Self-training | A process in which a model adds selected pseudo-labelled examples to its training set. |
| Confidence threshold | Minimum confidence required before accepting a pseudo-label. |
| Confirmation bias | Reinforcing an earlier incorrect belief through repeated use of it as evidence. |
| Labelled subset | The examples for which reliable target labels are available. |

## Knowledge check

1. What makes a learning problem semi-supervised?
2. What is a pseudo-label?
3. Why can self-training create confirmation bias?
4. Why should unlabelled data match the deployment population?
5. How should pseudo-label performance be evaluated?

### Answers

1. The training procedure uses both labelled and unlabelled examples.
2. A predicted label that is added as a temporary training target.
3. Incorrect predictions can be added and then reinforced during later training.
4. A different population can have different patterns and class proportions.
5. Use genuine held-out labels and audit a sample of pseudo-labelled examples.

## Further reading

- [Scikit-learn: Semi-supervised learning](https://scikit-learn.org/stable/modules/semi_supervised.html)
- [Scikit-learn: SelfTrainingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.semi_supervised.SelfTrainingClassifier.html)
