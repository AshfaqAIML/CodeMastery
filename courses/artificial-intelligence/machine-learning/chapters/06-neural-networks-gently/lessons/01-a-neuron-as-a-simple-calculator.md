---
lesson_id: MACHINE-LEARNING-CH06-L01
title: "A Neuron as a Simple Calculator"
chapter_id: MACHINE-LEARNING-CH06
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 1
tags: "neural-networks,neuron,weights,bias,weighted-sum,activation-function"
---

# A Neuron as a Simple Calculator

## Why this matters

Imagine deciding whether to carry an umbrella. You might consider two things: the chance of rain and how far you must walk. A dark sky may count strongly in favour of taking an umbrella, while a short walk may reduce the need. You combine the clues, give them different importance and make a decision.

A simple artificial **neuron** does something similar. It receives numbers, gives each number a weight, adds a small adjustment called a bias, and passes the result through a function. This is one of the basic building blocks used in a neural network.

A neuron is not a tiny human brain. It is a mathematical calculation. The usefulness comes from connecting many such calculations and adjusting their numbers using examples.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify a neuron's inputs, weights, bias and output.
- Calculate a weighted sum by hand.
- Explain why weights can be positive, negative or zero.
- Explain what a bias changes.
- Describe why an activation function is applied.
- Calculate a simple ReLU output and recognise the role of sigmoid in a binary output.
- Identify the difference between a neuron's raw score and a probability.

## Prerequisites

You should know basic arithmetic, multiplication and addition. It also helps to remember that a feature is an input column and a model uses inputs to produce a prediction.

## What is a neuron?

An artificial neuron is a calculation unit that receives one or more numbers and produces an output.

Think of a small scoring sheet:

- Inputs are the pieces of information on the sheet.
- Weights say how strongly each input affects the score.
- Bias is an extra adjustment added to the score.
- An activation function changes the score before it moves to the next part of the network.
- Output is the number passed onward.

![A simple artificial neuron multiplies each input by its weight, adds a bias and applies an activation function.](./01-neuron-as-calculator.svg)

The model learns useful values for the weights and bias from training examples. At first, these values may be random or otherwise initialised. Training changes them so that the network's predictions become more useful.

## Inputs and weights

Suppose a toy model produces a score for whether a learner is likely to complete a practice exercise. It receives two inputs:

- (x_1): minutes spent practising.
- (x_2): number of practice questions attempted.

The numbers are simplified and are only for learning. They are not a real educational prediction system.

A neuron has a separate **weight** for each input:

- (w_1): the weight attached to practice minutes.
- (w_2): the weight attached to questions attempted.

A weight controls how much an input contributes to the neuron's score.

A positive weight makes a larger input increase the score. A negative weight makes a larger input decrease the score. A weight close to zero means that the input has little influence in that particular calculation.

The meaning depends on the way the feature is measured. If practice time is recorded in minutes, its weight is not directly comparable with a weight for a count of questions until the feature scales are understood.

## Calculate a weighted sum

The neuron first multiplies every input by its corresponding weight, then adds the results.

[
z = (x_1 	imes w_1) + (x_2 	imes w_2) + b
]

The symbol (z) is often called the **weighted sum** or pre-activation value. The final (b) is the bias.

Let's use these example values:

- Practice minutes: (x_1 = 2)
- Questions attempted: (x_2 = 3)
- Weight for minutes: (w_1 = 0.8)
- Weight for questions: (w_2 = 0.4)
- Bias: (b = -1)

Work through the calculation:

1. Multiply the first input by its weight: (2 	imes 0.8 = 1.6).
2. Multiply the second input by its weight: (3 	imes 0.4 = 1.2).
3. Add the two weighted values: (1.6 + 1.2 = 2.8).
4. Add the bias: (2.8 - 1 = 1.8).

The weighted sum is (z = 1.8).

The neuron has not yet made a category decision. It has only calculated a score.

## What does the bias do?

The **bias** is an adjustable number added after the weighted inputs. Imagine shifting the starting point of a scoring rule.

Without a bias, the weighted sum is forced to be zero whenever all inputs are zero. A bias allows the calculation to start from a different value.

For the same inputs and weights:

- If bias is (-1), the score is (1.8).
- If bias is (0), the score is (2.8).
- If bias is (1), the score is (3.8).

The bias does not belong to any one input feature. It is an independent parameter that the network can learn.

## The activation function

If every neuron only multiplied, added and passed its result along, stacking many neurons would still produce one larger weighted-sum calculation. It would not gain the flexible curved relationships that make neural networks useful.

An **activation function** changes a neuron's weighted sum before sending it onward. It provides the non-linear behaviour that allows a network to represent more complex patterns. We will study the main activation functions in the next lesson.

One common activation is **ReLU**, short for rectified linear unit. It keeps positive values and replaces negative values with zero:

[
ReLU(z) = max(0, z)
]

For our weighted sum (z = 1.8):

[
ReLU(1.8) = 1.8
]

For a different example where the weighted sum is (-0.6):

[
ReLU(-0.6) = 0
]

ReLU is simple: it lets positive signals pass and turns negative signals into zero.

Another activation you will meet is the **sigmoid** function. It maps a number to a value between 0 and 1:

[
sigma(z) = rac{1}{1 + e^{-z}}
]

For (z = 1.8), the sigmoid output is approximately 0.858. In a binary classifier, a sigmoid output can be used as a probability estimate for a positive class. However, not every neuron output is a probability. Hidden-layer ReLU values are simply intermediate signals.

## A complete neuron calculation in Python

You can calculate a neuron directly with ordinary Python. No neural-network package is required.

```python
def relu(value):
    return max(0.0, value)


def sigmoid(value):
    import math
    return 1.0 / (1.0 + math.exp(-value))


# Two inputs
practice_minutes = 2.0
questions_attempted = 3.0

# Parameters learned by a model (illustrative values)
weight_minutes = 0.8
weight_questions = 0.4
bias = -1.0

weighted_sum = (
    practice_minutes * weight_minutes
    + questions_attempted * weight_questions
    + bias
)

relu_output = relu(weighted_sum)
sigmoid_output = sigmoid(weighted_sum)

print(f"Weighted sum: {weighted_sum:.2f}")
print(f"ReLU output: {relu_output:.2f}")
print(f"Sigmoid output: {sigmoid_output:.3f}")
```

Expected output:

```text
Weighted sum: 1.80
ReLU output: 1.80
Sigmoid output: 0.858
```

The two activation functions produce different outputs from the same weighted sum. Which one is useful depends on the role of the neuron in the network.

## One neuron can have many inputs

A neuron is not limited to two inputs. With (m) features, it calculates:

[
z = sum_{j=1}^{m} w_j x_j + b
]

The Greek letter (sum) means "add all the terms". In plain language: multiply each feature by its weight, add every result, then add the bias.

A neuron with three inputs might consider distance, delivery weight and expected traffic. A real model would also need careful feature definitions, data quality checks and an honest evaluation.

## A neuron is only one part of a network

One neuron can learn a simple weighted relationship. But many problems have more complicated patterns.

A neural network connects neurons. The outputs of one layer become inputs to the next layer. Later lessons will show how multiple neurons can combine small calculations into a more flexible function.

Do not think of a network as a collection of independent hand-written rules. The weights and biases are adjusted together during training, so the whole network learns a useful combination of calculations.

## Common mistakes

- **Thinking a weight is a feature.** The feature is the input value; the weight is a learned multiplier applied to it.
- **Forgetting the bias.** The bias is added after all weighted inputs.
- **Calling the weighted sum a probability.** It is a score until an appropriate output transformation and model interpretation are applied.
- **Thinking ReLU and sigmoid do the same thing.** They have different output ranges and roles.
- **Assuming every neuron is a brain cell.** It is a mathematical unit inspired by a simplified description of biological neurons.
- **Comparing weights without checking feature scales.** The units and ranges of the input features affect the interpretation.
- **Assuming the example parameters are learned rules.** They were chosen for arithmetic practice; training is what finds parameters from data.

## Practical exercise

A toy neuron receives three inputs:

- (x_1 = 4), weight (w_1 = 0.5)
- (x_2 = 2), weight (w_2 = -0.25)
- (x_3 = 1), weight (w_3 = 0.8)
- Bias (b = -0.5)

1. Multiply each input by its weight.
2. Add the weighted values.
3. Add the bias to calculate (z).
4. Calculate the ReLU output.
5. Change the bias to (+0.5). What happens to the weighted sum and ReLU output?
6. Explain why the ReLU output should not automatically be described as a probability.

### Answer guidance

The weighted values are 2.0, -0.5 and 0.8. Their total is 2.3. Adding the bias of -0.5 gives (z = 1.8). ReLU keeps 1.8. Changing the bias to +0.5 gives (z = 2.8), which ReLU also keeps. ReLU can produce any non-negative value, not only values between zero and one, so its output is not automatically a probability.

## Summary

An artificial neuron is a small calculator. It multiplies each input by a learned weight, adds the results and a bias, then applies an activation function. The weighted sum is a score, not necessarily a probability. ReLU keeps positive values and replaces negative values with zero; sigmoid maps a score between zero and one. Connecting neurons into layers creates a network that can learn more complex relationships.

## Key terminology

| Term | Meaning |
|---|---|
| Neuron | A calculation unit that receives inputs and produces an output. |
| Input | A value supplied to a neuron. |
| Weight | A learned multiplier that controls an input's contribution. |
| Bias | An adjustable value added to the weighted inputs. |
| Weighted sum | The sum of input-weight products plus the bias. |
| Activation function | A function applied to a neuron's weighted sum. |
| ReLU | An activation that returns the input if positive, otherwise zero. |
| Sigmoid | A function that maps a real number to a value between zero and one. |

## Knowledge assessment

1. What are the five main parts of the simple neuron calculation?
2. What happens when a weight is negative?
3. Why does a neuron have a bias?
4. Calculate (z) when (x_1=3), (w_1=0.5), (x_2=2), (w_2=1), and (b=-1).
5. What does ReLU do to a value of (-2.5)?
6. Why should a hidden-layer ReLU output not be called a probability?
7. What is the role of training in a neural network?

## Further reading

- Scikit-learn, [Neural network models (supervised)](https://scikit-learn.org/stable/modules/neural_networks_supervised.html).
- Scikit-learn, [MLPClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
