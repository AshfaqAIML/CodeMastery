---
lesson_id: AI-AGENTS-CH01-L01
title: "Introduction to AI Agents"
chapter_id: AI-AGENTS-CH01
course_id: AI-AGENTS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 1
tags: "ai-agents,llm,react,beginner,introduction"
original_slug: "introduction-to-ai-agents"
---

**Summary.** What an AI agent is and how it differs from a plain LLM call.
**Prerequisites.** Familiarity with calling an LLM API.

---

# Introduction to AI Agents

## What Is an AI Agent?

An AI agent is a system that perceives an environment and takes actions to achieve a goal. In the modern LLM era, "AI agent" usually means an LLM augmented with tools, memory, and a control loop so it can break a task into steps, call functions, observe results, and adapt — rather than only answering a single question.

A simple agent might answer questions by querying a search tool. A more capable agent might plan a multi-step research task, write and execute code, browse the web, and report findings. The key ingredients are: a reasoning LLM, a set of tools, memory of prior steps, and a control strategy (ReAct, plan-and-execute, reflection).

## Why It Matters

Agents turn LLMs from oracles into actors. They unlock tasks that require multi-step reasoning, external data, and side effects — automating workflows, running experiments, operating software. Agent design is one of the fastest-moving areas of applied AI.

## What You Will Learn

- The agent loop: perceive, reason, act, observe.
- Tool use: function calling and structured outputs.
- Memory: short-term context, long-term vector stores.
- Control patterns: ReAct, plan-and-execute, reflection.
- Reliability, safety, and human-in-the-loop oversight.

## Key Takeaways

- An AI agent takes actions toward a goal, not just answers questions.
- LLM agents combine a reasoning model with tools and memory.
- Control patterns like ReAct structure the agent's reasoning.
- Reliability and safety are the main deployment challenges.

## Next Steps

In the next tutorial, you will build a minimal agent that uses one tool, then extend it with multiple tools and a memory store to handle multi-step tasks.

---

### Recorded Learning Objectives

- Define an AI agent and contrast it with a stateless LLM call.
- Identify the four ingredients: LLM, tools, memory, control loop.
- Describe the ReAct pattern and why it works.
- Recognise reliability and safety as the dominant deployment concerns.
- Map simple agent architectures to real tasks.

### Recorded Key Takeaways

- An AI agent takes actions toward a goal, not just answers questions.
- LLM agents combine a reasoning model with tools and memory.
- Control patterns like ReAct structure the agent's reasoning.
- Reliability and safety are the main deployment challenges.

### Recorded Self-Assessment

- I can define an AI agent and contrast it with a single LLM call.
- I can list the four core ingredients of an agent.
- I can describe the ReAct pattern in one sentence.
- I can name two reliability concerns when deploying agents.

> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
