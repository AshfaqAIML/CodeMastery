---
lesson_id: MACHINE-LEARNING-CH01-L04
title: "Classification"
chapter_id: MACHINE-LEARNING-CH01
course_id: MACHINE-LEARNING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 20
order: 4
tags: "classification,logistic,precision,recall,f1"
original_slug: "classification"
---

**Summary.** Logistic regression and decision boundaries.
**Prerequisites.** None recorded.

---

# Classification

Classification predicts a **discrete label** (e.g., spam vs not-spam) rather than a continuous value.

## Logistic Regression

Despite the name, logistic regression is a **classification** model. It outputs a probability via the sigmoid function:

```
p = 1 / (1 + e^(-z))    where z = w·x + b
```

Predict class 1 if p ≥ 0.5 (or another threshold).

```python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```

## Evaluation Metrics

| Metric     | Meaning |
|------------|---------|
| Accuracy   | Fraction correct. Misleading on imbalanced data. |
| Precision  | Of predicted positives, how many are true. TP / (TP + FP) |
| Recall     | Of actual positives, how many we caught. TP / (TP + FN) |
| F1         | Harmonic mean of precision and recall. |
| ROC-AUC    | Area under ROC curve; measures ranking quality. |

## Confusion Matrix

```
              Predicted
              Pos    Neg
Actual Pos   TP     FN
       Neg   FP     TN
```

## Class Imbalance

If 99% of samples are negative, accuracy is misleading. Use precision/recall/F1 or resample (oversample minority, undersample majority, SMOTE).

## Other Classifiers

- **k-Nearest Neighbors** — lazy, simple, sensitive to scale.
- **Decision Tree** — interpretable, prone to overfitting.
- **Random Forest** — ensemble of trees, robust.
- **Gradient Boosting (XGBoost, LightGBM)** — state-of-the-art on tabular data.

## Key Takeaways

- Logistic regression outputs probabilities via sigmoid.
- Choose metrics based on the problem — accuracy alone is often wrong.
- For tabular data, gradient boosting usually wins.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
