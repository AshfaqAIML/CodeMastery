---
lesson_id: DEEP-LEARNING-CH01-L03
title: "Training and Optimization"
chapter_id: DEEP-LEARNING-CH01
course_id: DEEP-LEARNING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "loss,optimizer,adam,regularization,dropout"
original_slug: "training-and-optimization"
---

**Summary.** Loss functions, optimizers, regularization.
**Prerequisites.** None recorded.

---

# Training and Optimization

Training a neural network is mostly about choosing the right loss, optimizer, and regularization. The architecture often matters less than these.

## Loss Functions

| Task              | Loss |
|-------------------|------|
| Regression        | MSE, MAE, Huber |
| Binary class      | Binary cross-entropy |
| Multiclass class  | Categorical cross-entropy |

## Optimizers

- **SGD** — vanilla stochastic gradient descent. Add **momentum** for stability.
- **Adam** — adaptive learning rates per parameter. Default choice.
- **AdamW** — Adam with decoupled weight decay. Popular for transformers.

## Learning Rate

The single most important hyperparameter. Too high → diverges; too low → slow or stuck.

Use **learning rate schedules** (cosine, step decay) or warmup for transformers.

## Regularization

- **L2 weight decay** — shrink weights toward zero.
- **Dropout** — randomly zero activations during training; prevents co-adaptation.
- **Early stopping** — stop when validation loss stops improving.
- **Data augmentation** — virtually expand the dataset (flip, crop, rotate).

## Batch Normalization

Normalizes activations within a mini-batch, stabilising training and allowing higher learning rates.

## Common Pitfalls

- **Vanishing/exploding gradients** — fix with ReLU, batch norm, careful init (He/Xavier).
- **Dead ReLU** — a neuron that always outputs zero; fix with leaky ReLU.
- **Overfitting** — large model + small data; use regularization and more data.

## Key Takeaways

- Pick the loss to match the task.
- Adam is a safe default optimizer.
- Learning rate and regularization dominate outcomes; tune carefully.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
