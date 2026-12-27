---
lesson_id: DEEP-LEARNING-CH01-L02
title: "Neural Networks Basics"
chapter_id: DEEP-LEARNING-CH01
course_id: DEEP-LEARNING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 22
order: 2
tags: "neural-networks,perceptron,activation,backpropagation"
original_slug: "neural-networks"
---

**Summary.** Perceptrons, layers, activations, and backpropagation.
**Prerequisites.** None recorded.

---

# Neural Networks Basics

A neural network is a function approximator built from layered, differentiable transformations. Despite the name, they have only loose inspiration from biological neurons.

## The Neuron

```
y = activation(w·x + b)
```

- `x` is the input vector.
- `w` are weights (learned).
- `b` is a bias (learned).
- `activation` introduces non-linearity.

## Activation Functions

| Function    | Range      | Use |
|-------------|------------|-----|
| ReLU        | [0, ∞)     | Hidden layers (default) |
| Sigmoid     | (0, 1)     | Binary output |
| Tanh        | (-1, 1)    | Some RNNs |
| Softmax     | probability dist | Multiclass output |
| GELU        | ~(-0.17, ∞) | Transformers |

ReLU is the default for hidden layers — simple, fast, and avoids vanishing gradients for positive inputs.

## Layers

A network stacks layers:

```
Input → Dense(ReLU) → Dense(ReLU) → Dense(softmax) → Output
```

The final layer's activation depends on the task:
- Regression: linear (no activation).
- Binary classification: sigmoid.
- Multiclass: softmax.

## Forward and Backward Pass

1. **Forward** — compute predictions.
2. **Loss** — measure error (MSE, cross-entropy).
3. **Backward** — compute gradients via the chain rule (backpropagation).
4. **Update** — adjust weights via an optimizer (SGD, Adam).

## A Minimal Example (PyTorch)

```python
import torch
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(784, 128),
    nn.ReLU(),
    nn.Linear(128, 10),
)
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

for x, y in dataloader:
    pred = model(x)
    loss = loss_fn(pred, y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
```

## Key Takeaways

- A neuron computes `activation(w·x + b)`.
- Stacking layers with non-linear activations lets the network approximate complex functions.
- Training = forward, loss, backward, update.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
