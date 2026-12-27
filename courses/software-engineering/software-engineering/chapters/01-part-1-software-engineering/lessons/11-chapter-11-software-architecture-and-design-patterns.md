---
lesson_id: SOFTWARE-ENGINEERING-CH01-L11
title: "Chapter 11 — Software Architecture and Design Patterns"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 45
order: 11
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-11-software-architecture-and-design-patterns"
---

**Summary.** Chapter 11 — Software Architecture and Design Patterns
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Define software architecture, distinguish it from detailed design, and identify architectural drivers (functional, quality-attribute scenarios, constraints).
- Describe components, connectors, interfaces, and document architecture with views (4+1) and Architecture Decision Records (ADRs).
- Explain and diagram the major architectural styles: layered, client-server, repository, pipe-and-filter, event-driven, MVC, monolithic/modular-monolithic, component-based, SOA, microservices, distributed.
- Evaluate styles against quality attributes (scalability, performance, availability, security, maintainability, reliability) and reason about trade-offs.
- Explain design patterns and their categories, and apply Singleton, Factory Method, Adapter, Observer, Strategy through the problems they solve.
- Select and justify an architecture for a real project — and explain why microservices are not automatically superior.

---

# Chapter 11 — Software Architecture and Design Patterns

Continuity note: Chapter 10 designed LibMS's detailed structure — modules, contracts, schema, classes — and deliberately deferred one decision: the overall shape of the system. Layered or client-server? One deployable or many services? And when the same design problem recurs (notify dependents, vary an algorithm, wrap an external format), is there a proven solution rather than a fresh invention? This chapter answers both: architectural styles with their quality trade-offs, and design patterns as named, reusable solutions. Chapter 12 will express the resulting design in UML.

## Why This Chapter Matters

Architecture is the set of decisions that are expensive to change later. Choose wrongly and no amount of clean code rescues you: a small team that adopts microservices pays distribution costs it cannot afford; a system needing independent scaling that stays a monolith hits a wall. Architecture is also where quality attributes are won or lost — availability, performance, and security are structural properties, not features you bolt on. Patterns, meanwhile, are the accumulated vocabulary of the profession: they let you say "Adapter here, Observer there" and be understood precisely, instead of reinventing solutions that others have already debugged.

## Prerequisites

Chapter 10: cohesion/coupling, information hiding, SOLID, module partition, contracts, schema. Chapter 9: analysis models. Chapter 6: quality requirements R-01, R-20, R-21, R-24. Chapter 3: component-based development. Basic programming (examples in Python).

## Start With a Real-World Problem

### Eight Services, Zero Deliveries

A sister college's team builds the same library system. They have read that modern companies use microservices, so they split LibMS into eight: members, catalogue, circulation, fines, reservations, reports, notifications, audit. Eight repositories, eight deployment scripts, eight configuration files.

By week 6:

- Issuing a book now requires a network call to members (validate), catalogue (check status), circulation (create loan) — and returning one requires a distributed transaction across circulation and fines. There is no transaction manager; a failure between the two leaves a closed loan with no fine record.

- Debugging a wrong fine means correlating logs across three services with no shared trace ID.

- Two services share the same database "temporarily" — so a schema change breaks both, and neither can deploy independently. The distribution bought nothing but cost.

- Nobody set up monitoring, health checks, or retries. A single service restart fails the whole demo.

- Week 10 arrives. Eight half-working services, zero deployable system.

Meanwhile the LibMS team ships a modular monolith: one deployable, internally partitioned into the same eight modules with enforced boundaries and in-process calls. Same modularity, none of the distribution tax.

Identify the Problem. Which costs did the sister team pay (network latency, partial failure, distributed transactions, ops overhead, debugging) and which benefits did they actually receive (independent deployment? independent scaling? team autonomy?) given a 3-person team and a shared database?

Predict. For a system with 4,000 members, 15,000 titles, and 2 counters, what load justifies eight independently scalable services? Keep your answer for §11.13 and the Numerical Example.

## Intuition

### Load-Bearing Walls, and Standard Doorways

Architecture is the load-bearing walls, the plumbing routes, and the zoning of a building. Moving a chair (detailed design) is cheap; moving a load-bearing wall (architecture) is expensive and affects everything. That is why architecture is defined by significance and cost of change, not by diagram size.

Patterns are standard doorways and staircases. Builders do not reinvent how a doorway works each time; there is a proven arrangement that solves "people must pass between rooms while walls stay sound." Software patterns are the same: named, proven arrangements for recurring problems. Saying "put an Adapter here" communicates a whole structure in one word.

Two cautions the analogy carries: a mansion's zoning is wrong for a shed (microservices for a 3-student project), and you do not install six doorways in a one-room hut because doorways are elegant (pattern overuse).

## Core Concept

### 11.1 What Is Software Architecture?

Definition. Following ISO/IEC/IEEE 42010 (architecture description), architecture is the fundamental concepts or properties of a system in its environment, embodied in its elements, relationships, and in the principles of its design and evolution. Practically: the set of significant, hard-to-change decisions about a system's structure — its major elements, how they interact, and the rules governing both.

Architecture vs detailed design:

| Dimension | Architecture | Detailed design (Ch. 10) |
| --- | --- | --- |
| Scope | System-level structure | Within a module/class |
| Question | What are the major parts and how do they connect? | How does this part work internally? |
| Change cost | High (hard to reverse) | Lower (localized) |
| Driven by | Quality attributes, constraints, scale, team | Functional logic, cohesion/coupling |
| Example | "Modular monolith, layered, one database" | "compute_fine hides the formula; Loan encapsulates due date" |

Architectural drivers = what forces the shape:

- Functional drivers — the major capabilities (circulation, fines, reports).

- Quality-attribute scenarios — measurable, testable statements. Format: stimulus, environment, artifact, response, response measure. LibMS R-21: "Two staff issue the same copy simultaneously (stimulus) under normal load (environment); the circulation subsystem (artifact) permits exactly one success and refuses the other with a reason (response) within 1 second (measure)."

- Constraints — Chapter 4's C-01..C-04: open-source, existing college server, 3 students, 10 weeks.

Architectural decisions and documentation. Record each significant decision as an ADR (Architecture Decision Record):

- ADR-001: Use a modular monolith, not microservices

- Status:   Accepted

- Context:  3 student developers, 10 weeks, one college server, ~4,000 members,

- 2 counters; priorities = dependability, usability, maintainability;

- yearly handover to a new student team.

- Decision: One deployable application, internally partitioned into modules with

- enforced boundaries; layered structure; single relational database.

- Consequences: + simple deployment/debugging/transactions; + low ops overhead;

- - no independent scaling/deployment per module;

- - scaling is whole-application (adequate at this load).

- Revisit when: sustained load exceeds one server, or multiple independent teams

- need separate release cadences.

Architecture is documented as views + rationale + ADRs, not one mega-diagram.

### 11.2 Components, Connectors, Interfaces, and Views

- Component: a unit of computation or state (module, service, layer, database).

- Connector: the mechanism of interaction (procedure call, event, HTTP request, message queue, shared table).

- Interface: the contract a component exposes (operations, data, errors, pre/postconditions).

The same components with different connectors give different styles: modules connected by procedure calls = layered monolith; the same modules connected by HTTP = microservices. Connectors are an architectural decision, not an implementation detail.

Architectural views (Kruchten's 4+1):

- +-----------------------+

- |  SCENARIOS (use cases)|   <- the "+1": validates the others

- +-----------------------+

- LOGICAL             DEVELOPMENT           PROCESS            PHYSICAL

- (functionality,     (code organization: (runtime: concurrency, (deployment:

- classes, modules)   packages, repos)    processes, threads)  nodes, network)

- for analysts        for developers      for integrators      for ops engineers

What it represents / why: no single diagram serves all stakeholders; each view answers a different question and is checked against the scenarios. Components: four views plus use-case scenarios that tie them together. If a view is missing: no physical view → deployment surprises; no process view → concurrency bugs (R-21!); no development view → the team cannot organize the code. Limitation: views must be kept consistent — a stale view lies confidently.

### 11.3 Architectural Styles: Concept and Classification

Definition. An architectural style is a named, recurring pattern of components and connectors with constraints on their arrangement — a template for organizing a system. Styles are chosen for the quality attributes they promote.

| Family | Styles | Organizing idea |
| --- | --- | --- |
| Call-and-return | Layered; Client-server; Monolithic/Modular monolith | Hierarchical invocation |
| Data-centered | Repository | Shared central data store |
| Data-flow | Pipe-and-filter | Sequential transformation of streams |
| Event-based | Event-driven (pub/sub) | Implicit invocation via events |
| Object/component | Component-based; MVC | Encapsulated units with interfaces |
| Distributed | SOA; Microservices; Distributed | Independently deployed networked services |

Styles compose: LibMS will be client-server (browser↔server) and layered internally and MVC in the presentation and event-driven for internal notifications. Choosing a style is not choosing a tribe.

### 11.4 Layered Architecture

Structure: components organized into layers; each layer uses services of the layer below.

- +-------------------------------------------+

- |  Presentation (UI, controllers, views)    |

- +-------------------------------------------+

- |  Business logic (circulation, fines, ...) |

- +-------------------------------------------+

- |  Data access (repositories, queries)      |

- +-------------------------------------------+

- |  Database                                 |

- +-------------------------------------------+

Working principle: a request enters at presentation, descends through business rules to data access, and results ascend. Strict layering permits calls only to the immediate lower layer; relaxed permits any lower layer.

What it represents / why: separation of concerns at system scale (Chapter 10's principle made structural). Components: four layers with downward dependencies. Flow: control descends, data ascends. If a layer is missing: UI talking directly to the database → business rules duplicated in screens (the fine-rule disaster at system scale). Limitation: the sinkhole anti-pattern — requests passing through layers with no added logic, pure overhead; and a performance cost per hop.

Advantages: high cohesion per layer, low coupling across, testability (mock the layer below), portability (swap the database layer), easy onboarding. Limitations: not ideal for high-throughput pipelines; rigid layering can force awkward pass-throughs. Fits: business/transaction systems — LibMS. Poor fit: stream processing, real-time kernels.

### 11.5 Client-Server Architecture

Structure: clients request services; a server provides them over a network.

- 2-TIER                          3-TIER

- [Client (UI+logic)]             [Thin client (UI)]

- |  requests                     |  HTTP

- v                               v

- [Server (database)]             [App server (logic)]

- |

- v

- [Database server]

Working principle: the client sends a request, the server processes and responds. Thin client keeps logic server-side (easy updates); thick client keeps logic client-side (offline capability, richer interaction).

What it represents / why: distribution of responsibility between user machines and a shared server. Components: clients, server(s), network connector. Flow: request/response. If the server is missing: no shared state — each counter has its own records (Chapter 1's original failure). Limitation: the server is a bottleneck and single point of failure unless replicated.

Advantages: centralized data and rules, thin clients simplify deployment, security enforced centrally. Limitations: server scalability/availability limits; network dependency. Fits: LibMS (browsers at counters ↔ college server), most institutional web apps.

### 11.6 Repository Architecture

Structure: subsystems围绕 a central shared data store.

- [Circulation]   [Fines]   [Reports]   [Reservations]

- \           |          |            /

- \          v          v           /

- +--------------------------------+

- |     CENTRAL REPOSITORY (DB)    |

- +--------------------------------+

Working principle: subsystems read/write the shared store; the store is the integration mechanism and the single source of truth.

What it represents / why: data-centric integration — consistency and integrity enforced centrally (constraints, transactions). Components: independent subsystems + one store. Flow: subsystem ↔ store, not subsystem ↔ subsystem. If the repository is missing: each subsystem keeps its own copy → divergence (Team A's three formats). Limitation: the store becomes a schema coupling point (all subsystems depend on its structure) and a performance/availability bottleneck.

Advantages: consistent data, central integrity/backup/security, easy reporting across subsystems. Limitations: schema changes ripple; central bottleneck; subsystems coupled to the data model. Fits: LibMS (one database, ACID transactions for issue+fine), IDEs, CASE tools. Poor fit: independently evolving/scaling services (which is why microservices own their data — §11.13).

### 11.7 Pipe-and-Filter Architecture

Structure: independent filters transform data streams; pipes connect them.

- [source] -> (Filter A) -> (Filter B) -> (Filter C) -> [sink]

- tokenize      parse        optimize

Working principle: each filter reads input, transforms, writes output; filters know nothing of each other; composition is by piping.

What it represents / why: flow-centric decomposition, maximizing reuse and recomposition. Components: filters (transformations) + pipes (transport). Flow: one-directional data stream. If a filter is missing: the pipeline's transformation is incomplete; but filters can be reordered/replaced freely — that is the strength. Limitation: poor for interactive systems; error handling and shared state are awkward; each filter may re-parse data (overhead).

Advantages: high reuse, easy recomposition, natural concurrency, simple filters. Limitations: not interactive; batch/stream orientation; global state hard. Fits: compilers, ETL, log processing, Unix pipelines, signal processing. Poor fit: LibMS's interactive transactions.

### 11.8 Event-Driven Architecture

Structure: producers publish events; consumers subscribe; a broker/bus decouples them.

- [Circulation] --publish "book_returned"--> +-----------+

- | EVENT BUS |

- [Reservations] <--subscribe----------------+-----------+

- [Reports]      <--subscribe----------------|

- [Audit]        <--subscribe----------------|

Working principle: the publisher does not know who listens (implicit invocation); adding a consumer requires no change to the producer.

What it represents / why: decoupling in time and knowledge — the strongest form of low coupling between components. Components: producers, bus, consumers, events. Flow: event publication → delivery → handler execution (often asynchronous). If the bus is missing: the producer must call each consumer explicitly (control/content coupling returns). Limitation: ordering, delivery guarantees, and debugging become hard; eventual consistency; a failing subscriber can silently miss events.

Advantages: extensibility (add subscribers freely), loose coupling, natural for notifications/integration. Limitations: hard to reason about flow; testing/ordering complexity; needs idempotency and retries. Fits: GUIs, notification systems, integrations; LibMS uses it internally (Observer, §11.19) for book_returned → reservations/audit, without a distributed broker.

### 11.9 Model-View-Controller (MVC)

Structure: separate the data/logic (Model), its presentation (View), and input handling (Controller).

- user input

- |

- v

- [CONTROLLER] ----updates----> [MODEL]

- |                         |

- | selects                 | notifies / provides data

- v                         v

- [VIEW] <------reads----------+

- |

- v  rendered UI to user

Working principle: the controller interprets input and updates the model; the view renders model state; the model holds data and rules and knows nothing of UI.

What it represents / why: separation of concerns within the presentation tier — multiple views of one model, UI changes without touching logic. Components: model, view, controller. Flow: input → controller → model → view. If the model is separated from the view poorly: business rules leak into screens (the duplicated-rule disaster). Limitation: ceremony for trivial UIs; variants (MVP, MVVM) exist because controller/view boundaries blur in modern frameworks.

Advantages: multiple views, testable logic, UI independence. Limitations: indirection; framework-specific interpretations. Fits: interactive web/desktop UIs — LibMS's web layer. Composes with layered: MVC lives inside the presentation layer of a layered system.

### 11.10 Monolithic and Modular Monolithic

- MONOLITH (unstructured)   MODULAR MONOLITH          MICROSERVICES

- +--------------------+    +--------------------+    [S1] [S2] [S3]

- | everything tangled |    | [M1][M2][M3][M4]   |     |    |    |

- | no boundaries      |    | enforced boundaries|    [DB1][DB2][DB3]

- +--------------------+    | one deployable     |    independent deploy

- one deployable           +--------------------+    network connectors

Monolithic: one deployable unit. Simple to build, deploy, test, and transact — but can decay into a tangle, and scaling/deployment are all-or-nothing.

Modular monolithic: one deployable, but internally partitioned with enforced module boundaries (Chapter 10's modules, narrow interfaces, no reaching into internals). It keeps the monolith's simplicity while providing most of microservices' modularity benefits — without the distribution tax.

Advantages (modular monolith): in-process calls (fast, no partial failure), single ACID transaction across modules (issue+fine is atomic), simple debugging/deployment, easy for a small team, and a clean extraction path later. Limitations: one technology stack, one release cadence, whole-app scaling. Fits: small teams, moderate load, tight deadlines — LibMS. Poor fit: many independent teams needing separate releases, or components with wildly different scaling profiles.

### 11.11 Component-Based Architecture

Structure: the system is assembled from reusable components with defined interfaces, possibly at runtime (plugins).

- [Application core]

- |  requires: MemberRepository, Notifier, ReportEngine

- v

- ( I1 )      ( I2 )      ( I3 )     <- provided interfaces

- [ERP adapter][Print notif.][Report component]

Working principle: components are selected, adapted, and composed; the core depends on interfaces, not implementations (DIP, Chapter 10).

What it represents / why: reuse as the organizing principle (Chapter 3's CBD made structural). Components: core + pluggable components + interfaces. If interfaces are unstable: every component change ripples. Limitation: component mismatch and dependency evolution — the Ariane 5 lesson (Chapter 1): reused components must be re-validated in the new context.

Advantages: reuse, replaceability, faster delivery. Limitations: integration/verification burden, vendor/OSS evolution risk. Fits: systems rich in commodity capabilities (auth, reporting, payments) — LibMS uses it for the ERP adapter and report engine.

### 11.12 Service-Oriented Architecture (Fundamentals)

Structure: coarse-grained, contract-first services integrated enterprise-wide, historically via an Enterprise Service Bus (ESB).

- [App A]   [App B]   [App C]

- \        |        /

- +------------------+

- |       ESB        |   routing, transformation, orchestration

- +------------------+

- |        |       |

- [Service1][Service2][Service3]

Working principle: services expose formal contracts; the ESB handles routing, protocol/format transformation, and orchestration; governance is centralized.

Advantages: enterprise integration and reuse across heterogeneous systems; formal contracts. Limitations: ESB becomes a heavyweight central dependency; governance overhead; coarse granularity. Fits: large enterprises integrating many existing systems. Poor fit: a single small application.

### 11.13 Microservices (Fundamentals)

Structure: small, independently deployable services, each owning its data, communicating via lightweight protocols (HTTP/events) — "smart endpoints, dumb pipes" (no ESB).

- [API Gateway]

- /     |      \

- [Svc A] [Svc B] [Svc C]     each independently deployable

- |        |        |

- [DB A]   [DB B]   [DB C]    each owns its data (no shared DB!)

Defining characteristics: independent deployment; decentralized data ownership; decentralized governance; failure isolation; automation-heavy operations (CI/CD, monitoring, tracing).

Advantages: independent scaling and release per service; team autonomy; technology diversity; fault isolation. Limitations (the honest list): network latency and partial failure; distributed transactions replaced by sagas/eventual consistency; operational overhead (deployment, monitoring, tracing, service discovery); harder testing and debugging; data consistency across services; requires organizational maturity.

Anti-pattern: microservices sharing one database = a distributed monolith — all the costs, none of the independence (the sister team's mistake).

Fits: large systems, many teams, divergent scaling needs, mature DevOps. Does not fit: 3 students, 10 weeks, one server, 4,000 members. Do not assume microservices are superior — they trade modularity benefits for distribution costs, and the trade is only favorable at sufficient scale and organizational maturity.

### 11.14 Distributed Architecture Fundamentals

- [Node 1] <---- network ----> [Node 2]

- |                           |

- partial failure           no global clock

- latency, loss             independent state

Realities: the network is unreliable; latency is non-zero; calls can fail ambiguously (timeout ≠ failure — the operation may have succeeded); there is no global clock; state is partitioned.

CAP: in the presence of a network partition, a distributed system must choose between consistency and availability. (Without partitions, you can have both.) This is why cross-service transactions become sagas and eventual consistency.

Fallacies of distributed computing (a few): the network is reliable; latency is zero; bandwidth is infinite; the network is secure; topology doesn't change; there is one administrator.

When distribution is justified: geographic latency, massive scale, independent team cadences, fault isolation requirements. When not: small load, small team, tight deadline — the LibMS case.

### 11.15 Quality Attributes and Architectural Trade-offs

| Attribute | Meaning | Architectural tactics | Style implication |
| --- | --- | --- | --- |
| Performance | Response time, throughput | caching, reduce hops, concurrency, pooling | in-process calls beat network hops |
| Scalability | Handle growth | horizontal replication, statelessness, partitioning, async queues | microservices scale parts; monolith scales whole |
| Availability | Uptime under failure | redundancy, failover, health checks, retries, circuit breakers | serial dependencies reduce it; parallel redundancy raises it |
| Security | Resist misuse | authentication, authorization, least privilege, encryption, audit, boundary validation | centralized enforcement simpler; distribution widens attack surface |
| Maintainability | Cheap safe change | modularity, low coupling, information hiding, tests, docs | modular monolith ≈ microservices on modularity |
| Reliability | Correct behavior over time | transactions, idempotency, fault detection/recovery | single ACID transaction beats distributed saga for simplicity |

The trade-off principle: no style maximizes all attributes. Microservices improve independent scalability and deployability but worsen latency, availability-in-series, operational simplicity, and consistency. A monolith improves simplicity, latency, and transactional integrity but limits independent scaling and release. Architecture is choosing which attributes matter most for this system — for LibMS: dependability, usability, maintainability (Chapter 1), which point to a modular monolith.

### 11.16 Design Patterns: Concept and Categories

Definition. A design pattern is a named, proven solution to a recurring design problem in a context, describing the structure, participants, and consequences. Popularized by the "Gang of Four" (Gamma, Helm, Johnson, Vlissides, 1994) with 23 patterns.

Pattern vs style: patterns operate at component/class granularity; styles at system granularity. Patterns are the vocabulary of detailed design; styles the vocabulary of architecture.

Template used here: Name → Problem → Solution → Structure → Code → Consequences/cautions → LibMS use.

| Category | Intent | Patterns covered (of 23) |
| --- | --- | --- |
| Creational | How objects are created | Singleton, Factory Method |
| Structural | How classes/objects compose | Adapter |
| Behavioral | How objects interact and share responsibility | Observer, Strategy |

Caution — "patternitis": applying patterns where a plain function suffices violates KISS/YAGNI (Chapter 10). Learn the problem first; the pattern is the answer to a problem you must actually have.

### 11.17 Creational Patterns: Singleton and Factory Method

Singleton — Problem: exactly one instance of a resource must exist and be shared (configuration, a loaded holiday calendar), and creating duplicates would be wasteful or inconsistent.

- [Client A] ---\

- [Client B] ----> ( Singleton: one instance ) --- holds shared state

- [Client C] ---/

- class HolidayCalendar:

- _instance = None

- def __new__(cls):

- if cls._instance is None:

- cls._instance = super().__new__(cls)

- cls._instance._holidays = load_holidays()   # loaded once

- return cls._instance

Consequences/cautions: guarantees one instance, but introduces global state and a hidden dependency, complicates unit testing (shared state across tests), and needs care under concurrency. Prefer creating one instance and injecting it (DIP, Chapter 10) — use Singleton only when enforced uniqueness is genuinely required. LibMS: one holiday-calendar/config instance per process.

Factory Method — Problem: a class must create objects but must not be coupled to their concrete classes (the choice varies by subclass or configuration).

- [Creator] --defines--> ( factory method )

- ^                        |

- | overrides              v creates

- [ConcreteCreator] ------> [ConcreteProduct]

- class Notifier:                                  # product interface

- def send(self, member, msg): ...

- class PrintNotifier(Notifier):

- def send(self, member, msg): print_slip(member, msg)

- class NotificationService:                       # creator

- def create_notifier(self) -> Notifier:       # factory method

- raise NotImplementedError

- def notify(self, member, msg):

- self.create_notifier().send(member, msg) # depends on abstraction

- class PrintNotificationService(NotificationService):

- def create_notifier(self): return PrintNotifier()

Consequences: callers depend on abstractions (OCP/DIP); adding an email notifier later means a new subclass, not edited callers. Caution: extra classes — overkill if there is only ever one product (a simple function or dictionary suffices). LibMS: notification channels (print now, email later if scope changes).

### 11.18 Structural Pattern: Adapter

Problem: you must use an existing component whose interface does not match the one your system expects (external formats, legacy code, third-party libraries).

- [Client] --expects--> ( Target interface )

- ^

- | implements

- [ ADAPTER ] --wraps--> [ Adaptee (external) ]

- class MemberRepository:                      # target: our internal interface

- def get_member(self, member_id): ...

- class ErpCsvAdapter(MemberRepository):       # adapter

- def __init__(self, csv_path):

- self._rows = parse_erp_csv(csv_path) # adaptee: the ERP CSV format

- def get_member(self, member_id):

- row = self._rows[member_id]

- return Member(row["id"], row["full_name"], row["category"])

Consequences: the external format is owned in one place (fixing Chapter 10's external coupling); the rest of the system depends on the internal interface; swapping the ERP source means writing a new adapter. Caution: adapters can accumulate leaky assumptions — keep them thin and translate, don't add business logic. LibMS: I-01 ERP member import; also the barcode-scanner input.

### 11.19 Behavioral Patterns: Observer and Strategy

Observer — Problem: when one object changes state, several others must react — but the subject must not be coupled to them (adding a reactor should not modify the subject).

- [Subject: Circulation] --publishes event--> ( bus / subject list )

- |  knows only "notify subscribers"

- +--> [Reservation handler]  (hold trigger)

- +--> [Audit handler]

- +--> [Report handler]

- class EventBus:

- def __init__(self): self._subs = {}

- def subscribe(self, event, fn): self._subs.setdefault(event, []).append(fn)

- def publish(self, event, payload):

- for fn in self._subs.get(event, []): fn(payload)

- bus = EventBus()

- bus.subscribe("book_returned", reservations.on_return)   # R-07 hold trigger

- bus.subscribe("book_returned", audit.record)             # D-02 audit

- bus.publish("book_returned", {"copy_id": c, "loan_id": l})

Consequences: the circulation module never names its dependents (lowest coupling); adding a subscriber is a one-line registration. Cautions: notification order is unspecified; cascading updates and hidden control flow make debugging harder; failing handlers need isolation; unsubscribe to avoid leaks. LibMS: in-process events, not a distributed broker.

Strategy — Problem: a family of algorithms must be interchangeable at runtime, and conditionals over variants would grow unmanageably (violating OCP).

- [Context: compute_fine] --uses--> ( Strategy interface )

- ^

- +-------------------+-------------------+

- [StudentFine]        [FacultyFine]        [AlumniFine]

- def student_fine(chargeable, price): return min(chargeable * 1, price)

- def faculty_fine(chargeable, price): return min(chargeable * 1, price)

- POLICIES = {"student": student_fine, "faculty": faculty_fine}

- def compute_fine(member_type, days_late, holidays, price):

- chargeable = max(0, days_late - 7) - holidays

- return POLICIES[member_type](max(0, chargeable), price)

Consequences: adding "alumni" registers a new strategy without editing compute_fine (OCP, Chapter 10); policies are independently testable. Caution: for one fixed rule, a plain function is simpler (KISS). LibMS: fine policies per member type; the single fine formula still lives in one place (DRY).

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Software architecture | Hard-to-change structure | Fundamental concepts/properties embodied in elements, relationships, design/evolution principles (42010) | Modular monolith |
| Component | Unit of computation/state | An architectural element with interfaces | Circulation module |
| Connector | Interaction mechanism | Means by which components interact | Procedure call, HTTP, event |
| Interface | Contract | Exposed operations/data/errors with obligations | compute_fine signature |
| Architectural style | Recurring structure | Named pattern of components/connectors with constraints | Layered |
| View | Stakeholder-specific description | Representation of the system from one perspective (4+1) | Physical view |
| ADR | Decision record | Context, decision, consequences, status of a significant choice | ADR-001 |
| Quality-attribute scenario | Testable quality requirement | Stimulus, environment, artifact, response, measure | R-21 scenario |
| Modular monolith | One deployable, partitioned | Single deployment with enforced internal module boundaries | LibMS |
| Microservices | Independent services | Independently deployable services owning their data | Large SaaS |
| ESB | Enterprise bus | Central integration/routing/transformation middleware | SOA |
| CAP | Partition trade-off | Under partition, choose consistency or availability | Distributed design |
| Design pattern | Proven solution | Named solution to a recurring design problem in context | Adapter |
| Creational/Structural/Behavioral | Pattern categories | Creation / composition / interaction intent | §11.16 |
| Singleton / Factory Method | Creational | One instance / subclass-decided creation | Calendar / notifier |
| Adapter / Observer / Strategy | Structural / behavioral | Interface translation / publish-subscribe / interchangeable algorithm | ERP / events / policies |

## Working Principle

How to choose and document an architecture, step by step:

- Gather drivers: functional capabilities, quality-attribute scenarios (measurable), constraints (team, time, budget, platform).

- Rank the attributes for this system (LibMS: dependability > usability > maintainability > scalability).

- Shortlist styles whose strengths match the top attributes and whose assumptions the project satisfies (team size, ops maturity, load).

- Stress-test each candidate against the constraints and the costs it imposes (distribution tax, ops overhead, consistency model).

- Compose compatible styles (client-server + layered + MVC + internal events).

- Apply patterns where a recurring problem actually exists — not decoratively.

- Document views (4+1) + ADRs with rationale and revisit conditions.

- Validate with scenarios: walk R-21 (concurrency), R-25 (restore), and a load scenario through the architecture; check the response measures are achievable.

- Revisit when drivers change (load, team count, release cadence) — architecture is a living decision, not a monument.

## Diagram and Visual Explanation

### The LibMS Architecture (Chosen)

- [Browser: counter staff / librarian / member]

- | HTTP

- v

- +-------------------------------------------+

- |  PRESENTATION (MVC: controllers + views)  |

- +-------------------------------------------+

- | in-process calls

- v

- +-------------------------------------------+

- |  BUSINESS MODULES (enforced boundaries)   |

- |  circulation | fines | reservations       |

- |  catalogue   | members | reports          |

- |     \-- internal event bus (Observer) --/ |

- +-------------------------------------------+

- | repository interfaces

- v

- +-------------------------------------------+

- |  DATA ACCESS (repositories, Adapter: ERP) |

- +-------------------------------------------+

- |

- v

- [ Single database ]

- ONE DEPLOYABLE = MODULAR MONOLITH

What it represents. LibMS's architecture: client-server externally, layered internally, MVC in presentation, an in-process event bus for decoupled notifications, repository interfaces for data access, one database, one deployable. Why it is needed. It shows how several styles compose to serve the ranked attributes, and where each pattern lives. Components. Browser clients; presentation layer; six business modules with enforced boundaries; internal Observer bus; data-access layer with the ERP Adapter; single database. Flow. HTTP request → controller → business module → repository → database, results ascend; book_returned events fan out in-process to reservations/audit. If a component is missing: no enforced boundaries → the monolith decays into a tangle; no repository layer → storage decisions leak upward; no event bus → circulation hard-codes its dependents. How it helps. Issue+fine is one ACID transaction (dependability), calls are in-process (performance), modules are independently changeable (maintainability), deployment is one artifact (a 3-student team can operate it). Limitations. Whole-app scaling and one release cadence; if load or team count grows substantially, ADR-001's revisit conditions trigger extraction of a service.

## Step-by-Step Example

### A Tiny Architecture Decision: The Notice-Board App

Drivers: 2 students, 12 days, department server, ~200 viewers, low load; attributes: simplicity, maintainability. Candidates: (a) microservices — rejected immediately (2 developers, no ops capacity); (b) single-file script — rejected (no boundaries, unmaintainable); (c) small layered monolith — chosen: presentation (templates) → logic (post/expire/list) → data access → one small database. Patterns: none needed yet (KISS) — a plain function per rule. ADR: one paragraph recording the choice and the revisit condition ("if the college adopts it campus-wide, revisit deployment and load"). Architecture in miniature: drivers → shortlist → stress-test → compose → record.

## Practical Software Engineering Example

### LibMS Architecture in Practice

Drivers: R-01 search ≈1 s; R-21 concurrency correctness; R-25 restore ≤30 min; constraints C-01..C-04; priorities dependability/usability/maintainability.

Decision (ADR-001): modular monolith; layered; MVC presentation; repository data access; internal Observer bus; single relational database; one deployable on the college server.

Patterns applied, each to a real problem:

| Pattern | Problem it solves here |
| --- | --- |
| Adapter | ERP CSV format ≠ internal MemberRepository (I-01) |
| Strategy | Fine policies vary by member type; avoid conditionals (OCP) |
| Observer | book_returned must trigger holds/audit without coupling circulation to them |
| Factory Method | Notification channel may change (print now, email later) |
| Singleton (used sparingly) | One holiday-calendar/config instance per process |

Rejected alternatives, with reasons: microservices (distribution tax, no ops maturity, shared-DB anti-pattern risk, 3-person team); SOA/ESB (enterprise integration machinery for one app); pipe-and-filter (interactive transactions, not streams); pure unstructured monolith (would decay; boundaries are the point).

Validation against scenarios: R-21 concurrency is handled by a single database transaction with row locking — trivial in one process/DB, a saga in microservices. R-25 restore is one database restore, not N service restores. Performance: in-process calls keep the issue transaction well inside its 30 s target (quantified next).

## Numerical Example

### Example 1 — Latency Budget: In-Process vs Network Calls

Purpose: quantify the distribution tax on a single transaction. Assumptions (illustrative): in-process call 0.01 ms; network call 2 ms; database query 2 ms; the issue transaction needs 5 internal calls and 3 database queries.

- Modular monolith: 5 x 0.01 + 3 x 2 = 0.05 + 6 = 6.05 ms

- Microservices:    5 x 2    + 3 x 2 = 10   + 6 = 16.00 ms

- Ratio = 16.00 / 6.05 = 2.64x slower

Interpretation: distribution multiplies internal-call cost by 200× per call (0.01 → 2 ms), turning a 6 ms transaction into 16 ms — before counting retries, serialization, and partial-failure handling. At LibMS's load this buys nothing. Limits: figures are illustrative; real networks vary; microservices can win when calls are parallelized or when independent scaling removes a bottleneck — neither applies here.

### Example 2 — Availability: Serial Dependencies vs Parallel Redundancy

Purpose: show that distribution can reduce availability while redundancy increases it. Assumption: each service is independently 99.9% available; a request needs 5 services in series; year = 8,760 hours.

- Serial chain availability = 0.999^5 = 0.995010 -> 99.501%

- Downtime/year (chain)  = 8760 x (1 - 0.995010) = 43.71 hours

- Downtime/year (single) = 8760 x (1 - 0.999)    =  8.76 hours

- Ratio = 43.71 / 8.76 ~ 5x worse

- Parallel redundancy (2 independent instances, each 99%):

- Availability = 1 - (1 - 0.99)^2 = 1 - 0.0001 = 0.9999 -> 99.99%

- Downtime/year = 8760 x 0.0001 = 0.876 hours

Interpretation: chaining services multiplies failure probability — five "three-nines" services in series give barely two-and-a-half nines. Redundancy in parallel does the opposite. This is the quantitative rebuttal to "microservices are more available." Limits: assumes independence (correlated failures — shared network, shared DB — break the math); formal reliability mathematics (MTTF/MTTR/MTBF) is Chapter 15.

## Comparison

### Master Style Comparison

| Style | Structure | Best for | Key strength | Key weakness |
| --- | --- | --- | --- | --- |
| Layered | Stack of layers | Business/transaction systems | Separation, testability | Sinkhole overhead |
| Client-server | Clients ↔ server | Shared institutional apps | Central data/rules | Server bottleneck |
| Repository | Subsystems + central store | Data-centric systems | Consistency, integrity | Schema coupling |
| Pipe-and-filter | Filters + pipes | Streams, compilers, ETL | Reuse, recomposition | Poor interactivity |
| Event-driven | Pub/sub + bus | Notifications, integration | Loose coupling | Ordering/debugging |
| MVC | Model/View/Controller | Interactive UIs | UI independence | Indirection |
| Modular monolith | One deployable, partitioned | Small teams, moderate load | Simplicity + modularity | Whole-app scaling |
| Component-based | Core + pluggable components | Reuse-rich systems | Replaceability | Mismatch/evolution risk |
| SOA | Services + ESB | Enterprise integration | Cross-system reuse | Heavyweight bus |
| Microservices | Independent services + own data | Large teams, high scale | Autonomy, scaling | Distribution tax |

### Monolith vs Modular Monolith vs Microservices

| Dimension | Monolith (unstructured) | Modular monolith | Microservices |
| --- | --- | --- | --- |
| Deployment | One unit | One unit | Many independent |
| Internal boundaries | None | Enforced | Process boundaries |
| Calls | In-process, tangled | In-process, via interfaces | Network |
| Transactions | Single ACID | Single ACID | Sagas / eventual |
| Ops overhead | Low | Low | High |
| Independent scaling | No | No | Yes |
| Team fit | Any (decays) | Small/medium | Many teams, mature DevOps |
| LibMS verdict | Rejected (decay) | Chosen | Rejected (cost) |

### SOA vs Microservices

| Dimension | SOA | Microservices |
| --- | --- | --- |
| Granularity | Coarse, enterprise | Fine, application |
| Integration | ESB (smart pipes) | Dumb pipes, smart endpoints |
| Data | Often shared | Owned per service |
| Governance | Centralized | Decentralized |
| Goal | Enterprise reuse/integration | Independent deployability |

### Architecture vs Pattern

| Dimension | Architectural style | Design pattern |
| --- | --- | --- |
| Granularity | System | Component/class |
| Concern | Structure, quality attributes | Recurring local design problem |
| Example | Layered | Adapter |
| Change cost | High | Moderate |

## Advantages and Limitations

Advantages of explicit architecture and patterns: quality attributes are designed rather than hoped for; expensive decisions are recorded with rationale and revisit conditions; the team shares a vocabulary; proven solutions avoid reinventing (and re-debugging) known problems; the system's evolution path is explicit.

Limitations, honestly: architecture can be over-designed for the problem (microservices for a shed); patterns can be applied decoratively (patternitis), adding indirection without benefit; documented architecture decays if not maintained; and no style or pattern removes essential difficulty (Brooks) or replaces judgment. The right architecture is the simplest one that satisfies the ranked quality attributes under the real constraints.

## Common Beginner Mistakes

- "Architecture = a big diagram." It is the significant decisions plus rationale, documented in views and ADRs.

- "Architecture and detailed design are the same." Different scope, change cost, and drivers.

- "Microservices are always better." They trade modularity for distribution costs; unfavorable at small scale/maturity.

- "Microservices can share a database." That is a distributed monolith — costs without independence.

- "More services = more availability." Serial dependencies multiply failure probability (Numerical Example 2).

- "Layering is free." Sinkhole pass-throughs add latency and code without value.

- "Patterns everywhere." KISS/YAGNI: a plain function beats a needless factory.

- "Singleton is convenient." It is global state; prefer injecting a single instance.

- "Observer is simple." Order, cascades, and failures make it subtle; isolate handlers.

- "One view documents the architecture." Different stakeholders need logical/development/process/physical views.

- "Choose the style first, then find requirements." Drivers rank attributes; styles serve them.

- "Architecture is permanent." ADRs carry revisit conditions; drivers change.

Find the Mistake. A design document says: "We use 12 microservices sharing one PostgreSQL database, communicating through an ESB, with a Singleton holding the current user's session, and Observer for every method call." Identify four errors. (Answers: shared DB = distributed monolith; ESB + microservices = mismatched styles; Singleton for per-user session = wrong scope/global state; Observer for every call = patternitis, obscures control flow.)

## Academic Perspective

Definitions to reproduce: software architecture (42010 sense); component/connector/interface; architectural style; design pattern and its categories; the five patterns' intents.

High-frequency long answers: "Explain layered architecture with diagram, advantages, limitations"; "Explain MVC"; "Explain microservices vs monolithic with trade-offs"; "Explain client-server and repository styles"; "Explain design patterns; explain Singleton, Factory, Adapter, Observer, Strategy with diagrams/code"; "Explain architectural views and quality attributes."

Traps that separate grades: architecture vs design; styles compose; microservices ≠ automatically superior; shared DB anti-pattern; serial availability math; CAP is under partition; Singleton's global-state caution; Observer's ordering caution; pattern vs style granularity; SOA's ESB vs microservices' dumb pipes.

Industry perspective: real teams record ADRs, run architecture reviews against quality-attribute scenarios, and evolve monolith→services only when scale/team cadence demands it. "Modular monolith first" is mainstream advice for small teams — the sister-team story is a real and common failure.

## Practical Application

Exercise (Apply). For your project: write three measurable quality-attribute scenarios; rank the attributes; shortlist three styles and stress-test against team/time/load; choose and compose styles; draw the architecture (layered/components/deployment); apply two patterns to genuine problems with code; write one ADR with revisit conditions; compute a latency or availability comparison supporting your choice.

### Laboratory Exercise 11 — Create a Software Architecture Design

- Objective: Produce an architecture design package — portfolio item 13.

- Background theory: §11.1–11.19; Chapters 6, 9, 10 artifacts.

- Required tools: Diagram tool or paper; word processor; Python (optional, for pattern code).

- Procedure: (1) Drivers: functional + 3 quality scenarios + constraints. (2) Rank attributes. (3) Shortlist and stress-test 3 styles. (4) Choose/compose; draw logical + development + physical views. (5) Apply 2 patterns with problem→structure→code. (6) Write ADR-001 with consequences and revisit conditions. (7) Validate by walking one concurrency and one failure scenario through the architecture. (8) Compute one quantitative trade-off (latency or availability).

- Expected output: 5–8 pages: drivers, style comparison, views, patterns with code, ADR, scenario walkthrough, quantitative comparison.

- Sample reference output (excerpt): ADR-001 modular monolith; drivers: 3 devs, 10 weeks, 4,000 members; rejected microservices (ops maturity, distribution tax); patterns: Adapter (ERP), Strategy (fine policies); latency 6.05 ms vs 16 ms; revisit if load exceeds one server.

- Viva questions: Architecture vs design? Why not microservices here? What does the shared-DB anti-pattern cost? When is Singleton justified? How do serial dependencies affect availability?

- Assessment criteria (10): driver/scenario quality (2), style reasoning (3), views/diagrams (2), pattern application (2), ADR + quantitative support (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define software architecture.

- Distinguish component from connector.

- What are the 4+1 views?

- What is an ADR?

- Name the three pattern categories.

- What problem does Adapter solve?

- State CAP correctly.

### Short Answer (4–5 marks)

- Explain layered architecture with diagram and the sinkhole anti-pattern.

- Explain MVC roles and how it composes with layering.

- Explain repository architecture with advantages and limitations.

- Why is a shared database across microservices an anti-pattern?

- Explain Observer's benefits and three cautions.

- Differentiate architectural style from design pattern.

### Long Answer (10–15 marks)

- Explain any five architectural styles with structure, working, diagrams, advantages, limitations, and suitable scenarios.

- Compare monolithic, modular monolithic, and microservices architectures across at least six dimensions; justify a choice for a small institutional system.

- Explain design patterns and their categories; explain Singleton, Factory Method, Adapter, Observer, and Strategy with problems, structures, and code.

- Explain architectural quality attributes and trade-offs; illustrate with latency and availability calculations.

### Comparison Questions

- Architecture vs detailed design.

- SOA vs microservices.

- Monolith vs modular monolith vs microservices.

### Application-Based Questions

- A 3-person, 10-week project proposes 10 microservices. Write the counter-argument with quantitative support.

- An ERP export format differs from your internal interface. Apply a pattern and show the code.

- Fine rules vary by member type and will grow. Apply a pattern that satisfies OCP and show the code.

### MCQs (with answers and explanations)

- Architecture concerns: (a) method internals (b) significant, hard-to-change structure (c) variable names (d) test counts.

- A connector is: (a) a data store (b) an interaction mechanism (c) a class (d) a view.

- Layered architecture's pass-through anti-pattern: (a) sinkhole (b) singleton (c) adapter (d) saga.

- Microservices sharing one database is: (a) best practice (b) distributed monolith (c) SOA (d) MVC.

- Five services at 99.9% in series give about: (a) 99.9% (b) 99.5% (c) 100% (d) 99.99%.

- Two parallel instances at 99% give: (a) 98% (b) 99% (c) 99.99% (d) 100%.

- Adapter's intent: (a) one instance (b) interface translation (c) notify dependents (d) vary algorithm.

- Observer's intent: (a) create objects (b) compose structures (c) notify dependents loosely (d) encapsulate requests.

- Strategy's intent: (a) interchangeable algorithms (b) single instance (c) interface conversion (d) tree structure.

- CAP says: under partition, choose (a) C or A (b) C and A always (c) neither (d) only P.

Answer key: 1-b (§11.1). 2-b (§11.2). 3-a (§11.4). 4-b (§11.13). 5-b — 0.999⁵≈99.501%. 6-c — 1−0.01²=99.99%. 7-b (§11.18). 8-c (§11.19). 9-a (§11.19). 10-a (§11.14).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is software architecture? Explain layered and client-server styles with diagrams. (12)

- Explain MVC and event-driven architecture with diagrams and applications. (12)

- Compare monolithic and microservices architectures. When is each appropriate? (12)

- Explain design patterns. Explain Adapter, Observer, and Strategy with examples. (12)

## Numerical Exercises

Exercise 1 (Latency). A transaction needs 8 internal calls and 4 database queries. In-process call 0.01 ms, network call 3 ms, query 2 ms. Compare monolith vs microservices and the ratio.

- Hint 1: Monolith = 8×0.01 + 4×2.

- Hint 2: Microservices = 8×3 + 4×2.

- Hint 3: Divide.

- Final solution: Monolith 8.08 ms; microservices 32 ms; ratio ≈ 3.96×. Distribution tax on call-heavy transactions.

Exercise 2 (Serial availability). Four services, each 99.5% available, are required in series. Compute chain availability and annual downtime (8,760 h).

- Hint 1: Multiply availabilities: 0.995⁴.

- Hint 2: 0.995² = 0.990025; square it.

- Hint 3: Downtime = 8760 × (1 − result).

- Final solution: 0.980150 → 98.015%; downtime ≈ 173.9 h/year. Serial dependencies degrade availability sharply.

Exercise 3 (Parallel redundancy). Three independent instances, each 99% available, run in parallel (any one suffices). Compute availability and annual downtime.

- Hint 1: All must fail: (1−0.99)³.

- Hint 2: 0.01³ = 0.000001.

- Hint 3: Availability = 1 − 0.000001.

- Final solution: 99.9999%; downtime = 8760 × 0.000001 ≈ 0.00876 h ≈ 0.53 minutes/year. Assumes independent failures — correlated failures break this.

## Diagram-Based Exercises

- Design This: Draw the LibMS architecture (client-server + layered + MVC + internal bus); label every connector type.

- Design This: Draw pipe-and-filter for a log-processing pipeline; explain why it is unsuitable for LibMS's issue transaction.

- Find the Mistake: An architecture diagram shows the UI querying the database directly and microservices sharing one DB. Identify both defects and redraw.

- Interpret: Given a diagram with a central store and four subsystems reading/writing it, name the style, its main strength, and its main coupling risk.

## Case Study

### LibMS — Chapter 11 Installment: ADR-001 and the Rejected Fashion

The team writes ADR-001 (shown in §11.1) after a drivers workshop. The ranked attributes — dependability, usability, maintainability — plus constraints (3 students, 10 weeks, one server) point decisively to a modular monolith: one ACID transaction covers issue+fine (dependability), in-process calls keep transactions fast (usability), enforced module boundaries preserve changeability (maintainability), and one deployable is operable by a student team and the IT cell.

Microservices are explicitly rejected with reasons recorded: distribution tax (2.64× latency on the issue transaction), serial availability degradation, operational maturity the team lacks, and the shared-DB anti-pattern the sister team fell into. The ADR records revisit conditions: sustained load beyond one server, or multiple independent teams needing separate release cadences — at which point extraction begins from the cleanest module boundary (reports, which is read-only and least coupled).

Patterns are applied only where a real problem exists: Adapter (ERP format), Strategy (member-type fine policies), Observer (return events), Factory Method (notification channel), one Singleton (calendar/config). The architecture is validated by walking R-21 (row-locked transaction in one database) and R-25 (single restore) through the views. The sister team's eight services produced zero deliveries; LibMS's one deployable produced a working pilot in week 9. The difference was not skill — it was fitting the architecture to the drivers.

Improve the Design. ADR-001's revisit condition says "load exceeds one server" but gives no measurable threshold. Define one using the SRS targets (e.g., sustained search p95 > 1 s at N concurrent counters), and name which module you would extract first and why.

## Interview Questions

- "Architecture vs design?" — Significant, hard-to-change system structure vs localized internal design; different drivers and change costs.

- "Monolith vs microservices — how do you choose?" — Rank quality attributes; consider team size, ops maturity, load, release cadence; modular monolith first for small teams; microservices when independent scaling/deployment genuinely pays.

- "Why is a shared database across microservices bad?" — It couples deployment and schema, producing a distributed monolith: distribution costs without independence.

- "Explain Observer and its risks." — Loose notification of dependents; risks: unspecified ordering, cascades, hidden control flow, handler failures, leaks.

- "Adapter vs Strategy?" — Adapter translates interfaces (structural); Strategy swaps algorithms (behavioral).

- "How do distribution choices affect availability?" — Serial dependencies multiply failure probability; parallel redundancy raises availability; CAP forces C-or-A under partition.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you define architecture and distinguish it from detailed design? (§11.1)

- Can you name components/connectors/interfaces and the 4+1 views? (§11.2)

- Can you diagram and evaluate five styles with fit and limitations? (§11.4–11.13)

- Can you argue against microservices for a small team with numbers? (§11.13, Numerical)

- Can you compute serial availability and parallel redundancy? (Numerical 2)

- Can you apply Adapter, Observer, Strategy with code to real problems? (§11.18–11.19)

- Can you write an ADR with consequences and revisit conditions? (§11.1, Case Study)

- Can you explain why styles compose in the LibMS architecture? (Diagram section)

## Connection With Previous and Next Chapters

Chapter 10 designed the modules and principles; this chapter chose the system's shape, weighed the quality trade-offs, and applied patterns to recurring problems — recording it all in ADRs. The design now exists as structure, contracts, schema, patterns, and decisions, but it is expressed in mixed notations (ASCII, tables, code). The profession has a standard language for expressing object-oriented analysis and design so that teams, tools, and documentation agree. Chapter 12 — Unified Modeling Language (UML) — supplies that language: use case, class, sequence, activity, state machine, component, and deployment diagrams, each with precise notation, applied to LibMS.

## Learning Objectives (recorded)

- Define software architecture, distinguish it from detailed design, and identify architectural drivers (functional, quality-attribute scenarios, constraints).
- Describe components, connectors, interfaces, and document architecture with views (4+1) and Architecture Decision Records (ADRs).
- Explain and diagram the major architectural styles: layered, client-server, repository, pipe-and-filter, event-driven, MVC, monolithic/modular-monolithic, component-based, SOA, microservices, distributed.
- Evaluate styles against quality attributes (scalability, performance, availability, security, maintainability, reliability) and reason about trade-offs.
- Explain design patterns and their categories, and apply Singleton, Factory Method, Adapter, Observer, Strategy through the problems they solve.
- Select and justify an architecture for a real project — and explain why microservices are not automatically superior.

## Key Takeaways (recorded)

- Architecture is the set of significant, hard-to-change decisions about a system's elements, connectors, and evolution principles — distinct from detailed design, driven by functional needs, measurable quality-attribute scenarios, and constraints, and documented through 4+1 views and ADRs. Styles are recurring structural templates: layered and client-server for hierarchical invocation, repository for data-centric consistency, pipe-and-filter for streams, event-driven for decoupled notification, MVC for interactive presentation, component-based for reuse, monolithic/modular-monolithic for simplicity, SOA and microservices for enterprise integration and independent deployability. No style maximizes every attribute: microservices buy autonomy and independent scaling at the price of latency (2.64× on LibMS's transaction), serial availability degradation (five three-nines services → 99.5%), operational overhead, and eventual consistency. Patterns are proven component-level solutions — Singleton and Factory Method (creation), Adapter (structure), Observer and Strategy (behavior) — applied to real problems, never decoratively. LibMS chose a modular monolith with layered structure, MVC presentation, repository data access, an internal event bus, and five purposeful patterns, recording the decision and its revisit conditions in ADR-001. The sister team's eight services delivered nothing; the fitted architecture delivered a pilot.
- Architecture = significant, hard-to-change decisions; document views + ADRs + rationale.
- Components, connectors, interfaces: changing connectors changes the style.
- Styles compose; choose by ranked quality attributes and real constraints.
- Layered/client-server/repository/MVC fit institutional transaction systems like LibMS.
- Pipe-and-filter fits streams; event-driven fits decoupled notification.
- Modular monolith gives modularity without distribution tax — ideal for small teams.
- Microservices are not automatically better; shared DB = distributed monolith.
- Serial dependencies reduce availability; parallel redundancy increases it; CAP applies under partition.
- Patterns solve recurring problems: Singleton, Factory Method, Adapter, Observer, Strategy.

## Self-Assessment (recorded)

- 1 What Is Software Architecture?
- 2 Components, Connectors, Interfaces, and Views
- 3 Architectural Styles: Concept and Classification
- 4 Layered Architecture
- 5 Client-Server Architecture
- 6 Repository Architecture
- 7 Pipe-and-Filter Architecture
- 8 Event-Driven Architecture
- 9 Model-View-Controller (MVC)
- 10 Monolithic and Modular Monolithic

