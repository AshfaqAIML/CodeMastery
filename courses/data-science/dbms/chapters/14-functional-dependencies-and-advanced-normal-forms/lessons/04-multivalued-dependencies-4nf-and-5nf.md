---
lesson_id: DBMS-CH14-L04
title: "Multivalued Dependencies, 4NF and 5NF"
chapter_id: DBMS-CH14
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 4
---

# Multivalued Dependencies, 4NF and 5NF

## Lesson Overview

Recognise independent multivalued facts and join dependencies, then explain when Fourth and Fifth Normal Form reduce unnecessary combinations.

## Why This Lesson Matters

Recognise independent multivalued facts and join dependencies, then explain when Fourth and Fifth Normal Form reduce unnecessary combinations.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain multivalued dependencies, 4nf and 5nf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Multivalued dependencies represent independent sets of values
- 4NF requires non-trivial multivalued determinants to be superkeys
- 5NF addresses join dependencies that cannot be decomposed further safely

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that multivalued dependencies, 4nf and 5nf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A lecturer has independent language and project lists; combining both creates every language-project pair even when the facts are unrelated.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Independent multivalued facts should not be stored as artificial combinations ](../assets/svg/04-4nf-5nf-decomposition.svg)

**Figure:** Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Identify independent facts in two examples and decompose the relation; explain why the split removes a real dependency pattern.

## Common Mistakes and Misconceptions

- Memorising the name of multivalued dependencies, 4nf and 5nf without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of multivalued dependencies, 4nf and 5nf without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain multivalued dependencies, 4nf and 5nf, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Multivalued dependencies represent independent sets of values
- 4NF requires non-trivial multivalued determinants to be superkeys
- 5NF addresses join dependencies that cannot be decomposed further safely

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
