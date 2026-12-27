# AI Agents — Chapter Outline

> Course ID `AI-AGENTS` · domain `artificial-intelligence` · 12 chapters · 45 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn AI agents: tool use, planning, memory, multi-step reasoning, and the patterns for building systems where LLMs act rather than just answer. LLMs that take actions to achieve goals. The course is designed as a complete beginner-to-competency journey: What AI Agents Are → Tool Use → Planning → Memory → Knowledge and Retrieval → Multi-Agent Systems → Agents in the Wild → Reliability and Control → Evaluating Agents → Frameworks and Stacks → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what an AI agent is, how it differs from a plain LLM call, and when an agent is the right solution.
- Build a working single agent that uses tools, keeps memory, plans multi-step work and recovers from failure.
- Add reliability to agent systems: guardrails, human-in-the-loop checkpoints, logging and evaluation.
- Design a multi-agent workflow with clear roles and know when the extra agents are not worth it.

## Complete Chapter Index

### Chapter 1 — What AI Agents Are

- **Directory:** `chapters/01-what-ai-agents-are`
- **Purpose:** Define the agent precisely: a model in a loop with tools and memory, then build the smallest possible one by hand in the first chapter.
- **Learning objectives:**
  - Explain what an AI agent is and how it differs from a plain LLM call.
  - Name the four parts of every agent: model, tools, memory and the loop that connects them.
  - Decide when a one-shot LLM call is enough and when a loop genuinely earns its complexity.
  - Build a minimal working agent loop from scratch and trace one full run on paper.
- **Concepts:** agents vs one-shot LLM calls; agent anatomy; the agent loop.
- **Lessons:**
  - 1. Introduction to AI Agents *(published)*
  - 2. Anatomy of an Agent *(planned)*
  - 3. Agents versus Single Calls *(planned)*
  - 4. Your First Hand-Built Agent *(planned)*
- **Practical work:** Learners build a 30-line hand-rolled agent loop in Python that answers a multi-step question with a calculator tool.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what an AI agent is and how it differs from a plain LLM call?

### Chapter 2 — Tool Use

- **Directory:** `chapters/02-tool-use`
- **Purpose:** Give the agent hands: define tools clearly, let the model choose them, and survive their failures gracefully.
- **Learning objectives:**
  - Explain how a model selects a tool from a description and argument schema.
  - Write tool names, descriptions and schemas that a model can choose between reliably.
  - Wire real tool calls into the agent loop and parse their results safely.
  - Feed tool failures back to the agent so it retries or changes strategy instead of crashing.
- **Concepts:** tool definitions; function calling; schemas; error handling.
- **Lessons:**
  - 1. Teaching a Model to Use Tools *(planned)*
  - 2. Defining Tools Well *(planned)*
  - 3. Function Calling in Practice *(planned)*
  - 4. Handling Tool Errors *(planned)*
- **Practical work:** Learners give their agent three tools (calculator, file reader, web lookup), trace wrong-tool choices and add repair prompts.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What AI Agents Are)
- **Expected competencies:** Can you, in your own words and without notes, explain how a model selects a tool from a description and argument schema?

### Chapter 3 — Planning

- **Directory:** `chapters/03-planning`
- **Purpose:** Teach agents to think ahead: decompose a goal, act step by step, and notice when the plan has stopped working.
- **Learning objectives:**
  - Explain why multi-step goals defeat single prompts and what planning adds.
  - Implement the ReAct pattern and read its traces like a debugging log.
  - Break goals into ordered sub-tasks the agent can actually verify.
  - Detect loops and dead ends, and add honest stopping conditions with partial results.
- **Concepts:** task decomposition; ReAct-style reasoning; plan revising; stopping conditions.
- **Lessons:**
  - 1. Why Planning Is Needed *(planned)*
  - 2. Reason, Act, Observe *(planned)*
  - 3. Decomposition Strategies *(planned)*
  - 4. When Plans Go Wrong *(planned)*
- **Practical work:** Learners implement a ReAct-style think/act/observe trace and debug an agent that loops forever on a hard goal.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Tool Use)
- **Expected competencies:** Can you, in your own words and without notes, explain why multi-step goals defeat single prompts and what planning adds?

### Chapter 4 — Memory

- **Directory:** `chapters/04-memory`
- **Purpose:** Let agents remember: separate the conversation, the task state and long-term knowledge, then choose storage honestly.
- **Learning objectives:**
  - Distinguish working notes the agent keeps from durable knowledge it reuses.
  - Explain what a context window holds and design for running out of it.
  - Store and retrieve past knowledge on demand instead of pasting everything in.
  - Track task progress in explicit structured state rather than vague prose.
- **Concepts:** short-term vs long-term memory; context limits; retrieval as memory; structured state.
- **Lessons:**
  - 1. Short-Term and Long-Term Memory *(planned)*
  - 2. Context Windows and Their Limits *(planned)*
  - 3. Retrieval as Memory *(planned)*
  - 4. Structured State *(planned)*
- **Practical work:** Learners add a scratchpad and a long-term store to their agent, then measure what fits in the context window before overflow.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Planning)
- **Expected competencies:** Can you, in your own words and without notes, distinguish working notes the agent keeps from durable knowledge it reuses?

### Chapter 5 — Knowledge and Retrieval

- **Directory:** `chapters/05-knowledge-and-retrieval`
- **Purpose:** Give agents facts beyond their training: applied retrieval, source tracking and keeping knowledge current.
- **Learning objectives:**
  - Decide which knowledge belongs in the prompt, in retrieval or in a tool.
  - Apply embedding search to answer questions from a document set.
  - Explain update strategies so the agent stops confidently citing stale facts.
  - Make the agent show its evidence and teach users to check it.
- **Concepts:** grounding; vector search applied; freshness; citations.
- **Lessons:**
  - 1. What the Agent Should Know *(planned)*
  - 2. Vector Search, Applied *(planned)*
  - 3. Keeping Knowledge Fresh *(planned)*
  - 4. Citing Sources *(planned)*
- **Practical work:** Learners connect a small document store to their agent and make every answer quote its source.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Memory)
- **Expected competencies:** Can you, in your own words and without notes, decide which knowledge belongs in the prompt, in retrieval or in a tool?

### Chapter 6 — Multi-Agent Systems

- **Directory:** `chapters/06-multi-agent-systems`
- **Purpose:** Explore teams of agents: splitting roles, passing work and knowing when the second agent is not worth the trouble.
- **Learning objectives:**
  - Explain what separate roles buy and what they cost in debugging and latency.
  - Define specialised agents and pass tasks between them with clean interfaces.
  - Compare shared-state, message-passing and orchestrator designs with examples.
  - Recognise multi-agent over-engineering and consolidate back down deliberately.
- **Concepts:** role design; handoffs; communication patterns; complexity cost.
- **Lessons:**
  - 1. Why Multiple Agents *(planned)*
  - 2. Roles and Handoffs *(planned)*
  - 3. Communication Patterns *(planned)*
  - 4. When One Agent Is Enough *(planned)*
- **Practical work:** Learners convert their single agent into a two-agent planner/worker pair, then honestly compare both versions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Knowledge and Retrieval)
- **Expected competencies:** Can you, in your own words and without notes, explain what separate roles buy and what they cost in debugging and latency?

### Chapter 7 — Agents in the Wild

- **Directory:** `chapters/07-agents-in-the-wild`
- **Purpose:** Study real shipped agents — coding assistants, research agents, support automation — and extract the design lessons.
- **Learning objectives:**
  - Explain how agentic coding tools read a codebase, propose edits and run tests.
  - Explain how search-and-summarise agents plan, gather and cite.
  - Explain how constrained support agents stay safe inside narrow policies.
  - Extract recurring design lessons from real agent products and their public post-mortems.
- **Concepts:** coding assistants; research agents; support automation; product lessons.
- **Lessons:**
  - 1. Coding Assistants *(planned)*
  - 2. Research and Reporting Agents *(planned)*
  - 3. Support and Operations Agents *(planned)*
  - 4. Lessons from Shipped Products *(planned)*
- **Practical work:** Learners reverse-engineer a public agent product into loop, tools, memory and guardrails on a whiteboard.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Multi-Agent Systems)
- **Expected competencies:** Can you, in your own words and without notes, explain how agentic coding tools read a codebase, propose edits and run tests?

### Chapter 8 — Reliability and Control

- **Directory:** `chapters/08-reliability-and-control`
- **Purpose:** Harden the agent: guardrails, sandboxing, human checkpoints and the monitoring that makes behaviour debuggable.
- **Learning objectives:**
  - Constrain outputs with schemas, validators and refusal paths that fail visibly.
  - Insert approval checkpoints where mistakes are expensive.
  - Give tools least-privilege access so a bad action cannot do real damage.
  - Log every step so a failing agent can be debugged from its trace.
- **Concepts:** hallucination and guardrails; human-in-the-loop; sandboxing; observability.
- **Lessons:**
  - 1. Hallucination and Guardrails *(planned)*
  - 2. Human-in-the-Loop *(planned)*
  - 3. Sandboxing and Permissions *(planned)*
  - 4. Monitoring and Logging *(planned)*
- **Practical work:** Learners add a spend limit, a dangerous-action confirmation gate and structured logging to their agent.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Agents in the Wild)
- **Expected competencies:** Can you, in your own words and without notes, constrain outputs with schemas, validators and refusal paths that fail visibly?

### Chapter 9 — Evaluating Agents

- **Directory:** `chapters/09-evaluating-agents`
- **Purpose:** Define success numerically for behaviour that is hard to test: eval sets, automated checks and the cost dimension.
- **Learning objectives:**
  - Turn vague quality goals into measurable task-level success criteria.
  - Collect real tasks with known outcomes and keep them out of your prompts.
  - Catch regressions with repeatable checks and judged runs.
  - Account for tokens, tool calls and latency, and report cost per completed task.
- **Concepts:** eval sets; task success metrics; automated checks; cost accounting.
- **Lessons:**
  - 1. What Success Means for an Agent *(planned)*
  - 2. Building a Test Set *(planned)*
  - 3. Automated Checks *(planned)*
  - 4. The Cost Dimension *(planned)*
- **Practical work:** Learners build a 20-case eval set for their agent, score two design variants and compute cost per success.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Reliability and Control)
- **Expected competencies:** Can you, in your own words and without notes, turn vague quality goals into measurable task-level success criteria?

### Chapter 10 — Frameworks and Stacks

- **Directory:** `chapters/10-frameworks-and-stacks`
- **Purpose:** Place hand-built understanding inside the ecosystem: what frameworks add, how to choose one, and what to keep hand-rolled.
- **Learning objectives:**
  - Explain the loop plumbing frameworks provide and the control they take away.
  - Rebuild a working agent with a mainstream open-source framework.
  - Evaluate stacks on observability, control and team familiarity, with reasons.
- **Concepts:** why frameworks exist; framework tour; choosing a stack.
- **Lessons:**
  - 1. Why Frameworks Exist *(planned)*
  - 2. Building with a Popular Framework *(planned)*
  - 3. Choosing Your Stack *(planned)*
- **Practical work:** Learners re-implement their capstone agent in one popular framework and write a comparison of both builds.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Evaluating Agents)
- **Expected competencies:** Can you, in your own words and without notes, explain the loop plumbing frameworks provide and the control they take away?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Design, build, harden and demo one complete agent that solves a real recurring task in the learner's own life.
- **Learning objectives:**
  - Choose a real task and specify its tools, memory, guardrails and success criteria.
  - Implement the agent and pass its 20-case eval set with cost reported.
  - Demonstrate the agent honestly, including its failure cases and fixes.
- **Concepts:** agent design; hardening; demo and write-up.
- **Lessons:**
  - 1. Design Your Agent *(planned)*
  - 2. Build and Harden It *(planned)*
  - 3. Demo and Write-Up *(planned)*
- **Practical work:** Learners ship an agent with tools, memory, guardrails, an eval set and a one-page design document.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Frameworks and Stacks)
- **Expected competencies:** Can you, in your own words and without notes, choose a real task and specify its tools, memory, guardrails and success criteria?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner toward the deeper Agentic AI course or production agent work.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose the deeper Agentic AI course or production agent work with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Agents Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and grade their capstone against the course checklist.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What AI Agents Are
  ↓ 2. Tool Use
  ↓ 3. Planning
  ↓ 4. Memory
  ↓ 5. Knowledge and Retrieval
  ↓ 6. Multi-Agent Systems
  ↓ 7. Agents in the Wild
  ↓ 8. Reliability and Control
  ↓ 9. Evaluating Agents
  ↓ 10. Frameworks and Stacks
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners build a 30-line hand-rolled agent loop in Python that answers a multi-step question with a calculator tool.
- Chapter 2: Learners give their agent three tools (calculator, file reader, web lookup), trace wrong-tool choices and add repair prompts.
- Chapter 3: Learners implement a ReAct-style think/act/observe trace and debug an agent that loops forever on a hard goal.
- Chapter 4: Learners add a scratchpad and a long-term store to their agent, then measure what fits in the context window before overflow.
- Chapter 5: Learners connect a small document store to their agent and make every answer quote its source.
- Chapter 6: Learners convert their single agent into a two-agent planner/worker pair, then honestly compare both versions.
- Chapter 7: Learners reverse-engineer a public agent product into loop, tools, memory and guardrails on a whiteboard.
- Chapter 8: Learners add a spend limit, a dangerous-action confirmation gate and structured logging to their agent.
- Chapter 9: Learners build a 20-case eval set for their agent, score two design variants and compute cost per success.
- Chapter 10: Learners re-implement their capstone agent in one popular framework and write a comparison of both builds.
- Chapter 11: Learners ship an agent with tools, memory, guardrails, an eval set and a one-page design document.
- Chapter 12: Learners complete the consolidated assessment and grade their capstone against the course checklist.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important AI Agents terminology (for example: agents vs one-shot LLM calls, agent anatomy, the agent loop, tool definitions, function calling, schemas, error handling, task decomposition) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Agentic AI course (this repository, computer-science/AI domain) — the deeper 30-lesson treatment of the same ideas.
- Anthropic's published engineering blog posts on building effective agents (anthropic.com/engineering).
- OpenAI's function-calling and tool-use documentation (platform.openai.com/docs).
- The LLMs & Prompt Engineering course in this domain for the underlying model skills.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches agent architecture and construction. Prompt-engineering fundamentals live in the LLMs course; the deeper Agentic AI course in this library can be read afterwards for advanced patterns and worked transcripts.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
