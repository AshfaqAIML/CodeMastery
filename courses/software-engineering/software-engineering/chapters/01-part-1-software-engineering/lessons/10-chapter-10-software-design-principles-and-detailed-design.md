---
lesson_id: SOFTWARE-ENGINEERING-CH01-L10
title: "Chapter 10 — Software Design Principles and Detailed Design"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 38
order: 10
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-10-software-design-principles-and-detailed-design"
---

**Summary.** Chapter 10 — Software Design Principles and Detailed Design
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain the purpose of software design, the analysis-vs-design boundary, and the four design levels (data, architectural, interface, component).
- Apply the core design principles: abstraction, refinement, modularity, encapsulation, information hiding, separation of concerns, functional independence.
- Classify and evaluate cohesion (seven types) and coupling (seven types), and explain why high cohesion + low coupling is the goal.
- Perform data design (ER → normalized schema), interface design, and component-level/procedural/OO design with code.
- Apply the SOLID principles, DRY, and KISS with concrete examples.
- Evaluate design quality (complexity, maintainability, reusability), run a design review, and write design documentation.

---

# Chapter 10 — Software Design Principles and Detailed Design

Continuity note: Chapter 9 modeled the problem — DFDs, ER, states, decision tables, CRC cards — and caught three structural bugs on paper. It ended with a promise: the ER model becomes the database, the DFD processes become modules, the state model becomes control logic, the decision tables become business rules. This chapter keeps that promise, but with a governing concern: not just any solution, but one that is maintainable, loosely coupled, highly cohesive, and survivable across LibMS's yearly student-team handovers. Design is where maintainability is engineered in — or accidentally engineered out. Chapter 11 will choose the architectural style and patterns; Chapter 12 will draw the UML. Here we establish the principles and the detailed design.

## Why This Chapter Matters

Chapter 1's deterioration curve showed software decaying through change; Chapter 16 will show maintenance dominating lifetime cost. The cause of that decay is largely design: tightly coupled, low-cohesion systems make every change ripple unpredictably, so teams fear change, hack around it, and accelerate the decay. Good design is the antidote — it localizes change, isolates errors, and lets a new student team modify LibMS safely within a week (the Chapter 1 handover objective). Design is not a luxury phase; it is the economic lever that determines whether the next ten years of changes are cheap or ruinous.

## Prerequisites

Chapter 9: the analysis package (DFD, ER, states, decision tables, CRC). Chapter 6: SRS requirements R-05/06/07/09/11/15 and the fine formula. Chapter 1: maintainability priority, deterioration. Basic programming in any language (examples use Python); no advanced math.

## Start With a Real-World Problem

### The One-Line Change That Took a Week

The college raises the overdue fine from ₹1 to ₹2 per day. A trivial change — except the fine rule was duplicated in four places: the issue module (to warn about potential fines), the return module (to charge), the reports module (to total dues), and a "utils" file (a copy-pasted helper). The team edits three of the four, misses the reports copy, and ships. Now the counter charges ₹2/day but the dues report still computes ₹1/day. Members are overcharged relative to their statements; the accounts office reconciles nothing; trust collapses.

Meanwhile, in a parallel design, the fine rule lives in one function, compute_fine, and every module calls it. The rate change is one line, one place, one set of unit tests. The reports module is untouched because its interface to the fine function never changed. Done in an afternoon.

Identify the Problem. Name the design defects in the first system: duplicated logic (which principle violated?), modules reaching into each other's internals, a "utils" grab-bag. Which properties — cohesion, coupling, information hiding — were absent?

Predict. If the fine rule is hidden behind one function with a stable interface, how many modules must change when the rate changes? How many when the formula changes but the signature stays the same? Keep your answer for §10.5 and the Numerical Example.

## Intuition

### Lego, Not Spaghetti

A Lego model is built from well-defined bricks with a standard interface (the studs). You can replace one brick without rebuilding the model; each brick has a single shape (high cohesion); bricks connect only through the studs (low, data-style coupling). Spaghetti, by contrast, is one tangled mass — pull one strand and the whole plate moves.

Good software design is Lego: modules with single purposes, connected through narrow, stable interfaces, hiding their internals. The fine-rate change is swapping one brick. The duplicated-rule system is spaghetti: the rule is smeared across the plate, so changing it means touching everything. The principles in this chapter — cohesion, coupling, information hiding, SOLID — are the rules for making bricks instead of spaghetti. And the economic payoff is concrete: a one-brick change is an afternoon; a spaghetti change is a week and a trust crisis.

## Core Concept

### 10.1 What Is Software Design? Purpose, Boundary, Levels

Definition. Software design is the activity of transforming the analysis model (the problem) into a solution structure — the data, architecture, interfaces, and components that will be implemented — while satisfying the SRS's functional and quality requirements.

Analysis vs design (recap, sharpened):

| Dimension | Analysis (Ch. 9) | Design (this chapter) |
| --- | --- | --- |
| Orientation | Problem domain | Solution |
| Question | What is the structure of the problem? | How will we build a maintainable solution? |
| Artifact | DFD, ER, states, CRC | Schema, module structure, APIs, class/component specs |
| Example | ER entity "Loan" | loan table + Loan class + LoanRepository |

The four design levels (Pressman):

- +--------------------------------------------------+

- |  ARCHITECTURAL DESIGN  (subsystems, structure)   |  -> style choice in Ch. 11

- +--------------------------------------------------+

- |  INTERFACE DESIGN      (UI, module APIs, external)|

- +--------------------------------------------------+

- |  COMPONENT-LEVEL DESIGN (module logic, classes)  |

- +--------------------------------------------------+

- |  DATA DESIGN           (schema, data structures) |

- +--------------------------------------------------+

Reading the stack: data design turns the ER into storage; architectural design partitions the system (overview here, styles in Ch. 11); interface design defines how parts and users interact; component design specifies each module's internals. The levels iterate, not a strict sequence. If a level is skipped: no data design → the reservation bug; no interface design → tight coupling; no component design → god functions.

Design objectives: correctness (meets SRS), maintainability (cheap safe change — LibMS's priority), reliability, efficiency, usability, reusability, testability. These trade off; design chooses deliberately (Chapter 1's attributes).

### 10.2 The Core Design Principles

| Principle | Meaning | LibMS application |
| --- | --- | --- |
| Abstraction | Focus on essentials, defer detail | compute_fine(...) signature hides the formula; a Loan object hides fields |
| Refinement | Stepwise elaboration top-down | circulation → issue/return/renew → each step's logic |
| Modularity | Divide into named, manageable parts | catalogue, members, circulation, fines, reservations, reports |
| Encapsulation | Bundle data + behavior; restrict access | Loan keeps _due_date private, exposes days_late() |
| Information hiding | Hide decisions likely to change (Parnas) | hide the fine formula, storage engine, holiday source behind interfaces |
| Separation of concerns | Keep distinct aspects apart | UI vs business logic vs data access |
| Functional independence | Single purpose + minimal interfaces | high cohesion + low coupling (§10.3–10.5) |

Information hiding (Parnas, 1972) is the deepest: each module hides a design decision that might change. The fine formula will change (rates, rules); the storage engine might change; the holiday source might change. Hide each behind a stable interface so a change touches one module. This is the principle the duplicated-rule system violated.

- # Information hiding: the fine formula lives here and nowhere else.

- # Callers depend on the signature, not the formula. Rate/rule changes stay local.

- def compute_fine(days_late: int, holidays_in_window: int, price: int) -> int:

- chargeable = max(0, days_late - 7) - holidays_in_window

- return min(max(0, chargeable) * 1, price)   # rate Rs 1/day; cap at price

What this code shows: the formula is encapsulated; the rest of the system sees only compute_fine(days_late, holidays, price). When the rate becomes ₹2, only the * 1 changes. Limitation: hiding works only if callers truly use the interface and never copy the logic (DRY, §10.11).

### 10.3 Cohesion: How Focused a Module Is

Definition. Cohesion measures how strongly the elements inside a module belong together. High cohesion is good: a module should do one thing well. Seven types, worst → best:

| Type (worst→best) | Meaning | LibMS example | Verdict |
| --- | --- | --- | --- |
| Coincidental | Unrelated tasks lumped together | utils.py: print_report + compute_fine + format_date + send_email | Avoid |
| Logical | Similar-category tasks chosen by a flag | do_output(kind) handling print/email/screen via flag | Poor |
| Temporal | Tasks grouped by when they run | startup(): connect_db + load_holidays + clear_cache + print_banner | Weak |
| Procedural | Tasks grouped by execution order | process_return(): scan + compute_fine + update_shelf + print_receipt | Moderate |
| Communicational | Elements operate on the same data | a module reading a loan and computing fine + formatting receipt (same loan data) | Good |
| Sequential | Output of one element feeds the next | days_late → chargeable_days → fine pipeline | Better |
| Functional | Module does exactly one well-defined task | compute_fine(days_late, holidays, price) | Best |

- # FUNCTIONAL cohesion (best): one job, clearly named.

- def compute_chargeable_days(days_late: int, holidays: int) -> int:

- return max(0, days_late - 7) - holidays

- # COINCIDENTAL cohesion (worst): unrelated jobs in one "utils" module.

- def utils(action, data):

- if action == "fine":   ...

- if action == "email":  ...

- if action == "date":   ...

Why high cohesion matters: a functional module is easy to name, understand, test, reuse, and change. A coincidental module is a junk drawer — every change risks unrelated behavior. How to judge: if you must describe a module with "and" or "or," it is probably low cohesion.

### 10.4 Coupling: How Dependent Modules Are

Definition. Coupling measures how strongly modules depend on each other. Low coupling is good: changes should not ripple. Seven types, worst → best:

| Type (worst→best) | Meaning | LibMS example | Fix |
| --- | --- | --- | --- |
| Content | One module alters/relies on another's internals | reports edits reservation's internal queue list | expose a method, not internals |
| Common | Modules share global data | global CURRENT_FINE used by fines + reports | pass data explicitly |
| External | Modules share an external format/protocol | two modules hard-code the ERP CSV layout | one import module owns the format |
| Control | One module passes a flag controlling another's logic | process(mode="waive") steering fine logic | separate functions / polymorphism |
| Stamp | Modules share a whole structure but use parts | passing full Member to a function needing only member_type | pass the needed field |
| Data | Modules share only necessary primitive data via parameters | compute_fine(days_late, holidays, price) | ideal for structured code |
| Message | Modules communicate via messages/events, no shared data | event bus: "book_returned" event | most decoupled |

- # CONTROL coupling (poor): a flag steers the callee's internal logic.

- def process_return(loan, mode):

- if mode == "waive":

- ...   # caller must know the callee's internal branches

- elif mode == "charge":

- ...

- # DATA coupling (better): explicit, minimal parameters; no flags.

- def charge_return(loan_id: int, days_late: int, holidays: int, price: int) -> int:

- return compute_fine(days_late, holidays, price)

- def waive_return(loan_id: int, librarian_id: int, reason: str) -> None:

- record_waiver(loan_id, librarian_id, reason)

Why low coupling matters: with data/message coupling, a module's internals can change without touching callers (the interface is stable). With content/common coupling, every internal change ripples. The mesh-vs-hub picture:

- FULL MESH (high coupling)          HUB / FACADE (lower coupling)

- A---B---C                         A   B   C

- |\ /|\ /|                          \  |  /

- | X | X |                           ( HUB )

- |/ \|/ \|                          /  |  \

- D---E---F                         D   E   F

- 15 pairwise links                  6 links

Reading it: the mesh has n(n−1)/2 = 15 dependencies for 6 modules; the hub has 6. Fewer, narrower dependencies mean less ripple. (Architecture styles that achieve this are Chapter 11.)

### 10.5 Functional Independence: The Goal

Functional independence = high cohesion + low coupling. Each module has a single purpose and a minimal, stable interface. Its benefits are the economic heart of design:

- Maintainability: change stays local (the fine-rate change touches one module).

- Error isolation: a bug in one module doesn't corrupt others.

- Reusability: a functional, data-coupled module can be reused elsewhere.

- Testability: a module with a narrow interface is easy to unit-test (Chapter 14).

- # POOR: a god function — low cohesion, tight coupling, no hiding.

- def process_everything(member, copy, action, flag):

- # validates, issues, computes fine, emails, updates reports, all inline

- ...

- # GOOD: independent, functional modules with data coupling.

- def issue_loan(member_id, copy_id, loan_period): ...

- def compute_fine(days_late, holidays, price): ...

- def record_waiver(loan_id, librarian_id, reason): ...

- def overdue_report(loans): ...

Compare. The opening disaster duplicated the fine rule (DRY violation, no information hiding, common coupling via shared logic). The good design hides it in one functional, data-coupled module. State which properties differ and predict the change effort for a rate change. (Answer: 4 modules vs 1; quantified in the Numerical Example.)

### 10.6 Data Design: ER → Normalized Schema

Data design turns the Chapter 9 ER model into a storage schema with keys, constraints, and normalization.

- -- LibMS schema (from Ch. 9 ER); PK/FK enforce the relationships/cardinality.

- CREATE TABLE member (

- member_id   VARCHAR(10) PRIMARY KEY,

- name        VARCHAR(100) NOT NULL,

- member_type VARCHAR(10)  NOT NULL CHECK (member_type IN ('student','faculty')),

- status      VARCHAR(10)  NOT NULL,

- phone       VARCHAR(15)

- );

- CREATE TABLE title (

- title_id  VARCHAR(10) PRIMARY KEY,

- title     VARCHAR(200) NOT NULL,

- author    VARCHAR(100),

- price     INT NOT NULL

- );

- CREATE TABLE copy (

- copy_id   VARCHAR(10) PRIMARY KEY,

- title_id  VARCHAR(10) NOT NULL REFERENCES title(title_id),

- barcode   VARCHAR(20) UNIQUE,

- status    VARCHAR(12) NOT NULL

- );

- CREATE TABLE loan (

- loan_id      VARCHAR(12) PRIMARY KEY,

- member_id    VARCHAR(10) NOT NULL REFERENCES member(member_id),

- copy_id      VARCHAR(10) NOT NULL REFERENCES copy(copy_id),

- issue_date   DATE NOT NULL,

- due_date     DATE NOT NULL,

- return_date  DATE,

- renewal_count INT NOT NULL DEFAULT 0

- );

- -- reservation references TITLE (the Ch. 9 fix), fine references LOAN, etc.

Normalization (brief, design-level): organize to reduce redundancy and update anomalies — 1NF (atomic values), 2NF (no partial dependency on a composite key), 3NF (no transitive dependency). Example: storing title, author, price inside copy creates a transitive dependency (copy → title → price); moving them to title (as above) means a price change updates one row, not every copy — the same information-hiding principle applied to data. What the schema shows: PK/FK encode the ER cardinality; the reservation→title and fine→loan fixes are now structural. Limitation: normalization is a design guideline, not dogma; performance may justify controlled denormalization later (a documented decision).

### 10.7 Architectural Design Overview (Bridge to Chapter 11)

Architectural design partitions the system into subsystems and defines their structure and connections. From the DFD, LibMS partitions into modules:

- [ UI / Presentation ]

- |

- [ Circulation ] [ Reservations ] [ Reports ]

- |             |              |

- [ Fines ]  [ Catalogue ]  [ Members ]

- |

- [ Data Access (repositories) ]  ->  [ Database ]

- (shared: Audit, Holiday calendar)

Reading it: presentation handles interaction; business modules (circulation, fines, reservations, reports, catalogue, members) hold logic; data access isolates storage. Dependencies point downward (data coupling via interfaces). What this previews: the layered style and the choice among styles (MVC, microservices, etc.) are Chapter 11's subject — here we only establish the partition and the principle that structure should follow the analysis and minimize coupling. If partitioning is skipped: a monolithic tangle where UI, logic, and storage intermix (the god function at system scale).

### 10.8 Interface Design

Three kinds:

- User interface (UI): usability principles — consistency, feedback, error prevention/recovery, minimal steps (R-02: ≤3 steps, 30-min training). LibMS: scan-first flow, clear due-date slip, explicit refusal reasons (loan limit, reference-only).

- Internal interfaces (module APIs): narrow, stable contracts; data coupling; explicit inputs/outputs/errors. compute_fine(days_late, holidays, price) -> int is a good contract; process_everything(...) is not.

- External interfaces: the SRS I-01..I-04 (ERP CSV, scanner, payment stub, backup) — owned by one module each (avoid external coupling).

Design by contract: each interface specifies preconditions, postconditions, and errors. Example: issue_loan precondition = member active, under limit, copy issuable; postcondition = loan created, copy status updated; errors = explicit refusal codes. Contracts make modules independently testable and substitutable.

### 10.9 Component-Level, Procedural, and OO Design

Procedural design uses structured programming constructs (sequence, selection, iteration) with single-entry/single-exit logic; keep functions small and single-purpose. OO design assigns responsibilities to classes (from CRC), encapsulates state, and defines collaborations.

- # OO component design: Loan encapsulates state and behavior (from Ch. 9 CRC).

- class Loan:

- def __init__(self, member_id, copy_id, issue_date, loan_period):

- self.member_id = member_id

- self.copy_id = copy_id

- self.issue_date = issue_date

- self.due_date = issue_date + loan_period      # days

- self.return_date = None

- self.renewal_count = 0

- def days_late(self, return_date):

- return max(0, (return_date - self.due_date).days)

- def renew(self, has_queue, is_overdue, loan_period):

- if has_queue or is_overdue or self.renewal_count >= 1:

- return False                              # R-09 guard

- self.due_date += loan_period

- self.renewal_count += 1

- return True

What it shows: the Loan class owns its data and rules (encapsulation, functional cohesion); the renewal guard encodes R-09; collaborators (Reservation for queue, Fine for charge) are separate. Limitation: class design here is conceptual; UML class notation and visibility are Chapter 12.

### 10.10 SOLID Principles (OO Design Extension)

Five principles for maintainable OO design, each with a LibMS example:

S — Single Responsibility (SRP): a class has one reason to change.

- # Violation: Loan also prints and emails (three reasons to change).

- class Loan:

- def compute_fine(self): ...

- def print_receipt(self): ...

- def email_member(self): ...

- # SRP: separate responsibilities.

- class Loan:        def compute_fine(self): ...

- class ReceiptPrinter: def print(self, loan): ...

- class Notifier:       def email(self, member, msg): ...

O — Open/Closed (OCP): open for extension, closed for modification. Add a new member type's fine policy without editing existing code:

- FINE_POLICIES = {"student": student_policy, "faculty": faculty_policy}

- # Adding "alumni" registers a new policy; compute_fine is untouched.

L — Liskov Substitution (LSP): subtypes must be substitutable for their base. A ReferenceCopy(Copy) that throws on issue() violates LSP (callers expect any Copy to be issuable). Fix: model reference-only as a status/attribute, not a subclass that breaks the contract.

I — Interface Segregation (ISP): no client forced to depend on methods it doesn't use. Split a fat LibraryStaff interface (issue + waive + admin) into CirculationOps, WaiverOps, AdminOps so counter staff don't depend on waiver/admin.

D — Dependency Inversion (DIP): high-level modules depend on abstractions, not concretions.

- # Violation: CirculationService hard-depends on MySQL.

- class CirculationService:

- def __init__(self):

- self.db = MySQLDatabase()

- # DIP: depend on an abstraction; inject the implementation.

- class CirculationService:

- def __init__(self, repo: LoanRepository):   # abstraction

- self.repo = repo

Why SOLID matters: each principle reduces a specific kind of change-ripple or rigidity; together they operationalize high cohesion / low coupling / information hiding for OO design. Limitation: apply judiciously — over-applying to a trivial script is over-engineering (KISS).

### 10.11 DRY, KISS, and Common Design Mistakes

DRY (Don't Repeat Yourself): every piece of knowledge has one authoritative representation. The fine rule lives once (compute_fine); the duplicated-rule disaster is a DRY violation. KISS (Keep It Simple): prefer the simplest design that meets requirements — a function, not an abstract factory, for a 3-student project. YAGNI (You Aren't Gonna Need It): don't build for hypothetical futures (a plugin architecture for colleges that may never come).

Common design mistakes:

- God class/function — one module does everything (low cohesion).

- Tight coupling — content/common/control links everywhere.

- Duplicated logic — DRY violations (the fine-rule disaster).

- Leaky abstraction — interface exposes internals (callers depend on storage/format).

- Premature optimization — complexity for speed not yet needed.

- Over-engineering — patterns/abstractions beyond the problem (violates KISS/YAGNI).

- Missing exception paths — happy-path-only design (the day-4 hole).

- Feature envy — a method that mostly uses another class's data (move it).

- Anemic domain model — data-only classes with all logic in services (loses encapsulation).

- No information hiding — every decision exposed, so every change ripples.

Find the Mistake. A design has: a Utils class with 40 unrelated methods; a global CURRENT_MEMBER; compute_fine copy-pasted in reports; a ReferenceCopy subclass throwing on issue; and an abstract FineStrategyFactory for a single fine rule. Name the violated principle for each. (Answers: coincidental cohesion; common coupling; DRY; LSP; KISS/YAGNI over-engineering.)

### 10.12 Design Quality, Review, and Documentation

Design quality indicators: high cohesion, low coupling, information hiding, narrow stable interfaces, clear traceability to SRS/analysis, exception paths, testability. Complexity: keep modules small and single-purpose; many branches signal complexity (cyclomatic complexity is quantified in Chapter 14). Fan-in/fan-out: high fan-out (a module calls many others) signals complexity/dependency; high fan-in (many call it) signals reuse — a reused module must be stable. Maintainability & reusability follow from independence and hiding.

Design review checklist: Is each module functional-cohesive? Coupling data/message, not content/common/control? Are change-prone decisions hidden? Interfaces minimal and stable? SOLID/DRY/KISS respected? Exception paths present? Traceable to requirements? Testable?

Design documentation (Software Design Description, SDD): architecture overview; module specifications (purpose, interface, logic, errors); data design (schema); interface design (UI/APIs/external); traceability (SRS → analysis → design); design decisions and rationale (why this structure). The SDD is the input to implementation (Chapter 13) and the map maintainers use (Chapter 16). For LibMS, the SDD is part of the handover pack — the artifact that makes the yearly team change survivable.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Abstraction | Essentials, hide detail | Model focusing on essential properties, deferring detail | compute_fine signature |
| Refinement | Stepwise detail | Top-down elaboration of design | circulation → issue/return |
| Modularity | Named parts | Division into discrete, named components | fines module |
| Encapsulation | Bundle + restrict | Data + behavior together, access controlled | Loan._due_date |
| Information hiding | Hide change-prone decisions | Module hides a design decision (Parnas) | fine formula hidden |
| Separation of concerns | Keep aspects apart | Distinct aspects in distinct modules | UI vs logic vs data |
| Cohesion | Internal togetherness | Degree elements within a module belong | functional (best) |
| Coupling | Inter-module dependence | Degree modules depend on each other | data (good), content (bad) |
| Functional independence | Single purpose + minimal interface | High cohesion + low coupling | compute_fine |
| Normalization | Reduce data redundancy | 1NF/2NF/3NF organization | title vs copy |
| Design by contract | Interface obligations | Preconditions/postconditions/errors | issue_loan contract |
| SOLID | Five OO principles | SRP/OCP/LSP/ISP/DIP | §10.10 |
| DRY / KISS | Simplicity principles | One representation; keep it simple | single fine rule |
| Fan-in / fan-out | Use/dependency counts | Callers of / callees by a module | reuse vs complexity |
| SDD | Design document | Software Design Description | handover pack |

## Working Principle

How to design from the analysis package, step by step:

- Data design: ER → normalized schema with keys/constraints (encode cardinality).

- Architectural partition: DFD processes → modules; separate UI/logic/data; minimize coupling (style choice deferred to Ch. 11).

- Interface design: define narrow, stable contracts (pre/post/errors) for each module; UI per usability requirements; external interfaces owned singly.

- Component design: assign responsibilities (CRC → classes); hide change-prone decisions; apply cohesion/coupling targets.

- Apply SOLID/DRY/KISS: single responsibility, extend without modifying, substitutable types, segregated interfaces, depend on abstractions; one representation per rule; simplest adequate design.

- Encode rules and states: decision tables → business-rule functions; state model → control logic with guards and exception paths.

- Review for quality: cohesion/coupling/hiding/traceability/testability checklist.

- Document (SDD) with rationale and traceability; this is the implementation input and the maintainer's map.

If review finds low cohesion or tight coupling, refactor the design before coding — design defects are cheapest to fix here.

## Diagram and Visual Explanation

### The Analysis → Design Transformation

- flowchart TD

- ER[ER model Ch.9] --> DATA[Data design: normalized schema]

- DFD[DFD processes Ch.9] --> MOD[Module partition + interfaces]

- STATE[State model Ch.9] --> CTRL[Control logic with guards]

- DEC[Decision tables Ch.9] --> RULES[Business-rule functions]

- CRC[CRC cards Ch.9] --> CLASS[Class responsibilities]

- DATA --> SDD[Software Design Description]

- MOD --> SDD

- CTRL --> SDD

- RULES --> SDD

- CLASS --> SDD

- SDD --> REV{Design review: cohesion/coupling/hiding/traceability}

- REV -->|issues| MOD

- REV -->|pass| IMPL[Implementation Ch.13]

What it represents. How each analysis artifact transforms into a design artifact, assembled into the SDD and reviewed before implementation. Why needed. It shows design is a traceable transformation, not invention from scratch, and that quality is gated by review. Components. The five analysis inputs map to five design outputs; the SDD integrates them; the review gate checks quality. Flow. Forward arrows transform; the issue arrow loops to partitioning; the pass arrow goes to implementation. If a component is missing: no data design → the reservation bug; no review → god functions ship; no traceability → maintainers can't find why. How it helps. A maintainer can trace a requirement → analysis → design → code (the RTM extends). Limitation. The transformation iterates; design questions reopen analysis; and the architectural style is a separate decision (Chapter 11).

## Step-by-Step Example

### Designing One Module: compute_fine

| Step | Decision | Principle |
| --- | --- | --- |
| Responsibility | Compute the overdue fine, nothing else | Functional cohesion / SRP |
| Interface | compute_fine(days_late, holidays, price) -> int | Data coupling, narrow contract |
| Hide | The formula and rate live inside | Information hiding |
| Rules | grace 7, exclude holidays, cap at price (R-06) | Decision table → code |
| Exceptions | negative days → 0; cap enforced | Exception paths |
| Reuse | reports/return/issue all call it | DRY |
| Test | the four worked cases (a)–(d) | Testability |

- def compute_fine(days_late: int, holidays_in_window: int, price: int) -> int:

- chargeable = max(0, days_late - 7) - holidays_in_window

- return min(max(0, chargeable) * 1, price)

- # Tests: (10,1,300)->2 ; (30,4,400)->19 ; (207,0,150)->150 ; (5,0,300)->0

One module, one job, one place to change. Every principle in the chapter is visible in twelve lines.

## Practical Software Engineering Example

### The LibMS Detailed Design (Summary)

Data design: the §10.6 schema (reservation→title, fine→loan enforced by FKs). Modules: catalogue, members, circulation, fines, reservations, reports, data-access, UI, shared audit/holiday (§10.7). Key contracts: compute_fine(days_late, holidays, price); issue_loan(member_id, copy_id, period) with R-11 limit guard; reserve(member_id, title_id) (FIFO); waive(loan_id, librarian_id, reason) (R-15 role guard); renew(...) (R-09 guard). State logic: the copy state model (§9.10) becomes circulation control with guards and exception paths (hold expiry R-08). SOLID/DRY/KISS: single fine rule; policies extensible; reference-only as status (LSP); segregated staff interfaces; repository abstraction (DIP); simple functions over premature patterns. Traceability: each module maps to DFD processes and SRS requirements (RTM extends to design). SDD: documented with rationale — part of the handover pack.

Design-quality check: every module functional-cohesive; coupling data/message; change-prone decisions (fine formula, storage, holiday source, ERP format) hidden; interfaces stable; exception paths present. The fine-rate change now touches one module — the opening disaster is structurally impossible.

## Numerical Example

### The Economics of Independence: Change Propagation and Interface Count

Concept/purpose: quantify why high cohesion + low coupling saves maintenance effort. Scenario: the fine rate changes ₹1 → ₹2.

- POOR design (rule duplicated in 4 modules, common coupling):

- edits = 4 modules ; retest = 4 modules

- effort = 4 x 0.5 day = 2.0 days ; risk = miss one copy (the disaster)

- GOOD design (one compute_fine, data coupling, stable interface):

- edits = 1 module ; retest = its unit tests ; callers untouched

- effort = 1 x 0.5 day = 0.5 day

- effort ratio = 2.0 / 0.5 = 4x less ; ripple risk ~ eliminated

Interface complexity (6 modules):

- Full mesh dependencies = n(n-1)/2 = 6 x 5 / 2 = 15

- Hub/facade dependencies = 6

- Reduction = 15 - 6 = 9 fewer dependencies to manage

Interpretation: independence converts a multi-module, error-prone change into a single-module change (4× effort here), and fewer/narrower dependencies mean less ripple. Over LibMS's years of rule changes, this compounds — the economic argument for design. Limits: the 0.5-day figures are illustrative; real effort varies; the mesh/hub counts are structural, not a full cost model. The principle, not the exact numbers, is the lesson.

## Comparison

### Cohesion vs Coupling

| Dimension | Cohesion | Coupling |
| --- | --- | --- |
| Measures | Within a module | Between modules |
| Goal | High | Low |
| Best type | Functional | Data / message |
| Worst type | Coincidental | Content |
| Question | Do these elements belong together? | How much does A depend on B? |

### Good vs Poor Design

| Aspect | Poor | Good |
| --- | --- | --- |
| Fine rule | Duplicated in 4 modules | One compute_fine |
| Module purpose | God function | Single responsibility |
| Dependencies | Content/common/control | Data/message |
| Change impact | Ripples widely | Local |
| Handover | Archaeology | Read the SDD |

### Procedural vs OO Design

| Dimension | Procedural | OO |
| --- | --- | --- |
| Unit | Function/procedure | Class/object |
| Data & behavior | Separate | Encapsulated together |
| Reuse mechanism | Libraries/functions | Classes/inheritance/composition |
| Best fit | Transform-heavy logic | Stateful domain entities |

## Advantages and Limitations

Advantages of principled design: localized change (maintainability), error isolation, reusability, testability, survivable handover; the fine-rate change becomes an afternoon; the system resists Chapter 1's deterioration. Limitations, honestly: principles can be over-applied (KISS/YAGNI — abstractions beyond the problem add complexity); good design takes skill and time up front; trade-offs exist (performance vs abstraction, normalization vs speed); and design quality decays if reviews and refactoring stop — principles must be maintained, not just declared. Right-size to the problem: a script needs little design; LibMS needs deliberate design; an aircraft needs much more.

## Common Beginner Mistakes

- "Design = coding." Design decides structure before code; coding realizes it.

- "More modules = better." Over-fragmentation adds interface overhead; modularity is about purpose, not count.

- "Coupling and cohesion are the same." Cohesion is within; coupling is between; opposite goals.

- "Global data is convenient." Common coupling ripples changes; pass data explicitly.

- "Flags are flexible." Control coupling forces callers to know internals; use separate functions/polymorphism.

- "Copy-paste is fast." DRY violations multiply change cost (the fine disaster).

- "Subclass anything." LSP: a subtype that breaks the base contract is not a valid subtype.

- "Patterns everywhere." Over-engineering violates KISS/YAGNI.

- "Happy path is enough." Missing exception paths reintroduce the day-4 hole.

- "Design docs are waste." The SDD is the maintainer's map and the handover's backbone.

## Academic Perspective

Definitions to reproduce: software design; abstraction, refinement, modularity, encapsulation, information hiding, separation of concerns; cohesion and its seven types; coupling and its seven types; functional independence; SOLID; DRY/KISS.

High-frequency long answers: "Explain cohesion and coupling types with examples" (the two tables + one code example each); "Explain design principles"; "Explain SOLID with examples"; "Explain the design process and levels"; "Differentiate analysis and design."

Traps that separate grades: cohesion within vs coupling between; the type orders (functional best / coincidental worst; data best / content worst); information hiding ≠ encapsulation (hiding is about change-prone decisions); LSP is about substitutability, not just inheritance; DRY vs duplication; KISS vs over-engineering; normalization levels.

Industry perspective: real teams enforce these via code review, linters, architecture fitness functions, and refactoring; SOLID/DRY/KISS are interview staples. The vocabulary is universal; the discipline (review, refactor, hide change) is what separates maintainable codebases from legacy nightmares.

## Practical Application

Exercise (Apply). For your analysis package: produce a normalized schema (≥ 5 tables with PK/FK); a module partition with narrow interfaces; one component design (class or function) with a contract; refactor a god function into ≥ 3 functional modules; demonstrate one SOLID principle with before/after code; identify one DRY and one KISS decision; write a design-review checklist result; produce a one-page SDD with traceability to ≥ 6 requirements.

### Laboratory Exercise 10 — Software Design Principles and Detailed Design

- Objective: Produce a principled detailed design + SDD from the analysis package.

- Background theory: §10.1–10.12; Chapters 6, 9 artifacts.

- Required tools: Word processor; a Python environment (optional, to run examples); diagram tool.

- Procedure: (1) Data design: ER → schema with keys. (2) Module partition + interfaces (contracts). (3) Component design: one class/function with encapsulation. (4) Cohesion/coupling audit of each module (classify types). (5) Apply one SOLID principle with before/after code. (6) DRY/KISS decisions documented. (7) Design review checklist. (8) One-page SDD + traceability.

- Expected output: 5–7 page design package: schema, module/interface specs, component code, cohesion/coupling audit, SOLID example, SDD.

- Sample reference output (excerpt): compute_fine: functional cohesion, data coupling, hides formula; contract (days_late, holidays, price)->int; tests (a)-(d). SRP: split Loan/ReceiptPrinter/Notifier. DRY: single fine rule. SDD traces R-06→compute_fine.

- Viva questions: Cohesion vs coupling? Why hide the fine formula? Which SOLID does ReferenceCopy violate? Why is duplication a maintenance cost? What makes an interface stable?

- Assessment criteria (10): schema correctness (2), cohesion/coupling audit (3), SOLID/DRY/KISS application (2), contracts/exceptions (2), SDD/traceability (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define cohesion. What is the best and worst type?

- Define coupling. What is the best and worst type?

- What is functional independence?

- State the Single Responsibility Principle.

- What does DRY stand for and mean?

- Distinguish encapsulation from information hiding.

- What is the Liskov Substitution Principle?

### Short Answer (4–5 marks)

- Explain the seven cohesion types with one example each.

- Explain the seven coupling types with one example each.

- Explain information hiding with the fine-rule example.

- Explain any three SOLID principles with code.

- Explain the four design levels.

- Why does good design reduce maintenance cost? Use the fine-rate change.

### Long Answer (10–15 marks)

- Explain cohesion and coupling in detail with classifications and examples; explain functional independence and its benefits.

- Explain the core design principles (abstraction, refinement, modularity, encapsulation, information hiding, separation of concerns) with examples.

- Explain SOLID principles with code examples; explain DRY and KISS.

- Explain the design process: data, architectural, interface, and component-level design; illustrate with a schema and module design.

### Comparison Questions

- Cohesion vs coupling.

- Analysis vs design.

- Procedural vs OO design.

### Application-Based Questions

- A fine rule is duplicated in four modules. Refactor for DRY/information hiding and predict the change effort for a rate change.

- A ReferenceCopy subclass throws on issue(). Identify the SOLID violation and redesign.

- A module passes a whole Member object to a function needing only member_type. Identify the coupling type and improve it.

### MCQs (with answers and explanations)

- Cohesion measures: (a) between modules (b) within a module (c) code length (d) test count.

- The best cohesion is: (a) coincidental (b) logical (c) functional (d) temporal.

- The worst coupling is: (a) data (b) message (c) content (d) stamp.

- Functional independence = (a) high cohesion + low coupling (b) low cohesion + high coupling (c) more modules (d) globals.

- Hiding the fine formula behind a function is: (a) coupling (b) information hiding (c) cohesion (d) normalization.

- SRP means: (a) many reasons to change (b) one reason to change (c) no methods (d) global data.

- A subclass breaking the base contract violates: (a) SRP (b) OCP (c) LSP (d) DRY.

- Duplicated logic violates: (a) KISS (b) DRY (c) LSP (d) ISP.

- Passing only needed primitives is which coupling? (a) common (b) control (c) stamp (d) data.

- 3NF removes: (a) atomic values (b) partial dependencies (c) transitive dependencies (d) keys.

Answer key: 1-b (§10.3). 2-c (§10.3). 3-c (§10.4). 4-a (§10.5). 5-b (§10.2). 6-b (§10.10). 7-c (§10.10). 8-b (§10.11). 9-d (§10.4). 10-c (§10.6).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- Explain cohesion and coupling with their types and examples. Why is high cohesion and low coupling desirable? (15)

- Explain software design principles. Differentiate analysis and design. (12)

- Explain SOLID principles with examples. (12)

- Write short notes: (i) information hiding (ii) DRY and KISS (iii) data design/normalization. (3×4)

## Numerical Exercises

Exercise 1 (Change propagation). A tax rule is duplicated in 6 modules; each edit+retest takes 0.4 day. Compare effort with a single hidden implementation (0.4 day). Compute the ratio and the ripple-risk difference.

- Hint 1: Poor = 6 × 0.4.

- Hint 2: Good = 1 × 0.4.

- Hint 3: Ratio = poor/good.

- Final solution: Poor 2.4 days; good 0.4 day; ratio 6×. Ripple risk: poor may miss a copy (inconsistency); good changes one place, callers untouched.

Exercise 2 (Interface count). 8 modules fully meshed vs a hub. Compute dependencies for each and the reduction.

- Hint 1: Mesh = n(n−1)/2.

- Hint 2: 8×7/2 = 28; hub = 8.

- Hint 3: Reduction = 28 − 8.

- Final solution: 28 vs 8; reduction 20. Fewer dependencies mean less ripple and easier reasoning (styles in Ch. 11).

## Diagram-Based Exercises

- Design This: Draw the LibMS module partition with dependencies pointing to data access; mark the coupling type on each edge.

- Design This: Draw mesh vs hub for 5 modules; count dependencies.

- Find the Mistake: A module diagram shows reports editing reservation's internal list and a global CURRENT_FINE. Identify the coupling types and redraw with data coupling.

- Interpret: A cohesion audit labels a module "temporal." Give a concrete example and refactor it to functional cohesion.

## Case Study

### LibMS — Chapter 10 Installment: The Design That Makes the Rate Change Trivial

The team designs from the analysis package. The fine rule is hidden in compute_fine (functional cohesion, data coupling); issue/return/reports call it (DRY). The schema enforces reservation→title and fine→loan (the Chapter 9 fixes become structural). Reference-only is a copy status, not a subclass (LSP). Staff interfaces are segregated (counter staff don't depend on waiver/admin — ISP). Circulation depends on a LoanRepository abstraction (DIP), so storage can change without touching logic. The copy state model becomes control logic with the hold-expiry exception path (R-08).

The proof: when the college raises the fine to ₹2/day next year, the change is one line in compute_fine, its unit tests re-run, and no other module changes — because their interfaces are stable. The opening disaster (four duplicated copies, one missed, trust collapsed) is now structurally impossible. The SDD documents all of this with rationale and traceability, and goes into the handover pack — so next year's student team can make that change safely within a week (the Chapter 1 objective). Design, done well, is the gift one team gives the next.

Improve the Design. The design hides the fine formula but the holiday calendar source is read directly by three modules. Apply information hiding: define a HolidayCalendar interface, and explain which future change (e.g., switching from a static list to the college's live calendar) becomes local.

## Interview Questions

- "Cohesion vs coupling?" — Within vs between; high cohesion + low coupling = functional independence; name best/worst types.

- "Why is good design cheaper to maintain?" — Localized change, error isolation, stable interfaces; the fine-rate example.

- "Explain SOLID." — SRP/OCP/LSP/ISP/DIP, one example each; they operationalize cohesion/coupling/hiding.

- "Information hiding vs encapsulation?" — Encapsulation bundles data+behavior; hiding conceals change-prone decisions behind stable interfaces (Parnas).

- "DRY and KISS?" — One authoritative representation; simplest adequate design; over-engineering is a defect.

- "How do you review a design?" — Cohesion/coupling audit, hiding, interface stability, SOLID/DRY/KISS, exception paths, traceability, testability.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you distinguish analysis from design and name the four design levels? (§10.1)

- Can you classify seven cohesion and seven coupling types with examples? (§10.3–10.4)

- Can you explain functional independence and its economic benefit? (§10.5, Numerical)

- Can you turn an ER model into a normalized schema? (§10.6)

- Can you apply each SOLID principle with a code example? (§10.10)

- Can you refactor a god function into functional, data-coupled modules? (§10.5)

- Can you run a design-review checklist? (§10.12)

- Can you explain why the fine-rate change is trivial in the good design? (Case Study)

## Connection With Previous and Next Chapters

Chapter 9 modeled the problem; this chapter designed the solution's detailed structure with principles that make it maintainable — modules, contracts, schema, classes, and the SDD. But the overall shape of the system — layered vs client-server vs microservices, and the recurring solutions to common design problems (patterns) — is a higher-level decision. Chapter 11 — Software Architecture and Design Patterns — chooses the architectural style, weighs quality-attribute trade-offs, and introduces the patterns (Singleton, Factory, Adapter, Observer, Strategy) that solve recurring problems within this principled structure. Chapter 12 then expresses the design in UML.

## Learning Objectives (recorded)

- Explain the purpose of software design, the analysis-vs-design boundary, and the four design levels (data, architectural, interface, component).
- Apply the core design principles: abstraction, refinement, modularity, encapsulation, information hiding, separation of concerns, functional independence.
- Classify and evaluate cohesion (seven types) and coupling (seven types), and explain why high cohesion + low coupling is the goal.
- Perform data design (ER → normalized schema), interface design, and component-level/procedural/OO design with code.
- Apply the SOLID principles, DRY, and KISS with concrete examples.
- Evaluate design quality (complexity, maintainability, reusability), run a design review, and write design documentation.

## Key Takeaways (recorded)

- Design transforms the analysis model into a maintainable solution across four levels — data (ER → normalized schema), architectural (partition; styles in Chapter 11), interface (narrow stable contracts, UI usability, external interfaces), and component (procedural/OO logic). The governing principles — abstraction, refinement, modularity, encapsulation, information hiding, separation of concerns — aim at functional independence: high cohesion (functional best, coincidental worst) and low coupling (data/message best, content worst). SOLID operationalizes these for OO design; DRY and KISS guard against duplication and over-engineering. Good design localizes change: the fine-rate change touches one hidden, functional, data-coupled module instead of four duplicated copies — a 4× effort saving and the elimination of ripple risk, compounding over years of maintenance. For LibMS, the design encodes the Chapter 9 fixes structurally, hides change-prone decisions, and documents rationale in the SDD that makes the yearly handover survivable. Design is where maintainability is engineered in; the next chapter chooses the architectural style and patterns that frame it.
- Design = problem → maintainable solution; analysis models the problem, design builds the solution.
- Four levels: data, architectural, interface, component; iterate, don't skip.
- Cohesion (within) high; coupling (between) low; functional independence is the goal.
- Cohesion best→worst: functional, sequential, communicational, procedural, temporal, logical, coincidental.
- Coupling best→worst: message, data, stamp, control, external, common, content.
- Information hiding localizes change-prone decisions; the fine rule lives once.
- SOLID (SRP/OCP/LSP/ISP/DIP) + DRY + KISS = maintainable, simple OO design.
- Good design makes change local: one module vs many; 4× effort and no ripple.
- Encode rules/states with guards and exception paths; no happy-path-only design.

## Self-Assessment (recorded)

- 1 What Is Software Design? Purpose, Boundary, Levels
- 2 The Core Design Principles
- 3 Cohesion: How Focused a Module Is
- 4 Coupling: How Dependent Modules Are
- 5 Functional Independence: The Goal
- 6 Data Design: ER → Normalized Schema
- 7 Architectural Design Overview (Bridge to Chapter 11)
- 8 Interface Design
- 9 Component-Level, Procedural, and OO Design
- 10 SOLID Principles (OO Design Extension)

