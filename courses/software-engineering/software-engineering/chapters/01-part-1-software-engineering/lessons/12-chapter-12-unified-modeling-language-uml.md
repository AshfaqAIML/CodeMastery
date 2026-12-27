---
lesson_id: SOFTWARE-ENGINEERING-CH01-L12
title: "Chapter 12 — Unified Modeling Language (UML)"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 51
order: 12
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-12-unified-modeling-language-uml"
---

**Summary.** Chapter 12 — Unified Modeling Language (UML)
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Define UML, state its purpose and limits, and summarize its history and evolution.
- Identify UML's building blocks — things, relationships, diagrams — and the 14 diagram types (structural vs behavioral).
- Use UML relationships correctly: association, aggregation, composition, generalization, dependency, realization, with multiplicity.
- Construct and interpret seven diagrams in depth: Use Case, Class, Sequence, Activity, State Machine, Component, Deployment.
- Apply the correct notation for actors, include/extend, visibility, lifelines, activation, messages, combined fragments, decision/merge, fork/join, guards, provided/required interfaces, nodes and artifacts.
- Explain how the diagrams complement one another, keep them consistent, and trace them to requirements.

---

# Chapter 12 — Unified Modeling Language (UML)

Continuity note: Chapter 9 established modeling concepts (flows, entities, states, objects) without notation; Chapter 10 designed modules, contracts, and classes; Chapter 11 chose the architecture and patterns. All of that is currently expressed in mixed forms — ASCII sketches, tables, code, ADRs. The profession has a standard language for expressing analysis and design so that teams, tools, and documents agree on meaning. This chapter supplies that language and applies it to LibMS. Every symbol is explained before it is used, and every diagram is checked against the artifacts it must agree with.

## Why This Chapter Matters

Chapter 2's Team A produced three incompatible data formats because no shared, precise representation existed. Diagrams drawn as "boxes and arrows" without defined semantics recreate that problem while looking professional. UML's value is not decoration — it is precise, shared meaning: a filled diamond says something different from a hollow one, and an <<extend>> arrow pointing the wrong way describes a different system. This chapter turns your analysis and design into a model that reviewers can check, implementers can build from, and maintainers can read years later.

## Prerequisites

Chapter 9 (analysis concepts: entities, flows, states, objects/CRC), Chapter 10 (classes, contracts, cohesion/coupling, LSP lesson), Chapter 11 (architecture, modules, patterns, views). No programming required to read; code familiarity helps for class diagrams.

## Start With a Real-World Problem

### The Diagram Everyone Read Differently

A team draws a "UML diagram" for the library system before coding. It has boxes, lines, and diamonds. Everyone approves it. Then:

- The line between Title and Copy has no multiplicity. One developer builds "a title has one copy"; another builds "many copies." The database and the UI disagree.

- The diamond between Loan and Fine is filled (composition), but the author meant "a loan may have a fine, and deleting a loan should keep the fine record for audit." The implementer cascades deletes and destroys audit history.

- The <<extend>> arrow between Waive Fine and Return Book points from base to extension — backwards. A reader concludes waiver is mandatory on every return.

- The sequence diagram has no guards on its branches, so the "queue exists" case is implemented as "always hold," and books vanish from the shelf.

Four diagrams, four ambiguities, four defects — all before code, all caused by notation used without meaning.

Identify the Problem. Each bullet is a notation failure with a semantic consequence. Which UML rule was broken in each case? Keep your list; §12.4–12.7 answer them precisely.

Predict. In UML, does the <<include>> arrow point from the base use case to the included one, or the reverse? And <<extend>>? Most beginners get one of these backwards — and it changes the system's behavior.

## Intuition

### Circuit Symbols, Not Sketches

An electrical engineer draws a resistor as a zigzag and a capacitor as two parallel lines. Every engineer in the world reads the same meaning; the symbols are a language, not art. You cannot substitute a squiggle "that looks about right" and expect the circuit to be built correctly.

UML is that kind of language for software. A filled diamond means "the part cannot outlive the whole." A hollow triangle means "is a kind of." A dashed arrow means "depends on / replies." When you draw them, you are writing a sentence with grammar; when you draw arbitrary boxes and arrows, you are writing noise that happens to look technical.

Two consequences follow. First, learn the symbol before you draw it — this chapter explains every symbol before use. Second, a diagram is a claim: it asserts something about the system that can be checked against the SRS, the code, and the other diagrams. That checkability is the entire point.

## Core Concept

### 12.1 What Is UML? Purpose and Limits

Definition. The Unified Modeling Language (UML) is a standardized, general-purpose graphical modeling language for specifying, visualizing, constructing, and documenting the artifacts of software-intensive systems, maintained by the Object Management Group (OMG).

Purpose — four uses (the classic four):

| Use | Meaning |
| --- | --- |
| Visualize | Make structure and behavior visible (software is invisible — Ch. 1) |
| Specify | State precise, checkable claims about the system |
| Construct | Guide implementation; some tools generate code skeletons |
| Document | Record decisions and structure for reviewers and maintainers |

What UML is NOT (exam-critical):

- Not a process or method. UML is a notation. It says how to draw, not what to do next. The Unified Process (Ch. 3) is a process that uses UML.

- Not a programming language. Class diagrams are not code; they omit algorithm bodies, and most behavior needs prose, decision tables, or code.

- Not a complete specification. The SRS (Ch. 6) carries requirements, quality targets, and constraints that diagrams do not express well.

- Not mandatory in full. Modeling everything in all 14 diagram types is over-modeling (KISS, Ch. 10).

### 12.2 History and Evolution

| Period | Development |
| --- | --- |
| Late 1980s–early 1990s | Competing OO methods: Booch (Grady Booch), OMT (James Rumbaugh), OOSE/Objectory (Ivar Jacobson) |
| 1994–1996 | The "three amigos" unify their methods at Rational; UML 0.8/0.9 published |
| 1997 | UML 1.1 adopted by the OMG (November 1997) — the standardization milestone cited in Chapter 1 |
| 1999–2003 | UML 1.3–1.5 refinements; profiles and tool ecosystems mature |
| 2005 | UML 2.0 — major revision: 13 diagram types, richer interaction and composite-structure modeling |
| 2011–2017 | UML 2.4.1 → 2.5 → 2.5.1 (2017), the widely cited current specification; 14 diagram types |

The unification mattered because before UML, three teams using three methods could not read each other's models — exactly the ambiguity of the opening story, at industry scale.

### 12.3 Building Blocks: Things, Relationships, Diagrams

Things (the vocabulary):

| Kind | Examples |
| --- | --- |
| Structural things | class, interface, component, node, artifact, use case, active class |
| Behavioral things | interaction (messages), state machine (states) |
| Grouping things | package |
| Annotational things | note / comment |

Relationships (the grammar): dependency, association (with aggregation/composition), generalization, realization — detailed in §12.4.

Diagrams (the sentences) — UML 2.x has 14:

| Structural (7) | Behavioral (7) |
| --- | --- |
| Class | Use Case |
| Object | Activity |
| Component | State Machine |
| Composite Structure | Interaction: Sequence |
| Deployment | Interaction: Communication |
| Package | Interaction: Interaction Overview |
| Profile | Interaction: Timing |

Note: the four interaction diagrams are a subset of behavioral diagrams. This course covers the seven marked in bold-ish emphasis in the curriculum: Use Case, Class, Sequence, Activity, State Machine, Component, Deployment — the ones examinations and practice use most.

### 12.4 UML Relationships and Multiplicity

ASCII convention used throughout this chapter (a faithful textual stand-in; the real shapes are described so a rendering tool can regenerate proper graphics):

| UML relationship | Standard notation | ASCII here |
| --- | --- | --- |
| Association | Solid line (no arrowhead required) | --- |
| Navigable association | Solid line with open arrow | --> |
| Aggregation | Hollow diamond at the whole end | --[A]-- |
| Composition | Filled diamond at the whole end | --[C]-- |
| Generalization | Solid line, hollow triangle at parent | --\|> |
| Dependency | Dashed line, open arrow | ..> |
| Realization | Dashed line, hollow triangle | ..\|> |

Semantics (the part that matters):

- Association: a structural relationship — objects of one class are connected to objects of another. Member --- Loan.

- Aggregation (hollow diamond): "has-a", weak whole–part. Parts can exist independently of the whole. Deleting the whole does not delete the parts. Report --[A]-- Loan: a report groups loans; loans survive the report.

- Composition (filled diamond): "contains-a", strong whole–part with coincident lifetime. A part belongs to at most one whole; deleting the whole deletes the parts. Title --[C]-- Copy: copies are the title's holdings; removing the title removes its copies.

- Generalization: "is-a-kind-of"; child inherits parent's structure and behavior and is substitutable (LSP, Ch. 10). StudentFinePolicy --|> FinePolicy.

- Dependency: a using relationship; a change to the supplier may affect the client. Circulation ..> FinePolicy.

- Realization: a class implements an interface. ErpCsvAdapter ..|> MemberRepository.

Multiplicity (how many instances participate at each end):

| Notation | Meaning |
| --- | --- |
| 1 | Exactly one |
| 0..1 | Zero or one (optional) |
| 1..* | One or more |
| 0..* or * | Zero or more |
| 2..5 | Between 2 and 5 |

Constraints in braces refine what multiplicity cannot express: Member 1 --- 0..5 Loan {limit = 3 if student, 5 if faculty}.

Find the Mistake. The opening story's Loan --[C]-- Fine destroyed audit records on loan deletion. Was composition right? (Answer: no. If a fine must survive its loan for audit, the lifetime is not coincident — use a plain association with 0..1, or aggregate with an explicit retention rule. Composition is a lifetime claim, not a "belongs to" feeling.)

### 12.5 Use Case Diagram

Purpose: show the system's functional boundary — which actors interact with which use cases (goals). It answers who does what, not how or in what order.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Actor | Stick figure (external role) | `O / |
| System actor | Stick figure or box with <<actor>> | [Name] |
| Use case | Ellipse with verb-phrase name | ( Use Case Name ) |
| System boundary | Rectangle enclosing use cases | +--- LibMS ---+ |
| Association | Solid line actor–use case | --- |
| Include | Dashed arrow <<include>>, base → included | --<<include>>--> |
| Extend | Dashed arrow <<extend>>, extension → base | --<<extend>>--> |
| Generalization | Solid line, hollow triangle at parent | --\|> |

LibMS use case diagram (overview):

- LibMS  (system boundary)

- +-------------------------------------------+

- O                |                                           |

- /|\  Member ------| ( Search Catalogue )   ( Reserve Title )  |

- / \               |                                           |

- O                |                                           |

- /|\  Counter      | ( Issue Book )        ( Return Book )     |

- / \  Staff -------| ( Renew Loan )                            |

- O                |                                           |

- /|\  Librarian ---| ( Waive Fine )        ( Overdue Report )  |

- / \               |                                           |

- O                |                                           |

- /|\  Accounts ----| ( Dues List )                             |

- / \               |                                           |

- [College ERP] ----| ( Import Members )                        |

- +-------------------------------------------+

Zoom on the three tricky relationships (arrow directions are the exam trap):

- ( Issue Book )  --<<include>>-->  ( Validate Member )

- base                            included: ALWAYS executes

- ( Waive Fine )  --<<extend>>-->   ( Return Book )

- extension                        base; extension point "fine computed";

- guard [librarian requests waiver]

- Librarian  --|>  Counter Staff        (actor generalization: a librarian

- can do everything staff can, plus more)

Explanation. What it represents: the functional scope and the roles that use it. Components: five actors (one a system actor), the boundary, nine use cases, associations, one include, one extend, one actor generalization. Flow: an actor initiates a use case; include factored behavior always runs (validation on every issue); extend adds optional, conditional behavior at a named extension point (waiver only when requested). If a component is missing: no boundary → unclear what is inside the system (Ch. 4 scope); no include → validation duplicated in every flow; wrong extend direction → waiver read as mandatory (the opening defect). Limitation: use case diagrams show no sequence, no data, no rules — those need sequence/activity diagrams and the SRS.

Include vs extend (memorize):

| Dimension | <<include>> | <<extend>> |
| --- | --- | --- |
| Arrow direction | Base → included | Extension → base |
| Execution | Always | Conditional (guard + extension point) |
| Purpose | Factor common behavior | Add optional behavior |
| LibMS | Issue includes Validate Member | Waive Fine extends Return Book |

### 12.6 Class Diagram

Purpose: show the static structure — classes, their attributes and operations, and their relationships. It is the closest diagram to code, and the natural companion of Chapter 9's ER model and Chapter 10's class design.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Class | Rectangle, 3 compartments: name / attributes / operations | boxed, three sections |
| Attribute | visibility name : type [multiplicity] = default | same |
| Operation | visibility name(params) : returnType | same |
| Visibility | + public, - private, # protected, ~ package | same |
| Abstract class / operation | Italic name | {abstract} tag |
| Interface | <<interface>> above name | <<interface>> |
| Static member | Underlined | {static} tag |
| Note/constraint | Folded-corner note | {constraint} |

A full class box (Member):

- +----------------------------------+

- |             Member               |

- +----------------------------------+

- | - memberId : String              |

- | - name : String                  |

- | - type : MemberType              |

- | - status : String                |

- +----------------------------------+

- | + canBorrow() : Boolean          |

- | + activeLoanCount() : Integer    |

- | + addLoan(l : Loan) : void       |

- +----------------------------------+

LibMS relationship skeleton (multiplicities and relationship kinds):

- Member   1  ---------  0..5  Loan          {limit = 3 student, 5 faculty}   (R-11)

- Title    1  --[C]----  1..*  Copy          composition: copies die with title

- Copy     1  ---------  0..*  Loan          {at most 1 ACTIVE loan per copy} (R-21)

- Member   1  ---------  0..*  Reservation

- Title    1  ---------  0..*  Reservation   (the Ch. 9 fix: reservation -> TITLE)

- Loan     1  ---------  0..1  Fine          association, NOT composition (audit)

- Fine     1  ---------  0..1  Waiver

- Report  0..1 --[A]---- 0..*  Loan          aggregation: loans outlive the report

- StudentFinePolicy  --|>  FinePolicy        generalization (Strategy, Ch. 11)

- FacultyFinePolicy  --|>  FinePolicy

- ErpCsvAdapter      ..|>  MemberRepository  realization (Adapter, Ch. 11)

- Circulation        ..>   FinePolicy        dependency

Explanation. What it represents: the domain's static structure and its integrity rules. Components: classes with typed, visibility-marked members; associations with multiplicity; composition/aggregation; generalization; realization; dependency. Flow: none — a class diagram is static; navigation follows association ends. If a component is missing: no multiplicity → the opening story's "one copy or many?" ambiguity; wrong diamond → destroyed audit records; no visibility → encapsulation (Ch. 10) is unenforceable. Limitation: it does not show when things happen (sequence/activity) or state-dependent behavior (state machine).

Two continuity lessons visible here:

- Copy is not subclassed into ReferenceCopy. Chapter 10's LSP lesson: a subclass that refuses issue() breaks substitutability — reference-only is a status attribute, not a subtype.

- Loan --- Fine is a plain association, not composition, because audit retention outlives the loan — the opening story's defect, corrected.

Think About It. Why is Title --[C]-- Copy composition but Report --[A]-- Loan aggregation? Answer in terms of lifetime, not "importance."

### 12.7 Sequence Diagram

Purpose: show one scenario's interactions in time order — which object sends which message to which, and when.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Lifeline | Named box with dashed vertical line | :Name with \| column |
| Activation (focus of control) | Thin rectangle on the lifeline | described (not drawable in plain text) |
| Synchronous message | Solid line, filled arrowhead | --msg--> |
| Asynchronous message | Solid line, open arrowhead | --msg->> |
| Return/reply | Dashed line, open arrow | <--result-- |
| Self message | Arrow looping to same lifeline | --self() on same column |
| Create / destroy | <<create>> / large X at lifeline end | noted |
| Combined fragment | Frame with operator + [guard] | alt / else / end box |

Combined fragment operators: alt (mutually exclusive branches), opt (optional), loop (repetition), par (parallel), ref (reference to another diagram), break, critical.

LibMS: "Return a Book" sequence:

- :StaffUI     :Circulation    :Loan      :FinePolicy   :Reservation   :Audit

- |              |            |            |             |            |

- |--returnBook->|            |            |             |            |

- |              |--close()-->|            |             |            |

- |              |<-daysLate--|            |             |            |

- |              |--computeFine----------->|             |            |

- |              |<-amount-----------------|             |            |

- |  +-------------------------------------------------------------------+

- |  | alt [librarian requests waiver]                                    |

- |  |            |--waive(reason)--------------------------------------->|

- |  |--------------------------------------------------------------------|

- |  | else [no waiver]                                                   |

- |  |            |--collect(amount)                                      |

- |  +-------------------------------------------------------------------+

- |              |--publish("book_returned")                |            |

- |  +-------------------------------------------------------------------+

- |  | alt [reservation queue exists]                                     |

- |  |            |--hold(copyId)--------------->|                        |

- |  |--------------------------------------------------------------------|

- |  | else [no queue]                                                    |

- |  |            |--release(copyId)----------->|                        |

- |  +-------------------------------------------------------------------+

- |              |--record()-------------------------------------------->|

- |<--receipt----|            |            |             |            |

Explanation. What it represents: the time-ordered collaboration realizing the Return use case, including both decision points. Components: six lifelines; synchronous calls (filled arrow) and dashed replies; two alt fragments with guards; an asynchronous event publication to the internal bus (Ch. 11 Observer). Flow: top to bottom is time; left to right is who calls whom. If a component is missing: no guards → the "always hold" defect from the opening story; no alt → the waiver path is invisible; no audit message → D-02 is unimplemented. Limitation: one scenario per diagram; it does not show all cases at once (activity diagram does) nor object structure (class diagram does). Activation bars are described here because plain text cannot render thin rectangles — a rendering tool should draw them for each execution period.

### 12.8 Activity Diagram

Purpose: show the flow of control and data across a workflow — including decisions, concurrency, and (optionally) who performs each step.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Initial node | Filled circle | ● |
| Activity final | Filled circle in circle (bullseye) | ◉ |
| Action | Rounded rectangle | [ Action ] |
| Control flow | Arrow | --> |
| Decision | Diamond, outgoing guards | <> with [guard] labels |
| Merge | Diamond, multiple in / one out | <> |
| Fork / Join | Thick horizontal bar | ==== |
| Swimlane (partition) | Named vertical/horizontal band | column heading |
| Object flow | Rectangle on a flow | noted |

LibMS: return workflow with concurrency:

- ●

- |

- v

- [ Scan book barcode ]

- |

- v

- [ Retrieve open loan ]

- |

- v

- [ Compute fine (R-06) ]

- |

- v

- <>  fine > 0 ?

- [yes]  /  \  [no]

- v    \

- <>     \   waiver requested ?

- [yes]  /  \ [no]\

- v    v     \

- [Record waiver][Collect fine]

- \    /     /

- \  /     /

- <>  merge

- |

- v

- [ Close loan ]

- |

- ==================  fork

- |            |

- v            v

- [ Update copy status ] [ Notify queue / place hold (R-07) ]

- |            |

- ==================  join

- |

- v

- [ Write audit record (D-02) ]

- |

- v

- ◉

Explanation. What it represents: the complete return workflow, all branches in one picture, with two steps running concurrently. Components: initial/final nodes, actions, two decisions with guards, a merge, a fork/join pair. Flow: tokens move along arrows; a fork splits one flow into concurrent flows; a join waits for all incoming flows before continuing. If a component is missing: no merge → dangling branches; a fork without a join → the audit record may be written before the copy status is updated (a real race); no guards → ambiguous branching. Limitation: it shows control flow, not object identity or messages (sequence does that), and not state-dependent rules (state machine does).

Decision vs merge: both are diamonds. Decision = one in, many out (with guards). Merge = many in, one out. Drawing them identically without labels is a classic readability defect.

### 12.9 State Machine Diagram

Purpose: show how one object responds to events over its lifetime — its states, transitions, guards, and actions. This is Chapter 9's state table expressed in standard notation.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Initial pseudostate | Filled circle | ● |
| State | Rounded rectangle, name + optional entry/, do/, exit/ | [ State ] |
| Transition | Arrow labeled event [guard] / action | --event [guard] / action--> |
| Final state | Bullseye | ◉ |
| Self transition | Arrow back to same state | labeled self loop |
| Composite state | State containing substates | nested box |

LibMS: Copy state machine (main cycle):

- ●

- |

- v

- [ Available ] --issue [valid member, under limit] / create loan--> [ Issued ]

- ^                                                               |

- | return [no queue] / close loan, compute fine                  | due date passes

- +---------------------------------------------------------------+

- |                                                               v

- |                                                          [ Overdue ]

- |                                                               |

- |            return [queue exists] / notify first in queue      |

- |                     +----------------------------------------+

- |                     v

- |                 [ Held ] --picked up / create loan--> [ Issued ]

- |                     |  \

- |                     |   +--hold expiry [queue non-empty] / offer next--> (self)

- +--hold expiry [queue empty] / release--+

- any state --declare lost / stop fine, charge replacement (R-10)--> [ Lost ]

- [ Available ] --damaged / record condition (R-13)--> [ Under-repair ]

- [ Under-repair ] --repair complete--> [ Available ]

Transition table (authoritative companion, from Ch. 9):

| From | Event [guard] | To | Action |
| --- | --- | --- | --- |
| Available | issue [valid, under limit] | Issued | create loan, set due date |
| Issued | due date passes | Overdue | flag overdue |
| Issued / Overdue | return [no queue] | Available | close loan, compute fine |
| Issued / Overdue | return [queue exists] | Held | notify first in queue |
| Held | picked up | Issued | create loan for reservee |
| Held | hold expiry [queue non-empty] | Held (self) | offer to next (R-08) |
| Held | hold expiry [queue empty] | Available | release (R-08) |
| Any | declare lost | Lost | stop fine, charge replacement |
| Available | damaged | Under-repair | record condition |
| Under-repair | repair complete | Available | restore |

Explanation. What it represents: every legal state change of a copy, with the guards that make behavior deterministic. Components: six states, initial pseudostate, labeled transitions with events/guards/actions, one self-transition. Flow: an event fires a transition only if its guard holds; the action executes during the transition. If a component is missing: the hold-expiry transitions → Chapter 6's day-4 hole returns; guards → non-determinism (two transitions fire for the same event). Limitation: one class per state machine; cross-object workflows need activity/sequence diagrams. This diagram is the direct source of state-transition tests (Ch. 14).

### 12.10 Component Diagram

Purpose: show the system's physical/logical modules, the interfaces they provide and require, and their dependencies — the development view of Chapter 11's architecture.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Component | Rectangle with <<component>> (or component icon) | [ <<component>> Name ] |
| Provided interface | "Lollipop" (ball) on a stick | --( I ) |
| Required interface | "Socket" (half circle) | --( |
| Ball-and-socket join | Lollipop fitting a socket | --( I )-- |
| Dependency | Dashed arrow | ..> |
| Port | Small square on the boundary | noted |

LibMS component diagram (modular monolith, Ch. 11):

- [ <<component>> Presentation (MVC) ]

- --( ICirculation )--   [ <<component>> Circulation ]

- --( ICatalogue )--     [ <<component>> Catalogue ]

- --( IReports )--       [ <<component>> Reports ]

- [ <<component>> Circulation ]

- --( IFine )--          [ <<component>> Fines ]        (Strategy policies)

- --( IReservation )--   [ <<component>> Reservations ]

- --( ILoanRepository )-- [ <<component>> DataAccess ]

- ..> [ EventBus ]       (Observer: publishes "book_returned")

- [ <<component>> Reservations ] ..> [ EventBus ]   (subscribes)

- [ <<component>> Audit ]        ..> [ EventBus ]   (subscribes)

- [ <<component>> DataAccess ]

- --( IMemberRepository )-- [ <<component>> ErpCsvAdapter ]  (Adapter, I-01)

Explanation. What it represents: the modules from Chapter 11 with explicit contracts; the ball-and-socket joins mean "one provides what the other requires." Components: eight components, provided/required interfaces, dependencies on the internal event bus. Flow: compile-time dependency and runtime invocation follow the interfaces; the bus decouples publisher from subscribers. If a component is missing: no explicit interfaces → modules reach into each other (content coupling, Ch. 10); no DataAccess boundary → storage decisions leak upward. Limitation: it shows structure and contracts, not runtime order (sequence) or physical machines (deployment).

### 12.11 Deployment Diagram

Purpose: show the physical runtime environment — nodes (devices and execution environments), the artifacts deployed on them, and the communication paths between nodes. This is Chapter 11's physical view.

Notation:

| Element | Standard notation | ASCII here |
| --- | --- | --- |
| Node | 3-D cube | nested box |
| Device | <<device>> node | <<device>> |
| Execution environment | <<executionEnvironment>> nested node | <<executionEnv>> |
| Artifact | <<artifact>> rectangle inside a node | <<artifact>> name |
| Communication path | Line between nodes, stereotype for protocol | --<<HTTP>>-- |
| Deployment | Artifact drawn inside its node (or <<deploy>>) | nesting |

LibMS deployment diagram:

- +----------------------------+            +----------------------------------+

- | <<device>>                 |            | <<device>>                       |

- | Counter PC / Member device |            | College Server                   |

- |                            |            |                                  |

- |  +----------------------+  |  <<HTTP>>  |  +----------------------------+  |

- |  | <<executionEnv>>     |  |------------|  | <<executionEnv>>           |  |

- |  | Web browser          |  |            |  | Application runtime        |  |

- |  |  <<artifact>>        |  |            |  |  <<artifact>> libms app    |  |

- |  |  presentation assets |  |            |  |  (one deployable, Ch.11)   |  |

- |  +----------------------+  |            |  +----------------------------+  |

- +----------------------------+            |  +----------------------------+  |

- |  | <<executionEnv>> DBMS      |  |

- [ Barcode scanner ] --<<USB/KB>>--|  |  <<artifact>> libms_db     |  |

- (peripheral at counter)           |  +----------------------------+  |

- |  +----------------------------+  |

- |  | <<artifact>> backup job    |  |

- |  | nightly -> college share   |  |

- |  +----------------------------+  |

- +----------------------------------+

Explanation. What it represents: where the software physically runs and how the parts communicate — one deployable on one server, browsers on counter/member machines, a scanner peripheral, nightly backup to the college share (I-04, R-25). Components: two device nodes, three execution environments, four artifacts, two labeled communication paths. Flow: HTTP requests from browser to app; the app talks to the DBMS in the same node; backups leave nightly. If a component is missing: no backup artifact → R-25 unimplementable; no scanner path → I-02 forgotten; no protocol labels → firewall/network assumptions unstated. Limitation: it shows placement, not behavior or class structure; scaling/replication would add nodes.

### 12.12 How the Diagrams Complement One Another

Each diagram answers a different question; together they form a checkable model:

| Diagram | Question it answers | View (Ch. 11) | Feeds |
| --- | --- | --- | --- |
| Use Case | Who does what? Scope? | Scenarios | SRS traceability, acceptance tests |
| Class | What exists? Structure/rules? | Logical | Code skeleton, schema (with ER) |
| Sequence | How does one scenario unfold in time? | Process | Method design, integration tests |
| Activity | What is the whole workflow, with branches/concurrency? | Process | Implementation logic, test paths |
| State Machine | How does one object react over its life? | Logical/Process | Control logic, transition tests |
| Component | What modules and contracts exist? | Development | Build structure, interfaces |
| Deployment | Where does it run and how does it connect? | Physical | Ops plan, environment constraints |

Consistency rules (the review checklist):

- Every use case is realized by at least one sequence or activity diagram.

- Every message in a sequence diagram corresponds to an operation on the receiving class in the class diagram.

- Every state-machine event corresponds to an operation or a received signal.

- Every class-diagram association with multiplicity is compatible with the ER model and the schema.

- Every component provides the interfaces its neighbors require.

- Every artifact in the deployment diagram exists in the component/development view.

- Every diagram element traces to a requirement (RTM, Ch. 6) or is explicitly design-derived.

A model is only as good as its consistency. Seven beautiful, mutually contradictory diagrams are worse than three consistent ones.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| UML | Standard modeling language | OMG graphical language to specify, visualize, construct, document artifacts | UML 2.5.1 |
| Thing | UML vocabulary item | Structural, behavioral, grouping, or annotational element | class, note |
| Actor | External role | Role played by an entity outside the system that interacts with it | Librarian |
| Use case | Goal-level function | Sequence of actions yielding an observable result of value to an actor | Issue Book |
| Include | Mandatory reuse | Base → included; always executes | Issue includes Validate |
| Extend | Conditional addition | Extension → base, at an extension point with a guard | Waive extends Return |
| Multiplicity | How many at an end | Cardinality constraint on an association end | 0..5 |
| Aggregation | Weak whole–part | Hollow diamond; parts survive the whole | Report–Loan |
| Composition | Strong whole–part | Filled diamond; coincident lifetime | Title–Copy |
| Realization | Implements | Dashed line + hollow triangle to an interface | Adapter ..\|> Repository |
| Lifeline | Participant over time | Named element with a dashed vertical line | :Circulation |
| Activation | Execution period | Thin rectangle on a lifeline while executing | returnBook() |
| Combined fragment | Control construct | Frame with operator (alt/opt/loop/par) and guards | alt [queue exists] |
| Fork / Join | Concurrency split/merge | Thick bar; join synchronizes incoming flows | update status ∥ notify |
| Guard | Boolean condition | [condition] gating a transition or branch | [no queue] |
| Provided / required interface | Ball / socket | Contract offered / needed by a component | IFine |
| Node / Artifact | Runtime host / deployable | Device or execution environment / physical deployable file | College Server / libms app |

## Working Principle

How to build a coherent UML model, step by step:

- Start from the SRS and use cases. Draw the use case diagram: actors, boundary, goals; factor with include, add options with extend (arrows correct!).

- Derive the class diagram from the ER model (Ch. 9) and CRC/classes (Ch. 10): attributes with types and visibility, operations, associations with multiplicity and constraints.

- Realize each significant use case with a sequence diagram (one scenario, with guards and fragments) and/or an activity diagram (whole workflow with branches and concurrency).

- Model lifecycle objects with state machines; verify every state × event cell is defined or explicitly rejected (Ch. 9 coverage).

- Group into components with provided/required interfaces matching Chapter 11's architecture.

- Place artifacts on nodes in the deployment diagram, labeling protocols.

- Cross-check consistency using the seven rules in §12.12; fix contradictions.

- Trace to requirements (extend the RTM with a "model element" column) and review with stakeholders.

- Keep the model current — a stale model is a confident lie (Ch. 6's warning about the RTM applies equally here).

## Diagram and Visual Explanation

### The LibMS Model Map

- flowchart TD

- SRS[SRS v1.0 requirements] --> UC[Use Case Diagram: actors and goals]

- ER[ER model Ch.9] --> CD[Class Diagram: structure and multiplicity]

- CRC[Classes and contracts Ch.10] --> CD

- UC --> SD[Sequence Diagram: one scenario in time]

- UC --> AD[Activity Diagram: whole workflow]

- CD --> SD

- CD --> SM[State Machine: Copy lifecycle]

- ST[State table Ch.9] --> SM

- ARCH[Architecture and modules Ch.11] --> CMP[Component Diagram: contracts]

- CMP --> DEP[Deployment Diagram: nodes and artifacts]

- SD --> CHK{Consistency check: 7 rules}

- AD --> CHK

- SM --> CHK

- CD --> CHK

- CMP --> CHK

- DEP --> CHK

- CHK -->|contradictions| CD

- CHK -->|consistent| MODEL[Baselined UML model in the SDD]

What it represents. How the seven diagrams are derived from earlier artifacts and cross-checked into one baselined model. Why it is needed. It prevents "seven disconnected drawings" and shows that UML is a model, not a gallery. Components. Inputs (SRS, ER, classes, architecture, state table), the seven diagrams, the consistency gate, the baselined model. Flow. Solid arrows are derivation; the contradiction arrow loops back to the structural core (the class diagram) because most inconsistencies originate there. If a component is missing: no consistency gate → the opening story's four ambiguities; no derivation from ER/architecture → diagrams that contradict the schema and the deployment. How it helps. A reviewer can ask "which diagram realizes R-07?" and get a precise answer. Limitation. The map is a workflow, not a hierarchy of importance; in practice you iterate among diagrams daily, and you model only what earns its keep.

## Step-by-Step Example

### A Tiny Model: The Notice-Board App

Three diagrams, ten minutes:

- USE CASE:

- O

- /|\ Clerk --- ( Post Notice ) --<<include>>--> ( Validate Expiry Date )

- / \

- O

- /|\ Student --- ( View Notices )

- / \

- CLASS:

- +---------------------+        +--------------------+

- |      Notice         |        |      Clerk         |

- +---------------------+        +--------------------+

- | - noticeId : String |        | - clerkId : String |

- | - title : String    |        +--------------------+

- | - expiry : Date     |        | + post(n) : void   |

- | - status : Status   |        +--------------------+

- +---------------------+

- | + isExpired() : Bool|          Clerk 1 --- 0..* Notice

- +---------------------+

- SEQUENCE (Post Notice):

- :ClerkUI    :Board      :Notice

- |           |           |

- |--post()-->|           |

- |           |--create-->|

- |           |<-notice---|

- |<-confirm--|           |

Every symbol used is one you have already learned; every relationship carries multiplicity; the include arrow points the right way. Scale this discipline to LibMS and the model is trustworthy.

## Practical Software Engineering Example

### The LibMS UML Model Package

The package delivered with the SDD (Ch. 10) contains: the use case diagram (§12.5), the class diagram (§12.6, full boxes for nine domain classes plus the pattern classes), sequence diagrams for Issue, Return, Reserve, Renew (§12.7 shows Return), the return activity diagram (§12.8), the Copy and Reservation state machines (§12.9), the component diagram (§12.10), and the deployment diagram (§12.11).

Consistency checks actually performed:

| Rule | Check | Result |
| --- | --- | --- |
| Use case realized | Return Book → sequence + activity | ✓ |
| Message ↔ operation | computeFine exists on FinePolicy | ✓ |
| Event ↔ operation | hold expiry maps to a scheduled job + expireHold() | added |
| Multiplicity ↔ schema | Member 0..5 Loan with type constraint ↔ R-11 | ✓ |
| Interfaces match | Circulation requires IFine; Fines provides it | ✓ |
| Artifact exists | libms app ↔ one deployable (ADR-001) | ✓ |
| Traceability | 30 of 32 requirements covered by ≥1 diagram | 2 gaps (see Numerical Example 2) |

Defects the model caught before code: the class diagram had drifted back to Reservation → Copy (the Ch. 9 fix had not propagated); the Return sequence lacked the [no queue] branch; the Copy state machine lacked the hold-expiry self-transition. All three are the same defects that earlier chapters caught in other views — proving that each view catches what others miss, and that consistency checking is not optional.

## Numerical Example

### Example 1 — Multiplicity Bounds: Checking the Model Against Reality

Purpose: multiplicities are claims; check that they are satisfiable with real quantities. Given (stated assumptions): 4,000 members = 3,600 students + 400 faculty; loan limits 3 (student) and 5 (faculty) per R-11; 15,000 copies; at most one active loan per copy (R-21).

- Maximum simultaneous active loans (member side)

- = 3600 x 3 + 400 x 5

- = 10,800 + 2,000

- = 12,800 loans

- Maximum simultaneous active loans (copy side)

- = 15,000 copies x 1 active loan = 15,000 loans

- Binding constraint = min(12,800 , 15,000) = 12,800

- Spare copies at full member utilization = 15,000 - 12,800 = 2,200

Interpretation: the class-diagram multiplicities (Member 1 --- 0..5 Loan with the type constraint, Copy 1 --- 0..1 active Loan) are mutually consistent and physically satisfiable; the member limit binds first. Why it matters: if the copy count were below 12,800, the model would still be "valid UML" but the domain would be over-constrained — a modeling check worth doing before design. Limits: assumes all members borrow to their limit simultaneously (worst case); real utilization is far lower.

### Example 2 — Model Coverage of Requirements

Purpose: measure how much of the specification the model expresses. Given: 32 SRS requirements (Ch. 6); 30 are covered by at least one diagram.

- Model coverage = 30 / 32 x 100 = 93.75%

- Uncovered = 2

Interpretation: the two uncovered items are R-22 (maintainability/handover) and R-24 (availability) — quality attributes that diagrams express poorly. They are not modeling failures; they are handled by the SDD's handover pack, the deployment diagram's backup artifact, and verification drills (as in Chapter 6's RTM). Rule: do not force every requirement into a diagram; record where each is realized — diagram, prose, or drill. Limits: coverage counts links, not quality; a diagram can "cover" a requirement wrongly.

## Comparison

### Aggregation vs Composition

| Dimension | Aggregation (hollow ◇) | Composition (filled ◆) |
| --- | --- | --- |
| Strength | Weak "has-a" | Strong "contains-a" |
| Lifetime | Parts survive the whole | Coincident; parts die with whole |
| Ownership | Part may belong to several wholes | Part belongs to at most one whole |
| Delete cascade | No | Yes |
| LibMS | Report ◇— Loan | Title ◆— Copy |

### Include vs Extend

(§12.5 table — arrow direction, execution, purpose. The single most common exam trap.)

### Activity vs State Machine

| Dimension | Activity diagram | State machine |
| --- | --- | --- |
| Focus | Workflow / control flow | One object's reactive behavior |
| Node meaning | Action (doing something) | State (being something) |
| Trigger | Completion of the action | External event |
| Best for | Return workflow with branches | Copy lifecycle |

### Sequence vs Communication Diagram

| Dimension | Sequence | Communication |
| --- | --- | --- |
| Emphasis | Time order | Object links/structure |
| Ordering | Vertical position | Numbered messages |
| Best for | Reading a scenario chronologically | Seeing collaboration structure |

### UML vs ER/DFD vs Code

| Dimension | UML class diagram | ER diagram | DFD | Code |
| --- | --- | --- | --- | --- |
| Shows | Classes + behavior + relationships | Data entities + relationships | Data movement | Executable detail |
| Behavior | Operations, states | No | Processes (no control) | Full |
| Executable | No | No | No | Yes |

## Advantages and Limitations

Advantages: a standard, tool-supported language gives shared meaning across teams and years; diagrams expose defects cheaply (this chapter caught three); different views catch different defect classes; models support traceability, code skeletons, and test derivation; stakeholders can review structure without reading code.

Limitations, honestly: UML is notation, not method — it will not tell you what to model or when; diagrams can be over-produced (all 14 types for a 12-day app is waste); models drift from code unless maintained; some requirements (quality attributes, business rationale) fit prose better; generated code from class diagrams is skeletal at best; and a diagram's authority is only as good as its consistency with the others. Model what earns its keep; keep it current; check it.

## Common Beginner Mistakes

- <<extend>> arrow reversed. Extension → base, always. Include is base → included.

- Confusing include and extend. Include always runs; extend is conditional at an extension point.

- Diamond confusion. Filled = coincident lifetime + cascade delete; hollow = parts survive.

- Omitting multiplicity. The opening story's "one copy or many?" defect.

- Class diagram as database schema. Classes have behavior and visibility; tables have keys and normalization. Related, not identical.

- Sequence diagrams without guards. Branches become ambiguous; the "always hold" bug.

- Fork without join. Concurrency that never synchronizes → race conditions.

- Decision and merge drawn identically without labels. One-in/many-out vs many-in/one-out.

- State machine without guards on competing transitions. Non-determinism.

- "UML is a process." It is a notation; UP (Ch. 3) is a process that uses it.

- "UML diagrams are code." They omit algorithms; round-trip generation is partial.

- Seven inconsistent diagrams. Consistency rules (§12.12) are mandatory, not optional.

Find the Mistake. A model shows: (a) (Return Book) --<<extend>>--> (Waive Fine); (b) Loan --[C]-- Fine with audit retention required; (c) Member --- Loan with no multiplicity; (d) a fork with no join before the audit action. Name and fix each. (Answers: (a) reverse the arrow — Waive extends Return; (b) use association 0..1, not composition; (c) add 1 and 0..5 {3 student, 5 faculty}; (d) add a join so audit follows both concurrent actions.)

## Academic Perspective

Definitions to reproduce: UML and its four purposes; the three building blocks; the 14 diagram types (7 structural + 7 behavioral, with 4 interaction); actor, use case, include, extend; aggregation vs composition; multiplicity; lifeline, activation, combined fragment; guard; provided/required interface; node, artifact.

Must-draw diagrams (the exam canon): use case with include/extend/generalization; class with visibility, multiplicity, aggregation/composition/inheritance; sequence with lifelines, messages, and an alt fragment; activity with decision/merge/fork/join; state machine with event [guard] / action; component with interfaces; deployment with nodes/artifacts/paths.

Traps that separate grades: include/extend arrow directions; filled vs hollow diamond semantics (lifetime, cascade); aggregation vs association; decision vs merge; fork vs decision; activity (action) vs state (state); UML is not a process; UML 1.1 adopted 1997, UML 2.x has 14 diagrams.

Industry perspective: teams rarely draw all 14; the common working set is use case (or user stories), class/domain model, sequence for tricky flows, state for lifecycle entities, component/deployment for architecture. Tools (Enterprise Architect, Visual Paradigm, PlantUML, Mermaid) render the notation; the semantics in this chapter are what make the drawings meaningful.

## Practical Application

Exercise (Apply). For your project: draw a use case diagram (≥ 5 use cases, ≥ 3 actors, one include, one extend, one generalization — arrows correct); a class diagram (≥ 6 classes with visibility, types, multiplicities, one composition, one aggregation, one generalization, one realization); a sequence diagram for your most complex use case (≥ 5 lifelines, one alt with guards); an activity diagram with a decision, merge, fork and join; a state machine for one lifecycle entity (≥ 4 states, guards on competing transitions); a component diagram with provided/required interfaces; a deployment diagram with nodes, artifacts, and labeled paths. Then run the seven consistency rules and record the results.

### Laboratory Exercise 12 — Prepare UML Diagrams for an Application

- Objective: Produce the UML model package — portfolio items 11 and 12 (use case + class; sequence + activity), extended with state/component/deployment.

- Background theory: §12.4–12.12; Chapters 6, 9, 10, 11 artifacts.

- Required tools: A UML tool (Visual Paradigm, draw.io with UML shapes, PlantUML) or paper; word processor.

- Procedure: (1) Use case diagram from the SRS. (2) Class diagram from the ER model + design classes. (3) Sequence diagram for one core use case with guards. (4) Activity diagram for the same workflow with fork/join. (5) State machine for one entity. (6) Component + deployment diagrams from the architecture. (7) Run the seven consistency rules; log and fix contradictions. (8) Extend the RTM with a model-element column.

- Expected output: 6–10 pages: seven diagrams, each with a symbol legend and a short explanation; consistency-check table; traceability extract.

- Sample reference output (excerpt): Use case: Issue Book --<<include>>--> Validate Member; Waive Fine --<<extend>>--> Return Book. Class: Title 1 --[C]-- 1.. Copy; Member 1 --- 0..5 Loan {3 student, 5 faculty}. Consistency: message computeFine ↔ FinePolicy.computeFine ✓.*

- Viva questions: Which way does the extend arrow point and why? Filled vs hollow diamond? Decision vs merge? Fork vs join? Why is a class diagram not a schema?

- Assessment criteria (10): notation correctness (3), include/extend and diamond semantics (2), guards/fragments (2), cross-diagram consistency (2), traceability (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define UML. Is it a process?

- How many diagram types in UML 2.x? Name the two top categories.

- Which way does the <<include>> arrow point? And <<extend>>?

- What does a filled diamond mean?

- What do +, -, # mean in a class diagram?

- In a sequence diagram, what does a dashed arrow represent?

- Write the standard transition label format for a state machine.

### Short Answer (4–5 marks)

- Differentiate aggregation and composition with examples and lifetime semantics.

- Differentiate include and extend with a diagram.

- Explain decision vs merge and fork vs join in activity diagrams.

- Explain lifeline, activation, and combined fragments.

- Explain provided and required interfaces in component diagrams.

- List five cross-diagram consistency rules.

### Long Answer (10–15 marks)

- Explain UML building blocks and the classification of diagrams; explain use case diagrams with actors, boundary, include, extend, generalization, and a correct example.

- Explain class diagrams with notation, visibility, multiplicity, and all relationship kinds; draw a class diagram for a library system.

- Explain sequence and activity diagrams with notation; draw both for the same use case and explain how they complement each other.

- Explain state machine, component, and deployment diagrams with notation and examples; explain how the seven diagrams form one consistent model.

### Comparison Questions

- Aggregation vs composition.

- Activity diagram vs state machine diagram.

- Sequence diagram vs communication diagram.

### Application-Based Questions

- A model shows Loan ◆— Fine but audit rules require fines to survive loan deletion. Diagnose and correct.

- A sequence diagram always places a returned book on hold. Identify the missing construct and add it.

- A class diagram has Member --- Loan with no multiplicity, while R-11 sets limits 3/5. Correct the model.

### MCQs (with answers and explanations)

- UML is: (a) a process (b) a modeling language (c) a programming language (d) a database.

- UML 2.x has: (a) 9 diagrams (b) 13 diagrams (c) 14 diagrams (d) 7 diagrams.

- Composition is drawn with: (a) hollow diamond (b) filled diamond (c) hollow triangle (d) dashed arrow.

- In aggregation: (a) parts die with the whole (b) parts can survive the whole (c) no ownership (d) always 1:1.

- <<include>> points: (a) included → base (b) base → included (c) actor → use case (d) either way.

- <<extend>> points: (a) extension → base (b) base → extension (c) actor → base (d) always both.

- A dashed arrow in a sequence diagram is: (a) an async call (b) a return/reply (c) creation (d) destruction.

- A thick bar in an activity diagram denotes: (a) decision (b) merge (c) fork/join (d) final node.

- A state transition is labeled: (a) action [event] / guard (b) event [guard] / action (c) guard / event / action (d) event / guard.

- - before an attribute means: (a) public (b) private (c) protected (d) package.

Answer key: 1-b (§12.1). 2-c (§12.3). 3-b (§12.4). 4-b (§12.4). 5-b (§12.5). 6-a (§12.5). 7-b (§12.7). 8-c (§12.8). 9-b (§12.9). 10-b (§12.6).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is UML? Explain its building blocks and diagram classification. Draw a use case diagram for a library system with include and extend. (15)

- Explain class diagram notation. Draw a class diagram for a hospital system showing aggregation, composition, generalization, and multiplicity. (15)

- Draw and explain sequence and activity diagrams for an ATM withdrawal. (12)

- Write short notes: (i) state machine diagram (ii) component diagram (iii) deployment diagram. (3×4)

## Numerical Exercises

Exercise 1 (Multiplicity bounds). A library has 5,000 members: 4,500 students (limit 3) and 500 faculty (limit 5), with 18,000 copies and at most one active loan per copy. Compute the maximum simultaneous active loans from each side, the binding constraint, and the spare copies.

- Hint 1: Member side = 4,500×3 + 500×5.

- Hint 2: Copy side = 18,000×1.

- Hint 3: Binding = min of the two; spare = copies − binding.

- Final solution: Member side 13,500 + 2,500 = 16,000; copy side 18,000; binding 16,000; spare 2,000 copies. The member limit binds; the model is satisfiable.

Exercise 2 (Model coverage). A specification has 40 requirements; 36 are covered by at least one UML diagram. Compute coverage and explain what typically remains uncovered.

- Hint 1: Coverage = covered ÷ total.

- Hint 2: 36/40.

- Hint 3: Which requirement types resist diagramming?

- Final solution: 90%; 4 uncovered — typically quality attributes (maintainability, availability, handover) realized in prose, deployment notes, and verification drills rather than diagrams. Record where each is realized; do not force it into a diagram.

## Diagram-Based Exercises

- Design This: Draw the use case diagram for a hostel mess-feedback system with one include and one extend, arrows correct, and explain each arrow's direction.

- Find the Mistake: A class diagram shows Order ◆— Customer and Department ◇— Employee (employees must survive department deletion). Identify both errors and correct the diamonds.

- Complete: A sequence diagram for Issue Book has no alt for the loan-limit refusal. Add the fragment with guards and the refusal message.

- Design This: Convert Chapter 9's Copy state table into a full state machine with event [guard] / action labels, including the hold-expiry self-transition.

- Interpret: Given a deployment diagram with two device nodes and an unlabeled line between them, state what is missing and why it matters operationally.

## Case Study

### LibMS — Chapter 12 Installment: The Model That Caught the Drift

The team draws the seven diagrams from the SRS, ER model, design classes, and ADR-001. The consistency review (§12.12) surfaces three contradictions:

- Class vs ER: the class diagram had drifted back to Reservation → Copy; Chapter 9 had corrected this to Reservation → Title. The model review catches the regression that code review might have missed until production.

- Sequence vs requirement: the Return sequence lacked the [no queue] branch — the exact "always hold" defect from the opening story. Added as an alt fragment with guards.

- State machine vs requirement: the Copy state machine lacked the hold-expiry self-transition for a non-empty queue (R-08). Added, with the offer-to-next action.

The team also extends the RTM with a model-element column: R-06 → FinePolicy + decision table; R-07/R-08 → Reservation association + Copy state machine; R-11 → Member–Loan multiplicity constraint; R-21 → Copy active-loan constraint + sequence alt. Coverage reaches 30/32 (93.75%); R-22 and R-24 are recorded as realized by the handover pack and the deployment/backup artifact plus drills.

The model is baselined into the SDD alongside the architecture. Three defects, zero code, one afternoon — the same economic argument as Chapters 6 and 9, now with a standard notation that any future maintainer can read.

Improve the Design. The model has a Copy state machine but no Reservation state machine. Draw it (queued → held → fulfilled / expired / cancelled) and identify one transition that the Copy machine cannot express — then add the corresponding message to the Return sequence diagram.

## Interview Questions

- "What is UML and what is it not?" — A standardized modeling language for visualizing/specifying/constructing/documenting; not a process, not code, not a complete specification.

- "Include vs extend?" — Include: base → included, always executes, factors common behavior. Extend: extension → base, conditional at an extension point.

- "Aggregation vs composition?" — Hollow vs filled diamond; parts survive vs coincident lifetime and cascade delete; give one example of each.

- "Sequence vs activity?" — Time-ordered messages between objects for one scenario vs whole workflow with decisions and concurrency; they complement.

- "How do you keep a UML model trustworthy?" — Cross-diagram consistency rules (messages ↔ operations, events ↔ operations, multiplicity ↔ schema, interfaces ↔ contracts), traceability, and keeping it current.

- "Which diagrams do you actually use?" — Use case/stories, class/domain model, sequence for tricky flows, state for lifecycle entities, component/deployment for architecture; model what earns its keep.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you define UML, its four purposes, and its limits? (§12.1)

- Can you name the building blocks and the 14 diagram types? (§12.3)

- Can you use all six relationships with correct symbols and multiplicities? (§12.4)

- Can you draw a use case diagram with correctly directed include and extend? (§12.5)

- Can you draw a class diagram with visibility, types, and correct diamonds? (§12.6)

- Can you draw a sequence diagram with guarded alt fragments? (§12.7)

- Can you draw an activity diagram with decision/merge and fork/join? (§12.8)

- Can you state the seven consistency rules and apply them? (§12.12, Case Study)

## Connection With Previous and Next Chapters

Chapters 9–11 produced the analysis models, the detailed design, and the architecture; this chapter expressed them in a standard, checkable notation and caught three contradictions across views. The model and the SDD now describe precisely what to build. The next question is practical: how do three developers turn this design into working code without diverging, and how do they keep it consistent as it changes? Chapter 13 — Software Implementation, Coding Standards and Configuration — covers translating design into code, coding standards and reviews, defensive and secure coding, refactoring and technical debt, builds, and software configuration management with version control.

## Learning Objectives (recorded)

- Define UML, state its purpose and limits, and summarize its history and evolution.
- Identify UML's building blocks — things, relationships, diagrams — and the 14 diagram types (structural vs behavioral).
- Use UML relationships correctly: association, aggregation, composition, generalization, dependency, realization, with multiplicity.
- Construct and interpret seven diagrams in depth: Use Case, Class, Sequence, Activity, State Machine, Component, Deployment.
- Apply the correct notation for actors, include/extend, visibility, lifelines, activation, messages, combined fragments, decision/merge, fork/join, guards, provided/required interfaces, nodes and artifacts.
- Explain how the diagrams complement one another, keep them consistent, and trace them to requirements.

## Key Takeaways (recorded)

- UML is the OMG-standard graphical language for specifying, visualizing, constructing, and documenting software artifacts — a notation, not a process, born from unifying Booch, OMT, and OOSE and adopted by OMG in 1997, now at UML 2.x with 14 diagram types built from things, relationships, and diagrams. Its relationships carry precise semantics: association, aggregation (parts survive), composition (coincident lifetime), generalization (substitutable is-a), dependency, realization, each qualified by multiplicity and constraints. Seven diagrams carry the working model: use case (actors, boundary, include base→included, extend extension→base), class (compartments, visibility, multiplicity, relationships), sequence (lifelines, activation, synchronous/asynchronous/return messages, guarded combined fragments), activity (actions, decision/merge, fork/join), state machine (event [guard] / action), component (provided/required interfaces), and deployment (nodes, artifacts, communication paths). Their power is in combination and consistency: seven rules cross-check them, and for LibMS that review caught a drifted association, a missing sequence branch, and a missing state transition — three production defects, killed on paper. The model joins the SDD as the readable, checkable statement of what will be built.
- UML is a language with grammar; arbitrary boxes and arrows are noise that looks technical.
- UML is not a process, not code, not a complete specification; model what earns its keep.
- Include: base → included, always. Extend: extension → base, conditional. Never reverse them.
- Filled diamond = coincident lifetime + cascade; hollow diamond = parts survive. Choose by lifetime.
- Multiplicity and constraints are claims — check them against real quantities.
- Sequence = one scenario in time with guards; activity = whole workflow with fork/join.
- State machines use event [guard] / action; guards make behavior deterministic.
- Components expose provided/required interfaces; deployment places artifacts on nodes with labeled paths.
- Seven consistency rules make the diagrams one model; inconsistency is worse than incompleteness.

## Self-Assessment (recorded)

- 1 What Is UML? Purpose and Limits
- 2 History and Evolution
- 3 Building Blocks: Things, Relationships, Diagrams
- 4 UML Relationships and Multiplicity
- 5 Use Case Diagram
- 6 Class Diagram
- 7 Sequence Diagram
- 8 Activity Diagram
- 9 State Machine Diagram
- 10 Component Diagram

