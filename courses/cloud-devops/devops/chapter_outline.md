# DevOps — Chapter Outline

> Course ID `DEVOPS` · domain `cloud-devops` · 11 chapters · 43 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn DevOps: CI/CD pipelines, infrastructure as code, containerization, observability, and the culture that ships software safely and often. Automating the path from code to production. The course is designed as a complete beginner-to-competency journey: What DevOps Actually Is → Version Control as the Foundation → Continuous Integration → Continuous Delivery and Deployment → Infrastructure as Code → Containers → Configuration, Secrets and Flags → Observability → Operating Reliably → Security in the Pipeline → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what DevOps actually is — the culture, the three ways and the wall it removes — beyond tool fashion.
- Build the delivery machinery: version control practices, continuous integration, automated deployment pipelines and environments.
- Run infrastructure as code and containers, with configuration and secrets handled safely.
- Operate production responsibly: observability, SLOs, on-call practice, incident response and security in the pipeline.

## Complete Chapter Index

### Chapter 1 — What DevOps Actually Is

- **Directory:** `chapters/01-what-devops-actually-is`
- **Purpose:** Separate the movement from its tools: the wall between dev and ops, the three ways, and the measurable loop that replaces finger-pointing.
- **Learning objectives:**
  - Explain what DevOps is and what it is decidedly not.
  - Explain the classic dev-versus-ops split and the failures it produced.
  - Explain flow, feedback and continuous learning as the discipline's core.
  - Choose the running application the whole course will ship repeatedly.
- **Concepts:** the wall; the three ways; the delivery loop.
- **Lessons:**
  - 1. Introduction to DevOps *(published)*
  - 2. Before DevOps: The Wall *(planned)*
  - 3. The Three Ways, Plainly *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners map their current work-to-production journey on paper and mark every handoff, queue and blame point.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what DevOps is and what it is decidedly not?

### Chapter 2 — Version Control as the Foundation

- **Directory:** `chapters/02-version-control-as-the-foundation`
- **Purpose:** Turn version control into the delivery backbone: branching for flow, reviews as quality, and the repository as the single source of truth.
- **Learning objectives:**
  - Choose trunk-based or short-lived branches for continuous flow, with reasons.
  - Make pull requests the quality gate rather than a formality.
  - Keep code, config and pipeline definitions together in version control.
  - Adopt a release strategy that fits the team's risk appetite.
- **Concepts:** branching for flow; reviews and triggers; the repo as truth.
- **Lessons:**
  - 1. Branching for Flow *(planned)*
  - 2. Reviews as a Quality Stage *(planned)*
  - 3. One Repository, One Truth *(planned)*
  - 4. Releasing from Branches, Honestly *(planned)*
- **Practical work:** Learners adopt a branching policy for the running project and wire the first push into an automated build.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What DevOps Actually Is)
- **Expected competencies:** Can you, in your own words and without notes, choose trunk-based or short-lived branches for continuous flow, with reasons?

### Chapter 3 — Continuous Integration

- **Directory:** `chapters/03-continuous-integration`
- **Purpose:** Make every change proven the moment it lands: build on every push, fast tests first and a main branch that is never broken.
- **Learning objectives:**
  - Wire a pipeline that builds and tests each push automatically.
  - Order the pipeline so failures surface in seconds, not half an hour.
  - Keep main releasable and make broken main a stop-the-line event.
  - Speed pipelines with caches and keep exactly one build artefact per commit.
- **Concepts:** build on every change; fast tests first; flaky test discipline; artefact caching.
- **Lessons:**
  - 1. Build on Every Change *(planned)*
  - 2. Fast Tests First *(planned)*
  - 3. A Main Branch You Can Trust *(planned)*
  - 4. Caching and Artefacts *(planned)*
- **Practical work:** Learners stand up CI for the running project, take main green, and then halve the pipeline's runtime.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Version Control as the Foundation)
- **Expected competencies:** Can you, in your own words and without notes, wire a pipeline that builds and tests each push automatically?

### Chapter 4 — Continuous Delivery and Deployment

- **Directory:** `chapters/04-continuous-delivery-and-deployment`
- **Purpose:** Automate the road to production: pipeline stages, environment promotion, progressive strategies and safe database changes.
- **Learning objectives:**
  - Design stages that mirror the risk profile of each change.
  - Move artefacts through environments and keep environments reproducible.
  - Choose a deploy strategy by blast radius and rollback speed.
  - Deploy schema changes backward-compatibly and coordinated with code.
- **Concepts:** pipeline anatomy; environment promotion; deploy strategies; database changes.
- **Lessons:**
  - 1. Pipeline Anatomy *(planned)*
  - 2. Environments and Promotion *(planned)*
  - 3. Blue-Green, Canary, Rolling *(planned)*
  - 4. Database Changes without Fear *(planned)*
- **Practical work:** Learners promote a real change through dev → staging → production with a manual gate, then automate the gate honestly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Continuous Integration)
- **Expected competencies:** Can you, in your own words and without notes, design stages that mirror the risk profile of each change?

### Chapter 5 — Infrastructure as Code

- **Directory:** `chapters/05-infrastructure-as-code`
- **Purpose:** Stop hand-building servers: declare infrastructure, keep state, and make drift impossible to ignore.
- **Learning objectives:**
  - Explain hand-built servers' fragility and the reproducibility alternative.
  - Describe the desired state and let tooling reconcile it.
  - Plan, apply and review infrastructure changes like code.
  - Manage state carefully and detect unmanaged change.
- **Concepts:** declarative infrastructure; Terraform-style workflows; state; drift.
- **Lessons:**
  - 1. Why Snowflakes Melt *(planned)*
  - 2. Declarative Infrastructure *(planned)*
  - 3. Terraform-Style Workflows *(planned)*
  - 4. State and Drift *(planned)*
- **Practical work:** Learners define a small environment in code, apply it, break it by hand, and let drift detection catch the change.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Continuous Delivery and Deployment)
- **Expected competencies:** Can you, in your own words and without notes, explain hand-built servers' fragility and the reproducibility alternative?

### Chapter 6 — Containers

- **Directory:** `chapters/06-containers`
- **Purpose:** Own the modern shipping unit: images and layers, Dockerfiles that build right, registries and the orchestration idea.
- **Learning objectives:**
  - Explain how layered images make shipping and caching work.
  - Write clean, small, cache-friendly images with a non-root user.
  - Publish and version images so deployments are traceable.
  - Explain what schedulers add when containers multiply.
- **Concepts:** images and layers; Dockerfiles; registries and tags; orchestration, gently.
- **Lessons:**
  - 1. Images and Layers *(planned)*
  - 2. Dockerfiles That Build Right *(planned)*
  - 3. Registries and Tags *(planned)*
  - 4. Orchestration, Gently *(planned)*
- **Practical work:** Learners containerise the running project, shrink the image by half, and explain every layer of the result.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Infrastructure as Code)
- **Expected competencies:** Can you, in your own words and without notes, explain how layered images make shipping and caching work?

### Chapter 7 — Configuration, Secrets and Flags

- **Directory:** `chapters/07-configuration-secrets-and-flags`
- **Purpose:** Separate what varies from what is fixed: per-environment configuration, managed secrets and flags that decouple deploy from release.
- **Learning objectives:**
  - Same artefact, different configuration — applied at run time.
  - Stop leaking secrets into images, logs and repositories.
  - Decouple deployment from release and turn features on for the right users.
  - Enforce organisational rules automatically in the pipeline.
- **Concepts:** environment configuration; secrets management; feature flags; policy as code.
- **Lessons:**
  - 1. Configuration per Environment *(planned)*
  - 2. Secrets, Managed *(planned)*
  - 3. Feature Flags *(planned)*
  - 4. Policy as Code, Gently *(planned)*
- **Practical work:** Learners externalise all configuration, move secrets to a managed store, and ship a dark-launched feature behind a flag.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Containers)
- **Expected competencies:** Can you, in your own words and without notes, same artefact, different configuration — applied at run time?

### Chapter 8 — Observability

- **Directory:** `chapters/08-observability`
- **Purpose:** See what production is really doing: the three signal types, structured logging, dashboards that get used and alerts that get answered.
- **Learning objectives:**
  - Explain logs, metrics and traces as complementary evidence.
  - Emit searchable, correlated logs and read them fast.
  - Build dashboards that answer the questions pages ask.
  - Page on symptoms and keep the alert count sustainable.
- **Concepts:** logs, metrics, traces; structured logging; dashboards; alert design.
- **Lessons:**
  - 1. The Three Signals *(planned)*
  - 2. Structured Logging *(planned)*
  - 3. Dashboards People Actually Open *(planned)*
  - 4. Alerting without Fatigue *(planned)*
- **Practical work:** Learners instrument the running project's pipeline and production app, then page themselves once with a real alert.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Configuration, Secrets and Flags)
- **Expected competencies:** Can you, in your own words and without notes, explain logs, metrics and traces as complementary evidence?

### Chapter 9 — Operating Reliably

- **Directory:** `chapters/09-operating-reliably`
- **Purpose:** Run systems like an SRE: objectives and budgets, humane on-call, practised incident response and postmortems that change things.
- **Learning objectives:**
  - Agree what reliability means and spend the budget consciously.
  - Design a humane rotation that survives without one magical person.
  - Run a structured response with roles, comms and a timeline.
  - Write blameless postmortems with actions that actually ship.
- **Concepts:** SLOs and error budgets; on-call practice; incident response; postmortems.
- **Lessons:**
  - 1. SLOs and Error Budgets *(planned)*
  - 2. On-Call without Heroics *(planned)*
  - 3. Incident Response, Practised *(planned)*
  - 4. Postmortems That Change Things *(planned)*
- **Practical work:** Learners define SLOs for the running project, run a game-day incident, and write the postmortem that follows.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Observability)
- **Expected competencies:** Can you, in your own words and without notes, agree what reliability means and spend the budget consciously?

### Chapter 10 — Security in the Pipeline

- **Directory:** `chapters/10-security-in-the-pipeline`
- **Purpose:** Give the pipeline the security posture the DevSecOps course deepens: dependency scanning, image checks and supply-chain basics.
- **Learning objectives:**
  - Catch security issues in the pipeline instead of after launch.
  - Know what you ship, including everything you did not write.
  - Scan artefacts and configuration for known weaknesses.
  - Explain the attack surface between your code and your deployment.
- **Concepts:** shift-left security; dependency scanning; image and IaC scanning; supply chain basics.
- **Lessons:**
  - 1. Shifting Security Left *(planned)*
  - 2. Dependency Scanning *(planned)*
  - 3. Image and Infrastructure Scanning *(planned)*
  - 4. Supply-Chain Basics *(planned)*
- **Practical work:** Learners add scanning stages to the pipeline, plant a vulnerable dependency, and watch the build refuse it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Operating Reliably)
- **Expected competencies:** Can you, in your own words and without notes, catch security issues in the pipeline instead of after launch?

### Chapter 11 — Capstone and Final Assessment

- **Directory:** `chapters/11-capstone-and-final-assessment`
- **Purpose:** Build the full delivery machine for a real application and prove it under a simulated production incident.
- **Learning objectives:**
  - Ship the running project through CI, delivery and IaC end to end.
  - Get the application to production behind flags, monitors and alerts.
  - Survive the simulated incident and pass the consolidated assessment.
- **Concepts:** full pipeline build; production practice; consolidated assessment.
- **Lessons:**
  - 1. Build a Real Pipeline *(planned)*
  - 2. Deploy a Real App *(planned)*
  - 3. Run a Game Day and the Final Assessment *(planned)*
- **Practical work:** Learners deliver a working pipeline from commit to production and run a game day against it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Security in the Pipeline)
- **Expected competencies:** Can you, in your own words and without notes, ship the running project through CI, delivery and IaC end to end?

## Course Progression Map

```text
START
  ↓ 1. What DevOps Actually Is
  ↓ 2. Version Control as the Foundation
  ↓ 3. Continuous Integration
  ↓ 4. Continuous Delivery and Deployment
  ↓ 5. Infrastructure as Code
  ↓ 6. Containers
  ↓ 7. Configuration, Secrets and Flags
  ↓ 8. Observability
  ↓ 9. Operating Reliably
  ↓ 10. Security in the Pipeline
  ↓ 11. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners map their current work-to-production journey on paper and mark every handoff, queue and blame point.
- Chapter 2: Learners adopt a branching policy for the running project and wire the first push into an automated build.
- Chapter 3: Learners stand up CI for the running project, take main green, and then halve the pipeline's runtime.
- Chapter 4: Learners promote a real change through dev → staging → production with a manual gate, then automate the gate honestly.
- Chapter 5: Learners define a small environment in code, apply it, break it by hand, and let drift detection catch the change.
- Chapter 6: Learners containerise the running project, shrink the image by half, and explain every layer of the result.
- Chapter 7: Learners externalise all configuration, move secrets to a managed store, and ship a dark-launched feature behind a flag.
- Chapter 8: Learners instrument the running project's pipeline and production app, then page themselves once with a real alert.
- Chapter 9: Learners define SLOs for the running project, run a game-day incident, and write the postmortem that follows.
- Chapter 10: Learners add scanning stages to the pipeline, plant a vulnerable dependency, and watch the build refuse it.
- Chapter 11: Learners deliver a working pipeline from commit to production and run a game day against it.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important DevOps terminology (for example: the wall, the three ways, the delivery loop, branching for flow, reviews and triggers, the repo as truth, build on every change, fast tests first) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Phoenix Project, by Kim, Behr and Spafford — the culture story in novel form.
- The DevOps Handbook, by Kim, Humble and others — the practices in detail.
- Google's SRE Book (sre.google/books) — free online, for the operations chapters.
- The Git course in this repository for version-control depth and the Cloud Computing course for the infrastructure layer.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the DevOps discipline end to end. Version-control fundamentals belong to the Git course; cloud building blocks belong to the Cloud Computing course; security-in-the-pipeline depth belongs to the DevSecOps course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
