---
chapter_id: LLMS-CH02
chapter_number: 2
title: "Inside the Model"
course_id: LLMS
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Inside the Model

## Chapter Overview

Replace mystery with mechanism: pretraining, the transformer stack, alignment steps and why hallucination happens.

## Why This Chapter Matters

This chapter builds directly on What LLMs Are (Chapter 1). Replace mystery with mechanism: pretraining, the transformer stack, alignment steps and why hallucination happens. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain next-token pretraining at internet scale and what it teaches the model.
- Connect the Deep Learning course's transformer chapter to real LLM sizes.
- Explain instruction tuning and preference training without formalism.
- Explain hallucination from the model's mechanics and design around it.

## Prerequisites

Chapter 1 (What LLMs Are). Each lesson below states its own starting point.

## Chapter Concepts

1. pretraining
2. transformer recap
3. SFT and RLHF
4. hallucination causes

## Lessons

1. [Pretraining at a Glance](./lessons/01-pretraining-at-a-glance.md) — status: planned
2. [The Transformer Stack, Recapped](./lessons/02-the-transformer-stack-recapped.md) — status: planned
3. [Fine-Tuning and RLHF in Plain Language](./lessons/03-fine-tuning-and-rlhf-in-plain-language.md) — status: planned
4. [Why LLMs Hallucinate](./lessons/04-why-llms-hallucinate.md) — status: planned

## Practical Activities

Learners annotate a model-card document and trace why a specific hallucinated answer was statistically plausible.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain next-token pretraining at internet scale and what it teaches the model?
- Can you, in your own words and without notes, connect the Deep Learning course's transformer chapter to real LLM sizes?
- Can you, in your own words and without notes, explain instruction tuning and preference training without formalism?
- Can you, in your own words and without notes, explain hallucination from the model's mechanics and design around it?

## Key Takeaways

- pretraining — taught, practised and checked in this chapter.
- transformer recap — taught, practised and checked in this chapter.
- SFT and RLHF — taught, practised and checked in this chapter.
- hallucination causes — taught, practised and checked in this chapter.

## Further Reading

- The official documentation of the major public LLM APIs (their developer portals) — grounding for all hands-on work.
- The From Neurons to GPT course in this repository for model internals.
- Anthropic's prompt-engineering documentation (docs.anthropic.com) — a well-written public reference on prompt design.
- Stanford CS336 Language Modeling from Scratch lecture notes (where publicly available) for pretraining depth.
