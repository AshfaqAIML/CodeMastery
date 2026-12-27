---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH01-L02
title: "Prompt Engineering"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH01
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-2-prompt-engineering"
---

**Summary.** Prompt Engineering is one of the most important Generative AI skills.
**Prerequisites.** None recorded.

---

# Prompt Engineering

Prompt Engineering is one of the most important Generative AI skills.

Even a powerful LLM can produce poor results if the prompt is unclear.

### Interviewers frequently ask:

- What is Prompt Engineering?

- Why is Prompt Engineering important?

- What makes a good prompt?

- What is Zero-Shot Prompting?

- What is One-Shot Prompting?

- What is Few-Shot Prompting?

- What is Chain of Thought Prompting?

- What are common prompting mistakes?

## What is Prompt Engineering?

## Definition

Prompt Engineering is the practice of designing effective prompts to guide an LLM toward producing the desired output.

## Why It Is Used

LLMs generate responses based on the instructions they receive.

Better prompts generally lead to better outputs.

## Easy Example

### Bad Prompt:

Write about AI.

### Good Prompt:

Explain Artificial Intelligence in simple words for a beginner with 3 real-world examples.

The second prompt provides much clearer guidance.

## Important Interview Questions

- What is Prompt Engineering?

- Why is Prompt Engineering important?

## Short Interview Answer

Prompt Engineering is the process of crafting instructions that help an LLM generate accurate, relevant, and useful outputs.

## Quick Revision Sheet

### Prompt Engineering↓Design Better Instructions↓Get Better Outputs

## Why is Prompt Engineering Important?

## Definition

The same model can produce very different outputs depending on the prompt.

## Why It Is Used

### Prompts influence:

- Accuracy

- Relevance

- Format

- Completeness

## Easy Example

### Prompt A:

Explain Machine Learning.

### Prompt B:

Explain Machine Learning for a 10-year-old using simple examples.

Prompt B usually produces a more suitable response for the intended audience.

## Important Interview Questions

- Why is Prompt Engineering important?

## Short Interview Answer

Prompt Engineering improves the quality, reliability, and usefulness of LLM outputs.

## Quick Revision Sheet

### Better Prompt↓Better Response

## Components of a Good Prompt

### A high-quality prompt usually contains:

## Task

### What should the model do?

### Example:

Summarize this article.

## Context

Background information.

### Example:

This article is about climate change.

## Constraints

Rules for the output.

### Example:

Use fewer than 100 words.

## Output Format

Desired structure.

### Example:

Return the answer as bullet points.

## Important Interview Questions

- What are the components of a good prompt?

## Short Interview Answer

A good prompt typically includes the task, context, constraints, and output format.

## Quick Revision Sheet

### Task+Context+Constraints+Format

## What is Zero-Shot Prompting?

## Definition

Zero-Shot Prompting means asking the model to perform a task without providing examples.

## Easy Example

### Classify the sentiment:"I love this movie."Positive or Negative?

No example is provided.

## Important Interview Questions

- What is Zero-Shot Prompting?

## Short Interview Answer

Zero-Shot Prompting performs a task without giving any examples.

## Quick Revision Sheet

### Task↓No Examples↓Zero-Shot

## What is One-Shot Prompting?

## Definition

One-Shot Prompting provides a single example before the actual task.

## Easy Example

Example:Text: I love this phone.Sentiment: PositiveNow classify:Text: This laptop is amazing.

## Important Interview Questions

- What is One-Shot Prompting?

## Short Interview Answer

One-Shot Prompting provides one example to guide the model.

## Quick Revision Sheet

### One Example↓One-Shot

## What is Few-Shot Prompting?

## Definition

Few-Shot Prompting provides multiple examples before asking the model to perform the task.

## Easy Example

Text: I love this movie.Sentiment: PositiveText: This service is terrible.Sentiment: NegativeNow classify:Text: The product is excellent.

## Important Interview Questions

- What is Few-Shot Prompting?

## Short Interview Answer

Few-Shot Prompting uses several examples to demonstrate the desired behavior.

## Quick Revision Sheet

### Multiple Examples↓Few-Shot

## Zero-Shot vs One-Shot vs Few-Shot

## Important Interview Questions

- Difference between Zero-Shot, One-Shot, and Few-Shot?

## Short Interview Answer

The difference lies in the number of examples provided before the task.

## Quick Revision Sheet

### Zero-Shot = 0One-Shot = 1Few-Shot = Multiple

## What is Chain of Thought (CoT) Prompting?

## Definition

Chain of Thought Prompting encourages the model to reason step-by-step.

## Why It Is Used

Improves performance on complex reasoning tasks.

## Easy Example

### Prompt:

Solve the problem step by step.

Instead of directly giving the answer, the model explains intermediate reasoning.

## Important Interview Questions

- What is Chain of Thought Prompting?

## Short Interview Answer

Chain of Thought Prompting encourages step-by-step reasoning before producing an answer.

## Important Notes

- Useful for reasoning tasks.

- Common interview topic.

## Quick Revision Sheet

### Problem↓Reason Step By Step↓Answer

## Prompt Templates

## Definition

Reusable prompt structures.

## Example

Role:You are a Data Scientist.Task:Explain PCA.Audience:Beginner.Format:Bullet Points.

## Why It Is Used

Makes prompts consistent and reusable.

## Important Interview Questions

- What is a prompt template?

## Short Interview Answer

A prompt template is a reusable structure for generating consistent prompts.

## Quick Revision Sheet

### Template↓Reusable Prompt

## Common Prompting Mistakes

## Mistake 1: Being Too Vague

### Bad:

Explain AI.

### Better:

Explain AI to a beginner in less than 100 words.

## Mistake 2: Missing Context

Provide background information.

## Mistake 3: No Output Format

### Specify:

### TableBullet PointsJSONMarkdown

## Mistake 4: Too Many Unclear Instructions

Avoid conflicting requirements.

## Important Interview Questions

- Common Prompt Engineering mistakes?

## Short Interview Answer

Common mistakes include vague prompts, missing context, unclear formats, and conflicting instructions.

## Quick Revision Sheet

### Avoid:Vague PromptsMissing ContextNo FormatConflicting Instructions

## Real-World Applications

## Chatbots

Improved responses.

## Content Creation

Blogs and articles.

## Coding Assistants

Code generation.

## Research Summarization

Condensed information.

## AI Agents

Task execution.

## Prompt Engineering Best Practices

### Be Specific

### Provide Context

### Specify Format

### Use Examples

### Define Constraints

## Important Interview Questions

- Best practices for prompting?

## Short Interview Answer

Good prompts are specific, contextual, structured, and clearly constrained.

## Quick Revision Sheet

### Specific+Context+Examples+Format

## Frequently Asked Interview Questions

## Q1. What is Prompt Engineering?

### Answer

The process of designing prompts that guide LLMs toward desired outputs.

## Q2. Why is Prompt Engineering important?

### Answer

It improves output quality and reliability.

## Q3. What makes a good prompt?

### Answer

Clear task, context, constraints, and output format.

## Q4. What is Zero-Shot Prompting?

### Answer

Prompting without examples.

## Q5. What is One-Shot Prompting?

### Answer

Prompting with one example.

## Q6. What is Few-Shot Prompting?

### Answer

Prompting with multiple examples.

## Q7. What is Chain of Thought Prompting?

### Answer

Encouraging step-by-step reasoning.

## Q8. What is a prompt template?

### Answer

A reusable prompt structure.

## Q9. What are common prompting mistakes?

### Answer

Vague prompts, missing context, and unclear formats.

## Q10. What are prompt engineering best practices?

### Answer

Be specific, provide context, use examples, and define output formats.

## Chapter 9.2 Quick Revision Sheet

Prompt Engineering↓Design Better PromptsGood Prompt:Task+Context+Constraints+FormatPrompt Types:Zero-ShotOne-ShotFew-ShotChain of Thought:Reason Step By StepBest Practices:✓ Specific✓ Context✓ Examples✓ Format

## Ultimate Interview Cheat Sheet

Prompt EngineeringDefinition:Design Instructions For LLMsGoal:Improve Output QualityPrompt Components:TaskContextConstraintsFormatPrompt Types:Zero-Shot:No ExamplesOne-Shot:1 ExampleFew-Shot:Multiple ExamplesChain of Thought:Step-by-Step ReasoningBest Practices:✓ Be Specific✓ Give Context✓ Define Output Format✓ Use ExamplesInterview Tip:Better Prompt↓Better Response

## Top Interview Questions from Chapter 9.2

- What is Prompt Engineering?

- Why is Prompt Engineering important?

- What makes a good prompt?

- What is Zero-Shot Prompting?

- What is One-Shot Prompting?

- What is Few-Shot Prompting?

- What is Chain of Thought Prompting?

- What is a prompt template?

- Common prompting mistakes?

- Best practices for prompting?

### Model Answer

### What makes a good prompt?

A good prompt clearly defines the task, provides sufficient context, specifies constraints, and describes the desired output format. This helps the LLM generate more accurate and relevant responses.

### Progress Check

### ✓ Chapter 9.1 Large Language Models (LLMs)✓ Chapter 9.2 Prompt Engineering

