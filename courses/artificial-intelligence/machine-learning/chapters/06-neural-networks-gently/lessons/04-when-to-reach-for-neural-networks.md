---
lesson_id: MACHINE-LEARNING-CH06-L04
title: "When to Reach for Neural Networks"
chapter_id: MACHINE-LEARNING-CH06
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 4
tags: "neural-networks,deep-learning,model-selection,tabular-data,baseline,trade-offs"
---

# When to Reach for Neural Networks

## Why this matters

A delivery company could buy a large truck for every job. But a large truck is not the best tool for delivering one letter. A bicycle or small van may be cheaper, faster and easier to maintain.

Choosing a machine-learning model is similar. Neural networks can learn complex patterns, but they are not automatically the best choice. A smaller model may solve the task more reliably, require less data and be easier to explain.

This lesson gives you a practical way to decide when a neural network is worth testing, when a classical model is a better starting point, and how to compare them fairly.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what deep learning means in relation to neural networks.
- Identify problem types where neural networks are especially useful.
- Recognise cases where classical models are strong starting points.
- Compare models using the same task, data split and metric.
- Include compute, data requirements, latency, interpretability and maintenance in a model decision.
- Explain why a neural network should be compared with a meaningful baseline.
- Create a simple model-selection report that explains the evidence behind a choice.

## Prerequisites

You should understand neurons, layers, activation functions and the training process from the first three lessons. Chapter 5 introduced fair evaluation, cross-validation and data leakage.

## Neural networks and deep learning

A neural network is a model built from connected layers of numerical calculations. **Deep learning** usually refers to neural networks with multiple layers that learn useful representations from data.

A network can be small, such as the two-moons model from the previous lesson. A deep-learning system can be much larger and may contain many layers, millions of parameters or specialised components for images, text, speech and other complex inputs.

There is no single number of layers that turns every neural network into deep learning in every context. The important difference in this course is practical: deep-learning models use layered representations to learn patterns from complex data.

## Where neural networks are often useful

Neural networks are worth considering when the input contains complex patterns that are difficult to describe with a small set of hand-designed features.

Examples include:

- **Images:** recognising objects, classifying medical images or locating items in photographs.
- **Text:** classifying documents, translating languages, answering questions or extracting information.
- **Audio:** speech recognition, speaker-related tasks and sound classification.
- **Video and sequences:** recognising actions or patterns across time.
- **Complex interactions:** learning combinations of many inputs where the useful pattern is not easily captured by a simple formula.

These are not automatic guarantees. A small image dataset may not support a large network trained from scratch. Transfer learning, careful validation and suitable hardware may be needed.

## When classical models may be the better starting point

Classical machine-learning models are often excellent starting points for **tabular data**: rows and columns such as age, price, order count, distance and account status.

Possible starting models include:

- Logistic regression for a simple, interpretable classification baseline.
- Linear regression for a numerical target with an approximately linear relationship.
- Decision trees for rule-like splits.
- Random forests for flexible non-linear patterns in structured data.
- Gradient-boosted trees for strong tabular predictive performance.
- Nearest-neighbour methods for examples where similarity is meaningful.

The best choice depends on the dataset and task. A neural network can work well on tabular data, but it should earn its place through fair evaluation rather than being selected because it sounds advanced.

## A practical decision checklist

Before choosing a neural network, answer the following questions.

### What kind of data do you have?

A table with a few hundred rows is very different from a large collection of images or text documents. The structure and size of the data strongly influence the available modelling choices.

### How many labelled examples are available?

Neural networks have many adjustable parameters. Complex models may need more examples to learn useful patterns without memorising the training set. Transfer learning can reduce the amount of data needed for some image and language tasks, but it does not remove the need for validation.

### Is there a strong simple baseline?

Train a simple model first. If logistic regression or a tree already solves the business problem, a neural network may add cost without adding value.

### What does an error cost?

A model with slightly higher average accuracy may still be unsuitable if it makes a more expensive type of mistake. Choose metrics and thresholds that match the task.

### What resources are available?

Think about memory, CPU or GPU availability, training time, prediction speed, energy use and deployment restrictions. A large model that cannot run within the production system's limits is not a practical solution.

### Does the decision need to be explained?

A small tree or a linear model may be easier to inspect than a large network. Explanation requirements vary across industries and applications. Neural-network explanations can be useful, but they do not make every decision transparent or prove that a model is fair.

### Can the model be maintained?

Production systems need monitoring, retraining plans, versioning, rollback procedures and clear ownership. A model that is difficult to reproduce or monitor may create more operational risk than its score justifies.

## Compare a baseline, classical models and a neural network

The code below creates a synthetic tabular classification dataset. It compares:

- A majority-class baseline.
- Logistic regression.
- A random forest.
- A small multilayer perceptron.

All candidates use the same fitting and validation examples. The highest validation F1 score selects the example model. It is then refitted on all development data and evaluated once on the final test set.

F1 is used here only as an illustration. In a real project, the metric should be chosen to match the prediction question, positive class and costs of false positives and false negatives.

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=1200,
    n_features=12,
    n_informative=6,
    n_redundant=2,
    n_classes=2,
    weights=[0.65, 0.35],
    class_sep=0.9,
    flip_y=0.03,
    random_state=21,
)

# 20% is reserved for the final test.
X_development, X_test, y_development, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42,
)

# The remaining development data is split into fit and validation sets.
X_fit, X_validation, y_fit, y_validation = train_test_split(
    X_development,
    y_development,
    test_size=0.25,
    stratify=y_development,
    random_state=42,
)

candidates = {
    "majority_baseline": DummyClassifier(
        strategy="most_frequent"
    ),
    "logistic_regression": Pipeline(
        steps=[
            ("scale", StandardScaler()),
            ("model", LogisticRegression(max_iter=1000)),
        ]
    ),
    "random_forest": RandomForestClassifier(
        n_estimators=200,
        min_samples_leaf=2,
        random_state=42,
    ),
    "neural_network": Pipeline(
        steps=[
            ("scale", StandardScaler()),
            ("model", MLPClassifier(
                hidden_layer_sizes=(24, 12),
                activation="relu",
                max_iter=1000,
                random_state=42,
            )),
        ]
    ),
}

validation_results = {}

for name, model in candidates.items():
    model.fit(X_fit, y_fit)

    validation_probabilities = model.predict_proba(
        X_validation
    )[:, 1]
    validation_predictions = (
        validation_probabilities >= 0.50
    ).astype(int)

    f1 = f1_score(
        y_validation,
        validation_predictions,
        zero_division=0,
    )
    auc = roc_auc_score(
        y_validation,
        validation_probabilities,
    )

    validation_results[name] = {
        "f1": f1,
        "roc_auc": auc,
    }

    print(
        f"{name:22s} "
        f"F1={f1:.3f} "
        f"ROC AUC={auc:.3f}"
    )

# The example chooses using validation F1 only.
selected_name = max(
    validation_results,
    key=lambda name: validation_results[name]["f1"],
)
selected_model = candidates[selected_name]

# Refit the selected model on all development examples.
X_full_development = np.vstack([X_fit, X_validation])
y_full_development = np.concatenate([y_fit, y_validation])
selected_model.fit(X_full_development, y_full_development)

# Evaluate the chosen model once on the final test set.
test_probabilities = selected_model.predict_proba(X_test)[:, 1]
test_predictions = (test_probabilities >= 0.50).astype(int)

print("\nSelected model:", selected_name)
print(f"Final test accuracy: {accuracy_score(y_test, test_predictions):.3f}")
print(f"Final test F1:       {f1_score(y_test, test_predictions):.3f}")
print(f"Final test ROC AUC:  {roc_auc_score(y_test, test_probabilities):.3f}")
```

With scikit-learn 1.8.0 and the fixed random seeds, the validation results in this example selected the neural network using F1. The synthetic dataset contains non-linear patterns that this small multilayer perceptron learned well. The final test accuracy of the selected model was about 0.879 and its test F1 was about 0.820. Exact results may change across software versions.

This is not proof that neural networks are always better than classical models. It demonstrates why the model should be selected using evidence from the task and data. In this code, the scaler is fitted on the fitting portion only, and the separate validation set selects the candidate model.

## What should the report include?

A useful model-selection note should state:

- The prediction question and the intended time of prediction.
- The dataset size, feature types and positive-class proportion.
- The baseline and candidate models tested.
- The fitting, validation and final test strategy.
- The metric used to select the model and why it matches the task.
- The selected model's final test result.
- The cost of prediction, maintenance, latency and explanation requirements.
- Known limitations and the next experiment.

Do not write "neural networks are best" because one model achieved a larger score in one experiment. Record the conditions and the evidence.

## A simple decision guide

![A practical decision guide starts with a baseline, considers the data type and compares classical and neural models using validation evidence and deployment constraints.](./04-when-to-use-neural-networks.svg)

| Situation | Reasonable first approach |
|---|---|
| Small structured table | Start with a baseline, logistic/linear model and tree-based model. |
| Large structured table with complex interactions | Compare tree ensembles and neural networks fairly. |
| Large image collection | Consider a pretrained vision model or a suitable convolutional/vision architecture. |
| Large text corpus | Consider pretrained language representations or a language model suited to the task. |
| Very limited labelled data | Start simple; consider transfer learning only when appropriate. |
| Strict low-latency or low-memory system | Prefer models that meet the measured deployment limits. |
| Strong explanation requirement | Begin with simpler interpretable models and document the limits of any explanation method. |

This table is a starting guide, not a rulebook. The best model depends on the task, the data, the operational limits and the evidence from evaluation.

## Common mistakes

- **Choosing neural networks because they are fashionable.** A model must solve the task better or meet another important requirement.
- **Skipping the baseline.** Without a baseline, it is difficult to know whether complexity adds value.
- **Assuming tabular data always needs deep learning.** Classical models are often strong and easier to deploy.
- **Assuming more data guarantees success.** Data quality, labels, coverage and evaluation design still matter.
- **Ignoring inference costs.** Prediction-time latency and memory can be as important as training time.
- **Comparing models on different splits.** A fair comparison uses the same data partitions and metrics.
- **Choosing from test scores repeatedly.** Use validation for model selection and the test set once at the end.
- **Treating accuracy as the only requirement.** Include class-specific errors, calibration, robustness and business costs where relevant.

## Practical exercise

A small company wants to predict which customers may cancel a subscription. It has 2,000 rows of structured account data, such as plan type, monthly usage, number of support requests and account age.

1. Choose two simple baselines or classical models to try first.
2. Explain what evidence would persuade you to test a neural network.
3. Name two risks of using a complex neural network with this dataset.
4. Choose a metric and explain why it fits the business problem.
5. Describe how you would keep a final test set separate from model selection.
6. List two deployment constraints that should influence the final model choice.

### Answer guidance

A majority-class baseline and logistic regression or a tree-based model are reasonable starting points. A neural network could be worth testing if the available data and interactions justify the added complexity and it improves a fair validation comparison. Risks include overfitting, tuning cost, less transparent predictions and extra deployment needs. The appropriate metric depends on whether missed cancellations or false alerts are more expensive. Use the same development split for candidates and keep the final test set untouched until the model is selected.

## Summary

Neural networks are useful tools, not default answers. They can be especially valuable for complex inputs such as images, text, audio and sequences, but classical models remain strong choices for many structured datasets. A good decision considers data quantity and quality, baseline performance, error costs, compute, latency, interpretability and maintenance. Compare candidates fairly, choose with validation data and use the final test set only after the decision is complete.

## Key terminology

| Term | Meaning |
|---|---|
| Deep learning | Machine learning based on neural networks with multiple learned layers. |
| Tabular data | Data organised into rows and columns. |
| Baseline | A simple reference model used to judge whether a complex model adds value. |
| Transfer learning | Reusing a model trained on one task or dataset as a starting point for another. |
| Inference | Using a trained model to produce predictions. |
| Latency | The time taken to return a prediction. |
| Interpretability | How easily a person can understand a model's behaviour. |
| Deployment | Making a model available in the system where it will be used. |

## Knowledge assessment

1. What is the relationship between neural networks and deep learning?
2. Why can a classical model be a better first choice for a small tabular dataset?
3. Name two data types where neural networks are often useful.
4. What is a baseline, and why should you use one?
5. Why must competing models use the same validation examples?
6. What should determine the metric used to choose a model?
7. Name three operational factors that can matter beyond predictive score.
8. Why is one high test score not enough to prove that a model family is always better?

## Further reading

- Scikit-learn, [Neural network models (supervised)](https://scikit-learn.org/stable/modules/neural_networks_supervised.html).
- Scikit-learn, [MLPClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html).
- Scikit-learn, [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html).
- Scikit-learn, [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
