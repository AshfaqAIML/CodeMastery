# Deep Learning — Chapter Outline

> Course ID `DEEP-LEARNING` · domain `artificial-intelligence` · 12 chapters · 46 lessons (2 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

From perceptrons to transformers. Understand the architectures powering modern AI. Neural networks that learn hierarchical representations. The course is designed as a complete beginner-to-competency journey: What Deep Learning Is → Tensors and Tools → Neural Networks from the Ground Up → Training, Properly → Making Training Work → Convolutional Networks → Sequence Models → The Transformer Idea → Transfer Learning and Fine-Tuning → Modern Architectures at a Glance → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how neural networks learn: layers, activations, loss functions, gradient descent and backpropagation.
- Train, debug and improve real networks with a modern framework, on real data, with honest measurements.
- Build convolutional and sequence models and know which architecture fits which kind of data.
- Use transfer learning and pretrained transformers productively instead of training from scratch.

## Complete Chapter Index

### Chapter 1 — What Deep Learning Is

- **Directory:** `chapters/01-what-deep-learning-is`
- **Purpose:** Define the field through its two published pillars — neural networks and their training — and map the road ahead.
- **Learning objectives:**
  - Explain what changed to make deep learning dominant and what it is good at.
  - Explain neurons, layers and weights as the moving parts of a learned function.
  - Explain how a network improves by following a loss signal downhill.
  - Preview the course arc from single neurons to modern architectures.
- **Concepts:** deep learning vs classical ML; neural network basics; training and optimization preview.
- **Lessons:**
  - 1. Why Deep Learning, Now *(planned)*
  - 2. Neural Networks Basics *(published)*
  - 3. Training and Optimization *(published)*
  - 4. The Path Through This Course *(planned)*
- **Practical work:** Learners run a pretrained model, then hand-trace how a two-weight 'network' learns a line on paper.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what changed to make deep learning dominant and what it is good at?

### Chapter 2 — Tensors and Tools

- **Directory:** `chapters/02-tensors-and-tools`
- **Purpose:** Get productive in the modern workflow: tensors as the universal data structure, a real framework, and hardware acceleration.
- **Learning objectives:**
  - Explain multi-dimensional arrays as the data structure all deep learning uses.
  - Perform the core tensor operations and automatic differentiation in a modern framework.
  - Feed batches of data to training loops through standard abstractions.
  - Move work to accelerators and measure the speed-up honestly.
- **Concepts:** tensors; framework basics; data loaders; acceleration.
- **Lessons:**
  - 1. What a Tensor Is *(planned)*
  - 2. Your First Framework *(planned)*
  - 3. Datasets and Loaders *(planned)*
  - 4. Running on GPUs *(planned)*
- **Practical work:** Learners manipulate tensors in code, wire a dataset loader and time the same op on CPU and GPU.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Deep Learning Is)
- **Expected competencies:** Can you, in your own words and without notes, explain multi-dimensional arrays as the data structure all deep learning uses?

### Chapter 3 — Neural Networks from the Ground Up

- **Directory:** `chapters/03-neural-networks-from-the-ground-up`
- **Purpose:** Build the network concept one honest step at a time: one neuron, many neurons, nonlinearity, and the forward pass by hand.
- **Learning objectives:**
  - Compute a neuron's output from weights, inputs and bias by hand.
  - Combine neurons into layers and trace shapes through them.
  - Explain why nonlinearity is essential and compare common activations.
  - Run data through a small network and predict every intermediate shape.
- **Concepts:** a single neuron; layers; activation functions; forward pass.
- **Lessons:**
  - 1. A Single Neuron *(planned)*
  - 2. Stacking Layers *(planned)*
  - 3. Activation Functions in Depth *(planned)*
  - 4. The Forward Pass, Traced *(planned)*
- **Practical work:** Learners compute a two-layer network's forward pass entirely by hand, then verify each step in code.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Tensors and Tools)
- **Expected competencies:** Can you, in your own words and without notes, compute a neuron's output from weights, inputs and bias by hand?

### Chapter 4 — Training, Properly

- **Directory:** `chapters/04-training-properly`
- **Purpose:** Turn the preview into working skill: losses that score mistakes, gradients that point downhill, and optimisers that step.
- **Learning objectives:**
  - Choose and compute the loss a task's mistakes deserve.
  - Compute gradients for a small example and take learning steps on paper.
  - Explain how gradients flow backwards through layers without heavy formalism.
  - Compare SGD, momentum and Adam and read their effects on real training curves.
- **Concepts:** loss functions; gradient descent; backpropagation; optimisers.
- **Lessons:**
  - 1. Loss Functions: Scoring Mistakes *(planned)*
  - 2. Gradient Descent by Hand *(planned)*
  - 3. Backpropagation, Intuitively *(planned)*
  - 4. Optimisers: SGD to Adam *(planned)*
- **Practical work:** Learners derive gradients for a tiny network by hand, then train it with three optimisers and compare curves.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Neural Networks from the Ground Up)
- **Expected competencies:** Can you, in your own words and without notes, choose and compute the loss a task's mistakes deserve?

### Chapter 5 — Making Training Work

- **Directory:** `chapters/05-making-training-work`
- **Purpose:** Face the real craft: overfitting, regularisation, learning-rate choices and the debug loop for failing runs.
- **Learning objectives:**
  - Detect memorisation early with honest validation monitoring.
  - Apply and explain the two standard tools that tame overfitting.
  - Pick starting hyper-parameters deliberately and adjust from evidence.
  - Follow a repeatable diagnostic path when loss will not drop.
- **Concepts:** validation; regularisation; hyper-parameter choices; debugging runs.
- **Lessons:**
  - 1. Overfitting and the Validation Set *(planned)*
  - 2. Regularisation: Dropout and Weight Penalties *(planned)*
  - 3. Choosing Learning Rates and Batch Sizes *(planned)*
  - 4. Debugging a Failing Run *(planned)*
- **Practical work:** Learners take a deliberately broken training run and diagnose it with the chapter's checklist in under an hour.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Training, Properly)
- **Expected competencies:** Can you, in your own words and without notes, detect memorisation early with honest validation monitoring?

### Chapter 6 — Convolutional Networks

- **Directory:** `chapters/06-convolutional-networks`
- **Purpose:** Learn the architecture that opened the deep-learning era: why images need weight sharing, and how a CNN is assembled.
- **Learning objectives:**
  - Explain the problems dense layers hit on images and what convolution fixes.
  - Compute a convolution output by hand and predict its size.
  - Explain spatial reduction and what deeper layers represent.
  - Assemble, train and evaluate a full convolutional network.
- **Concepts:** convolution; pooling; feature maps; small CNN design.
- **Lessons:**
  - 1. Why Images Need Special Layers *(planned)*
  - 2. Convolution, by Hand *(planned)*
  - 3. Pooling and Feature Maps *(planned)*
  - 4. A Complete Small CNN *(planned)*
- **Practical work:** Learners build, train and inspect a small CNN, visualising what each layer's filters learned.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Making Training Work)
- **Expected competencies:** Can you, in your own words and without notes, explain the problems dense layers hit on images and what convolution fixes?

### Chapter 7 — Sequence Models

- **Directory:** `chapters/07-sequence-models`
- **Purpose:** Handle data with order: text, sound and time series, and the architectures built for them.
- **Learning objectives:**
  - Explain variable length and order and why they break simple networks.
  - Explain how recurrence carries information across time steps.
  - Explain the long-range memory problem and how gated cells addressed it.
  - Train on a small language or sound task end to end.
- **Concepts:** sequences; recurrence; vanishing gradients and gating; sequence tasks.
- **Lessons:**
  - 1. Sequences and Why They Are Hard *(planned)*
  - 2. Recurrent Networks *(planned)*
  - 3. Vanishing Gradients and Gating *(planned)*
  - 4. Practical Sequence Tasks *(planned)*
- **Practical work:** Learners train a small character-level model and watch a recurrent network learn text structure.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Convolutional Networks)
- **Expected competencies:** Can you, in your own words and without notes, explain variable length and order and why they break simple networks?

### Chapter 8 — The Transformer Idea

- **Directory:** `chapters/08-the-transformer-idea`
- **Purpose:** Understand the architecture behind the modern era: attention in plain language, and why transformers replaced recurrence.
- **Learning objectives:**
  - Explain self-attention as a weighted look at every position, computed by hand on toy data.
  - Assemble the block diagram of a transformer layer and name every part's job.
  - Compare against recurrence on training parallelism and long-range behaviour.
  - Apply and fine-tune a small pretrained model on a real task.
- **Concepts:** attention; the transformer block; why transformers won; using pretrained transformers.
- **Lessons:**
  - 1. Attention in Plain Language *(planned)*
  - 2. The Transformer, Sketched *(planned)*
  - 3. Why Transformers Took Over *(planned)*
  - 4. Using a Pretrained Transformer *(planned)*
- **Practical work:** Learners trace one attention computation by hand on toy vectors, then fine-tune a small pretrained model.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Sequence Models)
- **Expected competencies:** Can you, in your own words and without notes, explain self-attention as a weighted look at every position, computed by hand on toy data?

### Chapter 9 — Transfer Learning and Fine-Tuning

- **Directory:** `chapters/09-transfer-learning-and-fine-tuning`
- **Purpose:** Learn the default workflow of modern practice: start from pretrained weights, adapt cheaply, evaluate honestly.
- **Learning objectives:**
  - Explain why pretrained weights change project economics.
  - Apply the standard fine-tuning recipe with frozen and unfrozen stages.
  - Measure improvement against the original model, not just absolute scores.
  - Recognise domain mismatch and know when pretraining hurts.
- **Concepts:** reuse of learned features; fine-tuning recipes; evaluation of tuned models; failure modes.
- **Lessons:**
  - 1. Reuse, Don't Retrain *(planned)*
  - 2. Fine-Tuning a Pretrained Model *(planned)*
  - 3. Evaluating What You Tuned *(planned)*
  - 4. When Transfer Learning Fails *(planned)*
- **Practical work:** Learners solve one task twice — from scratch and fine-tuned — and write a cost/accuracy comparison.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (The Transformer Idea)
- **Expected competencies:** Can you, in your own words and without notes, explain why pretrained weights change project economics?

### Chapter 10 — Modern Architectures at a Glance

- **Directory:** `chapters/10-modern-architectures-at-a-glance`
- **Purpose:** Survey the buildings of the field — residual networks, vision transformers, diffusion — and the scaling laws that size them.
- **Learning objectives:**
  - Explain how residual connections enabled very deep networks.
  - Explain applying attention to images and the accuracy/data trade-offs.
  - Explain how iterative denoising generates images at a conceptual level.
  - Explain how performance grows with data and parameters and what it implies.
- **Concepts:** skip connections; vision transformers; diffusion models; scaling behaviour.
- **Lessons:**
  - 1. ResNets and Skip Connections *(planned)*
  - 2. Vision Transformers *(planned)*
  - 3. Diffusion, Gently *(planned)*
  - 4. Scaling in Plain Language *(planned)*
- **Practical work:** Learners compare architectures on one shared task and present a structured summary of trade-offs.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Transfer Learning and Fine-Tuning)
- **Expected competencies:** Can you, in your own words and without notes, explain how residual connections enabled very deep networks?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Integrate everything into one trained, improved and honestly reported model on a task the learner chooses.
- **Learning objectives:**
  - Pick a bounded real task with data you can legally use and metrics you can defend.
  - Build a baseline and beat it with documented, reproducible changes.
  - Present results with failure analysis and the exact configuration that produced them.
- **Concepts:** task selection; training loop ownership; honest reporting.
- **Lessons:**
  - 1. Choose Your Task *(planned)*
  - 2. Train and Improve a Model *(planned)*
  - 3. Report Honestly *(planned)*
- **Practical work:** Learners train a baseline, apply two improvements and report results with variance and honest analysis.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Modern Architectures at a Glance)
- **Expected competencies:** Can you, in your own words and without notes, pick a bounded real task with data you can legally use and metrics you can defend?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner toward the LLM, computer-vision or generative courses that build on it.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose among LLM engineering, vision or generative specialisations with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Deep Learning Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and present their capstone as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Deep Learning Is
  ↓ 2. Tensors and Tools
  ↓ 3. Neural Networks from the Ground Up
  ↓ 4. Training, Properly
  ↓ 5. Making Training Work
  ↓ 6. Convolutional Networks
  ↓ 7. Sequence Models
  ↓ 8. The Transformer Idea
  ↓ 9. Transfer Learning and Fine-Tuning
  ↓ 10. Modern Architectures at a Glance
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners run a pretrained model, then hand-trace how a two-weight 'network' learns a line on paper.
- Chapter 2: Learners manipulate tensors in code, wire a dataset loader and time the same op on CPU and GPU.
- Chapter 3: Learners compute a two-layer network's forward pass entirely by hand, then verify each step in code.
- Chapter 4: Learners derive gradients for a tiny network by hand, then train it with three optimisers and compare curves.
- Chapter 5: Learners take a deliberately broken training run and diagnose it with the chapter's checklist in under an hour.
- Chapter 6: Learners build, train and inspect a small CNN, visualising what each layer's filters learned.
- Chapter 7: Learners train a small character-level model and watch a recurrent network learn text structure.
- Chapter 8: Learners trace one attention computation by hand on toy vectors, then fine-tune a small pretrained model.
- Chapter 9: Learners solve one task twice — from scratch and fine-tuned — and write a cost/accuracy comparison.
- Chapter 10: Learners compare architectures on one shared task and present a structured summary of trade-offs.
- Chapter 11: Learners train a baseline, apply two improvements and report results with variance and honest analysis.
- Chapter 12: Learners complete the consolidated assessment and present their capstone as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Deep Learning terminology (for example: deep learning vs classical ML, neural network basics, training and optimization preview, tensors, framework basics, data loaders, acceleration, a single neuron) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Dive into Deep Learning (d2l.ai) — free, code-first, interactive book.
- Neural Networks and Deep Learning, by Michael Nielsen (neuralnetworksanddeeplearning.com) — free intuition-first text.
- PyTorch official tutorials (pytorch.org/tutorials) — the framework used for hands-on work.
- 3Blue1Brown's neural-network video series (youtube.com/3blue1brown) — visual intuition for backprop.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches deep learning from first principles with hands-on training. Machine-learning fundamentals (evaluation, splitting, overfitting) live in the Machine Learning course; the From Neurons to GPT and AI/ML Handbook courses in this library deepen specific topics.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
