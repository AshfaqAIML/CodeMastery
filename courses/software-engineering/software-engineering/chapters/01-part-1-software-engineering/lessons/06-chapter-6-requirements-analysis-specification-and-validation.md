---
lesson_id: SOFTWARE-ENGINEERING-CH01-L06
title: "Chapter 6 — Requirements Analysis, Specification and Validation"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 49
order: 6
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-6-requirements-analysis-specification-and-validation"
---

**Summary.** Chapter 6 — Requirements Analysis, Specification and Validation
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain requirements analysis and distinguish it sharply from elicitation, specification, and validation.
- Classify and organize requirements, and assign each a complete attribute set (ID, type, source, priority, status, acceptance criterion).
- Negotiate and resolve conflicts using interests behind positions, and document the rationale.
- Use use case modeling, scenario modeling, and state/event coverage to find gaps that prose hides.
- Write a professional SRS: structure, functional requirements, measurable non-functional requirements, external interfaces, and constraints.
- Evaluate an SRS against the characteristics of a good SRS (correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable).
- Build and use a Requirements Traceability Matrix (RTM) for coverage and change-impact analysis.
- Distinguish verification from validation, run reviews/inspections, and operate change management against a baseline.

---

# Chapter 6 — Requirements Analysis, Specification and Validation

Continuity note: Chapter 5 ended with a sourced elicitation package — 30+ candidate requirements, a 12-term glossary, a conflict log (two conflicts still open), six open questions, and a MoSCoW cut line flagged for decision. Candidates are not a specification. This chapter turns that package into the baselined SRS by week 3 (milestone M2): analyzing, modeling, negotiating, writing, reviewing, and validating — then controlling change for the rest of the project.

## Why This Chapter Matters

The SRS is the project's contract and the root of the artifact chain: design realizes it, the plan estimates it, tests verify it, maintenance evolves it. Chapter 3's examination-scheduling disaster had a signed specification that recorded a misunderstanding perfectly — signature without analysis and validation is theater. This chapter supplies the substance: analysis finds the gaps, specification makes them precise, validation confirms them with the people who live the work, and the baseline + change control keep the agreement honest for the remaining nine weeks. Every later chapter consumes this document.

## Prerequisites

Chapter 5 in full: requirement types/levels, the elicitation package, glossary, conflict log, MoSCoW, the shall convention. Chapter 4: scope baseline, constraints, change control. Chapter 2: baselines, gates, artifact chain. Arithmetic and percentages only.

## Start With a Real-World Problem

### The Complete-Looking SRS

A team writes a 30-page SRS for a library system. It is formatted beautifully. Every stakeholder signs it. Three months later:

- The SRS says "a returned reserved book shall be held for 3 days." It never says what happens on day 4. One clerk re-shelves the book (the queue jumps); another holds it forever (the shelf clogs). The requirement was incomplete, and nobody noticed because nobody walked the states.

- Renewal is mentioned by one stakeholder in elicitation but appears nowhere in the SRS. Staff invent a pencil workaround; the queue data drifts.

- One requirement says "all members may borrow any book." The glossary says reference-only books are not issuable, and alumni are not members. The SRS contradicts itself and its own glossary.

- An NFR reads "the system shall be reliable." No target, no measurement. It is unfalsifiable — and therefore worthless.

The review meeting caught none of this, because it had no checklist, no scenarios, and no state coverage — just a read-through and signatures.

Identify the Problem. Classify each bullet: which is an analysis failure (gap/conflict not found), which a specification failure (not precise/testable), which a validation/review failure (not checked properly)? Notice they are different activities failing differently.

Predict. Name one cheap technique that would have caught each bullet before signature. Keep your list; §6.4 and §6.13 deliver them.

## Intuition

### The Building Contract, and the Translation

A building contract has drawings and a specification: "wall: 230 mm brick, plaster both sides, paint two coats" — not "wall: nice and strong." It tells the builder what must exist and how it will be checked, not which brand of trowel to use. The SRS is that contract for software: the customer's agreement and the builder's obligation, precise enough to test, silent about implementation.

And think of the pipeline as translation: elicitation collects field notes in many dialects (the librarian's rules, the clerk's habits, the accounts office's lists). Analysis edits them into one coherent story — resolving contradictions, filling holes. Specification publishes the book in one precise language. Validation reads it back to the sources: "is this your story?" A signature on an unread-back translation is how the opening disaster happens.

Think About It. Why must the SRS say what, not how? (Hint: the moment it names a database or language, it has made a design decision that Chapter 10–11 should make — and constrained the builder without authority.)

## Core Concept

### 6.1 What Is Requirements Analysis?

Definition. Requirements analysis is the activity of transforming the raw elicitation package into a consistent, complete, feasible, organized, and prioritized set of requirements: classifying and organizing them, modeling to expose gaps, negotiating conflicts, and re-checking feasibility against constraints.

Boundary with elicitation (Chapter 5): elicitation discovers and flags; analysis resolves and completes. Elicitation asks "what do you need?"; analysis asks "do these needs fit together, is anything missing, can we actually do this, and what wins when they clash?" The output of analysis is the analyzed requirement set — the direct input to specification.

Analysis activities: classification and organization (§6.2); negotiation and conflict resolution (§6.3); modeling for gap-finding (§6.4); prioritization refinement against capacity (Chapter 5's cut line becomes a decision here); feasibility re-check (Chapter 4's promise: economics revisited once requirements make costs clearer).

### 6.2 Classification, Organization, and Requirement Attributes

Classification applies Chapter 5's axes: level (business/user/system/software) and nature (FR/NFR/domain/constraint). Organization is the SRS's internal arrangement — choose one primary scheme and stay consistent:

| Scheme | Organizes by | Best when |
| --- | --- | --- |
| By feature | System capabilities ("Fines", "Reservations") | Feature-driven products; LibMS's choice |
| By use case | Actor goals ("Issue a Book", "Return a Book") | Transaction-heavy flows |
| By stimulus | External events ("On scan", "On midnight job") | Event-driven/embedded systems |
| By subsystem | Components ("Catalogue", "Accounts") | Large multi-team systems |

Every requirement carries attributes — this is what makes the set manageable:

- ID: R-06            Type: FR + domain        Source: rulebook + librarian

- Priority: Must      Status: baselined v1.0   Rationale: statutory fine rule

- Acceptance criterion: worked examples (a)-(d) below all pass

- Risk: holiday calendar accuracy; cap price source

Without attributes, requirements cannot be traced, prioritized, reviewed, or change-controlled. The ID scheme (R-xx for requirements, I-xx interfaces, D-xx data, C-xx constraints, NFRs kept in the R-series with a type column) is a project convention — state it once, use it everywhere.

### 6.3 Negotiation and Conflict Resolution

Positions vs interests. A position is what someone demands ("strict fines!"); an interest is why ("protect the collection; make members return on time"). Conflicts resolve at the interest level: two positions may clash while both interests are satisfiable.

The win-win procedure: (1) identify the stakeholders and their interests behind each position; (2) generate options that serve multiple interests; (3) evaluate options against constraints (budget, rulebook authority, scope); (4) agree, and document the decision and its rationale; (5) update requirements and the conflict log.

LibMS resolutions (the four open items from Chapter 5, plus the cut line):

| Conflict / open item | Interests | Negotiated resolution |
| --- | --- | --- |
| Strict vs lenient fines | Librarian: discipline/asset protection; students: fairness for holidays/illness | Rulebook rule stands (authority); fairness via documented waiver (R-15) and configurable parameters in a future release; holidays already excluded |
| Loan limit per type? | Collection availability vs member convenience | Students 3 books, faculty 5 books (R-11); librarian sign-off |
| Renewal allowed? | Member convenience vs queue fairness | One renewal, only if no reservation queue and not overdue (R-09) |
| Lost book procedure? | Asset recovery vs clear process | Replacement at current price + ₹50 processing; fine stops at loss declaration (R-10) |
| MoSCoW cut line (1 pw overflow) | Scope completeness vs zero-buffer risk | Sponsor accepts deferral of waiver audit report (1 pw) to v1.1; waiver recording stays in Must R-15; zero-buffer risk explicitly accepted with weekly tracking |

Note the last row: the team did not silently drop scope (Chapter 4's rule). The decision, its risk, and its mitigation are recorded — that is what makes it engineering rather than hope.

### 6.4 Requirements Modeling: Finding What Prose Hides

Models are analysis instruments, not decoration. Three lightweight instruments here; full DFD/ER modeling is Chapter 9, UML diagrams Chapter 12.

Use case modeling (fully dressed). Chapter 5's "Issue a Book" was an elicitation sketch; analysis dresses it with every alternate. "Return a Book":

- Use case: Return a Book

- Actor: Counter staff; Member present

- Goal: Close the loan, apply fines if any, route the book correctly

- Precondition: An open issue record exists for this copy

- Main flow:

- 1. Staff scans book; system retrieves open issue record

- 2. System computes days late and fine (R-06); displays amount

- 3. Staff collects fine or librarian waives (R-15); system records payment/waiver

- 4. System closes loan; updates availability

- 5. If reservation queue exists: place in Held state, notify first in queue (R-07)

- Alternates:

- 2a. Within grace -> fine = 0

- 3a. Member declares lost -> R-10 procedure; fine stops at declaration

- 4a. Book damaged -> R-13: mark under-repair, record condition, notify librarian

- 5a. No queue -> Available

- Postcondition: Loan closed; fine/waiver recorded; book in correct state; audit written

Scenario modeling. Concrete episodes walked with stakeholders — the cheapest validation instrument:

- S1: Priya (student) returns a book 10 days late; 1 of the chargeable days

- was a holiday. Expected fine: Rs 2. (Walks R-06's arithmetic.)

- S2: A reserved book is returned; the first in queue never comes.

- Day 4 arrives. What happens? (Exposes the hold-expiry gap -> R-08.)

- S3: A faculty member at 5 loans asks to renew a book that has a queue.

- Expected: refused, with reason. (Walks R-09 + R-11 interaction.)

State/event coverage — the completeness detector. List the state-bearing entity's states and the events that can occur; every cell must have a defined behavior. For a book copy:

| State Event | Issue | Return | Reserve | Hold-expiry | Declare-lost |
| --- | --- | --- | --- | --- | --- |
| Available | ✓ R-05 | ? gap | ✓ R-07 | n/a | ✓ R-10 |
| Issued | n/a | ✓ R-06 | ✓ R-07 | n/a | ✓ R-10 |
| Overdue | n/a | ✓ R-06 | ✓ R-07 | n/a | ✓ R-10 |
| Held | ✓ R-05 (to reservee) | n/a | ✓ queue join | ? gap → R-08 | ✓ R-10 |
| Lost | n/a | ? gap (found later) | n/a | n/a | n/a |

Illustrative coverage: 21 of 25 cells defined ≈ 84%; the gaps become questions, then requirements: R-08 (hold expires → offer to next in queue or release to Available), R-13 (damaged return → under-repair), and the "lost book found" clarification. This table is exactly the technique that would have caught the opening story's day-4 hole.

Analyze This. The cell (Available, Return) is marked gap. Is it a real requirement or an invalid event? Decide, and write the requirement or the rejection rule. (Model answer: a book can be returned without a matching issue record — e.g., a lost-then-found copy, or a data-entry error. Define: system shall accept an unmatched return, create an audit note, and set state per librarian confirmation. Analysis turns anomalies into specified behavior.)

### 6.5 What Is an SRS, and What Is It For?

Definition. A Software Requirements Specification (SRS) is the documented, agreed statement of what the software must do, the qualities it must have, the interfaces it must honor, and the constraints it must obey — written to be verifiable, and serving as the contract between customer and builder. (IEEE Std 830-1998 gave the classic structure and quality characteristics; it is superseded by ISO/IEC/IEEE 29148:2018, which carries the same spirit with updated vocabulary. Cite either, identified.)

Purposes — five audiences, one document:

| Audience | Uses the SRS to |
| --- | --- |
| Customer/sponsor | Agree and validate what they are buying |
| Designers | Know what to realize (Ch. 10–12) |
| Testers | Derive acceptance and system tests (Ch. 14) |
| Planners | Estimate and schedule (Ch. 7) |
| Maintainers | Understand intent when changing (Ch. 16) |

The what/how boundary. The SRS states what and how well; design states how. "The system shall compute fines per the rulebook" is SRS; "fines shall be computed by a Python function using a holidays table" is design leaking in. SRS ≠ feature list (no qualities, interfaces, exceptions) and SRS ≠ design document (no implementation decisions). Both confusions are exam traps and real-project defects.

### 6.6 Structure of an SRS Document

The classic IEEE 830-style outline (29148-compatible), with each section's job:

- 1. Introduction

- 1.1 Purpose            why this document exists, for whom

- 1.2 Scope              product name, what it does/does not do (Ch. 4 baseline)

- 1.3 Definitions        glossary (one term, one meaning)

- 1.4 References         rulebook, charter, elicitation package, standards

- 1.5 Overview           how the document is organized

- 2. Overall Description

- 2.1 Product perspective   context: interfaces to ERP, scanners, server

- 2.2 Product functions     summary of major capabilities

- 2.3 User classes          who uses it, skill profiles (Ch. 5)

- 2.4 Operating environment hardware/software/network context

- 2.5 Constraints           imposed limits (C-xx)

- 2.6 Assumptions/dependencies  with validation status (Ch. 4/5)

- 3. Specific Requirements

- 3.1 Functional requirements (R-xx, by feature)

- 3.2 Non-functional requirements (measurable, with method)

- 3.3 External interfaces (I-xx: user, hardware, software, communication)

- 3.4 Data requirements (D-xx: entities, fields, audit records)

- Appendices: glossary, worked examples, open issues (must be empty at baseline!)

Rule: an SRS with "TBD" items is not baselined. Open issues are resolved or explicitly deferred by decision before M2.

### 6.7 Writing Functional Requirements: Precision and Exceptions

Each FR: shall + inputs → behavior → outputs + exceptions, testable by example. The fine rule, fully specified:

- R-06 (FR + domain, Must, source: rulebook):

- The system shall compute the overdue fine for a returned copy as:

- chargeable_days = max(0, days_late - 7) - holidays_within_chargeable_window

- fine = min(chargeable_days x Rs 1, replacement_price_of_copy)

- where days_late = return_date - due_date (0 if returned on/before due date),

- holidays are per the college's declared calendar, and the fine is never negative.

Specification by example (these become test cases in Chapter 14):

| Case | Days late | Holidays in chargeable window | Price | Fine |
| --- | --- | --- | --- | --- |
| (a) | 10 | 1 | ₹300 | ₹2 |
| (b) | 30 | 4 | ₹400 | ₹19 |
| (c) | 207 (200 chargeable) | 0 | ₹150 | ₹150 (cap) |
| (d) | 5 | 0 | ₹300 | ₹0 (grace) |

Reservation and hold, with the gap analysis filled:

- R-07 (FR, Should): A member may join a FIFO reservation queue on a title.

- On return of a queued copy, the system shall place it in Held state and

- notify the first-in-queue member at the counter; hold lasts 3 days.

- R-08 (FR, Should): On hold expiry, the system shall offer the copy to the

- next in queue; if the queue is empty, release to Available. The expiry

- event shall be recorded in the audit trail.

- R-09 (FR, Should): One renewal per loan, permitted only if no reservation

- queue exists and the loan is not overdue; due date extends by the member's

- loan period from the renewal date.

- R-10 (FR, Must): On loss declaration, the system shall stop fine accrual,

- charge replacement price + Rs 50 processing, and mark the copy Lost.

- R-11 (FR, Must): Loan limits: 3 active loans (students), 5 (faculty);

- issue beyond limit shall be refused with reason.

Notice: every rule has a refusal path. Requirements without exception paths are half-requirements — the opening story's day-4 hole was a missing exception path.

### 6.8 Writing Non-Functional Requirements: Measurable or Worthless

An NFR needs target + condition + measurement method. "Reliable" fails all three.

| ID | Quality | Requirement (shall) | Measurement method |
| --- | --- | --- | --- |
| R-01 | Performance | Search returns in ≈ 1 s for 15,000 titles, 2 counters active | 95th percentile over 100 timed searches under load |
| R-02 | Usability | New staff complete a correct issue in ≤ 3 steps after ≤ 30 min training | 3 new staff, observed trial, all succeed |
| R-20 | Dependability | Zero lost transactions during pilot week | Reconciliation: register count vs system count daily |
| R-21 | Concurrency | Simultaneous issue of same copy at 2 counters: exactly one succeeds | Controlled two-counter test, 20 repetitions |
| R-22 | Maintainability | New team completes a rule change safely within 1 week of handover | Handover drill with next year's team |
| R-23 | Security | Role matrix enforced; waiver only by librarian role | Role-permission test matrix |
| R-24 | Availability | ≥ 99% uptime during library hours (08:00–20:00) | Uptime log over pilot month |
| R-25 | Recoverability | Daily backup at 22:00; restore completes in ≤ 30 min | Scheduled job log + timed restore drill |

Each row is falsifiable — a tester can prove it pass or fail. That is the entire point. (Formal quality models arrive in Chapter 15; these are the project's operational targets.)

### 6.9 External Interfaces and Constraints

Interfaces (I-xx) specify the boundary crossings from Chapter 4's diagram:

- I-01 ERP member import: CSV file, fields member_id, name, type

- (student/faculty), status; nightly or on-demand; reject malformed rows

- with an error report (no silent skips).

- I-02 Barcode scanner: keyboard-wedge input; system reads member_id/book_id

- strings; no driver dependency.

- I-03 Payment gateway: interface stub defined; NOT implemented in v1 (Won't).

- I-04 Backup share: nightly copy to college server share; credentials via

- IT cell; restore procedure documented.

Constraints (C-xx) are imposed limits, not wishes: C-01 open-source stack only; C-02 existing college server (Linux); C-03 10-week window, 3 student developers; C-04 college data policy (member data access restricted; retention per policy) within the ₹4.5 lakh ceiling. Assumptions/dependencies carry their validation status from Chapters 4–5 (ERP export confirmed; librarian Fridays confirmed; scanner compatibility confirmed).

### 6.10 Characteristics of a Good SRS

The classic eight (IEEE 830 tradition; 29148 carries equivalent criteria):

| Characteristic | Meaning | How to check | LibMS violation if absent |
| --- | --- | --- | --- |
| Correct | Reflects actual agreed needs | Validation with stakeholders | Email notices nobody wanted |
| Unambiguous | One interpretation per statement | Glossary + blacklist-word scan | "Send notices" three-way split |
| Complete | All functions, qualities, exceptions, interfaces | State/event coverage; no TBDs | Day-4 hold hole |
| Consistent | No internal/glossary contradictions | Cross-check + models | "All members borrow any book" |
| Ranked | Priority/stability per requirement | MoSCoW + attributes | Cut line impossible |
| Verifiable | Finite, cost-effective check exists | Write the test while writing the requirement | "Shall be reliable" |
| Modifiable | Organized, non-redundant, IDs stable | Structure review | Change ripple chaos |
| Traceable | Source forward to design/tests; backward to origin | RTM | Impact analysis blind |

The testability trick: while writing each requirement, draft its acceptance test in one line. If you cannot, the requirement is not yet a requirement. This single habit prevents most "verifiable" failures.

### 6.11 Traceability and the RTM

Traceability is the ability to follow a requirement's life: backward to its source (who/why), forward to design, code, and tests (where realized/verified). The Requirements Traceability Matrix (RTM) is the working table:

| Req ID | Source | Design element | Code module | Test case(s) | Status |
| --- | --- | --- | --- | --- | --- |
| R-06 | Rulebook + librarian | D-07 fine module | fine.py | T-06a, T-06b, T-06c, T-06d | Baselined v1.0 |
| R-07 | Workshop | D-08 reservation | reservation.py | T-07a, T-07b | Baselined v1.0 |
| R-08 | State coverage analysis | D-08 hold expiry | reservation.py | T-08a, T-08b | Baselined v1.0 |
| R-12b | Accounts office | D-10 reports | reports.py | T-12b | Baselined v1.0 |
| R-20 | Sponsor | D-12 integrity | transactions | T-20 reconciliation | Baselined v1.0 |
| R-21 | Ch. 3 risk | D-12 concurrency | transactions | T-21 two-counter | Baselined v1.0 |

Two uses: (1) coverage — every requirement must reach at least one test (Numerical Example 1 finds the gaps); (2) change impact — when R-06 changes, the RTM instantly lists the design element, module, and four tests to revisit. Without the RTM, impact analysis is archaeology. The RTM is created at SRS time and maintained through design, code, test, and maintenance (Chapters 10–16).

### 6.12 Requirements Verification vs Validation

| Dimension | Verification | Validation |
| --- | --- | --- |
| Question | Are we writing the requirements right? | Are we writing the right requirements? |
| Against | Quality criteria, standards, internal consistency | Stakeholders' real needs and workflows |
| Techniques | Reviews, inspections, checklists, consistency/coverage checks, template conformance | Stakeholder walkthroughs, scenarios, prototypes, acceptance-test generation, sign-off |
| Catch example | "Reliable" is unverifiable; glossary contradiction | Email notices are not what the librarian meant |
| Failure if skipped | A well-formed but wrong document | A precise document of the wrong system |

Both are needed; a document can pass verification and fail validation (the opening story) or vice versa. Terminology note: V&V recurs at code level in Chapters 14–15 with the same logic — verify against specification, validate against user need.

### 6.13 Reviews and Inspections

Walkthrough: author presents; peers question; informal, learning-oriented. Technical review: peers assess conformance and quality; moderately formal. Inspection (Fagan-style): the most formal, most defect-catching:

- Roles: author, reader (paraphrases each requirement), moderator,

- inspectors (reviewers), scribe

- Stages: planning -> overview -> individual preparation -> inspection

- meeting (defects logged, NOT fixed) -> rework -> follow-up (verify fixes)

Requirements inspection checklist (extract): no blacklist words; every NFR has target+method; every FR has exception paths; glossary terms used consistently; state/event coverage complete; every requirement sourced and testable; no design leakage; no TBDs; priorities assigned; RTM rows exist.

The economics are Chapter 1's: a defect found here costs a sentence; the same defect found after release costs design, code, tests, data, and trust. Inspections are the cheapest quality instrument in the lifecycle (formal SQA treatment in Chapter 15).

### 6.14 Change Management and Baselines

Baseline: the SRS version that has passed verification and validation and is placed under change control — the agreement everyone builds against. LibMS SRS v1.0 is baselined at M2 (week 3).

Change flow:

- flowchart TD

- CR[Change request raised] --> IM[Impact analysis via RTM: requirements, design, code, tests, effort]

- IM --> DE{Change control decision: sponsor + librarian + team lead}

- DE -->|approve| UP[Update SRS baseline, version, RTM, notify all]

- DE -->|defer| BA[Backlog with rationale and revisit date]

- DE -->|reject| AR[Archive with rationale]

- UP --> RE[Re-verify affected sections, re-validate with source stakeholder]

Reading the flow: impact analysis rides the RTM (that is why the RTM exists); the decision body for LibMS is small (sponsor, librarian, team lead) — an enterprise calls it a Change Control Board (CCB); approval updates the baseline and notifies everyone, because a silent baseline update is scope creep with paperwork. Requirements volatility measures churn against the baseline (Numerical Example 2); high early volatility is normal during analysis, persistent high volatility is a warning that elicitation or the domain is unstable.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Requirements analysis | Making the set coherent | Transforming elicited needs into a consistent, complete, feasible, organized set | §6.1 |
| SRS | The requirements contract | Documented, verifiable statement of what/qualities/interfaces/constraints (830/29148) | LibMS v1.0 |
| Requirement attributes | The metadata | ID, type, source, priority, status, rationale, acceptance criterion, risk | R-06 block |
| Negotiation | Resolving clashes by interests | Win-win resolution at interest level, documented | Fines conflict |
| Use case modeling | Dressing the flows | Fully specified actor–system flows with alternates/postconditions | Return a Book |
| State/event coverage | Completeness detector | Every state × event cell has defined behavior or explicit rejection | Book table |
| External interface | Boundary crossing spec | User/hardware/software/communication interface definition | I-01 ERP CSV |
| Good-SRS characteristics | Quality criteria | Correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable | §6.10 |
| Traceability | Following a requirement's life | Backward to source, forward to design/code/test | RTM |
| RTM | The traceability table | Matrix linking requirements ↔ sources ↔ design ↔ code ↔ tests ↔ status | §6.11 |
| Verification | Requirements right? | Conformance to quality criteria/standards via reviews/checks | Inspection |
| Validation | Right requirements? | Confirmation with stakeholders via scenarios/sign-off | Walkthrough |
| Inspection | Formal defect hunt | Fagan-style roles/stages with checklist, defects logged not fixed | §6.13 |
| Baseline | The frozen agreement | Approved SRS under change control | v1.0 at M2 |
| Change control | Managed evolution | CR → impact (RTM) → decision → update/notify → re-verify | §6.14 |
| Volatility | Requirements churn | (added+changed+deleted) ÷ baseline count × 100 per period | 21.9% |

## Working Principle

Week 3, step by step — the package becomes the baseline:

- Classify and organize the 30+ candidates by feature; assign full attributes; merge duplicates; split compounds.

- Model to find gaps: dress the use cases, walk the scenarios, fill the state/event table. New requirements appear (R-08, R-13) and anomalies get rules.

- Negotiate the open conflicts (§6.3) and the cut line; record decisions and rationale; update the conflict log to "resolved."

- Re-check feasibility against constraints: the resolved set still fits 15 pw with the sponsor-accepted deferral; economics unchanged materially (Chapter 4's revisit promise kept).

- Draft the SRS in the §6.6 structure; write each NFR with target+method; draft each acceptance test inline (testability trick).

- Verify: run the inspection with the checklist; fix findings; re-check coverage (state/event, RTM rows).

- Validate: stakeholder walkthrough with scenarios S1–S3; the librarian and accounts office confirm; corrections applied.

- Baseline v1.0 at M2; publish; open the change-control channel; start the RTM's forward links into design (Chapter 10).

If step 6 or 7 finds a gap, loop to step 2 or 3 — the backward flows of Chapter 5's RE diagram are working, not failing.

## Diagram and Visual Explanation

### From Elicitation Package to Baselined SRS

flowchart TD
    PK[Elicitation package: notes, candidates, glossary, conflicts, open questions] --> CL[Classify and organize with attributes]
    CL --> MO[Model: use cases, scenarios, state/event coverage]
    MO --> NE[Negotiate conflicts and cut line; record rationale]
    NE --> FE[Feasibility re-check against constraints]
    FE --> DR[Draft SRS: FR, NFR, interfaces, constraints]
    DR --> VE[Verify: inspection with checklist]
    VE --> VA[Validate: stakeholder walkthrough with scenarios]
    VA -->|approved| BA[Baseline SRS v1.0 at M2; RTM live; change control open]
    VE -. defects .-> DR
    VA -. gaps or wrong needs .-> MO
    VA -. conflicts .-> NE
    BA --> DS[Design, planning, testing consume the baseline]

What it represents. The analysis→specification→validation pipeline with its feedback loops — the zoomed middle of Chapter 5's RE loop. Why needed. It shows the SRS is an output of checks, not of writing; and that modeling precedes negotiation (gaps must be visible before they can be resolved). Components. PK is Chapter 5's deliverable; CL/MO/NE are analysis; DR is specification; VE/VA are the two distinct checks; BA is the gate. Flow. Forward arrows carry increasing precision and agreement; dashed arrows carry discovered problems back to the activity that can fix them. If a component is missing: no MO → the day-4 hole survives; no NE → conflicts are silently decided; no VE → "reliable" survives; no VA → email notices survive; no BA → change is uncontrolled. How it helps. At any moment the team can say which node it is in and what artifact proves it. Limitation. Drawn linearly, real work loops daily; and the baseline is not the end — change control keeps the document alive for nine more weeks and beyond.

The traceability chain (companion sketch):

- source (rulebook / stakeholder)

- -> requirement (R-06)

- -> design element (D-07)

- -> code module (fine.py)

- -> test cases (T-06a..d)

- backward trace: why does this exist?   forward trace: where is it realized/checked?

Reading it: each link is an RTM row. Break any link and you lose either the why (backward) or the where (forward) — impact analysis and coverage both die. Its limitation: the chain is only as current as the team's discipline in updating it; a stale RTM is worse than none because it lies confidently.

## Step-by-Step Example

### A Mini-SRS Fragment (the Notice-Board App)

Chapter 2's tiny app, specified in one page:

- 1. Introduction: purpose (clerk posting, student viewing); scope (posting,

- listing, expiry; out: comments, approvals); glossary (notice, expiry).

- 2. Overall description: users (clerk, students, HOD); environment (dept

- server, browser); constraints (12 days, 2 students).

- 3. Specific requirements:

- R-1 (FR): The system shall expire notices automatically on the poster-set

- expiry date; expired notices shall not appear in the default list.

- R-2 (FR): Only the clerk role shall create notices; HOD approval recorded.

- R-3 (FR): The system shall list current notices newest-first.

- R-4 (NFR): The list shall load in <= 2 s on the department LAN

- (measured: 20 timed loads, 95th percentile).

- I-1: College login page integration is a stub in v1.

One review finding, fixed: the draft said "notices disappear after some days" — inspection flags blacklist words and missing actor; fixed to R-1's poster-set date. Twenty minutes of specification + five minutes of inspection; the opening story's failure modes are all structurally excluded.

## Practical Software Engineering Example

### The LibMS SRS v1.0 (Working Extract)

The full document contains 32 requirements: 14 functional, 8 non-functional, 6 interface/data, 4 constraints. This extract shows the structure and representative content; the complete set is the team's working baseline.

- LIBRARY MANAGEMENT SYSTEM (LibMS) - SOFTWARE REQUIREMENTS SPECIFICATION

- Version 1.0 (baselined, week 3, milestone M2)

- Prepared by: student team | Approved by: librarian (customer), administration (sponsor)

1. Introduction. Purpose: specify requirements for LibMS v1, the college library's issue/return/fines/reservations system. Scope: per Chapter 4 charter — catalogue, members, issue/return, fines, reservations, notices, reports, role-based access, backup/restore; exclusions: SMS/email, online payment, mobile app, union catalogue, RFID. Definitions: the 12-term glossary (member, loan period, grace period, chargeable day, reservation, waiver, overdue slip, dues list, …). References: charter, rulebook, elicitation package, ISO/IEC/IEEE 29148. Overview: organized by feature.

2. Overall Description. Perspective: replaces manual registers; imports members from ERP (I-01); scanners at 2+ counters (I-02); runs on college server (C-02); backup to college share (I-04). Functions: catalogue/search, member management, circulation, fines/waivers, reservations/holds, notices/reports, access control, backup. User classes: counter staff (non-technical, high-frequency), librarian (domain expert, rule authority), members (occasional search), maintainers (IT cell + future student teams). Environment: Linux server, browser clients, LAN, keyboard-wedge scanners. Constraints: C-01..C-04. Assumptions: ERP export, librarian Fridays, scanner compatibility — all validated (Ch. 5).

3. Specific Requirements — Functional (extract):

| ID | Requirement (shall) | Type | Priority | Source |
| --- | --- | --- | --- | --- |
| R-03 | Catalogue covers all 15,000 titles; reference-only searchable, not issuable | FR+domain | Must | Rulebook |
| R-04 | Import members from ERP CSV; reject malformed rows with error report | FR | Must | IT cell |
| R-05 | Issue creates record with due date = issue date + loan period (14/30 by type) | FR | Must | Librarian |
| R-06 | Fine per formula and worked examples (a)–(d) in §6.7 | FR+domain | Must | Rulebook |
| R-07 | FIFO reservation queue; 3-day hold on return; counter notification | FR | Should | Workshop |
| R-08 | Hold expiry offers to next in queue or releases to Available; audit recorded | FR | Should | Analysis |
| R-09 | One renewal if no queue and not overdue; extends by loan period | FR | Should | Negotiation |
| R-10 | Loss declaration stops fine; replacement price + ₹50; copy marked Lost | FR | Must | Negotiation |
| R-11 | Loan limits 3 (students) / 5 (faculty); refuse beyond with reason | FR | Must | Negotiation |
| R-12a | Printable per-member overdue slip at counter | FR | Should | Workshop |
| R-12b | Consolidated overdue/dues list for accounts and exam clearance | FR | Should | Accounts |
| R-13 | Damaged return marks under-repair, records condition, notifies librarian | FR | Must | Analysis |
| R-14 | Role-based access enforced per permission matrix | FR | Must | Sponsor |
| R-15 | Waiver only by librarian role, recorded with reason | FR+security | Must | Librarian |

3.2 Non-functional: the eight-row table of §6.8 (R-01, R-02, R-20, R-21, R-22, R-23, R-24, R-25), each with target, condition, measurement method.

3.3 External interfaces: I-01..I-04 of §6.9. 3.4 Data requirements: D-01 core entity fields (member, copy, title, loan, reservation, fine/waiver, audit) — detailed ER modeling in Chapter 9; D-02 audit records for every state change and waiver.

Appendices: glossary; worked fine examples; open issues — none (all resolved or decided before baseline).

This extract is the artifact every later chapter consumes: Chapter 7 estimates from it, Chapter 9 models its data, Chapter 10 designs to it, Chapter 14 derives tests from its examples, Chapter 16 changes it under control.

## Numerical Example

### Example 1 — RTM Coverage: Finding the Unverified Requirements

Concept/purpose: every baselined requirement must reach at least one test; the RTM makes gaps visible. Variables: total requirements T = 32; requirements with ≥ 1 test mapped M = 30.

- Test coverage of requirements = M / T x 100 = 30 / 32 x 100 = 93.75%

- Unmapped = T - M = 2

Step-by-step: the two unmapped rows are R-22 (handover drill) and R-24 (availability log) — both are NFRs verified by drills/monitoring, not unit tests, and were overlooked. Action: schedule T-22 (handover drill with next year's team) and T-24 (uptime log review) so coverage reaches 100% before system test exit (Chapter 14's gate). Interpretation: 93.75% sounds good; the 6.25% gap is exactly where "we thought it was covered" failures live. Limits: coverage counts links, not test quality — a mapped but weak test is a separate problem (Chapter 14).

### Example 2 — Requirements Volatility: Reading the Churn

Concept/purpose: measure how much the baseline moves, to distinguish healthy early settling from instability. Formula (state the convention):

- Volatility (%) = (added + changed + deleted) / baseline requirement count x 100

- (per period; denominator = count at period start)

LibMS weeks 3–5: baseline 32; 4 changed, 2 added, 1 deleted.

Volatility = (4 + 2 + 1) / 32 x 100 = 7 / 32 x 100 = 21.875% ~ 21.9%

Interpretation: ~22% churn in the first two weeks after baseline is normal — design and early coding expose realities (the hold-expiry family, the lost-found rule). Warning rule: if volatility stays high for several consecutive periods, suspect unstable elicitation or a moving domain; re-open elicitation rather than patching the SRS forever. Limits: no universal threshold; compare against the project's own trend, and always via change control — volatility is a metric, not a permission to skip the CR flow.

## Comparison

### Elicitation vs Analysis vs Specification vs Validation (the required four-way)

| Dimension | Elicitation (Ch. 5) | Analysis (Ch. 6) | Specification (Ch. 6) | Validation (Ch. 6) |
| --- | --- | --- | --- | --- |
| Question | What do stakeholders need? | Do the needs fit together; what's missing? | How do we state it precisely and verifiably? | Is this the right system for them? |
| Input | Stakeholders, documents, observation | Elicitation package | Analyzed set | Draft SRS |
| Output | Notes, candidates, glossary, conflict log | Resolved, modeled, prioritized set | SRS draft | Confirmed, baselined SRS |
| Conflict stance | Detect and flag | Negotiate and resolve | Encode the resolution | Confirm with sources |
| Failure mode | Missed/tacit knowledge | Inconsistency, gaps | Ambiguity, untestability | Wrong system signed |

### SRS vs Design Document

| Dimension | SRS | Design document |
| --- | --- | --- |
| Question | What / how well | How |
| Content | FRs, NFRs, interfaces, constraints | Architecture, modules, data structures, algorithms |
| Author | Requirements engineer + stakeholders | Designers/architects |
| Changes when | Needs change (CR flow) | Solution strategy changes |
| Example | "Compute fine per rulebook" | "fine.py with holidays table and cap" |

### Walkthrough vs Inspection

| Dimension | Walkthrough | Inspection |
| --- | --- | --- |
| Formality | Informal, author-led | Formal, moderator-led, roles defined |
| Goal | Understanding, feedback | Defect detection against checklist |
| Preparation | Optional | Mandatory individual preparation |
| Output | Comments, learning | Defect log, rework, follow-up verification |

## Advantages and Limitations

Advantages of disciplined analysis + SRS: the artifact chain gets a trustworthy root; gaps and conflicts are removed at sentence-price; five audiences share one agreement; estimation, design, and testing become derivable rather than guessed; change becomes manageable via baseline + RTM; handover (LibMS's existential need) becomes possible.

Limitations, honestly: an SRS is a snapshot of understanding — it decays as the domain moves, hence change control and volatility monitoring; formal completeness is asymptotic (you can never prove you found every requirement); heavyweight SRS ceremony can crush a 12-day project — right-size (the notice-board fragment is one page, LibMS is ~10–15 pages, an aircraft system is hundreds); and a perfect SRS cannot rescue a project whose stakeholders won't engage — validation needs real people, not signatures.

## Common Beginner Mistakes

- "The SRS is a feature list." No qualities, interfaces, exceptions, or constraints = half a contract.

- "The SRS should name the database/language." Design leakage; the what/how boundary is the SRS's spine.

- "Analysis is just re-reading the notes." Analysis models, negotiates, and completes; re-reading finds nothing structural.

- "Verification and validation are the same." Right-writing vs right-thing; different techniques, different failures.

- "NFRs can be adjectives." "Reliable/fast/friendly" without target+method is unfalsifiable noise.

- "Requirements without exception paths are fine." The day-4 hole is the canonical counterexample.

- "Signatures mean validation." Validation is scenarios walked with sources; signatures without walkthrough are theater.

- "The RTM is paperwork for audits." It is the impact-analysis engine; without it, every change is archaeology.

- "Baseline means frozen forever." Baseline means change-controlled, not immutable; the CR flow exists precisely to evolve it.

- "TBDs are okay at baseline." An SRS with open issues is not baselined; resolve or decide-defer first.

- "High volatility means failure." Early churn is normal; persistent churn is the warning; read the trend, not one number.

- "One organization scheme per project is arbitrary." It is a choice — but mixing schemes mid-document destroys modifiability.

Find the Mistake. Correct each SRS line: (a) "The system shall be reliable." (b) "The system shall use MySQL." (c) "Reservations: hold 3 days." (d) "All members can borrow any book." (e) "Other requirements: see later." (Answers: (a) → R-20/R-24 style target+method; (b) design leakage — move to design; SRS states the constraint only if imposed; (c) add R-08 expiry behavior; (d) conflicts with glossary + R-03/R-11 — rewrite per rules; (e) TBD — resolve before baseline.)

## Academic Perspective

Definitions to reproduce: SRS (830/29148, identified); requirements analysis; traceability; baseline; verification vs validation. The eight good-SRS characteristics with one check method each — a perennial 10-mark question. The SRS structure (three sections + subsections) — draw it as an outline and explain each section's job.

High-frequency long answers: "Explain the structure and characteristics of a good SRS"; "Differentiate elicitation, analysis, specification, validation"; "Explain requirements modeling (use cases, scenarios) with an example"; "Explain traceability and the RTM with a sample matrix"; "Explain requirements change management."

Traps that separate grades: what vs how; NFR measurability; verification ≠ validation; baseline ≠ frozen; TBD ≠ baselined; IEEE 830 superseded by 29148 (cite correctly); RTM coverage counts links not quality; volatility denominator convention stated; domain rules appear as FR+domain hybrids (R-06) — say so.

Industry perspective: real teams write SRS-shaped artifacts under many names — PRDs, epics with acceptance criteria, story maps with NFR sections. Agile teams keep them lightweight and living (Chapter 17), but the criteria (testable, consistent, traced, change-controlled) do not change; a backlog without acceptance criteria is the opening story's SRS in disguise.

## Practical Application

Exercise (Apply). Take your Chapter 5 elicitation package (or LibMS's). Produce: (1) an organized, attributed requirement set (≥ 12 items); (2) one fully dressed use case with ≥ 3 alternates; (3) a state/event table for one entity with ≥ 2 gaps found and filled; (4) a one-page SRS fragment (intro, overall, ≥ 6 FRs, ≥ 3 measurable NFRs, 1 interface, 2 constraints); (5) an RTM with ≥ 6 rows and a coverage calculation; (6) one negotiation record (interests → options → decision → rationale); (7) one CR with impact analysis via your RTM.

### Laboratory Exercise 6 — Prepare an SRS and a Requirements Traceability Matrix

- Objective: Produce a professional SRS + RTM — portfolio items 4 and 5 of the course laboratory.

- Background theory: §6.2–6.14; Chapters 4–5 artifacts.

- Required tools: Word processor/spreadsheet; the §6.6 template; a customer representative (or persona) for validation. No coding.

- Procedure: (1) Analyze your Chapter 5 package: classify, organize, model (use case + state/event), negotiate one conflict. (2) Draft the SRS in the standard structure; every NFR gets target+method; every FR gets an exception path; no TBDs. (3) Run a peer inspection with the §6.13 checklist; log and fix defects. (4) Validate with the customer via two scenarios; record corrections. (5) Baseline v1.0. (6) Build the RTM (source → requirement → design placeholder → test placeholder → status); compute coverage; close gaps. (7) Process one change request through the CR flow.

- Expected output: 6–10 page SRS + RTM + inspection defect log + validation record + one CR record.

- Sample reference output (excerpt): R-4 (NFR): list loads ≤ 2 s on LAN, 95th percentile over 20 loads. RTM: R-4 → D-02 list view → (code TBD at design) → T-04 timed loads → baselined. Inspection finding: "fast" removed; method added.

- Viva questions: Why must the SRS avoid design decisions? What makes an NFR verifiable? What does the RTM give you during a change? Verification vs validation in one sentence each? Why is a TBD incompatible with a baseline?

- Assessment criteria (10): structure completeness (2), testability of every requirement (3), modeling gap-finding (2), RTM correctness + coverage (2), inspection/validation records (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define an SRS and name the standard that supersedes IEEE 830.

- List the eight characteristics of a good SRS.

- What is the what/how boundary?

- Define a requirements baseline.

- What does an RTM link, end to end?

- Verification asks one question; validation asks another. State both.

- What is requirements volatility?

### Short Answer (4–5 marks)

- Explain state/event coverage with a 3×3 example and one gap you fill.

- Why must every NFR carry a measurement method? Convert "user-friendly."

- Explain the inspection stages and roles; why are defects logged, not fixed, in the meeting?

- Explain the CR flow and the RTM's role in impact analysis.

- Distinguish SRS from design document with two examples each.

- Why is "TBD" incompatible with a baseline?

### Long Answer (10–15 marks)

- Explain the structure of an SRS with the purpose of each section; illustrate with a fragment for a system of your choice.

- Explain the eight characteristics of a good SRS with a check method and a violation example for each.

- Differentiate elicitation, analysis, specification, and validation (four-way table); explain why each fails differently.

- Explain requirements modeling (use cases, scenarios, state/event coverage) and show how each finds a different class of gap.

- Explain traceability and the RTM; show a sample matrix and compute coverage for 40 requirements with 36 mapped.

### Comparison Questions

- Verification vs validation (five dimensions).

- SRS vs design document.

- Walkthrough vs inspection.

### Application-Based Questions

- An SRS says "hold reserved books for 3 days." Use state/event coverage to find the missing requirement and write it.

- A stakeholder demands email notices; scope excludes email. Write the negotiation record (interests, options, decision, rationale).

- R-06's fine rate changes to ₹2/day. Use the RTM to list everything that must be revisited, and draft the CR.

### MCQs (with answers and explanations)

- The SRS primarily states: (a) how the system is built (b) what the system must do and how well (c) the test plan (d) the project schedule.

- "The system shall use PostgreSQL" in an SRS is: (a) a constraint always (b) design leakage unless imposed (c) an NFR (d) a domain rule.

- Which is NOT a good-SRS characteristic? (a) verifiable (b) ambiguous (c) traceable (d) consistent.

- Validation asks: (a) are requirements well-formed (b) are these the right requirements (c) is the code correct (d) is the design modular.

- The RTM's change-impact use relies on: (a) forward links to design/code/tests (b) the glossary (c) MoSCoW (d) volatility.

- A baseline is: (a) frozen forever (b) approved and change-controlled (c) a draft (d) a test plan.

- In an inspection, defects are: (a) fixed in the meeting (b) logged, then reworked and followed up (c) ignored (d) voted on.

- 30 of 32 requirements mapped to tests gives coverage: (a) 93.75% (b) 90% (c) 96.25% (d) 100%.

- Volatility of 21.9% two weeks after baseline most reasonably means: (a) project failure (b) normal early settling; watch the trend (c) skip change control (d) delete requirements.

- IEEE 830-1998 is superseded by: (a) ISO 9001 (b) ISO/IEC/IEEE 29148:2018 (c) IEEE 12207 (d) CMMI.

Answer key: 1-b (§6.5). 2-b — unless externally imposed, it's a design decision (§6.5). 3-b — unambiguous is the characteristic. 4-b (§6.12). 5-a (§6.11). 6-b (§6.14). 7-b (§6.13). 8-a — 30/32 = 93.75%. 9-b (Numerical Example 2). 10-b (§6.5).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is an SRS? Explain its structure and the characteristics of a good SRS. (15)

- Differentiate requirements elicitation, analysis, specification, and validation. Explain requirements modeling with examples. (12)

- Explain requirements traceability and the RTM with a sample matrix. Explain requirements change management. (12)

- Write short notes: (i) verification vs validation (ii) state/event coverage (iii) requirements volatility. (3×4)

## Numerical Exercises

Exercise 1. An SRS has 40 requirements; 36 are mapped to tests in the RTM. Compute coverage and the gap count; name two plausible NFR types that often end up unmapped and the verification instruments that close them.

- Hint 1: Coverage = mapped ÷ total.

- Hint 2: 36/40; gaps = 40 − 36.

- Hint 3: Which qualities are checked by drills/logs rather than unit tests?

- Final solution: 90%; 4 gaps. Typical unmapped: maintainability (handover drill) and availability/recoverability (uptime log, restore drill). Add drill/monitoring test entries to reach 100% before test-exit gate.

Exercise 2. Baseline 50 requirements. Period 1: 3 added, 5 changed, 2 deleted. Period 2: 1 added, 3 changed, 0 deleted. Compute volatility per period (denominator = period-start baseline) and interpret the trend.

- Hint 1: Sum added+changed+deleted per period.

- Hint 2: 10/50; then 4/50 (state the denominator convention).

- Hint 3: Compare the two percentages.

- Final solution: Period 1 = 20%; Period 2 = 8%. Trend improving — the baseline is settling. If instead it stayed ≥ 20% for several periods, re-open elicitation/domain analysis rather than patching forever. Convention stated; no universal threshold.

## Diagram-Based Exercises

- Design This: Draw the package-to-baseline pipeline with all three feedback arrows; label the artifact on each forward arrow.

- Design This: Draw the traceability chain for R-07 (source → requirement → design → code → tests) and mark which direction answers "why?" and which answers "where?"

- Find the Mistake: A pipeline shows Draft SRS → Baseline with no verification or validation nodes. Name the two missing checks and the failure each prevents.

- Complete: A state/event table for a member (states: active, blocked, expired; events: issue, pay-dues, graduate) has three empty cells. Fill them with requirements or explicit rejection rules.

## Case Study

### LibMS — Chapter 6 Installment: The Validation Session and the First Changes

The walkthrough (week 3, before baseline). The team reads the draft SRS back to the librarian and accounts office using scenarios S1–S3. Three findings: (1) R-09's draft was silent on overdue loans — clarified: renewal refused if overdue (the scenario forced it); (2) the accounts office asks that the dues list include member phone numbers — logged as a candidate change, not silently added; (3) R-01's "≈ 1 s" had no measurement rule — fixed to 95th-percentile-over-100-searches. The inspection had already caught two blacklist words and one glossary inconsistency. Baseline v1.0 is issued at M2 with zero open issues; the RTM goes live.

CR-01 (week 4): dues list phone numbers. Impact via RTM: R-12b → D-10 reports → reports module → T-12b; effort ≈ 0.2 pw. Decision (sponsor + librarian + lead): approve — small, serves accounts' interest, fits within the accepted zero-buffer risk with weekly tracking. SRS → v1.1; RTM updated; all notified; affected section re-verified.

CR-02 (week 4): SMS notices. Impact: new interface, new cost, scope exclusion. Decision: defer to v2 backlog with rationale and revisit date (post-handover). The Won't list holds; the request is archived, not lost.

The baseline is alive: two requests, two decisions, two records, zero silent changes. This is what "baselined" means in practice.

Improve the Design. CR-01 was approved into a zero-buffer plan. Write the one-line risk-acceptance entry the sponsor should sign, and name the weekly tracking signal that would trigger re-negotiation (hint: milestone M4/M5 slip indicators from Chapter 2).

## Interview Questions

- "What is an SRS and what makes it good?" — The what/how-well contract; eight characteristics; testability trick; what vs how boundary.

- "Elicitation vs analysis vs specification vs validation?" — Discover → make coherent → state precisely → confirm with sources; four-way table; different failure modes.

- "How do you find missing requirements?" — Use case alternates, scenarios, state/event coverage; the day-4 hold example; glossary cross-checks.

- "Verification vs validation?" — Requirements right (reviews/checklists) vs right requirements (stakeholder scenarios/sign-off); both needed.

- "What is an RTM and why maintain it?" — Source→requirement→design→code→test links; coverage and change-impact; stale RTM lies confidently.

- "How do you handle requirements change?" — Baseline + CR flow: impact via RTM → decision body → update/version/notify → re-verify; volatility as a trend metric, not a permission.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you state the four-way distinction and each activity's failure mode? (§6.1, Comparison)

- Can you dress a use case with ≥ 3 alternates and fill a state/event table? (§6.4)

- Can you write an FR with exception paths and an NFR with target+method? (§6.7–6.8)

- Can you recite the eight characteristics with a check method each? (§6.10)

- Can you build an RTM row and compute coverage, closing gaps? (§6.11, Numerical 1)

- Can you run the CR flow for a rate change using the RTM? (§6.14)

- Can you explain verification vs validation with one technique each? (§6.12)

- Can you interpret 21.9% volatility correctly? (Numerical 2)

## Connection With Previous and Next Chapters

Chapter 5 supplied the raw package; this chapter made it a baselined, traced, validated contract — LibMS SRS v1.0 exists at M2, with conflicts resolved, gaps filled, and change control live. The immediate next question is managerial and quantitative: given this specification, how much effort, time, and money will it take, and how do we schedule 3 students across 10 weeks? Chapter 7 — Software Project Planning, Scheduling and Estimation — consumes the SRS to build the WBS, estimate size and effort (LOC, function points, COCOMO), and schedule with Gantt, PERT, and CPM. The rough figures of Chapters 4–6 now become real estimates.

## Learning Objectives (recorded)

- Explain requirements analysis and distinguish it sharply from elicitation, specification, and validation.
- Classify and organize requirements, and assign each a complete attribute set (ID, type, source, priority, status, acceptance criterion).
- Negotiate and resolve conflicts using interests behind positions, and document the rationale.
- Use use case modeling, scenario modeling, and state/event coverage to find gaps that prose hides.
- Write a professional SRS: structure, functional requirements, measurable non-functional requirements, external interfaces, and constraints.
- Evaluate an SRS against the characteristics of a good SRS (correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable).
- Build and use a Requirements Traceability Matrix (RTM) for coverage and change-impact analysis.
- Distinguish verification from validation, run reviews/inspections, and operate change management against a baseline.

## Key Takeaways (recorded)

- Requirements analysis turns Chapter 5's package into a coherent set: classify and organize with full attributes; model with dressed use cases, scenarios, and state/event coverage to expose gaps (the hold-expiry hole becomes R-08); negotiate conflicts at the interest level and record decisions (fines, loan limits, renewal, lost books, the cut line). The SRS then states the agreement precisely — functional requirements with exception paths and worked examples, NFRs with target+condition+method, interfaces and constraints — in the classic three-section structure, satisfying the eight quality characteristics. Verification (inspection with checklist) checks the requirements are written right; validation (scenario walkthrough with sources) checks they are the right requirements; only then is the SRS baselined (v1.0 at M2). The RTM carries traceability forward and backward, enabling coverage checks (93.75% → close the two drill gaps) and change-impact analysis; the CR flow keeps the baseline alive and honest (CR-01 approved, CR-02 deferred), with volatility read as a trend. The artifact chain now has a trustworthy root: Chapter 7 can estimate from a real specification.
- Analysis resolves and completes; elicitation discovers and flags; specification states; validation confirms. Four activities, four failure modes.
- Model to find gaps: use case alternates, scenarios, state/event coverage — prose hides what tables expose.
- Negotiate at interests, not positions; document decisions and rationale; never silently pick winners or drop scope.
- The SRS is the what/how-well contract; design leakage and feature-list-only are its two classic corruptions.
- Every NFR needs target + condition + measurement method; every FR needs exception paths; draft the test while writing the requirement.
- Eight characteristics: correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable.
- Verification = requirements right; validation = right requirements; signatures without walkthrough are theater.
- The RTM is the impact-analysis engine; coverage counts links, not quality; a stale RTM lies.
- Baseline = change-controlled, not frozen; CR flow: impact → decision → update/notify → re-verify; no TBDs at baseline.

## Self-Assessment (recorded)

- 1 What Is Requirements Analysis?
- 2 Classification, Organization, and Requirement Attributes
- 3 Negotiation and Conflict Resolution
- 4 Requirements Modeling: Finding What Prose Hides
- 5 What Is an SRS, and What Is It For?
- 6 Structure of an SRS Document
- 7 Writing Functional Requirements: Precision and Exceptions
- 8 Writing Non-Functional Requirements: Measurable or Worthless
- 9 External Interfaces and Constraints
- 10 Characteristics of a Good SRS

