---
lesson_id: SYSTEM-DESIGN-CH03-L01
title: "Frame the Problem and Identify Stakeholders"
chapter_id: SYSTEM-DESIGN-CH03
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Beginner"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Frame the Problem and Identify Stakeholders

## Lesson Summary

Move from a one-line request to a bounded problem statement grounded in user and business outcomes.

## Why This Lesson Matters

The learner must understand the mechanism, connect it to a real user or system problem, and justify when it is appropriate. The completed manuscript should explain every new term at first use and avoid assuming prior specialist knowledge.

## Prerequisites

Complete preceding lessons in this chapter and the dependencies in `chapter_outline.md`. Review the earlier chapter concepts named in the course progression.

## Learning Objectives

By the end of the lesson, learners should be able to:
- explain the concepts listed below in simple, technically correct language;
- trace the relevant request, data or control path;
- apply the technique to the worked scenario and practical task;
- identify at least one trade-off, limitation and failure mode.

## Concept Coverage

Teach each topic in the sequence **meaning → problem solved → mechanism → example → limitation → design decision**.

1. **stakeholders and roles.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

2. **problem statement and success measure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

3. **user journey and use case.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

4. **system boundary and dependencies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

For every concept the full manuscript must explain what it means, why it matters, how it works, where it is used and what the learner should be able to decide or diagnose. Include a useful example and a counterexample or failure case.

## Step-by-Step Teaching Sequence

1. Introduce the user/system problem and establish assumptions and vocabulary.
2. Explain the concepts in dependency order: stakeholders and roles; problem statement and success measure.
3. Trace the mechanism through the worked example: Turn “build a food delivery app” into a bounded first release for customer, restaurant and courier.
4. Compare an alternative, expose a failure path and state the decision rule.
5. Ask the learner to apply the method to a related scenario and explain their reasoning.

## Worked Example

**Scenario:** Turn “build a food delivery app” into a bounded first release for customer, restaurant and courier.

The completed manuscript must show inputs, assumptions, intermediate reasoning, diagrams, outcome and at least one alternative. Do not skip calculations or hide important decisions.

## Practical Activity

**Learner task:** Produce a stakeholder map and primary user journey for appointment booking.

**Expected artefact:** A diagram, table, capacity calculation, API contract, data model, decision record, runbook or written design review that demonstrates mastery.

## Common Mistakes and Misconceptions

- Confuse requested feature with underlying problem.
- Ignore external providers.

Explain why each mistake is tempting, what it breaks and how to detect or prevent it.

## Topic-Specific Visual

![Frame the Problem and Identify Stakeholders: Discovery funnel from product brief through stakeholder needs and journeys to a bounded problem.](../assets/svg/01-frame-the-problem-and-identify-stakeholders.svg)

**Figure 3.1:** Discovery funnel from product brief through stakeholder needs and journeys to a bounded problem.

Walk through the labels and connectors while teaching. This diagram is an instructional explanation, not decoration.

## Knowledge Check

1. What outcome should be measured?
2. Which actors are external?

Provide answer guidance and reasoning in the completed manuscript.

## Assessment and Expected Learning Outcome

Learners demonstrate mastery by completing the practical task, explaining the relevant trade-off and identifying at least one failure mode without copying the answer.

## Further Study

Use official standards and primary references listed in the course outline. Verify that each cited page exists and supports the exact claim.

## Preserved Source Material

Related published material is preserved at `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md`. Use it as reference while producing the expanded lesson; do not overwrite it.

## Status

- Specification: `planned`.
- Learner-facing manuscript: not yet written.
- Publication: not published.
- Completion requires reviewed manuscript, checked examples, exercises, answer guidance, verified references, SVG validation and website integration.
