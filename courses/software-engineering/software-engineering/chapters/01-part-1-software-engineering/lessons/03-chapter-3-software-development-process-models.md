---
lesson_id: SOFTWARE-ENGINEERING-CH01-L03
title: "Chapter 3 — Software Development Process Models"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 63
order: 3
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-3-software-development-process-models"
---

**Summary.** Chapter 3 — Software Development Process Models
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain why process models are needed and distinguish a process from a process model.
- Classify models by flow family and by how they handle uncertainty and risk.
- Explain the mechanics, phases, diagrams, strengths, weaknesses, risks, and suitable/unsuitable contexts of: Build-and-Fix, Waterfall, V-Model, Iterative, Incremental, Prototyping (throwaway and evolutionary), Spiral, RAD, Concurrent, Component-Based, Unified Process, and Agile.
- Draw and explain the canonical diagrams: Waterfall, V, Spiral quadrants, prototyping loop, incremental delivery, UP phases.
- Distinguish iterative from incremental, throwaway from evolutionary prototyping, and V from Waterfall — the classic examination traps.
- Select and justify a model for a given project using requirements stability, risk, size, criticality, customer involvement, and resources — and defend a hybrid.
- Explain why no model is universally superior.

---

# Chapter 3 — Software Development Process Models

Continuity note: Chapter 2 gave you the engine — five universal framework activities, umbrella activities, and the SDLC artifact chain — and showed that the activities can be arranged in different flows (linear, iterative, evolutionary, parallel). Team B's process contract deliberately left one question open: which named arrangement should LibMS adopt? This chapter names the arrangements, studies how each works, and makes that decision with reasons. The activities stay constant; the arrangement is the choice.

## Why This Chapter Matters

Choosing how to arrange the work is the first strategic engineering decision of a project — it determines when customers see anything, when risks are attacked, and how expensive change will be. Choose wrongly and excellent execution still fails: a perfect Waterfall run on a volatile product delivers the wrong thing beautifully. This chapter is also the historical heart of the subject: each model was invented to fix a specific observed failure of its predecessors. Learn the failure each model answers, and you will never need to memorize them as a list.

## Prerequisites

Chapter 1: software characteristics, the lifecycle mental model, software myths (especially "change is free" and "add people to catch up"). Chapter 2: the five framework activities, umbrella activities, process flows, the SDLC artifact chain, and the process/model/product distinction. You should be able to sketch Chapter 2's four flows before starting.

## Start With a Real-World Problem

### The Perfect Plan That Delivered the Wrong Product

A six-person team builds a college examination-scheduling system. They do everything "by the book": requirements interviews in month 1, a signed specification in month 2, design in months 3–4, coding in months 5–8, testing in month 9. Every phase exits on schedule. Every document is beautiful.

In month 10, the examination office sees the working system for the first time — and rejects it. During the nine months, the university adopted a new credit system; the scheduling rules the team captured in month 1 are now obsolete. Worse, several month-1 statements were misunderstood, and nobody discovered the misunderstandings because no working software existed to react to until month 10. The signed specification recorded the misunderstanding perfectly. Fixing it now means reopening requirements, design, code, and tests — the most expensive kind of change (Chapter 1's economics).

Now the mirror-image failure. Remember Team A from Chapter 2? They had no plan at all: code immediately, fix whatever breaks, repeat. Three incompatible data formats, wrong fine rules discovered in week 9, a crashed demo. Their implicit model has a name you will meet first below: Build-and-Fix.

Two opposite disasters, one lesson:

The examination team's arrangement postponed all feedback until feedback was maximally expensive. Team A's arrangement had no specification, design, or checkpoints at all. Neither arrangement fit its project. The examination office's rules were volatile — the arrangement needed early, repeated feedback. Team A's library records were critical and shared — the arrangement needed agreement and design before code.

Identify the Problem. For each story, name the exact structural defect in the arrangement: when did the customer first see working behavior? When were risks first attacked? What feedback paths existed?

Predict. The examination project had volatile rules but also a fixed academic calendar (hard deadline). Would "more documentation" have saved it? Would "no process" have saved it? What third option might?

## Intuition

### Known Destination, Known Route — or Neither?

Imagine three journeys:

- Building a bridge to a surveyed point. The destination is fixed, the physics is known, and collapse is catastrophic. You plan thoroughly, verify every calculation, and build in a controlled sequence. Feedback is for catching errors, not for changing the destination.

- Finding a good restaurant location in an unfamiliar city. You cannot specify the answer in advance; you must try, observe, and adjust. Feedback is how you discover the destination.

- An expedition through dangerous terrain. Before each leg, you study the biggest danger ahead — river crossing, avalanche slope — and resolve it (scout, prototype a bridge) before committing the whole party. Risk decides the plan, leg by leg.

Process models are these strategies. Plan-driven models (Waterfall, V) suit journey 1: stable requirements, high criticality, verification-heavy. Feedback-driven models (Prototyping, Iterative, Incremental, Agile) suit journey 2: uncertain needs, available customers, cheap early trials. Risk-driven models (Spiral, and UP's elaboration emphasis) suit journey 3: large, unprecedented, expensive-to-fail systems.

Every model is a strategy for answering two questions: When do we confront uncertainty? and When do we confront risk? A model is not a virtue; it is a fit.

## Core Concept

### 3.1 From Process to Model: Need, Definition, Classification

The problem first. Chapter 2 said the five activities must all happen and that flows vary. But a real team cannot invent a sound arrangement from scratch every Monday. Teams need proven, named, teachable arrangements with known strengths and failure modes — so that a new project can start from collective experience instead of improvisation, and so that managers, customers, and auditors can share expectations about what happens when.

Definition. A software process model is an abstract, named representation of a software process from a particular perspective: it prescribes how the framework activities are arranged in time, when deliverables are produced and reviewed, when and how the customer is involved, how risk and change are handled, and what feedback loops exist. A concrete process (Chapter 2) instantiates and tailors a model.

Classification. Two complementary schemes — know both:

By flow family (continuing Chapter 2's four flows):

| Flow family | Models | One-line essence |
| --- | --- | --- |
| (No flow — ad hoc) | Build-and-Fix | Code, patch, repeat; no specification or design |
| Linear | Waterfall; V-Model | Each stage once, gated; V adds early test design |
| Iterative | Iterative model | Repeat the activities to refine the same evolving work |
| Incremental / parallel | Incremental; RAD; Concurrent | Deliver usable slices; run tracks concurrently |
| Evolutionary | Prototyping (evolutionary); Spiral; Component-Based; Unified Process; Agile | The product grows through repeated circuits with feedback |

By strategy for uncertainty and risk: plan-driven (Waterfall, V), feedback-driven (Prototyping, Iterative, Incremental, RAD, Agile), risk-driven (Spiral; UP's elaboration), structure-driven (Concurrent = coordination of parallel work; Component-Based = reuse as the organizing idea). Models combine strategies: UP is iterative, incremental, and risk-aware; Agile is iterative and incremental.

Terminology variance note: Sommerville's editions group models as waterfall, incremental, and reuse-oriented (his "reuse-oriented" ≈ Pressman's component-based); Pressman lists "prescriptive models" (Waterfall, V, Incremental, RAD, Prototyping, Spiral, Concurrent, UP) plus Agile. Different lists, same territory — attribute the list you use.

### 3.2 The Build-and-Fix Model

Problem it (doesn't) solve. This is the default absence of a model — how software was written before the discipline existed, and how Team A worked. It is the baseline against which every other model is a remedy.

Definition & history. Write code without requirements specification or design; run it; fix what breaks; repeat until time or money runs out. The dominant practice of the 1950s–60s; its failures at scale were the software crisis (Chapter 1).

How it works. (1) Start coding from a rough idea. (2) Try it. (3) Patch whatever misbehaves. (4) Add more code. There are no phases, no baselines, no gates.

- [Write some code] --> [Try it] --> [Fix what breaks] --> [Write more code] --> ...

- no requirements · no design · no plan · "done" = out of time

Reading the sketch: the loop has no entry gate (nothing is agreed before coding) and no exit criterion (nothing defines "done"). Missing components — specification, design, verification — are exactly the ones whose absence Chapter 1's library disaster demonstrated.

Strengths: zero overhead; instant visible progress; genuinely fine for tiny, short-lived, low-risk work (a personal 30-line script, a throwaway data-migration one-off). Weaknesses & risks: structure decays with every patch (Chapter 1's deterioration curve in fast-forward); requirements errors surface at the end; unmaintainable and untestable at any real scale; progress is an illusion (the 9× gap). Fits: throwaway scripts, spikes/experiments explicitly marked as disposable. Does not fit: anything with users, money, data, or a future — i.e., any product. Example: Chapter 1's weekend library program; Team A's semester.

Think About It. Build-and-Fix feels fastest in week 1. Using Chapter 1's defect-cost escalation and Chapter 2's artifact chain, explain mechanically why it is slowest by week 9.

### 3.3 The Waterfall Model

Problem it solves. Build-and-Fix's chaos: no agreement before coding, no design, no verification gates. Waterfall's answer: do each kind of work once, properly, in dependency order, and review it before it flows downstream.

Definition & history. A linear-sequential model in which each phase completes (with review and baselined deliverables) before the next begins: requirements → design → implementation → testing → deployment → maintenance. Commonly traced to Royce (1970) — with a famous nuance: Royce's paper presented the purely sequential version as risky and advocated iteration and early prototyping ("do it twice"). The rigid textbook Waterfall solidified later, especially in defense and regulated contracting where auditable phase documents were required. Examiners appreciate the nuance; do not claim Royce recommended pure sequencing.

How it works, phase by phase (the Chapter 2 artifact chain, executed once):

- Requirements analysis → baselined SRS, signed by the customer.

- System & software design → architecture + detailed design documents, reviewed against the SRS.

- Implementation & unit testing → code, unit-tested per module.

- Integration & system testing → verified build, test reports.

- Deployment → live system, manuals, trained users.

- Maintenance → controlled changes for the rest of its life.

Phase transitions happen at gates: a review verifies the phase's deliverables against its exit criteria before the next phase starts. Feedback exists but is local — a design review may bounce a question back to requirements; the model's structure makes long-range feedback (testing → requirements) expensive, because everything in between was built on the old baseline.

- flowchart TD

- R[Requirements analysis and SRS] --> D[System and software design]

- D --> I[Implementation and unit testing]

- I --> T[Integration and system testing]

- T --> O[Deployment and operation]

- O --> M[Maintenance]

- D -. clarify requirement .-> R

- I -. design correction .-> D

- T -. rework .-> I

Reading the diagram: solid arrows are gated handoffs of baselined artifacts (Chapter 2 §2.9); dashed arrows are the limited adjacent-phase feedback the classical drawings often omit. The diagram's honest limitation: it shows no path for late discovery of a requirements error except reopening every intermediate baseline — which is precisely the model's central weakness. If the review gates are removed, Waterfall degenerates into Build-and-Fix with documents.

Why changes are expensive late. Each baseline is a promise the next phase relied on. A requirements change after testing invalidates the SRS, the design built from it, the code built from the design, and the tests built from all three — plus migrated data. This is Chapter 1's cost escalation expressed structurally.

Strengths: simple to understand and manage; clear milestones and deliverables; strong documentation; disciplined quality gates; excellent when requirements are stable and correctness is auditable; easy onboarding of new staff. Weaknesses & risks: all working software appears late; customer sees the product only near the end; requirements errors and misunderstandings survive until then; poor fit for volatile requirements; "blocking states" — some members wait while others finish a phase; risk handled implicitly, not systematically. Fits: stable, well-understood requirements; regulated/contractual environments needing phase sign-offs; small-to-medium well-understood domains (a payroll engine with fixed statutory rules; a compiler for a fixed language spec). Does not fit: uncertain or evolving needs; products whose users "will know it when they see it"; long projects in moving markets — the opening story. Example: a tax-calculation module built to a published, frozen statute; historically, defense contracts with mandated document deliverables.

### 3.4 The V-Model

Problem it solves. Waterfall treats testing as a late phase, so test thinking arrives after all commitments are made. Many defects are really specification and design defects that late testing finds expensively. The V-Model's answer: design each test level at the same time as the corresponding development level.

Definition & history. The Verification-and-Validation model: a Waterfall variant where the left side descends through specification/design levels, the right side ascends through corresponding test levels, and each left level has a right-level test design partner created in parallel. Grew out of regulated and embedded engineering practice; formalized in Germany's public-sector V-Modell; standard culture in automotive, medical, and avionics software.

How it works — the pairings are the model:

- Requirements analysis · · · · · · · · · · · · Acceptance testing

- \                                              /

- System design · · · · · · · · · · · · System testing

- \                                      /

- Architecture design · · · · · Integration testing

- \                          /

- Component design · · Unit testing

- \                /

- \              /

- ---- Coding ----

Reading the diagram: time flows down the left, through coding, up the right. The dotted horizontal lines are not sequence — they mean "while the left-level artifact is written, the right-level tests are designed from it." Requirements define acceptance tests; system design defines system tests; architecture defines integration tests; component design defines unit tests. Coding sits at the bottom; execution ascends. If the dotted pairings are missing, you have ordinary Waterfall with late test design — the V's entire benefit disappears. Its limitation: like Waterfall, it still assumes requirements can be largely frozen early.

Strengths: test planning starts at day one, so ambiguous requirements are exposed while writing their tests ("how would I even test 'fast'?"); higher defect-removal efficiency; natural traceability from requirement → test; excellent audit story for regulated domains. Weaknesses & risks: still sequential at heart — late visibility of working software; same brittleness to requirements change; more upfront effort; can become document-heavy ritual. Fits: high-criticality systems with stable requirements and mandated verification (medical device firmware, automotive ECUs, avionics units). Does not fit: volatile consumer products; anything needing early user feedback loops. Example: an infusion-pump controller where each requirement must map to a documented verification test before release approval.

Compare. "The V-Model is just Waterfall drawn differently." Refute in two sentences using when acceptance tests are designed. (Model answer: in Waterfall, test design typically follows coding; in the V, acceptance tests are designed during requirements analysis, so requirement defects are caught before design commits to them.)

### 3.5 The Iterative Model

Problem it solves. The opening story's core defect: one pass assumes you can get everything right the first time. You usually can't — requirements are partly misunderstood, designs partly wrong. Iteration's answer: plan to revisit and refine the same work through repeated cycles, each cycle improving correctness and quality.

Definition. A model in which the framework activities are repeated in cycles (iterations); each iteration revisits requirements, design, code, and tests for the evolving scope, producing a better version of the same growing understanding. Historically implicit in Royce's "do it twice" advice; formalized in 1980s–90s evolutionary practice.

How it works. (1) Do an initial pass: rough requirements, rough design, partial build. (2) Evaluate (tests, customer reaction, measurements). (3) Feed findings into the next iteration: correct requirements, revise design, rework code. (4) Repeat until quality and scope criteria are met. Each iteration is timeboxed in disciplined practice — a fixed duration forces prioritization and prevents "one more refinement" forever.

- flowchart LR

- A[Revisit requirements and design] --> B[Build or revise the software]

- B --> C[Test and evaluate with feedback]

- C --> A

Reading the diagram: one loop = one iteration over the whole activity set; the exit is a decision (scope complete, quality sufficient, budget spent), not a drawn node. Without the evaluate step, iteration becomes Build-and-Fix with extra steps; without timeboxing, it becomes endless polishing. Limitation: the loop alone says nothing about what each iteration should deliver — that is the Incremental model's contribution (§3.6).

Strengths: misunderstandings surface early while change is cheap; design improves under real evidence; risk of "wrong product" shrinks each cycle; natural home for prototyping and refinement of algorithms/UI. Weaknesses & risks: scope creep and endless iteration without firm exit criteria; architecture can erode under repeated rework if nobody guards it; harder to estimate total cost up front; requires continuous customer/evaluator availability. Fits: uncertain requirements or novel algorithms/experiences; research-flavored products; moderate-size teams with evaluator access. Does not fit: fixed-scope, fixed-price audited contracts; trivially simple work where iteration is overhead. Example: refining a search-ranking feature over four two-week cycles, measuring result quality each cycle.

### 3.6 The Incremental Model

Problem it solves. Even with iteration, users may wait months for anything usable. Incremental's answer: partition the product and deliver working, usable slices early and repeatedly — each increment adds capability on top of a working core.

Definition. A model combining elements of linear and parallel flows: the product is decomposed into increments; the first increment is the core product (basic, essential functionality); each subsequent increment adds features and passes through its own design–code–test–deliver cycle, integrating with what exists. Each delivered increment is production-quality working software, not a mock-up.

How it works. (1) Establish overall requirements and a coarse architecture (enough to partition safely). (2) Prioritize increments by value and risk. (3) Build, test, deliver increment 1 (core). (4) Build increment 2 against the live core, using real feedback. (5) Repeat until complete.

- Overall requirements & architecture

- |

- +--> [Design+Build+Test Increment 1: CORE] ---------> Deliver v0.1  (users work with it)

- +--> [Design+Build+Test Increment 2: +features] ----> Deliver v0.2  (feedback from v0.1 applied)

- +--> [Design+Build+Test Increment 3: +features] ----> Deliver v1.0

Reading the diagram: the shared upfront requirements/architecture bar is what keeps increments from becoming Team A's incompatible fragments; each row is a full mini-lifecycle ending in a delivery, and later rows consume feedback from earlier deliveries. Remove the shared architecture and you get integration chaos; remove the deliveries and you have mere iteration. Limitation: requires a decomposable problem and an architecture that can absorb additions without constant rework.

Strengths: working value early (quantified in the Numerical Example); early real feedback; risk spread across deliveries; easier prioritization with customers; staff can be added incrementally with less Brooks's-Law pain than a monolithic late project. Weaknesses & risks: needs good upfront architecture and modular decomposition; integration discipline is mandatory; total cost/schedule harder to fix contractually; "core first" can tempt teams to postpone hard problems (fight this by pulling risky items into early increments). Fits: modular products; users who need something soon; large systems that can go live in phases. Does not fit: tightly coupled systems that only work whole (some real-time control loops); tiny projects where partitioning costs more than it saves. Example: a word processor shipping core editing first, then tables, then spell-check; LibMS: core issue/return first, fines/reservations/reports second (§Practical Example).

### 3.7 The Prototyping Model

Problem it solves. A distinct uncertainty: customers cannot state their needs — not because they are careless, but because people are bad at specifying experiences they have never seen. "I'll know it when I see it." Written requirements alone cannot cure this. Prototyping's answer: build a quick, cheap, visible approximation and let the customer react to it.

Definition & history. A model in which a prototype — a partial, quick implementation emphasizing visible behavior (screens, interactions, sample outputs) while ignoring internals (robustness, performance, security) — is built early and iterated with the customer until requirements become clear. Rose in the 1980s as a direct remedy for requirements failures.

The loop:

- flowchart TD

- Q[Listen: initial needs conversation] --> D[Quick design of visible behavior]

- D --> P[Build or refine the prototype]

- P --> E[Customer evaluates and reacts]

- E -->|unclear or new needs| Q

- E -->|requirements now clear| X{Which prototyping strategy}

- X -->|throwaway| S[Discard prototype; engineer the real product with a chosen model]

- X -->|evolutionary| G[Refactor and harden the prototype core; grow it into the product]

Reading the diagram: the inner loop (listen → quick design → build → evaluate) is the requirements-discovery engine; the exit branch is the strategic decision most beginners miss. The prototype's internals are deliberately quick-and-dirty; what happens to that dirt is the whole question. If the evaluate step is missing, you are guessing again; if the exit decision is never made explicitly, the mock-up ships by accident.

Two strategies — know the difference cold:

| Dimension | Throwaway (rapid) prototyping | Evolutionary prototyping |
| --- | --- | --- |
| Purpose of prototype | Discover/clarify requirements, then discard | Become the seed of the real product |
| Build quality | Deliberately quick, disposable | Core built with engineering care from the start; refined outward |
| What survives | The knowledge (feeds the SRS) | The code core plus the knowledge |
| Main danger | Customer pressure: "it looks done — ship it!" | Quick-and-dirty decisions become permanent architecture; invisible decay |
| Follow-on | A proper model (Waterfall/V/incremental…) builds the product | Disciplined iteration hardens structure, adds quality attributes |

Strengths: unmatched for eliciting experiential requirements; surfaces misunderstandings in week 1 instead of month 10; builds customer ownership; reduces "wrong product" risk dramatically. Weaknesses & risks: the prototype-is-the-product illusion (customer sees screens, assumes completion — recall Brooks's 9×); developer shortcuts harden into the shipped system unless explicitly discarded or refactored; poor documentation of why prototype decisions were made; scope drift as every demo invites new wishes. Fits: novel UIs, dashboards, kiosks, anything experiential; projects where stakeholders disagree or can't articulate; as a front-end activity inside other models (Spiral uses prototypes as risk tools; Waterfall can prototype before freezing the SRS). Does not fit: as a complete strategy for high-criticality internals (prototype culture must not build the pump controller); when nobody will make the discard/harden decision honestly. Example: a library self-check kiosk interface mocked in three days, tested with real students, then discarded and rebuilt properly once the workflow is agreed.

### 3.8 The Spiral Model

Problem it solves. Large, unprecedented, expensive-to-fail projects face a compound problem: requirements are uncertain and technical risks are lethal and a single wrong commitment can sink everything. Waterfall commits too early; prototyping alone ignores engineering risk; iteration alone has no risk discipline. Boehm's answer (1986/1988): make risk the driver — before each cycle commits, find the biggest risks and resolve them first, typically with prototypes or analysis.

Definition & history. A risk-driven, evolutionary meta-model: development proceeds in cycles (the spiral's loops); each cycle passes through four quadrants, beginning with objectives and ending with customer review and a decision to continue. Proposed by Barry Boehm ("A Spiral Model of Software Development and Enhancement," IEEE Computer, 1988), from TRW practice. It is a meta-model because inside each cycle it deploys whatever other model the risks demand — a prototype to kill a requirements risk, a Waterfall-style disciplined build once risks are resolved.

The four quadrants (memorize the names and the order):

- 1. DETERMINE OBJECTIVES,            |  2. EVALUATE ALTERNATIVES;

- ALTERNATIVES, CONSTRAINTS        |     IDENTIFY and RESOLVE RISKS

- objectives for this cycle;       |     prototypes, simulations, studies;

- options; limits                  |     the biggest risk is attacked FIRST

- ------------------------------------+-------------------------------------

- 4. REVIEW and PLAN NEXT CYCLE       |  3. DEVELOP and VERIFY

- customer evaluates results;      |     the next-level product

- plan next loop; commit           |     design, code, test at the detail

- to continue — or TERMINATE       |     level this cycle's risks allow

Reading the diagram: each cycle travels clockwise 1 → 2 → 3 → 4, then spirals outward into the next cycle. In Boehm's full drawing, the radial distance from the origin represents cumulative cost, and the angular sweep represents progress through the current cycle — the spiral literally pictures "more money spent, more product defined." Quadrant 2 is the soul of the model: if this cycle's dominant risk is "users may reject the workflow," you prototype the workflow before designing the database; if it is "the algorithm may not meet timing," you simulate/benchmark before committing the architecture. Quadrant 4's termination option is real engineering: a cycle may honestly conclude "stop — this is not viable" (Chapter 1's feasibility feedback arrow). Without quadrant 2, the spiral is just iteration with a fancy name; without quadrant 4's customer review, it is iteration without validation.

Step-by-step lifecycle of one cycle. (1) Set this cycle's objectives (e.g., "settle the issue/return workflow"), list alternatives (build/buy/simplify), note constraints (budget, semester). (2) Evaluate alternatives against the risks; resolve the dominant risk with the cheapest decisive experiment (prototype, benchmark, study). (3) Develop and verify the product to the level the resolved risks now justify — early cycles may produce specifications and prototypes; later cycles produce design, then code, then tested increments. (4) Customer reviews everything; plan the next cycle; decide continue/stop.

Strengths: risk is attacked explicitly, earliest, and continuously — the best fit for high-stakes uncertainty; combines prototyping's learning with Waterfall's discipline as needed; honest stop/reshape points protect investment; scales to large, long, unprecedented systems; accommodates change cycle by cycle. Weaknesses & risks: demands genuine risk-assessment expertise — a team that cannot identify risks performs empty rituals in quadrant 2; overhead disproportionate for small, low-risk projects; harder to contract on (no fixed phase dates); customers must engage every cycle; can spiral indefinitely without firm termination criteria. Fits: large, complex, high-risk, unprecedented systems (aerospace ground systems, new platform-scale products); projects where failure is unaffordable and uncertainty is real. Does not fit: small, well-understood, low-risk projects (a three-student library system does not need formal risk cycles — but it can borrow spiral thinking: attack the concurrency risk early, which Team B did). Example: a new air-traffic management subsystem developed over several cycles, each retiring its scariest risk (timing, human factors, regulatory acceptance) before committing deeper.

Analyze This. A team claims "we use Spiral" but does fixed requirements → design → code every cycle with no risk analysis. What model are they actually running, and what single change would make the claim honest? (Model answer: iterative Waterfall-in-miniature; add quadrant 2 — identify this cycle's dominant risk and resolve it with a targeted experiment before development.)

### 3.9 The RAD Model

Problem it solves. Business applications积压 while IT departments take years per system. James Martin's answer (1991): compress development into short, hard timeboxes using heavy reuse, tooling, and intense customer workshops — and parallelize with multiple teams.

Definition & history. Rapid Application Development: an incremental, high-speed model in which each increment is delivered within a 60–90 day timebox, using component reuse, code-generating/visual tools, and joint customer–developer workshops (JAD-style). Born in the CASE-tool era of the early 1990s; its DNA survives in modern low-code platforms and timeboxed delivery.

How it works — phases per increment:

- flowchart LR

- BM[Business modeling] --> DM[Data modeling]

- DM --> PM[Process modeling]

- PM --> AG[Application generation: reuse and tools]

- AG --> TT[Testing and turnover]

Reading the diagram: business modeling captures information flows between business functions; data modeling turns them into data objects; process modeling defines the operations on those objects; application generation assembles the increment from reusable components plus tool-generated code rather than hand-crafting everything; testing and turnover integrates and hands over. The whole chain must fit the timebox — which is only possible because reuse skips most construction. Remove reuse or tooling and the timebox forces corner-cutting instead of speed; remove the available customer and the workshops become guesswork. Multiple RAD teams run this pipeline in parallel on different increments, then integrate.

Strengths: dramatically short time-to-value for suitable problems; intense customer involvement keeps requirements honest; reuse raises consistency; timeboxes force prioritization. Weaknesses & risks: requires modularizable problems and available reusable components; needs committed, available customers and skilled, empowered teams; technical risk is dangerous — a timebox must never force skipping verification of a risky core; scaling pressure can accumulate technical debt; tool-generated code can hide quality problems. Fits: information-system/CRUD-style business apps decomposable into 60–90 day slices; organizations with component libraries and engaged users; multiple teams available. Does not fit: non-modular systems; high technical novelty (nothing to reuse); unavailable customers; safety-critical internals; single tiny teams (RAD's parallel-team assumption fails — note this for LibMS). Example: an insurance quoting system built as three 75-day increments by three teams, assembling screens and rules from an existing component library.

### 3.10 The Concurrent Development Model

Problem it solves. Real projects are not one pipeline: while the analysis of feature X is being revised, the design of feature Y is underway and the database is already baselined. Linear models can't describe this; teams need a model of activities progressing simultaneously in different states, coordinated by state changes.

Definition. The concurrent (development) model represents all framework activities as existing concurrently, each moving through a small state machine; transitions of one activity trigger or constrain work on others. Described in Pressman's treatment; also called the concurrent process model; natural for client-server and multi-component products where different tracks advance at different speeds.

How it works — the states of an activity:

- flowchart LR

- N[None] --> U[Under development]

- U --> B[Baselined]

- U --> A[Awaiting changes]

- A --> R[Under revision]

- R --> B

- B --> A

Reading the diagram: an activity starts in None, moves to Under development, and reaches Baselined when reviewed and approved (Chapter 2's baseline concept). A change request moves a baselined activity to Awaiting changes, then Under revision, then back to Baselined. At any moment, different activities sit in different states — analysis of reservations may be "under revision" while the issue/return design is "baselined" and coding is "under development." Coordination rules (e.g., "coding of module M may not start until its design is baselined") replace the single phase sequence. If the state rules are missing, concurrency becomes Team A's anarchy; if everything must wait for everything, you've reinvented strict Waterfall. Limitation: the model describes coordination, not strategy — it must be combined with a plan for risk and feedback.

Strengths: honest picture of real multi-track projects; supports parallel teams and client-server/component work; makes dependencies and blocking explicit; applicable at any project stage. Weaknesses & risks: coordination and communication overhead; state discipline requires tooling and management maturity; harder to see overall progress at a glance; deadlock-like waiting if dependencies are poorly designed. Fits: multi-component systems with parallel sub-teams; platform products (UI, backend, data tracks); organizations mature enough to manage states. Does not fit: a single small team doing one thing at a time (the model adds description, not value). Example: a client-server product where the server team's design is baselined while the client team's analysis is still awaiting changes from a stakeholder review.

### 3.11 The Component-Based Development Model

Problem it solves. Building everything from scratch is slow and re-introduces solved problems (and solved bugs). Reuse's answer: assemble the system from existing, proven components wherever possible; build new only what truly doesn't exist.

Definition & history. Component-Based Development (CBD): an evolutionary model that composes systems from COTS (commercial off-the-shelf) components, open-source libraries, services, and in-house reusable parts, with engineering effort concentrated on selection, adaptation, integration, and verification. Rose with component markets and OO reuse in the late 1990s; Sommerville calls the same idea reuse-oriented software engineering. Modern reality: almost every system is partly CBD — frameworks, auth providers, payment APIs, databases.

How it works:

- flowchart LR

- R[Outline requirements] --> C[Identify candidate components]

- C --> L{Available and suitable}

- L -->|yes| E[Evaluate, adapt, wrap]

- L -->|no| B[Build new component]

- E --> I[Integrate into architecture]

- B --> I

- I --> T[Test the assembled system]

- T --> D[Deliver increment]

Reading the diagram: requirements are outlined, then each capability is matched against available components; the decision node is where economics live (adapt vs build); integration and system testing are non-negotiable nodes — a component proven elsewhere is not proven in your context. Remove the evaluate/test nodes and you collect Chapter 1's Ariane 5 lesson the hard way: reused code, unvalidated in the new operating envelope, destroyed a $370M launch. Limitation: when suitable components don't exist, CBD collapses back into custom development for those parts; and you inherit the component's evolution (vendor changes, license changes, abandoned libraries).

Strengths: faster delivery and lower cost where components fit; proven components carry mature quality; effort concentrates on your genuinely novel logic; encourages standard interfaces. Weaknesses & risks: component mismatch (functional gaps, interface friction, performance surprises); trust and verification burden; dependency/evolution risk (vendor lock-in, abandoned OSS, license changes); requirements may bend to fit components — sometimes wisely, sometimes disastrously. Fits: business systems rich in commodity capabilities (auth, payments, reporting, persistence); organizations with component libraries; incremental/evolutionary projects. Does not fit: unprecedented domains with no suitable components; ultra-constrained systems where every byte is custom. Example: an enterprise portal assembled from an identity provider, a reporting engine, and a framework — with custom code only for the college-specific rules.

### 3.12 The Unified Process (Fundamentals)

Problem it solves. Iterative development without discipline drifts: no stable architecture, no risk focus, no shared milestones. The Unified Process (UP) answer: a disciplined iterative-incremental framework that is use-case-driven, architecture-centric, and risk-aware, with four named phases and objective milestones.

Definition & history. UP, from Jacobson, Booch, and Rumbaugh (The Unified Software Development Process, 1999), unifies their OO methods and pairs with UML (Chapter 12). RUP (Rational Unified Process) is a productized, detailed instantiation — UP is the framework, RUP is one commercial packaging; UP itself can be instantiated lightly (important: UP ≠ mandatory heavyweight ceremony).

The three defining properties: use-case driven (use cases — user-visible interactions — organize requirements, design, and testing); architecture-centric (an executable architectural baseline is established early and protected); iterative and incremental (each iteration produces a tested, integrated, executable release of growing capability).

The four phases and their milestones:

- flowchart LR

- I[Inception] -->|LCO: objectives and scope agreed| E[Elaboration]

- E -->|LCA: architecture baselined, major risks retired| C[Construction]

- C -->|IOC: product usable enough for beta| T[Transition]

- T -->|PR: product released| END([In use and evolving])

Reading the diagram: Inception establishes scope, business case, and rough feasibility (small effort). Elaboration refines requirements and — critically — builds an executable architectural baseline while attacking the biggest risks (this is UP's spiral-like heart). Construction iteratively builds the remaining capability on that stable architecture (largest effort). Transition puts the product into users' hands: beta, fixes, deployment, training. Milestones are objective decision points (LCO = Lifecycle Objectives; LCA = Lifecycle Architecture; IOC = Initial Operational Capability; PR = Product Release), not dates. The workstreams (requirements, analysis, design, implementation, test) run in every phase with shifting emphasis — requirements peak early, implementation peaks in construction, test and deployment rise late. If elaboration is skipped or weakened, construction builds on sand — UP's most common real-world failure. Limitation: full RUP-style instantiation can be ceremony-heavy for small teams; tailor deliberately.

Strengths: combines iteration's learning with architecture stability and risk discipline; objective milestones give managers real control; use cases keep user value central; scales from small (UP-lite) to large programs; natural pairing with UML. Weaknesses & risks: learning curve; risk of document-heavy instantiation; requires architectural skill in elaboration; overkill for tiny projects. Fits: medium-to-large OO business systems; teams wanting disciplined iteration with auditable milestones; projects where architecture risk matters. Does not fit: trivial scripts; teams unwilling to invest in early architecture. Example: a banking back-office modernization: two elaboration iterations prove the integration architecture against the riskiest legacy interfaces before mass construction begins.

### 3.13 The Agile Model (Process-Family View)

Problem it solves. Even disciplined iteration can drown in documents and contracts while markets move. The agile family's answer: short iterations delivering production-quality working software, continuous customer collaboration, and explicit embrace of changing requirements — with planning and discipline preserved, not abandoned.

Definition & history. Agile is a family of lightweight iterative-incremental methods (Scrum, XP, Kanban, Lean…) sharing the values of the Agile Manifesto (2001): individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan — while still valuing the items on the right. As a process model: work proceeds in short timeboxed iterations (typically 1–4 weeks), each producing a tested, potentially shippable increment, with the customer reprioritizing the backlog every cycle. Full mechanics — Scrum roles/events, XP practices, Kanban flow, estimation — are Chapter 17's subject; here you need the model's shape and fit.

- flowchart LR

- P[Plan the next short iteration from prioritized backlog] --> B[Build a small slice]

- B --> T[Test continuously; integrate]

- T --> D[Demo working software to customer]

- D --> F[Feedback reprioritizes backlog]

- F --> P

Reading the diagram: every circuit ends in working, production-quality software — this is the crucial difference from prototyping (a prototype is a disposable question; an agile increment is a shippable answer). The customer sits inside the loop, reprioritizing each cycle. Remove the test/integrate node and "agile" becomes Build-and-Fix with standups; remove the customer node and it becomes iteration in the dark. Limitation: the loop assumes an available customer voice and a team disciplined about quality; contracts and safety certification need additional structure around it.

Strengths: fastest adaptation to changing needs; continuous value delivery and feedback; high customer ownership; transparent progress (working software is the only honest status report). Weaknesses & risks: scope drift without strong product ownership; architecture erosion without deliberate design care; weak fit for fixed-scope/fixed-price contracts; documentation-light can hurt long-lived, handover-heavy systems (note this for LibMS!); distributed/large teams need scaling discipline; "agile" as an excuse for no planning is the most common industry abuse. Fits: volatile requirements, available customer, small-to-medium disciplined teams, evolving products. Does not fit (unmodified): rigid audited contracts; some safety-critical certification regimes (agile is used there, but with added verification rigor); absent customers; teams unwilling to test continuously. Example: a startup SaaS product shipping weekly increments, with the product owner reprioritizing from real usage data each cycle.

### 3.14 Choosing a Model: Fit, Not Fashion

No model is universally superior — each is a strategy that wins under certain conditions and loses under others. The selection factors (extending Chapter 2 §2.13):

| Factor | Pushes toward |
| --- | --- |
| Requirements stable, well understood | Waterfall / V |
| Requirements volatile or experiential ("know it when I see it") | Prototyping / Iterative / Agile |
| High criticality, regulation, audit | V / gated Waterfall / UP with strong verification |
| High technical or scale risk, unprecedented system | Spiral / UP with serious elaboration |
| Users need value early; product is modular | Incremental / RAD / Agile |
| Customer continuously available | Agile / Prototyping / RAD; unavailable → heavier upfront specification |
| Hard 60–90 day slices + reusable components + multiple teams | RAD |
| Rich commodity capabilities (auth, payments, reporting) | Component-Based within any evolutionary model |
| Parallel sub-teams / multi-component product | Concurrent coordination over an incremental base |
| Small team, tiny scope, low risk | Lightest honest process — even a mini-Waterfall or two iterations |

Hybrids are normal and respectable: Spiral contains prototypes and Waterfall-style builds; UP is iterative+incremental+risk-aware; real teams run incremental delivery with V-style test pairing inside each increment. The engineering skill is justifying the arrangement against the project's risks, then tailoring — not declaring tribal loyalty.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Context & example |
| --- | --- | --- | --- |
| Process model | A named pattern for arranging the work | An abstract representation of a process prescribing activity arrangement, deliverables, feedback, and risk handling | Waterfall, Spiral |
| Plan-driven | Decide early, then execute | Models emphasizing upfront specification and controlled sequential execution | Waterfall, V |
| Iteration | One refinement cycle | A timeboxed pass through the activities that revisits and improves the evolving work | Iterative, UP, Agile |
| Increment | One delivered slice | A production-quality addition of capability, integrated with prior increments | Incremental's core-then-features |
| Core product | The essential first slice | The first increment providing basic usable functionality | LibMS issue/return |
| Timebox | A hard time limit | A fixed-duration window forcing prioritization of scope | RAD's 60–90 days; agile sprints |
| Prototype | A quick visible approximation | A partial implementation emphasizing observable behavior, built to learn, not to ship as-is | Kiosk mock-up |
| Throwaway vs evolutionary | Discard vs grow | Prototype discarded after learning vs prototype hardened into the product | §3.7 table |
| Risk-driven | Biggest danger first | Each cycle identifies and resolves dominant risks before committing deeper | Spiral quadrant 2 |
| Spiral cycle / quadrant | One loop / one stage of it | A pass through objectives → risk resolution → develop/verify → review/plan | §3.8 |
| COTS | Bought, not built | Commercial off-the-shelf software components | A licensed reporting engine |
| Use-case driven / architecture-centric | Organized by user interactions / guarded by a stable structure | UP properties: use cases organize work; an executable architecture baseline is established early | §3.12 |
| UP milestones (LCO/LCA/IOC/PR) | Objective phase-exit decisions | Lifecycle Objectives / Lifecycle Architecture / Initial Operational Capability / Product Release | §3.12 diagram |

## Working Principle

### How to Read Any Process Model — and How to Choose One

Every model, including ones invented after this textbook, answers five questions. Learn the questions and you can analyze any model without memorizing:

- Order: How are the five framework activities arranged — once, repeated, parallel, risk-gated?

- Visibility: When does the customer first see working behavior, and how often thereafter?

- Risk: When and how are risks attacked — implicitly at gates (Waterfall), by early tests (V), by prototypes (Prototyping), explicitly first (Spiral), by early architecture (UP)?

- Delivery: What exists at the end of each cycle — documents, a refined understanding, or shippable software?

- Feedback: What backward paths exist, and how expensive is each?

The selection procedure (apply, don't recite):

- Assess the factors (§3.14 table): requirements stability, criticality, risk type, size, customer availability, resources, schedule, reuse potential.

- Identify the dominant uncertainty: what to build (needs) vs how to build it (technical) vs whether it will be accepted (operational). Needs-uncertainty → feedback models; technical risk → risk-driven models; little uncertainty → plan-driven efficiency.

- Shortlist 2–3 models whose strengths attack your dominant risks.

- Stress-test the shortlist against your constraints (team size, contract, customer time). RAD fails without multiple teams; Spiral fails without risk expertise; Agile fails without a customer voice.

- Tailor into a hybrid and write the rationale down — the rationale is an engineering artifact (the Case Study below is exactly this artifact).

- Revisit the choice at milestones: if volatility explodes or a lethal risk appears, the arrangement may need to change — that is the process working, not failing.

## Diagram and Visual Explanation

### The Model-Selection Decision Aid

A heuristic flowchart compressing §3.14 — an aid to discussion, not an algorithm:

- flowchart TD

- S[Assess project factors] --> Q1{Requirements clear and stable}

- Q1 -->|yes| Q2{High criticality or regulation}

- Q1 -->|no| Q4{Dominant uncertainty is user needs}

- Q2 -->|yes| V[V-model or gated Waterfall]

- Q2 -->|no| Q3{Early partial value needed and product modular}

- Q3 -->|yes| IN[Incremental or RAD]

- Q3 -->|no| WA[Waterfall or simple iterative]

- Q4 -->|yes| PR[Prototyping or Agile family]

- Q4 -->|no| SP[Spiral or UP with strong elaboration]

What it represents and why it is needed. It turns the selection factors into a first-pass shortlist, so beginners start from project properties instead of fashion. Components: decision nodes are the four highest-leverage factors (stability, criticality, early-value/modularity, uncertainty type); leaves are shortlists, not verdicts. Flow: each answer eliminates strategies whose assumptions the project violates. If a node is missing: skip criticality and you might put a pacemaker on a prototype loop; skip uncertainty-type and you might attack a technical risk with UI mock-ups. How it helps: it makes the reasoning inspectable — a teammate can disagree with a specific answer rather than with vibes. Its limitation (state it in exams): real projects mix conditions, so real answers are hybrids; the tree ignores team skill, contracts, and customer availability, which §3.14's table must still check. Treat leaves as candidates for the stress-test step, never as commands.

(All twelve model diagrams appear inline in §3.2–3.13, each explained where it teaches. You should be able to redraw Waterfall, V, the prototyping loop, incremental delivery, the Spiral quadrants, and UP's phases from memory — those six are the examination canon.)

## Step-by-Step Example

### One Tiny Project, Three Arrangements

Chapter 2's notice-board app (two students, twelve days), run three ways — same activities, different shapes:

| Day | Build-and-Fix | Mini-Waterfall | Two-increment delivery |
| --- | --- | --- | --- |
| 1–2 | Code screens immediately | Talk to clerk; write half-page SRS; agree | Talk to clerk; agree core = posting + listing |
| 3–4 | Keep coding; first bugs patched | One-page design + test checklist written | Design core; build + test core |
| 5–6 | Add categories ad hoc | Build + unit-test | Deliver core; clerk uses it |
| 7–8 | Discover clerk wanted approval flow; rework | Integrate + system test | Feedback arrives; design increment 2 (categories, expiry, approval) |
| 9–10 | Patch approval flow into tangled code | Clerk acceptance; deploy | Build + test increment 2 on the live core |
| 11–12 | "Done" (untested, undocumented) | Hand over with notes | Deliver full app; hand over |

Observe mechanically: Build-and-Fix discovers the approval requirement at day 7 inside tangled code; Waterfall discovers it at acceptance (day 9) inside a frozen design; incremental discovers it at day 7 against a working, modular core — cheapest of the three. The model didn't change the team's skill; it changed when reality was allowed to speak.

## Practical Software Engineering Example

### LibMS: Evaluating the Candidates

Team B's context (fixed facts from Chapters 1–2): 3 co-located students; 10 weeks; librarian available every Friday; requirements mostly known (fine rules exist in the rulebook) but workflows partly uncertain; top risks = data integrity under concurrency and yearly handover; priorities = dependability, usability, maintainability.

| Candidate | Stress-test against LibMS | Verdict |
| --- | --- | --- |
| Strict Waterfall | Requirements mostly stable, but workflow uncertainty + zero working software before week 9 → feedback arrives too late for a 10-week box | Reject as-is; keep its gates and baselines |
| Full Spiral | Risk-driven fits the concurrency worry, but formal risk cycles are overhead for 3 students; no risk-analysis expertise | Reject the ceremony; borrow the principle: attack concurrency risk in the earliest build |
| RAD | 60–90 day slices ≈ our box, but RAD assumes multiple teams + component library + full-time customer; we have one small team and a Friday customer | Reject label; keep timeboxing |
| Pure Agile (weekly shippable) | Customer only weekly; handover-heavy system needs more documentation than default agile; team new to discipline | Reject purity; keep short iterations + demos |
| Iterative-incremental, UP-lite | Two increments (core, then features); weekly Friday feedback; design baseline before building (protects handover); early integration (kills concurrency risk early); light documents | Select |

The choice: two increments — Increment 1 (weeks 4–6): catalogue + issue/return core, integrated from week 5; Increment 2 (weeks 6–8): fines, reservations, reports — built iteratively with Friday librarian feedback, inside UP-shaped phases: inception ≈ weeks 1–2 (charter + feasibility), elaboration ≈ weeks 3–4 (SRS + design baseline + concurrency proof), construction ≈ weeks 4–8, transition ≈ weeks 9–10 (pilot, rollout, handover). This matches Chapter 2's milestones M1–M7 exactly — the model choice explains the contract Team B already wrote.

## Numerical Example

### Example 1 — Time to First Value: Waterfall vs Incremental

Concept & purpose. Quantify the structural claim "incremental delivers value earlier." Assumptions (simplified teaching scenario): a 24-week project; three equal, independently usable increments of 8 weeks; modular product; integration overhead ignored (real projects have some); effort and duration are treated as given here — real estimation is Chapter 7.

Waterfall: first usable software at week 24. Incremental: deliveries at week 8, 16, 24.

Calculation. Core features reach users at week 8 instead of week 24:

Interpretation — the deeper point. The win is not just speed: feedback arrives at week 8, when corrections cost design-rework prices, instead of week 24, when they cost everything-rework prices (Chapter 1's escalation). Incremental buys risk reduction with early reality. Limits: equal increments and zero integration overhead are simplifications; non-modular products can't do this at all.

### Example 2 — Throwaway Prototype Economics (Illustrative Figures)

Assume (hypothetical teaching numbers, not constants): a prototype costs 1.5 PM; it surfaces 8 requirement misunderstandings; fixing a misunderstanding costs 0.1 PM at requirements time vs 1.2 PM after acceptance (rework across design/code/tests/data).

Without prototype:  PM of late rework. With prototype:  PM. Net saving:  PM.

Interpretation. The prototype pays for itself ~5× if it actually surfaces those errors — which depends on real customer evaluation, not just building a mock-up. Limits: numbers are assumptions; projects with well-understood requirements may surface nothing, making the prototype pure overhead. This is why §3.14 keys prototyping to needs-uncertainty.

## Comparison

### Iterative vs Incremental (the classic trap)

| Dimension | Iterative | Incremental |
| --- | --- | --- |
| Core idea | Refine the same evolving work through repeated passes | Add usable slices, one delivery at a time |
| Each cycle produces | A better version of the whole (or of the current scope) | A new, production-quality piece integrated with prior pieces |
| User sees | Improving versions (maybe not shippable early) | Working core early, then growing capability |
| Main risk fought | "We'll get it wrong the first time" | "Users can't wait for everything" |
| Analogy | A painting: sketch → refine → refine the whole canvas | A triptych: finish and hang panel 1, then panel 2, then panel 3 |
| LibMS flavor | Re-working the issue/return workflow after each Friday demo | Shipping issue/return in week 6, fines/reservations in week 8 |

They are usually combined (UP, Agile, and Team B's plan are both): iterate within increments, deliver between them.

### Waterfall vs Spiral

| Dimension | Waterfall | Spiral |
| --- | --- | --- |
| Driver | Plan and phase gates | Risk, cycle by cycle |
| Customer sees working behavior | Late (testing/deployment) | Progressively, per cycle (prototypes early) |
| Change handling | Expensive across baselines | Absorbed at cycle boundaries |
| Overhead | Low-to-moderate, document-centric | High; needs risk expertise |
| Best fit | Stable requirements, regulated audit | Large, unprecedented, high-stakes uncertainty |
| Failure mode | Wrong product delivered perfectly | Empty risk rituals; endless spiraling |

### Throwaway vs Evolutionary Prototyping

(See §3.7's table — purpose, build quality, what survives, main danger, follow-on. Exam answers must include the discard/harden decision and the "ship the mock-up" danger.)

### V-Model vs Waterfall

| Dimension | Waterfall | V-Model |
| --- | --- | --- |
| Test design timing | Mostly after coding | In parallel with each spec/design level |
| Requirements defects | Found late by tests | Often found early while writing acceptance tests |
| Traceability | Possible | Structural (each level pairs with its test level) |
| Shared weakness | Both assume largely stable requirements; working software appears late | Same |

## Advantages and Limitations

Of using named process models at all (meta-level):

Advantages: proven arrangements instead of improvisation; shared vocabulary for teams, customers, auditors; known failure modes to guard against; a basis for planning, contracts, and training; models encode decades of expensive lessons.

Limitations: a model is a simplification — real projects need tailoring and hybrids; a named model can become an identity ("we're an agile shop") instead of a tool; models don't supply skill, judgment, or quality focus (Chapter 1's bedrock); choosing a fashionable model against project facts is a process failure dressed as sophistication; and no model removes essential difficulty (Brooks, Chapter 1).

## Common Beginner Mistakes

- "Waterfall is the SDLC." The SDLC is the phased lifecycle (Ch. 2); Waterfall is one model for traversing it.

- "Iterative and incremental are the same." Refine-the-whole vs add-a-slice; §Comparison. Most real processes combine them.

- "Royce recommended pure Waterfall." His 1970 paper warned it was risky and advocated iteration; the rigid form came later.

- "Spiral is just repeated Waterfall." Without quadrant 2's risk resolution, it isn't Spiral at all — risk is the driver.

- "The prototype is basically the product." Brooks's 9× applies; the discard/harden decision must be explicit.

- "V-Model tests at the end." Test design happens alongside each left-side level; only execution ascends the right side.

- "Agile means no planning or documentation." Agile reprioritizes constantly (that is planning) and right-sizes documents; Chapter 17 corrects this fully.

- "RAD is fast because it skips steps." RAD is fast because of reuse, tooling, timeboxes, and engaged customers — skipping verification makes it Build-and-Fix with deadlines.

- "One model is best." Fit, not fashion (§3.14); every model has a losing context.

- "UP means heavyweight RUP ceremony." UP is a framework; UP-lite served a 3-student team in this chapter.

- "Build-and-Fix is fine if we're careful." Carefulness is not a process; Team A was careful and still failed structurally.

Find the Mistake. Three teams describe their processes: (a) "We do Waterfall: we code first and write the SRS from the finished code." (b) "We do Spiral: four iterations, no risk analysis." (c) "We did throwaway prototyping, and the client loved the demo, so we shipped it." Name what each team is actually doing and the one correction each needs. (Answers: (a) Build-and-Fix with retro-documents — baseline requirements before design; (b) plain iterative — add explicit risk identification/resolution per cycle; (c) accidental evolutionary prototyping — either discard and build properly, or explicitly refactor/harden before shipping.)

## Academic Perspective

Definitions to reproduce: process model; Waterfall; Spiral (name Boehm, 1988, and "risk-driven"); prototype and its two strategies; increment and core product; UP's three properties and four phases with milestones; RAD's timebox (60–90 days, James Martin, 1991).

Must-draw diagrams (the canon): Waterfall with feedback arrows; the V with dotted pairings; the prototyping loop with the throwaway/evolutionary exit; incremental delivery with the shared architecture bar; Spiral's four quadrants in correct clockwise order (objectives → risk analysis → develop/verify → review/plan; radius = cumulative cost, sweep = progress); UP phases with LCO/LCA/IOC/PR.

High-frequency long answers: "Explain Waterfall with phases, advantages, disadvantages, and when to use it" (structure: problem it solved → phases+outputs → gates/feedback → strengths/weaknesses → fit); "Why is Spiral called risk-driven? Explain quadrants and when it is (un)suitable"; "Differentiate iterative vs incremental vs prototyping"; "Explain V-Model test pairings"; "Explain UP phases and milestones"; "Explain RAD phases and prerequisites."

Traps that separate grades: Royce nuance; Spiral as meta-model (it deploys other models inside cycles); prototype ≠ product; V's early test design; UP ≠ RUP; iterative ≠ incremental; naming the classification scheme you use (Pressman's prescriptive list vs Sommerville's waterfall/incremental/reuse-oriented).

Industry perspective (distinct from exam framing): pure textbook instances are rare; real organizations run hybrids — incremental delivery with V-style test pairing in regulated shops; UP-shaped elaboration inside otherwise agile programs; RAD's DNA in low-code platforms. Job interviews and audits probe why your arrangement fits your risks, not which label you chant.

## Practical Application

Exercise (Apply). For each scenario, select a model (or justified hybrid), draw its diagram, and write a five-sentence defense naming the dominant risk and how the model attacks it:

- Firmware for a dialysis machine; requirements frozen by regulators; every requirement must map to a documented test.

- A startup's consumer app; market shifting monthly; product owner available daily; 6 developers.

- A national railway reservation modernization; unprecedented scale; performance risk could sink the program; 5-year horizon.

- A college fee-collection portal; rules fixed; users need something before the admission rush in 10 weeks; a component library exists; two teams of four.

### Laboratory Exercise 3 — Study and Comparison of Software Process Models

- Objective: Build the comparison and selection skills — portfolio item 1 of the course laboratory.

- Background theory: §3.1–3.14; Chapter 2's flows and artifact chain.

- Required tools: A diagram tool (draw.io, Mermaid) or paper; word processor/spreadsheet. No coding.

- Procedure: (1) Complete a comparison matrix for six models (Waterfall, V, Prototyping, Spiral, Incremental, Agile) across: flow shape, requirements handling, customer involvement, risk handling, delivery style, documentation weight, best/worst fit. (2) Draw the six canonical diagrams, each with a 3-sentence explanation. (3) For three scenarios (your choice or the Practical Application set), write a model-selection memo: factors → shortlist → stress-test → decision → one risk of your chosen model and its mitigation. (4) Peer audit: does every memo name a dominant risk, not just a favorite label?

- Expected output: 4–5 pages: matrix + diagrams + three memos.

- Sample reference output (excerpt): Scenario: dialysis firmware. Factors: frozen requirements, lethal criticality, mandated requirement→test traceability. Shortlist: V, gated Waterfall. Decision: V — acceptance/system/integration/unit tests designed alongside their spec levels gives the audit trail structurally. Risk of choice: late integration surprises → mitigate with early hardware-in-the-loop integration tests within the V's right side.

- Viva questions: Why is Spiral a meta-model? When does RAD fail despite available time? Why must a prototype's fate be decided explicitly? Which two models would you hybridize for LibMS and why?

- Assessment criteria (10): matrix accuracy (3), diagram correctness with explanations (3), selection reasoning tied to risk (3), clarity (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define a software process model. How does it differ from a software process?

- Who proposed the Spiral model, and what is its defining driver?

- What is the typical RAD timebox?

- Name the four UP phases in order.

- What is the first increment called in the Incremental model?

- In the V-Model, which test level pairs with requirements analysis?

- Give one legitimate use of Build-and-Fix.

### Short Answer (4–5 marks)

- Why did Waterfall emerge, and what is its central weakness? Mention the Royce nuance.

- Distinguish throwaway from evolutionary prototyping (four points).

- Explain the four Spiral quadrants in order.

- Why does RAD require reusable components and available customers?

- Explain the concurrent model's activity states with one transition example.

- "Agile increments are not prototypes." Justify.

### Long Answer (10–15 marks)

- Explain the Waterfall model with a diagram, phases and outputs, phase-transition mechanism, advantages, disadvantages, and suitable/unsuitable scenarios.

- Explain the Spiral model with its quadrant diagram. Why is it called risk-driven and a meta-model? When is it inappropriate?

- Compare Iterative, Incremental, and Prototyping models with diagrams; give a project scenario best served by each, and explain how real processes combine them.

- Explain the V-Model with its pairing diagram. How does early test design improve defect removal compared with Waterfall?

- Explain UP's properties, phases, and milestones. How does elaboration embody risk-driven thinking?

### Comparison Questions

- Iterative vs Incremental (five dimensions + analogy).

- Waterfall vs Spiral (driver, feedback timing, change cost, overhead, fit).

- V-Model vs Waterfall (test-design timing and traceability).

### Application-Based Questions

- A team runs fixed requirements→design→code cycles and calls it Spiral. Diagnose and prescribe.

- A 3-student, 10-week college project proposes full Spiral with formal risk workshops. Evaluate the fit and propose a lighter arrangement that keeps the risk principle.

- A regulated medical-device team wants "pure agile, no documents." Identify two structural conflicts and propose a hybrid that satisfies both adaptation and audit.

### MCQs (with answers and explanations)

- The Spiral model is primarily: (a) document-driven (b) risk-driven (c) tool-driven (d) contract-driven.

- The 1970 paper commonly cited as Waterfall's origin was by: (a) Boehm (b) Royce (c) Martin (d) Jacobson — and it (i) endorsed pure sequencing (ii) warned pure sequencing was risky.

- In the V-Model, integration tests are designed alongside: (a) requirements (b) architecture design (c) coding (d) acceptance.

- A throwaway prototype's surviving output is: (a) its code core (b) the clarified requirements/knowledge (c) the test suite (d) the architecture.

- RAD assumes: (a) one tiny team (b) 60–90 day timeboxes with reuse and engaged users (c) frozen requirements for years (d) no customer access.

- UP's elaboration milestone is: (a) LCO (b) LCA (c) IOC (d) PR.

- The concurrent model coordinates work via: (a) phase dates (b) activity states and transitions (c) document counts (d) team sizes.

- Which is NOT a UP defining property? (a) use-case driven (b) architecture-centric (c) iterative-incremental (d) document-maximal.

- First usable value in a 3×8-week incremental plan arrives at: (a) week 24 (b) week 8 (c) week 16 (d) week 0.

- Build-and-Fix is legitimately suited to: (a) payroll products (b) throwaway personal scripts (c) avionics (d) multi-year platforms.

Answer key: 1-b (§3.8). 2-b, ii (§3.3 — the nuance is the point). 3-b (§3.4 pairings). 4-b (§3.7 — knowledge survives, code is discarded). 5-b (§3.9). 6-b — Lifecycle Architecture (§3.12). 7-b (§3.10). 8-d — UP right-sizes documents; RUP ceremony is an instantiation choice. 9-b (Numerical Example 1). 10-b (§3.2).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- Explain the Waterfall model with a neat diagram. Discuss its advantages, limitations, and when it should be used. (12)

- Draw and explain the Spiral model. Why is it called a risk-driven meta-model? (12)

- Differentiate: (i) iterative vs incremental (ii) throwaway vs evolutionary prototyping (iii) V-Model vs Waterfall. (3×4)

- Write short notes: (i) RAD (ii) Unified Process phases and milestones (iii) component-based development. (3×4)

## Numerical Exercises

Exercise 1. A 30-week project is replanned as three equal 10-week increments. Compute when core value first reaches users versus Waterfall, the weeks saved, and the percentage reduction in waiting time. State two simplifying assumptions.

- Hint 1: Waterfall delivers at the end; incremental delivers per increment.

- Hint 2: First delivery = week 10; compare with week 30.

- Hint 3: .

- Final solution: Week 10 vs week 30 → 20 weeks earlier; . Assumptions: equal independently usable increments; modular product; integration overhead ignored; effort/duration given, not estimated (Ch. 7).

Exercise 2 (illustrative figures). A prototype costs 2 PM and surfaces 5 requirement errors. Fixing costs 0.15 PM each at requirements time vs 1.5 PM each after acceptance. Compute total cost with and without the prototype and the net saving. When would this investment be wasted?

- Hint 1: With = prototype cost + early fixes; without = late fixes only.

- Hint 2:  vs .

- Hint 3:  vs .

- Final solution: With 2.75 PM; without 7.5 PM; saving 4.75 PM. Wasted when requirements are already well understood (the prototype surfaces nothing) or when no real customer evaluates it — numbers are teaching assumptions, not constants.

## Diagram-Based Exercises

- Design This: Draw Waterfall with its three adjacent feedback arrows; mark with a red arrow the expensive long-range path (testing → requirements) and explain why it is expensive.

- Find the Mistake: A classmate's V pairs requirements↔unit tests and component design↔acceptance tests. Correct the pairings and explain the logic of each corrected pair.

- Design This: Draw the Spiral's four quadrants with correct names and clockwise order; annotate what radius and angular sweep represent; mark where a prototype would be built and why there.

- Complete: An incremental diagram shows three build rows but no shared requirements/architecture bar and no delivery arrows. Add them and explain what failure each omission causes.

- Interpret: In the concurrent-state diagram, the design activity is "awaiting changes" while coding is "under development." What coordination rule is being violated, and what should happen?

## Case Study

### LibMS — Chapter 3 Installment: The Model-Selection Memo

The decision artifact Team B files with the college (completing Chapter 2's open question):

Context factors: 3 co-located students; 10 weeks; Friday-only customer; mostly-known rules, partly-uncertain workflows; dominant risks = concurrency/data integrity and yearly handover; priorities = dependability, usability, maintainability.

Shortlist & stress-test: (summary of the Practical Example table — Waterfall rejected for late feedback; full Spiral rejected for ceremony/expertise; RAD rejected for team-count assumption; pure Agile rejected for documentation/handover needs.)

Decision: Iterative-incremental, UP-lite. Two increments (core issue/return, weeks 4–6, integrated from week 5; fines/reservations/reports, weeks 6–8), weekly Friday demos, design baselined before building, light-but-real documents (SRS, design note, test sheets, handover pack). UP-shaped phases map onto Chapter 2's M1–M7 milestones unchanged.

Borrowed principles, named honestly: Spiral's risk-first thinking → the week-5 two-counter concurrency proof; V's test-design pairing → acceptance scenarios written alongside the SRS (Chapter 6 will show this); Incremental's core-first delivery → the week-6 usable core; Agile's feedback cadence → Friday demos.

Risks of our own choice, with mitigations: architecture erosion under iteration → the baselined design note + review at each increment boundary; scope drift from demos → the librarian prioritizes against the 10-week box, changes logged; handover decay → documentation is an exit criterion, not a leftover.

What would change our choice: if the college froze all workflows and demanded an audited fixed-price contract → gated Waterfall/V; if a second college joined with wildly different rules → stronger prototyping of the configuration model; if the team grew to three parallel sub-teams → explicit concurrent-state coordination.

Improve the Design. The memo pulls the concurrency proof into week 5 but leaves backup/recovery proof until system test (week 8). Given Chapter 1's data-loss disaster, argue whether recovery should also be an early-increment risk item, and rewrite one line of the plan accordingly.

## Interview Questions

- "Waterfall vs Agile — when would you pick each?" — Stable/regulated/auditable → Waterfall or V; volatile needs + available customer + disciplined team → agile family; justify by when feedback arrives and what change costs, not by fashion.

- "Why is Spiral called risk-driven?" — Every cycle begins by identifying and resolving the dominant risk (usually via prototypes/analysis) before deeper commitment; it's a meta-model that deploys other models as risks dictate.

- "Iterative vs incremental?" — Refine the whole vs add shippable slices; painting-refinement vs triptych-panel analogy; usually combined.

- "What does the V-Model add to Waterfall?" — Test design paired with each specification/design level, so requirement/design defects surface while their tests are written; structural traceability for audits.

- "Types of prototyping and their dangers?" — Throwaway (knowledge survives; danger: pressure to ship the mock-up) vs evolutionary (code core survives; danger: quick-and-dirty decisions harden into architecture).

- "How would you choose a model for a new project?" — Assess factors → identify dominant uncertainty/risk → shortlist → stress-test against team/customer/contract constraints → tailor a hybrid → document the rationale → revisit at milestones.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you explain why models exist and classify all twelve by flow family and strategy? (§3.1)

- Can you draw Waterfall, V, the prototyping loop, incremental delivery, Spiral quadrants, and UP phases — and explain every symbol? (§3.3–3.12)

- Can you state each model's dominant risk and its losing context in one sentence each? (§3.2–3.13)

- Can you refute "iterative = incremental" and "prototype = product" with mechanisms, not slogans? (§3.6–3.7, Comparison)

- Can you explain why Spiral without quadrant 2 isn't Spiral? (§3.8)

- Can you run the five-question reading procedure on a model you've never seen? (Working Principle)

- Can you defend LibMS's choice against Waterfall, full Spiral, RAD, and pure Agile using project facts? (Practical Example, Case Study)

- Can you compute time-to-first-value and prototype economics, stating assumptions? (Numerical Examples)

## Connection With Previous and Next Chapters

Chapter 2 supplied the engine (activities, umbrella work, artifact chain); this chapter supplied the named arrangements and made LibMS's arrangement decision with reasons. But notice what every model's first stages assume: that the project is worth doing at all. Team B's weeks 1–2 produced a charter and a feasibility note — gestures so far. Before a college spends a semester and a library risks its records, someone must answer rigorously: should this project exist, can we build it, can we afford it, will it actually be used? That is Chapter 4 — Software Project Initiation and Feasibility Study — where the first gated decision of the lifecycle gets its full engineering treatment.

## Learning Objectives (recorded)

- Explain why process models are needed and distinguish a process from a process model.
- Classify models by flow family and by how they handle uncertainty and risk.
- Explain the mechanics, phases, diagrams, strengths, weaknesses, risks, and suitable/unsuitable contexts of: Build-and-Fix, Waterfall, V-Model, Iterative, Incremental, Prototyping (throwaway and evolutionary), Spiral, RAD, Concurrent, Component-Based, Unified Process, and Agile.
- Draw and explain the canonical diagrams: Waterfall, V, Spiral quadrants, prototyping loop, incremental delivery, UP phases.
- Distinguish iterative from incremental, throwaway from evolutionary prototyping, and V from Waterfall — the classic examination traps.
- Select and justify a model for a given project using requirements stability, risk, size, criticality, customer involvement, and resources — and defend a hybrid.
- Explain why no model is universally superior.

## Key Takeaways (recorded)

- Process models are named, proven arrangements of Chapter 2's universal activities — strategies for confronting uncertainty and risk at the right time. Build-and-Fix is the absence of strategy; Waterfall imposed gated sequential discipline for stable, auditable work (with Royce's own warning attached); the V-Model paired each specification level with early test design; Iterative refines through repeated passes; Incremental delivers usable slices from a working core; Prototyping attacks needs-uncertainty with quick visible approximations, branching into throwaway or evolutionary strategies; Spiral makes risk the explicit driver of every cycle and deploys other models as risks demand; RAD compresses modular business work into reuse-powered timeboxes; the Concurrent model coordinates parallel activities through states; Component-Based organizes around reuse with mandatory re-validation; UP disciplines iteration with use cases, an early executable architecture, and objective milestones; Agile delivers production-quality increments in short feedback loops with the customer inside the loop. Selection is engineering, not fashion: assess stability, criticality, risk type, size, customer availability, and resources; shortlist; stress-test; tailor a hybrid; write the rationale. LibMS chose iterative-incremental UP-lite with borrowed risk-first and test-pairing principles — and documented why.
- Activities are universal; arrangement is the choice. A model prescribes order, visibility, risk handling, delivery, and feedback.
- Waterfall: gated sequential discipline for stable, auditable work; its weakness is late feedback; Royce warned about pure sequencing.
- V-Model: design each test level alongside its specification level — early test design is the entire point.
- Iterative refines the whole; Incremental adds shippable slices from a core; real processes combine them.
- Prototyping cures "I'll know it when I see it"; decide explicitly: throwaway (knowledge survives) or evolutionary (hardened core survives).
- Spiral is risk-driven and a meta-model: objectives → resolve biggest risk → develop/verify → review/plan, spiraling outward; needs risk expertise; overkill for small low-risk work.
- RAD = timeboxes + reuse + tooling + engaged customers + parallel teams; remove those and the timebox produces debt, not speed.
- Concurrent coordinates parallel activity states; Component-Based trades build effort for selection/integration/verification effort (Ariane 5's lesson).
- UP: use-case driven, architecture-centric, iterative-incremental; Inception→Elaboration→Construction→Transition with LCO/LCA/IOC/PR; elaboration is its risk heart.

## Self-Assessment (recorded)

- 1 From Process to Model: Need, Definition, Classification
- 2 The Build-and-Fix Model
- 3 The Waterfall Model
- 4 The V-Model
- 5 The Iterative Model
- 6 The Incremental Model
- 7 The Prototyping Model
- 8 The Spiral Model
- 9 The RAD Model
- 10 The Concurrent Development Model

