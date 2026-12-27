# Natural Language Processing — Chapter Outline

> Course ID `NATURAL-LANGUAGE-PROCESSING` · domain `artificial-intelligence` · 11 chapters · 42 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn NLP: text processing, embeddings, sequence models, transformers, and modern large language models for translation, summarization, and chat. Teaching machines to read, write, and understand language. The course is designed as a complete beginner-to-competency journey: What NLP Is → Text as Data → Classical Foundations That Persist → Word Meaning, Represented → Sequence Models to Transformers → Core NLP Tasks → Choosing the Modern Tool → Evaluating NLP Systems → NLP Applications in Production → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain why language is hard for computers and how NLP evolved from rules to statistics to neural models.
- Process real text: cleaning, tokenising and building the classic models that still power production systems.
- Solve the core NLP tasks — classification, entity recognition, similarity and search — with honest evaluation.
- Choose deliberately between classical NLP, embedding models and LLM-based solutions for a given task.

## Complete Chapter Index

### Chapter 1 — What NLP Is

- **Directory:** `chapters/01-what-nlp-is`
- **Purpose:** Frame the field honestly: why language resists computation, and how the three eras of NLP lead to today's models.
- **Learning objectives:**
  - Explain what NLP is and the products it quietly powers.
  - Show ambiguity, context and world-knowledge needs with real sentences.
  - Trace how NLP methods evolved and what each era contributed.
  - Set up the hands-on rhythm from raw text to evaluated systems.
- **Concepts:** language difficulty; NLP task families; the three eras.
- **Lessons:**
  - 1. Introduction to Natural Language Processing *(published)*
  - 2. Why Language Is Hard *(planned)*
  - 3. Rules, Statistics, Neural Nets: The Three Eras *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners try to write rules for spotting spam by hand, then count the exceptions their rules miss.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what NLP is and the products it quietly powers?

### Chapter 2 — Text as Data

- **Directory:** `chapters/02-text-as-data`
- **Purpose:** Make raw text computable: tokens, patterns and cleaning that removes noise without destroying meaning.
- **Learning objectives:**
  - Split text into workable units and compare tokenisation choices.
  - Extract dates, emails and hashtags with patterns you can read a week later.
  - Decide per case what counts as noise and keep the evidence.
  - Collect, store and document a text dataset responsibly.
- **Concepts:** tokenization; regular expressions; cleaning discipline; corpus building.
- **Lessons:**
  - 1. Characters, Words and Tokens *(planned)*
  - 2. Regular Expressions, Practically *(planned)*
  - 3. Cleaning Text without Destroying It *(planned)*
  - 4. Building a Corpus *(planned)*
- **Practical work:** Learners build a small corpus from real web text, clean it with a documented pipeline, and audit what the cleaning removed.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What NLP Is)
- **Expected competencies:** Can you, in your own words and without notes, split text into workable units and compare tokenisation choices?

### Chapter 3 — Classical Foundations That Persist

- **Directory:** `chapters/03-classical-foundations-that-persist`
- **Purpose:** Learn the statistical toolkit that production systems still use daily — and its honest limits.
- **Learning objectives:**
  - Represent documents as counts and feel what the representation throws away.
  - Score words by rarity across a corpus and improve the representation.
  - Train a probabilistic classifier by hand on toy data, then on real data.
  - Name the language phenomena bag-of-words models cannot represent.
- **Concepts:** bag of words; TF-IDF; naive Bayes; classical limits.
- **Lessons:**
  - 1. Bag of Words *(planned)*
  - 2. TF-IDF: Weighing What Matters *(planned)*
  - 3. Naive Bayes for Spam *(planned)*
  - 4. Where the Classical View Stops *(planned)*
- **Practical work:** Learners build a spam classifier with TF-IDF and naive Bayes, measure it, then find the messages it will never understand.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Text as Data)
- **Expected competencies:** Can you, in your own words and without notes, represent documents as counts and feel what the representation throws away?

### Chapter 4 — Word Meaning, Represented

- **Directory:** `chapters/04-word-meaning-represented`
- **Purpose:** Move from counts to meaning: vector embeddings, similarity and the pre-trained models that made them commodity.
- **Learning objectives:**
  - Explain how meaning becomes geometry with a classic training idea.
  - Compute and interpret cosine similarity between words and documents.
  - Explain the context problem static vectors have and how context models addressed it.
  - Use off-the-shelf embedding models for real search and similarity work.
- **Concepts:** word vectors; similarity; context problems; pre-trained embeddings.
- **Lessons:**
  - 1. Word Vectors: The Core Idea *(planned)*
  - 2. Similarity in Practice *(planned)*
  - 3. One Word, Many Meanings *(planned)*
  - 4. Pre-trained Embeddings in Projects *(planned)*
- **Practical work:** Learners explore an embedding space with analogies, then measure document similarity for a small search task.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Classical Foundations That Persist)
- **Expected competencies:** Can you, in your own words and without notes, explain how meaning becomes geometry with a classic training idea?

### Chapter 5 — Sequence Models to Transformers

- **Directory:** `chapters/05-sequence-models-to-transformers`
- **Purpose:** Bridge from classical to modern: why order matters, how recurrence handled it and why attention replaced it.
- **Learning objectives:**
  - Explain why order and variable length resist flat representations.
  - Explain how recurrence carried context, and its long-range limits.
  - Explain attention at NLP level and why it scaled where recurrence could not.
  - Apply a pre-trained model to a task with honest evaluation.
- **Concepts:** sequence handling; recurrence recap; the transformer idea; using pretrained models.
- **Lessons:**
  - 1. Sequences and Their Challenges *(planned)*
  - 2. Recurrent Networks, Recapped *(planned)*
  - 3. The Transformer Idea *(planned)*
  - 4. Using Pre-trained Language Models *(planned)*
- **Practical work:** Learners compare a bag-of-words model and a pretrained transformer on the same classification task and analyse the gap.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Word Meaning, Represented)
- **Expected competencies:** Can you, in your own words and without notes, explain why order and variable length resist flat representations?

### Chapter 6 — Core NLP Tasks

- **Directory:** `chapters/06-core-nlp-tasks`
- **Purpose:** Own the tasks every NLP practitioner ships: classification, entity extraction, sentiment and semantic search.
- **Learning objectives:**
  - Ship a topic classifier with an honest error analysis.
  - Extract people, places and dates and measure span-level correctness.
  - Measure sentiment where it is measurable and refuse where it is not.
  - Build semantic search over a document set and judge relevance.
- **Concepts:** text classification; named entity recognition; sentiment analysis; similarity and search.
- **Lessons:**
  - 1. Text Classification *(planned)*
  - 2. Named Entity Recognition *(planned)*
  - 3. Sentiment, Honestly *(planned)*
  - 4. Text Similarity and Search *(planned)*
- **Practical work:** Learners build the four tasks on shared real data and evaluate each with appropriate metrics.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Sequence Models to Transformers)
- **Expected competencies:** Can you, in your own words and without notes, ship a topic classifier with an honest error analysis?

### Chapter 7 — Choosing the Modern Tool

- **Directory:** `chapters/07-choosing-the-modern-tool`
- **Purpose:** Make the routing decision every project now faces: prompt an LLM, fine-tune a small model, or stay classical.
- **Learning objectives:**
  - Route tasks by cost, latency, privacy and volume with a decision guide.
  - Solve NER and classification by prompting and audit the accuracy.
  - Pull typed fields from messy text and validate them programmatically.
  - Pick a small fine-tuned model with numbers that prove the choice.
- **Concepts:** task routing; zero and few-shot use; structured extraction; cost-quality balance.
- **Lessons:**
  - 1. Prompt, Fine-Tune or Classical? *(planned)*
  - 2. Zero-Shot and Few-Shot for Classic Tasks *(planned)*
  - 3. Structured Extraction *(planned)*
  - 4. When a Smaller Model Wins *(planned)*
- **Practical work:** Learners solve the same three tasks with prompting and with classical models, then write the routing guide.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Core NLP Tasks)
- **Expected competencies:** Can you, in your own words and without notes, route tasks by cost, latency, privacy and volume with a decision guide?

### Chapter 8 — Evaluating NLP Systems

- **Directory:** `chapters/08-evaluating-nlp-systems`
- **Purpose:** Give language work honest scores: the metrics, the benchmark traps and where humans stay in the loop.
- **Learning objectives:**
  - See why accuracy hides the failures that matter in imbalanced language data.
  - Compute the working metrics on real outputs and read the trade-off.
  - Read published benchmark claims critically, from leakage to test overlap.
  - Design a small human review that settles what metrics cannot.
- **Concepts:** NLP metrics; benchmark traps; agreement; human evaluation.
- **Lessons:**
  - 1. Where Accuracy Misleads *(planned)*
  - 2. Precision, Recall and F1 for NLP *(planned)*
  - 3. Benchmarks and Their Traps *(planned)*
  - 4. Human Evaluation *(planned)*
- **Practical work:** Learners evaluate one system three ways — automatic metrics, judged sample, human spot-check — and reconcile the disagreements.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Choosing the Modern Tool)
- **Expected competencies:** Can you, in your own words and without notes, see why accuracy hides the failures that matter in imbalanced language data?

### Chapter 9 — NLP Applications in Production

- **Directory:** `chapters/09-nlp-applications-in-production`
- **Purpose:** Study the shipped systems — search, assistants, translation, summarisation — and the operational realities each adds.
- **Learning objectives:**
  - Explain how modern search blends keywords, semantics and ranking.
  - Explain intent handling, context and graceful failure in deployed assistants.
  - Explain machine translation quality, evaluation and the human-in-the-loop pattern.
  - Run extractive and generative summarisation with fidelity checks.
- **Concepts:** search; assistants; translation; summarisation at scale.
- **Lessons:**
  - 1. Search That Understands *(planned)*
  - 2. Chatbots and Assistants *(planned)*
  - 3. Translation, Gently *(planned)*
  - 4. Summarisation at Scale *(planned)*
- **Practical work:** Learners pick one application family and write a production design note with risks and evaluation plan.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Evaluating NLP Systems)
- **Expected competencies:** Can you, in your own words and without notes, explain how modern search blends keywords, semantics and ranking?

### Chapter 10 — Capstone Project

- **Directory:** `chapters/10-capstone-project`
- **Purpose:** Build one complete NLP system on a real corpus the learner collects, with classical and modern parts honestly compared.
- **Learning objectives:**
  - Choose a corpus and a task with measurable success and legal footing.
  - Implement processing, modelling and evaluation with documented decisions.
  - Report results, failure cases and the modern-vs-classical verdict honestly.
- **Concepts:** corpus choice; pipeline construction; comparison and presentation.
- **Lessons:**
  - 1. Pick a Real Corpus and Task *(planned)*
  - 2. Build the Pipeline *(planned)*
  - 3. Evaluate and Present *(planned)*
- **Practical work:** Learners deliver a working system, its evaluation and a written comparison of the approaches tried.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (NLP Applications in Production)
- **Expected competencies:** Can you, in your own words and without notes, choose a corpus and a task with measurable success and legal footing?

### Chapter 11 — Final Assessment and Next Steps

- **Directory:** `chapters/11-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and hand the learner to the LLMs course or a classical NLP specialisation.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue into the LLMs course or classical NLP practice with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where NLP Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their capstone as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What NLP Is
  ↓ 2. Text as Data
  ↓ 3. Classical Foundations That Persist
  ↓ 4. Word Meaning, Represented
  ↓ 5. Sequence Models to Transformers
  ↓ 6. Core NLP Tasks
  ↓ 7. Choosing the Modern Tool
  ↓ 8. Evaluating NLP Systems
  ↓ 9. NLP Applications in Production
  ↓ 10. Capstone Project
  ↓ 11. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners try to write rules for spotting spam by hand, then count the exceptions their rules miss.
- Chapter 2: Learners build a small corpus from real web text, clean it with a documented pipeline, and audit what the cleaning removed.
- Chapter 3: Learners build a spam classifier with TF-IDF and naive Bayes, measure it, then find the messages it will never understand.
- Chapter 4: Learners explore an embedding space with analogies, then measure document similarity for a small search task.
- Chapter 5: Learners compare a bag-of-words model and a pretrained transformer on the same classification task and analyse the gap.
- Chapter 6: Learners build the four tasks on shared real data and evaluate each with appropriate metrics.
- Chapter 7: Learners solve the same three tasks with prompting and with classical models, then write the routing guide.
- Chapter 8: Learners evaluate one system three ways — automatic metrics, judged sample, human spot-check — and reconcile the disagreements.
- Chapter 9: Learners pick one application family and write a production design note with risks and evaluation plan.
- Chapter 10: Learners deliver a working system, its evaluation and a written comparison of the approaches tried.
- Chapter 11: Learners complete the consolidated assessment and demo their capstone as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Natural Language Processing terminology (for example: language difficulty, NLP task families, the three eras, tokenization, regular expressions, cleaning discipline, corpus building, bag of words) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Speech and Language Processing, by Jurafsky and Martin (web.stanford.edu/~jurafsky/slp3) — free draft, the standard text.
- NLTK and spaCy official documentation for hands-on text processing.
- The LLMs & Prompt Engineering course in this domain for the modern model path this course connects to.
- Hugging Face NLP course (huggingface.co/learn) for transformer-based practice.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches language processing fundamentals. Modern LLM application building belongs to the LLMs course, which this course hands off to; generation models' internals belong to Deep Learning.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
