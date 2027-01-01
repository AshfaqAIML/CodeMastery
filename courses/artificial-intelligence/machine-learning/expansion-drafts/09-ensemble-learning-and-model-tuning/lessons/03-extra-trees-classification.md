---
lesson_id: MACHINE-LEARNING-ENS-CH09-L03
title: "Extra Trees: More Randomness in the Forest"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 3
tags: "extra-trees,extremely-randomized-trees,random-forest,classification"
---

# Extra Trees: More Randomness in the Forest

## Why this matters

Random forests build many trees using bootstrap samples and random feature subsets. Extra Trees, short for **Extremely Randomized Trees**, add another source of randomness: candidate split thresholds are selected randomly rather than always searching for the best threshold among the considered candidates.

This can reduce the similarity between trees and make fitting faster in some situations. It can also make individual trees less accurate. The ensemble combines their predictions, so the result depends on the balance between tree strength and diversity.

## Learning objectives

- Explain how Extra Trees add randomness to tree construction.
- Distinguish ExtraTreesClassifier from RandomForestClassifier.
- Fit and compare the two classifiers on the same data.
- Explain the trade-off between individual tree strength and ensemble diversity.
- Identify why Extra Trees still need careful validation and tuning.

## Prerequisites

You should understand decision-tree splits, bootstrap sampling, random feature selection and the RandomForestClassifier lesson.

## What does an Extra Tree randomise?

Both random forests and Extra Trees build an ensemble of decision trees and introduce randomness into the candidate features. The important difference is how candidate split thresholds are chosen.

A conventional random forest searches for a good split among the thresholds available for the selected features. An Extra Trees tree samples split thresholds more randomly, then chooses among those random candidates.

![Extra Trees sample candidate thresholds rather than exhaustively selecting the best threshold at each node.](./03-extra-trees-random-thresholds.svg)

In the scikit-learn implementation, `ExtraTreesClassifier` defaults to `bootstrap=False`, while `RandomForestClassifier` defaults to bootstrap sampling. The settings can be changed, so a fair comparison should make the relevant parameters explicit and consult the estimator documentation.

## Random forest versus Extra Trees

| Aspect | RandomForestClassifier | ExtraTreesClassifier |
|---|---|---|
| Candidate features | Random subset at each split | Random subset at each split |
| Split threshold | Searches candidate thresholds for a strong split | Uses randomised candidate thresholds |
| Bootstrap rows | Enabled by default | Disabled by default |
| Typical intuition | Trees can be individually stronger but correlated | More split randomness can create more diversity |
| Main risk | Trees may still share patterns and overfit in some settings | Random splits can be weak and introduce bias |

![Random forests and Extra Trees differ in how candidate split thresholds are selected.](./03-random-forest-vs-extra-trees.svg)

These differences do not guarantee that one method always wins. A particular dataset may favour a more careful split search, while another may benefit from the extra randomness.

## Train both classifiers

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

models = {
    "random_forest": RandomForestClassifier(
        n_estimators=250,
        max_features="sqrt",
        min_samples_leaf=2,
        bootstrap=True,
        random_state=42,
        n_jobs=-1,
    ),
    "extra_trees": ExtraTreesClassifier(
        n_estimators=250,
        max_features="sqrt",
        min_samples_leaf=2,
        bootstrap=False,
        random_state=42,
        n_jobs=-1,
    ),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    predicted = model.predict(X_test)
    print(name, "accuracy:", round(
        accuracy_score(y_test, predicted), 3
    ))
~~~

This example holds many settings constant, but the estimators still differ in split selection and default design. Treat the result as a comparison starting point, not a universal ranking.

## What should you tune?

Useful settings include:
- `n_estimators`: number of trees.
- `max_features`: candidate features at a split.
- `max_depth`: maximum depth.
- `min_samples_leaf`: minimum examples in a leaf.
- `min_samples_split`: minimum examples needed to split a node.
- `bootstrap`: whether bootstrap rows are used, where supported.

Start with a small search space based on the dataset size and compute budget. Increasing the number of trees often stabilises the ensemble but also increases memory and prediction time. Larger leaf sizes make trees less detailed.

## Why more randomness is not always better

An ensemble benefits when members are both useful and different. If split thresholds are too random for the available signal, individual trees may become weak. The forest's aggregate prediction may then underperform a model whose trees find stronger splits.

The right comparison considers validation performance, stability across folds, training time and prediction time. A tiny difference on one split should not decide the choice.

## Practical exercise

1. Fit RandomForestClassifier and ExtraTreesClassifier with the same split.
2. Use the same number of trees, feature subset setting and minimum leaf size.
3. Compare cross-validation results, not only one test score.
4. Record fit time and prediction time.
5. Increase `min_samples_leaf` and explain how both ensembles change.
6. Describe the difference between selecting a best split threshold and sampling random thresholds.

### Answer guidance

The key conceptual difference is the split search. Random forest searches split candidates for a strong threshold, while Extra Trees introduce additional threshold randomness. The Extra Trees model may fit faster or create more diverse trees, but this is data-dependent. Use the same folds and document all settings.

## Common mistakes

- Assuming Extra Trees means a larger random forest.
- Believing the method always outperforms a random forest.
- Forgetting that bootstrap defaults differ between estimators.
- Changing many settings at once and then attributing the result to one change.
- Comparing test scores from different splits.
- Ignoring the cost of storing and evaluating many trees.

## Summary

Extra Trees extend tree-ensemble randomness by sampling split thresholds rather than searching for the best threshold in the same way as a conventional random forest. This can improve diversity or speed, but may weaken individual trees. Compare both methods under a controlled validation design and measure computational costs.

## Key terminology

- **Extra Trees:** An ensemble of extremely randomised decision trees.
- **Random threshold:** A split threshold sampled from candidate values rather than selected through an exhaustive best-split search.
- **Tree diversity:** Differences among fitted tree structures and predictions.
- **Bootstrap:** Sampling training examples with replacement.
- **Feature subset:** The candidate input features considered at a split.

## Knowledge check

1. What extra source of randomness do Extra Trees introduce?
2. How does this differ from the split search in a random forest?
3. What is the default bootstrap behaviour of ExtraTreesClassifier?
4. Why might random thresholds reduce individual tree strength?
5. Why should both models be evaluated on identical folds?
6. Name two non-accuracy measures worth recording.

**Answers:** 1. Random split thresholds. 2. A random forest searches candidate thresholds; Extra Trees sample thresholds randomly. 3. Bootstrap is disabled by default. 4. A random threshold may be weaker than the best available split. 5. To keep the comparison fair. 6. Fit time, prediction time, model size or validation stability.

## Further reading

- Scikit-learn, [Extremely Randomized Trees](https://scikit-learn.org/stable/modules/ensemble.html#extremely-randomized-trees).
- Scikit-learn, [ExtraTreesClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.ExtraTreesClassifier.html).
