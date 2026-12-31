---
lesson_id: DBMS-CH17-L01
title: "Threat Modelling and Data Classification"
chapter_id: DBMS-CH17
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 1
---

# Threat Modelling and Data Classification

## Lesson Overview

Identify database assets, actors, trust boundaries and threats, then classify data by confidentiality and business impact.

## Why This Lesson Matters

Identify database assets, actors, trust boundaries and threats, then classify data by confidentiality and business impact.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain threat modelling and data classification using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A threat model maps assets, actors, boundaries and abuse paths
- Data classification determines required handling controls
- Preventive and detective controls produce different evidence

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that threat modelling and data classification is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A support analyst needs customer contact details but must not see authentication tokens or full payment credentials.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Data classification guides controls applied to database assets ](../assets/svg/01-database-threat-and-data-classification.svg)

**Figure:** Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Produce a threat model for a multi-tenant support database with assets, actors, abuse cases and mitigations.

## Common Mistakes and Misconceptions

- Memorising the name of threat modelling and data classification without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of threat modelling and data classification without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain threat modelling and data classification, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A threat model maps assets, actors, boundaries and abuse paths
- Data classification determines required handling controls
- Preventive and detective controls produce different evidence

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
