---
lesson_id: MACHINE-LEARNING-CH09-L02
title: "Debugging a Model That Won't Learn"
chapter_id: MACHINE-LEARNING-CH09
course_id: MACHINE-LEARNING
status: completed
order: 2
---

# Debugging a Model That Won't Learn

## Lesson Overview

You fit a model, but its score barely improves. Perhaps its loss becomes unstable, or its training result is good while its validation result is poor. It is tempting to change algorithms immediately, but that can hide a simple mistake.

**Debugging** means finding and correcting the cause of a problem through careful tests. Think of a mechanic checking fuel, battery and tyres before replacing the engine. In machine learning, check the data and objective before changing the model.

## Learning Objectives

By the end of this lesson, you should be able to:

- Follow a repeatable checklist when a model appears not to learn.
- Distinguish data problems from optimisation problems.
- Interpret training and validation behaviour.
- Recognise symptoms of a learning rate that is too high or too low.
- Check model capacity, feature scale and label quality.
- Use small sanity tests before running expensive experiments.

## Begin with the Simplest Checks

Do not start by changing ten hyperparameters. Check the foundations first.

### Check the Data and Labels

Ask:

- Are the feature rows and target values aligned?
- Are there missing values, infinite values or unexpected text?
- Are the target labels what you think they are?
- Are the classes represented in both training and validation data?
- Are the features available at prediction time?
- Did preprocessing happen inside the training workflow?

Print the dataset shape and class counts. Inspect a few rows. Check target values and data types. A model cannot learn a meaningful relationship if the labels are shifted by one row or the target column is accidentally included in the inputs.

### Check the Objective

A **loss function** is a numerical measure of how wrong a model's predictions are during training. It acts like a score that training tries to reduce.

Confirm that the loss matches the task. A classification problem needs a classification objective; a numerical prediction problem needs a regression objective. Also confirm that the positive class and label encoding are correct.

### Establish the Baseline

Use a simple baseline before diagnosing a candidate. If the candidate does not improve on the baseline, determine whether the data contains a learnable signal and whether the model is being trained correctly.

## Use Training and Validation Behaviour

Training performance describes examples used to fit a model. Validation performance describes separate examples used during development to estimate how well the model handles unfamiliar data.

The difference between them is a valuable clue.

| Training result | Validation result | Possible explanation | First response |
|---|---|---|---|
| Poor | Poor | Underfitting, weak features, data error or optimisation problem | Check data, loss, scale and model capacity |
| Strong | Poor | Overfitting, leakage or a split mismatch | Inspect split, leakage, regularisation and data size |
| Strong | Strong | Model may be learning a useful pattern | Compare with baseline and inspect errors |
| Unstable across runs | Unstable across runs | Small data, random variation, unstable optimisation or a flawed split | Fix seeds for diagnosis, inspect folds and data size |

These patterns are clues, not proof. For example, a training and validation score that are both poor may come from incorrect labels rather than an underpowered model.

![Training and validation patterns as clues for diagnosing a model](./02-training-validation-diagnostics.svg)

## Understand the Learning Rate

The **learning rate** controls how large a step an optimisation algorithm takes while adjusting model parameters. Imagine walking down a hill toward the lowest point. Very small steps take a long time; huge steps can jump past the bottom and move further away.

For a simple one-parameter illustration, suppose the loss is:

\[
L(w) = (w - 3)^2
\]

The minimum is at \(w=3\). The gradient is \(2(w-3)\), so one update is:

\[
w_{\text{new}} = w_{\text{old}} - \eta \, 2(w_{\text{old}}-3)
\]

where \(\eta\) is the learning rate.

Try two learning rates:

~~~python
target = 3.0

for learning_rate in [0.1, 1.1]:
    weight = 0.0
    losses = []

    for step in range(8):
        loss = (weight - target) ** 2
        gradient = 2 * (weight - target)
        weight = weight - learning_rate * gradient
        losses.append(round(loss, 4))

    print("Learning rate:", learning_rate)
    print("Loss values:", losses)
    print("Final weight:", round(weight, 4))
~~~

With the smaller learning rate, the updates move toward the minimum. The large rate crosses it repeatedly and the error grows. This is a simplified example, but it explains why a learning rate should be tested rather than guessed.

Common symptoms:

- **Too high:** loss may jump around, become very large or fail to settle.
- **Too low:** loss decreases very slowly and training may stop before useful progress.
- **Reasonable:** loss decreases and then levels off, while validation performance remains useful.

The best rate depends on the model, data scale, optimiser and problem. There is no single correct learning rate for every task.

## Check Feature Scale and Model Capacity

Features may use very different units. One column might be measured in kilometres and another in thousands of rupees. Some algorithms are sensitive to these differences. Scaling can make optimisation easier and is often important for linear models with regularisation, nearest neighbours and neural networks.

**Model capacity** describes how complex a pattern a model can represent. A model with too little capacity may not capture the important relationship. A model with too much flexibility may memorise training examples instead of learning a pattern that generalises.

When training performance is poor, try a model with enough capacity after confirming the data and training process. When training performance is excellent but validation performance is poor, consider simpler models, stronger regularisation, more representative data or fewer unreliable features.

## A Small Model-Debugging Example

The following code trains a small neural network on a two-moons dataset. A **neural network** is a model made of connected calculation units that learn useful patterns by adjusting weights. The example uses a scaler inside a pipeline and keeps the test set separate.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.datasets import make_moons
from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_moons(
    n_samples=900,
    noise=0.25,
    random_state=42
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

print("Training shape:", X_train.shape)
print("Training class counts:", np.bincount(y_train))

baseline = DummyClassifier(strategy="most_frequent")
baseline.fit(X_train, y_train)
print("Baseline training accuracy:", baseline.score(X_train, y_train))
print("Baseline test accuracy:", baseline.score(X_test, y_test))

model = make_pipeline(
    StandardScaler(),
    MLPClassifier(
        hidden_layer_sizes=(32,),
        learning_rate_init=0.001,
        max_iter=500,
        early_stopping=True,
        validation_fraction=0.15,
        n_iter_no_change=20,
        random_state=42
    )
)

model.fit(X_train, y_train)

train_predictions = model.predict(X_train)
test_predictions = model.predict(X_test)

print(
    "Model training accuracy:",
    round(accuracy_score(y_train, train_predictions), 3)
)
print(
    "Model test accuracy:",
    round(accuracy_score(y_test, test_predictions), 3)
)

network = model.named_steps["mlpclassifier"]
print("Training iterations:", network.n_iter_)
print("Final training loss:", round(network.loss_, 4))
print("Last recorded losses:", np.round(network.loss_curve_[-5:], 4))
~~~

The training accuracy, test accuracy and loss curve are clues. Do not declare success using training accuracy alone. If the loss has not settled, inspect the iteration limit and learning rate. If training is strong but test performance is weak, investigate overfitting and the split. If both scores are poor, return to the data, labels, features and baseline.

The test set above is used only for the final illustration. During a real debugging cycle, use training and validation data to decide what to change; reserve the final test set until the development process is complete.

## A Practical Debugging Sequence

Use this sequence rather than changing everything at once:

1. **Verify inputs:** Shapes, data types, missing values, infinities, row alignment and target distribution.
2. **Verify the task:** Correct target, label encoding, prediction time and loss function.
3. **Check the split:** No accidental overlap, leakage or inappropriate random split for time or grouped data.
4. **Measure a baseline:** Confirm what a simple method achieves.
5. **Fit a small subset:** As a sanity check, try to make a sufficiently flexible model fit a small training subset. If it cannot, inspect the implementation, labels, objective or optimisation.
6. **Inspect training behaviour:** Loss curve, warnings, iterations and training score.
7. **Compare validation:** Look for underfitting, overfitting or unstable results.
8. **Change one factor:** Test scaling, learning rate, regularisation, model capacity or data size one at a time.
9. **Record the experiment:** Keep the configuration, results and explanation of the change.

A small-subset fit is a diagnostic, not a performance target. A flexible model may memorise a small sample; that only tells you the training path can represent the sample, not that it will generalise.

## Deliberately Broken Situations

### Situation A: The Labels Are Misaligned

A developer sorts the feature table by date but does not apply the same row order to the target. The model now sees the wrong answer for each example.

**Diagnosis:** Check row identifiers and alignment before fitting. A sophisticated model cannot repair incorrect labels.

### Situation B: The Learning Rate Is Too Large

Training loss jumps sharply and may become non-finite.

**Diagnosis:** Check feature scale and reduce the learning rate. Run a controlled experiment and compare the loss curve.

### Situation C: The Model Memorises the Training Data

Training score is very high, but validation score is much lower.

**Diagnosis:** Check leakage first, then investigate model capacity, regularisation, duplicate or related records across splits, and the amount of representative training data.

## Common Mistakes

- **Changing many settings at once:** You lose track of what fixed the issue.
- **Ignoring warnings:** A convergence warning or numerical warning can be an important clue.
- **Using test score to debug repeatedly:** That gradually makes test data part of model selection.
- **Blaming the algorithm first:** Bad labels, leakage or incorrect features are common causes.
- **Reading training accuracy only:** A model can memorise training data and still fail on new examples.
- **Assuming a small training loss guarantees useful predictions:** The validation result and real-world metric still matter.
- **Changing the learning rate without checking scale:** Poorly scaled features can make optimisation harder.

## Practical Exercise

Debug this fictional model:

- Training accuracy: 51%.
- Validation accuracy: 50%.
- Loss stays almost unchanged.
- One input feature ranges from 0 to 1; another ranges from 0 to 500,000.
- The model was trained for only five iterations.

Write a debugging plan in the correct order. Do not change all settings at once.

### Answer Guidance

First verify the labels, feature/target alignment, missing values, data split and loss function. Compare with a baseline. Scale the numerical features using a training-fitted scaler. Increase the training iterations and inspect the loss curve. Then test a small set of learning rates and record each run. Only after these checks should you consider changing model capacity. The stated values are symptoms, not enough evidence to name a single cause.

## Knowledge Check

1. What is debugging in a model-training workflow?
2. What is a loss function?
3. What can poor training and poor validation scores indicate?
4. What can strong training performance and weak validation performance indicate?
5. How does a learning rate affect parameter updates?
6. Why can feature scaling help some models?
7. What does a small-subset fit test reveal?
8. Why should you change one factor at a time?

## Summary

A model that will not learn should be investigated systematically. Check the data and labels, confirm the task and loss, examine the split, establish a baseline, inspect learning curves, and review scaling, learning rate and model capacity. Change one factor at a time and record the result. Debugging is a process of testing explanations, not guessing at hyperparameters.

## Key Terminology

- **Debugging:** Finding and correcting the cause of an error or unexpected behaviour.
- **Loss function:** A numerical measure of prediction error used during model training.
- **Learning rate:** The step size used by an optimisation method when adjusting parameters.
- **Gradient:** A direction and rate of change used to decide how model parameters should be updated.
- **Optimisation:** The process of adjusting parameters to improve an objective such as reducing loss.
- **Model capacity:** How complex a pattern a model can represent.
- **Underfitting:** When a model fails to learn even the important patterns in its training data.
- **Overfitting:** When a model fits training details too closely and performs poorly on new examples.
- **Convergence:** The process of an optimisation method approaching a stable solution.
- **Learning curve:** A plot or record of training behaviour, such as loss or score, over iterations or training-set size.

## Further Reading

- [Scikit-learn: Neural network models](https://scikit-learn.org/stable/modules/neural_networks_supervised.html).
- [Scikit-learn: Learning curves](https://scikit-learn.org/stable/modules/learning_curve.html).
- [Scikit-learn: Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
