---
lesson_id: MACHINE-LEARNING-CH06-L02
title: "Layers and Activation Functions"
chapter_id: MACHINE-LEARNING-CH06
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 2
tags: "neural-networks,layers,activation-functions,relu,sigmoid,tanh,softmax,nonlinearity"
---

# Layers and Activation Functions

## Why this matters

A single neuron can combine several clues into one score. But one score may not be enough to recognise a complicated pattern.

Imagine sorting fruit. One person first looks at colour, another looks at shape, and a final step combines those observations into a decision. A neural network works in a more mathematical way, but the idea of several stages passing information forward is similar.

A **layer** is a group of neurons that perform calculations at the same stage. A network connects layers so that each stage receives the previous stage's outputs. **Activation functions** give the network non-linear behaviour, allowing it to learn more than a single weighted-sum rule.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify input, hidden and output layers.
- Read a simple network architecture such as 2–4–1.
- Explain why stacking only weighted sums cannot create a more flexible non-linear model.
- Describe the purpose of ReLU, sigmoid, tanh and softmax.
- Explain how a hidden layer transforms the information it receives.
- Understand, at a high level, why a network can solve a pattern that one straight decision boundary cannot.

## Prerequisites

You should understand a neuron's inputs, weights, bias and activation function from the previous lesson. You should also know the difference between a numerical input and a predicted category.

## What is a layer?

A **layer** is a stage in a neural network. Each neuron in the layer receives values, performs its own weighted-sum calculation and applies an activation function. The results are passed to the next layer.

Most beginner diagrams show three types of layers:

- **Input layer:** receives the feature values. It is the network's doorway for the data.
- **Hidden layer:** performs internal calculations between input and output. It is called hidden because its values are not the final prediction.
- **Output layer:** produces the final score, number or class-related value required by the task.

![A small neural network with two inputs, one four-neuron hidden layer and one output neuron.](./02-layers-and-activations.svg)

The architecture shown has two input features, four hidden neurons and one output neuron. It is often written as 2–4–1.

The two input values might be two measurements of an object. Each of the four hidden neurons receives both values and calculates a different learned combination. The output neuron combines those four hidden outputs into a final score.

## Why do we need hidden layers?

Consider a problem in which a machine must classify a pattern based on two numerical inputs.

A model with one weighted sum and a threshold draws a straight decision boundary in a two-dimensional feature space. It can separate points that can be divided by one straight line. Some patterns cannot be separated that way.

The classic example is **XOR** (exclusive OR). Its output is 1 when the two binary inputs are different and 0 when they are the same:

| Input 1 | Input 2 | XOR output |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

The two positive points sit on opposite corners, and the two negative points sit on the other corners. One straight line cannot separate both positives from both negatives.

A network with a hidden layer can create intermediate signals and combine them. It is not just drawing one straight line; it is building a more flexible boundary from several smaller calculations.

## Why activation functions matter

Suppose a network stacks several layers, but every layer only performs multiplication and addition. The result can still be simplified to one larger multiplication-and-addition operation.

That is because combining **affine transformations** (weighted sums plus biases) without non-linear activation still gives another affine transformation. Adding more layers alone does not automatically create a more powerful shape.

A non-linear activation changes this. It allows the network to bend or combine regions in ways that one single weighted sum cannot.

Think of it like building with straight pieces. Several straight pieces placed in a row still make one straight line. But if each stage can change the shape of what it passes onward, the complete construction becomes much more flexible.

## ReLU: keep positive signals

**ReLU** (rectified linear unit) is one of the most common hidden-layer activation functions.

[
ReLU(z) = max(0, z)
]

It behaves like this:

| Input (z) | ReLU output |
|---:|---:|
| -3 | 0 |
| -0.5 | 0 |
| 0 | 0 |
| 2 | 2 |
| 4.5 | 4.5 |

ReLU is simple and computationally inexpensive. It is a common default for hidden layers in beginner neural-network examples.

## Sigmoid: squeeze a value between zero and one

The **sigmoid** function maps any real-valued input to a value strictly between zero and one:

[
sigma(z) = rac{1}{1 + e^{-z}}
]

It produces small values for strongly negative inputs and values close to one for strongly positive inputs.

In binary classification, a sigmoid output can represent the model's estimated probability of the positive class. A decision threshold can then convert that value to a predicted category.

For hidden layers, sigmoid is less common in many modern feed-forward networks than ReLU because its gradient can become very small for large positive or negative inputs. This can make training deep networks difficult.

## Tanh: output between minus one and one

The **hyperbolic tangent**, often written tanh, maps any input into the range -1 to +1.

- Strongly negative inputs approach -1.
- An input of 0 produces 0.
- Strongly positive inputs approach +1.

Tanh produces values centred around zero, which can be useful in some settings. It can also have very small gradients for very large positive or negative inputs.

## Softmax: choose among several classes

For a task with several mutually exclusive classes, the output layer may use **softmax**. Softmax converts a set of raw class scores into values between zero and one that add up to one.

Imagine a model that classifies a photograph as a cat, dog or bird. Before softmax, its output layer may produce three raw scores. Softmax turns them into a distribution such as:

| Class | Softmax output |
|---|---:|
| Cat | 0.70 |
| Dog | 0.20 |
| Bird | 0.10 |
| **Total** | **1.00** |

These values sum to one. They express the model's relative class estimates. They should not be treated as perfectly calibrated real-world probabilities without checking calibration.

Softmax is appropriate when the classes are mutually exclusive. If one image can contain both a cat and a dog, the problem is multi-label classification, and independent sigmoid outputs may be more appropriate.

## Match the activation to the job

| Activation | Output range | Common role |
|---|---|---|
| ReLU | 0 to positive infinity | Hidden layers |
| Sigmoid | 0 to 1 | Binary classification output or multi-label outputs |
| Tanh | -1 to 1 | Some hidden layers and specialised architectures |
| Softmax | Values from 0 to 1 that sum to 1 | Mutually exclusive multi-class output |
| Identity | Any real number | Regression output or linear transformation |

There is no single activation function that must be used everywhere. The correct choice depends on the task and the layer's job.

## A tiny example of non-linear behaviour

In the XOR table, the network must recognise two separate positive cases: (0,1) and (1,0). A hidden layer can learn intermediate signals that respond to different combinations of the inputs. The output layer can then combine those signals.

The exact weights and activations are learned during training. The diagram below is a conceptual view of the network's stages, not a fixed formula for all XOR models.

![A hidden layer transforms the input into intermediate signals, allowing the output layer to combine patterns that a single straight boundary cannot separate.](./02-hidden-layer-transformation.svg)

The key lesson is not that every network should solve XOR. It is that the hidden layer gives the model intermediate representations. A representation is a new way of describing the input that can make a later decision easier.

## Read a network architecture

Suppose a model is described as 3–5–4–2.

- It accepts three input features.
- The first hidden layer has five neurons.
- The second hidden layer has four neurons.
- The output layer has two values.

The hidden-layer sizes are design choices called **hyperparameters**. A hyperparameter is selected by the person building the model, rather than learned as an ordinary weight from the training examples.

More layers and neurons increase the model's capacity, but they also increase the number of parameters and can make training harder. Bigger is not automatically better.

## Common mistakes

- **Calling the input layer a learned hidden layer.** It usually represents the features being supplied.
- **Assuming more layers always improve accuracy.** Extra capacity can increase overfitting and training cost.
- **Using only linear operations and expecting a non-linear model.** Non-linear activations are what add non-linear behaviour between layers.
- **Using sigmoid for every hidden neuron.** ReLU is a common hidden-layer choice; the best function depends on the design.
- **Calling softmax outputs guaranteed real-world probabilities.** They are model outputs; calibration is a separate question.
- **Using softmax for independent labels.** Mutually exclusive and multi-label tasks have different output requirements.
- **Confusing architecture with learned parameters.** Layer sizes are chosen; weights and biases are adjusted during training.

## Practical exercise

A model receives three input features and has an architecture 3–4–2.

1. How many input features does it receive?
2. How many hidden neurons are in its hidden layer?
3. How many output values does it produce?
4. Which activation would commonly be used in the hidden layer?
5. Which output activation could be used if the model must choose one of four mutually exclusive classes? How would the output layer size change?
6. Explain why adding another layer without a non-linear activation does not automatically make the network more flexible.

### Answer guidance

The model receives three features, has four hidden neurons and produces two output values. ReLU is a common hidden-layer activation. For four mutually exclusive classes, the output layer needs four values and softmax can convert the scores into a distribution. Stacking only affine transformations still produces another affine transformation, so non-linear activations are needed for non-linear behaviour.

## Summary

Layers are stages that pass information through a neural network. Hidden layers create intermediate representations, and activation functions add non-linear behaviour. ReLU is widely used in hidden layers; sigmoid is common for a binary output; tanh produces values between -1 and 1; and softmax is commonly used when choosing one class from several mutually exclusive classes. The architecture is a design choice, not a guarantee of performance.

## Key terminology

| Term | Meaning |
|---|---|
| Input layer | The part of a network that receives the feature values. |
| Hidden layer | An internal stage between input and output. |
| Output layer | The final stage that produces the task's outputs. |
| Activation function | A function that changes a neuron's weighted sum. |
| Non-linearity | Behaviour that cannot be represented by one affine transformation. |
| ReLU | An activation that clips negative values to zero. |
| Sigmoid | An activation that maps a value between zero and one. |
| Tanh | An activation that maps a value between -1 and one. |
| Softmax | A function that creates a distribution across mutually exclusive classes. |
| Hyperparameter | A design setting chosen before or during model selection. |
| Representation | A transformed way of describing the original input. |

## Knowledge assessment

1. What are the roles of input, hidden and output layers?
2. Why do activation functions matter?
3. What is the output range of ReLU?
4. What is the output range of sigmoid?
5. Why might softmax be used for a three-class problem?
6. What is the XOR example meant to demonstrate?
7. What is the difference between a hyperparameter and a learned weight?

## Further reading

- Scikit-learn, [Neural network models (supervised)](https://scikit-learn.org/stable/modules/neural_networks_supervised.html).
- Scikit-learn, [MLPClassifier activation parameter](https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
