---
lesson_id: DEVSECOPS-CH01-L01
title: "Introduction to DevSecOps"
chapter_id: DEVSECOPS-CH01
course_id: DEVSECOPS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 1
tags: "devsecops,security,ci-cd,beginner,introduction"
original_slug: "introduction-to-devsecops"
---

**Summary.** What DevSecOps is and how it shifts security into CI/CD.
**Prerequisites.** Familiarity with CI/CD pipelines.; Basic security concepts (CIA triad).

---

# Introduction to DevSecOps

## What Is DevSecOps?

DevSecOps is the practice of integrating security into the DevOps pipeline — "shifting left" so that vulnerabilities are caught at commit time rather than after production. It treats security as a continuous, automated concern shared by the whole team, not a final-stage gate.

A typical DevSecOps stack includes static analysis (SAST), dependency scanning (SCA), secret scanning, container image scanning, infrastructure-as-code policy checks (OPA), dynamic testing (DAST), and runtime protection. Each runs automatically on every change and produces findings that feed back to developers.

## Why It Matters

Late-stage security reviews slow releases and miss bugs. DevSecOps catches problems when they are cheapest to fix, gives developers fast feedback, and produces an auditable trail. As supply-chain attacks and breach costs rise, DevSecOps is becoming mandatory for serious engineering organizations.

## What You Will Learn

- The shift-left mindset and shared responsibility for security.
- SAST, DAST, SCA, and secret scanning tools.
- Container and IaC security scanning.
- Policy as code (Open Policy Agent).
- Handling findings: triage, prioritization, and remediation.

## Key Takeaways

- DevSecOps bakes security into CI/CD, not after it.
- Automated scans find issues early when fixes are cheap.
- Supply chain (dependencies) is a major attack surface.
- Security is a shared, continuous responsibility.

## Next Steps

In the next tutorial, you will add SAST, dependency scanning, and secret scanning to an existing CI pipeline, then triage and remediate the findings.

---

### Recorded Learning Objectives

- Define DevSecOps and the shift-left mindset.
- Identify SAST, DAST, SCA, and secret scanning tools.
- Describe policy as code with Open Policy Agent.
- Explain why supply chain (dependencies) is a major attack surface.
- Recognise the shared responsibility model for security.

### Recorded Key Takeaways

- DevSecOps bakes security into CI/CD, not after it.
- Automated scans find issues early when fixes are cheap.
- Supply chain (dependencies) is a major attack surface.
- Security is a shared, continuous responsibility.

### Recorded Self-Assessment

- I can define DevSecOps and the shift-left mindset.
- I can name three types of automated security scans.
- I can describe policy as code in one sentence.
- I can explain why dependencies are an attack surface.

> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
