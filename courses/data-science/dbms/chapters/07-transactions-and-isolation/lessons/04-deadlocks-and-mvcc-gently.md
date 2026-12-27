---
lesson_id: DBMS-CH07-L04
title: "Deadlocks and MVCC, Gently"
chapter_id: DBMS-CH07
course_id: DBMS
status: planned
order: 4
---

# Deadlocks and MVCC, Gently

## Lesson Overview

Planned lesson 4 of 4 in Chapter 7 (Transactions and Isolation) of DBMS. Explain deadlock detection and how multi-version concurrency avoids blocking readers.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Explain deadlock detection and how multi-version concurrency avoids blocking readers.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- locking — define it on first use, in plain language, before using it further.
- isolation levels — define it on first use, in plain language, before using it further.
- read anomalies — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Locking, Two-Phase): why today's topic matters.
2. Introduce locking step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners reproduce all four classic read anomalies with two concurrent sessions, then fix each with the right level.
 Demonstrations for this lesson focus on: Explain deadlock detection and how multi-version concurrency avoids blocking readers.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can explain deadlock detection and how multi-version concurrency avoids blocking readers — then repeat it once from scratch, without help.

## Knowledge Check

- Can you, in your own words and without notes, explain deadlock detection and how multi-version concurrency avoids blocking readers?
- Restate locking in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can explain deadlock detection and how multi-version concurrency avoids blocking readers, and is ready for the chapter's knowledge check and the next chapter.

## References

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
