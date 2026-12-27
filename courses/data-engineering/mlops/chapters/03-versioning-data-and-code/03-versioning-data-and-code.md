---
chapter_id: MLOPS-CH03
chapter_number: 3
title: "Versioning Data and Code"
course_id: MLOPS
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Versioning Data and Code

## Chapter Overview

Make results reproducible: version datasets and code together, treat features as engineered artefacts and gate data quality.

## Why This Chapter Matters

This chapter builds directly on ML Systems in Production (Chapter 2). Make results reproducible: version datasets and code together, treat features as engineered artefacts and gate data quality. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Pin datasets, code and environments so any score can be reproduced.
- Snapshot, hash and document every training dataset's origin.
- Explain sharing and reusing feature definitions between training and serving.
- Stop bad data from reaching training with automated validation.

## Prerequisites

Chapter 2 (ML Systems in Production). Each lesson below states its own starting point.

## Chapter Concepts

1. artefact versioning
2. dataset lineage
3. feature stores
4. data quality gates

## Lessons

1. [Versioning Data and Code Together](./lessons/01-versioning-data-and-code-together.md) — status: planned
2. [Datasets as Versioned Artefacts](./lessons/02-datasets-as-versioned-artefacts.md) — status: planned
3. [Feature Stores, Gently](./lessons/03-feature-stores-gently.md) — status: planned
4. [Data Quality Gates before Training](./lessons/04-data-quality-gates-before-training.md) — status: planned

## Practical Activities

Learners reproduce last week's model score exactly from a versioned snapshot, then break it with an unversioned change.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, pin datasets, code and environments so any score can be reproduced?
- Can you, in your own words and without notes, snapshot, hash and document every training dataset's origin?
- Can you, in your own words and without notes, explain sharing and reusing feature definitions between training and serving?
- Can you, in your own words and without notes, stop bad data from reaching training with automated validation?

## Key Takeaways

- artefact versioning — taught, practised and checked in this chapter.
- dataset lineage — taught, practised and checked in this chapter.
- feature stores — taught, practised and checked in this chapter.
- data quality gates — taught, practised and checked in this chapter.

## Further Reading

- Machine Learning Engineering, by Andriy Burkov — a practical, compact reference.
- Designing Machine Learning Systems, by Chip Huyen — the production-ML book.
- Google's Rules of Machine Learning (developers.google.com/machine-learning/guides/rules-of-ml) — free, field-tested guidance.
- MLflow documentation (mlflow.org) for tracking and pipeline hands-on work.
