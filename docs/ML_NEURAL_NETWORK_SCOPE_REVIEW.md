# Machine Learning — Neural-Network Scope Review

> Compared on `main`: Machine Learning and Deep Learning course outlines and source trees.  
> Status: analysis only; no lesson has been moved or edited.

## Verified Deep Learning course

The repository already has a separate `courses/artificial-intelligence/deep-learning/` course with:

- 12 chapters and 46 lessons in its outline
- 2 published lessons in its opening chapter
- Dedicated neural-network foundations, tensor tooling, training, optimisation and debugging
- Dedicated coverage of convolutional networks, sequence models, transformers, transfer learning and modern architectures

Its first chapters explicitly cover:

- Chapter 1 — What Deep Learning Is: neural-network basics and training/optimisation preview
- Chapter 2 — Tensors and Tools
- Chapter 3 — Neural Networks from the Ground Up: single neuron, layers, activations and forward pass
- Chapter 4 — Training, Properly: losses, gradient descent, backpropagation and optimisers
- Chapter 5 — Making Training Work: validation, regularisation, learning rates and debugging

The separate Deep Learning course therefore already owns the detailed neural-network learning sequence.

## Overlap with the current Machine Learning course

The current Machine Learning Chapter 6 contains four manuscripts:

1. `01-a-neuron-as-a-simple-calculator.md`
2. `02-layers-and-activation-functions.md`
3. `03-training-a-tiny-network.md`
4. `04-when-to-reach-for-neural-networks.md`

The first three overlap directly with the Deep Learning course's Chapters 1, 3 and 4. The fourth is a useful classical-ML model-selection lesson and belongs conceptually in Machine Learning.

## Recommended boundary

Machine Learning should teach learners to compare classical ML with neural approaches, understand when neural networks are appropriate, and recognise the high-level idea of a learned representation. Deep Learning should own the detailed mathematics and implementation of neurons, layers, activations, forward passes, backpropagation, optimisers and network training.

Recommended treatment:

| Existing ML lesson | Recommended disposition | Reason |
|---|---|---|
| A Neuron as a Simple Calculator | Preserve source; adapt to a concise conceptual bridge or cross-link | Deep Learning already teaches the neuron in depth |
| Layers and Activation Functions | Preserve source; reduce to an overview and link to Deep Learning | Direct duplication of Deep Learning Chapter 3 |
| Training a Tiny Network | Preserve source and examples; move or cross-link detailed training practice only after route/ID migration design | Deep Learning Chapters 3–5 already own implementation and training |
| When to Reach for Neural Networks | Retain in Machine Learning, potentially expand | Helps compare classical and neural methods for model selection |

Do not delete or overwrite the existing ML lessons. Their authored content and useful examples may be reused in the Deep Learning course only after checking that the destination does not already cover the same teaching objective. Avoid copying entire lessons into both courses.

## Migration and integration safeguards

- Preserve all existing lesson IDs and published status.
- If a lesson is moved, update chapter outlines, chapter overview files, content registry, generated seeds, internal links, navigation and route metadata through the established repository workflow.
- Keep a redirect or compatibility mapping if the website's routing system requires it.
- Check whether the Deep Learning course's planned lessons are still planned or have since been written before deciding whether to reuse any ML material.
- Verify both courses' lesson counts and live routes after any change.
- Do not alter the separate `Machine Learning Foundations` course.

## Decision

The final 20-chapter Machine Learning outline should not allocate a full implementation chapter to neural networks. It should include a short **Classical ML vs Neural Networks** bridge, ideally within model selection or advanced classical ML, and link to the dedicated Deep Learning course for implementation. The existing Chapter 6 material remains protected until a specific, validated disposition is agreed and implemented.
