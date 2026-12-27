---
lesson_id: SOFTWARE-ENGINEERING-CH01-L09
title: "Chapter 9 — Software Analysis and Modeling"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 44
order: 9
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-9-software-analysis-and-modeling"
---

**Summary.** Chapter 9 — Software Analysis and Modeling
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain the purpose of software analysis and distinguish requirements analysis, analysis modeling, and software design.
- Describe the three analysis views — functional, data, behavioral — and functional decomposition.
- Draw correct Data Flow Diagrams: symbols, rules, context diagram, Level 0, Level 1, balancing, and further decomposition.
- Write a data dictionary and process specifications (structured English).
- Model decision logic with decision tables and decision trees, and check rule completeness.
- Build an Entity Relationship (ER) model with entities, attributes, relationships, and cardinality.
- Model behavior with state-based fundamentals (states, events, transitions, actions).
- Explain object-oriented analysis fundamentals (objects, responsibilities, collaborations) and contrast structured vs OO analysis.
- Transform requirements into analysis models and document the analysis package with traceability.

---

# Chapter 9 — Software Analysis and Modeling

Continuity note: Chapters 5–6 produced the baselined SRS (what LibMS must do); Chapters 7–8 planned and managed the work. But the SRS is prose and tables — it does not yet show the problem's structure: how data moves, what entities exist and how they relate, what rules govern decisions, how a book's state changes. This chapter builds the analysis models that make the problem visible and precise — the bridge from requirements to design. Chapter 10 will then design the solution; Chapter 12 will express object-oriented models in UML. Here we establish the modeling concepts first, with structured analysis (DFD, ER, decision tables, states) and object-oriented analysis fundamentals.

## Why This Chapter Matters

Software is invisible (Chapter 1). Without models, a team carries the problem's structure in their heads — and heads disagree, forget, and leave. Analysis models are the first visible, checkable representation of the problem: a DFD exposes a missing data flow, an ER model exposes a missing relationship, a decision table exposes a missing rule, a state model exposes the day-4 hold hole (Chapter 6). They are also the direct input to design: the ER model becomes the database, the DFD processes become modules, the state model becomes control logic. Skipping analysis means designing from prose — and discovering structural defects in code, at Chapter 1's highest prices.

## Prerequisites

Chapter 6: SRS, glossary, use cases, state/event coverage, data entities seeded (D-01). Chapter 5: requirement types, domain rules. Chapter 2: artifact chain. No programming required; the fine formula and loan rules from Chapters 5–6 are used throughout.

## Start With a Real-World Problem

### The System That Forgot a Relationship

A team builds a library system straight from the SRS prose. The code works in demos. Then, in production:

- A member reserves a book, but the system cannot tell which title the reservation is for — because the data model linked reservations to copies, not titles, and a title has many copies. The relationship was wrong, and nobody drew it.

- Returning a book computes a fine, but the fine has no link to the loan it belongs to — so a member with two late books gets one merged, wrong fine. A missing relationship, invisible in prose.

- The "issue" function reads the member record but never checks the loan limit — a missing data flow between the issue process and the loan store. No DFD, so nobody saw the gap.

- A reserved book returned to the shelf has no defined behavior on day 4 (Chapter 6's hole) — no state model, so the exception lived only in a clerk's head.

Every one of these is a structural defect — in data, flow, rules, or state — that a model would have exposed on paper, for free, before a line of code.

Identify the Problem. Classify each bullet: which is a data modeling failure (ER), a functional/flow failure (DFD), a decision-logic failure (decision table), a behavioral failure (state model)? Each maps to a modeling view below.

Predict. For the reservation bug: should a reservation attach to a title or a copy? Reason from the domain (a member wants "this book," any copy) before reading §9.9.

## Intuition

### Three Maps of the Same Territory

A city can be mapped three ways: a road map (how things move), a parcel map (what things exist and who owns them), and a transit-state map (where a bus is in its route: depot → in-service → at-stop → out-of-service). Each map answers a different question; none alone is the city.

Software analysis draws the same three maps of the problem:

- Functional model (DFD): how data moves through processes — the road map.

- Data model (ER): what entities exist and how they relate — the parcel map.

- Behavioral model (states): how an entity changes state in response to events — the transit map.

A decision table is a zoomed-in map of one intersection's rules. The opening disaster happened because the team navigated by prose alone — no maps — and drove straight into missing relationships and flows. Models make the territory inspectable before you build on it.

## Core Concept

### 9.1 What Is Software Analysis? Purpose and Boundaries

Definition. Software analysis is the activity of building models of the problem domain — its data, functions, behavior, and rules — to understand and verify the problem structure before designing a solution.

Three-way distinction (exam-critical):

| Activity | Question | Orientation | Output |
| --- | --- | --- | --- |
| Requirements analysis (Ch. 6) | What must the system do, and is it consistent/complete? | Problem + agreement | SRS |
| Analysis modeling (this chapter) | What is the structure of the problem (data/flow/behavior/rules)? | Problem domain | Analysis models (DFD/ER/states/decisions) |
| Software design (Ch. 10–11) | How will we build the solution? | Solution | Architecture, modules, interfaces |

Analysis models the problem; design creates the solution. The ER entity "Loan" is a problem-domain concept; the database table with indexes and the LoanService class are design. Keeping analysis solution-free is what makes it a stable bridge: the problem changes slowly, the solution strategy may change often.

The three views (functional, data, behavioral) plus decision logic together form the analysis model; each catches a different defect class (the opening story).

### 9.2 Structured Analysis and Functional Decomposition

Structured analysis is a family of methods that model a system as processes transforming data, with data structure modeled separately (ER) and behavior via states. Its hallmarks: top-down functional decomposition, DFDs, data dictionary, process specs.

Functional decomposition splits the system's function into sub-functions, recursively, until each leaf is simple enough to specify directly:

- Library Management System

- ├── Manage Catalogue & Search

- ├── Manage Members

- ├── Manage Circulation

- │   ├── Issue Book

- │   ├── Return Book

- │   └── Renew Loan

- ├── Compute Fines & Waivers

- ├── Manage Reservations & Holds

- └── Generate Notices & Reports

Reading the tree: each node is a function (verb phrase), not a work task. Distinguish this from the WBS (Chapter 7): the WBS decomposes work to do; functional decomposition decomposes what the system does. The DFD levels (§9.3–9.5) are the data-flow picture of this same decomposition.

### 9.3 Data Flow Diagrams: Symbols, Rules, Context Diagram

A DFD shows how data flows between external entities, processes, and data stores. It shows data movement, not control flow — no decisions, no sequencing, no loops. (DFD ≠ flowchart: a flowchart shows control/order; a DFD shows data transformation.)

Notation convention used here (Yourdon/DeMarco-style, stated once):

- [ENTITY]        external entity (source/sink of data) - rectangle

- (n.n Name)      process (transforms data) - circle/bubble, numbered, verb phrase

- =Dn Name=       data store (resting data) - open rectangle, noun

- --label-->      data flow (named data in motion) - arrow

The rules (exam-favorite; violations are the classic mistakes):

- Every process has ≥1 input and ≥1 output. Input-only = black hole; output-only = miracle (spontaneous generation). Both are errors.

- Data stores connect only to processes — never directly to an external entity or another store.

- External entities connect only to processes — never directly to a store or another entity.

- Every flow, process, store, entity is named (flows = data noun; processes = verb phrase).

- Balancing: a child diagram's net inputs/outputs must match its parent process's.

- No control flow, no decision logic, no material flows.

Context diagram (Level 0 / context): the whole system as a single process (0) with its external entities and net flows; no data stores shown.

- [MEMBER] ---- search query / reservation request ----> +---------+

- <--- results / hold notice / status --------- |    0    |

- |  LibMS  |

- [COUNTER STAFF] -- issue/return/renew scans ---------> |         |

- <------- due slip / fine / confirmation ----- |         |

- |         |

- [LIBRARIAN] ---- rules / waiver / report request ----> |         |

- <------- overdue list / reports ------------- |         |

- |         |

- [COLLEGE ERP] -- member data file -------------------->|         |

- [IT CELL] <----- import error report ----------------- |         |

- |         |

- [ACCOUNTS] ----- dues request -----------------------> |         |

- <------- consolidated dues list ------------- +---------+

What it represents / why: the system boundary and everything that crosses it. Components: five external entities, one process, labeled data flows. Flow: inputs enter process 0, outputs leave. If a component is missing: a missing entity (e.g., Accounts) means a missing interface and missing requirements. Limitation: it hides all internal structure — that is Level 0's job. Rules check: single process, no stores, all flows named, entities only connect to the process. ✓

### 9.4 Level 0 DFD

Level 0 decomposes process 0 into the major processes, adds data stores, and keeps the external flows balanced with the context:

- [MEMBER] --search--> (1.0 Catalogue & Search) <==read==> =D1 Titles/Copies=

- [ERP] --member file--> (2.0 Manage Members) ==write==> =D2 Members=

- (2.0) --import error--> [IT CELL]

- [STAFF] --scans--> (3.0 Circulation) <==read/write==> =D3 Loans= =D1 Copies= =D2 Members=

- (3.0) --return info--> (4.0 Fines & Waivers)

- (3.0) --hold trigger--> (5.0 Reservations)

- (3.0) --due slip/confirm--> [STAFF]

- [LIBRARIAN] --waiver--> (4.0) <==read==> =D5 Fines/Waivers= =D7 Holidays= =D1 price=

- (4.0) --fine amount--> [STAFF]

- [MEMBER] --reserve--> (5.0 Reservations) <==read/write==> =D4 Reservations=

- (5.0) --hold notice/status--> [MEMBER]

- [LIBRARIAN]/[ACCOUNTS] --report req--> (6.0 Notices & Reports)

- <==read==> =D3 Loans= =D5 Fines= =D2 Members=

- (6.0) --overdue list/dues list--> [LIBRARIAN]/[ACCOUNTS]

- (3.0)(4.0)(5.0) ==write audit==> =D6 Audit=

What it represents / why: the system's major functions, the data they transform, and the stores they read/write — the internal structure behind the context boundary. Components: six processes, seven stores, the external entities. Flow: data enters from entities, is transformed by processes, rests in stores, and leaves as outputs; audit is written by the transactional processes. If a component is missing: no D6 audit → no traceability of waivers/state changes (R-15, D-02); no D7 holidays → wrong fines (the domain rule). Rules check: every process has input and output; stores connect only to processes; entities only to processes; external flows match the context (balancing). Limitation: schematic layout — the flow table below gives precision; complex DFDs are drawn in tools, but the rules are identical.

Flow table (precision companion):

| From → To | Data flow |
| --- | --- |
| MEMBER → 1.0 | search query |
| 1.0 → MEMBER | results + availability |
| ERP → 2.0 | member data file |
| 2.0 → D2 | member records |
| STAFF → 3.0 | issue/return/renew scans |
| 3.0 → 4.0 | return info (dates, copy) |
| 4.0 → STAFF | fine amount |
| 3.0 → 5.0 | hold trigger (returned queued copy) |
| 5.0 → MEMBER | hold notice / reservation status |
| 6.0 → ACCOUNTS | consolidated dues list |
| 3.0/4.0/5.0 → D6 | audit records |

### 9.5 Level 1 DFD, Balancing, and Further Decomposition

Level 1 decomposes one Level-0 process. Decomposing 3.0 Circulation:

- [STAFF] --member+copy scan--> (3.1 Validate Member & Copy)

- reads =D2 Members= =D1 Copies= ; checks loan limit (R-11), status

- --invalid--> refusal to [STAFF]

- --valid issue--> (3.2 Issue Book)

- writes =D3 Loans= ; updates =D1 Copies= ; due slip -> [STAFF]

- --return scan--> (3.3 Return Book)

- reads/closes =D3 Loans= ; updates =D1 Copies=

- --return info--> (4.0 Fines)   [parent boundary]

- --hold trigger--> (5.0 Reservations) [parent boundary]

- --renew req--> (3.4 Renew Loan)

- checks =D4 Reservations= (no queue) + not overdue (R-09)

- updates =D3 Loans= ; new due date / refusal -> [STAFF]

Balancing check: the parent 3.0's boundary flows were — inputs: scans (issue/return/renew) from STAFF; outputs: due slip/confirmation/refusal to STAFF, return info to 4.0, hold trigger to 5.0; store access: D1, D2, D3 (and D4 for renew). The child 3.1–3.4 collectively have exactly these boundary flows. ✓ If a child introduced a new external flow not in the parent, the diagrams are unbalanced — an error.

Further decomposition: a leaf process (e.g., 3.3 Return) could decompose again (3.3.1 close loan, 3.3.2 trigger fine, 3.3.3 trigger hold) if still complex. Stop decomposing when a process is simple enough for a one-page process specification (§9.7). Numbering encodes the hierarchy: 3.0 → 3.1 → 3.1.1.

Find the Mistake. A student's DFD shows: (a) process "Compute Fine" with an output but no input; (b) an arrow from [MEMBER] directly to =D3 Loans=; (c) a diamond "is overdue?" inside the DFD; (d) a child flow not present in the parent. Name each violation. (Answers: (a) miracle; (b) entity-to-store; (c) control flow in a DFD; (d) unbalanced.)

### 9.6 Data Dictionary

Definition. A data dictionary is the central, precise definition of every data flow, data store, and data element in the DFDs — the single source of truth for data meaning, composition, and validation. It is the seed of the database design (Chapter 10) and the glossary's formal extension.

Composition notation (Yourdon-style):

- =   is composed of / equals

- +   and (concatenation)

- [ | ]  selection (one of)

- { }  repetition

- ( )  optional

LibMS entries:

- member        = member_id + name + member_type + status + (phone) + (email)

- member_type   = [student | faculty]

- loan          = loan_id + member_id + copy_id + issue_date + due_date

- + (return_date) + renewal_count

- fine          = fine_id + loan_id + chargeable_days + amount + fine_status

- fine_status   = [due | paid | waived]

- reservation   = res_id + member_id + title_id + queue_position + res_status

- + (hold_expiry)

- due_slip      = member_id + copy_id + due_date

What it represents / why: exact data structure so builders and testers agree on fields, types, optionality. Components: each entry names a flow/store and its composition. If missing: "member record" means different fields to different developers (Team A's incompatible formats, Chapter 2). Limitation: the dictionary defines data, not behavior — process specs and decision tables cover logic. Each element also gets type/length/validation (e.g., member_id: string, 10 chars, unique) in the full dictionary.

### 9.7 Process Specifications (Mini-Specs)

Definition. A process specification describes the logic of a primitive (leaf) DFD process — what it does to transform inputs to outputs — using structured English, decision tables, or decision trees.

Structured English example (process 4.0 Compute Fine, R-06):

- COMPUTE FINE:

- INPUT: return_date, due_date, holiday_calendar, copy_price, waiver_request

- days_late = return_date - due_date

- IF days_late <= 0 THEN

- chargeable_days = 0

- ELSE

- chargeable_days = MAX(0, days_late - 7) - holidays_in_chargeable_window

- ENDIF

- fine = MIN(chargeable_days * 1, copy_price)

- IF librarian_waiver_approved THEN

- record waiver(reason); fine = 0

- ENDIF

- OUTPUT: fine, chargeable_days, fine_status

What it represents / why: the exact transformation rule, unambiguous and testable. Components: inputs, logic, outputs. If missing: the process bubble is a black box; developers guess (Chapter 1's fine fiasco). Limitation: structured English suits sequential logic; for multi-condition combinations, a decision table is clearer (§9.8). The worked examples (a)–(d) from Chapter 6 are this spec's test cases (Chapter 14).

### 9.8 Decision Tables and Decision Trees

When: logic depends on combinations of conditions. A decision table enumerates condition combinations (rules) and the actions for each — guaranteeing completeness and exposing contradictions.

Decision table — fine/waiver logic:

| Conditions / Actions | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| C1: Returned after grace (days_late > 7)? | N | Y | Y | Y |
| C2: Librarian waiver approved? | – | Y | N | N |
| C3: Computed fine > book price? | – | – | Y | N |
| A1: Compute chargeable days (exclude holidays) |  |  | ✓ | ✓ |
| A2: Apply cap at book price |  |  | ✓ |  |
| A3: Record fine, collect |  |  | ✓ | ✓ |
| A4: Record waiver (reason); fine = 0 |  | ✓ |  |  |
| A5: No fine | ✓ |  |  |  |

(– = don't care.)

Decision tree (same logic, graphical):

- Returned after grace (days_late > 7)?

- ├── No ─────────────────────────────────> A5: No fine

- └── Yes

- ├── Librarian waiver approved?

- │   ├── Yes ────────────────────────> A4: Record waiver; fine = 0

- │   └── No

- │       ├── Compute chargeable days (exclude holidays)

- │       └── Computed fine > book price?

- │           ├── Yes ────────────────> A2 cap; A3 collect

- │           └── No ─────────────────> A1; A3 collect

What they represent / why: exhaustive, checkable decision logic. Components: conditions (rows/top), rules (columns/branches), actions. Flow: evaluate conditions → select the matching rule → execute its actions. If missing: an unhandled combination (e.g., waiver + cap) becomes a production bug. Limitation: tables grow as 2^n with n binary conditions; don't-cares and sub-tables manage size. Trees are intuitive but can hide completeness; tables make it explicit.

Numerical check (completeness): 3 binary conditions → 2³ = 8 possible combinations. The 4 rules cover: R1 (C1=N, others don't-care) = 4 combos; R2 (C1=Y,C2=Y) = 2; R3 = 1; R4 = 1 → 4+2+1+1 = 8 = 100% coverage, no overlap. This is exactly the decision-table testing technique formalized in Chapter 14.

### 9.9 Data Modeling: Entity Relationship Diagrams

Definition. An ER model represents the problem's entities (things), their attributes, and the relationships between them with cardinality (how many participate). It is the data-oriented view; it becomes the database schema in design.

LibMS entities and key attributes:

| Entity | Key attributes | PK / FK |
| --- | --- | --- |
| MEMBER | member_id, name, type, status, phone | PK member_id |
| TITLE | title_id, title, author, subject, price | PK title_id |
| COPY | copy_id, barcode, status, condition | PK copy_id; FK title_id |
| LOAN | loan_id, issue_date, due_date, return_date, renewal_count | PK loan_id; FK member_id, copy_id |
| RESERVATION | res_id, queue_position, status, hold_expiry | PK res_id; FK member_id, title_id |
| FINE | fine_id, chargeable_days, amount, status | PK fine_id; FK loan_id |
| WAIVER | waiver_id, reason, date | PK waiver_id; FK fine_id, librarian_id |
| HOLIDAY | date, description | PK date |

Relationships and cardinality (crow's-foot text notation):

- MEMBER          ||--o{  LOAN          : places        (1 member, 0..many loans)

- TITLE           ||--o{  COPY          : has           (1 title, 0..many copies)

- COPY            ||--o{  LOAN          : is-loaned-as  (1 copy, 0..many loans over time)

- MEMBER          ||--o{  RESERVATION   : queues        (1 member, 0..many reservations)

- TITLE           ||--o{  RESERVATION   : is-reserved   (1 title, 0..many reservations)

- LOAN            ||--o|  FINE          : may-incur     (1 loan, 0..1 fine)

- FINE            ||--o|  WAIVER        : may-be-waived (1 fine, 0..1 waiver)

- MEMBER(librarian)||--o{ WAIVER        : authorizes    (1 librarian, 0..many waivers)

Notation: || = exactly one; o{ = zero or many; o| = zero or one. What it represents / why: the data structure and its integrity rules. Components: entities, relationships, cardinalities. The opening bug, fixed: RESERVATION links to TITLE, not COPY — a member reserves "this book" (any copy), so the relationship is MEMBER–TITLE via RESERVATION; COPY is assigned only when a specific returned copy is held. And FINE links to LOAN (one fine per loan), fixing the merged-fine bug. If a relationship is missing: orphan records, wrong joins, lost meaning. Limitation: ER models structure, not behavior or process — DFDs and states cover those. Cardinality is a business rule: getting it wrong is a requirements defect, not a coding defect.

Think About It. Why is LOAN related to COPY (a physical item) but RESERVATION to TITLE (an abstract book)? Reason from what the member actually wants in each case.

### 9.10 Behavioral Modeling: State-Based Fundamentals

Definition. A behavioral (state) model describes how an entity moves between states in response to events, with guards (conditions) and actions. It captures the time/sequence dimension that DFDs and ER omit. (Full UML state-machine notation is Chapter 12; here, the concepts.)

Book-copy state transition table:

| From state | Event (guard) | To state | Action |
| --- | --- | --- | --- |
| Available | issue (member valid, under limit) | Issued | create loan, set due date |
| Issued | due date passes | Overdue | flag overdue |
| Issued / Overdue | return (no queue) | Available | close loan, compute fine |
| Issued / Overdue | return (queue exists) | Held | close loan, notify first in queue |
| Held | hold picked up (reservee) | Issued | create loan for reservee |
| Held | hold expiry (queue remains) | Held | offer to next in queue (R-08) |
| Held | hold expiry (queue empty) | Available | release (R-08) |
| Any | declare lost | Lost | stop fine, charge replacement (R-10) |
| Available | damaged detected | Under-repair | record condition (R-13) |
| Under-repair | repair complete | Available | restore |

- [Available] --issue--> [Issued] --due passes--> [Overdue]

- ^                    |  \                      |

- | return(no queue)   |   \ return(queue)       | return

- +--------------------+    v                    v

- |                      [Held] --pickup--> [Issued]

- | hold expiry(empty)     |

- +------------------------+

- [Lost] <--- declare lost (any)      [Under-repair] --repair--> [Available]

What it represents / why: the lifecycle of a copy and every legal transition. Components: states, events, guards, actions, transitions. Flow: an event fires a transition if its guard holds, executing the action. If missing: the day-4 hold hole (Chapter 6) — undefined behavior becomes clerk improvisation. Limitation: state models suit entities with meaningful lifecycles (a copy, a loan, a reservation); not every entity needs one. This table is the direct source of state-transition tests (Chapter 14) and the UML state diagram (Chapter 12).

### 9.11 Object-Oriented Analysis Fundamentals

OO analysis models the problem as objects that combine data (attributes) and behavior (operations), collaborating to fulfill requirements — unlike structured analysis, which separates processes (DFD) from data (ER).

Identifying objects: noun-verb analysis of the SRS/use cases — nouns suggest classes (Member, Title, Copy, Loan, Reservation, Fine, Waiver, Librarian); verbs suggest responsibilities (issue, return, computeFine, reserve, renew, waive). Filter out attributes (name, date) and synonyms; keep domain concepts.

CRC cards (Class–Responsibility–Collaborator) — a lightweight text tool:

- Class: Loan

- Responsibilities:              Collaborators:

- record issue and due date      Member

- compute days late              Copy

- close on return                Fine

- renew if permitted             Reservation

What it represents / why: each class's job and who it works with — the seed of class design (Chapter 10) and UML class diagrams (Chapter 12). Components: class name, responsibilities, collaborators. If missing: responsibilities pile into one "god class," or fall between classes. Limitation: CRC is conceptual; it does not specify attributes/types/visibility (that is design/UML).

Structured vs OO analysis:

| Dimension | Structured analysis | OO analysis |
| --- | --- | --- |
| Core unit | Process + data (separate) | Object (data + behavior together) |
| Primary models | DFD, ER, states, decision tables | Classes, use cases, interactions (UML, Ch. 12) |
| Decomposition | Functional (top-down) | By objects/responsibilities |
| Best fit | Data/process-heavy transaction systems | Complex behavior, GUIs, simulation, evolving domains |
| LibMS fit | Very natural (circulation = data + processes) | Also natural (Loan/Member objects) |

Both are valid; many real projects hybridize (ER for the database, OO for the application). Do not introduce UML notation here — the concepts first; Chapter 12 supplies the diagrams.

### 9.12 Transforming Requirements into Analysis Models; Documentation

The transformation maps each SRS requirement to model elements — this is traceability from specification to analysis:

| Requirement | DFD process | ER entity | Other model |
| --- | --- | --- | --- |
| R-03 catalogue / reference-only | 1.0 | TITLE, COPY | — |
| R-04 member import | 2.0 | MEMBER | data dictionary: member |
| R-05 issue / due date | 3.2 | LOAN | state: Available→Issued |
| R-06 fine formula | 4.0 | FINE | decision table + process spec |
| R-07 reservation / hold | 5.0 | RESERVATION | state: Held |
| R-08 hold expiry | 5.0 | RESERVATION | state transition |
| R-09 renewal | 3.4 | LOAN.renewal_count | decision: queue/overdue |
| R-12 reports | 6.0 | reads LOAN/FINE | — |
| R-15 waiver | 4.0 | WAIVER | decision table |

The analysis documentation package: context + Level 0 + Level 1 DFDs; data dictionary; process specs; decision tables/trees; ER model; state models; (OO) class identification/CRC; and the requirement→model traceability table. This package is the input to design (Chapter 10): ER → database, DFD processes → modules, states → control logic, decision tables → business rules. It also feeds testing (Chapter 14): decision tables → test rules, states → transition tests.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Analysis model | Problem-structure representation | Model of data/function/behavior/rules of the problem domain | DFD/ER/states |
| Structured analysis | Process+data method | Modeling via DFD, ER, data dictionary, process specs | §9.2 |
| Functional decomposition | Top-down function split | Recursive division of system function into sub-functions | §9.2 tree |
| DFD | Data-movement diagram | Graph of processes, flows, stores, entities (no control) | §9.3–9.5 |
| Context diagram | System boundary | Single-process DFD with external entities and net flows | §9.3 |
| Balancing | Parent/child consistency | Child net flows match parent process flows | §9.5 |
| Black hole / miracle | DFD errors | Process with only input / only output | §9.3 rules |
| Data dictionary | Data definitions | Central definition of flows/stores/elements + composition | §9.6 |
| Process specification | Leaf-process logic | Structured English / table / tree for a primitive process | §9.7 |
| Decision table | Combination logic | Conditions × rules → actions; completeness-checkable | §9.8 |
| ER model | Data structure | Entities, attributes, relationships, cardinality | §9.9 |
| Cardinality | How many participate | 1:1, 1:M, M:N participation rule | MEMBER 1—M LOAN |
| State model | Behavior over time | States, events, guards, actions, transitions | §9.10 |
| OO analysis | Objects+behavior | Modeling via objects, responsibilities, collaborations | §9.11 |
| CRC card | Class sketch | Class–Responsibility–Collaborator card | §9.11 |

## Working Principle

How to build the analysis model from the SRS, step by step:

- Choose the approach (structured, OO, or hybrid) by problem nature; LibMS suits structured + a database ER, with OO for the application layer.

- Draw the context diagram: identify external entities and net flows from the SRS interfaces (I-01..I-04) and actors.

- Decompose to Level 0: major functions from functional decomposition; add data stores from the glossary/entities; balance with context.

- Decompose complex processes to Level 1+, balancing each; stop at primitives.

- Write the data dictionary for every flow/store/element; extend the glossary.

- Specify primitives with structured English; use decision tables/trees for combination logic; check rule completeness (2^n).

- Build the ER model: entities, attributes, relationships, cardinality — validate against domain rules (reservation→title!).

- Model behavior for lifecycle entities (copy, loan, reservation): states/events/guards/actions; check state/event coverage (Chapter 6).

- (OO) Identify classes/responsibilities/collaborations via noun-verb + CRC.

- Trace every requirement to model elements; assemble the analysis package; review for consistency across views (a DFD store must appear in ER; a decision-table condition must be in the dictionary).

If a view reveals a gap (a missing flow, relationship, rule, or transition), loop back to the SRS/elicitation — analysis exposes requirements defects cheaply (Chapter 6's economics).

## Diagram and Visual Explanation

### The Requirements → Analysis → Design Bridge

- flowchart TD

- SRS[Baselined SRS: requirements + glossary] --> FN[Functional view: DFD context / L0 / L1]

- SRS --> DA[Data view: ER model + data dictionary]

- SRS --> BE[Behavioral view: state models]

- SRS --> DE[Decision logic: tables / trees / process specs]

- FN --> PK[Analysis model package + traceability]

- DA --> PK

- BE --> PK

- DE --> PK

- PK -->|review for cross-view consistency| RV{Consistent and complete?}

- RV -->|gaps| SRS

- RV -->|yes| DS[Design: architecture, modules, database Ch.10-11]

- PK -. OO view: classes / CRC .-> DS

What it represents. How the SRS feeds four modeling views that combine into a reviewed analysis package, which bridges to design. Why needed. It shows analysis is multi-view and cross-checked, not a single diagram, and that gaps loop back to requirements. Components. The four views (functional/data/behavioral/decision) plus the OO view; the package; the consistency gate. Flow. SRS → views → package → review → design; the gap arrow returns to SRS. If a component is missing: no data view → the reservation bug; no behavioral view → the day-4 hole; no consistency review → views contradict each other. How it helps. It tells the team which view catches which defect class and what artifact design consumes. Limitation. The views overlap and iterate; the bridge is not a one-way pipeline — design questions also reopen analysis.

The three-views map (companion): functional = "how data moves" (DFD); data = "what exists and relates" (ER); behavioral = "how things change" (states); decision logic = "the rules at each step." Every significant requirement should appear in at least the relevant views; cross-view consistency (a store in DFD ↔ entity in ER ↔ element in dictionary) is the review's core check.

## Step-by-Step Example

### A Tiny Analysis: The Notice-Board App

Chapter 2's tiny app, modeled in one page:

- Context: [CLERK] --notice--> (0 Notice Board) --current list--> [STUDENT]

- [HOD] --approval--> (0)

- Level 0: (1 Post) writes =D1 Notices= ; (2 Expire) reads/writes D1 ;

- (3 List) reads D1 --> [STUDENT]

- ER: NOTICE(notice_id PK, title, body, expiry_date, status) ; CLERK 1--M NOTICE

- Data dictionary: notice = notice_id + title + body + expiry_date + status

- status = [current | expired]

- Process spec (2 Expire): IF today > expiry_date THEN status = expired

- State: current --expiry date passes--> expired

Five minutes of modeling; the relationship (clerk posts many notices), the flow (post→store→list), the rule (auto-expire), and the state (current→expired) are all visible and checkable before code. Scale this to LibMS and you have the chapter.

## Practical Software Engineering Example

### The LibMS Analysis Package (Summary)

The full package comprises: the context diagram (§9.3), Level 0 (§9.4) with flow table, Level 1 Circulation (§9.5), the data dictionary (§9.6), the fine process spec (§9.7) and decision table/tree (§9.8), the ER model (§9.9), the copy state model (§9.10), CRC cards for Loan/Member/Reservation (§9.11), and the requirement→model traceability (§9.12).

Cross-view consistency checks performed: every DFD store (D1..D7) appears as an ER entity; every decision-table condition (days_late, waiver, price) is a dictionary element; every state transition maps to a requirement (R-05/06/07/08/10/13); the reservation→TITLE relationship matches R-07's domain semantics. Defects found by modeling (before code): the reservation-to-copy error (fixed to title), the missing loan-limit flow into issue (added to 3.1), the hold-expiry transition (R-08 confirmed). Each was a production bug in the opening story; here each is a paper fix.

Handoff to design: ER → relational schema (Chapter 10 data design); DFD processes → module decomposition; state model → circulation control logic; decision table → fine/waiver business rules; CRC → class responsibilities. The analysis package is the problem frozen in inspectable form; design now chooses the solution.

## Numerical Example

### Decision-Table Completeness and Rule Counting

Concept/purpose: guarantee that every condition combination has exactly one defined action set — no gaps, no contradictions. Variables: n binary conditions → up to 2^n rules; don't-cares (–) collapse combinations.

- n = 3 conditions -> 2^3 = 8 possible combinations

- Rule coverage:

- R1: C1=N, C2=-, C3=-  -> covers 2^2 = 4 combinations

- R2: C1=Y, C2=Y, C3=-  -> covers 2^1 = 2 combinations

- R3: C1=Y, C2=N, C3=Y  -> covers 1

- R4: C1=Y, C2=N, C3=N  -> covers 1

- Total covered = 4 + 2 + 1 + 1 = 8 = 100% ; no overlap -> complete and consistent

Interpretation: the 4-rule table is complete (all 8 combinations handled) and consistent (no combination matches two rules with conflicting actions). Method: count each rule's covered combinations as 2^(number of don't-cares); sum must equal 2^n with no double-counting. Limits: with many conditions, 2^n explodes — use don't-cares, sub-tables, or extended entries; the same counting underlies decision-table test coverage (Chapter 14). For 4 conditions, 2⁴ = 16 combinations must be covered.

## Comparison

### Structured vs OO Analysis

(§9.11 table: core unit, models, decomposition, fit. One-line hook: structured separates process and data; OO unites them in objects.)

### Analysis vs Design

| Dimension | Analysis (Ch. 9) | Design (Ch. 10–11) |
| --- | --- | --- |
| Orientation | Problem domain | Solution |
| Question | What is the structure of the problem? | How will we build it? |
| Artifacts | DFD, ER, states, decisions, CRC | Architecture, modules, schema, interfaces |
| Changes when | The problem changes | The solution strategy changes |
| Example | ER entity "Loan" | Loan table + LoanService class |

### DFD vs Flowchart vs ER

| Dimension | DFD | Flowchart | ER |
| --- | --- | --- | --- |
| Shows | Data movement | Control/sequence | Data structure |
| Has decisions? | No | Yes | No |
| Has order? | No | Yes | No |
| Purpose | Functional model | Procedural logic | Data model |

## Advantages and Limitations

Advantages of analysis modeling: makes the invisible problem inspectable; catches structural defects (data/flow/rule/state) on paper, cheaply; gives design a precise, traceable input; gives testing ready-made test structures (decision rules, state transitions); creates shared understanding across the team and stakeholders; the data dictionary and ER stabilize the database design.

Limitations, honestly: models take effort and skill — a wrong model is confidently wrong; structured DFDs can become bureaucratic for small systems; ER cardinality mistakes are requirements defects in disguise; state models explode for complex behavior; models must be kept consistent across views and current with the SRS (a stale model lies); and over-modeling a trivial system wastes time — right-size to complexity and risk (the notice-board needs one page; LibMS needs a package; an aircraft needs much more).

## Common Beginner Mistakes

- "Analysis = design." Analysis models the problem; design builds the solution. Keep analysis solution-free.

- "DFD is a flowchart." DFD shows data movement, no control/decisions/order; flowchart shows control.

- Black holes and miracles. Every process needs input and output.

- Entity-to-store / store-to-store arrows. Stores and entities connect only through processes.

- Unbalanced levels. Child net flows must match the parent process.

- Control logic in a DFD. No "is overdue?" diamonds; put logic in process specs/decision tables.

- Wrong cardinality. Reservation→COPY instead of TITLE is a domain error, not a coding one.

- Incomplete decision tables. Missing a condition combination = a production bug; count 2^n coverage.

- No state model for lifecycle entities. The day-4 hold hole returns.

- Dictionary drift. DFD stores, ER entities, and dictionary elements must agree.

- UML too early. Establish concepts (objects, states, flows) before notation (Chapter 12).

- Modeling everything deeply. Right-size; trivial systems need light models.

Find the Mistake. An analysis package shows: (a) a DFD process "Generate Report" with only an output arrow; (b) RESERVATION linked to COPY; (c) a decision table with 3 conditions but only 6 of 8 combinations covered; (d) a "Held" state with no exit transition. Name and fix each. (Answers: (a) miracle — add input; (b) link to TITLE; (c) add the 2 missing rules; (d) add hold-expiry/pickup transitions, R-08.)

## Academic Perspective

Definitions to reproduce: software analysis; DFD and its symbols/rules; context diagram; balancing; data dictionary; process specification; decision table; ER model and cardinality; state model; structured vs OO analysis.

High-frequency diagram questions: draw a context + Level 0 + Level 1 DFD for a given system (label everything; obey the rules; balance); draw an ER diagram with cardinality; build a decision table/tree for given rules; draw a state transition diagram. Examiners check the rules (black holes, entity-to-store, balancing) as much as the content.

High-frequency theory: "Differentiate analysis and design"; "Explain DFD levels with balancing"; "Explain structured vs OO analysis"; "Explain the components of an analysis model."

Traps that separate grades: DFD ≠ flowchart; black hole vs miracle; balancing; cardinality as business rule; decision-table completeness (2^n); analysis solution-free; data dictionary composition notation; state guards/actions; OO combines data+behavior.

Industry perspective: real teams model with tools (draw.io, Lucidchart, Enterprise Architect) and often lighter artifacts (ER for the database, user stories + acceptance criteria for behavior, ADRs for decisions). The concepts — flows, entities, rules, states — are universal; the notation and depth are tailored. The reservation-to-title bug happens in professional projects whenever the ER model is skipped.

## Practical Application

Exercise (Apply). For a campus system (lab-equipment booking, mess feedback, lost-and-found): draw a context diagram (≥ 4 entities); a Level 0 DFD (≥ 4 processes, ≥ 3 stores, obey all rules); a Level 1 of one process (balanced); a data dictionary (≥ 5 entries with composition notation); an ER model (≥ 5 entities with cardinality); one decision table (≥ 3 conditions, check 2^n completeness); one state model (≥ 4 states); and a requirement→model traceability table (≥ 6 rows).

### Laboratory Exercise 9 — Create DFDs and ER Models for an Application

- Objective: Produce the analysis model package — portfolio items 9 and 10 (DFDs, ER/data model).

- Background theory: §9.2–9.12; the SRS from Lab 6.

- Required tools: Diagram tool (draw.io) or paper; word processor. No coding.

- Procedure: (1) Context diagram. (2) Level 0 DFD with stores; verify rules + balancing. (3) Level 1 of one process; verify balancing. (4) Data dictionary for all flows/stores. (5) ER model with attributes + cardinality. (6) One decision table + completeness count. (7) One state model. (8) Requirement→model traceability. (9) Peer audit: any black holes, entity-to-store arrows, unbalanced levels, wrong cardinality, missing rules?

- Expected output: 5–8 page analysis package + audit note.

- Sample reference output (excerpt): Context: [CLERK],[STUDENT],[HOD] ↔ (0). Level 0: (1 Post),(2 Expire),(3 List) with =D1 Notices=. ER: NOTICE(notice_id PK, title, body, expiry, status); CLERK 1—M NOTICE. Decision table: 2 conditions → 4 combos covered. Audit: no black holes; balanced.

- Viva questions: DFD vs flowchart? What is a black hole? Why must levels balance? Why reservation→title? How do you prove a decision table complete?

- Assessment criteria (10): DFD correctness + balancing (3), ER cardinality (2), data dictionary (2), decision/state completeness (2), traceability (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- What is a DFD? How does it differ from a flowchart?

- Define a black hole and a miracle.

- What is balancing in DFDs?

- What does a context diagram show (and not show)?

- Define cardinality. Give the MEMBER–LOAN cardinality.

- What is a data dictionary?

- How many rules for 4 binary conditions in a decision table?

### Short Answer (4–5 marks)

- Explain the three analysis views and the defect class each catches.

- Explain DFD rules with one violation example each.

- Differentiate analysis modeling from software design.

- Explain decision tables vs decision trees; when is each preferable?

- Explain structured vs OO analysis.

- Why must DFD stores, ER entities, and dictionary elements agree?

### Long Answer (10–15 marks)

- Draw and explain the context, Level 0, and Level 1 DFDs for a library (or given) system, with symbols, rules, and balancing.

- Explain ER modeling with entities, attributes, relationships, and cardinality; draw an ER diagram for a given domain.

- Explain process specifications, decision tables, and decision trees with a complete example; verify decision-table completeness.

- Explain behavioral/state modeling and OO analysis fundamentals; contrast structured and OO approaches.

### Comparison Questions

- Analysis vs design.

- DFD vs flowchart vs ER.

- Structured vs OO analysis.

### Application-Based Questions

- A reservation is linked to COPY and members cannot reserve a title with multiple copies. Diagnose the modeling error and redraw the relationship.

- A DFD has a process with no input and an entity-to-store arrow. Identify both errors and correct them.

- A decision table for fines covers 6 of 8 combinations. Find the missing rules and complete it.

### MCQs (with answers and explanations)

- A DFD shows: (a) control flow (b) data movement (c) sequence (d) decisions.

- A process with only inputs is a: (a) miracle (b) black hole (c) store (d) entity.

- Balancing means: (a) equal process counts (b) child net flows match parent (c) equal stores (d) no loops.

- A context diagram shows: (a) all stores (b) one process + external entities (c) Level 1 detail (d) decisions.

- MEMBER 1—M LOAN means: (a) one loan per member (b) one member, many loans (c) many members per loan (d) no loans.

- A data dictionary defines: (a) control logic (b) data flows/stores/elements (c) UI layout (d) schedule.

- 3 binary conditions give: (a) 3 rules (b) 6 rules (c) 8 possible rules (d) 9 rules.

- ER models: (a) behavior (b) data structure (c) control (d) schedule.

- OO analysis combines: (a) data and behavior in objects (b) process and data separately (c) only data (d) only control.

- Analysis models the: (a) solution (b) problem domain (c) database indexes (d) deployment.

Answer key: 1-b (§9.3). 2-b (§9.3). 3-b (§9.5). 4-b (§9.3). 5-b (§9.9). 6-b (§9.6). 7-c — 2³=8. 8-b (§9.9). 9-a (§9.11). 10-b (§9.1).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is a DFD? Draw context, Level 0, and Level 1 diagrams for a library system and explain balancing. (15)

- Explain ER modeling. Draw an ER diagram for a hospital system with cardinality. (12)

- Explain decision tables and decision trees with an example; verify completeness. (10)

- Write short notes: (i) data dictionary (ii) structured vs OO analysis (iii) state modeling. (3×4)

## Numerical Exercises

Exercise 1 (Decision table). A loan-approval rule has 4 binary conditions. How many possible combinations? A table uses 5 rules with don't-cares covering 8+4+2+1+1 combinations. Is it complete? Any overlap?

- Hint 1: 2^4.

- Hint 2: Sum the covered combinations.

- Hint 3: Compare to 16; check for double-counting.

- Final solution: 16 possible; 8+4+2+1+1 = 16 → complete if no combination is counted twice (verify the don't-care patterns are mutually exclusive). If any overlap exists, it is a contradiction to resolve.

Exercise 2 (State coverage). A reservation entity has 5 states and 5 events. Of the 25 state×event cells, 18 are valid transitions, 5 are invalid-by-rule, 2 are undefined. Compute defined coverage and state the action.

- Hint 1: 5×5 = 25 cells.

- Hint 2: Defined = valid + invalid-by-rule = 18+5.

- Hint 3: 23/25; the 2 gaps need requirements.

- Final solution: 23/25 = 92% defined; 2 gaps are missing requirements — define them (as R-08 was for holds) before design.

## Diagram-Based Exercises

- Design This: Draw the context diagram for a hostel mess-feedback system (≥ 4 entities); list net flows.

- Complete: A Level 0 DFD shows processes but no stores; add the stores and connect them correctly (only to processes).

- Find the Mistake: A DFD has a black hole, an entity-to-store arrow, and an unbalanced child. Correct all three.

- Design This: Draw the ER model for lab-equipment booking (Member, Equipment, Booking, Fine) with cardinality; then draw the Booking state model.

## Case Study

### LibMS — Chapter 9 Installment: The Models That Caught the Bugs

The team builds the analysis package from SRS v1.0. Three defects surface on paper, each a production bug in the opening story:

- ER review: the first draft links RESERVATION to COPY. Walking the domain ("a member wants this title, any copy") corrects it to RESERVATION→TITLE, with COPY assigned only at hold time. The merged-fine bug is also caught: FINE must link to LOAN (0..1), not to MEMBER.

- DFD review: process 3.2 Issue reads MEMBER but has no flow from the LOAN store — so the loan limit (R-11) cannot be checked. Adding the D3 read into 3.1 Validate fixes it; balancing is re-verified.

- State review: the Held state initially has no exit. The state/event table forces the hold-expiry and pickup transitions (R-08), closing the day-4 hole.

The decision table for fines is checked for completeness (8/8 combinations), and the data dictionary is cross-checked against DFD stores and ER entities. The package is reviewed for cross-view consistency and traced to requirements. Zero code has been written, and three structural defects are already dead. This is the economic argument for analysis: the opening story paid for these bugs in production; LibMS pays for them in an afternoon of modeling.

Improve the Design. The package models the copy's states but not the reservation's states (queued → held → fulfilled/expired/cancelled). Add the reservation state model and identify one transition the copy model alone cannot express (hint: a member cancels a reservation while still queued).

## Interview Questions

- "What is a DFD and its rules?" — Data-movement model (processes/flows/stores/entities); no control; every process has in+out; stores/entities connect only via processes; levels balance.

- "Context vs Level 0 vs Level 1?" — Boundary (one process) → major functions + stores → decomposition of one process; balancing throughout.

- "Analysis vs design?" — Problem structure (DFD/ER/states) vs solution (architecture/modules/schema); analysis stays solution-free.

- "How do you model data?" — ER: entities, attributes, relationships, cardinality; validate cardinality against domain rules; becomes the schema.

- "Decision table vs tree?" — Table guarantees completeness (2^n rules, don't-cares); tree is intuitive; use tables to verify, trees to communicate.

- "Structured vs OO analysis?" — Process+data separate (DFD/ER) vs objects combining data+behavior (classes/CRC); choose by problem nature; often hybrid.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you distinguish requirements analysis, analysis modeling, and design? (§9.1)

- Can you draw context/Level 0/Level 1 DFDs obeying all rules and balancing? (§9.3–9.5)

- Can you write a data dictionary with composition notation? (§9.6)

- Can you build a decision table and prove completeness via 2^n counting? (§9.8, Numerical)

- Can you draw an ER model with correct cardinality (reservation→title)? (§9.9)

- Can you build a state model and check state/event coverage? (§9.10)

- Can you contrast structured and OO analysis and identify classes via CRC? (§9.11)

- Can you trace requirements to model elements and cross-check views? (§9.12, Case Study)

## Connection With Previous and Next Chapters

Chapters 5–6 specified what LibMS must do; this chapter modeled the problem's structure — flows, data, rules, states — and caught three structural defects on paper. The analysis package is now the precise input to the next question: how do we build a solution that is maintainable, loosely coupled, and highly cohesive? Chapter 10 — Software Design Principles and Detailed Design — transforms the analysis models into a solution structure using abstraction, modularity, cohesion, coupling, and design principles; Chapter 11 chooses the architecture; Chapter 12 expresses the object-oriented design in UML. The ER model becomes the database; the DFD processes become modules; the state model becomes control logic.

## Learning Objectives (recorded)

- Explain the purpose of software analysis and distinguish requirements analysis, analysis modeling, and software design.
- Describe the three analysis views — functional, data, behavioral — and functional decomposition.
- Draw correct Data Flow Diagrams: symbols, rules, context diagram, Level 0, Level 1, balancing, and further decomposition.
- Write a data dictionary and process specifications (structured English).
- Model decision logic with decision tables and decision trees, and check rule completeness.
- Build an Entity Relationship (ER) model with entities, attributes, relationships, and cardinality.
- Model behavior with state-based fundamentals (states, events, transitions, actions).
- Explain object-oriented analysis fundamentals (objects, responsibilities, collaborations) and contrast structured vs OO analysis.
- Transform requirements into analysis models and document the analysis package with traceability.

## Key Takeaways (recorded)

- Software analysis models the problem domain before design, in four complementary views: functional (DFD — data movement, with context/Level 0/Level 1, strict rules, and balancing), data (ER — entities, attributes, relationships, cardinality, backed by a data dictionary), behavioral (state models — states, events, guards, actions), and decision logic (process specs, decision tables/trees with completeness counting). Structured analysis separates process and data; OO analysis unites them in objects with responsibilities and collaborations (CRC); both are valid and often hybridized. The analysis package is traced to requirements and cross-checked for consistency, then handed to design: ER → database, DFD → modules, states → control, decision tables → rules. For LibMS, the models caught three structural bugs on paper — reservation-to-title, the missing loan-limit flow, and the hold-expiry transition — each a production disaster in the opening story, each an afternoon fix here. Analysis is the cheapest place to find structural defects, and the bridge that makes design a transformation rather than a guess.
- Analysis models the problem; design builds the solution; keep analysis solution-free.
- Four views catch four defect classes: DFD (flow), ER (data), states (behavior), decision tables (rules).
- DFD ≠ flowchart: data movement, no control; every process has input+output; stores/entities connect only via processes; levels balance.
- Context = boundary; Level 0 = major functions + stores; Level 1 = decomposition; number by hierarchy.
- The data dictionary is the single source of data truth; DFD stores, ER entities, and dictionary elements must agree.
- ER cardinality is a business rule: reservation→TITLE, fine→LOAN; wrong cardinality is a requirements defect.
- Decision tables guarantee completeness (2^n combinations, don't-cares); trees communicate; verify both.
- State models close the day-4 holes; check state/event coverage; they feed transition tests.
- OO analysis = objects (data+behavior) + responsibilities + collaborations; concepts before UML notation.

## Self-Assessment (recorded)

- 1 What Is Software Analysis? Purpose and Boundaries
- 2 Structured Analysis and Functional Decomposition
- 3 Data Flow Diagrams: Symbols, Rules, Context Diagram
- 4 Level 0 DFD
- 5 Level 1 DFD, Balancing, and Further Decomposition
- 6 Data Dictionary
- 7 Process Specifications (Mini-Specs)
- 8 Decision Tables and Decision Trees
- 9 Data Modeling: Entity Relationship Diagrams
- 10 Behavioral Modeling: State-Based Fundamentals

