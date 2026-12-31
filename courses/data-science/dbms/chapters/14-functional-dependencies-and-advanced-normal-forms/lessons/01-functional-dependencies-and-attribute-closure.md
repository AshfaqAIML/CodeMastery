---
lesson_id: DBMS-CH14-L01
title: "Functional Dependencies and Attribute Closure"
chapter_id: DBMS-CH14
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 1
---

# Functional Dependencies and Attribute Closure

## Lesson Overview

Read a functional dependency as a rule about facts and compute attribute closure to discover what an attribute set determines.

## Why This Lesson Matters

Read a functional dependency as a rule about facts and compute attribute closure to discover what an attribute set determines.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain functional dependencies and attribute closure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- X → Y means equal X values imply equal Y values
- Attribute closure repeatedly applies dependencies until no attributes are added
- Dependencies must come from business meaning, not a small sample

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that functional dependencies and attribute closure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

For CourseRun(CourseID, Term, Room, Instructor), use stated dependencies to compute the closure of (CourseID, Term).

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Attribute closure repeatedly applies dependencies until no attributes appear ](../assets/svg/01-functional-dependency-closure.svg)

**Figure:** A starting attribute set gains dependent attributes in successive passes and is compared with the full schema.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Complete four closure calculations and explain one dependency that cannot be inferred from accidental sample equality.

## Common Mistakes and Misconceptions

- Memorising the name of functional dependencies and attribute closure without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of functional dependencies and attribute closure without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain functional dependencies and attribute closure, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- X → Y means equal X values imply equal Y values
- Attribute closure repeatedly applies dependencies until no attributes are added
- Dependencies must come from business meaning, not a small sample

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
