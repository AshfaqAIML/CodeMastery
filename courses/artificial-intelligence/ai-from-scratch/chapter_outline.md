# AI From Scratch — Chapter Outline

> Course ID `AI-FROM-SCRATCH` · domain `artificial-intelligence` · 2 chapters · 17 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn artificial intelligence from first principles: Python, mathematics, data, machine learning, deep learning, vision, NLP, transformers, generative AI, RAG, agents, deployment and AI system design.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Work through every chapter in order and complete each lesson's practice material.

## Complete Chapter Index

### Chapter 1 — Part 1 — Chapters 1–12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. AI Fundamentals and Your Roadmap — Artificial intelligence is the broad goal of making systems perform tasks that normally need human judgment. Machine learning is one way to do it: a program learns a pattern from examples instead of receiving every rule by hand.
  - 2. Mathematics for AI Without Fear — You do not need to memorize formulas before you can build. Learn each tool through the job it does: vectors represent examples, probability represents uncertainty, statistics summarizes evidence, and calculus tells a model how to improve.
  - 3. Python and Data Handling for AI — Use Python to inspect, clean and transform data before modelling. A small, reproducible notebook or script is more valuable than an unexplained model.
  - 4. Machine Learning Fundamentals — Supervised learning maps features to known labels. Unsupervised learning searches for structure without labels. Your first target should be a trustworthy baseline, not the most fashionable algorithm.
  - 5. Supervised Learning Algorithms — Start with linear and logistic regression, then compare local methods, trees and ensembles. There is no universally best model; data size, interpretability, latency and error cost all matter.
  - 6. Unsupervised Learning and Representation — Unsupervised learning helps explore data, compress features, and discover groups. Treat discovered groups as hypotheses to validate, not automatic truth.
  - 7. Evaluation, Features and Improvement — Good evaluation connects model errors to the decision being made. Feature engineering converts raw information into useful, available-at-prediction-time signals.
  - 8. Deep Learning and Neural Networks — A neuron computes a weighted sum, adds a bias, then applies an activation. A network stacks these transformations to learn complex patterns. Training means reducing a loss with gradient-based optimization.
  - 9. Computer Vision — Images are arrays of pixel values. A color image usually has red, green and blue channels. Vision systems must handle lighting, viewpoint, backgrounds and data quality.
  - 10. Natural Language Processing — NLP converts text into representations a model can use while preserving enough meaning for the task. Meaning depends on context, language, domain and the people represented in the data.
  - 11. Transformers From Intuition to Architecture — Transformers use attention instead of processing every token strictly one at a time. This makes training highly parallel and gives the model flexible access to context.
  - 12. Generative AI and LLM Fundamentals — Generative models learn a distribution that can produce new text, images, audio or structured content. Large language models predict the next token repeatedly, then are adapted to be useful in conversation and tools.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Generative AI and LLM Fundamentals” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 — Chapters 13–17

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 17 of AI From Scratch.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Retrieval-Augmented Generation (RAG) — RAG retrieves relevant information at request time and supplies it to an LLM. It is useful when knowledge changes, needs citations, or must come from trusted private documents.
  - 2. AI Agents and Tool-Using Workflows — An AI agent observes context, selects a next action, may call a tool, records the result, and decides whether to continue. A chatbot can be an agent, but an agent differs by reliably acting through bounded tools and workflows.
  - 3. Deployment and MLOps Fundamentals — Serving a model safely needs more than saving weights. You need versioned artifacts, an API contract, reproducible environments, observability, security and a rollback plan.
  - 4. AI System Design — A robust AI system makes requirements, data flow, storage, model boundaries, APIs, caching, monitoring and failure handling explicit before implementation.
  - 5. Real-World Projects and Interview Preparation — Projects demonstrate your ability to define a problem, make choices, evaluate results and communicate limitations. Build fewer projects with clearer evidence rather than many cloned notebooks.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Real-World Projects and Interview Preparation” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Part 1 — Chapters 1–12
  ↓
Chapter 2: Part 2 — Chapters 13–17

END

## Practical Work

Worked examples, dry runs, practice problems and project work are embedded inside the lesson manuscripts themselves (the course was authored that way). Learners should type out and run every example, then attempt each exercise before reading its solution or recorded takeaways.

## Assessment Framework

Assessment is continuous and embedded: every lesson carries recorded learning objectives, key takeaways and — where the author provided them — self-assessment prompts. A chapter is mastered when a learner can explain its concepts in their own words and pass every lesson's self-check without looking back.

## Glossary Requirements

Important terminology must be explained in simple language the first time it appears. The lesson manuscripts already follow this rule (each chapter introduces and defines its own terms); future chapter generation must continue to explain every new term on first use.

## Learning Resources

- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.
- The provenance of this library is documented in `docs/COURSE_MIGRATION_MAP.md`.
- Always prefer official documentation for technical claims; never fabricate citations (see the course README's research policy).

## Scope Boundaries

This course teaches AI From Scratch as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **2** (programme limit is 25 — within limit).
