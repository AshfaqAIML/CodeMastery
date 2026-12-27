# DevSecOps — Chapter Outline

> Course ID `DEVSECOPS` · domain `cybersecurity` · 11 chapters · 43 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn DevSecOps: shifting security left, SAST/DAST, dependency scanning, secrets management, and secure CI/CD pipelines. Baking security into the software pipeline. The course is designed as a complete beginner-to-competency journey: What DevSecOps Is → Security by Design → Security in Version Control → The Secured Pipeline: Static Analysis → Testing the Running Thing → Containers and Infrastructure Security → Deploy and Runtime Security → Detection in the Pipeline → Vulnerability Management → Compliance as Code → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what DevSecOps adds to DevOps: security as a continuous, automated property of the delivery process.
- Threat-model features and pipelines, and encode security requirements as automated checks.
- Build the secured pipeline: secrets hygiene, SAST, dependency scanning, DAST, container and infrastructure-as-code checks.
- Operate the findings: triage honestly, patch at speed, automate evidence and prove compliance continuously.

## Complete Chapter Index

### Chapter 1 — What DevSecOps Is

- **Directory:** `chapters/01-what-devsecops-is`
- **Purpose:** Define the discipline as the removal of the security bottleneck: security shifted left, right and everywhere, automated.
- **Learning objectives:**
  - Explain what DevSecOps is and the bottleneck it removes.
  - Place security checks in design, code, build, deploy and run stages.
  - Explain what velocity did to security in classic pipelines.
  - Adopt the running pipeline the course will secure stage by stage.
- **Concepts:** the security bottleneck; shift everywhere; the DevSecOps loop.
- **Lessons:**
  - 1. Introduction to DevSecOps *(published)*
  - 2. Left Is Not Enough: Shift Everywhere *(planned)*
  - 3. Why DevOps Needed a Sec *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners map a classic end-of-cycle security review and count the places its checks could have run earlier.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what DevSecOps is and the bottleneck it removes?

### Chapter 2 — Security by Design

- **Directory:** `chapters/02-security-by-design`
- **Purpose:** Move security to the cheapest place to fix it: threat modelling features, abuse cases and security requirements as code.
- **Learning objectives:**
  - Make security a design input instead of a launch blocker.
  - Run a lightweight four-question model on a real feature.
  - Write the user stories attackers would write.
  - Express security requirements as automated checks, not documents.
- **Concepts:** secure by design; threat modelling for features; abuse cases; security requirements.
- **Lessons:**
  - 1. Secure by Design *(planned)*
  - 2. Threat Modelling for Features *(planned)*
  - 3. Abuse Cases *(planned)*
  - 4. Security Requirements as Tests *(planned)*
- **Practical work:** Learners threat-model the running project's login and payment features and turn findings into backlog items.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What DevSecOps Is)
- **Expected competencies:** Can you, in your own words and without notes, make security a design input instead of a launch blocker?

### Chapter 3 — Security in Version Control

- **Directory:** `chapters/03-security-in-version-control`
- **Purpose:** Stop the cheapest attacks first: no secrets in code, machine-enforced hygiene at commit and security-aware review.
- **Learning objectives:**
  - Prevent committed secrets with scanning, hooks and managed vaults.
  - Automate hygiene so mistakes bounce before review.
  - Add a security lens to reviews with a short checklist.
  - Evaluate libraries for health before depending on them.
- **Concepts:** secrets hygiene; pre-commit checks; security review; dependency choices.
- **Lessons:**
  - 1. Secrets Never in Code *(planned)*
  - 2. Pre-commit and Server-side Checks *(planned)*
  - 3. Code Review for Security *(planned)*
  - 4. Choosing Dependencies Wisely *(planned)*
- **Practical work:** Learners plant a fake secret, watch the pipeline catch it, then implement prevention and rotation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Security by Design)
- **Expected competencies:** Can you, in your own words and without notes, prevent committed secrets with scanning, hooks and managed vaults?

### Chapter 4 — The Secured Pipeline: Static Analysis

- **Directory:** `chapters/04-the-secured-pipeline-static-analysis`
- **Purpose:** Automate the code-level review: SAST in the build, dependency analysis for known weaknesses and secret detection.
- **Learning objectives:**
  - Run code scanners in the build and handle their noise.
  - Track known weaknesses in everything you did not write.
  - Scan history and stop new secrets continuously.
  - Classify findings honestly and keep signal above noise.
- **Concepts:** SAST; SCA; secret detection; finding triage.
- **Lessons:**
  - 1. Static Analysis (SAST) *(planned)*
  - 2. Dependency Scanning (SCA) *(planned)*
  - 3. Secret Detection at Scale *(planned)*
  - 4. Triage without Despair *(planned)*
- **Practical work:** Learners add SAST and dependency scanning to the pipeline and triage 20 findings into real and false positive.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Security in Version Control)
- **Expected competencies:** Can you, in your own words and without notes, run code scanners in the build and handle their noise?

### Chapter 5 — Testing the Running Thing

- **Directory:** `chapters/05-testing-the-running-thing`
- **Purpose:** Complement static checks with dynamic ones: DAST against the running app, API security testing and gentle fuzzing.
- **Learning objectives:**
  - Attack the running application automatically and read the findings.
  - Test authentication, authorisation and input handling at the API level.
  - Turn every fixed vulnerability into a permanent test.
  - Feed garbage to parsers and watch what survives.
- **Concepts:** DAST; API security testing; security regression tests; fuzzing.
- **Lessons:**
  - 1. Dynamic Analysis (DAST) *(planned)*
  - 2. API Security Testing *(planned)*
  - 3. Security Regression Tests *(planned)*
  - 4. Fuzzing, Gently *(planned)*
- **Practical work:** Learners run DAST against the running project, add a security regression suite and fuzz one parser.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (The Secured Pipeline: Static Analysis)
- **Expected competencies:** Can you, in your own words and without notes, attack the running application automatically and read the findings?

### Chapter 6 — Containers and Infrastructure Security

- **Directory:** `chapters/06-containers-and-infrastructure-security`
- **Purpose:** Secure the artefact and its foundation: hardened images, IaC checks and supply-chain integrity for what you deploy.
- **Learning objectives:**
  - Ship minimal images with no known vulnerabilities and no root.
  - Catch insecure cloud configuration before it is applied.
  - Sign artefacts, pin dependencies and verify what you deploy.
  - Prove what was built, from what, by whom.
- **Concepts:** image scanning and hardening; IaC misconfiguration checks; supply-chain integrity; provenance.
- **Lessons:**
  - 1. Image Scanning and Hardening *(planned)*
  - 2. Infrastructure-as-Code Checks *(planned)*
  - 3. Supply-Chain Integrity *(planned)*
  - 4. Provenance and Traceability *(planned)*
- **Practical work:** Learners scan and shrink a container image, then wire IaC policy checks that fail the build on violation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Testing the Running Thing)
- **Expected competencies:** Can you, in your own words and without notes, ship minimal images with no known vulnerabilities and no root?

### Chapter 7 — Deploy and Runtime Security

- **Directory:** `chapters/07-deploy-and-runtime-security`
- **Purpose:** Keep security at the last mile: deployment gates, least-privilege workloads and runtime protections.
- **Learning objectives:**
  - Make security checks a pass/fail condition of every deployment.
  - Grant identities, filesystems and networks only what the workload needs.
  - Explain what modern runtime defence adds beyond build-time checks.
  - Constrain blast radius with default-deny connectivity.
- **Concepts:** deployment gates; least-privilege workloads; runtime protection; network policy.
- **Lessons:**
  - 1. Security Gates in Promotion *(planned)*
  - 2. Least-Privilege Workloads *(planned)*
  - 3. Runtime Protections *(planned)*
  - 4. Network Policy for Workloads *(planned)*
- **Practical work:** Learners add a security gate to promotion and strip a workload's permissions to the minimum that still works.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Containers and Infrastructure Security)
- **Expected competencies:** Can you, in your own words and without notes, make security checks a pass/fail condition of every deployment?

### Chapter 8 — Detection in the Pipeline

- **Directory:** `chapters/08-detection-in-the-pipeline`
- **Purpose:** Watch the factory itself: security telemetry from builds and deploys, anomaly response and feeding findings back.
- **Learning objectives:**
  - Log builds, approvals and artefacts as security evidence.
  - Notice the build that should not exist or the deploy nobody requested.
  - Freeze, investigate and recover the delivery factory.
  - Turn every detection into a pipeline improvement.
- **Concepts:** pipeline telemetry; anomalies; response; feedback loops.
- **Lessons:**
  - 1. Security Telemetry from the Pipeline *(planned)*
  - 2. Detecting Anomalies *(planned)*
  - 3. Responding to Pipeline Incidents *(planned)*
  - 4. Feeding Findings Back *(planned)*
- **Practical work:** Learners detect a simulated compromised build and run the response playbook end to end.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Deploy and Runtime Security)
- **Expected competencies:** Can you, in your own words and without notes, log builds, approvals and artefacts as security evidence?

### Chapter 9 — Vulnerability Management

- **Directory:** `chapters/09-vulnerability-management`
- **Purpose:** Own the findings pipeline like a product: severity honestly assigned, SLAs that reflect real risk and patches that move fast.
- **Learning objectives:**
  - Score findings by real exploitability and impact, not fear.
  - Match fix timelines to risk tiers and measure against them.
  - Make routine patching a non-event through automation.
  - Accept some risk formally with owners, expiry and compensating controls.
- **Concepts:** severity triage; SLAs and prioritisation; patching at speed; exceptions.
- **Lessons:**
  - 1. Severity, Honestly Assigned *(planned)*
  - 2. SLAs and Prioritisation *(planned)*
  - 3. Patching at Speed *(planned)*
  - 4. Managed Exceptions *(planned)*
- **Practical work:** Learners triage a realistic 50-finding backlog into a plan that meets written SLAs, and defend three exceptions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Detection in the Pipeline)
- **Expected competencies:** Can you, in your own words and without notes, score findings by real exploitability and impact, not fear?

### Chapter 10 — Compliance as Code

- **Directory:** `chapters/10-compliance-as-code`
- **Purpose:** Turn audit season into a query: policy engines, automated evidence and continuous compliance for the standards that matter.
- **Learning objectives:**
  - Encode organisational rules as code the pipeline enforces.
  - Collect audit artefacts automatically from every stage.
  - Interpret the well-known frameworks' spirit without checkbox theatre.
  - Prove control adherence every day instead of once a year.
- **Concepts:** policy engines; automated evidence; standards in practice; continuous compliance.
- **Lessons:**
  - 1. Policy Engines *(planned)*
  - 2. Evidence without Screenshots *(planned)*
  - 3. Standards in Practice *(planned)*
  - 4. Continuous Compliance *(planned)*
- **Practical work:** Learners map one real control set to their pipeline checks and generate the evidence report automatically.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Vulnerability Management)
- **Expected competencies:** Can you, in your own words and without notes, encode organisational rules as code the pipeline enforces?

### Chapter 11 — Capstone and Final Assessment

- **Directory:** `chapters/11-capstone-and-final-assessment`
- **Purpose:** Secure a real pipeline end to end, attack your own factory to prove it, and close with the consolidated assessment.
- **Learning objectives:**
  - Implement every stage-level control from design to runtime.
  - Attempt a scripted set of attacks and document what stopped them.
  - Present the pipeline's posture and pass the consolidated assessment.
- **Concepts:** secured pipeline build; self-attack validation; consolidated assessment.
- **Lessons:**
  - 1. Build a Secured Pipeline *(planned)*
  - 2. Attack Your Own Pipeline *(planned)*
  - 3. The Security Report and Final Assessment *(planned)*
- **Practical work:** Learners deliver a fully secured pipeline and a written security report from an adversarial self-review.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Compliance as Code)
- **Expected competencies:** Can you, in your own words and without notes, implement every stage-level control from design to runtime?

## Course Progression Map

```text
START
  ↓ 1. What DevSecOps Is
  ↓ 2. Security by Design
  ↓ 3. Security in Version Control
  ↓ 4. The Secured Pipeline: Static Analysis
  ↓ 5. Testing the Running Thing
  ↓ 6. Containers and Infrastructure Security
  ↓ 7. Deploy and Runtime Security
  ↓ 8. Detection in the Pipeline
  ↓ 9. Vulnerability Management
  ↓ 10. Compliance as Code
  ↓ 11. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners map a classic end-of-cycle security review and count the places its checks could have run earlier.
- Chapter 2: Learners threat-model the running project's login and payment features and turn findings into backlog items.
- Chapter 3: Learners plant a fake secret, watch the pipeline catch it, then implement prevention and rotation.
- Chapter 4: Learners add SAST and dependency scanning to the pipeline and triage 20 findings into real and false positive.
- Chapter 5: Learners run DAST against the running project, add a security regression suite and fuzz one parser.
- Chapter 6: Learners scan and shrink a container image, then wire IaC policy checks that fail the build on violation.
- Chapter 7: Learners add a security gate to promotion and strip a workload's permissions to the minimum that still works.
- Chapter 8: Learners detect a simulated compromised build and run the response playbook end to end.
- Chapter 9: Learners triage a realistic 50-finding backlog into a plan that meets written SLAs, and defend three exceptions.
- Chapter 10: Learners map one real control set to their pipeline checks and generate the evidence report automatically.
- Chapter 11: Learners deliver a fully secured pipeline and a written security report from an adversarial self-review.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important DevSecOps terminology (for example: the security bottleneck, shift everywhere, the DevSecOps loop, secure by design, threat modelling for features, abuse cases, security requirements, secrets hygiene) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The DevSecOps sections of the OWASP DevSecOps Guideline (owasp.org) — practical, free.
- Practical Cloud Security, by Chris Dotson — for the cloud-control perspective.
- The DevOps and Cybersecurity courses in this repository — the two halves this course joins.
- NIST's Secure Software Development Framework publications (csrc.nist.gov) — the standards grounding.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches security embedded in the delivery pipeline. General security fundamentals belong to the Cybersecurity course and general pipeline craft to the DevOps course; this course owns the intersection.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
