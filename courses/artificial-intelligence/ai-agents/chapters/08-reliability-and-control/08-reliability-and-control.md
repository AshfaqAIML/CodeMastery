---
chapter_id: AI-AGENTS-CH08
chapter_number: 8
title: "Reliability and Control"
course_id: AI-AGENTS
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Reliability and Control

## Chapter Overview

Harden the agent: guardrails, sandboxing, human checkpoints and the monitoring that makes behaviour debuggable.

## Why This Chapter Matters

This chapter builds directly on Agents in the Wild (Chapter 7). Harden the agent: guardrails, sandboxing, human checkpoints and the monitoring that makes behaviour debuggable. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Constrain outputs with schemas, validators and refusal paths that fail visibly.
- Insert approval checkpoints where mistakes are expensive.
- Give tools least-privilege access so a bad action cannot do real damage.
- Log every step so a failing agent can be debugged from its trace.

## Prerequisites

Chapter 7 (Agents in the Wild). Each lesson below states its own starting point.

## Chapter Concepts

1. hallucination and guardrails
2. human-in-the-loop
3. sandboxing
4. observability

## Lessons

1. [Hallucination and Guardrails](./lessons/01-hallucination-and-guardrails.md) — status: planned
2. [Human-in-the-Loop](./lessons/02-human-in-the-loop.md) — status: planned
3. [Sandboxing and Permissions](./lessons/03-sandboxing-and-permissions.md) — status: planned
4. [Monitoring and Logging](./lessons/04-monitoring-and-logging.md) — status: planned

## Practical Activities

Learners add a spend limit, a dangerous-action confirmation gate and structured logging to their agent.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, constrain outputs with schemas, validators and refusal paths that fail visibly?
- Can you, in your own words and without notes, insert approval checkpoints where mistakes are expensive?
- Can you, in your own words and without notes, give tools least-privilege access so a bad action cannot do real damage?
- Can you, in your own words and without notes, log every step so a failing agent can be debugged from its trace?

## Key Takeaways

- hallucination and guardrails — taught, practised and checked in this chapter.
- human-in-the-loop — taught, practised and checked in this chapter.
- sandboxing — taught, practised and checked in this chapter.
- observability — taught, practised and checked in this chapter.

## Further Reading

- The Agentic AI course (this repository, computer-science/AI domain) — the deeper 30-lesson treatment of the same ideas.
- Anthropic's published engineering blog posts on building effective agents (anthropic.com/engineering).
- OpenAI's function-calling and tool-use documentation (platform.openai.com/docs).
- The LLMs & Prompt Engineering course in this domain for the underlying model skills.
