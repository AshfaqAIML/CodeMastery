---
chapter_id: DEEP-LEARNING-CH09
chapter_number: 9
title: "Transfer Learning and Fine-Tuning"
course_id: DEEP-LEARNING
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Transfer Learning and Fine-Tuning

## Chapter Overview

Learn the default workflow of modern practice: start from pretrained weights, adapt cheaply, evaluate honestly.

## Why This Chapter Matters

This chapter builds directly on The Transformer Idea (Chapter 8). Learn the default workflow of modern practice: start from pretrained weights, adapt cheaply, evaluate honestly. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain why pretrained weights change project economics.
- Apply the standard fine-tuning recipe with frozen and unfrozen stages.
- Measure improvement against the original model, not just absolute scores.
- Recognise domain mismatch and know when pretraining hurts.

## Prerequisites

Chapter 8 (The Transformer Idea). Each lesson below states its own starting point.

## Chapter Concepts

1. reuse of learned features
2. fine-tuning recipes
3. evaluation of tuned models
4. failure modes

## Lessons

1. [Reuse, Don't Retrain](./lessons/01-reuse-dont-retrain.md) — status: planned
2. [Fine-Tuning a Pretrained Model](./lessons/02-fine-tuning-a-pretrained-model.md) — status: planned
3. [Evaluating What You Tuned](./lessons/03-evaluating-what-you-tuned.md) — status: planned
4. [When Transfer Learning Fails](./lessons/04-when-transfer-learning-fails.md) — status: planned

## Practical Activities

Learners solve one task twice — from scratch and fine-tuned — and write a cost/accuracy comparison.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain why pretrained weights change project economics?
- Can you, in your own words and without notes, apply the standard fine-tuning recipe with frozen and unfrozen stages?
- Can you, in your own words and without notes, measure improvement against the original model, not just absolute scores?
- Can you, in your own words and without notes, recognise domain mismatch and know when pretraining hurts?

## Key Takeaways

- reuse of learned features — taught, practised and checked in this chapter.
- fine-tuning recipes — taught, practised and checked in this chapter.
- evaluation of tuned models — taught, practised and checked in this chapter.
- failure modes — taught, practised and checked in this chapter.

## Further Reading

- Dive into Deep Learning (d2l.ai) — free, code-first, interactive book.
- Neural Networks and Deep Learning, by Michael Nielsen (neuralnetworksanddeeplearning.com) — free intuition-first text.
- PyTorch official tutorials (pytorch.org/tutorials) — the framework used for hands-on work.
- 3Blue1Brown's neural-network video series (youtube.com/3blue1brown) — visual intuition for backprop.
