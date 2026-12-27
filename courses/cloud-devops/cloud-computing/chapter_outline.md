# Cloud Computing — Chapter Outline

> Course ID `CLOUD-COMPUTING` · domain `cloud-devops` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master cloud computing: IaaS, PaaS, SaaS, the major providers (AWS, Azure, GCP), compute, storage, networking, and the cost and architecture patterns that drive modern software. On-demand compute, storage, and services over the network. The course is designed as a complete beginner-to-competency journey: What Cloud Computing Is → The Cloud's Building Blocks → Operating without Clicking → Choosing Compute → Data in the Cloud → Serving Traffic and Load → Security in the Cloud → Reliability by Design → Cost Engineering → Portability and the Wider World → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what cloud computing is and choose sensibly among service models, providers and deployment regions.
- Operate real cloud resources: compute, storage, networking and identity, configured as code where it counts.
- Design for reliability and security: least privilege, backups, high availability and monitoring.
- Manage the bill deliberately: pricing models, rightsizing and a cost dashboard that predicts spend.

## Complete Chapter Index

### Chapter 1 — What Cloud Computing Is

- **Directory:** `chapters/01-what-cloud-computing-is`
- **Purpose:** Define the cloud by what changed: rented, on-demand, metered infrastructure — and the service models that package it.
- **Learning objectives:**
  - Explain what cloud computing is and what actually changed versus owning servers.
  - Explain renting metered infrastructure on demand with everyday analogies.
  - Place the service models on the control spectrum and match them to real uses.
  - Open a free-tier account safely, set billing alarms and adopt the safety rules.
- **Concepts:** from servers to services; IaaS, PaaS, SaaS; why the cloud model won.
- **Lessons:**
  - 1. Introduction to Cloud Computing *(published)*
  - 2. From Servers to Services *(planned)*
  - 3. IaaS, PaaS and SaaS *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners price the same small app three ways — physical, virtual server, managed service — and compare honestly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what cloud computing is and what actually changed versus owning servers?

### Chapter 2 — The Cloud's Building Blocks

- **Directory:** `chapters/02-the-clouds-building-blocks`
- **Purpose:** Learn the atoms everything is built from: instances, storage types, virtual networks and the geography of regions.
- **Learning objectives:**
  - Launch, resize and stop instances and pay only for what runs.
  - Choose among object, block and file storage with real use cases.
  - Explain virtual networks, subnets and private addresses.
  - Place workloads deliberately and explain what geography costs.
- **Concepts:** virtual machines; storage types; virtual networks; regions and zones.
- **Lessons:**
  - 1. Virtual Machines and Instances *(planned)*
  - 2. Storage Types and Their Jobs *(planned)*
  - 3. Networking in the Cloud, Partly *(planned)*
  - 4. Regions, Zones and Latency *(planned)*
- **Practical work:** Learners launch an instance, attach three kinds of storage and diagram the network they just created.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Cloud Computing Is)
- **Expected competencies:** Can you, in your own words and without notes, launch, resize and stop instances and pay only for what runs?

### Chapter 3 — Operating without Clicking

- **Directory:** `chapters/03-operating-without-clicking`
- **Purpose:** Learn the three ways to touch the cloud — console, CLI and infrastructure as code — and why the third one wins.
- **Learning objectives:**
  - Compare the console, CLI and code for safety, speed and repeatability.
  - Create users, roles and policies that grant exactly what is needed.
  - Protect yourself with limits and alerts from day one.
  - Organise resources so cost and ownership stay answerable.
- **Concepts:** console, CLI, code; identity and access management; billing alarms; organisation and tagging.
- **Lessons:**
  - 1. Three Interfaces, One Cloud *(planned)*
  - 2. Identity and Least Privilege (IAM) *(planned)*
  - 3. Billing Alarms and Budgets *(planned)*
  - 4. Tags, Groups and Organisation *(planned)*
- **Practical work:** Learners rebuild a hand-made resource with the CLI, then encode the whole thing as code and destroy/recreate it twice.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (The Cloud's Building Blocks)
- **Expected competencies:** Can you, in your own words and without notes, compare the console, CLI and code for safety, speed and repeatability?

### Chapter 4 — Choosing Compute

- **Directory:** `chapters/04-choosing-compute`
- **Purpose:** Match the compute families to workloads: VMs when you need control, containers when you need portability, serverless when you need none.
- **Learning objectives:**
  - Explain when a plain instance is the right answer and what it costs you.
  - Explain packaging code versus running it on demand without servers.
  - Explain app platforms and what they take off your plate.
  - Select compute from control, cost and traffic shape — with reasons recorded.
- **Concepts:** VMs; containers and serverless; managed platforms; compute selection.
- **Lessons:**
  - 1. VMs: Full Control, Full Responsibility *(planned)*
  - 2. Containers and Serverless *(planned)*
  - 3. Managed Platforms *(planned)*
  - 4. Choosing Compute Honestly *(planned)*
- **Practical work:** Learners deploy the same tiny service as a VM, a container and a serverless function, then compare cost and effort.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Operating without Clicking)
- **Expected competencies:** Can you, in your own words and without notes, explain when a plain instance is the right answer and what it costs you?

### Chapter 5 — Data in the Cloud

- **Directory:** `chapters/05-data-in-the-cloud`
- **Purpose:** Store and serve data the managed way: object buckets, managed databases, caches and the cost of moving bytes.
- **Learning objectives:**
  - Store, serve and protect objects with access control and lifecycle rules.
  - Run a database someone else patcheses, backs up and resizes.
  - Add a managed cache and explain hit rates and freshness.
  - Explain egress pricing before it appears on the bill.
- **Concepts:** object storage, properly; managed databases; caching; data transfer.
- **Lessons:**
  - 1. Object Storage, Properly *(planned)*
  - 2. Managed Databases *(planned)*
  - 3. Caching Layers *(planned)*
  - 4. The Hidden Cost of Moving Bytes *(planned)*
- **Practical work:** Learners host a static site from object storage, add a managed database behind a container, and measure cache effects.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Choosing Compute)
- **Expected competencies:** Can you, in your own words and without notes, store, serve and protect objects with access control and lifecycle rules?

### Chapter 6 — Serving Traffic and Load

- **Directory:** `chapters/06-serving-traffic-and-load`
- **Purpose:** Put the system in front of users: load balancers, DNS, content delivery and the firewalls that guard the door.
- **Learning objectives:**
  - Distribute traffic across healthy instances and watch unhealthy ones leave rotation.
  - Route users to the nearest edge and cache static content globally.
  - Allow exactly the needed traffic and nothing more.
  - Connect services privately and understand what never needs a public address.
- **Concepts:** load balancing; DNS and CDN; security groups and firewalls; private connectivity.
- **Lessons:**
  - 1. Load Balancers *(planned)*
  - 2. DNS and Content Delivery *(planned)*
  - 3. Firewalls and Security Groups *(planned)*
  - 4. Private Connectivity *(planned)*
- **Practical work:** Learners stand a small service behind a load balancer with a CDN in front, then run a scripted traffic spike against it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Data in the Cloud)
- **Expected competencies:** Can you, in your own words and without notes, distribute traffic across healthy instances and watch unhealthy ones leave rotation?

### Chapter 7 — Security in the Cloud

- **Directory:** `chapters/07-security-in-the-cloud`
- **Purpose:** Apply the shared-responsibility split properly: identity-first security, secrets management and the compliance basics.
- **Learning objectives:**
  - Draw the line between what the provider secures and what you must.
  - Prefer roles and short-lived credentials over long-lived keys.
  - Store and rotate secrets in a managed vault, never in files or images.
  - Explain audits and certifications and why they affect architecture.
- **Concepts:** shared responsibility; identity-first security; secrets management; compliance basics.
- **Lessons:**
  - 1. The Shared Responsibility Model *(planned)*
  - 2. Identity-First Security *(planned)*
  - 3. Secrets Management *(planned)*
  - 4. Compliance, Briefly *(planned)*
- **Practical work:** Learners audit a deliberately insecure deployment with a provider security tool and fix the five worst findings.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Serving Traffic and Load)
- **Expected competencies:** Can you, in your own words and without notes, draw the line between what the provider secures and what you must?

### Chapter 8 — Reliability by Design

- **Directory:** `chapters/08-reliability-by-design`
- **Purpose:** Make systems survive failure: backups and snapshots, high-availability patterns, disaster recovery and monitoring that notices.
- **Learning objectives:**
  - Take backups and prove the restore actually works.
  - Spread across zones and survive one location failing.
  - Define recovery targets and design to them with costs attached.
  - Watch health, cost and capacity and get told before users tell you.
- **Concepts:** backups and snapshots; high availability; disaster recovery; monitoring and alerting.
- **Lessons:**
  - 1. Backups You Have Tested *(planned)*
  - 2. High-Availability Patterns *(planned)*
  - 3. Disaster Recovery, Quantified *(planned)*
  - 4. Monitoring and Alerting *(planned)*
- **Practical work:** Learners destroy their own database on purpose and restore it from a snapshot within a stated recovery target.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Security in the Cloud)
- **Expected competencies:** Can you, in your own words and without notes, take backups and prove the restore actually works?

### Chapter 9 — Cost Engineering

- **Directory:** `chapters/09-cost-engineering`
- **Purpose:** Own the bill: unit economics, rightsizing, commitment discounts and a dashboard that predicts the month.
- **Learning objectives:**
  - Compute cost per request or per user and optimise the right number.
  - Match instance sizes to measured load instead of guesses.
  - Use reserved pricing and interruptible capacity where risk allows.
  - Build visibility that forecasts the month before it surprises you.
- **Concepts:** unit economics; rightsizing; reserved and spot capacity; cost dashboards.
- **Lessons:**
  - 1. The Unit Economics of Cloud *(planned)*
  - 2. Rightsizing *(planned)*
  - 3. Commitments and Spot Capacity *(planned)*
  - 4. A Cost Dashboard That Predicts *(planned)*
- **Practical work:** Learners halve a reference architecture's monthly cost with three documented changes and no functional loss.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Reliability by Design)
- **Expected competencies:** Can you, in your own words and without notes, compute cost per request or per user and optimise the right number?

### Chapter 10 — Portability and the Wider World

- **Directory:** `chapters/10-portability-and-the-wider-world`
- **Purpose:** See beyond one provider: lock-in honestly, portable patterns, Kubernetes as a portability layer and migration basics.
- **Learning objectives:**
  - Weigh the real costs of leaving against the real costs of staying generic.
  - Design with standard interfaces where switching matters.
  - Explain the container orchestration idea and its trade-offs.
  - Explain the patterns for moving workloads without a big-bang cutover.
- **Concepts:** vendor lock-in; portable patterns; Kubernetes as a layer; migration basics.
- **Lessons:**
  - 1. Lock-in, Honestly *(planned)*
  - 2. Portable Patterns *(planned)*
  - 3. Kubernetes as a Portability Layer *(planned)*
  - 4. Migration Basics *(planned)*
- **Practical work:** Learners score their capstone design for portability and produce a one-page migration plan for the hardest part.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Cost Engineering)
- **Expected competencies:** Can you, in your own words and without notes, weigh the real costs of leaving against the real costs of staying generic?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Design, build and destroy-on-demand a real cloud deployment, entirely described as code and costed honestly.
- **Learning objectives:**
  - Specify the architecture, security model and budget for a real workload.
  - Implement the whole deployment as reviewable, versioned infrastructure code.
  - Prove reproducibility and present the cost dashboard with the reasons.
- **Concepts:** infrastructure as code; end-to-end build; cost report.
- **Lessons:**
  - 1. Design a Real Deployment *(planned)*
  - 2. Build It with Code *(planned)*
  - 3. Destroy, Rebuild and Report *(planned)*
- **Practical work:** Learners deploy their capstone, demonstrate destroy-and-recreate, and present the monthly cost report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Portability and the Wider World)
- **Expected competencies:** Can you, in your own words and without notes, specify the architecture, security model and budget for a real workload?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to the DevOps course or a cloud specialisation.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue to DevOps, Kubernetes or platform specialisations with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Cloud Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and present the capstone's cost report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Cloud Computing Is
  ↓ 2. The Cloud's Building Blocks
  ↓ 3. Operating without Clicking
  ↓ 4. Choosing Compute
  ↓ 5. Data in the Cloud
  ↓ 6. Serving Traffic and Load
  ↓ 7. Security in the Cloud
  ↓ 8. Reliability by Design
  ↓ 9. Cost Engineering
  ↓ 10. Portability and the Wider World
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners price the same small app three ways — physical, virtual server, managed service — and compare honestly.
- Chapter 2: Learners launch an instance, attach three kinds of storage and diagram the network they just created.
- Chapter 3: Learners rebuild a hand-made resource with the CLI, then encode the whole thing as code and destroy/recreate it twice.
- Chapter 4: Learners deploy the same tiny service as a VM, a container and a serverless function, then compare cost and effort.
- Chapter 5: Learners host a static site from object storage, add a managed database behind a container, and measure cache effects.
- Chapter 6: Learners stand a small service behind a load balancer with a CDN in front, then run a scripted traffic spike against it.
- Chapter 7: Learners audit a deliberately insecure deployment with a provider security tool and fix the five worst findings.
- Chapter 8: Learners destroy their own database on purpose and restore it from a snapshot within a stated recovery target.
- Chapter 9: Learners halve a reference architecture's monthly cost with three documented changes and no functional loss.
- Chapter 10: Learners score their capstone design for portability and produce a one-page migration plan for the hardest part.
- Chapter 11: Learners deploy their capstone, demonstrate destroy-and-recreate, and present the monthly cost report.
- Chapter 12: Learners complete the consolidated assessment and present the capstone's cost report.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Cloud Computing terminology (for example: from servers to services, IaaS, PaaS, SaaS, why the cloud model won, virtual machines, storage types, virtual networks, regions and zones, console, CLI, code) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- AWS Well-Architected Framework (docs.aws.amazon.com/wellarchitected) — provider-neutral in spirit and freely readable.
- Google Cloud Architecture Framework and Azure Well-Architected documentation — the sibling frameworks worth skimming.
- The official documentation of your chosen provider's core services — the hands-on reference.
- The DevOps course in this domain for the pipeline and operations layers that run on top of this foundation.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches cloud concepts hands-on on one provider with free-tier resources. Multi-cloud operations, Kubernetes depth and enterprise networking belong to follow-on specialisations; CI/CD pipelines belong to the DevOps course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
