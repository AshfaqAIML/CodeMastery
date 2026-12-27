# Generative AI — Chapter Outline

> Course ID `GENERATIVE-AI` · domain `artificial-intelligence` · 11 chapters · 42 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master generative AI: diffusion models, GANs, VAEs, autoregressive LLMs, and the techniques for steering, evaluating, and deploying generative systems. Models that create text, images, audio, and code. The course is designed as a complete beginner-to-competency journey: What Generative AI Is → How Generation Works → Text Generation in Practice → Image Generation in Practice → Audio and Video → Multimodal Generative AI → Building Generative Applications → Evaluating Generated Content → Real-World Uses and Limits → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how generative models create text, images, audio and video, and what 'generative' actually means.
- Use the major generative modalities productively and control their outputs reliably.
- Build a small generative application with guardrails, evaluation and responsible-use checks.
- Recognise the ethical, legal and quality limits of generated content and design workflows around them.

## Complete Chapter Index

### Chapter 1 — What Generative AI Is

- **Directory:** `chapters/01-what-generative-ai-is`
- **Purpose:** Define generation against classification, tour the four modalities and set up the course's hands-on rhythm.
- **Learning objectives:**
  - Explain what generative AI is and what it genuinely creates.
  - Distinguish models that judge from models that create, with everyday analogies.
  - Name the text, image, audio and video families and their leading examples.
  - Set up the tooling rhythm of running, comparing and critiquing generated outputs.
- **Concepts:** generative vs discriminative; modality families; course method.
- **Lessons:**
  - 1. Introduction to Generative AI *(published)*
  - 2. Generative versus Discriminative Models *(planned)*
  - 3. The Generative Families *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners run one small generator in each modality and log what surprised them in each output.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what generative AI is and what it genuinely creates?

### Chapter 2 — How Generation Works

- **Directory:** `chapters/02-how-generation-works`
- **Purpose:** Open the black box just enough: prediction, diffusion, sampling controls and the geometry of latent space.
- **Learning objectives:**
  - Explain how prediction models became generation models.
  - Explain iterative denoising with a blurry-to-sharp photo analogy.
  - Control randomness in generation and predict its effect on outputs.
  - Explain generated content as movement through a learned map of possibilities.
- **Concepts:** next-token prediction; diffusion; temperature and sampling; latent space.
- **Lessons:**
  - 1. Learning to Predict, Then Learning to Create *(planned)*
  - 2. Diffusion, Gently *(planned)*
  - 3. Sampling and Temperature *(planned)*
  - 4. Latent Space Intuition *(planned)*
- **Practical work:** Learners generate images at several noise steps and text at several temperatures, and write what changed and why.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Generative AI Is)
- **Expected competencies:** Can you, in your own words and without notes, explain how prediction models became generation models?

### Chapter 3 — Text Generation in Practice

- **Directory:** `chapters/03-text-generation-in-practice`
- **Purpose:** Get genuinely good at working with generated text: control, structure, long documents and data-safe output.
- **Learning objectives:**
  - Steer style, audience and layout with prompt structure and examples.
  - Keep multi-page generated documents consistent with plan-then-write workflows.
  - Generate valid JSON and constrained formats for programs to consume.
  - Treat generated claims as drafts and build verification steps.
- **Concepts:** tone and format control; long-form coherence; structured outputs; fact care.
- **Lessons:**
  - 1. Controlling Tone and Format *(planned)*
  - 2. Long-Form Coherence *(planned)*
  - 3. Structured Text and Data *(planned)*
  - 4. Facts, Hallucination and Verification *(planned)*
- **Practical work:** Learners produce the same deliverable three ways — raw prompt, structured outline, schema-constrained — and compare.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (How Generation Works)
- **Expected competencies:** Can you, in your own words and without notes, steer style, audience and layout with prompt structure and examples?

### Chapter 4 — Image Generation in Practice

- **Directory:** `chapters/04-image-generation-in-practice`
- **Purpose:** Generate useful images deliberately: how the models read prompts, controlling style, and editing existing pictures.
- **Learning objectives:**
  - Write image prompts the model interprets predictably.
  - Drive style and composition with references and parameters.
  - Modify parts of existing images and blend generated regions believably.
  - Apply consent, likeness and disclosure norms to every generated image.
- **Concepts:** image prompts; style control; editing and inpainting; consent and realism.
- **Lessons:**
  - 1. How Image Models Read Prompts *(planned)*
  - 2. Style, Composition and Control *(planned)*
  - 3. Editing and Inpainting *(planned)*
  - 4. Ethics of Synthetic Imagery *(planned)*
- **Practical work:** Learners produce a brand-consistent asset set, then edit one image with inpainting while documenting its provenance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Text Generation in Practice)
- **Expected competencies:** Can you, in your own words and without notes, write image prompts the model interprets predictably?

### Chapter 5 — Audio and Video

- **Directory:** `chapters/05-audio-and-video`
- **Purpose:** Extend generation to sound and motion: voices, music, and the fast-moving world of generated video.
- **Learning objectives:**
  - Generate speech and explain the consent rules around cloned voices.
  - Generate usable music beds and effects and judge their quality honestly.
  - Generate short clips and understand current limits of length and physics.
  - Label synthetic audio and video so audiences are never deceived.
- **Concepts:** speech synthesis; voice consent; music generation; video generation.
- **Lessons:**
  - 1. Speech Synthesis and Voice Cloning *(planned)*
  - 2. Music and Sound *(planned)*
  - 3. Video Generation, Gently *(planned)*
  - 4. Disclosure for Synthetic Media *(planned)*
- **Practical work:** Learners generate a narrated audio clip and a short b-roll video clip, and write a responsible-use note for each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Image Generation in Practice)
- **Expected competencies:** Can you, in your own words and without notes, generate speech and explain the consent rules around cloned voices?

### Chapter 6 — Multimodal Generative AI

- **Directory:** `chapters/06-multimodal-generative-ai`
- **Purpose:** Work across modalities at once: models that see, hear, read and write, and the applications they unlock.
- **Learning objectives:**
  - Explain models that handle several input and output types in one system.
  - Use image understanding to caption, extract and answer questions.
  - Chain modalities so one output feeds another model's input.
  - Assemble a small cross-modal application end to end.
- **Concepts:** multimodal models; image understanding plus generation; any-to-any workflows.
- **Lessons:**
  - 1. What Multimodal Means *(planned)*
  - 2. Seeing and Describing *(planned)*
  - 3. Any-to-Any Workflows *(planned)*
  - 4. Building a Multimodal Demo *(planned)*
- **Practical work:** Learners build a demo that takes an image in and produces a styled text-plus-image response out.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Audio and Video)
- **Expected competencies:** Can you, in your own words and without notes, explain models that handle several input and output types in one system?

### Chapter 7 — Building Generative Applications

- **Directory:** `chapters/07-building-generative-applications`
- **Purpose:** Move from prompting to engineering: stacks, guardrails, moderation, and the cost/latency budgets real products need.
- **Learning objectives:**
  - Name the layers between a user and a model in production apps.
  - Treat prompts as versioned code with tests and reviews.
  - Filter harmful inputs and validate outputs before users see them.
  - Engineer within real per-request budgets and cache deliberately.
- **Concepts:** application stack; prompting as programming; guardrails; cost and latency.
- **Lessons:**
  - 1. The Generative Application Stack *(planned)*
  - 2. Prompting as Programming *(planned)*
  - 3. Guardrails and Moderation *(planned)*
  - 4. Cost and Latency Budgets *(planned)*
- **Practical work:** Learners wrap a generator in a small application with input moderation, output validation and cost logging.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Multimodal Generative AI)
- **Expected competencies:** Can you, in your own words and without notes, name the layers between a user and a model in production apps?

### Chapter 8 — Evaluating Generated Content

- **Directory:** `chapters/08-evaluating-generated-content`
- **Purpose:** Judge what generation quality means: automatic checks, bias awareness, provenance and human feedback.
- **Learning objectives:**
  - Build and apply a task-specific rubric instead of gut feel.
  - Audit outputs for skewed representation and mitigate at the prompt and pipeline level.
  - Track content origin and check generated work against sources.
  - Collect and use real user feedback to improve generation workflows.
- **Concepts:** quality criteria; bias and stereotypes; provenance and plagiarism; human feedback.
- **Lessons:**
  - 1. Judging Generated Content *(planned)*
  - 2. Bias and Stereotypes *(planned)*
  - 3. Provenance and Plagiarism *(planned)*
  - 4. Human Feedback Loops *(planned)*
- **Practical work:** Learners build a rubric, score 30 generated artefacts, and audit one set for bias patterns.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Building Generative Applications)
- **Expected competencies:** Can you, in your own words and without notes, build and apply a task-specific rubric instead of gut feel?

### Chapter 9 — Real-World Uses and Limits

- **Directory:** `chapters/09-real-world-uses-and-limits`
- **Purpose:** Map honest terrain: where generative AI already earns its keep, and where using it is a mistake.
- **Learning objectives:**
  - Explain where generation accelerates writing, art and marketing honestly.
  - Explain how developers and designers use generation without outsourcing judgement.
  - Explain generative tools as tutors and practice partners, with supervision.
  - Name the tasks where generation is the wrong tool and say why.
- **Concepts:** content workflows; coding and design; education uses; limits.
- **Lessons:**
  - 1. Content Workflows *(planned)*
  - 2. Coding and Design *(planned)*
  - 3. Education and Tutoring *(planned)*
  - 4. What Not to Use It For *(planned)*
- **Practical work:** Learners analyse two published case studies and one failure story, extracting the deciding factors.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Evaluating Generated Content)
- **Expected competencies:** Can you, in your own words and without notes, explain where generation accelerates writing, art and marketing honestly?

### Chapter 10 — Capstone Project

- **Directory:** `chapters/10-capstone-project`
- **Purpose:** Build one guided generative application — modality of the learner's choice — with guardrails and honest evaluation.
- **Learning objectives:**
  - Pick the modality and task with a clear user and a measurable quality bar.
  - Implement the pipeline with structure, guardrails and cost controls.
  - Demo the app and report where it helps, where it fails and what you would change.
- **Concepts:** application design; guided generation; evaluation and reflection.
- **Lessons:**
  - 1. Choose Your Modality *(planned)*
  - 2. Build a Guided App *(planned)*
  - 3. Present and Reflect *(planned)*
- **Practical work:** Learners ship a small guided generator app with a rubric-scored evaluation and responsible-use note.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Real-World Uses and Limits)
- **Expected competencies:** Can you, in your own words and without notes, pick the modality and task with a clear user and a measurable quality bar?

### Chapter 11 — Final Assessment and Next Steps

- **Directory:** `chapters/11-final-assessment-and-next-steps`
- **Purpose:** Verify every course outcome and direct the learner to the depth course matching their chosen modality.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue into the LLMs, Computer Vision or Deep Learning course with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Generative AI Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their capstone as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Generative AI Is
  ↓ 2. How Generation Works
  ↓ 3. Text Generation in Practice
  ↓ 4. Image Generation in Practice
  ↓ 5. Audio and Video
  ↓ 6. Multimodal Generative AI
  ↓ 7. Building Generative Applications
  ↓ 8. Evaluating Generated Content
  ↓ 9. Real-World Uses and Limits
  ↓ 10. Capstone Project
  ↓ 11. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners run one small generator in each modality and log what surprised them in each output.
- Chapter 2: Learners generate images at several noise steps and text at several temperatures, and write what changed and why.
- Chapter 3: Learners produce the same deliverable three ways — raw prompt, structured outline, schema-constrained — and compare.
- Chapter 4: Learners produce a brand-consistent asset set, then edit one image with inpainting while documenting its provenance.
- Chapter 5: Learners generate a narrated audio clip and a short b-roll video clip, and write a responsible-use note for each.
- Chapter 6: Learners build a demo that takes an image in and produces a styled text-plus-image response out.
- Chapter 7: Learners wrap a generator in a small application with input moderation, output validation and cost logging.
- Chapter 8: Learners build a rubric, score 30 generated artefacts, and audit one set for bias patterns.
- Chapter 9: Learners analyse two published case studies and one failure story, extracting the deciding factors.
- Chapter 10: Learners ship a small guided generator app with a rubric-scored evaluation and responsible-use note.
- Chapter 11: Learners complete the consolidated assessment and demo their capstone as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Generative AI terminology (for example: generative vs discriminative, modality families, course method, next-token prediction, diffusion, temperature and sampling, latent space, tone and format control) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The LLMs & Prompt Engineering course in this domain — for text-model depth this course references.
- Official documentation of the major public generative model APIs (their developer portals).
- The AI From Scratch volumes in this repository for diffusion and language-model internals.
- The Deep Learning course in this domain for the training fundamentals behind generation.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course surveys and applies all generative modalities hands-on. Text generation in depth belongs to the LLMs course; image understanding (not generation) belongs to Computer Vision; model training internals belong to Deep Learning.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
