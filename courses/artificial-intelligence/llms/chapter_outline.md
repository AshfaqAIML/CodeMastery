# LLMs & Prompt Engineering — Chapter Outline

> Course ID `LLMS` · domain `artificial-intelligence` · 12 chapters · 48 lessons (3 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Prompt engineering, RAG, fine-tuning, and the architecture of modern LLM applications. Working with large language models. The course is designed as a complete beginner-to-competency journey: What LLMs Are → Inside the Model → Working with LLM APIs → Prompting Beyond Basics → RAG, Properly → Fine-Tuning Decisions → Evaluation and Quality → Safety, Alignment and Guardrails → Running Models Yourself → LLM Applications That Work → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how large language models work — tokens, pretraining, fine-tuning, RLHF — without inventing certainty.
- Build reliable LLM applications through APIs: structured output, retrieval, evaluation and cost control.
- Design prompts as engineered artefacts and retrieval pipelines that ground answers in real documents.
- Deploy LLM systems responsibly: guardrails, prompt-injection defence, evaluation sets and honest monitoring.

## Complete Chapter Index

### Chapter 1 — What LLMs Are

- **Directory:** `chapters/01-what-llms-are`
- **Purpose:** Establish the mental model and the published skills the site already teaches — what LLMs are, tokens, prompting and RAG at preview level.
- **Learning objectives:**
  - Explain what an LLM is, what it can and cannot do, and where it is already used.
  - Explain tokenization and predict token counts for real strings.
  - Apply the core prompting patterns — instructions, examples and format control — at preview level.
  - Explain RAG as retrieval plus grounded generation at preview level.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** next-word prediction; tokens; prompting preview; RAG preview.
- **Lessons:**
  - 1. Introduction to LLMs *(published)*
  - 2. Tokens, Not Words *(planned)*
  - 3. Prompt Engineering *(published)*
  - 4. Retrieval-Augmented Generation (RAG) *(published)*
  - 5. What This Course Will Cover *(planned)*
- **Practical work:** Learners call an LLM for the first time, tokenize three sentences by hand and prompt the same task three ways.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what an LLM is, what it can and cannot do, and where it is already used?

### Chapter 2 — Inside the Model

- **Directory:** `chapters/02-inside-the-model`
- **Purpose:** Replace mystery with mechanism: pretraining, the transformer stack, alignment steps and why hallucination happens.
- **Learning objectives:**
  - Explain next-token pretraining at internet scale and what it teaches the model.
  - Connect the Deep Learning course's transformer chapter to real LLM sizes.
  - Explain instruction tuning and preference training without formalism.
  - Explain hallucination from the model's mechanics and design around it.
- **Concepts:** pretraining; transformer recap; SFT and RLHF; hallucination causes.
- **Lessons:**
  - 1. Pretraining at a Glance *(planned)*
  - 2. The Transformer Stack, Recapped *(planned)*
  - 3. Fine-Tuning and RLHF in Plain Language *(planned)*
  - 4. Why LLMs Hallucinate *(planned)*
- **Practical work:** Learners annotate a model-card document and trace why a specific hallucinated answer was statistically plausible.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What LLMs Are)
- **Expected competencies:** Can you, in your own words and without notes, explain next-token pretraining at internet scale and what it teaches the model?

### Chapter 3 — Working with LLM APIs

- **Directory:** `chapters/03-working-with-llm-apis`
- **Purpose:** Master the everyday interface: requests, structured output, streaming and the economics of tokens and rate limits.
- **Learning objectives:**
  - Make first calls, choose models and read the full response object.
  - Constrain responses to schemas programs can parse and validate.
  - Stream tokens for responsive interfaces and handle partial failures.
  - Estimate costs per feature and design within provider limits.
- **Concepts:** API basics; structured output; streaming; cost and rate limits.
- **Lessons:**
  - 1. What an API Gives You *(planned)*
  - 2. Structured Output *(planned)*
  - 3. Streaming *(planned)*
  - 4. Cost, Tokens and Rate Limits *(planned)*
- **Practical work:** Learners build a small CLI that extracts structured JSON from messy text and reports its exact token cost.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Inside the Model)
- **Expected competencies:** Can you, in your own words and without notes, make first calls, choose models and read the full response object?

### Chapter 4 — Prompting Beyond Basics

- **Directory:** `chapters/04-prompting-beyond-basics`
- **Purpose:** Turn prompting from folklore into engineering: patterns, examples, reasoning steps and diagnosing failures.
- **Learning objectives:**
  - Apply role, context, constraint and output patterns that survive contact with real tasks.
  - Choose examples that teach the pattern without leaking the answer.
  - Ask for structured reasoning where it earns accuracy and skip it where it only adds cost.
  - Diagnose prompt failures into instruction, knowledge and formatting causes.
- **Concepts:** prompt patterns; few-shot design; chain of thought; failure analysis.
- **Lessons:**
  - 1. Prompt Patterns That Work *(planned)*
  - 2. Few-Shot Examples *(planned)*
  - 3. Reasoning Steps *(planned)*
  - 4. Failures and Fixes *(planned)*
- **Practical work:** Learners A/B three prompt variants on a fixed 20-case set and record accuracy deltas honestly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Working with LLM APIs)
- **Expected competencies:** Can you, in your own words and without notes, apply role, context, constraint and output patterns that survive contact with real tasks?

### Chapter 5 — RAG, Properly

- **Directory:** `chapters/05-rag-properly`
- **Purpose:** Take the published RAG preview to production depth: chunking, embeddings, vector search, the assembled pipeline and its evaluation.
- **Learning objectives:**
  - Turn the preview into the full design problem: grounding, freshness and citations.
  - Split documents at honest boundaries and explain chunk-size trade-offs.
  - Build and query a vector index and interpret similarity scores.
  - Assemble retrieval, prompting, generation and citation into one pipeline.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** chunking; embeddings; vector search; end-to-end RAG; RAG evaluation.
- **Lessons:**
  - 1. Why RAG Exists, Revisited *(planned)*
  - 2. Chunking Documents *(planned)*
  - 3. Embeddings and Vector Search *(planned)*
  - 4. A Working RAG Pipeline *(planned)*
  - 5. Evaluating RAG Answers *(planned)*
- **Practical work:** Learners build a complete RAG pipeline over a real document set and grade its answers with a citation audit.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Prompting Beyond Basics)
- **Expected competencies:** Can you, in your own words and without notes, turn the preview into the full design problem: grounding, freshness and citations?

### Chapter 6 — Fine-Tuning Decisions

- **Directory:** `chapters/06-fine-tuning-decisions`
- **Purpose:** Decide deliberately whether to fine-tune, prepare the data honestly, run the process and measure real improvement.
- **Learning objectives:**
  - Choose between prompting, RAG and fine-tuning with a decision guide.
  - Curate format-consistent examples and clean them like production data.
  - Execute a small fine-tuning job and monitor its training curves.
  - Prove the fine-tune beat the baseline on held-out tasks, or revert.
- **Concepts:** when to fine-tune; training data prep; running fine-tunes; measurement.
- **Lessons:**
  - 1. When to Fine-Tune — and When Not To *(planned)*
  - 2. Preparing Training Data *(planned)*
  - 3. Running a Fine-Tune *(planned)*
  - 4. Measuring Improvement *(planned)*
- **Practical work:** Learners fine-tune a small model on 100 curated examples and compare it against prompting on the same eval set.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (RAG, Properly)
- **Expected competencies:** Can you, in your own words and without notes, choose between prompting, RAG and fine-tuning with a decision guide?

### Chapter 7 — Evaluation and Quality

- **Directory:** `chapters/07-evaluation-and-quality`
- **Purpose:** Give LLM work a spine: eval sets, judged comparisons, regression tests and the role of human review.
- **Learning objectives:**
  - Collect representative tasks with graded expected behaviours.
  - Use model judging with known biases, controls and spot audits.
  - Run the suite on every change and stop silent quality decay.
  - Design sampling reviews that catch what automated judging misses.
- **Concepts:** eval sets; model-as-judge caveats; regression testing; human review.
- **Lessons:**
  - 1. Building an Eval Set *(planned)*
  - 2. LLM-as-Judge, Carefully *(planned)*
  - 3. Regression Testing *(planned)*
  - 4. Human Review *(planned)*
- **Practical work:** Learners build a 50-case eval suite with an automated judge, then audit three of the judge's own mistakes.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Fine-Tuning Decisions)
- **Expected competencies:** Can you, in your own words and without notes, collect representative tasks with graded expected behaviours?

### Chapter 8 — Safety, Alignment and Guardrails

- **Directory:** `chapters/08-safety-alignment-and-guardrails`
- **Purpose:** Ship without causing harm: alignment in plain language, prompt injection and the filter-and-permission layers that protect systems.
- **Learning objectives:**
  - Explain alignment training and its limits in everyday language.
  - Explain and defend against instructions smuggled through data, tools and retrieved text.
  - Layer input and output filtering proportionate to real risk.
  - Ship with disclosure, monitoring and a rollback path.
- **Concepts:** alignment; prompt injection; content filtering; responsible deployment.
- **Lessons:**
  - 1. What Alignment Means *(planned)*
  - 2. Prompt Injection *(planned)*
  - 3. Content Filters and Policies *(planned)*
  - 4. Responsible Deployment *(planned)*
- **Practical work:** Learners attack their own app with three injection payloads and document the mitigations that stop them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Evaluation and Quality)
- **Expected competencies:** Can you, in your own words and without notes, explain alignment training and its limits in everyday language?

### Chapter 9 — Running Models Yourself

- **Directory:** `chapters/09-running-models-yourself`
- **Purpose:** Understand the self-hosting option: open-weights models, local inference, quantisation and when self-hosting wins.
- **Learning objectives:**
  - Explain what open weights give and what still hides inside serving systems.
  - Run a model locally and fit it to a real hardware budget.
  - Explain trading precision for size and measure the quality cost.
  - Decide self-hosting on privacy, cost and control grounds with honest numbers.
- **Concepts:** open weights; local inference; quantization; self-host decisions.
- **Lessons:**
  - 1. Open-Weights Models *(planned)*
  - 2. Local Inference *(planned)*
  - 3. Quantization, Gently *(planned)*
  - 4. When to Self-Host *(planned)*
- **Practical work:** Learners run a small open-weights model locally at two quantisation levels and compare quality against an API model.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Safety, Alignment and Guardrails)
- **Expected competencies:** Can you, in your own words and without notes, explain what open weights give and what still hides inside serving systems?

### Chapter 10 — LLM Applications That Work

- **Directory:** `chapters/10-llm-applications-that-work`
- **Purpose:** Assemble the skills into the application families that are actually succeeding: assistants, extraction, coding help and workflows.
- **Learning objectives:**
  - Design multi-turn assistants with memory, personas and escalation.
  - Produce structured outputs from long documents with verifiable fidelity.
  - Use LLMs for code with review discipline and tests as the safety net.
  - Orchestrate LLM steps with retries, caching and intermediate validation.
- **Concepts:** chat systems; summarisation and extraction; coding assistants; workflow orchestration.
- **Lessons:**
  - 1. Assistants and Chat Done Well *(planned)*
  - 2. Summarisation and Extraction *(planned)*
  - 3. Coding Assistants *(planned)*
  - 4. Multi-Step Workflows *(planned)*
- **Practical work:** Learners build one small application from each of two families and evaluate both against fixed criteria.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Running Models Yourself)
- **Expected competencies:** Can you, in your own words and without notes, design multi-turn assistants with memory, personas and escalation?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Ship one complete, evaluated LLM application — retrieval-grounded, cost-aware and regression-tested.
- **Learning objectives:**
  - Specify the task, users, grounding sources, success metrics and budget.
  - Implement the full pipeline with structured output and citations.
  - Deliver the app plus its regression suite and an honest limits page.
- **Concepts:** application design; RAG-backed build; shipping with evals.
- **Lessons:**
  - 1. Design Your LLM Application *(planned)*
  - 2. Build the RAG-Backed Pipeline *(planned)*
  - 3. Ship with Evals *(planned)*
- **Practical work:** Learners ship their application with a documented eval suite, cost report and failure-case analysis.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (LLM Applications That Work)
- **Expected competencies:** Can you, in your own words and without notes, specify the task, users, grounding sources, success metrics and budget?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner at the AI Agents or Deep Learning course for the next layer.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue into AI Agents or Deep Learning with an honest self-read.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where LLM Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their capstone as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What LLMs Are
  ↓ 2. Inside the Model
  ↓ 3. Working with LLM APIs
  ↓ 4. Prompting Beyond Basics
  ↓ 5. RAG, Properly
  ↓ 6. Fine-Tuning Decisions
  ↓ 7. Evaluation and Quality
  ↓ 8. Safety, Alignment and Guardrails
  ↓ 9. Running Models Yourself
  ↓ 10. LLM Applications That Work
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners call an LLM for the first time, tokenize three sentences by hand and prompt the same task three ways.
- Chapter 2: Learners annotate a model-card document and trace why a specific hallucinated answer was statistically plausible.
- Chapter 3: Learners build a small CLI that extracts structured JSON from messy text and reports its exact token cost.
- Chapter 4: Learners A/B three prompt variants on a fixed 20-case set and record accuracy deltas honestly.
- Chapter 5: Learners build a complete RAG pipeline over a real document set and grade its answers with a citation audit.
- Chapter 6: Learners fine-tune a small model on 100 curated examples and compare it against prompting on the same eval set.
- Chapter 7: Learners build a 50-case eval suite with an automated judge, then audit three of the judge's own mistakes.
- Chapter 8: Learners attack their own app with three injection payloads and document the mitigations that stop them.
- Chapter 9: Learners run a small open-weights model locally at two quantisation levels and compare quality against an API model.
- Chapter 10: Learners build one small application from each of two families and evaluate both against fixed criteria.
- Chapter 11: Learners ship their application with a documented eval suite, cost report and failure-case analysis.
- Chapter 12: Learners complete the consolidated assessment and demo their capstone as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important LLMs & Prompt Engineering terminology (for example: next-word prediction, tokens, prompting preview, RAG preview, pretraining, transformer recap, SFT and RLHF, hallucination causes) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The official documentation of the major public LLM APIs (their developer portals) — grounding for all hands-on work.
- The From Neurons to GPT course in this repository for model internals.
- Anthropic's prompt-engineering documentation (docs.anthropic.com) — a well-written public reference on prompt design.
- Stanford CS336 Language Modeling from Scratch lecture notes (where publicly available) for pretraining depth.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches practical LLM engineering. Neural fundamentals live in Deep Learning; agent-style multi-step systems live in the AI Agents course; this course owns prompting, RAG, fine-tuning decisions and evaluation.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
