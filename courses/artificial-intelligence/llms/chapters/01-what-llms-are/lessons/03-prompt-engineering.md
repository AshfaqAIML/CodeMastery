---
lesson_id: LLMS-CH01-L03
title: "Prompt Engineering"
chapter_id: LLMS-CH01
course_id: LLMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "prompt-engineering,few-shot,chain-of-thought"
original_slug: "prompt-engineering"
---

**Summary.** Techniques for getting reliable outputs from LLMs.
**Prerequisites.** None recorded.

---

# Prompt Engineering

Prompt engineering is the practice of crafting inputs to reliably elicit desired outputs from an LLM. It is part art, part discipline.

## Core Principles

1. **Be specific and explicit** — vague prompts give vague outputs.
2. **Provide context** — give the model the background it needs.
3. **Show examples (few-shot)** — demonstrations beat descriptions.
4. **Constrain the output** — ask for JSON, a specific format, or a length.

## A Weak Prompt

```
Write about Python.
```

The model has no idea what angle, length, or audience you want.

## A Strong Prompt

```
You are a senior Python instructor writing for absolute beginners.

Write a 200-word introduction to Python that:
- explains what Python is,
- mentions 3 real-world use cases,
- ends with a one-sentence call to action.

Return only the article text, no preamble.
```

## Few-Shot Prompting

Provide examples of input → output:

```
Classify the sentiment of each review.

Review: "Loved it!" → positive
Review: "Terrible service." → negative
Review: "It was okay." → neutral
Review: "Best purchase ever!" →
```

The model continues the pattern.

## Chain-of-Thought

Ask the model to reason step by step:

```
Think step by step, then give the final answer.
```

This dramatically improves performance on math and reasoning tasks.

## Structured Output

```
Return a JSON object with keys: title, summary, tags (array of strings).
Do not include any text outside the JSON.
```

## Common Pitfalls

- **Overly long prompts** — wastes context, dilutes signal.
- **Contradictory instructions** — model picks one arbitrarily.
- **Assuming capabilities** — the model cannot browse the web or run code unless given tools.

## Key Takeaways

- Specificity, examples, and constraints beat clever wording.
- Few-shot prompting demonstrates the pattern.
- Chain-of-thought unlocks reasoning.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
