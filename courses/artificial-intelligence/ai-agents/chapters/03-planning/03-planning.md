---
chapter_id: AI-AGENTS-CH03
chapter_number: 3
title: "Planning"
course_id: AI-AGENTS
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Planning

## Chapter Overview

Teach agents to think ahead: decompose a goal, act step by step, and notice when the plan has stopped working.

## Why This Chapter Matters

This chapter builds directly on Tool Use (Chapter 2). Teach agents to think ahead: decompose a goal, act step by step, and notice when the plan has stopped working. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain why multi-step goals defeat single prompts and what planning adds.
- Implement the ReAct pattern and read its traces like a debugging log.
- Break goals into ordered sub-tasks the agent can actually verify.
- Detect loops and dead ends, and add honest stopping conditions with partial results.

## Prerequisites

Chapter 2 (Tool Use). Each lesson below states its own starting point.

## Chapter Concepts

1. task decomposition
2. ReAct-style reasoning
3. plan revising
4. stopping conditions

## Lessons

1. [Why Planning Is Needed](./lessons/01-why-planning-is-needed.md) — status: planned
2. [Reason, Act, Observe](./lessons/02-reason-act-observe.md) — status: planned
3. [Decomposition Strategies](./lessons/03-decomposition-strategies.md) — status: planned
4. [When Plans Go Wrong](./lessons/04-when-plans-go-wrong.md) — status: planned

## Practical Activities

Learners implement a ReAct-style think/act/observe trace and debug an agent that loops forever on a hard goal.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain why multi-step goals defeat single prompts and what planning adds?
- Can you, in your own words and without notes, implement the ReAct pattern and read its traces like a debugging log?
- Can you, in your own words and without notes, break goals into ordered sub-tasks the agent can actually verify?
- Can you, in your own words and without notes, detect loops and dead ends, and add honest stopping conditions with partial results?

## Key Takeaways

- task decomposition — taught, practised and checked in this chapter.
- ReAct-style reasoning — taught, practised and checked in this chapter.
- plan revising — taught, practised and checked in this chapter.
- stopping conditions — taught, practised and checked in this chapter.

## Further Reading

- The Agentic AI course (this repository, computer-science/AI domain) — the deeper 30-lesson treatment of the same ideas.
- Anthropic's published engineering blog posts on building effective agents (anthropic.com/engineering).
- OpenAI's function-calling and tool-use documentation (platform.openai.com/docs).
- The LLMs & Prompt Engineering course in this domain for the underlying model skills.
