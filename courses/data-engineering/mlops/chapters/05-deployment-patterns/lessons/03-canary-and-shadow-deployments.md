---
lesson_id: MLOPS-CH05-L03
title: "Canary and Shadow Deployments"
chapter_id: MLOPS-CH05
course_id: MLOPS
status: planned
order: 3
---

# Canary and Shadow Deployments

## Lesson Overview

Planned lesson 3 of 4 in Chapter 5 (Deployment Patterns) of MLOps. Prove a new model on real traffic before it owns the traffic.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Prove a new model on real traffic before it owns the traffic.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- batch vs online — define it on first use, in plain language, before using it further.
- serving options — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Batch versus Online Decisions): why today's topic matters.
2. Introduce batch vs online step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners deploy their model behind an endpoint, shadow it against the old rule-based system, then canary 5% of traffic.
 Demonstrations for this lesson focus on: Prove a new model on real traffic before it owns the traffic.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can prove a new model on real traffic before it owns the traffic — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Rolling a Model Back).

## Knowledge Check

- Can you, in your own words and without notes, prove a new model on real traffic before it owns the traffic?
- Restate batch vs online in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can prove a new model on real traffic before it owns the traffic, and is ready for Rolling a Model Back.

## References

- Machine Learning Engineering, by Andriy Burkov — a practical, compact reference.
- Designing Machine Learning Systems, by Chip Huyen — the production-ML book.
- Google's Rules of Machine Learning (developers.google.com/machine-learning/guides/rules-of-ml) — free, field-tested guidance.
- MLflow documentation (mlflow.org) for tracking and pipeline hands-on work.
