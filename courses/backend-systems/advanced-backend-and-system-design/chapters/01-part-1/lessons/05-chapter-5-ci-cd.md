---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L05
title: "CI/CD"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 5
tags: "advanced-backend-and-system-design"
original_slug: "chapter-5-ci-cd"
---

**Summary.** In real-world development, writing code is only half the job.
**Prerequisites.** None recorded.

---

# CI/CD

### (GitHub Actions, Automated Testing, Deployment Pipelines, DevOps Workflow)

## Introduction (Why This Matters in Backend)

In real-world development, writing code is only half the job.

### 👉 The other half is:

- Testing

- Building

- Deploying

### 🔹 Problem Without CI/CD:

- Manual deployment ❌

- Bugs in production ❌

- Inconsistent builds ❌

### 👉 Example:

### Developer pushes code → manually deploys → error occurs

### 👉 Solution:

### 👉 CI/CD Pipeline

### 🔹 What is CI/CD?

### CI = Continuous Integration

### 👉 Automatically test code when pushed

### CD = Continuous Deployment

### 👉 Automatically deploy code

### 🔹 Flow:

### Code → GitHub → Test → Build → Deploy

### 👉 If you master CI/CD:

- You automate workflows

- You reduce errors

- You become industry-ready

## Core Concepts

## What is CI (Continuous Integration)?

### When you push code:

### 👉 System automatically:

- Runs tests

- Checks errors

- Validates code

### Example:

### Push code → Run tests → Pass/Fail

### Backend Insight:

- Prevents broken code

## What is CD (Continuous Deployment)?

### After tests pass:

### 👉 Code is deployed automatically

### Example:

### Test passed → Deploy to server

### Backend Insight:

- Faster releases

- Less manual work

## What is GitHub Actions?

### GitHub Actions is a tool for:

### 👉 Automating workflows

### 🔹 Trigger:

- Push

- Pull request

- Schedule

### 🔹 Workflow File:

### Located in:

### .github/workflows/main.yml

## Basic GitHub Actions Workflow

name: CI Pipelineon: [push]jobs: build: runs-on: ubuntu-latest steps: - uses: actions/checkout@v2 - name: Install Python uses: actions/setup-python@v2 - name: Install dependencies run: pip install -r requirements.txt - name: Run tests run: pytest

### 🔹 Explanation:

- on → trigger

- jobs → tasks

- steps → actions

## Adding Build Step

### Example:

- name: Build Docker Image run: docker build -t myapp .

## Deployment Step

### Example:

### - name: Deploy run: echo "Deploying..."

### Real Deployment:

- AWS

- DigitalOcean

- VPS

## Environment Variables (Secrets)

### 🔹 Store Secrets in GitHub:

- API keys

- DB passwords

### Example:

```text
env: SECRET_KEY: ${{ secrets.SECRET_KEY }}
```

### Backend Insight:

- Never expose secrets

## CI/CD Pipeline Stages

### Typical Pipeline:

- Code push

- Install dependencies

- Run tests

- Build

- Deploy

### Flow:

### Push → Test → Build → Deploy

## Testing in CI/CD

### Example:

### pytest

### Backend Insight:

- Always test before deployment

## Docker + CI/CD Integration

### Example:

- name: Build Docker Image run: docker build -t app .

### Backend Benefit:

- Consistent deployment

## Branch-Based Deployment

### Example:

- main → production

- dev → staging

### Backend Insight:

- Separate environments

## Real-World Example

### Complete Pipeline:

name: Backend CI/CDon: push: branches: [main]jobs: build: runs-on: ubuntu-latest steps: - uses: actions/checkout@v2 - run: pip install -r requirements.txt - run: pytest - run: docker build -t app . - run: echo "Deploying app"

## Code Examples (Important Patterns)

### Pattern 1: Trigger

### on: push

### Pattern 2: Install

### pip install

### Pattern 3: Test

### pytest

### Pattern 4: Build

### docker build

## Common Mistakes

### ❌ Not writing tests

### ❌ Hardcoding secrets

### ❌ Skipping CI

### ❌ No error handling

### ❌ Manual deployment

## Interview Questions with Answers

### Q1: What is CI/CD?

### Automation of build and deploy

### Q2: What is CI?

### Testing code automatically

### Q3: What is CD?

### Deploying automatically

### Q4: What is GitHub Actions?

### Automation tool

### Q5: Why CI/CD?

### Faster and safer deployment

### Q6: What is pipeline?

### Steps of automation

### Q7: What are secrets?

### Sensitive data

### Q8: Why testing in CI?

### Prevent bugs

## Summary (Quick Revision)

- CI → test code

- CD → deploy code

- GitHub Actions → automation tool

- Pipeline:

- push

- test

- build

- deploy

- Always:

- use secrets

- write tests

### 👉 Master CI/CD =

### ✔ Automated deployment

### ✔ Production-ready workflow

### ✔ Strong interview performance 🚀

