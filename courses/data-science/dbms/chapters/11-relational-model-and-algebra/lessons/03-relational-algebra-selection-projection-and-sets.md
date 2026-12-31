---
lesson_id: DBMS-CH11-L03
title: "Relational Algebra: Selection, Projection and Sets"
chapter_id: DBMS-CH11
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 3
---

# Relational Algebra: Selection, Projection and Sets

## Lesson Overview

Evaluate selection, projection, rename, union, difference and Cartesian product as operations that transform relations.

## Why This Lesson Matters

Evaluate selection, projection, rename, union, difference and Cartesian product as operations that transform relations.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain relational algebra: selection, projection and sets using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Selection filters tuples using a predicate
- Projection retains chosen attributes and removes duplicates under set semantics
- Union and difference require compatible input schemas

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that relational algebra: selection, projection and sets is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Evaluate σCourse='DBMS'(Enrolment), then project LearnerID and CourseID; show each intermediate result.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Relational algebra transforms an input relation into a result relation ](../assets/svg/03-basic-relational-algebra-operators.svg)

**Figure:** The visual shows selection filtering tuples, projection retaining chosen attributes, and set operators combining compatible relations.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Complete six relational-algebra expressions and show the intermediate relation after every operator.

## Common Mistakes and Misconceptions

- Memorising the name of relational algebra: selection, projection and sets without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of relational algebra: selection, projection and sets without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain relational algebra: selection, projection and sets, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Selection filters tuples using a predicate
- Projection retains chosen attributes and removes duplicates under set semantics
- Union and difference require compatible input schemas

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
