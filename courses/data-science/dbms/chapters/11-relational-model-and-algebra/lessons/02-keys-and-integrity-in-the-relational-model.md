---
lesson_id: DBMS-CH11-L02
title: "Keys and Integrity in the Relational Model"
chapter_id: DBMS-CH11
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 2
---

# Keys and Integrity in the Relational Model

## Lesson Overview

Explain superkeys, candidate keys, primary keys and referential integrity as formal rules on valid relation instances.

## Why This Lesson Matters

Explain superkeys, candidate keys, primary keys and referential integrity as formal rules on valid relation instances.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain keys and integrity in the relational model using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A superkey uniquely identifies a tuple
- A candidate key is a minimal superkey
- Foreign-key values must resolve to an allowed parent key

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that keys and integrity in the relational model is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

In Enrolment(LearnerID, CourseID, EnrolledAt), determine whether LearnerID alone or the pair (LearnerID, CourseID) identifies one row.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Keys and foreign keys connect valid relation instances ](../assets/svg/02-relational-integrity-links.svg)

**Figure:** A parent Learner relation supplies a key; Enrolment rows reference that key. Duplicate identifiers and missing references are invalid.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Classify eight candidate tuples as valid or invalid and justify each result using key or reference rules.

## Common Mistakes and Misconceptions

- Memorising the name of keys and integrity in the relational model without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of keys and integrity in the relational model without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain keys and integrity in the relational model, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A superkey uniquely identifies a tuple
- A candidate key is a minimal superkey
- Foreign-key values must resolve to an allowed parent key

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
