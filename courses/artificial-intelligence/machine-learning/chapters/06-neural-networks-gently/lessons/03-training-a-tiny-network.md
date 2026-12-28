---
lesson_id: MACHINE-LEARNING-CH06-L03
title: "Training a Tiny Network"
chapter_id: MACHINE-LEARNING-CH06
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 55
order: 3
tags: "neural-networks,training,gradient-descent,backpropagation,loss,learning-curve,mlpclassifier"
---

# Training a Tiny Network

## Why this matters

A learner may understand what a calculator does, but that does not mean the calculator knows which numbers to use. A neural network starts with weights and biases that are not yet useful. Training is the process of adjusting those values so the network's answers become closer to the training examples.

Imagine walking downhill in fog. You cannot see the entire landscape, but you can feel which direction slopes downward at your feet. You take a small step, check the new height and repeat. **Gradient descent** uses a related idea: it changes the model's parameters in a direction expected to reduce its error.

This lesson joins the pieces together: make a prediction, calculate how wrong it is, send information backward through the network, update the weights and repeat.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a forward pass, loss function and backward pass.
- Describe gradient descent and the learning rate in everyday language.
- Explain what an epoch and a mini-batch mean.
- Train a small neural network with scikit-learn.
- Use a separate validation set to monitor learning and choose a stopping point.
- Read a training-loss and validation-score curve.
- Evaluate the selected model once on a final test set.
- Recognise warning signs such as unstable learning, underfitting and overfitting.

## Prerequisites

You should understand neurons, weights, biases, hidden layers and activation functions. Chapter 5 introduced why validation data and final test data must remain separate.

## The training cycle

A neural network is trained by repeating a cycle:

1. **Forward pass:** send an example through the network and calculate a prediction.
2. **Loss calculation:** compare the prediction with the correct answer using a loss function.
3. **Backward pass:** calculate how the weights and biases contributed to the error.
4. **Update:** change the weights and biases to try to reduce the loss.
5. Repeat with more examples.

![The training cycle sends data forward to make a prediction, calculates the loss, sends gradients backward and updates the network parameters.](./03-training-cycle.svg)

The network does not normally rewrite its structure at every step. It keeps the architecture and adjusts numerical parameters such as weights and biases.

## What is a loss function?

A **loss function** is a mathematical way to measure how wrong a prediction is. It provides a training signal.

For a simple regression example, suppose a model predicts that a parcel will take 5 hours, while the actual time is 7 hours. The prediction error is -2 hours if we calculate predicted minus actual. A squared-error loss for this example is:

[
(5 - 7)^2 = 4
]

The square removes the negative sign and gives a larger penalty to larger errors.

For classification, a common choice is **cross-entropy loss**. It penalises a model when it gives a low probability to the correct class. You do not need to memorise its full formula at this stage. Remember that the loss function measures how well the model's output agrees with the known labels.

The model's goal during training is to reduce the loss on the examples it is learning from, while still performing well on data it did not train on.

## What is a gradient?

A **gradient** tells the training algorithm how the loss changes when a parameter changes. For a single weight, it indicates whether increasing that weight slightly would increase or decrease the loss, and how strongly.

Think of a hill:

- The loss is the height.
- The weights and biases are the position.
- The gradient points in the direction of steepest increase.
- To reduce loss, gradient descent takes a step in the opposite direction.

The update for one parameter can be written as:

[
w_{	ext{new}} = w_{	ext{old}} - eta 	imes
rac{partial Loss}{partial w}
]

The symbol (eta) is the **learning rate**. The derivative describes how the loss changes with the weight.

A large learning rate takes big steps. This may move quickly at first, but it can overshoot a useful area or make training unstable. A very small learning rate makes tiny steps and may take a long time to learn.

## Backpropagation, gently

**Backpropagation** is the method used to calculate how much each weight and bias contributed to the loss. It works backward from the output layer toward the earlier layers, applying the chain rule from calculus.

You do not need to calculate all those derivatives by hand in this course. The important idea is:

- The forward pass makes the prediction.
- The loss says how wrong it was.
- Backpropagation works out how each parameter affected the loss.
- The optimiser uses those gradients to update the parameters.

Backpropagation calculates the gradients. Gradient descent or another optimiser uses the gradients to update the parameters. They are related, but they are not the same operation.

## Epochs and mini-batches

An **epoch** is one full pass through the training examples.

Many neural networks do not process the entire training set as one giant operation. They use **mini-batches**, which are smaller groups of training examples. Each mini-batch produces a parameter update or contributes to one.

For example, if there are 800 training examples and the batch size is 100, one epoch contains about eight mini-batches.

More epochs give the model more opportunities to learn, but training forever is not a good plan. The model can begin memorising quirks in the training examples and become worse on new data.

## Watch the learning curve

A **learning curve** is a graph that shows how a model's performance or loss changes as training continues.

Common patterns include:

- Training loss falls and validation performance improves: learning is progressing.
- Training loss remains high and validation performance is poor: the model may be too simple, not trained long enough, or poorly configured.
- Training loss keeps falling while validation performance gets worse: the model may be overfitting.
- Neither curve changes much: the learning rate, architecture, data or features may need investigation.

A validation score is not an independent final test result. It is used to monitor training and make development decisions. The final test set must remain untouched until those choices are complete.

## Train a small network on a curved pattern

The code below uses a synthetic dataset called two moons. Each example has two numerical features, and the classes form two curved groups. A single straight decision boundary is not enough to separate the pattern well, making it a useful small demonstration of a hidden layer.

We create three parts:

- A fitting set used to update the network.
- A validation set used to monitor learning and choose the best epoch.
- A final test set used only after training decisions are complete.

The scaler is fitted only on the fitting set. That same scaler transforms the validation and test sets. The network is trained one epoch at a time with `partial_fit`, which lets us record the validation score after each epoch and stop when it stops improving.

Install the packages:

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
from copy import deepcopy

import matplotlib.pyplot as plt
import numpy as np

from sklearn.datasets import make_moons
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler

# Create a curved two-class dataset.
X, y = make_moons(
    n_samples=1200,
    noise=0.24,
    random_state=7,
)

# Keep a final test set out of the training and validation process.
X_development, X_test, y_development, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42,
)

# Split development data into fitting and validation portions.
X_fit, X_validation, y_fit, y_validation = train_test_split(
    X_development,
    y_development,
    test_size=0.20,
    stratify=y_development,
    random_state=43,
)

# Fit scaling values using fitting examples only.
scaler = StandardScaler()
X_fit_scaled = scaler.fit_transform(X_fit)
X_validation_scaled = scaler.transform(X_validation)
X_test_scaled = scaler.transform(X_test)

network = MLPClassifier(
    hidden_layer_sizes=(16, 8),
    activation="relu",
    solver="adam",
    learning_rate_init=0.01,
    alpha=0.0005,
    random_state=42,
)

training_losses = []
validation_scores = []

best_score = -1.0
best_network = None
best_epoch = 0
patience = 25
epochs_without_improvement = 0
maximum_epochs = 300

for epoch in range(1, maximum_epochs + 1):
    if epoch == 1:
        network.partial_fit(
            X_fit_scaled,
            y_fit,
            classes=np.unique(y_fit),
        )
    else:
        network.partial_fit(X_fit_scaled, y_fit)

    training_losses.append(network.loss_)
    validation_accuracy = network.score(
        X_validation_scaled,
        y_validation,
    )
    validation_scores.append(validation_accuracy)

    if validation_accuracy > best_score + 0.0001:
        best_score = validation_accuracy
        best_network = deepcopy(network)
        best_epoch = epoch
        epochs_without_improvement = 0
    else:
        epochs_without_improvement += 1

    if epochs_without_improvement >= patience:
        break

print("Epochs completed:", len(training_losses))
print("Best validation epoch:", best_epoch)
print(f"Best validation accuracy: {best_score:.3f}")

# Plot training loss and validation accuracy.
fig, loss_axis = plt.subplots(figsize=(8, 5))
epochs = np.arange(1, len(training_losses) + 1)

loss_axis.plot(
    epochs,
    training_losses,
    label="Training loss",
)
loss_axis.set_xlabel("Epoch")
loss_axis.set_ylabel("Training loss")

score_axis = loss_axis.twinx()
score_axis.plot(
    epochs,
    validation_scores,
    linestyle="--",
    label="Validation accuracy",
)
score_axis.set_ylabel("Validation accuracy")

loss_lines, loss_labels = loss_axis.get_legend_handles_labels()
score_lines, score_labels = score_axis.get_legend_handles_labels()
loss_axis.legend(
    loss_lines + score_lines,
    loss_labels + score_labels,
    loc="center right",
)
plt.title("Learning a two-moons pattern")
plt.tight_layout()
plt.show()

# Evaluate the chosen network once on the untouched test set.
test_predictions = best_network.predict(X_test_scaled)
test_accuracy = accuracy_score(y_test, test_predictions)

print(f"Final test accuracy: {test_accuracy:.3f}")
print("Test confusion matrix:")
print(confusion_matrix(y_test, test_predictions))

# Draw the learned decision regions.
x_min, x_max = X[:, 0].min() - 0.5, X[:, 0].max() + 0.5
y_min, y_max = X[:, 1].min() - 0.5, X[:, 1].max() + 0.5
xx, yy = np.meshgrid(
    np.linspace(x_min, x_max, 250),
    np.linspace(y_min, y_max, 250),
)

grid = np.c_[xx.ravel(), yy.ravel()]
grid_scaled = scaler.transform(grid)
class_one_scores = best_network.predict_proba(grid_scaled)[:, 1]
regions = class_one_scores.reshape(xx.shape)

plt.figure(figsize=(7, 5))
plt.contourf(
    xx,
    yy,
    regions,
    levels=[0.0, 0.5, 1.0],
    alpha=0.25,
)
plt.scatter(
    X_test[:, 0],
    X_test[:, 1],
    c=y_test,
    edgecolor="black",
    s=22,
)
plt.xlabel("Feature 1")
plt.ylabel("Feature 2")
plt.title("Decision regions on the held-out test examples")
plt.tight_layout()
plt.show()
```

The example uses the validation set to choose the epoch with the best validation accuracy. It then evaluates that selected network once on the final test set. With the fixed settings in scikit-learn 1.8.0, the best validation epoch is around 24 and the final test accuracy is about 0.95. Your numbers may vary slightly with package versions or hardware.

The two plots answer different questions:

- The learning curve shows the training loss and validation accuracy as the network learns.
- The decision-region plot shows which side of the learned boundary the network assigns to each class.

A model can have a low training loss and still perform poorly on new data. That is why the validation and final test results matter.

## What should you notice?

1. The training loss should generally decrease as the model learns.
2. The validation accuracy may rise, flatten or fluctuate rather than improving at every epoch.
3. The best validation epoch may occur before the final epoch.
4. The hidden layers allow the decision boundary to curve around the two groups.
5. The final test score is not used to choose the best epoch.

The results are an illustration, not a promise that every neural network will reach a high score. Different random seeds, datasets, noise levels and network settings can change the result.

## Common mistakes

- **Training and evaluating on the same rows.** The training score does not tell you how the model handles unseen examples.
- **Scaling before splitting.** Fit the scaler using only the fitting data, then reuse it to transform other sets.
- **Choosing the best epoch from the test set.** Use validation data for training decisions and keep test data for the final evaluation.
- **Assuming lower training loss always means a better model.** Watch the validation score too.
- **Using a very large learning rate.** Large steps can cause unstable learning.
- **Using too many epochs.** The model may overfit after its validation performance stops improving.
- **Confusing backpropagation with gradient descent.** Backpropagation calculates gradients; an optimiser uses them to change parameters.
- **Expecting the same exact score everywhere.** Neural-network training can vary with initialisation, data and software environment.

## Practical exercise

Change one setting at a time in the two-moons example:

1. Set `hidden_layer_sizes=(4,)`. Record the best validation accuracy and test accuracy.
2. Set `hidden_layer_sizes=(32, 16)`. Compare the result and training time.
3. Change `learning_rate_init` from 0.01 to 0.001.
4. Change the dataset noise from 0.24 to 0.35.
5. Record how many epochs were used before early stopping.
6. Explain which model appears to underfit, which may overfit, and why a single test result cannot prove one network is universally better.

### Answer guidance

A very small network may not have enough capacity to fit the curved boundary. A larger network can represent a more complicated boundary, but it may also overfit or take longer to train. A smaller learning rate can make progress slower but sometimes steadier. More noise makes the classification task harder. The correct conclusion comes from repeated development experiments and an untouched test set, not from selecting whichever setting happened to produce the largest score once.

## Summary

Training repeatedly makes a prediction, measures the loss, calculates gradients with backpropagation and updates weights using an optimiser. Gradient descent uses the gradient and learning rate to decide how parameters change. Epochs and mini-batches organise the repeated work. A learning curve helps reveal whether training is progressing or overfitting. Validation data helps choose a model or stopping point, while the final test set is reserved for the final evaluation.

## Key terminology

| Term | Meaning |
|---|---|
| Forward pass | Passing inputs through the network to calculate outputs. |
| Loss function | A measure of how wrong a prediction is. |
| Gradient | Information about how the loss changes with a parameter. |
| Gradient descent | An update method that moves parameters in a direction expected to reduce loss. |
| Backpropagation | A method for calculating gradients through the network. |
| Optimiser | The procedure that uses gradients to update parameters. |
| Learning rate | A setting that controls the size of parameter updates. |
| Epoch | One full pass through the fitting examples. |
| Mini-batch | A smaller group of fitting examples processed together. |
| Learning curve | A plot of training or validation behaviour over time. |
| Overfitting | Learning training details that do not generalise to new examples. |
| Early stopping | Stopping training when validation performance no longer improves. |

## Knowledge assessment

1. What happens during the forward pass?
2. What does a loss function measure?
3. What information does a gradient provide?
4. What is the difference between backpropagation and gradient descent?
5. What is an epoch?
6. Why is the learning rate important?
7. How can validation performance reveal overfitting?
8. Why must the final test set remain untouched while selecting the best epoch?

## Further reading

- Scikit-learn, [Neural network models (supervised)](https://scikit-learn.org/stable/modules/neural_networks_supervised.html).
- Scikit-learn, [MLPClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html).
- Scikit-learn, [Pipeline and composite estimators](https://scikit-learn.org/stable/modules/compose.html).
