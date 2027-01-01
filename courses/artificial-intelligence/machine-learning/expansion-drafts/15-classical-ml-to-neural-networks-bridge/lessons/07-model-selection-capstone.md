---
lesson_id: MACHINE-LEARNING-EXP15-L07
title: "Capstone: Choose, Compare and Justify a Model"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 70
order: 7
tags: "model-selection,capstone,classical-ml,neural-network,experiment-report"
---

# Capstone: Choose, Compare and Justify a Model

## Why this matters

A model-selection decision should be more than “the neural network scored highest” or “the tree was faster”. A sound decision explains the task, the data, the candidate models, the experiment design and the practical costs. It also records what remains uncertain.

This capstone turns the previous lessons into a small, reproducible experiment. The dataset is synthetic so that the exercise can run quickly. Your report should focus on the process and on defending a choice with evidence.

## Learning objectives

- Define the prediction target and data constraints.
- Compare linear, feature-engineered, tree-based and neural candidates.
- Separate training, validation and final test data.
- Select a candidate using development evidence.
- Evaluate the selected procedure once on an untouched test set.
- Write a concise model-selection memo with limitations.

## Prerequisites

Complete Lessons 1–6. You should be able to use scikit-learn pipelines, train/test splits and classification metrics.

## The decision workflow

The capstone has five stages:

1. Define the task and the data available at prediction time.
2. Create development, validation and final test sets.
3. Fit candidate models and compare them on validation evidence.
4. Select one procedure using a declared metric and resource constraints.
5. Evaluate the selected procedure on the untouched test set and write a decision memo.

![A model is selected using development evidence before the final test set is evaluated.](./07-model-selection-workflow.svg)

## Build a controlled comparison

The example uses a curved classification problem. It compares a linear model, a polynomial feature map plus a linear predictor, a tree-boosting model and a neural network. Model choice is based on validation average precision. The final test set is evaluated only after the winner is selected.

```bash
python -m pip install numpy scikit-learn joblib
```

```python
from sklearn.datasets import make_moons
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

X, y = make_moons(
    n_samples=2400,
    noise=0.24,
    random_state=71,
)

# First hold out 40% for validation and final testing.
X_train, X_holdout, y_train, y_holdout = train_test_split(
    X,
    y,
    test_size=0.40,
    stratify=y,
    random_state=42,
)

# Split the holdout evenly into validation and final test.
X_validation, X_test, y_validation, y_test = train_test_split(
    X_holdout,
    y_holdout,
    test_size=0.50,
    stratify=y_holdout,
    random_state=43,
)

candidates = {
    "linear": make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
    "polynomial logistic": make_pipeline(
        PolynomialFeatures(
            degree=2,
            include_bias=False,
        ),
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
    "tree boosting": HistGradientBoostingClassifier(
        max_iter=120,
        l2_regularization=1.0,
        random_state=42,
    ),
    "neural network": make_pipeline(
        StandardScaler(),
        MLPClassifier(
            hidden_layer_sizes=(48, 24),
            alpha=0.001,
            max_iter=400,
            early_stopping=True,
            random_state=42,
        ),
    ),
}

validation_scores = {}
fitted_models = {}

for name, model in candidates.items():
    model.fit(X_train, y_train)
    probabilities = model.predict_proba(X_validation)[:, 1]
    score = average_precision_score(y_validation, probabilities)
    validation_scores[name] = score
    fitted_models[name] = model
    print(f"{name:22s} validation AP: {score:.3f}")

# Select using validation data only.
selected_name = max(validation_scores, key=validation_scores.get)
selected_model = fitted_models[selected_name]

# The test set is used once, after candidate selection.
test_probabilities = selected_model.predict_proba(X_test)[:, 1]
test_predictions = (test_probabilities >= 0.5).astype(int)

print("\nSelected model:", selected_name)
print(
    "Final test average precision:",
    round(average_precision_score(y_test, test_probabilities), 3),
)
print(
    "Final test balanced accuracy:",
    round(balanced_accuracy_score(y_test, test_predictions), 3),
)
```

With scikit-learn 1.8.0 and the fixed seed, tree boosting has the highest validation average precision (about 0.990). The exact final test score is calculated by the script. Do not change the candidate or tune the threshold after looking at that test result.

The example does not include a hyperparameter search. A larger project should define a search budget and use development cross-validation, then preserve the final test set for one final report.

## The model-selection memo

A useful memo contains:

| Section | Questions to answer |
|---|---|
| Problem definition | What is predicted, for whom and at what time? |
| Data | How many examples and features? Which data quality limitations exist? |
| Candidate models | Why were these families selected? |
| Representation | Which features or embeddings are used? |
| Experiment | What splits, metrics, tuning budget and random seeds were used? |
| Results | What happened on validation and final test data? |
| Resources | What are fit time, prediction latency, memory and deployment requirements? |
| Decision | Which model is selected, and what evidence supports the choice? |
| Limitations | What data, subgroup, drift or generalisation risks remain? |
| Next experiment | What is the highest-value follow-up test? |

![A model-selection memo joins predictive evidence, resource costs, assumptions and limitations.](./07-model-evidence-report.svg)

## A decision should be conditional

Suppose a neural model improves average precision slightly, but it requires a GPU, has a much longer retraining cycle and is harder to explain. A tree model may be the better choice for a small team. In another project, a pretrained vision encoder may provide a large improvement over handcrafted image features and justify the extra complexity.

State the conditions under which your decision is valid. A model selection is a conclusion about a defined dataset, prediction process, metric and set of constraints, not a universal ranking of algorithms.

## Common mistakes

- **Selecting by final test score.** Select on validation evidence first.
- **Trying many models and reporting only the winner.** Preserve the full candidate comparison.
- **Ignoring how the input is represented.** Model performance depends on the feature design.
- **Using a metric with no connection to the task.** Explain what the metric rewards.
- **Ignoring model costs.** Include latency, compute and maintenance.
- **Treating a synthetic result as a production claim.** Validate on representative real data before deployment.

## Practical exercise

Repeat the capstone on a real, non-sensitive dataset or on a dataset approved for your learning environment.

1. Write the problem definition.
2. State which information is available at prediction time.
3. Choose at least three candidate families.
4. Build preprocessing pipelines.
5. Keep a validation set and a final test set separate.
6. Compare predictive quality and resource costs.
7. Write the model-selection memo.
8. State one result that would cause you to change your decision.

### Answer guidance

The memo should identify the data and target, justify the candidates, document the split and metrics, and compare practical costs. It should report the validation-based selection separately from the final test result. It should state limitations rather than presenting the selected model as universally best.

## Summary

The bridge from classical machine learning to neural networks is a model-selection problem. Representations, inductive bias, data size, training resources and evaluation design all influence the choice. A defensible decision compares credible candidates under a controlled procedure and explains the practical conditions that make the choice appropriate.

## Key terminology

| Term | Meaning |
|---|---|
| Candidate | A model or complete pipeline being considered. |
| Validation selection | Choosing a candidate using development data separate from the final test set. |
| Final test | Held-out data used for a final evaluation after selection. |
| Model-selection memo | A short report explaining the decision and its evidence. |
| Operational constraint | A practical limit such as latency, cost, memory, privacy or maintenance. |
| Follow-up experiment | A planned test designed to reduce an important uncertainty. |

## Knowledge check

1. Why are validation and final test data separated?
2. Which metric determines the candidate in the example?
3. Why should all candidate results be retained?
4. What belongs in a model-selection memo?
5. Can a slightly less accurate model be the better engineering choice?

### Answers

1. Validation supports selection; the final test estimates performance after selection.
2. Average precision on the validation set.
3. It prevents selective reporting and shows the trade-offs among models.
4. Problem, data, candidates, representation, protocol, results, costs, decision and limitations.
5. Yes, when it better meets reliability, latency, privacy, interpretability or maintenance requirements.

## Further reading

- [Scikit-learn: Model selection and evaluation](https://scikit-learn.org/stable/model_selection.html)
- [PyTorch: Learn the Basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
- [An Introduction to Statistical Learning](https://www.statlearning.com/)
