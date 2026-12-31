---
lesson_id: DBMS-CH12-L04
title: "Client-Server and Multi-Tier Deployment"
chapter_id: DBMS-CH12
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 4
---

# Client-Server and Multi-Tier Deployment

## Lesson Overview

Trace application requests across clients, application services, connection pools and database servers, and compare deployment choices.

## Why This Lesson Matters

Trace application requests across clients, application services, connection pools and database servers, and compare deployment choices.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain client-server and multi-tier deployment using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Two-tier clients connect to database services directly
- Three-tier clients call an application service that owns database access
- Trust boundaries, pooling and network failures must be designed explicitly

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that client-server and multi-tier deployment is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A browser calls an API; the API authenticates the user and uses a bounded connection pool with a restricted database role.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ A three-tier application places database access behind a trusted service ](../assets/svg/04-client-server-three-tier.svg)

**Figure:** The client calls an application API which applies application rules and uses a bounded pool to reach the database.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Draw an appointment application deployment and identify TLS, authentication, pooling and backup locations.

## Common Mistakes and Misconceptions

- Memorising the name of client-server and multi-tier deployment without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of client-server and multi-tier deployment without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain client-server and multi-tier deployment, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Two-tier clients connect to database services directly
- Three-tier clients call an application service that owns database access
- Trust boundaries, pooling and network failures must be designed explicitly

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
