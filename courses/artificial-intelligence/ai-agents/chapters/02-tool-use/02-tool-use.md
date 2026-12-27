---
chapter_id: AI-AGENTS-CH02
chapter_number: 2
title: "Tool Use"
course_id: AI-AGENTS
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Tool Use

## Chapter Overview

Give the agent hands: define tools clearly, let the model choose them, and survive their failures gracefully.

## Why This Chapter Matters

This chapter builds directly on What AI Agents Are (Chapter 1). Give the agent hands: define tools clearly, let the model choose them, and survive their failures gracefully. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how a model selects a tool from a description and argument schema.
- Write tool names, descriptions and schemas that a model can choose between reliably.
- Wire real tool calls into the agent loop and parse their results safely.
- Feed tool failures back to the agent so it retries or changes strategy instead of crashing.

## Prerequisites

Chapter 1 (What AI Agents Are). Each lesson below states its own starting point.

## Chapter Concepts

1. tool definitions
2. function calling
3. schemas
4. error handling

## Lessons

1. [Teaching a Model to Use Tools](./lessons/01-teaching-a-model-to-use-tools.md) — status: planned
2. [Defining Tools Well](./lessons/02-defining-tools-well.md) — status: planned
3. [Function Calling in Practice](./lessons/03-function-calling-in-practice.md) — status: planned
4. [Handling Tool Errors](./lessons/04-handling-tool-errors.md) — status: planned

## Practical Activities

Learners give their agent three tools (calculator, file reader, web lookup), trace wrong-tool choices and add repair prompts.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how a model selects a tool from a description and argument schema?
- Can you, in your own words and without notes, write tool names, descriptions and schemas that a model can choose between reliably?
- Can you, in your own words and without notes, wire real tool calls into the agent loop and parse their results safely?
- Can you, in your own words and without notes, feed tool failures back to the agent so it retries or changes strategy instead of crashing?

## Key Takeaways

- tool definitions — taught, practised and checked in this chapter.
- function calling — taught, practised and checked in this chapter.
- schemas — taught, practised and checked in this chapter.
- error handling — taught, practised and checked in this chapter.

## Further Reading

- The Agentic AI course (this repository, computer-science/AI domain) — the deeper 30-lesson treatment of the same ideas.
- Anthropic's published engineering blog posts on building effective agents (anthropic.com/engineering).
- OpenAI's function-calling and tool-use documentation (platform.openai.com/docs).
- The LLMs & Prompt Engineering course in this domain for the underlying model skills.
