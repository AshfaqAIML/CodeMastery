# Data Science — Chapter Outline

> Course ID `DATA-SCIENCE` · domain `data-science` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master the data science lifecycle: collection, cleaning, exploration, visualization, statistical analysis, and communicating insights that drive decisions. Turning raw data into decisions. The course is designed as a complete beginner-to-competency journey: What Data Science Is → The Data Scientist's Workflow → Working with Data in Code → Cleaning Real Data → Exploratory Analysis → Visualisation That Tells the Truth → Statistics for Decisions → A Taste of Machine Learning → Telling the Story → Ethics and Responsibility → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what data science is and run its full workflow: question, data, cleaning, analysis, visualisation and communication.
- Work with real tabular data programmatically: load, filter, transform and aggregate it.
- Apply honest statistics — comparisons, correlation, and simple experiments — without overclaiming.
- Turn an analysis into a decision-grade narrative with visuals that tell the truth.

## Complete Chapter Index

### Chapter 1 — What Data Science Is

- **Directory:** `chapters/01-what-data-science-is`
- **Purpose:** Define the discipline by its workflow rather than its buzzwords, meet the day-to-day reality of the job, and set the course's hands-on rhythm.
- **Learning objectives:**
  - Explain what data science is and how it differs from nearby roles.
  - Describe the real weekly work: questions, data wrangling, analysis and communication.
  - Set up a notebook environment and meet the tool families the course uses.
  - Map the course's single running project across every chapter.
- **Concepts:** what data science means; the analyst's day; the toolbox; the workflow.
- **Lessons:**
  - 1. Introduction to Data Science *(published)*
  - 2. What a Data Scientist Actually Does *(planned)*
  - 3. The Toolbox, Gently *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners take a public dataset and a vague question, and rewrite the question until a specific answer is possible.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what data science is and how it differs from nearby roles?

### Chapter 2 — The Data Scientist's Workflow

- **Directory:** `chapters/02-the-data-scientists-workflow`
- **Purpose:** Learn the professional loop before touching tools: sharp questions, data assessment, an analysis plan and communication designed in from the start.
- **Learning objectives:**
  - Turn a vague want into a specific, answerable question with a measurable result.
  - Judge whether available data can honestly answer the question at all.
  - Plan the steps, the expected outputs and the failure branches before writing code.
  - Design the final deliverable first and let it steer the analysis.
- **Concepts:** question sharpening; data assessment; analysis planning; audience awareness.
- **Lessons:**
  - 1. Ask a Sharp Question *(planned)*
  - 2. Find and Assess Data *(planned)*
  - 3. The Analysis Plan *(planned)*
  - 4. Communication from the Start *(planned)*
- **Practical work:** Learners write a one-page analysis plan for the course's running project and have it stress-tested by a peer.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Data Science Is)
- **Expected competencies:** Can you, in your own words and without notes, turn a vague want into a specific, answerable question with a measurable result?

### Chapter 3 — Working with Data in Code

- **Directory:** `chapters/03-working-with-data-in-code`
- **Purpose:** Get hands-on with tabular data in a notebook: loading, filtering, transforming and grouping real files.
- **Learning objectives:**
  - Load a table and inspect its rows, columns and types before trusting it.
  - Read real-world CSV and Excel files with their encoding, header and delimiter quirks.
  - Select rows and columns, derive new fields and fix types on the way.
  - Compute group-level summaries and read them like an analyst.
- **Concepts:** tabular data structures; loading messy files; filtering and transformation; grouping.
- **Lessons:**
  - 1. Tabular Data in a Notebook *(planned)*
  - 2. Loading Messy Files *(planned)*
  - 3. Filtering and Transforming *(planned)*
  - 4. Grouping and Aggregation *(planned)*
- **Practical work:** Learners load a real CSV, fix its loading problems, and answer five questions by filtering and grouping.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (The Data Scientist's Workflow)
- **Expected competencies:** Can you, in your own words and without notes, load a table and inspect its rows, columns and types before trusting it?

### Chapter 4 — Cleaning Real Data

- **Directory:** `chapters/04-cleaning-real-data`
- **Purpose:** Own the least glamorous, most decisive stage: missing values, outliers, duplicates and the discipline of documenting every decision.
- **Learning objectives:**
  - Classify why values are missing and choose honest strategies per case.
  - Detect extreme and impossible values and decide keep, fix or drop with reasons.
  - Find duplicate records and standardise messy text fields without destroying meaning.
  - Keep a cleaning log that turns judgement calls into reviewable evidence.
- **Concepts:** missing data; outliers; deduplication; decision logging.
- **Lessons:**
  - 1. Missing Data: Handle with Care *(planned)*
  - 2. Outliers and Impossible Values *(planned)*
  - 3. Duplicates and Text Cleanup *(planned)*
  - 4. Documenting Every Decision *(planned)*
- **Practical work:** Learners clean a deliberately messy dataset and produce a cleaning log that another learner can replay.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Working with Data in Code)
- **Expected competencies:** Can you, in your own words and without notes, classify why values are missing and choose honest strategies per case?

### Chapter 5 — Exploratory Analysis

- **Directory:** `chapters/05-exploratory-analysis`
- **Purpose:** Learn to interrogate data before modelling it: distributions, relationships and the habit of asking better questions of every chart.
- **Learning objectives:**
  - Explore systematically to understand before you judge.
  - Describe each variable's shape, centre and spread with the right tools.
  - Examine how variables move together and what the patterns suggest.
  - Interrogate every visual with follow-up questions instead of stopping at the first pattern.
- **Concepts:** exploratory mindset; distributions; relationships; question-driven exploration.
- **Lessons:**
  - 1. The Exploratory Mindset *(planned)*
  - 2. Distributions and Summaries *(planned)*
  - 3. Relationships between Variables *(planned)*
  - 4. Asking Better Questions of Charts *(planned)*
- **Practical work:** Learners produce a 10-insight exploratory brief on the running dataset, each insight tied to a question.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Cleaning Real Data)
- **Expected competencies:** Can you, in your own words and without notes, explore systematically to understand before you judge?

### Chapter 6 — Visualisation That Tells the Truth

- **Directory:** `chapters/06-visualisation-that-tells-the-truth`
- **Purpose:** Make charts that answer questions rather than decorate: chart choice, colour discipline and the traps that mislead.
- **Learning objectives:**
  - Match chart types to the question being asked.
  - Use colour to carry meaning, not decoration.
  - Spot truncated axes, cherry-picked ranges and 3-D distortion in the wild.
  - Assemble a sequence of charts that builds one argument.
- **Concepts:** chart choice; colour and clarity; misleading charts; visual analysis design.
- **Lessons:**
  - 1. Charts That Answer Questions *(planned)*
  - 2. Colour and Clarity *(planned)*
  - 3. Common Chart Traps *(planned)*
  - 4. Designing a Visual Analysis *(planned)*
- **Practical work:** Learners rebuild three misleading real-world charts honestly and defend each correction.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Exploratory Analysis)
- **Expected competencies:** Can you, in your own words and without notes, match chart types to the question being asked?

### Chapter 7 — Statistics for Decisions

- **Directory:** `chapters/07-statistics-for-decisions`
- **Purpose:** Apply the statistics decisions need: sample-based confidence, honest group comparison, confounding and simple experiments.
- **Learning objectives:**
  - Explain what a sample can honestly claim about a population.
  - Compare groups while respecting variation and sample size.
  - Explain why association is not causation and hunt confounders systematically.
  - Run and read a simple controlled experiment and its uncertainty.
- **Concepts:** sampling and confidence; group comparison; confounding; A/B testing.
- **Lessons:**
  - 1. Confidence from Samples *(planned)*
  - 2. Comparing Groups Honestly *(planned)*
  - 3. Correlation, Causation and Confounders *(planned)*
  - 4. A/B Testing, Gently *(planned)*
- **Practical work:** Learners run a small simulated A/B test end to end and write a decision memo with the uncertainty stated.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Visualisation That Tells the Truth)
- **Expected competencies:** Can you, in your own words and without notes, explain what a sample can honestly claim about a population?

### Chapter 8 — A Taste of Machine Learning

- **Directory:** `chapters/08-a-taste-of-machine-learning`
- **Purpose:** Cross the bridge to prediction honestly: a first model in a notebook, evaluated properly, with its limits understood.
- **Learning objectives:**
  - Decide when a model adds value beyond the analysis itself.
  - Train a simple model with the workflow the ML course will deepen.
  - Measure a model on unseen data and interpret its errors by cost.
  - State what the model cannot know and refuse the wrong questions.
- **Concepts:** prediction versus explanation; first model; honest evaluation; limits of prediction.
- **Lessons:**
  - 1. When Prediction Helps *(planned)*
  - 2. A First Model in a Notebook *(planned)*
  - 3. Evaluating Honestly *(planned)*
  - 4. The Limits of Prediction *(planned)*
- **Practical work:** Learners train a first classifier on the running dataset, evaluate it honestly, and document where it should not be used.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Statistics for Decisions)
- **Expected competencies:** Can you, in your own words and without notes, decide when a model adds value beyond the analysis itself?

### Chapter 9 — Telling the Story

- **Directory:** `chapters/09-telling-the-story`
- **Purpose:** Deliver the payoff stage: turning notebooks into narratives that change decisions, for executives and for peers.
- **Learning objectives:**
  - Turn exploratory work into an ordered argument.
  - Lead with the decision, then the evidence, then the caveats.
  - Design one chart per decision and strip the rest.
  - Handle questions, pushback and missing data honestly in the room.
- **Concepts:** narrative structure; executive summaries; decision visuals; presenting.
- **Lessons:**
  - 1. From Notebook to Narrative *(planned)*
  - 2. Executive Summaries *(planned)*
  - 3. Visuals for Decisions *(planned)*
  - 4. Presenting to Real Stakeholders *(planned)*
- **Practical work:** Learners present their running project to a non-technical audience with a 5-slide decision deck.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (A Taste of Machine Learning)
- **Expected competencies:** Can you, in your own words and without notes, turn exploratory work into an ordered argument?

### Chapter 10 — Ethics and Responsibility

- **Directory:** `chapters/10-ethics-and-responsibility`
- **Purpose:** Close the craft with its responsibilities: privacy, bias, honest reporting and the professional judgement that earns trust.
- **Learning objectives:**
  - Treat personal data with the care the law and users expect.
  - Find the ways datasets can carry bias and what that does to conclusions.
  - Report uncertainty and limitations as prominently as results.
  - Adopt a written checklist you apply to every analysis before shipping it.
- **Concepts:** privacy and consent; bias in data; honest reporting; responsible practice.
- **Lessons:**
  - 1. Privacy and Consent *(planned)*
  - 2. Bias in Data *(planned)*
  - 3. Honesty in Reporting *(planned)*
  - 4. A Responsible Practice Checklist *(planned)*
- **Practical work:** Learners audit their own running project against a responsibility checklist and write the privacy note it would need.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Telling the Story)
- **Expected competencies:** Can you, in your own words and without notes, treat personal data with the care the law and users expect?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Run one real question through the whole workflow and defend the answer in front of a real audience.
- **Learning objectives:**
  - Pick a question with a real audience and data you may legitimately use.
  - Execute the workflow with every decision documented and reproducible.
  - Present findings and withstand challenge from a non-technical audience.
- **Concepts:** end-to-end analysis; defensible findings; presentation.
- **Lessons:**
  - 1. Choose a Real Question *(planned)*
  - 2. Do the Full Analysis *(planned)*
  - 3. Present and Defend It *(planned)*
- **Practical work:** Learners deliver the full package: cleaned data, reproducible analysis, decision deck and a defence session.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Ethics and Responsibility)
- **Expected competencies:** Can you, in your own words and without notes, pick a question with a real audience and data you may legitimately use?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and route the learner to the SQL, DBMS or Machine Learning depth course their results favour.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose among SQL, DBMS and Machine Learning depth with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Data Science Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Data Science Is
  ↓ 2. The Data Scientist's Workflow
  ↓ 3. Working with Data in Code
  ↓ 4. Cleaning Real Data
  ↓ 5. Exploratory Analysis
  ↓ 6. Visualisation That Tells the Truth
  ↓ 7. Statistics for Decisions
  ↓ 8. A Taste of Machine Learning
  ↓ 9. Telling the Story
  ↓ 10. Ethics and Responsibility
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners take a public dataset and a vague question, and rewrite the question until a specific answer is possible.
- Chapter 2: Learners write a one-page analysis plan for the course's running project and have it stress-tested by a peer.
- Chapter 3: Learners load a real CSV, fix its loading problems, and answer five questions by filtering and grouping.
- Chapter 4: Learners clean a deliberately messy dataset and produce a cleaning log that another learner can replay.
- Chapter 5: Learners produce a 10-insight exploratory brief on the running dataset, each insight tied to a question.
- Chapter 6: Learners rebuild three misleading real-world charts honestly and defend each correction.
- Chapter 7: Learners run a small simulated A/B test end to end and write a decision memo with the uncertainty stated.
- Chapter 8: Learners train a first classifier on the running dataset, evaluate it honestly, and document where it should not be used.
- Chapter 9: Learners present their running project to a non-technical audience with a 5-slide decision deck.
- Chapter 10: Learners audit their own running project against a responsibility checklist and write the privacy note it would need.
- Chapter 11: Learners deliver the full package: cleaned data, reproducible analysis, decision deck and a defence session.
- Chapter 12: Learners complete the consolidated assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Data Science terminology (for example: what data science means, the analyst's day, the toolbox, the workflow, question sharpening, data assessment, analysis planning, audience awareness) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Python for Data Analysis, 3rd edition, by Wes McKinny — free online (wesmckinney.com/book) and authoritative for the pandas chapters.
- Storytelling with Data, by Cole Nussbaumer Knaflic — for the communication chapters.
- The Fresher to Job-Ready Data Analyst course in this repository for a career-oriented companion path.
- The SQL and Machine Learning courses in this library for the specialisations this course hands off to.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the end-to-end analyst workflow. SQL depth belongs to the SQL course, database internals to the DBMS course, and model building to the Machine Learning course — this course touches each just enough to be functional.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
