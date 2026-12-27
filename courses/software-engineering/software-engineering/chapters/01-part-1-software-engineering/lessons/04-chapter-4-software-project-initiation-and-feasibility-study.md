---
lesson_id: SOFTWARE-ENGINEERING-CH01-L04
title: "Chapter 4 — Software Project Initiation and Feasibility Study"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 50
order: 4
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-4-software-project-initiation-and-feasibility-study"
---

**Summary.** Chapter 4 — Software Project Initiation and Feasibility Study
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain project initiation and produce its core artifacts: problem statement, stakeholder list, objectives, scope and boundaries, constraints, and assumptions.
- Distinguish scope creep from controlled change, and explain how boundaries prevent it.
- Define a feasibility study, state its purpose, and evaluate all six dimensions: technical, economic, operational, legal, schedule, and organizational.
- Perform a cost-benefit analysis: classify development and operational costs, and direct/indirect, tangible/intangible benefits.
- Compute and interpret payback period, ROI, and (as an extension) NPV, stating every assumption.
- Structure a feasibility report, write a project proposal, and explain the approval decision — including why "no-go" is an engineering success.
- Sharply distinguish feasibility analysis from requirements analysis.

---

# Chapter 4 — Software Project Initiation and Feasibility Study

Continuity note: Chapter 3 chose how LibMS will be built — an iterative-incremental, UP-lite arrangement — and Chapter 2's milestone M1 said "feasibility approved, week 2." But every model's early stages assume something we have not yet proven: that this project deserves to exist. This chapter performs the lifecycle's first gated decision properly: understanding the problem, defining scope, and testing whether the project is viable and worthwhile before serious investment begins.

## Why This Chapter Matters

The most expensive software failure is not a crashed program — it is a working system that should never have been built: unaffordable to operate, unusable in its real environment, illegal in its data handling, or redundant with something cheaper. Feasibility analysis is the cheapest defect-removal tool in the entire lifecycle: it removes the defect "wrong project" before any design, code, or test exists. Every later chapter assumes this gate was passed honestly; Chapter 7's estimates refine this chapter's rough numbers, and Chapter 5's requirements elaborate this chapter's scope.

## Prerequisites

Chapter 1: lifecycle mental model, cost-of-change escalation, "once it runs we're done" myth. Chapter 2: artifact chain, milestones, baselines, exit criteria. Chapter 3: model selection, and LibMS's chosen arrangement. Arithmetic only; no programming needed.

## Start With a Real-World Problem

### The Beautiful System Nobody Used

A university department spends six months building a room-booking system. The code is clean. The interface is polished. The demo is flawless. And the system is never used:

- Midway through development, the university procured a campus-wide ERP that already includes room booking. The custom system is redundant — nobody had checked the procurement pipeline.

- The system needs a server, backups, and patching. No unit ever agreed to own these tasks. The department's one IT technician is already overloaded.

- Booking rules require the registrar's approval workflow — a stakeholder nobody interviewed. The system's workflow contradicts university policy.

- Total spent: roughly ₹6 lakh of effort and equipment. Total value delivered: zero.

Notice the failure category: this team could answer "can we build it?" with a confident yes — and did. Nobody answered "should we build it, will it survive here, and is it the best use of this money?"

Identify the Problem. Classify each bullet: which is an economic failure, an organizational/operational failure, a stakeholder failure? None is a programming failure. What single early document could have exposed all three?

Predict. Suppose the team had spent two weeks on a structured study before coding, and the study concluded "do not build — configure the ERP module instead." Would those two weeks be wasted? Keep your answer; we will return to it in §4.7.

## Intuition

### Planning a College Fest, Properly

Before committing to a college fest, a sensible organizer checks:

- Can we actually stage it? Sound system, stage, power available? → technical

- Can we afford it, and will sponsorship/ticket revenue justify it? → economic

- Will students actually attend, and can our volunteers run it on the day? → operational

- Does the administration permit it; are there noise, safety, and contract rules? → legal

- Does the date fit before exams and after monsoon? → schedule

- Do we have enough committed volunteers, and does the student council support it? → organizational

If any check fails badly, the fest is reshaped or cancelled before money is spent — and that cancellation is a success of planning, not a failure of ambition. A feasibility study is exactly this discipline applied to software: a structured, evidence-based check across all dimensions of viability, performed while changing course is still cheap. The organizer who skips the checks and books the stage anyway is the department from our opening story.

## Core Concept

### 4.1 Project Initiation: From Idea to Authorized Project

The problem first. Ideas are cheap; commitments are expensive. An organization hears complaints ("the library queue is terrible"), sees opportunities ("an app could..."), and faces pressure to "start something." Jumping from idea to code repeats Chapter 1's weekend disaster at organizational scale.

Definition. Project initiation is the set of activities that transforms a raw idea or complaint into a defined, justified, and authorized project: understand the problem, identify stakeholders, define objectives and scope, record constraints and assumptions, evaluate feasibility, and obtain a sponsor's decision.

Initiation's outputs (the artifacts this chapter teaches you to produce):

| Artifact | Answers |
| --- | --- |
| Problem statement | What pain exists, for whom, with what impact? |
| Stakeholder list | Who affects or is affected by the system? |
| Objectives and scope | What outcomes, what is included, what is excluded? |
| Constraints and assumptions | What limits bind us; what are we betting is true? |
| Feasibility report | Is it viable and worthwhile, compared to alternatives? |
| Project proposal + charter | What we ask approval for; what authorization grants |

Initiation corresponds to the first boxes of Chapter 1's lifecycle and to UP's inception phase (Chapter 3). Its exit gate is the sponsor's go / no-go decision — LibMS milestone M1.

### 4.2 Understanding the Problem and Writing a Problem Statement

Symptoms are not problems. "The queue is long" is a symptom. Dig to the cause: records are manual, searches are slow, fine computation is error-prone, and no shared register exists across counters. A solution aimed at a symptom (a faster counter PC!) misses the disease. A simple technique is asking "why?" repeatedly until the cause is actionable — used lightly, not mechanically.

A good problem statement contains four elements and no solution:

- 1. Affected parties:  who suffers (librarian, counter staff, 4,000 members)

- 2. Current situation: what is happening (manual registers, no shared record)

- 3. Impact:            measurable harm (long queues, lost books, wrong fines,

- no overdue visibility)

- 4. Desired outcome:   what "solved" looks like (fast, reliable, shared records)

- -- stated as outcomes, NOT as "we need an Android app"

The classic defect: a problem statement that prescribes the solution ("The library needs a web app in Python"). This smuggles a decision past the feasibility gate — maybe buying a package, or configuring an existing system, solves the problem better (§4.11's options analysis). State the problem; let feasibility choose the solution.

Think About It. Rewrite this statement as a proper problem statement: "We need a biometric attendance app." What is the underlying pain? Who suffers? What measurable impact? What outcome — without naming any technology?

### 4.3 Identifying Stakeholders

Definition. A stakeholder is any person, group, or organization that affects, is affected by, or has a legitimate interest in the system or its outcomes. Three roles beginners blur:

- Customer — commissions and accepts the system (the librarian/college).

- User — operates it (counter staff; members searching the catalogue).

- Sponsor — authorizes funding and resolves escalations (college administration).

They can be different people; requirements and approval flow from different directions because of this.

LibMS stakeholder map (first pass at initiation):

| Stakeholder | Role | Interest / stakes |
| --- | --- | --- |
| Librarian | Customer, domain owner | Rules authority (fines, waivers), accurate records |
| Counter staff (2-3) | Primary users | Fast transactions under queue pressure; minimal training |
| Students and faculty (4,000) | Members, indirect users | Search, own loans/dues visibility; personal-data privacy |
| College administration | Sponsor | Affordability, asset accountability, approval authority |
| IT support cell | Maintainer | Server, backups, patching ownership |
| Future student dev teams | Maintainers | Documentation, handover, safe changeability |
| Accounts office | Secondary stakeholder | Fine collection reconciliation |
| Examination office | Secondary stakeholder | No-dues clearance before exams |

Why identification must happen now: every missed stakeholder becomes a missed requirement, discovered later at Chapter 1's escalating prices. The opening story's registrar was a missed stakeholder; the room-booking workflow failure was pre-paid on day one. Note the two maintainer rows — the stakeholders most often forgotten, and the ones LibMS's yearly-handover reality makes existential.

### 4.4 Objectives, Scope, Boundaries — and Scope Creep

Objectives are measurable outcomes the project must achieve — testable statements, not aspirations ("modernize the library" is not an objective). LibMS objectives (consistent with Chapter 1's success criteria):

- O1: Routine issue/return transaction under 30 seconds at 2+ counters,

- with zero lost transactions during the pilot week.

- O2: Catalogue search returns in about 1 second for 15,000 titles.

- O3: Fines computed exactly per rulebook (Rs 1/day after 7-day grace,

- holidays excluded, capped at book price).

- O4: Overdue report produced by the librarian in under 1 minute.

- O5: A new student team can complete a rule change safely within one week

- of handover, using documentation alone.

Scope is the agreed set of functions, deliverables, and work the project includes. Boundaries make scope enforceable by stating explicit exclusions and interfaces to the outside world:

| In scope (v1) | Out of scope (v1) | External interface |
| --- | --- | --- |
| Catalogue and member management | Online fine payment | Member records imported from college ERP (file export) |
| Issue / return / reservations | SMS/email gateway integration | Barcode scanner hardware at counters |
| Fines per rulebook; waivers by role | Mobile app | Future payment gateway (stub only) |
| Overdue notices; reports | Inter-college union catalogue | College server backup facility |
| Role-based access; backup/restore | RFID tagging | — |

- OUTSIDE THE BOUNDARY

- [College ERP] --member file-->  +----------------------+

- [Barcode scanner] --scans-->    |        LibMS v1      |

- [Payment gateway] (future stub) |  catalogue, issues,  |

- |  fines, reservations,|

- [SMS gateway] (excluded v1)     |  reports, access,    |

- |  backup/restore      |

- +----------------------+

Reading the boundary diagram: the box is the agreed scope; arrows crossing it are the only couplings to external systems, each with a defined format. Anything not inside the box and not on an arrow is out — by default, not by argument. If exclusions are not written, every stakeholder assumes their favorite feature is "obviously included."

Scope creep is the uncontrolled growth of scope after agreement — small "while you're at it" additions that bypass any change decision. Its damage is mechanical: each addition consumes budgeted effort, so either the deadline slips or quality is silently sacrificed (testing is usually the victim). Controlled change is not creep: a logged, impact-assessed, sponsor-approved change to the baseline is legitimate engineering (change control formalized in Chapters 6 and 13). The defense is a baselined scope statement plus a rule: nothing enters the box without a decision.

### 4.5 Constraints and Assumptions

| Concept | Definition | LibMS examples |
| --- | --- | --- |
| Constraint | An imposed limit the project must obey; not negotiable by the team | 10-week semester window; budget ceiling Rs 4.5 lakh one-time; 3 student developers; must run on existing college server; open-source stack only (no license budget); college data policy |
| Assumption | Something believed true without proof, on which the plan depends | Librarian available every Friday; ERP can export member records; scanners work with chosen stack; the 3 students stay through the semester; power/network adequate at counters |

Two engineering rules:

- Every assumption is a risk in disguise. "ERP can export member records" — if false, migration collapses. So each assumption gets a validation action and an owner ("IT cell to confirm export format by week 2"). Unvalidated assumptions become Chapter 8's risk register entries. This is the initiation-to-risk-management bridge.

- Constraints vs requirements: a constraint limits the solution space ("must use open-source"); a requirement states what the system must do or how well ("search in 1 s"). Some non-functional requirements are phrased as constraints; the exam-safe distinction is imposed limit vs needed capability/quality (Chapter 5 formalizes requirement types).

Analyze This. For each LibMS assumption in the table, write the consequence if it fails and one cheap validation action performable in week 1. You have just drafted your first risk list — keep it for Chapter 8.

### 4.6 Initial Project Planning

Initiation includes a rough plan — enough to justify the decision, not to run the project:

- Order-of-magnitude effort/cost estimate: LibMS ≈ 6–7 person-months of effective effort (3 students over 10 weeks alongside studies). This is a rough figure; formal estimation (LOC, function points, COCOMO) is Chapter 7. Early estimates are legitimately wide; precision grows as knowledge grows — treating an initiation estimate as a commitment is a management error, not an engineering one.

- Milestone sketch: exactly Chapter 2's M1–M7 (feasibility wk 2, SRS wk 3, design wk 4, core integrated wk 5, tests pass wk 8, pilot wk 9, rollout + handover wk 10).

- Resource sketch: 3 developers, librarian's Friday time, one server, two counters' hardware.

- Top risks: the assumption-failures from §4.5 plus concurrency/data integrity (Chapter 3's dominant risk).

The detailed plan — task network, Gantt, PERT, critical path, resource leveling — comes after the SRS, in Chapter 7. Initiation planning answers "is this roughly sensible?"; Chapter 7 answers "exactly who does what, when?"

### 4.7 What Is a Feasibility Study?

Simple explanation. A structured, evidence-based check of whether a proposed project can be built, will be used and supported, is allowed, fits the time available, and is worth its cost — compared with the alternatives, including doing nothing.

Formal definition. A feasibility study is an early-lifecycle evaluation of a proposed system's viability across technical, economic, operational, legal, schedule, and organizational dimensions, producing a documented recommendation to proceed, reshape, or stop.

Purpose — four distinct jobs:

- Go / no-go / reshape before major investment (the cheapest possible "defect removal").

- Choose among options — do nothing, buy, build, subscribe — not merely bless the favorite.

- Expose risks and assumptions while they are cheap to test (§4.5).

- Justify the investment to the sponsor with honest numbers (§4.9–4.10).

Feasibility is not requirements analysis — the confusion your syllabus explicitly warns about:

| Dimension | Feasibility study | Requirements analysis |
| --- | --- | --- |
| Question | Should we build it, and can we, roughly? | Exactly what must it do, and how well? |
| Timing | Before commitment (and revisited after requirements) | After the go decision |
| Depth | Broad, approximate, option-level | Deep, precise, testable, per-requirement |
| Output | Feasibility report + recommendation | Baselined SRS |
| Failure if skipped | Wrong project built beautifully | Right project built wrongly |

Feasibility is iterative, not one-shot (Chapter 2's ordering note): a rough study gates the project; once requirements make costs clearer, the economics are re-checked. A project that was feasible at initiation can honestly be stopped at re-check — sunk cost is not a reason to continue (see Common Beginner Mistakes).

Back to the opening Predict: two weeks of study that ends in "configure the ERP instead" saved roughly ₹6 lakh. The study was the engineering success.

### 4.8 The Six Feasibility Dimensions

A common mnemonic is TELOS — Technical, Economic, Legal, Operational, Schedule. Our syllabus adds Organizational explicitly (some texts fold it into operational; state your convention in exams). For each dimension: the question, what to examine, and the LibMS verdict preview.

1. Technical feasibility — "Can we build it with available technology and skills?" Examine: team competence vs required stack; maturity of the technology; achievable performance/scale; integration with existing systems; hardware availability. LibMS: a web stack the students know; a standard relational database handles 15,000 titles trivially; barcode scanners are commodity; the genuine technical risk is concurrent transactions and recovery — addressed by Chapter 3's early week-5 proof. Verdict: feasible, with one named risk to retire early.

2. Economic feasibility — "Do the benefits justify the costs?" Examine: total development + operational cost vs quantified benefits; payback, ROI (§4.9–4.10); affordability within the budget ceiling. LibMS: worked fully in the Numerical Example — payback ≈ 2 years, 5-year ROI ≈ 82%. Verdict: feasible.

3. Operational feasibility — "Will it actually be used and supported in the real environment?" Examine: workflow fit at real counters; user skills and training; acceptance and resistance; day-2 realities (backups, power cuts, queue pressure). Projects die here more often than in code. LibMS: non-technical staff → usability priority, training session, week-9 pilot at one counter before rollout; backup to college server with a recovery test. Verdict: feasible conditional on pilot and training.

4. Legal feasibility — "Is it allowed, and does it meet obligations?" Examine: data protection and privacy (student personal data: consent, access control, retention); software licenses of reused components (open-source obligations); contracts; institutional policy; accessibility obligations where applicable. LibMS: role-based access to member data; retention rule agreed with administration; open-source license review (formalized in Chapters 13 and 18). Verdict: feasible with a privacy review condition.

5. Schedule feasibility — "Can it be done in the required window?" Examine: hard deadlines vs realistic effort; dependency timing (hardware procurement, ERP export availability); consequences of slipping. LibMS: 10 weeks is tight but the two-increment plan (Chapter 3) fits; slipping past semester end means an unmaintained half-system — hence the pilot is non-negotiable inside the window. Verdict: feasible, tight; scope exclusions (§4.4) are the schedule's protection.

6. Organizational feasibility — "Does it fit the organization's structure, ownership, and strategy?" Examine: who owns the system after delivery; support staffing; alignment with institutional plans (the opening story's ERP collision!); management support; process fit. LibMS: the yearly student-team handover demands a named owner — IT cell for operations + a faculty coordinator for continuity; and a check that no campus ERP rollout will replace the library module mid-project. Verdict: feasible conditional on named ownership.

How dimensions interact: a project can pass five dimensions and die on one. The room-booking system was technically excellent and organizationally dead. The report must therefore give a verdict per dimension, not one blended optimism score.

### 4.9 Cost-Benefit Analysis: Costs and Benefits, Honestly Classified

Costs — two families, and beginners forget the second:

| Cost family | Items | LibMS (rough, initiation-grade) |
| --- | --- | --- |
| Development (one-time) | Effort × rate; hardware; licenses; data migration; training | Effort 6 PM × Rs 50,000 = Rs 3,00,000; hardware Rs 50,000; licenses Rs 0 (open source); migration Rs 30,000; training Rs 20,000 → Rs 4,00,000 |
| Operational (recurring, per year) | Hosting/power; maintenance effort; support; upgrades | Server/backup consumables Rs 10,000; maintenance effort Rs 40,000; support Rs 10,000 → Rs 60,000/yr |

Two honesty rules. First, student effort is not free: even when contributed for academic credit, value it at a market rate so build-vs-buy comparisons are truthful (an economic analysis that counts only cash spent will always prefer building — a rigged comparison). Second, operational cost is where projects hide their true price — Chapter 1's "maintenance dominates lifetime cost" starts here.

Benefits — two independent axes:

| Axis | Meaning | LibMS examples |
| --- | --- | --- |
| Tangible | Quantifiable in money with defensible arithmetic | Staff time saved; fewer lost books; recovered fine dues; paper/register savings |
| Intangible | Real but not honestly priceable | Better service reputation; staff morale; member trust; better decision data |
| Direct | Arises immediately from the system's function | Faster issue/return (staff hours) |
| Indirect | Arises downstream of the direct effect | Staff freed for catalogue curation → better collection quality |

Quantifying a tangible benefit — show the arithmetic, state the assumptions:

- Staff time saved (LibMS):

- 3 staff x 2 hours/day x 250 working days x Rs 150/hour = Rs 2,25,000/year

- Assumption: 2 h/day is the measured/estimated manual overhead

- (searching registers, computing fines, writing overdue notices).

- Validate by timing current workflows in week 1 -- do not guess silently.

The intangibles rule: list intangible benefits honestly as intangible. Do not invent rupee values to inflate the case ("improved image = Rs 5,00,000" is fiction). If the numbers alone are marginal, intangibles and strategy may still justify the project — but the sponsor must see which part of the case is arithmetic and which is judgment.

### 4.10 Economic Metrics Fundamentals: Payback, ROI, and NPV (Extension)

Three standard tools; formulas in plain form, variants flagged:

- Payback period = Initial investment / Net annual cash inflow

- (valid when the net inflow is roughly uniform each year;

- otherwise accumulate year by year until the total turns positive)

- ROI (%) over a stated horizon =

- (Total benefits - Total costs) / Total costs x 100

- Variant: some texts use Benefit-Cost Ratio = Total benefits / Total costs.

- Always state which formula and which horizon you used.

- NPV (Net Present Value, extension) =

- sum over t = 0..n of  CF_t / (1 + r)^t

- CF_0 = -Initial investment; CF_t = net inflow in year t;

- r = discount rate (the institution's time-value-of-money rate)

- NPV > 0: the project earns more than the discount rate -> worth it.

Why NPV exists (concept only): rupees next year are worth less than rupees today (they could earn interest; they carry risk). NPV discounts future net inflows to today's value. Payback and ROI ignore this; for short horizons and classroom projects that simplification is acceptable — say so. Full 5-year worked numbers appear in the Numerical Example; all three metrics there use the same cost/benefit tables, so you can see how the lenses differ.

### 4.11 Feasibility Report, Proposal, and Approval

Always evaluate options, never just the favorite:

| Option | Meaning | When it wins |
| --- | --- | --- |
| Do nothing | Keep current process; quantify its ongoing cost | Change cost exceeds the pain's cost |
| Buy / configure (COTS) | License or adopt an existing package | Commodity problem; vendor fit is good |
| Build custom | Develop in-house | Genuine fit gap; control matters; capability exists |
| Subscribe (SaaS) | Provider-operated service | Low upfront budget; provider handles operations |

The feasibility report — the evidence document. Standard structure:

- 1. Problem statement and objectives

- 2. Scope, boundaries, constraints, assumptions

- 3. Options considered (incl. do-nothing and buy)

- 4. Feasibility assessment per dimension (six verdicts + evidence)

- 5. Cost-benefit analysis (tables, assumptions, payback/ROI/NPV)

- 6. Risks and conditions (from failed/weak assumptions)

- 7. Recommendation and rationale

- 8. Rough schedule and milestones

The project proposal — the decision document: a short, honest ask built on the report ("approve Rs 4.0 lakh and 10 weeks to build LibMS, conditional on named maintenance ownership; alternatives and numbers in the attached report"). Report = evidence; proposal = recommendation.

Approval — the sponsor's gate, with four honest outcomes: go, conditional go (proceed once stated conditions are met), reshape (change scope/option and re-study), no-go (stop; archive the analysis as an asset). A "go" produces the project charter: the authorization naming objectives, scope baseline, sponsor, manager, budget, milestones, and conditions — the artifact that lets Chapter 5's requirements work begin legitimately. This is LibMS milestone M1.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Project initiation | Turning an idea into an authorized project | Activities producing problem definition, scope, feasibility, and approval | LibMS weeks 1–2 |
| Stakeholder | Anyone who affects/is affected | Person or group with a legitimate interest in the system or its outcomes | Accounts office (fine reconciliation) |
| Sponsor | Who authorizes and funds | The authority approving budget and resolving escalations | College administration |
| Problem statement | The pain, written precisely | Affected parties + situation + impact + desired outcome, without prescribing a solution | §4.2 template |
| Objective | A measurable target outcome | A testable statement of what success means | "Issue transaction under 30 s" |
| Scope | What the project includes | Agreed functions, deliverables, and work | §4.4 in-scope column |
| Boundary | What it excludes / touches | Explicit exclusions and external interfaces | Payment gateway stub only |
| Scope creep | Uncontrolled scope growth | Additions after baseline that bypass change decisions | "Also add SMS, it's easy" |
| Constraint | An imposed limit | A non-negotiable restriction on the solution or plan | Open-source stack only |
| Assumption | An unproven belief the plan relies on | A statement taken as true pending validation; a risk if false | "ERP can export member records" |
| Feasibility study | The viability check | Structured multi-dimension evaluation producing go/no-go/reshape | This chapter |
| TELOS | The mnemonic | Technical, Economic, Legal, Operational, Schedule (+ Organizational here) | §4.8 |
| Tangible / intangible benefit | Priceable / real-but-not-priceable | Quantifiable in money with defensible arithmetic / genuine value not honestly priceable | Staff hours / member trust |
| Payback period | Time to recover investment | Investment ÷ uniform net annual inflow (or accumulate to positive) | ≈ 2.05 yr for LibMS |
| ROI | Return relative to cost | (Benefits − Costs) ÷ Costs × 100 over a stated horizon | ≈ 82% over 5 yr |
| Project charter | The authorization | Sponsor-issued document granting authority, scope baseline, budget, milestones | Output of M1 |

## Working Principle

The initiation-to-approval procedure, step by step (each step's output feeds the next — Chapter 2's artifact chain at lifecycle scale):

- Understand the problem. Dig past symptoms; write the four-element problem statement. Output: problem statement.

- Identify stakeholders. Users, customer, sponsor, maintainers, secondary parties. Output: stakeholder map.

- Define objectives, scope, boundaries. Measurable outcomes; in/out tables; interface list. Output: scope statement (to be baselined).

- Record constraints and assumptions. Give every assumption a validation action and owner. Output: constraints/assumptions list → seed risk list.

- Generate options. Do nothing, buy/configure, build, subscribe. Output: options shortlist.

- Evaluate each option across the six dimensions. Verdict per dimension, with evidence — not one blended score. Output: feasibility assessment matrix.

- Run the economics. Cost tables (development + operational), benefit tables (tangible quantified with shown arithmetic; intangible listed honestly), payback/ROI/NPV with stated assumptions. Output: cost-benefit analysis.

- Report, propose, decide. Feasibility report → proposal → sponsor's go / conditional / reshape / no-go → charter on go. Output: decision + charter (or archived analysis).

If step 6 kills an option, it exits before step 7's detailed economics — cheap elimination first. If the sponsor reshapes, loop back to step 3 with the new constraints. The procedure is the same at student scale and enterprise scale; only the evidence depth changes.

## Diagram and Visual Explanation

### The Initiation-to-Approval Flow

- flowchart TD

- A[Problem or idea raised] --> B[Understand problem: root cause and affected parties]

- B --> C[Identify stakeholders]

- C --> D[Define objectives, scope, boundaries]

- D --> E[Record constraints and assumptions]

- E --> F[Generate options: do nothing, buy, build, subscribe]

- F --> G[Evaluate options across six feasibility dimensions]

- G --> H[Cost-benefit analysis with documented assumptions]

- H --> I[Feasibility report and project proposal]

- I --> J{Sponsor decision}

- J -->|go| K[Project charter: authorization]

- J -->|conditional go| L[Satisfy conditions]

- L --> K

- J -->|reshape| D

- J -->|no-go| M[Archive analysis and lessons]

- K --> N[Requirements engineering begins]

What it represents. The complete initiation pipeline with its decision gate — the expanded form of Chapter 1's first two lifecycle boxes. Why it is needed. It shows that "approval" is not a signature at the end of a sales pitch; it is the exit of an evidence pipeline with four legitimate outcomes. Components. Nodes B–E build the definition artifacts; F–H build the justification artifacts; I packages them; J is the sponsor's gate; K is the charter that unlocks Chapter 5. Flow. Solid arrows carry artifacts forward; the reshape arrow loops to scope definition (new constraints change the question); the no-go arrow is a real exit, not an error branch. If a component is missing: skip C and you get the opening story's registrar failure; skip F and you build what a cheaper package already does; skip E and assumptions detonate later as "surprises"; skip J's no-go option and the pipeline becomes a rubber stamp. How it helps. A team can point at any node and ask "show me the artifact" — initiation becomes inspectable. Limitations. Drawn once, but feasibility is revisited after requirements (§4.7); and real approvals iterate (conditional-go cycles) rather than resolving in one meeting.

## Step-by-Step Example

### A Tiny Project Through Initiation: The Department Notice Board

Chapter 2's two-student, twelve-day notice-board app, initiated properly in half a day:

| Step | Artifact | Content |
| --- | --- | --- |
| Problem statement | 4 lines | Clerk spends ~30 min/day retyping and re-posting notices; students miss events; outcome: one authoritative board, clerk time freed |
| Stakeholders | 3 rows | Clerk (customer/user), students (users), HOD (sponsor) |
| Objective | 1 line | Clerk posts a notice in under 2 minutes; students see current notices anywhere |
| Scope / boundary | in: posting, listing, expiry; out: comments, approvals workflow, mobile app | Interface: college login page (future stub) |
| Constraints / assumptions | 2 + 2 | 12 days, 2 students; department server exists; assume clerk available for 2 reviews (validate day 1) |
| Options | 3 | Do nothing; use existing college portal module (checked: none exists); build tiny app |
| Six-dimension check | 6 verdicts | All pass; organizational: clerk owns content, IT owns server (agreed in writing) |
| Economics | small table | Dev 12 days × Rs 2,000 = Rs 24,000; benefit: 0.5 h/day × 200 days × Rs 200/h = Rs 20,000/yr; opex Rs 2,000/yr; net Rs 18,000/yr |
| Metrics | 2 lines | Payback = 24,000 ÷ 18,000 = 1.33 yr ≈ 16 months; 3-yr ROI = (60,000 − 30,000) ÷ 30,000 × 100 = 100% |
| Decision | 1 line | HOD approves (go); milestone: live board by day 12 |

Half a day of initiation for a twelve-day project — proportionate, not ceremonial. Every artifact is one or two lines, yet each would have caught a classic failure.

## Practical Software Engineering Example

### LibMS: The Complete Feasibility Study (Weeks 1–2)

This is the study behind milestone M1, condensed to its working content. Economics are computed step-by-step in the Numerical Example from the tables here.

1. Problem statement. Manual registers for 15,000 books and 4,000 members cause long queues, lost books, wrong fines, and no overdue visibility; a prior unengineered software attempt destroyed trust. Desired outcome: fast, reliable, shared records with correct rules — no technology prescribed.

2. Stakeholders, objectives, scope, constraints, assumptions: as produced in §4.3–4.5 (stakeholder map; O1–O5; in/out/boundary table; constraints and validated-assumption list).

3. Options considered:

| Option | Assessment |
| --- | --- |
| Do nothing | Ongoing cost: staff overhead + losses ≈ Rs 2.55 lakh/yr continues; trust keeps eroding. Rejected |
| Buy COTS library package | License + customization ≈ Rs 3–5 lakh + annual fees; fit gap: college-specific fine rules and ERP member import need vendor work; vendor lock-in. Competitive, kept as fallback |
| Build custom (chosen) | Rs 4.0 lakh one-time + Rs 0.6 lakh/yr; exact rule fit; academic value; full control; handover risk must be conditioned away |
| Subscribe SaaS | Low upfront, but recurring fees, data-hosting policy questions, less rule flexibility. Rejected for v1 |

4. Six-dimension verdicts: technical — feasible (concurrency risk retired early, week 5); economic — feasible (below); operational — conditional on training + week-9 pilot; legal — conditional on privacy review (member data access/retention) and open-source license check; schedule — feasible, tight (10 weeks, exclusions protect it); organizational — conditional on named ownership (IT cell operations + faculty coordinator) and a check against campus ERP plans.

5. Cost-benefit tables (initiation-grade, assumptions stated):

| Cost item | Amount |
| --- | --- |
| Development effort: 6 PM × Rs 50,000 (market-valued; students contribute for credit) | Rs 3,00,000 |
| Hardware: 2 scanners Rs 12,000 + counter PC Rs 28,000 + UPS/network Rs 10,000 | Rs 50,000 |
| Software licenses (open-source stack) | Rs 0 |
| Data migration (current records entry/verification) | Rs 30,000 |
| Training (staff sessions, materials) | Rs 20,000 |
| Total development (one-time) | Rs 4,00,000 |
| Operational per year: server/backup Rs 10,000 + maintenance effort Rs 40,000 + support Rs 10,000 | Rs 60,000/yr |

| Tangible benefit | Arithmetic | Per year |
| --- | --- | --- |
| Staff time saved | 3 staff × 2 h/day × 250 days × Rs 150/h | Rs 2,25,000 |
| Fewer lost books | ~60 lost/yr × Rs 500, halved by reliable tracking | Rs 15,000 |
| Recovered fine dues | accurate computation + overdue notices (conservative) | Rs 10,000 |
| Paper/register savings | stationery and storage | Rs 5,000 |
| Total tangible | — | Rs 2,55,000/yr |

Intangible (listed, not priced): member trust restored; staff morale; cleaner data for collection decisions; academic capability built in students. Note on fines: recovered dues are legitimate revenue to the college, counted conservatively; they are a transfer from members, not new societal wealth — the report says so honestly.

6. Recommendation: Conditional go — build custom, with three conditions: named maintenance ownership; privacy review before live member data; pilot + recovery test inside the 10 weeks. Fallback: if the week-5 concurrency proof fails badly, re-open the buy option (reshape loop, not silent persistence).

## Numerical Example

All inputs come from the Practical Example's tables; every assumption is restated.

### Worked Example 1 — Payback Period (LibMS)

Concept/purpose: how long until the system pays for itself? Variables: initial investment I = Rs 4,00,000; annual tangible benefit B = Rs 2,55,000; annual operational cost C = Rs 60,000. Assumptions: benefits uniform each year; benefits begin year 1 after rollout; no discounting (short horizon); rough initiation-grade inputs (Chapter 7 refines).

- Net annual inflow  N = B - C = 2,55,000 - 60,000 = Rs 1,95,000

- Payback = I / N = 4,00,000 / 1,95,000 = 2.05 years  (about 2 years 1 month)

Year-by-year check (also the method when inflows are not uniform):

| Year | Net flow | Cumulative |
| --- | --- | --- |
| 0 | −4,00,000 | −4,00,000 |
| 1 | +1,95,000 | −2,05,000 |
| 2 | +1,95,000 | −10,000 |
| 3 | +1,95,000 | +1,85,000 |
| 4 | +1,95,000 | +3,80,000 |
| 5 | +1,95,000 | +5,75,000 |

- Cumulative cash (Rs lakh)

- +6 |                              *

- +4 |                        *

- +2 |                  *

- 0 |------------*-------------------  break-even just after year 2

- -2 |      *

- -4 |*

- +------+------+------+------+------+----> year

- 0      1      2      3      4      5

Reading the sketch (schematic): the curve starts at −I and rises by N each year, crossing zero at ≈ 2.05 years — the break-even point. Interpretation: the college recovers its investment early in year 3; everything after is net gain. Limits: uniform inflows and no discounting are simplifications; benefit estimates must be validated (time the current workflows in week 1).

### Worked Example 2 — ROI over 5 Years (LibMS)

Why a horizon: ROI is meaningless without one — benefits accumulate, costs recur. State: 5 years.

- Total benefits (5 yr) = 5 x 2,55,000            = Rs 12,75,000

- Total costs (5 yr)    = 4,00,000 + 5 x 60,000   = Rs  7,00,000

- Net gain              = 12,75,000 - 7,00,000    = Rs  5,75,000

- ROI = 5,75,000 / 7,00,000 x 100                 = 82.1% over 5 years

- Variant check: Benefit-Cost Ratio = 12,75,000 / 7,00,000 = 1.82

Interpretation: every rupee of total cost returns about Rs 1.82 of benefit over five years. Limits: ignores time value of money → next example; sensitive to the staff-time assumption → Case Study's sensitivity check.

### Worked Example 3 (Extension) — NPV at 10% (LibMS)

Concept: discount each year's net inflow to today's value. Assumption: r = 10% (institution's assumed rate — stated, not universal).

- NPV = -I + N x [ 1/(1.1)^1 + 1/(1.1)^2 + 1/(1.1)^3 + 1/(1.1)^4 + 1/(1.1)^5 ]

- Annuity factor (10%, 5 yr) = 0.9091 + 0.8264 + 0.7513 + 0.6830 + 0.6209 = 3.7908

- NPV = -4,00,000 + 1,95,000 x 3.7908 = -4,00,000 + 7,39,203 = Rs 3,39,203 (approx)

Interpretation: NPV > 0 — even after charging 10% per year for the time value of money, the project adds ≈ Rs 3.39 lakh of today's-value. The economic case survives all three lenses. Limits: r is an assumption; NPV inherits every uncertainty in B and C — precision of arithmetic is not precision of knowledge.

## Comparison

### Feasibility Study vs Requirements Analysis

(§4.7's table is the exam answer: question, timing, depth, output, failure-if-skipped. One-line memory hook: feasibility decides whether; requirements decide exactly what.)

### Constraint vs Assumption vs Requirement

| Dimension | Constraint | Assumption | Requirement |
| --- | --- | --- | --- |
| Nature | Imposed limit | Unproven belief | Needed capability/quality |
| Negotiable? | No (by the team) | Must be validated | Negotiated and baselined |
| If wrong/changed | Plan must adapt | Becomes a risk/issue | Change control applies |
| Example | Open-source only | ERP can export members | Search returns in ~1 s |

### Initial Plan vs Detailed Plan

| Dimension | Initial plan (initiation) | Detailed plan (Chapter 7) |
| --- | --- | --- |
| Purpose | Justify the decision | Run the project |
| Basis | Problem + rough scope | Baselined SRS + WBS |
| Precision | Order-of-magnitude, wide | Task-level, network-scheduled |
| Tools | Milestone sketch, rough cost | Gantt, PERT/CPM, COCOMO/FP |

## Advantages and Limitations

Advantages of doing feasibility properly: kills wrong projects at the cheapest possible moment; forces honest comparison with buy/do-nothing; surfaces assumptions as testable risks; gives the sponsor a real decision, not a pitch; produces the scope baseline that prevents creep; aligns the organization (ownership, policy) before code exists.

Limitations, honestly: initiation-grade numbers are rough — feasibility reduces uncertainty, it does not eliminate it; benefit estimates (especially time savings) can be optimistic or politically inflated; intangibles resist honest pricing, so the arithmetic never tells the whole story; a study can be done as theater to bless a pre-decided project (Chapter 1's standards myth, organizational edition); and feasibility must be revisited — a one-shot study decays as reality unfolds.

## Common Beginner Mistakes

- "Feasibility = requirements analysis." Whether-and-can-we vs exactly-what; different timing, depth, outputs (§4.7).

- "We can build it, so it's feasible." Technical is one of six dimensions; the opening story passed technical and died organizational.

- Problem statements that prescribe solutions. "We need an app" smuggles the decision past the options analysis.

- Forgetting maintainers and secondary stakeholders. The people who inherit the system shape its real requirements (LibMS's yearly handover).

- Treating all change as scope creep — or all creep as change. Controlled, impact-assessed change is legitimate; silent additions are not.

- Counting only cash spent, ignoring opportunity cost and operational cost. Free student effort and "we'll maintain it somehow" rig the comparison and hide the lifetime price.

- Pricing intangibles with invented numbers. List them honestly; let the sponsor weigh judgment separately from arithmetic.

- Skipping do-nothing and buy options. Build bias is how organizations pay ₹6 lakh for what a module already did.

- Undocumented assumptions. An assumption without a validation action is a scheduled surprise (Chapter 8 will invoice it).

- Sunk-cost persistence. "We've already spent so much" is not a feasibility argument; re-study honestly and stop if the case is gone.

- "No-go means the study failed." No-go is the study working — the cheapest defect removal in the lifecycle.

Find the Mistake. A student's feasibility excerpt says: "Cost: Rs 3 lakh (our coding time is free). Benefits: Rs 2.5 lakh/yr staff time + Rs 5 lakh/yr 'better reputation'. No legal issues (it's just student names). Scope: core features plus anything the librarian asks for later." Find four violations and correct each. (Answers: effort must be market-valued; reputation is intangible — unprice it; student personal data triggers privacy obligations; open-ended scope invites creep — baseline with exclusions and change control.)

## Academic Perspective

Definitions to reproduce: feasibility study; stakeholder; scope creep; constraint vs assumption; payback and ROI (plain formulas, horizon stated). TELOS is the expected mnemonic — note that this course adds Organizational explicitly and say so.

High-frequency long answers: "Explain the types of feasibility with examples" (six subsections, one verdict-style example each — use LibMS or the fest analogy mapped to software); "Explain cost-benefit analysis with benefit classification" (2×2: direct/indirect × tangible/intangible, with arithmetic for one tangible benefit); "Structure of a feasibility report" (§4.11's eight sections); "Feasibility vs requirements analysis" (the table).

Numerical patterns examiners use: uniform-inflow payback; ROI over a stated horizon (watch the variant — some papers use B/C ratio; state your formula); occasionally NPV with a given discount factor table. Always write assumptions and units; examiners award method marks even when arithmetic slips.

Traps that separate grades: operational vs organizational (will users use it vs does the organization own/align with it); tangible vs intangible with examples; counting operational cost across the horizon in ROI; treating no-go as success; feasibility revisited after requirements, not one-shot.

Industry perspective: real organizations run this as a business case with option analysis and a named sponsor; procurement checks (the opening story's ERP) are standard; build-vs-buy reviews are recurring events, not one-time ceremonies. The vocabulary differs (business case, charter, stage gate); the six questions are identical.

## Practical Application

Exercise (Apply). Choose a realistic campus problem (mess feedback, lab-equipment booking, lost-and-found). Produce a two-page initiation pack: four-element problem statement; stakeholder map (≥ 5 rows, including a maintainer); one measurable objective; in/out/boundary table; two constraints and two assumptions with validation actions; four options; six one-line dimension verdicts; a rough cost table and one quantified tangible benefit with shown arithmetic. Conclude with a go / conditional / reshape / no-go recommendation — and mean it.

### Laboratory Exercise 4 — Prepare a Feasibility Study Report

- Objective: Produce a complete, honest feasibility report — portfolio item 2 of the course laboratory.

- Background theory: §4.7–4.11; Chapter 2's gates and artifacts.

- Required tools: Word processor/spreadsheet; calculator. No coding.

- Requirements: A chosen project (your Apply exercise or LibMS with different assumed numbers).

- Procedure: (1) Write the initiation pack (problem, stakeholders, scope, constraints/assumptions). (2) Evaluate four options across six dimensions with per-dimension verdicts. (3) Build cost tables (development + operational) and benefit tables (tangible with arithmetic; intangible listed). (4) Compute payback and ROI over a stated horizon; NPV if your syllabus includes it. (5) Write the eight-section report and a half-page proposal. (6) Peer audit: is every number traceable to a stated assumption? Does any dimension lack evidence?

- Expected output: 4–6 page feasibility report + half-page proposal + one-page audit note.

- Sample reference output (excerpt): Operational feasibility: counter staff are non-technical; risk of abandonment under queue pressure. Evidence: 2 staff interviewed; current issue time ~3 min. Condition: training session + one-counter pilot with zero lost transactions before rollout. Verdict: conditional pass.

- Viva questions: Why must student effort be market-valued? Which dimension kills most projects and why? What is the difference between the report and the proposal? When is no-go a success? What happens to your assumptions after approval?

- Assessment criteria (10): six-dimension coverage with evidence (3), honest economics with stated assumptions (3), options analysis (2), report structure and recommendation clarity (1), audit quality (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define a feasibility study.

- What does TELOS stand for? Which dimension does this course add?

- Define scope creep in one sentence.

- Distinguish customer, user, and sponsor.

- Write the payback formula for uniform inflows.

- Give one tangible and one intangible benefit of LibMS.

- What artifact does a "go" decision produce?

### Short Answer (4–5 marks)

- Explain operational feasibility with two failure examples.

- Why must every assumption carry a validation action? Illustrate with LibMS.

- Distinguish constraints, assumptions, and requirements with one example each.

- Why should do-nothing and buy options always be evaluated?

- Explain direct vs indirect and tangible vs intangible benefits (2×2 with examples).

- Why is a no-go decision an engineering success?

### Long Answer (10–15 marks)

- Explain all six feasibility dimensions with the question each answers, what it examines, and a concrete example per dimension.

- Explain cost-benefit analysis: cost families, benefit classification, quantification with arithmetic, and payback/ROI computation over a stated horizon (use a small numerical illustration).

- Describe the initiation-to-approval process with a diagram; explain the feasibility report's structure and the four approval outcomes.

- "Feasibility analysis and requirements analysis are different activities." Justify with a comparison table and a failure story for confusing them.

### Comparison Questions

- Feasibility study vs requirements analysis (five dimensions).

- Constraint vs assumption vs requirement.

- Initial plan vs detailed plan.

### Application-Based Questions

- A department wants a custom learning-management system; Moodle exists free. Run the options analysis and recommend.

- Your feasibility counted only cash costs and ignored maintenance. Rebuild the case skeleton correctly and predict how the verdict might change.

- Mid-project, the sponsor asks for SMS integration "since it's easy." Write the controlled-change response (impact, decision, baseline update) that avoids creep.

### MCQs (with answers and explanations)

- Feasibility analysis primarily answers: (a) exactly what the system must do (b) whether the project is viable and worthwhile (c) how modules are coded (d) which tests to run.

- "Will staff actually use it under queue pressure?" is: (a) technical (b) legal (c) operational (d) schedule feasibility.

- "Who owns maintenance after the student team leaves?" is chiefly: (a) organizational (b) economic (c) technical (d) legal feasibility.

- Uncontrolled post-baseline scope growth is: (a) change control (b) scope creep (c) baselining (d) reshaping.

- Investment Rs 2,00,000; net inflow Rs 50,000/yr; payback = (a) 2 yr (b) 4 yr (c) 5 yr (d) 10 yr.

- Benefits Rs 5,00,000; costs Rs 4,00,000; ROI = (a) 20% (b) 25% (c) 80% (d) 125%.

- "Improved member trust" is a: (a) tangible direct cost (b) intangible benefit (c) constraint (d) assumption.

- "The ERP can export member records" is a: (a) constraint (b) requirement (c) assumption to validate (d) milestone.

- NPV > 0 means: (a) payback is under 1 year (b) returns exceed the discount rate (c) no risks remain (d) benefits are intangible.

- The option most often illegitimately skipped is: (a) build custom (b) subscribe (c) do nothing / buy (d) prototype.

Answer key: 1-b (§4.7). 2-c — real-environment use (§4.8). 3-a — ownership/structure (§4.8). 4-b (§4.4). 5-b — 2,00,000 ÷ 50,000 = 4. 6-b — (5,00,000 − 4,00,000) ÷ 4,00,000 × 100 = 25%. 7-b (§4.9). 8-c (§4.5). 9-b (§4.10). 10-c (§4.11, build bias).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is a feasibility study? Explain its types with examples. (12)

- Explain cost-benefit analysis. Compute payback and ROI for: investment Rs 3,00,000; annual benefit Rs 1,50,000; annual operating cost Rs 50,000; horizon 5 years. (12)

- Differentiate: (i) feasibility vs requirements analysis (ii) constraint vs assumption (iii) tangible vs intangible benefits. (3×4)

- Write short notes: (i) scope creep (ii) feasibility report structure (iii) project charter. (3×4)

(Exam-question 2 key: net = 1,00,000/yr; payback = 3 yr; 5-yr benefits 7,50,000, costs 3,00,000 + 2,50,000 = 5,50,000; ROI = 2,00,000 ÷ 5,50,000 × 100 ≈ 36.4%.)

## Numerical Exercises

Exercise 1. Hostel mess-feedback system: development Rs 1,50,000; annual benefit Rs 90,000; annual operational cost Rs 30,000. Compute payback and 4-year ROI. State two assumptions.

- Hint 1: Net inflow first.

- Hint 2: 90,000 − 30,000; then divide and accumulate.

- Hint 3: ROI needs total costs = development + 4 × operational.

- Final solution: Net = Rs 60,000/yr; payback = 1,50,000 ÷ 60,000 = 2.5 years. 4-yr benefits = 3,60,000; costs = 1,50,000 + 1,20,000 = 2,70,000; ROI = 90,000 ÷ 2,70,000 × 100 = 33.3%. Assumptions: uniform inflows from year 1; no discounting.

Exercise 2. Quantify one tangible benefit: 4 staff each save 45 minutes/day, 240 working days, Rs 180/hour. Then classify: (a) this saving, (b) better staff morale, (c) staff freed for higher-value work.

- Hint 1: Convert minutes to hours.

- Hint 2: 0.75 × 4 × 240 × 180.

- Hint 3: Use the direct/indirect × tangible/intangible axes.

- Final solution: Rs 1,29,600/year. (a) direct tangible; (b) intangible (direct); (c) indirect (tangible only if the higher-value output is itself defensibly priced — otherwise list as indirect intangible).

Exercise 3 (NPV, extension). Investment Rs 2,50,000; net inflow Rs 1,00,000/yr for 3 years; r = 10%. Compute NPV and interpret the marginal result.

- Hint 1: Discount each year: 1/1.1, 1/1.21, 1/1.331.

- Hint 2: Factor sum ≈ 0.9091 + 0.8264 + 0.7513 = 2.4869.

- Hint 3: NPV = −2,50,000 + 1,00,000 × 2.4869.

- Final solution: NPV ≈ −Rs 1,315 — barely negative. Interpretation: on arithmetic alone, reject; but the case is marginal, so intangibles, strategic fit, or a small scope/cost reshape could legitimately flip it. Report the margin honestly; do not round it into a fake "yes."

## Diagram-Based Exercises

- Design This: Draw the initiation-to-approval flow with all four decision branches; label the artifact carried on each arrow into the sponsor-decision node.

- Design This: Draw LibMS's scope-boundary box with its three external interfaces; add SMS gateway as an explicit exclusion and explain what the diagram now forbids.

- Interpret: In the cumulative-cash sketch, mark the break-even point; explain what the curve's slope represents and what would flatten it.

- Find the Mistake: A stakeholder map lists only "librarian, students, developers." Add the three most consequential missing rows and state the late defect each omission would cause.

## Case Study

### Two Verdicts and a Sensitivity Check

Verdict 1 — LibMS: conditional go. The sponsor accepts the recommendation with the three conditions (named ownership; privacy review; pilot + recovery test inside the window). The charter is issued; M1 achieved in week 2 — exactly the gate Chapter 2's plan assumed. The conditions become tracked items, not polite sentences.

Verdict 2 — the custom LMS that feasibility killed. A different college proposes building its own learning-management system ("Moodle doesn't feel like ours"). Options analysis: Moodle is free, mature, configurable, and supported by a vast ecosystem; building even a partial clone costs many person-years plus perpetual maintenance; the fit gap is cosmetic. Six-dimension result: technical — possible but wasteful; economic — dominated by the configure option; organizational — no team can maintain a private LMS for decades. Recommendation: no-go on build; go on configure Moodle (theme + plugins). Two weeks of study saved years of waste. The study is the success story.

Sensitivity check on LibMS (why honest assumptions matter): suppose staff save only 1.5 h/day instead of 2. Then staff benefit = 3 × 1.5 × 250 × 150 = Rs 1,68,750; total benefits = Rs 1,98,750/yr; net = Rs 1,38,750/yr; payback = 4,00,000 ÷ 1,38,750 ≈ 2.9 years — still well inside the 5-year horizon. The decision is robust to this pessimism. But if organizational ownership is never named, no payback arithmetic matters: the system decays unmaintained (Chapter 1's weekend story). Numbers inform the decision; the weakest dimension can still veto it.

Improve the Design. The charter's conditions have no verification dates. Assign each condition a checkpoint week (within the 10-week plan) and an owner, and explain which Chapter 2 gate enforces it.

## Interview Questions

- "What is a feasibility study and what types does it cover?" — Structured viability check before investment: technical, economic, operational, legal, schedule (+ organizational); verdict per dimension, options compared, go/no-go/reshape output.

- "Feasibility vs requirements analysis?" — Whether-and-can-we (broad, early, option-level) vs exactly-what (precise, post-approval, per-requirement); different outputs: report vs SRS.

- "How do you decide build vs buy?" — Options analysis across six dimensions: fit gap, total cost including operations, control, vendor risk, organizational capacity; always include do-nothing.

- "How do you handle scope creep?" — Baselined scope + exclusions; every addition goes through impact assessment and a decision; controlled change is legitimate, silent growth is not.

- "Payback vs ROI?" — Time to recover investment vs return relative to total cost over a stated horizon; neither discounts time — NPV does; state formulas and assumptions.

- "Why do technically successful projects fail?" — Operational and organizational dimensions: no real-world workflow fit, no ownership, policy collisions; cite a concrete example (the room-booking story).

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you write a four-element problem statement without smuggling in a solution? (§4.2)

- Can you build a stakeholder map that includes maintainers and secondary parties? (§4.3)

- Can you defend a scope boundary and distinguish creep from controlled change? (§4.4)

- Can you convert three assumptions into validated risks with owners? (§4.5)

- Can you give a verdict-with-evidence for all six dimensions on a fresh scenario? (§4.8)

- Can you compute payback, ROI, and NPV from raw tables, stating every assumption? (Numerical Examples)

- Can you explain why no-go is success and why sunk cost is irrelevant? (§4.7, §4.11)

- Can you state LibMS's three charter conditions and which dimension demanded each? (Practical Example, Case Study)

## Connection With Previous and Next Chapters

Chapters 1–3 established why engineering is needed, what a process is, and how to arrange one; this chapter performed the lifecycle's first real gate — LibMS is now a justified, authorized, conditionally-approved project with a scope baseline. The charter's scope statement is deliberately coarse. Starting immediately: what do the librarian, the counter staff, the 4,000 members, the accounts office, and next year's student team actually need — in their words, workflows, and rules? Chapter 5 — Requirements Engineering: Fundamentals and Elicitation — turns the stakeholder map into discovered, documented requirements, validating the assumptions this chapter flagged.

## Learning Objectives (recorded)

- Explain project initiation and produce its core artifacts: problem statement, stakeholder list, objectives, scope and boundaries, constraints, and assumptions.
- Distinguish scope creep from controlled change, and explain how boundaries prevent it.
- Define a feasibility study, state its purpose, and evaluate all six dimensions: technical, economic, operational, legal, schedule, and organizational.
- Perform a cost-benefit analysis: classify development and operational costs, and direct/indirect, tangible/intangible benefits.
- Compute and interpret payback period, ROI, and (as an extension) NPV, stating every assumption.
- Structure a feasibility report, write a project proposal, and explain the approval decision — including why "no-go" is an engineering success.
- Sharply distinguish feasibility analysis from requirements analysis.

## Key Takeaways (recorded)

- Project initiation converts an idea into a defined, justified, authorized project: a solution-free problem statement, a stakeholder map including maintainers, measurable objectives, a baselined scope with explicit exclusions and interfaces, and constraints plus assumptions — each assumption carrying a validation action because it is a risk in disguise. The feasibility study then evaluates options (do nothing, buy, build, subscribe) across six dimensions — technical, economic, operational, legal, schedule, organizational — giving a verdict per dimension, since one failed dimension can veto five passes. Economic feasibility rests on honest cost-benefit analysis: development and operational costs (market-value all effort), tangible benefits quantified with shown arithmetic, intangibles listed without invented prices; payback, ROI over a stated horizon, and optionally NPV turn the tables into a decision. The feasibility report carries the evidence; the proposal makes the ask; the sponsor's gate yields go, conditional go, reshape, or no-go — and no-go is the cheapest engineering success available. LibMS passed conditionally: payback ≈ 2.05 years, 5-year ROI ≈ 82%, NPV ≈ +Rs 3.39 lakh at 10%, robust to pessimistic staff-time assumptions — with ownership, privacy, and pilot conditions attached to the charter. The project now legitimately exists; the next question is what, exactly, its stakeholders need.
- Initiation ends in an authorization, not a codebase: problem → stakeholders → scope → constraints/assumptions → feasibility → decision.
- Problem statements describe pain and outcomes — never prescribe the solution.
- Missing stakeholders become late, expensive requirements; maintainers are the most forgotten.
- Scope is enforced by written exclusions and interfaces; creep is silent growth, controlled change is legitimate.
- Every assumption is a risk with a validation action and an owner.
- Feasibility gives six verdicts, not one score; operational and organizational dimensions kill more projects than code does.
- Always compare do-nothing and buy; market-value all effort; count operational costs — lifetime price hides there.
- Quantify tangibles with shown arithmetic; list intangibles honestly; state formulas, horizons, and assumptions for payback/ROI/NPV.
- Report = evidence; proposal = ask; charter = authorization. No-go is success; sunk cost is not an argument.

## Self-Assessment (recorded)

- 1 Project Initiation: From Idea to Authorized Project
- 2 Understanding the Problem and Writing a Problem Statement
- 3 Identifying Stakeholders
- 4 Objectives, Scope, Boundaries — and Scope Creep
- 5 Constraints and Assumptions
- 6 Initial Project Planning
- 7 What Is a Feasibility Study?
- 8 The Six Feasibility Dimensions
- 9 Cost-Benefit Analysis: Costs and Benefits, Honestly Classified
- 10 Economic Metrics Fundamentals: Payback, ROI, and NPV (Extension)

