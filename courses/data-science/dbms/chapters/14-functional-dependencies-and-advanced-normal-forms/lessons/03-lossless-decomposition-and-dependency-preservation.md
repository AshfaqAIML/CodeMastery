---
lesson_id: DBMS-CH14-L03
title: "Lossless Decomposition and Dependency Preservation"
chapter_id: DBMS-CH14
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 3
---

# Lossless Decomposition and Dependency Preservation

## Lesson Overview

Evaluate whether decomposed relations can reconstruct the original relation without spurious tuples and whether dependencies remain enforceable.

## Why This Lesson Matters

Evaluate whether decomposed relations can reconstruct the original relation without spurious tuples and whether dependencies remain enforceable.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain lossless decomposition and dependency preservation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A lossless join reconstructs exactly the original tuples
- A spurious tuple is an extra combination created by an unsafe join
- Dependency preservation allows constraints to be checked without rejoining

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that lossless decomposition and dependency preservation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Decompose EmployeeDepartment(Employee, Department, Manager) and show how an incorrect join can create an employee-manager combination that never existed.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Lossless reconstruction and dependency preservation are separate tests ](../assets/svg/03-lossless-vs-dependency-preservation.svg)

**Figure:** One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Classify three proposed decompositions as lossless and dependency-preserving using small relation instances.

## Common Mistakes and Misconceptions

- Memorising the name of lossless decomposition and dependency preservation without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of lossless decomposition and dependency preservation without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain lossless decomposition and dependency preservation, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A lossless join reconstructs exactly the original tuples
- A spurious tuple is an extra combination created by an unsafe join
- Dependency preservation allows constraints to be checked without rejoining

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
