---
lesson_id: DBMS-CH08-L02
title: "Crash Recovery"
chapter_id: DBMS-CH08
course_id: DBMS
status: planned
order: 2
---

# Crash Recovery

## Lesson Overview

Planned lesson 2 of 4 in Chapter 8 (Reliability: Logging, Recovery, Replication) of DBMS. Explain redo and undo recovery from a crash, step by step.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Explain redo and undo recovery from a crash, step by step.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- write-ahead logging — define it on first use, in plain language, before using it further.
- checkpoints — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Write-Ahead Logging): why today's topic matters.
2. Introduce write-ahead logging step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners crash a database mid-transaction and watch the recovery replay, then restore a backup for real.
 Demonstrations for this lesson focus on: Explain redo and undo recovery from a crash, step by step.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can explain redo and undo recovery from a crash, step by step — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Backup and Restore, Practiced).

## Knowledge Check

- Can you, in your own words and without notes, explain redo and undo recovery from a crash, step by step?
- Restate write-ahead logging in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can explain redo and undo recovery from a crash, step by step, and is ready for Backup and Restore, Practiced.

## References

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
