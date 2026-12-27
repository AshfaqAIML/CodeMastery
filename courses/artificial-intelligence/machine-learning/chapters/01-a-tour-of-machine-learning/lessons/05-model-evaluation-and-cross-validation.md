---
lesson_id: MACHINE-LEARNING-CH01-L05
title: "Model Evaluation and Cross-Validation"
chapter_id: MACHINE-LEARNING-CH01
course_id: MACHINE-LEARNING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 5
tags: "evaluation,cross-validation,metrics,leakage"
original_slug: "model-evaluation"
---

**Summary.** How to know if your model actually works.
**Prerequisites.** None recorded.

---

# Model Evaluation

A model that performs well on training data might be useless. Proper evaluation tells you whether your model **generalises**.

## Train / Validation / Test

- **Train** — fit the model.
- **Validation** — tune hyperparameters.
- **Test** — used ONCE at the end to estimate real-world performance.

Never touch the test set during tuning.

## Cross-Validation

k-fold cross-validation splits the data into k folds, trains on k-1, validates on the remaining fold, and repeats.

```python
from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X, y, cv=5, scoring="f1")
print(scores.mean(), scores.std())
```

Gives a more robust estimate than a single split.

## Common Pitfalls

- **Data leakage** — scaling on the whole dataset before splitting leaks test statistics into training. Always fit preprocessors on training data only (use `Pipeline`).
- **Imbalanced data** — accuracy is misleading. Use stratified splits and proper metrics.
- **Overfitting to validation** — if you try many hyperparameter combos, your best validation score is optimistically biased. Hold out a final test set.

## Metrics Cheat Sheet

| Problem        | Metric                    |
|----------------|---------------------------|
| Regression     | MSE, RMSE, MAE, R²         |
| Binary class   | precision, recall, F1, AUC |
| Multiclass     | macro/micro F1, confusion  |
| Imbalanced     | PR-AUC, F1, balanced acc.  |

## Key Takeaways

- Always keep a held-out test set.
- Use cross-validation for robust estimates.
- Pick metrics that match the business goal, not just accuracy.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
