---
lesson_id: DBMS-CH14-L02
title: "Candidate Keys, 3NF and BCNF"
chapter_id: DBMS-CH14
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Candidate Keys, 3NF and BCNF

## Lesson Overview

Derive candidate keys from dependencies and apply the formal tests for Third Normal Form and Boyce–Codd Normal Form.

## Why This Lesson Matters

Derive candidate keys from dependencies and apply the formal tests for Third Normal Form and Boyce–Codd Normal Form.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain candidate keys, 3nf and bcnf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A candidate key is a minimal attribute set whose closure contains all attributes
- 3NF checks every non-trivial dependency and prime-attribute status
- BCNF requires every non-trivial determinant to be a superkey

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that candidate keys, 3nf and bcnf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A timetable has overlapping candidate keys and a room-to-instructor dependency; determine whether it satisfies 3NF and BCNF.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Normal-form tests inspect each non-trivial dependency's determinant ](../assets/svg/02-3nf-vs-bcnf-test.svg)

**Figure:** A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Work through a supplied dependency set, submit all candidate keys and classify every dependency.

## Common Mistakes and Misconceptions

- Memorising the name of candidate keys, 3nf and bcnf without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of candidate keys, 3nf and bcnf without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain candidate keys, 3nf and bcnf, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A candidate key is a minimal attribute set whose closure contains all attributes
- 3NF checks every non-trivial dependency and prime-attribute status
- BCNF requires every non-trivial determinant to be a superkey

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
