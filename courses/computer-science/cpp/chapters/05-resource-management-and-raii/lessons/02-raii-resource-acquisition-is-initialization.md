---
lesson_id: CPP-CH05-L02
title: "RAII: Resource Acquisition Is Initialization"
chapter_id: CPP-CH05
course_id: CPP
status: planned
order: 2
---

# RAII: Resource Acquisition Is Initialization

## Lesson Overview

Planned lesson 2 of 4 in Chapter 5 (Resource Management and RAII) of C++. Explain the RAII pattern and why it makes cleanup unconditional.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Explain the RAII pattern and why it makes cleanup unconditional.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- manual new/delete dangers — define it on first use, in plain language, before using it further.
- RAII — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (The Problem new and delete Create): why today's topic matters.
2. Introduce manual new/delete dangers step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners leak memory in a deliberately bad version, prove it, then fix it with unique_ptr and run the before/after comparison.
 Demonstrations for this lesson focus on: Explain the RAII pattern and why it makes cleanup unconditional.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can explain the RAII pattern and why it makes cleanup unconditional — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Smart Pointers: unique_ptr and shared_ptr).

## Knowledge Check

- Can you, in your own words and without notes, explain the RAII pattern and why it makes cleanup unconditional?
- Restate manual new/delete dangers in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can explain the raii pattern and why it makes cleanup unconditional, and is ready for Smart Pointers: unique_ptr and shared_ptr.

## References

- cppreference.com — the authoritative C++ reference for all standard-library material.
- A Tour of C++, 3rd edition, by Bjarne Stroustrup — a compact overview from the language's creator.
- learncpp.com — a well-maintained, beginner-friendly step-by-step tutorial.
- The C++ Core Guidelines (isocpp.github.io/CppCoreGuidelines) for modern best practice.
