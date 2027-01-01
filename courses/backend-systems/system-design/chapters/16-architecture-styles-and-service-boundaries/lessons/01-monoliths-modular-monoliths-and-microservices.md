---
lesson_id: SYSTEM-DESIGN-CH16-L01
title: "Monoliths, Modular Monoliths and Microservices"
chapter_id: SYSTEM-DESIGN-CH16
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Monoliths, Modular Monoliths and Microservices

## Lesson Summary

A monolith is one deployable application, but that does not make its codebase unstructured. This lesson separates deployment shape from module design, then compares a modular monolith with independently deployed services. You will weigh team size, release independence, failure isolation, data ownership, network calls and operational overhead before recommending an architecture for a small product and a larger marketplace.

## Prerequisites

You should understand components and interfaces from Chapter 1, API boundaries from Chapter 5, data ownership from Chapter 6 and basic failure/capacity trade-offs from Chapters 10 and 14. You do not need to have built microservices. The lesson defines deployable unit, module, service and autonomy before using them.

## Learning Objectives

By the end of this lesson, you should be able to:
- distinguish a source-code module from a separately deployed runtime service;
- explain how a modular monolith enforces boundaries inside one deployment;
- compare deployment independence, failure isolation, data ownership and communication costs;
- identify organizational and workload signals that justify extracting a service;
- recommend a proportionate architecture for a small team and a growing multi-team product.

## Concept Coverage and Teaching Notes

### Architecture style is a decision, not a fashion

Imagine a three-engineer team building a booking application. It has users, bookings, payments, email notifications and an admin screen. The team needs to ship features quickly, understand production failures and keep hosting affordable. A microservice for every noun might sound scalable, but each service introduces deployment, network, security, monitoring and data-consistency work. The best architecture is the simplest structure that meets the system's real constraints while preserving a credible path to change.

An **architecture style** is a set of structural choices about components, deployment, communication and ownership. A **monolith** is an application delivered as one deployable unit. It may contain many modules and processes internally, but its release boundary is the whole application. Monolith does not mean one source file, one class or necessarily one server. A monolithic application can run multiple identical instances behind a load balancer.

A monolith is often a strong starting point. Calls between modules can be ordinary in-process calls: they avoid network latency and network partitions. One database transaction may safely cover a use case that needs atomic changes across tightly related data. A single deployment pipeline and one operational surface can be easier for a small team. The trade-off is that modules may become entangled, releases may coordinate unrelated work, and one process can couple resource use and failure domains.

## The modular monolith

A **modular monolith** retains one deployable application while enforcing explicit internal boundaries. Each module owns a cohesive business capability, exposes a small interface and hides its implementation. For example, Booking owns booking rules and booking tables; Billing owns invoices and payment records; Notification owns delivery preferences and notification attempts.

A useful module boundary has four properties:

1. **High cohesion:** code that changes for the same business reason lives together.
2. **Low coupling:** other modules depend on a small, stable interface rather than internal classes or tables.
3. **Ownership:** one module is authoritative for its data and invariants.
4. **Enforceable dependencies:** imports and calls follow an allowed direction.

A modular monolith can be enforced with package boundaries, language visibility, architecture tests, dependency rules, code review and separate module schemas. The key is that the boundary is real, not merely a folder name. A module should not bypass another module's API by updating its tables directly.

Consider a booking request. The HTTP controller calls Booking's application service. Booking validates availability and writes a reservation. It may ask Billing to create a payment intent through a defined module interface. If both modules share one process and transaction manager, some operations can be atomic; however, avoid turning every cross-module use case into one giant transaction. The architecture should make dependencies visible.

## Service-oriented architecture and microservices

**Service-oriented architecture (SOA)** organizes capabilities as services with explicit contracts. SOA is a broad family, not one fixed deployment model. Services may be relatively coarse-grained, may use enterprise integration infrastructure and may be owned by different groups. A system can use SOA without adopting the smallest possible services.

A **microservice architecture** divides a system into independently deployable services aligned to business capabilities or bounded contexts. A service typically owns its data, exposes a contract and can be deployed and scaled separately. The important word is independent, not micro. A service that is tiny but must coordinate every change and deployment with five others is not meaningfully autonomous.

Service autonomy is multidimensional:
- **Build autonomy:** teams can build and test without synchronizing every change.
- **Release autonomy:** one service can be deployed without coordinated release of unrelated services.
- **Runtime autonomy:** a dependency failure does not always make the service unusable; the service can degrade or queue work where appropriate.
- **Data autonomy:** the service controls writes and invariants for its data.
- **Operational ownership:** someone owns its alerts, capacity, security, recovery and on-call response.

Microservices buy independent scaling, deployment and failure isolation, but they create network calls, serialization, distributed tracing needs, service discovery, secrets/certificates, deployment automation, compatibility management and distributed data workflows. A synchronous call can time out after the remote service has completed its work; retrying can duplicate effects unless the operation is idempotent. A service can be healthy in isolation but unusable because a critical dependency is down.

## Compare the styles

| Dimension | Monolith | Modular monolith | Microservices |
|---|---|---|---|
| Deployment | One unit | One unit | Multiple units |
| Internal boundaries | May be weak or strong | Explicit and enforced | Explicit contracts across processes |
| Communication | Mostly in-process | In-process through module APIs | Network or messaging |
| Data | Often shared database | Ownership by module; shared DB may be physically partitioned | Each service controls its data |
| Scaling | Usually whole application | Usually whole deployable, with worker separation possible | Per-service scaling |
| Operations | Lower initial overhead | Moderate design discipline | Higher platform and operational overhead |
| Failure isolation | Process/deploy coupling | Module boundaries, but shared runtime | Can isolate processes, but dependencies add failure paths |

A **distributed monolith** is a set of separately deployed services that remain tightly coupled. Examples include shared database tables, coordinated releases, long synchronous call chains and shared domain libraries that force lockstep upgrades. It combines distributed-system costs with monolithic coordination.

## Worked Example

For the three-engineer booking startup with modest traffic, choose a modular monolith. Define Booking, Billing, Identity and Notifications as modules. Keep a single deployable and managed database initially, but assign table ownership and forbid cross-module writes. Move notification delivery to a background worker or queue if it has a distinct execution profile. This gives a clear seam without introducing four independently operated services.

For a large marketplace with separate teams, high traffic and materially different scaling profiles, independently deployed services may be justified. Shipping may need a separate release cadence; search indexing may scale on event volume; payment processing may require a distinct security boundary and operational controls. Even then, do not split merely because a team exists. Measure coordination cost, deployment bottlenecks, resource mismatch, blast radius and domain cohesion.

A decision record should state: problem observed, evidence, options considered, expected benefit, new operational costs, migration risk and a review date. If the problem can be solved with better modularity, a worker process, a queue or deployment automation, do that before a service extraction.

## Practical selection rules

Prefer a modular monolith when the team is small, domain boundaries are still changing, traffic is manageable and there is no proven need for independent release or scaling. Consider extraction when a cohesive capability has a distinct scaling profile, security boundary, reliability objective, release cadence or team ownership—and the team can operate it.

Do not confuse a modular monolith with a single process that has no boundaries. Do not confuse microservices with a folder-per-service design. Architecture is evaluated by actual dependency and operational behaviour.

## Worked Example

**Scenario:** Evaluate startup backend against large marketplace with separate teams.

The startup has three engineers, modest traffic and one product roadmap. A modular monolith reduces deployment and operational overhead while enforcing domain ownership. A separate notification worker is justified if delivery load or failure isolation demands it, but it can still share the same repository and release pipeline initially.

The marketplace has multiple domain teams, different workload profiles and a need for independent change. Extract only the capabilities where independent ownership creates measurable value. Define service contracts and data ownership before extracting code. Keep a migration path and avoid a big-bang rewrite.

## Practical Activity

**Task:** Recommend an architecture for a three-engineer team and modest traffic. Produce a one-page architecture decision record containing the context, requirements, chosen style, module map, data owners, deployment shape, rejected alternatives, risks and conditions that would trigger reconsideration.

**Expected artefact:** A diagram showing one deployable with Booking, Billing, Identity and Notification modules, explicit module interfaces and data ownership. Add a short table explaining which future signals would justify extraction.

## Common Mistakes and Misconceptions

- **“Monolith means bad architecture.”** A monolith can have excellent internal boundaries and low operational overhead. Diagnose coupling, not the label.
- **“Split by table or screen.”** Tables and screens are technical artefacts, not reliable business boundaries. Split around cohesive capabilities and invariants.
- **“Every service must be tiny.”** Excessive fragmentation creates chatty communication and coordination. Prefer cohesive services.
- **“Microservices automatically improve reliability.”** They isolate some failures but add network and dependency failures. Reliability depends on timeouts, fallback, capacity and operational maturity.
- **“A shared database is harmless if services have different APIs.”** Shared writes couple schemas, releases and ownership. Make one service authoritative for each data set.
- **“A modular monolith cannot scale.”** It can scale horizontally as a whole and can move background workloads to separate processes before full service extraction.

## Knowledge Check With Answer Guidance

1. **How can a monolith be modular?** It can have one deployment while enforcing internal modules, public interfaces, dependency rules and data ownership.
2. **Which costs arrive with services?** Network latency and partial failure, deployment automation, service discovery, security, observability, data consistency and on-call work.
3. **When is a microservice justified?** When a cohesive capability needs independent scaling, deployment, security or reliability and the team can operate it.
4. **What is a distributed monolith?** Multiple services with tight runtime, data or release coupling that prevents meaningful autonomy.

## Assessment and Expected Learning Outcome

Submit the architecture decision record and diagram. A strong answer chooses the least complex style that satisfies explicit requirements, identifies boundaries, describes ownership and names the operational costs of the rejected option.

**Rubric:** requirements and evidence 25%; architecture choice and trade-offs 25%; module/service boundaries 25%; operational and migration reasoning 25%.

## Glossary

- **Monolith:** application delivered as one deployable unit.
- **Modular monolith:** one deployable with explicit internal modules and boundaries.
- **SOA:** service-oriented architecture, a broad approach to organizing capabilities as services.
- **Microservice:** independently deployable service aligned to a cohesive business capability.
- **Autonomy:** ability to build, release, run and evolve without lockstep coordination.
- **Distributed monolith:** separately deployed components that remain tightly coupled.
- **Cohesion:** degree to which responsibilities belong together.
- **Coupling:** degree to which one component depends on another.

## Further Reading

- [AWS Well-Architected: build services focused on business domains](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_service_architecture_business_domains.html)
- [Microsoft: identify microservice boundaries](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries)
- [Martin Fowler: MonolithFirst](https://martinfowler.com/bliki/MonolithFirst.html)
- [Martin Fowler: Microservices](https://martinfowler.com/articles/microservices.html)

## Topic-Specific Visual

![Monoliths, Modular Monoliths and Microservices.](../assets/svg/01-monoliths-modular-monoliths-and-microservices.svg)

**Figure 16.1:** Monoliths, Modular Monoliths and Microservices — dedicated visual supplied with the chapter specification.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
