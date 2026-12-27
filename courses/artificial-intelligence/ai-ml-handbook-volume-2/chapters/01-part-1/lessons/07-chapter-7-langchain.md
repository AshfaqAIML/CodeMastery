---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH01-L07
title: "LangChain"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH01
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-7-langchain"
---

**Summary.** LangChain is one of the most popular frameworks for building applications powered by Large Language Models (LLMs).
**Prerequisites.** None recorded.

---

# LangChain

LangChain is one of the most popular frameworks for building applications powered by Large Language Models (LLMs).

### It helps developers connect:

- LLMs

- Prompts

- Tools

- Databases

- APIs

- Memory

- Agents

into complete AI applications.

### Interviewers frequently ask:

- What is LangChain?

- Why is LangChain needed?

- What are Chains?

- What is Memory?

- What are Tools?

- What are Agents?

- How is LangChain used in RAG?

## What is LangChain?

## Definition

LangChain is an open-source framework used to develop applications powered by LLMs.

It provides reusable components for building AI systems.

## Why It Is Used

### Without LangChain, developers must manually connect:

### Prompt↓LLM↓Database↓API↓Output

LangChain simplifies this process.

## Easy Example

### User asks:

### What is Machine Learning?

### LangChain:

### Prompt↓LLM↓Response

## Important Interview Questions

- What is LangChain?

- Why is LangChain used?

## Short Interview Answer

LangChain is a framework for building LLM-powered applications by connecting models, prompts, memory, tools, and external resources.

## Quick Revision Sheet

### LangChain↓Framework For LLM Apps

## Why is LangChain Needed?

## Problem

Building LLM applications involves many components.

### Examples:

- Prompt templates

- Databases

- APIs

- Memory

- Tools

Managing all of them manually is difficult.

## Solution

LangChain provides a unified framework.

## Important Interview Questions

- Why do we need LangChain?

## Short Interview Answer

LangChain simplifies the development of complex LLM applications by providing reusable building blocks.

## Quick Revision Sheet

### Many Components↓LangChain↓One Framework

## Core Components of LangChain

LangChain consists of several building blocks.

### PromptsLLMsChainsMemoryToolsAgents

These are frequently asked in interviews.

## What are Prompts?

## Definition

Prompts are instructions given to an LLM.

## Example

### Explain Machine Learning

## Why It Is Used

Guides model behavior.

## Important Interview Questions

- What are prompts in LangChain?

## Short Interview Answer

Prompts are structured instructions used to interact with LLMs.

## Quick Revision Sheet

### Prompt↓Instruction To LLM

## Prompt Templates

## Definition

Reusable prompt structures.

## Example

```py
You are an AI tutor.Explain {topic}
```

### Input:

### Machine Learning

### Output Prompt:

You are an AI tutor.Explain Machine Learning.

## Important Interview Questions

- What is a Prompt Template?

## Short Interview Answer

A Prompt Template is a reusable prompt containing placeholders.

## Quick Revision Sheet

### Template↓Dynamic Prompt

## What are LLMs in LangChain?

## Definition

The language models used to generate responses.

### Examples:

- GPT

- Claude

- Gemini

## Important Interview Questions

- What role do LLMs play in LangChain?

## Short Interview Answer

LLMs are the reasoning and text generation engines within LangChain applications.

## Quick Revision Sheet

### Prompt↓LLM↓Response

## What are Chains?

## Definition

A Chain connects multiple steps together.

## Why It Is Used

Complex applications require multiple operations.

## Easy Example

### User Question↓Prompt↓LLM↓Output

This sequence is called a chain.

## Important Interview Questions

- What is a Chain?

## Short Interview Answer

A Chain is a sequence of connected operations that process input and produce output.

## Quick Revision Sheet

### Step 1↓Step 2↓Step 3

## Example of a Chain

## Workflow

### Question↓Summarize↓Translate↓Output

Multiple LLM operations are linked together.

## Important Interview Questions

- Why are Chains useful?

## Short Interview Answer

Chains automate multi-step workflows involving LLMs and other components.

## What is Memory?

## Definition

Memory allows the application to remember previous interactions.

## Why It Is Used

Conversations often require context.

## Easy Example

### User:

My name is Kamraan.

### Later:

### What is my name?

Memory helps preserve context.

## Important Interview Questions

- What is Memory in LangChain?

## Short Interview Answer

Memory stores conversation history and contextual information.

## Quick Revision Sheet

### Previous Messages↓Memory

## Types of Memory

## Conversation Memory

Stores chat history.

## Summary Memory

Stores condensed conversation summaries.

## Buffer Memory

Stores recent interactions.

## Important Interview Questions

- Name some memory types.

## Short Interview Answer

Common memory types include conversation memory, summary memory, and buffer memory.

## What are Tools?

## Definition

Tools allow an LLM to interact with external systems.

## Examples

### Calculator

### Search Engine

### Database

### API

## Why It Is Used

LLMs alone cannot perform all tasks.

## Easy Example

### Question:

### What is 99999 × 88888?

### Tool:

### Calculator

returns the result.

## Important Interview Questions

- What are Tools in LangChain?

## Short Interview Answer

Tools are external resources that extend the capabilities of an LLM.

## Quick Revision Sheet

### LLM↓Tool↓Result

## What are Agents?

## Definition

Agents are intelligent systems that decide which tools to use.

## Why It Is Used

Instead of manually selecting tools, the agent chooses automatically.

## Easy Example

### Question:

### What is the weather in Delhi today?

### Agent:

### Use Weather Tool

### Question:

### What is 100 × 200?

### Agent:

### Use Calculator

## Important Interview Questions

- What is an Agent?

## Short Interview Answer

An Agent is a system that decides which actions or tools should be used to complete a task.

## Quick Revision Sheet

### Question↓Agent↓Select Tool

## Agent vs Chain

A common interview question.

## Important Interview Questions

- Difference between Chain and Agent?

## Short Interview Answer

Chains follow predefined workflows, while Agents dynamically choose actions.

## Quick Revision Sheet

### Chain↓FixedAgent↓Dynamic

## LangChain and RAG

This is one of the most important interview topics.

## Workflow

### User Question↓Embedding↓Vector Database↓Retrieve Documents↓Prompt↓LLM↓Answer

LangChain helps connect all components.

## Important Interview Questions

- How is LangChain used in RAG?

## Short Interview Answer

LangChain orchestrates retrieval, prompting, and LLM generation in RAG systems.

## Quick Revision Sheet

### LangChain↓Connects RAG Components

## Real-World Applications

## Chatbots

Customer support.

## RAG Systems

Knowledge retrieval.

## AI Agents

Task automation.

## Research Assistants

Document analysis.

## Business Automation

Workflow automation.

## Advantages of LangChain

## Definition

Benefits of LangChain.

### Easy Development

### Modular Components

### Tool Integration

### Agent Support

### RAG Support

## Important Interview Questions

- Advantages of LangChain?

## Short Interview Answer

LangChain accelerates development by providing reusable components for LLM applications.

## Quick Revision Sheet

### ✓ Easy Development✓ Tools✓ Agents✓ RAG

## Limitations of LangChain

## Definition

Challenges of LangChain.

### Learning Curve

### Additional Complexity

### Performance Overhead

### Frequent Updates

## Important Interview Questions

- Limitations of LangChain?

## Short Interview Answer

LangChain can introduce complexity and may not always be necessary for simple applications.

## Quick Revision Sheet

### ✗ Complexity✗ Learning Curve

## Frequently Asked Interview Questions

## Q1. What is LangChain?

### Answer

A framework for building LLM-powered applications.

## Q2. Why is LangChain needed?

### Answer

To simplify integration of LLMs, prompts, tools, and external systems.

## Q3. What are Prompt Templates?

### Answer

Reusable prompt structures with placeholders.

## Q4. What is a Chain?

### Answer

A sequence of connected operations.

## Q5. What is Memory?

### Answer

A mechanism for storing conversational context.

## Q6. What are Tools?

### Answer

External resources used by LLMs.

## Q7. What is an Agent?

### Answer

A system that decides which actions or tools to use.

## Q8. Difference between Chain and Agent?

### Answer

Chains are fixed workflows; Agents dynamically select actions.

## Q9. How is LangChain used in RAG?

### Answer

It connects retrieval, vector databases, prompts, and LLMs.

## Q10. What are the advantages of LangChain?

### Answer

Easy development, modularity, and integration capabilities.

## Chapter 9.7 Quick Revision Sheet

LangChain↓Framework For LLM AppsCore Components:PromptsLLMsChainsMemoryToolsAgentsChain:Fixed WorkflowAgent:Dynamic WorkflowTools:CalculatorSearchAPIsMemory:Stores ContextRAG:Retrieve↓Generate

## Ultimate Interview Cheat Sheet

LangChainDefinition:Framework For LLM ApplicationsPurpose:Connect AI ComponentsComponents:PromptLLMChainMemoryToolAgentChain:Fixed StepsAgent:Chooses StepsMemory:Stores HistoryTools:External CapabilitiesRAG:Retriever + LLMInterview Tip:LangChain=Glue Between LLM Components

## Top Interview Questions from Chapter 9.7

- What is LangChain?

- Why is LangChain needed?

- What are Prompt Templates?

- What is a Chain?

- What is Memory?

- What are Tools?

- What is an Agent?

- Difference between Chain and Agent?

- How is LangChain used in RAG?

- What are the advantages of LangChain?

### Model Answer

### What is the difference between a Chain and an Agent in LangChain?

A Chain follows a predefined sequence of steps. An Agent is more flexible and dynamically decides which tools or actions to use based on the user's request.

### Progress Check

✓ Chapter 9.1 Large Language Models (LLMs)✓ Chapter 9.2 Prompt Engineering✓ Chapter 9.3 Embeddings✓ Chapter 9.4 Vector Databases✓ Chapter 9.5 Retrieval-Augmented Generation (RAG)✓ Chapter 9.6 Fine-Tuning✓ Chapter 9.7 LangChain

