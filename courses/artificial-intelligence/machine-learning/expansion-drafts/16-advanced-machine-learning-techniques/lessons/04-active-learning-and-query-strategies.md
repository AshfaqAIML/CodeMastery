---
lesson_id: MACHINE-LEARNING-EXP16-L04
title: "Active Learning: Choosing Which Examples to Label"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 4
tags: "active-learning,uncertainty-sampling,labelling-budget,human-in-the-loop"
---

# Active Learning: Choosing Which Examples to Label

## Why this matters

Labelling data can be expensive. An expert may need to inspect a medical image, a specialist may need to classify a machine fault, or a reviewer may need to read a legal document.

If we can only label 500 examples, which 500 should we choose? Random sampling is a sensible baseline. Active learning tries to choose examples that are expected to be especially useful for improving the model.

The learner is active because it selects which data point should be labelled next. A human or trusted label source still supplies the answer.

## Learning objectives

- Explain pool-based active learning.
- Describe uncertainty sampling and its limits.
- Build a simple iterative active-learning loop.
- Compare active selection with random sampling under the same label budget.
- Explain why evaluation labels must remain separate from the query pool.

## Prerequisites

You should understand supervised classification, probability estimates and the distinction between semi-supervised and active learning.

## Pool-based active learning

A typical pool-based workflow has:
- a small set of already labelled examples,
- a large pool of examples whose labels are unknown,
- a model trained on the labelled set,
- a query rule that selects examples for labelling,
- and a human or oracle that returns their labels.

The new labels are added to the labelled set and the process repeats.

![The active-learning cycle selects examples from an unlabelled pool for human labelling and model updates.](./04-active-learning-loop.svg)

## Uncertainty sampling

A simple query strategy selects examples for which the current classifier is least certain.

For a binary classifier, probabilities near 0.5 are often the most uncertain. The model requests labels for examples whose predicted probabilities are closest to 0.5.

For a multi-class problem, one common measure is the difference between the largest and second-largest class probabilities. A small difference means the model is uncertain about which class is most likely.

![Uncertainty sampling asks for labels near the model's current decision boundary.](./04-uncertainty-sampling.svg)

Uncertainty sampling is not guaranteed to find the most informative data. It can over-focus on ambiguous or noisy examples, ignore rare subgroups and repeatedly select very similar cases. Diversity-aware query rules can help, but each strategy must be evaluated against a random-labeling baseline.

## Compare uncertainty sampling with random sampling

This experiment starts with the same small labelled seed for both methods. Both methods receive the same number of additional labels. The random strategy selects examples randomly; the active strategy selects examples whose probabilities are closest to 0.5.

Install:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run:

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=4000,
    n_features=12,
    n_informative=6,
    n_redundant=2,
    n_clusters_per_class=2,
    class_sep=1.0,
    weights=[0.65, 0.35],
    flip_y=0.02,
    random_state=404,
)

X_dev, X_test, y_dev, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=77,
)

rng = np.random.default_rng(404)
all_indices = np.arange(len(y_dev))
initial = rng.choice(all_indices, size=80, replace=False)
initial_pool = np.setdiff1d(all_indices, initial)

def run_query_strategy(use_uncertainty, seed):
    labelled = initial.copy()
    pool = initial_pool.copy()
    query_rng = np.random.default_rng(seed)

    for _ in range(12):
        model = make_pipeline(
            StandardScaler(),
            LogisticRegression(max_iter=1200, random_state=77),
        )
        model.fit(X_dev[labelled], y_dev[labelled])

        query_count = min(25, len(pool))

        if use_uncertainty:
            probabilities = model.predict_proba(X_dev[pool])[:, 1]
            selected_positions = np.argsort(
                np.abs(probabilities - 0.5)
            )[:query_count]
        else:
            selected_positions = query_rng.choice(
                len(pool),
                size=query_count,
                replace=False,
            )

        newly_labelled = pool[selected_positions]
        labelled = np.concatenate([labelled, newly_labelled])
        pool = np.delete(pool, selected_positions)

    final_model = make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=1200, random_state=77),
    )
    final_model.fit(X_dev[labelled], y_dev[labelled])

    score = balanced_accuracy_score(
        y_test,
        final_model.predict(X_test),
    )
    return score, len(labelled)

active_result = run_query_strategy(True, 405)
random_results = [
    run_query_strategy(False, seed)
    for seed in range(500, 505)
]

random_mean = np.mean([result[0] for result in random_results])
random_std = np.std([result[0] for result in random_results])

print("Active learning score:", round(active_result[0], 3))
print("Active learning label count:", active_result[1])
print("Random sampling mean score:", round(random_mean, 3))
print("Random sampling score standard deviation:", round(random_std, 3))
print("Random sampling label count:", random_results[0][1])
~~~

With the fixed seed and scikit-learn 1.8.0, uncertainty sampling reaches balanced accuracy of about 0.845 using 380 labels. Five random-sampling runs average about 0.841, with a standard deviation of about 0.003, using the same label budget.

The difference is small. This is important: active learning should not be assumed to win. Its value depends on the dataset, query rule, annotation quality and cost of the labelling process.

## A human label is not always correct

Human reviewers can disagree, make mistakes or lack enough context. Record the label source, reviewer, date, confidence and adjudication status where appropriate. For subjective categories, define a clear annotation guide and measure agreement.

Do not silently replace a disputed label with the model's preferred answer. The model's output is what is being checked, not the source of ground truth.

## Common mistakes

- **Assuming uncertainty sampling is always better.** Compare it with random selection.
- **Querying only ambiguous examples.** The pool can contain noise and difficult edge cases.
- **Using test examples as query candidates.** The final test set must remain untouched.
- **Ignoring label quality.** The active learner can efficiently collect inconsistent labels.
- **Ignoring repeated or near-duplicate queries.** Track diversity and entity coverage.
- **Reporting model accuracy without label cost.** The purpose is to use the annotation budget intelligently.

## Practical exercise

A team can label only 300 customer-support messages.

1. Keep a random sample for the final evaluation.
2. Start with 40 labelled training messages.
3. Compare random sampling with uncertainty sampling.
4. Request labels in batches of 20.
5. Measure performance after each batch.
6. Record annotation time and reviewer disagreement.
7. Decide whether active learning provides enough benefit to justify its complexity.

### Answer guidance

Use identical initial labelled examples and identical total labelling budgets. The final test set must not be queried. Plot performance against the cumulative number of labels, not only against the final score. Record the annotation time and quality because a small score gain may not justify a more complex workflow.

## Summary

Active learning selects which unlabelled examples should be labelled next. Uncertainty sampling is a simple and useful starting point, but it is not guaranteed to outperform random sampling. A fair comparison uses the same initial set, label budget and untouched test set. Human annotation quality and cost are part of the evaluation.

## Key terminology

| Term | Meaning |
|---|---|
| Active learning | A learning process that selects examples to receive new labels. |
| Query strategy | The rule used to choose which examples should be labelled next. |
| Uncertainty sampling | Selecting examples for which the current model is least confident. |
| Label budget | The number of examples or amount of time available for annotation. |
| Query pool | The collection of unlabelled examples available for selection. |
| Annotation agreement | The degree to which reviewers assign consistent labels. |

## Knowledge check

1. What makes active learning different from ordinary supervised learning?
2. What does uncertainty sampling choose?
3. Why should random sampling be included as a comparison?
4. Why must the final test set remain outside the query pool?
5. What should be recorded about human labels?

### Answers

1. The model helps choose which examples receive labels.
2. Examples with uncertain predictions according to the query rule.
3. It shows whether the active strategy adds value over a simple alternative.
4. Querying it would use test information during development.
5. Label source, reviewer, time, confidence, disagreement and adjudication where relevant.

## Further reading

- [Scikit-learn: Active learning-related model selection tools](https://scikit-learn.org/stable/model_selection.html)
- [ modAL: Active learning framework](https://modal-python.readthedocs.io/)
