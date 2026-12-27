---
lesson_id: MACHINE-LEARNING-CH01-L02
title: "Introduction to Machine Learning"
chapter_id: MACHINE-LEARNING-CH01
course_id: MACHINE-LEARNING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 16
order: 2
tags: "introduction,machine-learning,supervised,workflow"
original_slug: "introduction-to-ml"
---

**Summary.** What ML is, types, and the basic workflow.
**Prerequisites.** None recorded.

---

# Introduction to Machine Learning

Machine Learning (ML) is the field of building systems that improve at a task with experience (data) rather than explicit programming.

## Types of Learning

- **Supervised** — learn from labelled examples (input → output). Predict outputs for new inputs.
- **Unsupervised** — find structure in unlabelled data (clustering, dimensionality reduction).
- **Reinforcement** — learn by interacting with an environment to maximise reward.

## The ML Workflow

1. **Define the problem** — what are you predicting? What is success?
2. **Collect data** — quality data beats clever algorithms.
3. **Clean & prepare** — handle missing values, scale features, encode categoricals.
4. **Split** — train/validation/test sets.
5. **Choose a model** — start simple (linear/logistic regression), then iterate.
6. **Train** — fit the model to training data.
7. **Evaluate** — measure on the validation/test set with the right metric.
8. **Tune** — adjust hyperparameters.
9. **Deploy** — serve predictions; monitor for drift.

## Supervised Learning Examples

| Task                | Algorithm                |
|---------------------|--------------------------|
| Predict house price | Linear regression         |
| Spam classification | Logistic regression, Naive Bayes |
| Image classification | CNN / deep learning       |
| Customer churn      | Random forest, gradient boosting |

## The Bias-Variance Tradeoff

- **Underfitting (high bias)** — model too simple; misses patterns.
- **Overfitting (high variance)** — model too complex; memorises noise.
- The art is finding the sweet spot that generalises.

## Key Takeaways

- ML learns patterns from data instead of explicit rules.
- Always start with a simple baseline.
- Generalisation (good test performance) is the goal — not memorising training data.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
