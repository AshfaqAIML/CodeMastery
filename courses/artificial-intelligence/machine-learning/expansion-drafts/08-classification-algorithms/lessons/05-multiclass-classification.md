---
lesson_id: MACHINE-LEARNING-CLF-CH08-L05
title: "Multiclass Classification Strategies"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 5
tags: "multiclass,one-vs-rest,one-vs-one,multi-category"
---

# Multiclass Classification Strategies

## Why this matters

A binary classifier chooses between two classes. Many real problems have more choices: a support ticket may belong to billing, delivery, account access or technical support. A plant classifier may distinguish several species. A machine fault detector may identify a range of fault types.

A problem with more than two possible labels is called **multiclass classification**. Some algorithms handle multiple classes directly. Others are naturally binary and can be combined through a strategy.

## Learning objectives

- Distinguish binary, multiclass and multilabel classification.
- Explain one-vs-rest and one-vs-one strategies.
- Describe how multiclass predictions are combined.
- Use scikit-learn wrappers to build one-vs-rest and one-vs-one classifiers.
- Inspect class-level errors rather than relying only on total accuracy.
- Identify limitations when one class is rare or overlaps with several others.

## Three task types

- **Binary:** each example belongs to one of two classes, such as approved or declined.
- **Multiclass:** each example belongs to exactly one of several classes, such as one of five flower species.
- **Multilabel:** each example may have several labels at the same time, such as a photograph tagged both “outdoor” and “vehicle”.

This lesson focuses on multiclass classification. Multilabel classification has different targets and evaluation questions.

## One-vs-rest

One-vs-rest (OvR), also called one-vs-all, trains one binary classifier for each class. For class A, the classifier learns A versus all other classes. For class B, it learns B versus all other classes, and so on.

At prediction time, the system compares the class-specific scores and selects the class with the strongest score, according to the estimator's decision rule.

![One-vs-rest trains one classifier for each class against all remaining classes.](./05-one-vs-rest.svg)

This approach is easy to understand and can be efficient for many linear models. A challenge appears when classes are imbalanced: each “rest” group may be much larger than the target class. The binary model may need careful evaluation.

## One-vs-one

One-vs-one (OvO) trains a binary classifier for every pair of classes. With three classes A, B and C, it trains A versus B, A versus C, and B versus C. At prediction time, the pairwise classifiers vote and the class with the strongest combined support is selected.

![One-vs-one builds a classifier for every pair of classes.](./05-one-vs-one.svg)

The number of pairwise models grows as the number of class pairs:

\[
\frac{K(K-1)}{2}
\]

where K is the number of classes. With 3 classes there are 3 models; with 5 classes there are 10. This may be manageable for a small number of classes but can become expensive as K grows.

## Direct multiclass methods

Some estimators accept a multiclass target directly and fit the method in a way that is not simply a wrapper around binary classifiers. A multinomial logistic model is one example, although logistic-regression mechanics were introduced in the earlier classification chapter. Tree-based methods can also handle multiclass targets.

The correct strategy depends on the estimator. Do not assume that every classifier uses OvR internally. Check its documentation.

## Compare OvR and OvO in scikit-learn

The example uses the Iris data and a standardised linear SVM as the binary base estimator.

~~~python
from sklearn.datasets import load_iris
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.multiclass import OneVsOneClassifier, OneVsRestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target,
    test_size=0.25, stratify=iris.target, random_state=42
)

base = make_pipeline(
    StandardScaler(),
    SVC(kernel="linear", C=1.0),
)
models = {
    "one_vs_rest": OneVsRestClassifier(base),
    "one_vs_one": OneVsOneClassifier(base),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    print(name, "accuracy:", round(accuracy_score(y_test, predictions), 3))
    print(classification_report(
        y_test, predictions,
        target_names=iris.target_names,
        zero_division=0,
    ))
~~~

The wrappers clone the base estimator for the required binary problems. The model includes scaling so each fitted binary classifier learns its transformation using its own training data.

## Look at class-level behaviour

Overall accuracy can hide a model that performs well on two classes and poorly on one. A multiclass confusion matrix shows which actual class is being confused with which predicted class.

When reviewing a result, ask:
- Which class has low recall?
- Are two visually or numerically similar categories confused?
- Does one class have much less training data?
- Are the labels mutually exclusive and consistently defined?
- Does the validation set contain enough examples of every class?

A classification system should not be considered reliable merely because it returns one label for every input.

## Practical exercise

1. Use Iris or another three-to-five-class dataset.
2. Train an OvR and an OvO linear SVM with the same split.
3. Record total accuracy and per-class precision/recall.
4. Compare training time when the number of classes increases.
5. Describe the pairwise classifiers required for four classes.
6. Explain the difference between multiclass and multilabel targets.

### Answer guidance

For four classes, OvR uses four binary classifiers; OvO uses six pairwise classifiers. A multiclass example has one true class from the available set, while a multilabel example may have several true labels at once. Compare class-level behaviour and runtime, not just one overall score.

## Common mistakes

- Calling a multilabel task multiclass.
- Assuming all estimators use the same multiclass strategy.
- Forgetting that OvO model count increases with the number of class pairs.
- Reporting only accuracy when some classes may be poorly recognised.
- Using an evaluation split with too few examples of a rare class.
- Assuming a predicted label reveals the probability that the label is correct.

## Summary

Multiclass classification predicts one category from more than two choices. One-vs-rest trains one model for each class against the remaining classes. One-vs-one trains a model for each class pair. Some estimators support multiclass outcomes directly. Choose the approach based on the estimator, number of classes, class distribution and validation evidence.

## Key terminology

- **Binary classification:** Predict one of two classes.
- **Multiclass classification:** Predict one class from three or more mutually exclusive classes.
- **Multilabel classification:** Predict several labels that may all apply to one example.
- **One-vs-rest:** One binary classifier per class against all other classes.
- **One-vs-one:** One binary classifier for each pair of classes.
- **Class-level metric:** A metric calculated separately for one class rather than across all classes.

## Knowledge check

1. How many classes does a multiclass problem have?
2. What does one-vs-rest train for K classes?
3. How many pairwise models does one-vs-one need for four classes?
4. What is the main distinction between multiclass and multilabel?
5. Why should you inspect class-level performance?
6. Do all estimators use OvR internally?

**Answers:** 1. Three or more. 2. K binary classifiers. 3. Six. 4. Multiclass has one true category; multilabel can have several. 5. A total score can hide poor performance on one class. 6. No; some methods handle multiple classes directly or use other strategies.

## Further reading

- Scikit-learn, [Multiclass classification](https://scikit-learn.org/stable/modules/multiclass.html).
- Scikit-learn, [OneVsRestClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.multiclass.OneVsRestClassifier.html).
- Scikit-learn, [OneVsOneClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.multiclass.OneVsOneClassifier.html).
