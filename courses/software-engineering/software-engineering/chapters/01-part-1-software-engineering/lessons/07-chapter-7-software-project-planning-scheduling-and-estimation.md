---
lesson_id: SOFTWARE-ENGINEERING-CH01-L07
title: "Chapter 7 — Software Project Planning, Scheduling and Estimation"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 45
order: 7
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-7-software-project-planning-scheduling-and-estimation"
---

**Summary.** Chapter 7 — Software Project Planning, Scheduling and Estimation
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain software project planning and produce a Work Breakdown Structure (WBS) with work packages and dependencies.
- Sharply distinguish effort vs duration, cost vs effort, size vs complexity, and estimate vs actual measurement.
- Estimate software size using Lines of Code (LOC), Function Point Analysis (FP), and Use Case Points (UCP).
- Estimate effort and duration using Basic and Intermediate COCOMO, and explain Detailed COCOMO and COCOMO II conceptually.
- Build a network diagram, run the Critical Path Method (CPM) (forward/backward pass, slack, critical path), and draw a Gantt chart.
- Apply PERT three-point estimation and compute schedule probability.
- Allocate and level resources, build a cost estimate and budget, and set up monitoring against a baseline plan.

---

# Chapter 7 — Software Project Planning, Scheduling and Estimation

Continuity note: Chapter 6 baselined the LibMS SRS v1.0 at M2. Chapters 4–6 used rough figures — "about 6 person-months," "about 15 person-weeks of build capacity," "10 weeks." Those were initiation-grade guesses that justified the decision. Now, with a real specification in hand, the question becomes quantitative and unavoidable: how much effort, how long, how many people, how much money, and in what order? This chapter replaces the guesses with methods — and shows, honestly, where the methods disagree.

## Why This Chapter Matters

Estimation is where software projects most visibly fail: the crisis of Chapter 1 was, in large part, an estimation failure — schedules set by hope, budgets by politics. This chapter gives you defensible methods instead of optimism, and — equally important — the humility to treat every estimate as a range with assumptions, not a promise. The plan you build here is the baseline that Chapter 8 tracks, controls, and defends against risk. A project without a real plan cannot be managed; it can only be watched.

## Prerequisites

Chapter 6: the baselined SRS (the input to all estimation). Chapter 4: rough costs, constraints, budget ceiling. Chapter 2: milestones, deliverables, artifact chain. Chapter 1: Brooks's Law, effort-vs-code myths. Mathematics: arithmetic, powers, square roots; a normal-distribution table for the PERT extension (provided).

## Start With a Real-World Problem

### "It's Basically Done" — The 90% Syndrome

A team estimates a module will take "about two weeks." Six weeks later it is "90% done," and stays 90% done for another month. Why? Because the estimate was a guess about coding, and it ignored the data migration, the exception paths, the integration, the testing, and the rework from a misunderstood requirement. The "last 10%" contained half the work.

Now the mirror failure: a manager, told the project needs 8 person-months, divides by 4 developers and promises delivery in 2 months. The team grows to 6 to "be safe." Communication overhead explodes, newcomers need ramp-up from the very people who are behind, and the project slips further — Brooks's Law in action. The manager confused effort with duration and assumed people are interchangeable plug-in units.

Identify the Problem. Name the distinct estimation errors: guessing only coding; ignoring non-coding work; treating effort as duration; assuming linear speedup with staff; treating an estimate as a commitment. Each maps to a section below.

Predict. LibMS has ~6 person-months of effort and 3 student developers over a 10-week semester. Is "6 PM ÷ 3 = 2 months ≈ 9 weeks" a valid schedule? What does it ignore? Keep your answer; §7.3 and the PERT example answer it precisely.

## Intuition

### Estimate the Whole Elephant, Then Sequence the Pieces

You cannot estimate a project by staring at it whole ("it feels like three months"). You decompose it into pieces small enough to reason about (the WBS), estimate each piece using evidence and method, then reassemble — accounting for the fact that pieces have order (you cannot test before you build) and that people are not fungible (two people cannot write the same line twice as fast, and nine women cannot make a baby in one month).

Three separate questions hide inside "how long will it take?":

- How big is the work? (size: LOC, FP, UCP)

- How much total human effort does that size imply? (effort: person-months, via COCOMO or productivity rates)

- How much calendar time, with how many people, in what order? (duration/schedule: CPM, PERT, Gantt, resources)

Beginners collapse all three into one optimistic number. Engineering keeps them separate, estimates each with stated assumptions, and reconciles them. That separation is the spine of this chapter.

## Core Concept

### 7.1 Software Project Management and Planning

Project management is the planning, organizing, staffing, monitoring, and controlling of a project to deliver its scope within cost, schedule, and quality constraints. Planning is the first and foundational activity: it produces the project plan — the baseline against which everything is tracked.

A software project plan contains: scope statement (from the SRS/charter); WBS and task network; size/effort/cost estimates; schedule (Gantt/network/milestones); resource allocation; risk plan (Chapter 8); quality plan (Chapter 15); configuration and communication plans. Scope management (Chapter 4's baseline + change control) keeps the plan honest: every scope change re-estimates and re-schedules through the CR flow.

Planning is iterative: the initiation plan (Chapter 4) was rough; the post-SRS plan (this chapter) is detailed; the plan is re-baselined when approved changes land. A plan is a model of the future, not the future itself — its value is in making deviations visible early (monitoring, §7.10).

### 7.2 Work Breakdown Structure, Tasks, and Dependencies

Definition. A WBS is a hierarchical decomposition of the total project scope into smaller, manageable work packages — the lowest level at which effort, cost, and responsibility can be reliably assigned and tracked.

The 100% rule: the WBS must capture 100% of the scope (including testing, documentation, integration, management, deployment — not just coding) and nothing outside it. The "90% syndrome" is a 100%-rule violation: the missing 10% of scope was 50% of the work.

- LibMS v1.0

- +-- 1. Project management (plan, track, report)

- +-- 2. Requirements & design (SRS support, architecture, detailed design)

- +-- 3. Increment 1 - core

- |   +-- 3.1 Data layer + member import

- |   +-- 3.2 Catalogue + search

- |   +-- 3.3 Issue / return

- +-- 4. Increment 2 - features

- |   +-- 4.1 Fines + waiver

- |   +-- 4.2 Reservations + holds

- |   +-- 4.3 Notices + reports

- +-- 5. Integration & system test

- +-- 6. Pilot, deployment, handover (docs, training, migration)

Reading the tree: each leaf is a work package with an owner, an effort estimate, and a deliverable. Note that management, testing, and handover are in the WBS — the work beginners forget. If a branch is missing, its work is unestimated and unscheduled (the opening disaster).

Dependencies link work packages. The dominant type is finish-to-start (FS): B cannot start until A finishes (design before code). Others exist — start-to-start, finish-to-finish, start-to-finish — and lags/leads adjust timing; for undergraduate planning, FS with explicit predecessors is the working model. Dependencies produce the activity network that CPM/PERT consume (§7.6).

### 7.3 The Four Distinctions (Examination-Critical)

| Pair | Meaning | Relationship / trap |
| --- | --- | --- |
| Effort vs Duration | Effort = total human work (person-months); Duration = elapsed calendar time | Duration ≈ Effort ÷ staff ONLY with perfect parallelism; real projects add communication/ramp-up overhead; Brooks's Law caps speedup; COCOMO estimates them separately |
| Cost vs Effort | Effort = work; Cost = money | Cost = Effort × rate + non-labor (hardware, licenses, training, travel); same effort can cost differently at different rates |
| Size vs Complexity | Size = how much (LOC/FP); Complexity = how intricate | Two equal-size systems differ in effort because complexity raises the exponent/cost drivers; size alone underestimates hard systems |
| Estimate vs Actual | Estimate = prediction with uncertainty; Actual = measured reality | Estimates are ranges with assumptions; track actuals to calibrate future estimates (Chapter 8 metrics); never treat an estimate as a commitment |

The effort–duration formula, honestly:

- Idealized:  Duration = Effort / Number_of_staff

- Reality:    Duration > Effort / staff, because of

- - communication overhead (grows ~ n(n-1)/2 with team size n)

- - ramp-up time for new members

- - sequential dependencies (some work cannot be parallelized)

- - Brooks's Law: adding people to a LATE project makes it later

This is why "6 PM ÷ 3 students = 2 months" is a lower bound, not a schedule — the PERT example (§ Numerical Example 5) quantifies the gap.

### 7.4 Size Estimation: LOC, Function Points, Use Case Points

Lines of Code (LOC). Size = thousands of delivered source instructions (KLOC). Method: estimate by analogy to similar past modules, or decompose and estimate per component; sometimes three-point (optimistic/most-likely/pessimistic). Strengths: concrete, directly feeds COCOMO, easy to measure after the fact. Weaknesses: language-dependent (the same function is 50 lines in one language, 5 in another); unknown early (you cannot count code you have not designed); penalizes efficient, reusable code; excludes non-coding work. LOC is an output measure — best used with historical data, not as a starting guess.

Function Point Analysis (FPA — Albrecht/IFPUG). Measures size from the user-visible functionality, independent of language — estimable from the SRS. Five information-domain counts, each rated simple/average/complex:

| Component | Meaning | Low | Average | High |
| --- | --- | --- | --- | --- |
| External Inputs (EI) | Data entering the system (forms, imports) | 3 | 4 | 6 |
| External Outputs (EO) | Reports/derived data leaving | 4 | 5 | 7 |
| External Inquiries (EQ) | Simple request–response lookups | 3 | 4 | 6 |
| Internal Logical Files (ILF) | Data groups the system maintains | 7 | 10 | 15 |
| External Interface Files (EIF) | Data groups referenced but maintained elsewhere | 5 | 7 | 10 |

- UFP (Unadjusted FP) = sum over components of (count x weight)

- VAF (Value Adjustment Factor) = 0.65 + 0.01 x sum(Fi),  i = 1..14

- Fi = degree of influence of each of 14 general system characteristics,

- each scored 0..5  ->  sum 0..70  ->  VAF in [0.65, 1.35]

- FP = UFP x VAF

- Effort = FP / productivity (FP per person-month, from history; stated assumption)

- Cost   = Effort x rate;   optional backfire: LOC ~ FP x (LOC per FP for the language)

Use Case Points (UCP — Karner). Size from actors and use cases — natural when the SRS is use-case organized:

- Actor weights:  simple=1 (API/system), average=2 (protocol/command line),

- complex=3 (human via GUI)

- Use case weights: simple=5 (<=3 transactions), average=10 (4-7), complex=15 (>7)

- UUCP = sum(actor weights) + sum(use case weights)

- TCF (technical complexity) = 0.6 + 0.01 x sum(Ti x Wi)   [13 factors]

- EF  (environment)          = 1.4 - 0.03 x sum(Ei x Wi)   [8 factors]

- UCP = UUCP x TCF x EF

- Effort = UCP x productivity factor (Karner suggested ~20 hours/UCP; range ~15-30)

A compact LibMS UCP illustration: actors = counter staff(3) + librarian(3) + member(2) + ERP system(1) + scanner(1) = 10; use cases = 3 simple(15) + 3 average(30) + 2 complex(30) = 75; UUCP = 85. With technical-factor sum 30 → TCF = 0.90; environment sum 20 → EF = 0.80; UCP = 85 × 0.90 × 0.80 = 61.2; effort = 61.2 × 20 h = 1224 h ≈ 7.65 PM (at 160 h/PM). Full FP and COCOMO workings are in the Numerical Example section.

### 7.5 COCOMO: The Constructive Cost Model

Boehm's COCOMO (1981) estimates effort and duration from size (KLOC), calibrated on historical projects. Three project modes:

| Mode | Character | Example |
| --- | --- | --- |
| Organic | Small team, familiar environment, stable requirements | LibMS, a small college app |
| Semi-detached | Medium, mixed experience, moderate rigidity | A payroll system, a compiler |
| Embedded | Tight hardware/software constraints, high innovation | Flight control, a real-time kernel |

Basic COCOMO (effort E in person-months, duration D in months, size in KLOC):

- Mode          Effort E                 Duration D

- Organic       E = 2.4 x KLOC^1.05      D = 2.5 x E^0.38

- Semi-detached E = 3.0 x KLOC^1.12      D = 2.5 x E^0.35

- Embedded      E = 3.6 x KLOC^1.20      D = 2.5 x E^0.32

- Average staff = E / D ;  Productivity = KLOC / E (or LOC per PM)

Note the exponent > 1: effort grows super-linearly with size — doubling size more than doubles effort (complexity/communication). This is the mathematical face of "size vs complexity."

Intermediate COCOMO multiplies by an Effort Adjustment Factor (EAF) — the product of 15 cost drivers (product: reliability, database size, complexity; computer: execution time, storage, virtual-machine volatility; personnel: analyst/programmer capability, experience; project: tools, schedule, modern practices). Each driver has a rating with a multiplier (e.g., high reliability 1.15, high analyst capability 0.86). Coefficients change slightly (organic a=3.2, semi-detached a=3.0, embedded a=2.8; same exponents). Detailed COCOMO goes further: it applies cost drivers per phase and per component in a hierarchical model, yielding phase-sensitive effort. This course teaches Basic fully and Intermediate mechanics; Detailed is conceptual. COCOMO II (1990s–2000s) is the modern successor for reuse, iterative development, and modern languages — mention it; the examinable foundation here is COCOMO 81.

Calibration and triangulation: COCOMO 81 was calibrated on 1970s projects; modern frameworks and reuse raise productivity, so its raw output can overestimate a reuse-heavy student web app. Never trust one method. Estimate with two or three (FP, COCOMO, UCP, analogy), compare, and reconcile into a range with stated assumptions — then calibrate against actuals after the first increment.

### 7.6 Scheduling: Networks, CPM, and PERT

Activity sequencing turns the WBS + dependencies into a network. Two diagram conventions: activity-on-node (AON, common) and activity-on-arrow (AOA). Gantt charts show tasks as bars on a calendar (intuitive, good for tracking); network diagrams show dependencies and enable critical-path math (good for analysis). Use both.

Critical Path Method (CPM) — deterministic durations:

- Forward pass:  ES(activity) = max(EF of all predecessors);  EF = ES + duration

- Project duration = max(EF)

- Backward pass: LF(activity) = min(LS of all successors);    LS = LF - duration

- Slack/Float  = LS - ES  (= LF - EF)

- Critical path = the chain of zero-slack activities; it is the LONGEST path

- through the network and sets the project duration.

The critical path is the longest dependency chain, not the "most important" tasks. Any slip on a critical activity slips the whole project; non-critical activities have slack that can absorb delay or be used for resource leveling (§7.8).

PERT — probabilistic durations, for uncertainty. Three estimates per activity: optimistic (a), most likely (m), pessimistic (b):

- Expected time   te = (a + 4m + b) / 6

- Variance        var = ((b - a) / 6)^2

- Project te      = sum of te along the critical path

- Project variance= sum of variances along the critical path (assumes independence)

- Std deviation   sigma = sqrt(project variance)

- Probability of meeting deadline D:  Z = (D - project_te) / sigma;

- look up Phi(Z) in the standard normal table.

Assumptions/limits: beta-distribution approximation; activity independence; the critical path dominates (near-critical paths can also matter — a known limitation). PERT turns "we'll finish in 10 weeks" into "≈32% chance of 10 weeks" — a far more honest, and more useful, statement.

### 7.7 Gantt Chart, Milestones, Deliverables

The Gantt chart bars tasks against weeks, marks milestones (zero-duration achievement points: M1–M7) and deliverables (the artifacts handed over). It is the communication and tracking view; the network is the analysis view. LibMS's Gantt appears in the Practical Example.

### 7.8 Resource Allocation and Scheduling

Resource allocation assigns people/equipment to tasks; resource scheduling resolves over-allocation (a person assigned to two tasks at once). Two techniques: resource leveling (shift tasks within slack, or extend duration, to remove peaks — may move the critical path) and resource smoothing (adjust within slack so the critical path/date is unchanged). The CPM slack is the lever: a task with 3 weeks of slack can move to free a shared person without delaying the project. The Practical Example shows this on LibMS's 3 students.

### 7.9 Cost Estimation and Budget

- Labor cost     = Effort (PM) x rate (Rs per PM)

- Non-labor cost = hardware + licenses + migration + training + travel + ...

- Cost estimate  = labor + non-labor

- Budget         = cost estimate + contingency / management reserve

- (reserve for known-unknowns; e.g., 10-15%)

Estimate vs budget: the estimate is the predicted cost; the budget is the approved amount including reserve. LibMS: 6 PM × ₹50,000 = ₹3,00,000 labor + ₹1,00,000 non-labor = ₹4,00,000 estimate; +10% contingency ₹40,000 → ₹4,40,000 budget, within the ₹4,50,000 ceiling. If the COCOMO/UCP higher effort (≈7.6 PM) materializes, labor rises to ≈₹3,80,000 and the ceiling is threatened — a tracked estimation risk for Chapter 8.

### 7.10 Monitoring and Control (Setup)

The plan becomes a baseline; monitoring compares actual progress/cost against it. Beware the "90% done" trap: percent-complete by feeling is unreliable; prefer milestone-based and deliverable-based tracking (a work package is done when its deliverable passes its exit criterion — Chapter 2). Earned-value metrics and defect/productivity metrics are Chapter 8's subject; here we set up what to track (milestones, effort hours, deliverable completion) and when (weekly, per the Friday checkpoint).

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| WBS | Scope decomposition | Hierarchical breakdown of 100% of scope into work packages | §7.2 tree |
| Work package | Smallest trackable unit | Lowest WBS level assignable to an owner with effort/cost | "Issue/return module" |
| Dependency | Order constraint | Logical relation between activities (FS dominant) | Design before code |
| Person-month | Unit of effort | One person's work for one month | 6 PM |
| LOC / KLOC | Code size | (Thousands of) delivered source instructions | 3 KLOC custom |
| Function Point | Functional size | Language-independent measure from EI/EO/EQ/ILF/EIF × weights × VAF | 148 FP |
| UFP / VAF | FP intermediates | Unadjusted FP; 0.65 + 0.01×ΣFi adjustment | 148; 1.00 |
| Use Case Point | Actor/use-case size | UUCP × TCF × EF | 61.2 UCP |
| COCOMO | Cost model | Effort/duration from KLOC, mode-based, ±EAF | E=2.4×KLOC^1.05 |
| EAF | Effort multiplier | Product of 15 cost-driver multipliers (Intermediate) | 1.035 |
| Critical path | Longest chain | Zero-slack path setting project duration | A-B-C-E-G-H-I |
| Slack / float | Schedule freedom | LS − ES; delay allowed without delaying project | D has 3 weeks |
| ES/EF/LS/LF | Schedule bounds | Early/late start/finish from forward/backward pass | CPM table |
| PERT te | Expected time | (a + 4m + b)/6 | 10.42 weeks |
| Gantt chart | Calendar bars | Tasks/milestones plotted against time | §Practical |
| Resource leveling | Remove over-allocation | Shift tasks (using slack) or extend duration | Move D by 3 wk |
| Contingency | Risk reserve | Budget added for known-unknowns | 10% |
| Baseline plan | Approved schedule | The plan against which progress is tracked | v1.0 at M2 |

## Working Principle

The planning procedure, step by step (each output feeds the next):

- Confirm scope from the baselined SRS; apply the 100% rule.

- Build the WBS to work packages; assign owners.

- Identify dependencies; draw the activity network.

- Estimate size (FP from the SRS; LOC by analogy for COCOMO; UCP if use-case organized).

- Estimate effort by ≥2 methods (FP productivity, COCOMO, UCP); triangulate into a range with assumptions.

- Derive duration and staff: effort ÷ realistic staff, checked against COCOMO's D and the dependency network; respect Brooks's Law.

- Schedule: CPM forward/backward pass → critical path + slack; Gantt with milestones; PERT for uncertainty/probability.

- Allocate and level resources using slack; resolve over-allocation.

- Cost and budget: labor + non-labor + contingency; check against ceiling.

- Baseline the plan; set monitoring (milestones, effort hours, deliverables); feed risks to Chapter 8.

If estimates disagree wildly or the deadline probability is low, loop back: trim scope (CR flow), add reserve, or re-negotiate — before committing.

## Diagram and Visual Explanation

### The Planning Pipeline

- flowchart TD

- SRS[Baselined SRS: scope] --> WBS[WBS: 100% of scope, work packages]

- WBS --> DEP[Dependencies and activity network]

- WBS --> SIZE[Size estimate: FP / LOC / UCP]

- SIZE --> EFF[Effort estimate: COCOMO + productivity, triangulated]

- DEP --> CPM[CPM: critical path, slack]

- EFF --> CPM

- CPM --> GANTT[Gantt + milestones + PERT probability]

- GANTT --> RES[Resource allocation and leveling]

- RES --> COST[Cost estimate + contingency = budget]

- COST --> BASE[Baseline plan]

- BASE --> MON[Monitor: milestones, effort, deliverables]

- MON -. deviation .-> WBS

What it represents. The full planning flow from specification to a tracked baseline. Why needed. It shows size→effort→schedule as separate, linked estimates, and that the plan loops when reality deviates. Components. WBS feeds both the network (order) and size (amount); effort and dependencies jointly drive the schedule; resources and cost follow; the baseline enables monitoring. Flow. Forward arrows build the plan; the dashed deviation arrow re-opens planning when tracking reveals drift. If a component is missing: no WBS → unestimated work (90% syndrome); no triangulation → single-method overconfidence; no CPM → you cannot see which slips matter; no resource leveling → over-allocated people; no baseline → nothing to track against. Limitation. Drawn linearly, planning iterates; and every number carries uncertainty the diagram cannot show — PERT and ranges carry that honesty.

### The Activity Network (LibMS, AON sketch)

- A(1) -> B(1) -> C(1) -> E(2) -> G(2) -> H(2) -> I(1)   [critical chain]

- |          \-> F(1) -/

- \-> D(2) ------------/   (D and F feed H with slack)

Reading it: numbers are durations in weeks; arrows are finish-to-start dependencies. The top chain is the critical path (10 weeks); D (catalogue/search) and F (fines) feed H but carry slack. The full ES/EF/LS/LF table is computed in Numerical Example 4. Its limitation: a sketch shows logic, not the calendar — the Gantt adds the calendar view.

## Step-by-Step Example

### A Tiny Plan: The Notice-Board App (12 days, 2 students)

| WBS task | Effort (days) | Predecessor | Owner |
| --- | --- | --- | --- |
| T1 Requirements + design note | 1 | — | both |
| T2 Data + posting module | 3 | T1 | S1 |
| T3 Listing + expiry UI | 3 | T1 | S2 |
| T4 Integration + test | 2 | T2, T3 | both |
| T5 Deploy + usage note | 1 | T4 | S1 |

Network: T1→{T2,T3}→T4→T5. Critical path T1-T2-T4-T5 = 1+3+2+1 = 7 working days; T3 (3 days) runs in parallel with T2, finishing together. With 2 students, ~7–8 working days ≈ 12 calendar days with reviews/buffer. Cost: 12 person-days × ₹2,000 = ₹24,000 (matches Chapter 4). The whole method in miniature: decompose, estimate, sequence, schedule, cost — and notice testing and deployment are in the plan.

## Practical Software Engineering Example

### The LibMS Project Plan (Overview)

WBS: the §7.2 tree. Estimates (triangulated): FP → 5.92 PM; Basic COCOMO (3 KLOC organic) → 7.6 PM; UCP → 7.65 PM. Range ≈ 6–8 PM; adopt 6 PM planning effort per charter, log the higher figures as estimation risk (Numerical Examples 1–3).

Schedule (CPM): 9 activities, critical path A-B-C-E-G-H-I = 10 weeks (Numerical Example 4). Gantt:

- Week:            1   2   3   4   5   6   7   8   9   10

- A SRS finalize  [==]

- B Design            [==]

- C DB + import           [==]

- D Catalogue/search      [======]                          (slack 3)

- E Issue/return              [======]

- F Fines                         [==]                      (slack 1)

- G Reservations                  [======]

- H Integration+test                      [======]

- I Pilot + rollout                               [======]

- Milestones:     M1  M2  M3      M4              M5  M6  M7

(M1 feasibility wk2, M2 SRS wk3, M3 design wk4, M4 core integrated wk5, M5 tests pass wk8, M6 pilot wk9, M7 rollout+handover wk10 — consistent with Chapter 2.)

Resource leveling: S2 (UI) is double-booked in weeks 3–4 on D (catalogue UI) and E's UI. D has 3 weeks slack → shift D from weeks 3–4 to weeks 6–7 (its late finish is week 7, exactly when H needs it). S2 now works E's UI (wk4–5) then D (wk6–7) sequentially; critical path unchanged at 10 weeks. This is resource smoothing using CPM slack.

Budget: ₹4,00,000 estimate + ₹40,000 contingency = ₹4,40,000 ≤ ₹4,50,000 ceiling. Monitoring: Friday checkpoint tracks milestone completion + effort hours logged per work package; deliverable exit criteria (Chapter 2) define "done."

## Numerical Example

### Example 1 — Function Point Analysis (LibMS)

Purpose: estimate size from the SRS, language-independently. Counts (all average complexity), from the SRS features:

| Component | Count | Weight | Subtotal |
| --- | --- | --- | --- |
| EI (issue, return, reserve, renew, waiver, add member/title, import, lost, damaged) | 10 | 4 | 40 |
| EO (overdue list, dues list, fine receipt, catalogue report) | 4 | 5 | 20 |
| EQ (search title, search member, view loan, view queue, availability, fine history) | 6 | 4 | 24 |
| ILF (member, title/copy, loan, reservation, fine/audit) | 5 | 10 | 50 |
| EIF (ERP member file, holiday calendar) | 2 | 7 | 14 |

- UFP = 40 + 20 + 24 + 50 + 14 = 148

- Assume sum(Fi) = 35 (of 70) -> VAF = 0.65 + 0.01 x 35 = 1.00

- FP = 148 x 1.00 = 148

- Assume productivity 25 FP/PM (modern web stack + reuse; stated assumption)

- Effort = 148 / 25 = 5.92 PM

- Cost   = 5.92 x Rs 50,000 = Rs 2,96,000  (≈ the charter's Rs 3,00,000 labor)

Interpretation: ≈6 PM, consistent with the charter. Limits: the 25 FP/PM and ΣFi=35 are assumptions; historical productivity varies widely; backfiring to LOC (≈50 LOC/FP) is crude. FP's strength is being estimable now, from the SRS.

### Example 2 — Basic COCOMO (LibMS, organic, 3 KLOC custom code)

Assumption: only ~3 KLOC of genuinely new custom code (framework/library code excluded). Mode: organic (small team, familiar). Formula: E = 2.4 × KLOC^1.05; D = 2.5 × E^0.38.

- KLOC^1.05 = 3^1.05 = 3.1694

- E = 2.4 x 3.1694 = 7.607 ≈ 7.6 PM

- D = 2.5 x 7.607^0.38 = 2.5 x 2.162 = 5.405 ≈ 5.4 months

- Average staff = E / D = 7.607 / 5.405 = 1.41

- Productivity  = 3000 LOC / 7.607 PM ≈ 394 LOC/PM

Interpretation — the effort/duration lesson: COCOMO's nominal schedule is 5.4 months at ~1.4 average staff. Our plan compresses to ~2.5 months at 3 students (7.6 PM ÷ 3 ≈ 2.5 months) — same effort, more parallelism. Compression below the nominal schedule raises risk and often effort (Brooks). Discrepancy: COCOMO (7.6) vs FP (5.9) — COCOMO 81 predates modern reuse and overestimates here; triangulate, don't average blindly. Limits: 3 KLOC is an analogy estimate; mode choice matters; coefficients are historical.

### Example 3 — Intermediate COCOMO (10 KLOC semi-detached system)

Purpose: show the EAF mechanism. Mode: semi-detached (a=3.0, b=1.12). Four cost drivers (of 15), with real COCOMO multipliers:

| Driver | Rating | Multiplier |
| --- | --- | --- |
| RELY (required reliability) | High | 1.15 |
| CPLX (product complexity) | High | 1.15 |
| ACAP (analyst capability) | High | 0.86 |
| TOOL (software tools) | High | 0.91 |

- EAF = 1.15 x 1.15 x 0.86 x 0.91 = 1.035

- E = 3.0 x 10^1.12 x EAF = 3.0 x 13.1826 x 1.035 = 40.93 ≈ 40.9 PM

- D = 2.5 x 40.93^0.35 = 2.5 x 3.666 = 9.17 ≈ 9.2 months

- Average staff = 40.93 / 9.17 ≈ 4.5

Interpretation: high reliability/complexity push effort up; capable analysts and good tools pull it down; net EAF ≈ 1.035 (≈3.5% above nominal). Detailed COCOMO would distribute these drivers per phase/component rather than one global EAF. Limits: only 4 of 15 drivers shown; full assessment rates all 15; multipliers are COCOMO 81 values.

### Example 4 — CPM on the LibMS Network

Activities, durations (weeks), predecessors:

| Act | Task | Dur | Pred |
| --- | --- | --- | --- |
| A | SRS finalize | 1 | — |
| B | Design | 1 | A |
| C | DB + member import | 1 | B |
| D | Catalogue + search | 2 | B |
| E | Issue / return | 2 | C |
| F | Fines + waiver | 1 | E |
| G | Reservations + holds | 2 | E |
| H | Integration + system test | 2 | D, F, G |
| I | Pilot + rollout | 1 | H |

Forward pass (ES/EF), then backward pass (LS/LF), then slack:

| Act | Dur | ES | EF | LS | LF | Slack | Critical? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 1 | 0 | 1 | 0 | 1 | 0 | ✓ |
| B | 1 | 1 | 2 | 1 | 2 | 0 | ✓ |
| C | 1 | 2 | 3 | 2 | 3 | 0 | ✓ |
| D | 2 | 2 | 4 | 5 | 7 | 3 |  |
| E | 2 | 3 | 5 | 3 | 5 | 0 | ✓ |
| F | 1 | 5 | 6 | 6 | 7 | 1 |  |
| G | 2 | 5 | 7 | 5 | 7 | 0 | ✓ |
| H | 2 | 7 | 9 | 7 | 9 | 0 | ✓ |
| I | 1 | 9 | 10 | 9 | 10 | 0 | ✓ |

- Project duration = max(EF) = 10 weeks

- Critical path = A - B - C - E - G - H - I  (1+1+1+2+2+2+1 = 10)

- D has 3 weeks slack; F has 1 week slack.

Interpretation: the critical path runs through reservations (G), not the "most important" issue/return alone; catalogue/search (D) can slip 3 weeks without delaying the project — that slack is what resource leveling used. Limits: deterministic durations; real uncertainty is PERT's job (next).

### Example 5 — PERT on the Critical Path (Schedule Probability)

Three-point estimates (weeks) for critical activities:

| Act | a | m | b | te=(a+4m+b)/6 | var=((b−a)/6)² |
| --- | --- | --- | --- | --- | --- |
| A | 0.5 | 1 | 1.5 | 1.000 | 0.0278 |
| B | 0.5 | 1 | 2.0 | 1.083 | 0.0625 |
| C | 0.5 | 1 | 1.5 | 1.000 | 0.0278 |
| E | 1 | 2 | 3 | 2.000 | 0.1111 |
| G | 1 | 2 | 4 | 2.167 | 0.2500 |
| H | 1 | 2 | 4 | 2.167 | 0.2500 |
| I | 0.5 | 1 | 1.5 | 1.000 | 0.0278 |

- Project te = 1.000+1.083+1.000+2.000+2.167+2.167+1.000 = 10.42 weeks

- Project variance = 0.0278+0.0625+0.0278+0.1111+0.2500+0.2500+0.0278 = 0.757

- sigma = sqrt(0.757) = 0.87 weeks

- P(T <= 10): Z = (10 - 10.42)/0.87 = -0.48 -> Phi(Z) ≈ 0.316 -> ~31.6%

- P(T <= 11): Z = 0.67 -> ~74.9% ;  P(T <= 12): Z = 1.82 -> ~96.6%

Interpretation — the punchline: deterministic CPM said "10 weeks." PERT says the expected duration is 10.4 weeks with only a ~32% chance of meeting the 10-week deadline. The zero-buffer plan (Chapter 6's accepted risk) is quantitatively fragile. Options: trim a Should item, add a week of buffer (≈75% at 11 weeks), or accept the risk explicitly with mitigation. This number is a direct input to Chapter 8's risk management. Limits: normal approximation, independence, critical-path dominance; near-critical paths (D, F) could become critical under delay.

## Comparison

### LOC vs Function Points vs Use Case Points

| Dimension | LOC | FP | UCP |
| --- | --- | --- | --- |
| Measures | Code volume | User-visible functionality | Actors + use cases |
| Language-dependent | Yes | No | No |
| Estimable early | Poor (needs design) | Good (from SRS) | Good (use-case SRS) |
| Feeds | COCOMO directly | Effort via productivity | Effort via hours/UCP |
| Main weakness | Unknown early, penalizes reuse | Counting/subjectivity, needs calibration | Factor scoring subjectivity |

### CPM vs PERT

| Dimension | CPM | PERT |
| --- | --- | --- |
| Durations | Deterministic | Probabilistic (a, m, b) |
| Output | Critical path, slack, date | Expected date + variance + probability |
| Best when | Well-known tasks | Uncertain/novel tasks |
| Focus | Time-cost trade-offs | Schedule risk |

### Gantt vs Network Diagram

| Dimension | Gantt | Network |
| --- | --- | --- |
| Shows | Calendar bars, progress | Dependencies, logic |
| Strength | Communication, tracking | Critical path, slack math |
| Weakness | Hides dependency logic | No calendar intuition |

## Advantages and Limitations

Advantages of systematic planning/estimation: replaces hope with defensible ranges; exposes the critical path and slack (so you know which slips matter); quantifies schedule risk (PERT) before committing; enables resource leveling and budgeting; creates the baseline that makes monitoring and control possible; triangulation guards against single-method bias.

Limitations, honestly: every model is calibrated on past projects and may not fit yours (COCOMO 81 vs modern reuse); estimates are ranges, not promises — false precision is a trap; FP/UCP scoring carries subjectivity; PERT assumes independence and critical-path dominance; plans decay as reality unfolds (re-baseline via change control); and no method removes essential uncertainty (Brooks, Chapter 1). The goal is a defensible, tracked, revisable plan — not a perfect prediction.

## Common Beginner Mistakes

- "Estimate = coding time." The 100% rule: testing, integration, docs, management, deployment are work too (90% syndrome).

- "Effort ÷ staff = duration." Ignores communication, ramp-up, dependencies, Brooks's Law; it is a lower bound.

- "Cost = effort." Cost adds non-labor and rates; effort is work, cost is money.

- "Bigger team = proportionally faster." Super-linear communication overhead; late projects get later.

- "One method gives the answer." Triangulate; COCOMO 81 overestimates reuse-heavy modern work.

- "The critical path is the important tasks." It is the longest dependency chain; "important" tasks may have slack.

- "Slack means a task is optional." Slack is schedule freedom, not scope permission.

- "LOC is a good early estimate." You cannot count undesigned code; FP/UCP work from the SRS.

- "An estimate is a commitment." It is a range with assumptions; commit the budget/plan, track the estimate.

- "90% done is progress." Track deliverables/milestones, not feelings; the last 10% can be half the work.

- "PERT probability is exact." It is an approximation with assumptions; use it to compare options, not to promise.

- "Plan once, then execute." Plans re-baseline when approved changes land; monitoring loops back.

Find the Mistake. A plan says: "Coding 4 PM; so 4 PM ÷ 4 devs = 1 month; budget = 4 PM × rate; critical path = the hardest module; we're 90% done." Correct each error. (Answers: add non-coding work via 100% rule; duration ≠ effort/staff; budget adds non-labor + contingency; critical path = longest chain not hardest; track deliverables not % feeling.)

## Academic Perspective

Definitions/formulas to reproduce: WBS + 100% rule; effort vs duration; FP (UFP, VAF=0.65+0.01ΣFi, FP=UFP×VAF); Basic COCOMO three modes (coefficients and exponents); Intermediate EAF; CPM forward/backward pass + slack; PERT te=(a+4m+b)/6, var=((b−a)/6)²; critical path = longest zero-slack path.

High-frequency numericals: FP from a count table; Basic COCOMO effort/duration/staff; CPM network (draw, forward/backward, critical path, slack); PERT expected time + variance (+ probability with a given Z-table). Always state assumptions, units, and mode; examiners award method marks.

High-frequency theory: "Explain COCOMO modes"; "Differentiate LOC and FP"; "Explain CPM and PERT with a network"; "Explain WBS and its role"; "Effort vs duration vs cost."

Traps that separate grades: super-linear exponent meaning; COCOMO 81 vs II (cite which); FP language-independence; critical path ≠ important tasks; slack usable for leveling; PERT independence assumption; estimate ≠ commitment; 100% rule includes non-coding work.

Industry perspective: real teams estimate with story points + velocity (Chapter 17), reference-class forecasting, and three-point ranges; COCOMO/FP appear in formal/regulated contexts and early business cases. The discipline — decompose, triangulate, state assumptions, track actuals, calibrate — is universal; the specific model is a tool, not a religion.

## Practical Application

Exercise (Apply). For a campus system with a small SRS (≥ 8 features): build a WBS (≥ 8 work packages incl. test/deploy); count FP (state complexity assumptions) and compute effort at a stated productivity; estimate LOC by analogy and run Basic COCOMO (state mode); triangulate into a range; build a 6–8 activity network, run CPM (critical path + slack), draw a Gantt; add PERT three-point estimates on the critical path and compute P(deadline); level one resource conflict using slack; produce a cost estimate + 10% budget.

### Laboratory Exercise 7 — Effort Estimation and Project Scheduling

- Objective: Produce an estimate + schedule package — portfolio items 6, 7, 8 (WBS, COCOMO, Gantt/PERT).

- Background theory: §7.2–7.9; the SRS from Lab 6.

- Required tools: Spreadsheet; calculator; diagram tool or paper. No coding.

- Procedure: (1) WBS with 100% rule. (2) FP count table → UFP → VAF → FP → effort. (3) LOC analogy → Basic COCOMO (E, D, staff). (4) Triangulate; state assumptions. (5) Activity network → CPM table (ES/EF/LS/LF/slack) → critical path. (6) Gantt with milestones. (7) PERT on critical path → te, variance, P(deadline). (8) Resource leveling of one conflict. (9) Cost + contingency budget.

- Expected output: 5–7 page plan: WBS, FP/COCOMO workings, CPM table, Gantt, PERT probability, resource plan, budget.

- Sample reference output (excerpt): FP=148, VAF=1.00, E=5.92 PM @25 FP/PM. COCOMO organic 3 KLOC: E=7.6 PM, D=5.4 mo. Range 6–8 PM; adopt 6 PM, log risk. Critical path A-B-C-E-G-H-I=10 wk; D slack 3. P(≤10 wk)≈32% → recommend 1 wk buffer.

- Viva questions: Why triangulate? Why is the exponent >1? What does slack let you do? Why does PERT give a probability, not a date? Why is effort÷staff only a lower bound?

- Assessment criteria (10): WBS completeness (2), FP/COCOMO correctness with assumptions (3), CPM/critical path (2), Gantt+PERT (2), resource/budget (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define a WBS and state the 100% rule.

- Write the Basic COCOMO organic effort and duration formulas.

- Define slack. What is the critical path?

- Write the PERT expected-time and variance formulas.

- Distinguish effort from duration in one sentence.

- What does VAF stand for and what is its formula?

- Why is LOC a poor early-stage size estimate?

### Short Answer (4–5 marks)

- Explain the four distinctions (effort/duration, cost/effort, size/complexity, estimate/actual).

- Explain the five FP components and the UFP→FP→effort chain.

- Explain CPM forward/backward pass with a 4-activity example.

- Why does adding staff to a late project make it later?

- Explain resource leveling vs smoothing with slack.

- Why triangulate estimates? Give the LibMS FP/COCOMO/UCP spread.

### Long Answer (10–15 marks)

- Explain Basic and Intermediate COCOMO with formulas, modes, and a worked numerical; explain Detailed and COCOMO II conceptually.

- Explain Function Point Analysis in full with a count table and a complete numerical (UFP, VAF, FP, effort, cost).

- Explain CPM and PERT; for a given network compute the critical path, slack, and the probability of meeting a deadline.

- Describe the complete planning process from SRS to baseline plan, with WBS, estimation, scheduling, resources, and budget.

### Comparison Questions

- LOC vs FP vs UCP.

- CPM vs PERT.

- Gantt vs network diagram.

### Application-Based Questions

- A manager promises 8 PM ÷ 4 devs = 2 months. Critique using effort/duration and Brooks's Law; propose a defensible schedule approach.

- PERT gives P(10 weeks) = 32%. List three legitimate responses and their trade-offs.

- A resource is double-booked in week 4; one task has 3 weeks slack. Show the leveling fix and its effect on the critical path.

### MCQs (with answers and explanations)

- Effort is measured in: (a) calendar weeks (b) person-months (c) rupees (d) LOC.

- The critical path is: (a) the hardest tasks (b) the longest zero-slack chain (c) the shortest path (d) the most staffed path.

- Slack = (a) EF − ES (b) LS − ES (c) duration − effort (d) LF − ES.

- FP is: (a) language-dependent (b) language-independent functional size (c) code volume (d) a schedule tool.

- VAF = (a) 0.65 + 0.01ΣFi (b) 0.65 × ΣFi (c) UFP × FP (d) 1.4 − 0.03ΣEi.

- Basic COCOMO organic effort: (a) 2.4×KLOC^1.05 (b) 3.6×KLOC^1.20 (c) 2.5×E^0.38 (d) 3.0×KLOC^1.12.

- PERT te = (a) (a+m+b)/3 (b) (a+4m+b)/6 (c) (a+6m+b)/8 (d) (b−a)/6.

- The 100% rule applies to: (a) test coverage (b) WBS scope (c) code review (d) budget.

- Adding staff to a late project: (a) always speeds it up (b) makes it later (Brooks) (c) has no effect (d) reduces effort.

- P(T≤deadline) in PERT uses: (a) Z=(D−te)/σ and the normal table (b) slack (c) EAF (d) VAF.

Answer key: 1-b (§7.3). 2-b (§7.6). 3-b (§7.6). 4-b (§7.4). 5-a (§7.4). 6-a (§7.5). 7-b (§7.6). 8-b (§7.2). 9-b (§7.3). 10-a (§7.6).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- Explain COCOMO in detail. Estimate effort and duration for a 10 KLOC organic project. (12)

- Explain Function Point Analysis. Compute FP for: EI=8, EO=5, EQ=6, ILF=4, EIF=2 (all average), ΣFi=40. (12)

- For a given activity network, draw the diagram, compute ES/EF/LS/LF/slack, identify the critical path and project duration. (12)

- Explain PERT. Given a=4, m=6, b=14 for an activity, compute te and variance. (6)

(Exam Q2 key: UFP = 8×4+5×5+6×4+4×10+2×7 = 32+25+24+40+14 = 135; VAF = 0.65+0.40 = 1.05; FP = 141.75. Exam Q1 key: E=2.4×10^1.05=2.4×11.22=26.93 PM; D=2.5×26.93^0.38≈2.5×3.49≈8.7 months. Exam Q4 key: te=7, var≈2.78.)

## Numerical Exercises

Exercise 1 (FP). EI=6, EO=3, EQ=4, ILF=3, EIF=1 (all average); ΣFi=30; productivity 20 FP/PM. Compute UFP, VAF, FP, effort.

- Hint 1: Weights 4,5,4,10,7.

- Hint 2: UFP=24+15+16+30+7; VAF=0.65+0.30.

- Hint 3: FP=UFP×VAF; effort=FP/20.

- Final solution: UFP=92; VAF=0.95; FP=87.4; effort=4.37 PM. Assumptions stated (average complexity, ΣFi, productivity).

Exercise 2 (COCOMO). Semi-detached, 12 KLOC. Compute E, D, average staff.

- Hint 1: E=3.0×KLOC^1.12; D=2.5×E^0.35.

- Hint 2: 12^1.12≈16.17.

- Hint 3: E≈48.5; then D; staff=E/D.

- Final solution: E=3.0×16.169≈48.5 PM; D=2.5×48.5^0.35≈9.7 months; staff≈5.0. Mode and coefficients stated.

Exercise 3 (CPM). A(2)→{B(3),C(4)}; D(2) after B; E(3) after C and D. Find duration, critical path, slack of C.

- Hint 1: Forward pass; E starts at max(EF_C, EF_D).

- Hint 2: EF: A2, B5, C6, D7, E10.

- Hint 3: Backward pass; slack=LS−ES.

- Final solution: Duration 10; critical path A-B-D-E (2+3+2+3); C has slack 1.

Exercise 4 (PERT). Activity a=4, m=6, b=14: compute te, var. A critical path has te-sum 15 and variance-sum 4.222; compute P(T≤17).

- Hint 1: te=(4+24+14)/6; var=((14−4)/6)².

- Hint 2: σ=√4.222≈2.055.

- Hint 3: Z=(17−15)/2.055≈0.97; Φ≈0.835.

- Final solution: te=7, var≈2.78; σ≈2.055; Z≈0.97; P≈83.5%. Normal approximation; independence assumed.

## Diagram-Based Exercises

- Design This: Draw the LibMS WBS to work-package level; mark which packages beginners usually forget.

- Design This: Draw the LibMS AON network; highlight the critical path in one color and slack activities in another.

- Find the Mistake: A Gantt shows testing starting before any build task finishes, with no dependency. Correct the logic and explain the FS rule violated.

- Interpret: In the CPM table, D has slack 3 and F has slack 1. If D slips 4 weeks, what happens to the project date and the critical path?

## Case Study

### LibMS — Chapter 7 Installment: The Plan Decision Memo

The triangulation. FP says 5.9 PM; Basic COCOMO says 7.6 PM; UCP says 7.65 PM. The team does not average blindly: FP's productivity assumption reflects modern reuse; COCOMO 81 is calibrated on older projects and likely overestimates this reuse-heavy student app. They adopt 6 PM planning effort (charter-consistent), record the 7.6–7.7 PM figures as an estimation risk, and commit to calibrate after increment 1 using actual hours logged.

The schedule risk. CPM gives a clean 10-week critical path (A-B-C-E-G-H-I). But PERT says expected 10.4 weeks and only ~32% probability of hitting 10 weeks — the zero-buffer plan accepted in Chapter 6 is quantitatively fragile. The memo presents three options to the sponsor: (a) accept the ~32% risk with weekly tracking and a pre-agreed scope-trim trigger; (b) add one week of buffer (≈75% probability) — but the semester boundary is hard; (c) trim a Should item (e.g., simplify reservation notifications) to shorten the critical path. The sponsor chooses (a) with an explicit trigger: if M4 (core integrated, week 5) slips, the reservation scope is trimmed via CR.

Resource and budget. S2's week-3/4 double-booking is resolved by shifting D into its 3-week slack (weeks 6–7), critical path unchanged. Budget ₹4.4 lakh (incl. 10% contingency) sits under the ₹4.5 lakh ceiling — but the estimation risk (7.6 PM) would breach it, so the risk is logged with the trigger.

The baseline. The plan is baselined alongside the SRS; monitoring tracks milestones + effort hours weekly; the two risks (estimation, schedule) flow directly into Chapter 8's risk register. The plan is honest: it states its assumptions, its range, its probability, and its triggers — which is exactly what makes it manageable.

Improve the Design. The memo's trigger watches M4 slip but not effort burn. Add one effort-based early-warning signal (hint: cumulative hours vs planned by week 4) and state the threshold that would fire the scope-trim CR before M4 is visibly late.

## Interview Questions

- "Effort vs duration vs cost?" — Work (PM) vs calendar time vs money; duration ≠ effort/staff (Brooks); cost = effort×rate + non-labor.

- "How do you estimate a new project?" — WBS → size (FP/LOC/UCP) → effort (COCOMO/productivity), triangulate → schedule (CPM/PERT) → resources → budget; state assumptions; calibrate with actuals.

- "What is the critical path and why does it matter?" — Longest zero-slack chain; sets duration; any slip there slips the project; slack elsewhere absorbs delay/levels resources.

- "LOC vs FP?" — Code volume (language-dependent, late) vs functional size (language-independent, estimable from SRS).

- "Explain COCOMO." — Size-based effort/duration, three modes, super-linear exponent; Intermediate adds EAF; COCOMO II modernizes; calibrate, don't trust blindly.

- "How do you handle schedule uncertainty?" — PERT three-point → expected date + variance + probability; present options (buffer/trim/accept) with trade-offs; track and re-baseline.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you build a WBS satisfying the 100% rule? (§7.2)

- Can you state all four distinctions with the trap in each? (§7.3)

- Can you compute FP from a count table and derive effort? (Numerical 1)

- Can you run Basic COCOMO (E, D, staff) and explain the exponent? (Numerical 2)

- Can you run a CPM forward/backward pass and find the critical path + slack? (Numerical 4)

- Can you compute PERT te, variance, and a deadline probability? (Numerical 5)

- Can you level a resource conflict using slack without moving the critical path? (§7.8, Practical)

- Can you explain why LibMS's 10-week plan is a ~32% probability and what to do about it? (Case Study)

## Connection With Previous and Next Chapters

Chapter 6 gave the specification; this chapter gave the plan — WBS, triangulated estimates, the critical path, the Gantt, the PERT probability, the resource plan, and the budget. Two honest risks emerged (effort estimation spread; ~32% schedule probability) and were logged with triggers. A plan, however, is only as good as its execution and control: teams must be organized, progress tracked, deviations corrected, and risks actively managed. Chapter 8 — Software Project Management, Risk and Metrics — takes the baseline plan and the logged risks and builds the management machinery: team structures, monitoring and control, the risk register with exposure analysis, and the metrics (productivity, defect density, earned value) that tell you whether the project is actually healthy.

## Learning Objectives (recorded)

- Explain software project planning and produce a Work Breakdown Structure (WBS) with work packages and dependencies.
- Sharply distinguish effort vs duration, cost vs effort, size vs complexity, and estimate vs actual measurement.
- Estimate software size using Lines of Code (LOC), Function Point Analysis (FP), and Use Case Points (UCP).
- Estimate effort and duration using Basic and Intermediate COCOMO, and explain Detailed COCOMO and COCOMO II conceptually.
- Build a network diagram, run the Critical Path Method (CPM) (forward/backward pass, slack, critical path), and draw a Gantt chart.
- Apply PERT three-point estimation and compute schedule probability.
- Allocate and level resources, build a cost estimate and budget, and set up monitoring against a baseline plan.

## Key Takeaways (recorded)

- Planning turns the baselined SRS into a defensible, tracked model of the work. The WBS decomposes 100% of scope (including the non-coding work beginners omit) into work packages with dependencies. Size is estimated language-independently (FP from the SRS, UCP from use cases) or as code volume (LOC, by analogy); effort and duration follow from COCOMO (Basic modes, Intermediate EAF, Detailed/II conceptually) and productivity rates — triangulated into a range, never trusted from one method. The four distinctions (effort/duration, cost/effort, size/complexity, estimate/actual) prevent the classic errors. CPM computes the critical path and slack from the network; PERT adds three-point uncertainty and a deadline probability; the Gantt communicates the calendar. Resources are leveled using slack; cost plus contingency becomes the budget within the ceiling. The plan is baselined and monitored by milestones and effort, not by "90% done" feelings. For LibMS: FP≈5.9, COCOMO≈7.6, UCP≈7.65 PM → adopt 6 PM with logged risk; critical path 10 weeks but only ~32% PERT probability of meeting it → an explicit trigger and mitigation. The honest plan, with its assumptions and risks stated, is the input to Chapter 8's management and risk control.
- Decompose 100% of scope (WBS); the forgotten non-coding work is the 90% syndrome.
- Keep effort, duration, cost, and size separate; duration ≠ effort/staff (Brooks's Law).
- Estimate size early with FP/UCP (from the SRS); LOC is language-dependent and late.
- COCOMO: super-linear effort, three modes, Intermediate EAF; triangulate and calibrate, never trust one method.
- CPM: forward/backward pass → critical path (longest zero-slack chain) + slack; slack enables leveling.
- PERT: te=(a+4m+b)/6, var=((b−a)/6)²; project variance sums along the critical path; probability via Z.
- A 10-week CPM date can be a 32% PERT probability — quantify schedule risk before committing.
- Level resources with slack; budget = estimate + contingency; check the ceiling.
- An estimate is a range with assumptions; the budget/plan is the commitment; track actuals to calibrate.

## Self-Assessment (recorded)

- 1 Software Project Management and Planning
- 2 Work Breakdown Structure, Tasks, and Dependencies
- 3 The Four Distinctions (Examination-Critical)
- 4 Size Estimation: LOC, Function Points, Use Case Points
- 5 COCOMO: The Constructive Cost Model
- 6 Scheduling: Networks, CPM, and PERT
- 7 Gantt Chart, Milestones, Deliverables
- 8 Resource Allocation and Scheduling
- 9 Cost Estimation and Budget
- 10 Monitoring and Control (Setup)

