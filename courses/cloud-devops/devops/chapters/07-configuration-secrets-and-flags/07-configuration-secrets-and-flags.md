---
chapter_id: DEVOPS-CH07
chapter_number: 7
title: "Configuration, Secrets and Flags"
course_id: DEVOPS
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Configuration, Secrets and Flags

## Chapter Overview

Separate what varies from what is fixed: per-environment configuration, managed secrets and flags that decouple deploy from release.

## Why This Chapter Matters

This chapter builds directly on Containers (Chapter 6). Separate what varies from what is fixed: per-environment configuration, managed secrets and flags that decouple deploy from release. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Same artefact, different configuration — applied at run time.
- Stop leaking secrets into images, logs and repositories.
- Decouple deployment from release and turn features on for the right users.
- Enforce organisational rules automatically in the pipeline.

## Prerequisites

Chapter 6 (Containers). Each lesson below states its own starting point.

## Chapter Concepts

1. environment configuration
2. secrets management
3. feature flags
4. policy as code

## Lessons

1. [Configuration per Environment](./lessons/01-configuration-per-environment.md) — status: planned
2. [Secrets, Managed](./lessons/02-secrets-managed.md) — status: planned
3. [Feature Flags](./lessons/03-feature-flags.md) — status: planned
4. [Policy as Code, Gently](./lessons/04-policy-as-code-gently.md) — status: planned

## Practical Activities

Learners externalise all configuration, move secrets to a managed store, and ship a dark-launched feature behind a flag.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, same artefact, different configuration — applied at run time?
- Can you, in your own words and without notes, stop leaking secrets into images, logs and repositories?
- Can you, in your own words and without notes, decouple deployment from release and turn features on for the right users?
- Can you, in your own words and without notes, enforce organisational rules automatically in the pipeline?

## Key Takeaways

- environment configuration — taught, practised and checked in this chapter.
- secrets management — taught, practised and checked in this chapter.
- feature flags — taught, practised and checked in this chapter.
- policy as code — taught, practised and checked in this chapter.

## Further Reading

- The Phoenix Project, by Kim, Behr and Spafford — the culture story in novel form.
- The DevOps Handbook, by Kim, Humble and others — the practices in detail.
- Google's SRE Book (sre.google/books) — free online, for the operations chapters.
- The Git course in this repository for version-control depth and the Cloud Computing course for the infrastructure layer.
