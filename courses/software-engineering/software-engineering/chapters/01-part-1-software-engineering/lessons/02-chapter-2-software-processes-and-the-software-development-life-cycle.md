---
lesson_id: SOFTWARE-ENGINEERING-CH01-L02
title: "Chapter 2 — Software Processes and the Software Development Life Cycle"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 60
order: 2
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-2-software-processes-and-the-software-development-life-cycle"
---

**Summary.** Chapter 2 — Software Processes and the Software Development Life Cycle
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Define a software process and distinguish it from a software product and a process model.
- Identify the elements of a process: framework activities, actions, tasks, work products, deliverables, roles, milestones, and entry/exit criteria.
- Explain the generic process framework — Communication, Planning, Modeling, Construction, Deployment — and what happens in each.
- Explain umbrella activities and why they run across the whole project rather than inside one phase.
- Describe the four process flows (linear, iterative, evolutionary, parallel) at a conceptual level.
- Define SDLC, justify its necessity, and explain each phase with its purpose, inputs, outputs, and completion criteria.
- Trace the artifact chain: how the output of one phase becomes the input of the next.
- Distinguish framework activities from SDLC phases, and reconcile terminology differences between textbooks.
- Explain the role of documentation as the memory of a process, and the basics of software process improvement (SPI) and process maturity.
- Explain why different projects legitimately follow different processes.

---

# Chapter 2 — Software Processes and the Software Development Life Cycle

Continuity note: In Chapter 1, you learned that Software Engineering is a layered technology, and that the process layer is the "glue" that holds methods and tools together. You also met the ten-box lifecycle mental model. This chapter opens that process layer: what a software process actually is, what it is made of, and how the lifecycle's work is organized into phases whose outputs feed one another. Chapter 3 will then study the named patterns (models) for arranging this work.

## Why This Chapter Matters

Chapter 1's opening disaster — the weekend library program — failed for engineering reasons. This chapter supplies the first structural remedy: an agreed way of working. Every technique you will learn later (the SRS in Chapter 6, the Gantt chart in Chapter 7, design reviews in Chapter 10, test plans in Chapter 14) is a component of a process. Without understanding the process skeleton, those techniques are disconnected rituals. With it, you can look at any software team — a three-student project or a thousand-person product company — and see the same underlying engine running at different scales.

## Prerequisites

You should understand Chapter 1's foundations: software = programs + data structures + documentation; the layered technology (quality focus → process → methods → tools); the ten-box lifecycle mental model; and the program-versus-product distinction. No programming or mathematics beyond arithmetic is required.

## Start With a Real-World Problem

### The Tale of Two Teams

Two student teams, of equal programming skill, receive the same brief: build the college's Library Management System (LibMS) in one semester. The college will deploy whichever system proves trustworthy.

Team A starts coding on day one. It feels productive: screens appear within a week. But nobody interviewed the librarian about the fine rules — each developer invents a different interpretation. Two members independently choose different file formats for book records, because no one ever agreed on the data design. The third member builds a search feature against a third format. At week 8, they try to combine their parts; nothing fits. They spend two weeks rewriting. The librarian sees the system for the first time in week 9 — and immediately spots the wrong fine rules and a missing reservation workflow. There is no documentation, so fixing these means archaeology in each other's code. The demo crashes on concurrent use. The college declines to deploy.

Team B spends week 1 talking to the librarian and counter staff, writing down the actual rules, and agreeing on scope. In week 2 they produce a short agreed requirements document and a one-page data design that all three members commit to. They hold a 15-minute checkpoint with the librarian every Friday. They integrate their parts early, in week 5, while the code is still small. The librarian pilots the system at one counter in week 9, finds two usability problems, and the team fixes them before full rollout. They hand over with a short manual and a documented codebase. The college deploys their system.

Same talent. Same ten weeks. Same problem. The only difference was the process — the agreed activities, their order, their checkpoints, and their outputs.

Identify the Problem. List Team A's failures. Notice that none of them is "someone couldn't code." Categorize each failure as: missing communication, missing planning, missing modeling, missing early construction discipline, or missing feedback.

Predict. Team B's process sounds like "more overhead." Count the actual overhead: roughly how many hours did interviews, the data-design page, and weekly 15-minute checkpoints cost across ten weeks? Compare that with Team A's two-week integration rewrite. Keep both numbers in mind when we discuss the economics of process later in this chapter.

## Intuition

### An Orchestra, Not a Solo

A brilliant soloist needs no conductor: the music lives in one head. Put eighty brilliant musicians in a hall without a score, a conductor, or rehearsals, and you get noise — not because anyone lacks skill, but because coordination was never designed.

A software process is the score, the rehearsal schedule, and the conductor for a software team. It answers, in advance: What do we do, in what order, who does it, what must each piece of work produce, how do we check it, and when do we synchronize? Individual skill (methods and tools, in Chapter 1's layers) still matters enormously — but the process is what turns individual skill into a coherent product.

Two clarifications this analogy gives you for free:

- A process is not bureaucracy. The score exists so musicians can play together, not to generate paperwork. A three-person team needs a light score; an eighty-person team needs a fuller one. Right-sizing is itself an engineering decision.

- A process is not a single fixed sequence. Orchestras rehearse sections separately, then together, then refine — repetition and overlap are normal. Software processes likewise come in different flows (§2.6), and Chapter 3 studies the named patterns for arranging them.

## Core Concept

### 2.1 What Is a Software Process?

Simple explanation. A software process is the agreed way a team works to produce and evolve software: which activities happen, in what order, by whom, producing what, checked how.

Formal definition. Sommerville defines it directly:

A software process is a set of related activities that leads to the production of a software product.

Pressman describes the same idea structurally: a process is a framework of activities, actions, and tasks, populated with work products, quality-assurance points, and project-management checkpoints, arranged in a process flow suited to the project.

Three things follow from these definitions:

- A process is about activities, not code. Coding is one task inside one activity. The process covers everything from first conversation to post-release evolution.

- A process is enacted, not just written. A process document nobody follows is not a process; it is documentation about an imaginary process. The real process is what the team actually does — which may be chaotic even when a manual exists (Chapter 1's standards myth).

- Process ≠ product ≠ model. The product is what you deliver (programs + data + documentation). The process is how your team produces and evolves it. A process model is a named, abstract pattern of a process — a reusable recipe that a concrete process instantiates and tailors. Your team's actual process for LibMS this semester is an instance; "the Waterfall model" or "the Spiral model" (Chapter 3) are patterns. Confusing these three is the most common examination error in this part of the subject.

### 2.2 Elements of a Software Process

Pressman's process hierarchy decomposes work from broad to concrete:

- FRAMEWORK ACTIVITY        a broad kind of work           e.g., Communication

- └── ACTION             a coherent set of tasks        e.g., Elicit fine rules

- └── TASK         one small, well-defined job    e.g., Interview the librarian

- └── WORK PRODUCT   the tangible output    e.g., Signed elicitation notes

What this diagram represents and why it matters. It shows how an intimidating activity ("do requirements") becomes executable work. Each level answers a different management question: activities tell you what kind of work is happening; actions tell you what is being accomplished; tasks tell you what a person does today; work products tell you what exists afterward that didn't before. If any level is missing, the process degrades: without tasks, plans are vague wishes; without work products, "progress" is unobservable (recall software's invisibility, Chapter 1 §1.3); without the activity level, teams drown in tasks with no coherent purpose. Its limitation: real work interleaves levels — you may return to an "earlier" action when a work product fails review.

The full set of process elements you should be able to name:

| Element | Meaning | LibMS example |
| --- | --- | --- |
| Activity / action / task | The work, from broad to concrete | Communication → elicit fine rules → interview librarian |
| Work product | Any tangible output of work | Elicitation notes, SRS, design document, test report |
| Deliverable | A work product formally handed to a customer or the next stage | The signed-off SRS given to the design stage |
| Role | Who is responsible | Librarian = customer/domain expert; student 1 = data design owner |
| Milestone | A significant checkpoint marking completion of something | "SRS approved by librarian" |
| Entry criteria | Conditions that must hold before work may start | Design starts only after SRS is agreed |
| Exit criteria | Conditions that must hold before work counts as done | Design done only when it covers every SRS requirement and passes review |
| Measurement points | Where data is collected | Hours logged per task; defects found per review |

Note the pairing: a milestone marks when something is achieved; a deliverable is what is handed over; exit criteria define how we know it is genuinely achieved. "Week 6" alone is not a milestone; "SRS approved in week 6" is.

A baseline is a work product that has been reviewed, agreed, and placed under change control — it may still change, but only deliberately, not casually. The SRS becomes a baseline so that designers and testers can rely on it (formalized in Chapters 6 and 13).

### 2.3 Characteristics of a Well-Defined Process

A process worth following exhibits these properties (a synthesis of the textbook treatments, not a single canonical list):

- Goal-directed — every activity exists to move the product toward agreed objectives; nothing is ritual for its own sake.

- Structured and ordered — activities have defined relationships: what precedes what, what may overlap, what repeats.

- Repeatable — a similar project can follow it again with similar results; success is not dependent on one hero (this is exactly what maturity level 2 captures, §2.12).

- Observable — it produces work products and measurements, making invisible software progress visible to managers and customers.

- Checkable — entry/exit criteria and reviews let the team verify quality at each step, not only at the end.

- Tailorable — it can be lightened or strengthened to fit project size, risk, and criticality (§2.13).

- Improvable — it is measured and revised; the process itself is an engineered artifact (SPI, §2.12).

Think About It. Team A in our story had roles implicitly (each member owned a feature) and tasks implicitly (everyone was busy). Which process elements were entirely missing? Map your answer to the elements table above — you should find at least four.

### 2.4 The Generic Process Framework: Five Activities

Pressman's generic process framework identifies five activities present in every software project, from a two-day script to a decade-long platform. (Chapter 1's Working Principle introduced them; now we formalize them.)

UMBRELLA ACTIVITIES  (applied throughout — see §2.5)
tracking & control · risk management · quality assurance · reviews · measurement · configuration management · documentation
=========================================================================================================
+---------------+   +----------+   +----------+   +--------------+   +------------+
| COMMUNICATION |-->| PLANNING |-->| MODELING |-->| CONSTRUCTION |-->| DEPLOYMENT |
+---------------+   +----------+   +----------+   +--------------+   +------------+
        ^                                                                  |
        +--------------------------- feedback / iteration -----------------+

What the diagram represents. The five framework activities as the engine of all software work, with umbrella activities spanning above them (not inside any one of them), and a feedback path from deployment back to communication. The arrows show the dominant order of first-time work, not a mandate that each happens exactly once — §2.6 shows the different flows.

Each activity, with its purpose and its LibMS instance:

- Communication — understand the problem with the customer and stakeholders before solving it: elicit needs, clarify rules, agree scope. LibMS: interviews with the librarian; the fine-rule agreement. Team A skipped this and paid for it in week 9.

- Planning — define the work: tasks, order, effort, schedule, resources, risks. LibMS: which features fit in ten weeks; who owns data design; what could go wrong.

- Modeling — make the invisible visible: model requirements (analysis) and design the solution before and while coding. LibMS: the one-page data design; later, DFDs and UML (Chapters 9–12). Team A's three incompatible file formats are a modeling failure.

- Construction — code and test as one inseparable activity. Writing code without testing it is half an activity. LibMS: implement the issue/return module and unit-test the fine calculation immediately.

- Deployment — deliver to real users, support real operation, and collect feedback that re-enters communication. LibMS: the week-9 single-counter pilot and its two usability findings.

If an activity is missing: no communication → wrong product; no planning → chaos and overruns; no modeling → structural disasters found late; no construction discipline → defective code; no deployment feedback → a system that never improves and slowly loses its users. Limitation of the framework: it tells you what kinds of work must exist, not how to arrange them — that arrangement is precisely what process models (Chapter 3) supply.

Terminology variance (important for examinations). Sommerville compresses the same reality into four fundamental activities: software specification; software design and implementation; software validation; software evolution. The mapping is direct: specification ≈ communication + requirements modeling; design and implementation ≈ modeling + construction; validation ≈ testing and acceptance; evolution ≈ post-deployment work. Neither list is "wrong" — say which author's framework you are using.

### 2.5 Umbrella Activities

Some work cannot be confined to one phase because it protects the whole project. Pressman calls these umbrella activities; they are applied continuously, across all framework activities:

| Umbrella activity | Purpose | LibMS instance | Formalized in |
| --- | --- | --- | --- |
| Project tracking & control | Compare actual progress against plan; act on deviations | Weekly check of hours and milestones | Ch. 8 |
| Risk management | Find and defuse threats before they detonate | "What if the pilot counter's PC dies?" | Ch. 8 |
| Software quality assurance | Ensure the process itself is followed and adequate | Checklist that reviews actually happen | Ch. 15 |
| Technical reviews | Examine work products to remove defects early | Librarian + team review of the SRS | Ch. 15 |
| Measurement | Collect data on effort, size, defects | Hours per task; defects per review | Ch. 8 |
| Software configuration management | Control versions and changes to work products | One shared Git repository from day 1 | Ch. 13 |
| Reusability management | Identify and exploit reusable components | Reuse the college's existing member database | Ch. 11, 13 |
| Work product preparation & production | Create documentation, models, records properly | The user manual; the handover pack | Throughout |

Why "umbrella"? Picture the five framework activities as people walking through rain; the umbrella covers all of them at once. Configuration management, for example, is not something you do "in the coding phase" — the SRS, the design, and the test cases all need version control too. A common beginner error is treating umbrella activities as optional polish added at the end. Team A discovered this when three incompatible data formats had accumulated with no shared, controlled design artifact.

### 2.6 Process Flows: How Activities Can Be Arranged

The framework says what work exists; the process flow says how it is arranged in time. Pressman identifies four basic flows:

- LINEAR:        C → P → M → K → D                     (each activity once, in sequence)

- ITERATIVE:     C → P → M → K → D

- ^__________|                      (repeat the loop, refining the same work)

- EVOLUTIONARY:  ((C P M K D)) → ((C P M K D)) → ...     (each circuit delivers a more complete,

- usable version — the product "grows")

- PARALLEL:      C → P → M → K → D   (track 1: e.g., database)

- M → K         (track 2: e.g., search UI — runs concurrently)

(C = Communication, P = Planning, M = Modeling, K = Construction, D = Deployment; schematic only.)

Reading the sketches. Linear executes each activity once. Iterative repeats activities to refine work before release (loop back when a review or test reveals problems). Evolutionary circles through all five activities repeatedly, each circuit producing a releasable, increasingly complete version — deployment feedback drives the next circuit. Parallel runs two or more activity chains concurrently (one sub-team models the database while another constructs a prototype interface), merging later.

Why this matters now: the same five activities can be arranged in radically different shapes, and the right shape depends on the project — stable vs. volatile requirements, high vs. low risk, available customer feedback. Chapter 3's process models are essentially named, disciplined prescriptions for these flows. You are not ready to choose a model until you can see that the activities are constant; the arrangement is the variable.

### 2.7 What Is the SDLC?

The problem first. A team knows the five kinds of work exist. But a real project needs more than kinds of work: it needs stages with boundaries — so that managers can ask "where are we?", customers can ask "what do I sign off next?", and new members can ask "what should already exist?". Without stages, "we're 80% done" is a guess (and famously stays 80% for a long time).

Formal definition. The Software Development Life Cycle (SDLC) is the structured sequence of phases through which a software product passes, from initial problem recognition to delivery and subsequent evolution, where each phase has defined activities, inputs, outputs, and completion criteria.

Need for the SDLC — what it buys:

- Visibility: phases and milestones make progress observable despite software's invisibility.

- Quality gates: exit criteria stop defective work from flowing downstream (the cheap-defect-removal economics of Chapter 1).

- Division of labor: different specialists can own different phases while sharing defined artifacts.

- Customer control points: the customer reviews and approves specific deliverables at specific times.

- A basis for planning and estimation: you can estimate and schedule phases (Chapter 7); you cannot schedule "chaos."

SDLC vs the full software life cycle — a scope nuance. "SDLC" in most undergraduate syllabi is development-centric: it ends around deployment and maintenance. The international standard ISO/IEC/IEEE 12207 defines a broader life cycle that also includes acquisition, supply, operation, and retirement/disposal — software is eventually switched off and its data migrated, which is itself an engineered activity. Earlier editions of 12207 (1995/2008) grouped processes as primary (acquisition, supply, development, operation, maintenance), supporting (documentation, configuration management, QA, verification, validation, reviews, audits, problem resolution), and organizational (management, infrastructure, improvement, training) — a classification many textbooks still use. The 2017 edition harmonizes with systems engineering into four groups: agreement, organizational project-enabling, technical management, and technical processes. Notice how the supporting processes correspond closely to Pressman's umbrella activities — different vocabulary, same insight.

### 2.8 The Phases of the SDLC

Below, each phase is defined by its purpose → key work → input → output → example exit criterion, with its LibMS instance. Two ordering notes before the list:

- Feasibility placement varies by textbook. This course follows Chapter 1's model: feasibility comes early, before heavy requirements investment — but it is revisited once requirements make costs clearer. Some syllabi list it after preliminary requirement gathering, because you need a rough idea of the system to judge feasibility at all. Both are defensible; say which convention you use in an exam.

- Planning is cross-cutting. Some syllabi list "planning" as a phase; in our model it is an ongoing management activity (Chapters 7–8) with an initial concentrated burst after feasibility. Likewise, analysis modeling (Chapter 9) bridges requirements and design rather than sitting in a sealed box.

1. Problem identification (preliminary investigation). Purpose: establish what pain exists, for whom, and roughly what success means — before proposing any solution. Key work: talk to affected people; write a problem statement and scope sketch; identify stakeholders. Input: the triggering complaint or opportunity. Output: problem statement / project brief. Exit example: the librarian agrees the statement describes the real problem. LibMS: Chapter 1's charter sketch.

2. Feasibility study. Purpose: decide whether the problem is worth solving this way at all — technically, economically, operationally, legally, on schedule. Key work: evaluate options (including "do nothing" and "buy instead of build"); estimate rough costs/benefits. Input: problem statement. Output: feasibility report with a go / no-go / reshape recommendation. Exit example: college administration approves proceeding. LibMS: can three students build it in a semester, and can the library operate it? (Chapter 4 does this properly.) Note: feasibility asks "should we build it?" — requirements analysis asks "exactly what must it do?" Different questions, different chapters.

3. Requirement gathering (elicitation). Purpose: discover what stakeholders actually need — rules, workflows, constraints, expectations. Key work: interviews, observation, document study, workshops (Chapter 5). Input: approved problem scope. Output: elicitation notes; raw requirement statements. Exit example: all identified stakeholder groups have been heard. LibMS: the fine rule (₹1/day after a 7-day grace period, holidays excluded, capped at book price) is discovered, not invented.

4. Requirement analysis and specification. Purpose: turn raw needs into a precise, consistent, complete, agreed specification. Key work: classify functional/non-functional requirements; resolve conflicts; model; write the SRS; validate with stakeholders (Chapter 6). Input: elicitation notes. Output: baselined SRS. Exit example: librarian signs the SRS; every requirement is testable. LibMS: "search ≈ 1 s" becomes a stated, measurable requirement.

5. System design. Purpose: decide how the system will satisfy the SRS — structure before substance. Key work: architectural (high-level) design: components, data design, interfaces; then detailed (low-level) design: module logic, algorithms (Chapters 10–12). Input: baselined SRS. Output: design document (HLD + LLD). Exit example: design covers every SRS requirement and passes review. LibMS: one agreed database schema — the artifact whose absence doomed Team A.

6. Implementation (coding and unit testing). Purpose: translate design into working, verified code. Key work: code to standards; unit-test each module as it is built; review code; integrate continuously (Chapter 13). Input: design document. Output: source code + unit test results under version control. Exit example: all modules compile, pass unit tests, and are reviewed. LibMS: the fine-calculation module built and boundary-tested together.

7. Testing (integration, system, acceptance). Purpose: verify the assembled system against the SRS and validate it against real user needs. Key work: integrate and test interactions; system-test functionality and quality attributes; user acceptance testing (Chapters 14–15). Input: integrated build + SRS + test plan. Output: verified build + test reports + defect records. Exit example: all planned tests executed; no open critical defects; acceptance signed. LibMS: two-counter concurrency test; librarian's acceptance walkthrough.

8. Deployment. Purpose: put the system into real operation safely. Key work: install/configure; migrate data from the old system; train users; cut over (often via pilot); hand over documentation (Chapters 13, 17). Input: accepted build + migration plan + manuals. Output: operational system + release notes + trained users. Exit example: pilot counter runs a full week without data loss. LibMS: migrate the paper registers' current loans into the database — carefully, with verification.

9. Maintenance and evolution. Purpose: keep the system correct, current, and useful for years. Key work: fix defects (corrective); adapt to environment changes (adaptive); improve (perfective); prevent future problems (preventive) — Chapter 16. Input: user feedback, defect reports, change requests. Output: updated releases + updated documentation. Exit example (per change): regression tests pass; records updated. LibMS: next year's fine increase, handled by next year's student team — safely, because the process left them artifacts, not archaeology.

### 2.9 The Artifact Chain: Outputs Become Inputs

The phases are not arbitrary buckets; they are linked by work products. Each phase consumes the previous phase's baselined output and produces the next phase's input:

| Phase | Consumes | Produces (→ consumed by) |
| --- | --- | --- |
| Problem identification | Stakeholder pain | Problem statement (→ feasibility) |
| Feasibility | Problem statement | Feasibility report, go/no-go (→ requirements, planning) |
| Requirements (gather + analyze) | Problem statement, feasibility report | SRS (→ design, planning, testing) |
| Design | SRS | Design document (→ implementation, integration testing) |
| Implementation | Design document | Code + unit test results (→ testing) |
| Testing | Build, SRS, design, test plan | Verified build + test reports (→ deployment, acceptance) |
| Deployment | Accepted build, manuals, migration plan | Live system + feedback (→ maintenance, next requirements) |
| Maintenance | Feedback, change requests | New releases + updated artifacts (→ re-enters the chain) |

Two observations that distinguish deep understanding from memorization:

- The SRS feeds more than design. Testers derive acceptance tests from the SRS, and planners estimate from the SRS. An artifact can be consumed by several phases — the chain is really a network.

- A defective artifact poisons everything downstream. A wrong fine rule in the SRS becomes a wrong design, wrong code, and wrong tests that "pass" against the wrong rule. This is why exit criteria and reviews exist at each handoff: the artifact chain is only as strong as its weakest baselined link.

### 2.10 Framework Activities vs SDLC Phases

Beginners routinely merge these. Keep them separate:

| Dimension | Framework activities | SDLC phases |
| --- | --- | --- |
| What they are | Kinds of work (communication, planning, modeling, construction, deployment) | Stages of the project's calendar, with boundaries and gates |
| How often they occur | Recur throughout, in every model, in every phase to some degree | Each phase is a defined stretch of the lifecycle (possibly revisited) |
| Example | "Modeling" happens during requirements and design and even debugging | "System design" is the stage where the design document is baselined |
| Defined by | The nature of software work (universal) | The chosen process model's arrangement (project-specific) |
| Exam phrasing | "List the generic framework activities" | "Explain the phases of the SDLC with deliverables" |

A phase typically contains several activities: the design phase is mostly modeling, but includes communication (clarifying requirements), planning (design task assignments), and umbrella reviews. Conversely, one activity spans many phases: communication never stops.

Mapping to Chapter 1's mental model (your continuity anchor):

| Ch. 1 lifecycle box | SDLC phase here | Dominant framework activity | Course chapter |
| --- | --- | --- | --- |
| Problem identification | Problem identification | Communication | 1, 4 |
| Feasibility analysis | Feasibility study | Communication + Planning | 4 |
| Requirements engineering | Requirement gathering + analysis/specification | Communication + Modeling | 5–6 |
| Planning & estimation | Cross-cutting (initial burst after feasibility) | Planning + umbrella tracking | 7–8 |
| Software analysis | Analysis part of the requirements→design bridge | Modeling | 9 |
| Software design | System design (HLD + LLD) | Modeling | 10–12 |
| Implementation | Implementation (coding + unit testing) | Construction | 13 |
| Testing & QA | Testing (integration/system/acceptance) | Construction + umbrella SQA | 14–15 |
| Deployment & delivery | Deployment | Deployment | 13, 17 |
| Maintenance & evolution | Maintenance | All five, in miniature | 16 |

Compare. A classmate says: "Framework activities and SDLC phases are the same list with different names." Refute this in three sentences, using modeling and the design phase as your example. (Model answer: activities are kinds of work that recur everywhere; phases are gated calendar stages; modeling occurs inside requirements, design, and even maintenance, while "the design phase" is one baselining stage that also contains communication and planning.)

### 2.11 Software Documentation: The Memory of the Process

Because software is invisible (Chapter 1), documentation is the only durable memory of a project's decisions. Each phase's work products (§2.9) are documentation in the broad sense — not just manuals:

- Customer-facing: SRS (the agreement), user manual, release notes.

- Engineering-facing: design document, data dictionary, test plan and cases, code comments.

- Management-facing: plan, schedule, risk register, status reports, measurement logs.

Documentation is what allows a different person to review, test, maintain, or hand over the work. LibMS's survival across yearly student teams depends more on its artifact set than on any individual's code.

Right-sizing, not maximizing. Chapter 1's practitioner myth ("SE = mountains of useless paperwork") is half-true when documentation is produced for its own sake. The engineering rule: produce the artifacts that a specific consumer will actually use, at the depth that consumer needs. Team B's one-page data design was read by three people and prevented a two-week rewrite; a 200-page design nobody reads prevents nothing. Agile methods (Chapter 17) apply this rule aggressively — they reduce documentation volume, not the underlying need for shared, current understanding.

### 2.12 Software Process Improvement and Maturity Fundamentals

The idea. The process is itself an engineered artifact: it can be measured, found wanting, and improved. Software Process Improvement (SPI) is the systematic cycle of doing exactly that:

- flowchart LR

- A[Assess the current process] --> B[Plan improvements]

- B --> C[Pilot the changes on a project]

- C --> D[Measure the effect]

- D --> A

Reading the diagram. Assessment finds weaknesses (e.g., "defects are found only by users"); planning selects changes (e.g., "introduce design reviews"); piloting tries them on one project, not the whole organization; measurement checks whether they actually helped (defects found earlier? rework down?). The loop then repeats — improvement is continuous, not a one-time certification. This is the software version of the classic Plan–Do–Check–Act improvement cycle (Shewhart/Deming). If the measure step is missing, "improvement" is faith, not engineering — the same quantifiability principle from Chapter 1's IEEE definition. Its limitation: measurement takes discipline and time; benefits appear over projects, not overnight.

Process maturity. Organizations noticed that the same talented staff produce wildly different outcomes in different organizations — because the organizational process differs. Maturity models grade how well an organization's processes are defined, managed, measured, and improved. The best-known lineage: the SW-CMM (Capability Maturity Model for Software, from the Software Engineering Institute, associated with Watts Humphrey's work) and its successor CMMI (Capability Maturity Model Integration, now stewarded by ISACA). Both use five maturity levels:

| Level | SW-CMM name (classic textbooks) | CMMI name | Plain meaning |
| --- | --- | --- | --- |
| 1 | Initial | Initial | Ad hoc; success depends on heroes; everything is reinvented |
| 2 | Repeatable | Managed | Basic project discipline: plans, tracking, configuration control — past success can be repeated |
| 3 | Defined | Defined | A standard process is documented and used organization-wide, tailored per project |
| 4 | Managed | Quantitatively Managed | Processes and products are measured and controlled with data |
| 5 | Optimizing | Optimizing | Continuous, data-driven improvement of the process itself |

Examination trap: level 2 is Repeatable in the original SW-CMM but Managed in CMMI; level 4 is Managed in SW-CMM but Quantitatively Managed in CMMI. Many university syllabi still teach the SW-CMM names — state which model you are answering about. (A parallel standards family, ISO/IEC 15504 "SPICE," now evolved into the ISO/IEC 330xx series, assesses process capability on a similar ladder; you need only awareness of its existence at this stage.)

Why maturity matters commercially: customers — especially in regulated and outsourced work — use maturity appraisals as evidence that a supplier can deliver predictably. But remember Chapter 1's layer diagram: a certificate is not a substitute for a genuine quality focus. Maturity models describe the process layer's health; they do not guarantee any single project's success.

### 2.13 Why Different Projects Follow Different Processes

No single arrangement of activities suits everything. The main forcing factors:

| Project factor | Process implication |
| --- | --- |
| Criticality (a pacemaker vs a notice board) | More verification gates, formal reviews, auditable artifacts |
| Requirements stability | Stable → linear flows are viable; volatile → iterative/evolutionary flows with frequent feedback |
| Size & team distribution | Small co-located team → light artifacts; large/distributed → explicit interfaces, more documentation |
| Customer availability | Continuous access → feedback-driven circuits; unavailable → heavier up-front specification |
| Regulation & contracts | Standards-mandated deliverables (e.g., 12207-style documentation, traceability) |
| Schedule pressure & risk | Early partial deliveries; risk-driven planning (Chapter 3's models differ exactly here) |

This is why Chapter 3 exists: the five activities are universal; the disciplined arrangements of them are chosen, not defaulted. "Every project should use the same model" is a myth on par with Chapter 1's "add people to catch up."

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Context & example |
| --- | --- | --- | --- |
| Software process | The team's agreed way of working | A set of related activities that leads to the production of a software product (Sommerville) | LibMS's semester workflow |
| Process model (preview) | A named pattern of a process | An abstract representation of a process from a particular perspective | Waterfall, Spiral — Chapter 3 |
| Framework activity | A broad kind of work | One of the five universal activity classes: communication, planning, modeling, construction, deployment | "Modeling" during design |
| Action | A coherent chunk of work | A set of tasks producing a meaningful work product | "Elicit fine rules" |
| Task | One small job | A well-defined unit of work with an owner and an output | "Interview the librarian on Tuesday" |
| Work product | Anything the work produces | A tangible artifact created by an activity, action, or task | Elicitation notes; design document |
| Deliverable | A work product handed over | A work product formally delivered to a customer or downstream stage | The signed SRS |
| Baseline | An agreed, change-controlled version | A reviewed and approved work product that changes only through change control | "SRS v1.0 baselined in week 3" |
| Milestone | A named achievement point | A scheduled event marking completion of a significant deliverable or decision | "Librarian approves SRS" |
| Entry / exit criteria | Start / done conditions | Preconditions for beginning / objectively checkable conditions for completing a phase or activity | Design exits only when it covers all SRS items and passes review |
| Umbrella activity | Cross-cutting protective work | An activity applied throughout the project across all framework activities | Configuration management; reviews |
| SDLC | The phased life story of development | The structured sequence of phases from problem recognition to delivery and evolution, with defined inputs/outputs per phase | §2.7–2.8 |
| Process flow | The shape of the work in time | The arrangement of framework activities: linear, iterative, evolutionary, parallel | §2.6 |
| SPI | Improving the way of working | Systematic assessment, change, and measurement of software processes | §2.12 cycle |
| Process maturity | How dependable an organization's process is | A graded characterization (e.g., CMM/CMMI levels 1–5) of process definition, management, measurement, improvement | A level-3 organization has a standard, tailored process |

## Working Principle

How is a process actually defined and enacted for a real project? Seven steps, illustrated on LibMS:

- Start from the generic framework. Accept that communication, planning, modeling, construction, and deployment must all happen — none is optional.

- Tailor to context. Three students, ten weeks, one available librarian, moderate criticality → light artifacts, frequent feedback, early integration. (A hospital system would tailor the same framework toward heavier verification.)

- Decompose into actions and tasks with owners. "Communication → elicit fine rules → interview librarian (owner: student 2, week 1)." Now the work is executable.

- Define work products and gates. Each significant chunk ends in a named artifact with exit criteria: "data design page, reviewed by all three members and the librarian." Gates are where quality is checked cheaply.

- Switch on the umbrella activities from day one. Shared repository, weekly tracking, a running risk list, reviews at each gate, hours logged. Not "later."

- Execute, check gates, pass artifacts downstream. Design consumes the baselined SRS; code consumes the design; tests consume the SRS and the build. When a gate fails (a review finds a wrong rule), loop back — that is the process working, not failing.

- Measure and improve. At the end (and at mid-project retrospection), ask: where did rework come from? Which gate caught the most defects? Adjust the process for the next cycle or the next team. This is SPI at student scale — and exactly what maturity levels 4–5 institutionalize.

Notice what this answers from Chapter 1's "Predict" exercise: before writing code, the team defines its way of working — and that definition is itself a small engineering artifact.

## Diagram and Visual Explanation

### The SDLC Artifact-Flow Diagram

Chapter 1's ten-box mental model, now enriched with the named work products that travel along the arrows (phase names follow §2.8; planning and umbrella activities are cross-cutting and deliberately not boxes — see limitations below):

- flowchart TD

- PI[Problem Identification] -->|problem statement| FE[Feasibility Study]

- FE -->|feasibility report: go or no-go| RG[Requirement Gathering]

- RG -->|elicitation notes| RA[Requirement Analysis and Specification]

- RA -->|baselined SRS| DS[System Design]

- DS -->|design document| IM[Implementation and Unit Testing]

- IM -->|code and unit test results| TE[Integration, System and Acceptance Testing]

- TE -->|verified build and test reports| DE[Deployment]

- DE -->|live system and user feedback| MA[Maintenance and Evolution]

- FE -. not viable: stop or reshape .-> X([Project reconsidered])

- TE -. defects: rework .-> IM

- MA -. change requests .-> RG

- DE -. feedback: refinements .-> RG

What it represents. The complete SDLC as a pipeline of artifacts, not merely a sequence of names. Each node is a gated stage; each solid arrow is a baselined work product handed downstream; each dashed arrow is a legitimate backward flow.

Why it is needed. It converts the abstract claim "phases are connected" into something inspectable: you can point at any arrow and name the document that crosses it. It also exposes where a project is vulnerable — every arrow is a handoff where defects can slip through if exit criteria are weak.

What each component means. The nodes are §2.8's phases. The artifact labels are §2.9's table. The dashed paths encode three realities: feasibility can honestly kill or reshape a project; testing returns defects to implementation (rework); and deployment/maintenance return new knowledge to requirements — the system's life is a loop, not a line.

How information flows. Forward flow carries commitments (each baseline is a promise the next stage relies on); backward flow carries corrections and discoveries. A healthy project has both. A project with only forward arrows is either trivial or lying to itself.

What happens if a component is missing. Remove the SRS arrow → designers and testers work from rumors (Team A). Remove the design arrow → three incompatible data formats (Team A again). Remove the feedback arrows → the fine-rule error survives to production. Remove a gate (not drawn, but implied at each node) → defective artifacts flow downstream and multiply in cost (Chapter 1's numerical example 2).

How it helps engineers. It tells a manager what to ask for at each milestone ("show me the baselined SRS"), tells a new team member what should already exist, and tells a reviewer where to stand to catch defects cheapest — at the handoffs.

Its limitations. (1) Planning, estimation, and all umbrella activities are omitted as boxes because they span everything — do not conclude they are absent. (2) The top-to-bottom layout suggests sequence; real projects overlap and revisit stages (§2.6 flows; Chapter 3 models). (3) It shows which artifacts flow, not how good they must be — that is what exit criteria and the SRS-quality rules of Chapter 6 add.

## Step-by-Step Example

### A Tiny Project Through the Five Activities

Before the full LibMS treatment, run the framework on something small: a department notice-board web page, built by two students in two weeks.

| Framework activity | Concrete tasks | Work product | Time |
| --- | --- | --- | --- |
| Communication | 20-minute talk with the department clerk: who posts, who approves, what categories | Half-page agreed scope note | Day 1 |
| Planning | List 6 tasks; assign owners; pick demo day | One-page task list with dates | Day 1 |
| Modeling | Sketch one data table (notice: id, title, body, category, expiry) and two screens | One-page sketch, agreed by both | Day 2 |
| Construction | Build posting + listing; test each as built (empty list, expired notice, oversized body) | Working code + a checklist of 8 passed tests | Days 3–9 |
| Deployment | Show the clerk; fix two wording issues; put it on the department server; write a half-page "how to post" note | Live page + usage note + feedback list | Days 10–12 |

Umbrella activities in miniature: a shared folder under version control (SCM), a 10-minute check-in every second day (tracking), and the clerk's review of the scope note (technical review by the domain expert). Total process overhead: roughly half a day. Prevented disasters: building an approval workflow nobody wanted; two incompatible data definitions; a "done" page the clerk can't use. The framework scales down honestly — it is not ceremony, it is coordination.

## Practical Software Engineering Example

### LibMS: The Process Definition in Practice

Team B's process, written out as the elements of §2.2:

| Phase | Owner(s) | Key work product | Exit criterion (gate) |
| --- | --- | --- | --- |
| Problem + feasibility (wk 1–2) | Whole team + librarian | Charter; feasibility note | College approves proceeding |
| Requirements (wk 2–3) | Student 1 lead | SRS (~10 pages) | Librarian signs; every requirement testable |
| Design (wk 3–4) | Student 2 lead | Data design + screen sketches + module list | Covers all SRS items; all 3 members + librarian review |
| Implementation (wk 4–8) | All, by module | Code + unit tests in shared repo | Each module reviewed + unit-tested before merge |
| Integration & testing (wk 5–9, overlapping) | Student 3 lead | Test plan, test reports | Concurrency, fine-rule, and recovery tests pass |
| Pilot deployment (wk 9) | Whole team | Live pilot at one counter + manual draft | One week, zero lost transactions |
| Full rollout + handover (wk 10) | Whole team | Live system + handover pack | Admin accepts; next team can build and run it from docs alone |

Umbrella activities, concretely: one Git repository from day 1; Friday 15-minute librarian checkpoint (communication + review); a running one-page risk list ("pilot PC failure → daily backup to college server"); hours logged per task (measurement — this data will feed Chapter 7's estimation exercises); weekly milestone check (tracking).

Note two deliberate choices: integration starts in week 5, not week 9 (early integration is a process decision that killed Team A), and the handover pack is a deliverable with an exit criterion, because LibMS's maintainability priority (Chapter 1's case study) is meaningless without it.

## Numerical Example

### Where Does the Effort Go? The Classic 40–20–40 Rule of Thumb

Concept and purpose. Beginners budget a project as if coding is the project. A classical rule of thumb cited in Pressman's treatment of project effort distributes engineering effort roughly as: ~40% front-end (requirements + analysis + design), ~20% construction (coding + unit testing), ~40% integration and system testing. It exists to correct the "coding = everything" instinct — not to replace real estimation.

Variables. Let  = total engineering effort (person-months, PM). Then:

Assumptions (state them, always). This is an empirical heuristic from traditional projects; actual distributions vary with project type, reuse, and process. It excludes project-management overhead, umbrella activities beyond testing, and all post-release maintenance. Assume a planning estimate of  PM has already been produced for LibMS-scale work — how to produce such an estimate is Chapter 7's job; here we only distribute it.

Substitution, step by step.

- Front-end:  PM

- Coding + unit testing:  PM

- Integration + system testing:  PM

- Check:  ✓

Interpretation. Coding is one-fifth of the engineering effort; testing equals the entire front-end. This is the quantitative face of Chapter 1's "code is one box out of ten."

The Team-A budget, computed. Suppose a team budgets only the coding: 6 PM, treating everything else as "free." Actual need: 30 PM. Shortfall:  PM — the project is under-budgeted five-fold before a single line is written. Compare Brooks's ~9× program-to-systems-product heuristic (Chapter 1): different rules of thumb, same moral — the visible part of software work is the minority of it.

Limits. Never present 40–20–40 as a law or use it in place of a real estimate; modern iterative projects blur these boundaries (testing happens continuously), and maintenance dwarfs all of it over a long life (Chapter 16).

## Comparison

### Process vs Process Model vs Product

| Dimension | Software process | Process model | Software product |
| --- | --- | --- | --- |
| What it is | The actual, enacted way a specific team works | A named, abstract pattern for arranging process work | The delivered software (code + data + docs) |
| Concrete or abstract? | Concrete (this team, this project) | Abstract (a template) | Concrete |
| Example | Team B's LibMS workflow | Waterfall, Spiral (Ch. 3) | LibMS v1.0 |
| Relationship | Instantiates and tailors a model | Guides many processes | Is produced by a process |

### SDLC vs Full Software Life Cycle (12207 scope)

| Dimension | SDLC (typical syllabus usage) | Full life cycle (ISO/IEC/IEEE 12207) |
| --- | --- | --- |
| Span | Problem → development → delivery → maintenance | Also acquisition, supply, operation, retirement/disposal |
| Audience | Development teams | Acquirers, suppliers, operators, maintainers |
| Emphasis | Building the product | The product's entire socio-technical life, including switching it off |

### Phase vs Milestone vs Deliverable

| Concept | Answers | LibMS example |
| --- | --- | --- |
| Phase | "What stage of work are we in?" | System design (weeks 3–4) |
| Milestone | "What has been achieved, when?" | "Design approved, end of week 4" |
| Deliverable | "What is handed over?" | The design document itself |

## Advantages and Limitations

Advantages of a defined process and SDLC:

- Predictability and visibility: progress becomes observable and reportable.

- Early, cheap defect removal via gates and reviews (Chapter 1's economics).

- Clean division of labor and safe handoffs via baselined artifacts.

- Customer control points: agreement happens at defined moments, not by surprise.

- Repeatability and improvement: the process becomes an asset the organization keeps (maturity levels 2–5).

- Survivability: documentation and configuration control let projects survive personnel changes — LibMS's existential requirement.

Limitations and honest costs:

- Overhead is real and must be right-sized; a two-day script does not need nine gated phases.

- A defined process is not a guarantee. Gates can be rubber-stamped; artifacts can be fiction (the standards myth, Chapter 1).

- Phases can ossify into rigidity if treated as "never revisit" — the flows of §2.6 and Chapter 3's models exist precisely to prevent this.

- Process does not replace skill or judgment. Team B still had to design well and code well; the process only ensured their skills were coordinated and checked.

- Estimation remains uncertain even with beautiful phases; process makes uncertainty manageable, not zero.

## Common Beginner Mistakes

- "Process and process model are the same thing." The model is a pattern; the process is your enacted, tailored instance. (§2.1)

- "The SDLC must run strictly top-to-bottom, once." That is one flow (linear). Iterative, evolutionary, and parallel flows are equally legitimate — chosen by context. (§2.6, §2.13)

- "Process means paperwork." Process means coordination; documents are its memory, right-sized to actual consumers. (§2.11)

- "Umbrella activities are optional, or come at the end." Configuration control, reviews, and tracking run from day one; Team A's three data formats are the price of postponing them. (§2.5)

- "Feasibility analysis and requirements analysis are the same step." Feasibility asks should we build it (and can we)?; requirements analysis asks exactly what must it do? Different questions, different outputs, different chapters (4 vs 5–6).

- "Testing is a phase, so it happens after coding." Testing is a phase for system-level verification, but unit testing belongs to construction, and reviews verify work products long before any code runs. (§2.4, §2.8)

- "Deployment is the end of the lifecycle." Maintenance and evolution are where most lifetime effort lives; the full standard life cycle even includes retirement. (§2.7, Ch. 16)

- "One process fits every project." Criticality, volatility, size, and customer availability force different arrangements. (§2.13)

- "A milestone is a date." A milestone is a verifiable achievement ("SRS signed"), not a calendar cell ("week 3"). (§2.2)

- "More maturity levels = better software guaranteed." Maturity describes process health, not product destiny; quality focus remains the bedrock. (§2.12, Ch. 1 §1.8)

Find the Mistake. A team's process document says: "Phase 1: Coding (weeks 1–6). Phase 2: Requirements (week 7, after we see what we built). Phase 3: Design (week 8). Testing and documentation: if time remains. Milestone: week 6." Identify four distinct violations of this chapter's principles and state the correction for each. (Model answer: requirements after coding inverts the artifact chain — elicit and baseline first, iterating as needed; design after coding is archaeology, not design; umbrella activities are conditional on "time remaining" — they are continuous; "week 6" is a date, not a verifiable milestone.)

## Academic Perspective

Definitions to reproduce accurately: Sommerville's software process definition (§2.1); the SDLC definition (§2.7); work product, deliverable, milestone, baseline, entry/exit criteria (§2.2). Examiners frequently ask: "What is a software process? Explain the generic process framework with a diagram." — draw the five-activity band with umbrella activities above it, and explain both.

High-frequency long-answer topics: the SDLC phases with inputs, outputs, and deliverables per phase (the artifact table is your answer skeleton); framework activities vs phases; umbrella activities (list all eight with one-line purposes); process flows (sketch all four); SPI cycle and CMM/CMMI maturity levels.

Traps that separate grades:

- SW-CMM vs CMMI level names (Repeatable vs Managed at level 2; Managed vs Quantitatively Managed at level 4). State the model.

- Pressman's five activities vs Sommerville's four — both correct; attribute properly (§2.4).

- Feasibility placement differs across syllabi — acknowledge the convention you use (§2.8).

- 12207's older primary/supporting/organizational grouping vs the 2017 four-group structure — know that supporting processes ≈ umbrella activities (§2.7).

- Do not write "the Waterfall model" when asked for "the SDLC": the SDLC is the phased lifecycle; Waterfall is one model for traversing it (Chapter 3 makes this precise).

Presentation advice: for 10–15-mark answers, open with the formal definition, draw the labelled diagram, walk one artifact through the chain as a concrete example (SRS → design → code → tests), and close with a limitation or a tailoring remark. That structure signals understanding rather than recitation.

Industry perspective (distinct from the academic framing): real organizations instantiate this theory concretely — the framework becomes rituals and tooling (issue trackers for tasks, Git for configuration management, CI pipelines enforcing "unit-tested before merge" exit criteria, weekly stakeholder demos as communication gates). Services companies pursue CMMI appraisals; regulated domains mandate 12207-style auditable artifacts. The tools differ wildly; the elements of §2.2 are always underneath. Learn the elements first — tools are replaceable, the skeleton is not.

## Practical Application

Exercise (Apply). Take any small system you could realistically build (hostel mess-feedback app, lab-equipment booking page, club event register). In two pages:

- Write its problem statement (3 sentences) and name four stakeholders.

- Map the five framework activities to concrete tasks with owners and dates (assume a 3-person team, 4 weeks).

- Name one work product per phase and one exit criterion per phase — each criterion must be checkable by a third party, not "looks good."

- Choose three umbrella activities and state exactly how your team will perform them with student-grade tooling.

### Laboratory Exercise 2 — Defining a Software Process for a Mini Project

- Objective: Produce a concrete, tailored process definition using this chapter's elements — before any code exists.

- Background theory: §2.2, §2.4–2.9, §2.13.

- Required tools: Word processor or spreadsheet; the template below. No coding.

- Requirements: A chosen mini project (your Practical Application system or LibMS itself).

- Procedure: (1) Fill the Process Definition Sheet: phases → activities → tasks → owners → work products → entry/exit criteria → milestones. (2) Add an Umbrella Plan (which activities, how, how often, with what tool). (3) Add a one-paragraph tailoring justification: why this weight of process fits this project's size, risk, and customer availability. (4) Swap sheets with a classmate and audit: is every exit criterion third-party checkable? Does every phase consume a named artifact?

- Practical task / expected output: A 2–3 page Process Definition Sheet + Umbrella Plan + tailoring note, plus a short peer-audit report.

- Sample reference output (excerpt): Phase: Design. Entry: SRS signed by customer-representative. Tasks: data sketch (owner A, day 5), screen sketches (owner B, day 6), review meeting (all + customer, day 7). Work product: 2-page design note. Exit: covers all SRS items; review comments resolved. Milestone: "Design approved, day 7." Umbrella: shared Git repo (SCM); Tue/Fri 10-min standup (tracking); effort log (measurement).

- Viva questions: Why must exit criteria be checkable by someone else? Which of your phases could legitimately overlap, and why? What does your process do when a gate fails? Which umbrella activity would you cut first if forced — and what risk does that create?

- Assessment criteria (10): completeness of elements (3), checkable gates (3), sensible tailoring with justification (2), artifact chain correctness (1), clarity (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define a software process (Sommerville).

- List the five generic framework activities in order.

- What is a work product? Give one example from the requirements phase.

- Define a milestone. How does it differ from a deliverable?

- Name any four umbrella activities.

- What do the initials SDLC stand for, and what is its first phase in this course's convention?

- In the original SW-CMM, what is maturity level 2 called? In CMMI?

### Short Answer (4–5 marks)

- Distinguish software process, process model, and software product with one example of each.

- Explain entry and exit criteria with a concrete example for the design phase.

- Why are umbrella activities not confined to a single phase? Illustrate with configuration management.

- Sketch and explain the four process flows.

- Explain the activity → action → task → work product hierarchy with a LibMS example.

- Why does documentation volume need right-sizing rather than maximization?

### Long Answer (10–15 marks)

- Explain the generic process framework with a diagram. Describe each activity's purpose and show how umbrella activities relate to them.

- Define the SDLC. Explain each phase with its purpose, inputs, outputs, and one exit criterion, and trace how the SRS is consumed by at least three different phases.

- What is software process improvement? Explain the SPI cycle and the five maturity levels, noting the SW-CMM/CMMI naming differences.

- "The five activities are universal; their arrangement is a choice." Justify this statement using process flows and at least four project factors that force different processes.

### Comparison Questions

- Framework activities vs SDLC phases (four dimensions).

- Pressman's five framework activities vs Sommerville's four fundamental activities (map them).

- SDLC vs the full ISO/IEC/IEEE 12207 life cycle (scope and audience).

### Application-Based Questions

- A startup skips design documentation because "the code is the design." Using the artifact chain and LibMS's yearly team handover, argue what will fail and when.

- A regulated medical-device project and a two-week promotional website both use the five framework activities. Describe three concrete ways their processes should differ, and why.

- Your project's reviews keep getting postponed "because we're behind." Predict the downstream effect using Chapter 1's defect-cost economics, and propose a process correction.

### MCQs (with answers and explanations)

- A software process is best defined as: (a) a programming language standard (b) a set of related activities leading to a software product (c) the final deliverable (d) a testing technique.

- Which is NOT a generic framework activity? (a) Communication (b) Planning (c) Marketing (d) Deployment.

- Umbrella activities are performed: (a) only in the testing phase (b) only after deployment (c) throughout the project, across all activities (d) only by managers.

- The baselined output of the requirements analysis and specification phase is: (a) the design document (b) the SRS (c) the test report (d) the feasibility report.

- In CMMI, maturity level 4 is: (a) Defined (b) Repeatable (c) Quantitatively Managed (d) Optimizing.

- A process model is: (a) the actual workflow of a specific team (b) an abstract, named pattern for arranging process activities (c) a UML diagram (d) the product architecture.

- Exit criteria exist to: (a) delay projects (b) make completion objectively checkable before work flows downstream (c) generate paperwork (d) replace testing.

- A project with highly volatile requirements and an available customer best suits which flow? (a) Strictly linear, once through (b) Iterative/evolutionary with frequent feedback (c) No process (d) Parallel with no integration.

Answer key: 1-b (§2.1, Sommerville). 2-c — marketing is a business function, not one of the five. 3-c (§2.5). 4-b (§2.8–2.9). 5-c — and in SW-CMM, level 4 is "Managed"; level 2 naming also differs (§2.12). 6-b (§2.1). 7-b (§2.2). 8-b (§2.6, §2.13; volatility demands revisiting, and customer availability makes feedback circuits possible).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is a software process? Explain the generic process framework and umbrella activities with a neat diagram. (12)

- Explain the phases of the SDLC. For each phase, state its deliverable and show how deliverables link phases. (12)

- Differentiate: (i) process vs process model (ii) framework activity vs phase (iii) milestone vs deliverable. (3×4)

- Write short notes: (i) process maturity levels (ii) software process improvement. (2×6)

## Numerical Exercises

Exercise 1. A project's engineering effort is estimated at 24 PM. Distribute it using the 40–20–40 rule of thumb. State two assumptions/limitations of the rule.

- Hint 1 (concept): Front-end 40%, construction 20%, testing 40%.

- Hint 2 (method): Multiply 24 by 0.40, 0.20, 0.40.

- Hint 3 (step): Verify the three parts sum to 24.

- Final solution: 9.6 PM front-end; 4.8 PM coding + unit testing; 9.6 PM integration + system testing (sum 24 ✓). Limitations: empirical heuristic, varies by project type; excludes management overhead and post-release maintenance; not a substitute for real estimation (Ch. 7).

Exercise 2 (illustrative figures — stated assumptions, not measured constants). A team considers adding design reviews costing 0.5 PM. Assume reviews catch 10 defects at 0.1 PM each to fix at design time, while the same defects would cost 0.8 PM each to fix during system testing. Compute the net effort saving and interpret it.

- Hint 1: Compare total cost with vs without reviews.

- Hint 2: With reviews: review cost + 10 × design-time fix cost. Without: 10 × test-time fix cost.

- Hint 3:  vs .

- Final solution: With reviews:  PM. Without:  PM. Net saving:  PM. Interpretation: this is Chapter 1's defect-cost escalation expressed as process economics — gates pay for themselves. The numbers are teaching assumptions; real projects should measure their own (that measurement is an umbrella activity).

## Diagram-Based Exercises

- Design This: Draw the five-activity framework with the umbrella band above it and the feedback arrow below. Label one concrete LibMS task under each activity.

- Complete: In the artifact-flow diagram, cover the arrow labels and restore them from memory. Which single artifact is consumed by three or more phases? Name them.

- Find the Mistake: A classmate draws: Implementation → SRS → Design → Testing, with an arrow labelled "design document" pointing from Implementation to SRS. Identify both errors (ordering and artifact direction) and redraw correctly.

- Interpret: In the four process-flow sketches, which flows contain a feedback path? What project conditions make each flow preferable? Give one LibMS-scale and one safety-critical-scale example.

- Design This: Draw the SPI cycle and annotate each step with one concrete action a student team could actually perform.

## Case Study

### LibMS — Chapter 2 Installment: The Process Contract

Team B now writes down its way of working — a one-page process contract the whole team and the librarian accept. This is the process-definition artifact of the lifecycle.

Arrangement: requirements and design are front-loaded but revisitable; implementation overlaps integration from week 5; a pilot precedes full rollout. (Which named model this resembles — and whether to formalize it as iterative or incremental — is exactly Chapter 3's decision; we deliberately do not choose a model yet.)

Gates (entry/exit), abbreviated: Design entry = SRS baselined and signed. Design exit = every SRS requirement mapped to a design element; review comments closed. Implementation exit per module = code reviewed + unit tests pass before merge. Testing exit = concurrency, fine-rule, and backup-recovery scenarios pass; no open critical defects. Deployment exit = one pilot week with zero lost transactions; handover pack complete enough that a new team can build and run the system from documents alone.

Milestones: M1 feasibility approved (wk 2) · M2 SRS baselined (wk 3) · M3 design approved (wk 4) · M4 core modules integrated (wk 5) · M5 system tests pass (wk 8) · M6 pilot complete (wk 9) · M7 rollout + handover accepted (wk 10).

Umbrella commitments: one shared Git repository from day 1; Friday librarian checkpoint; running risk list; hours logged per task; every gate is a review, not a signature.

Tailoring note (why this weight): three co-located developers, an available customer, moderate criticality, and a hard ten-week boundary justify light artifacts and early feedback — but the data-integrity priority (Chapter 1) forbids cutting the recovery test or the handover pack.

Improve the Design. The contract has no gate between "pilot complete" and "full rollout" that checks data migration from the paper registers. Add a migration exit criterion that a third party could verify, and explain which failure from Chapter 1's story it prevents. (Think: counted registers vs imported records; a reconciliation report.)

## Interview Questions

- "What is the SDLC?" — The structured, gated phase sequence from problem identification to maintenance, each phase consuming and producing defined artifacts; name the phases and one artifact chain (SRS → design → code → tests).

- "Process vs process model?" — Enacted, tailored workflow of a specific team vs a named abstract pattern; a process instantiates a model.

- "What are the generic framework activities?" — Communication, planning, modeling, construction, deployment; note construction includes testing, and deployment includes feedback.

- "What are umbrella activities? Give examples." — Cross-cutting practices applied throughout: tracking, risk management, SQA, reviews, measurement, configuration management; explain why SCM can't live in one phase.

- "Why do different projects need different processes?" — Criticality, requirements volatility, team size/distribution, customer availability, regulation; same activities, different arrangement and weight.

- "Explain CMMI maturity levels." — 1 Initial, 2 Managed, 3 Defined, 4 Quantitatively Managed, 5 Optimizing; note the SW-CMM naming difference if the interviewer's textbook is older — that precision impresses.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you define software process, process model, and product, and state their relationship? (§2.1)

- Can you draw the activity→action→task→work-product hierarchy with a fresh example? (§2.2)

- Can you list the five framework activities and say what breaks if each is missing? (§2.4)

- Can you name six umbrella activities and explain why one of them cannot live in a single phase? (§2.5)

- Can you sketch all four process flows and give a project condition favoring each? (§2.6)

- Can you walk the full artifact chain from problem statement to change request, naming every artifact? (§2.9)

- Can you explain why the SRS is consumed by three different phases? (§2.9)

- Can you recite the five maturity levels in both SW-CMM and CMMI naming, and explain the SPI loop? (§2.12)

## Connection With Previous and Next Chapters

Chapter 1 established why engineering is necessary and placed process as the glue layer of the discipline. This chapter opened that layer: you now know what processes are made of and how the SDLC's phases pass artifacts to one another. One question remains deliberately open: Team B's process contract chose an arrangement — front-loaded requirements, overlapping implementation and testing, a pilot before rollout — but which named, disciplined arrangement should a project adopt, and why? Chapter 3 — Software Development Process Models — answers exactly that: the classical and modern models, their mechanics, their strengths and failure modes, and how to select among them using risk, size, uncertainty, and customer involvement.

## Learning Objectives (recorded)

- Define a software process and distinguish it from a software product and a process model.
- Identify the elements of a process: framework activities, actions, tasks, work products, deliverables, roles, milestones, and entry/exit criteria.
- Explain the generic process framework — Communication, Planning, Modeling, Construction, Deployment — and what happens in each.
- Explain umbrella activities and why they run across the whole project rather than inside one phase.
- Describe the four process flows (linear, iterative, evolutionary, parallel) at a conceptual level.
- Define SDLC, justify its necessity, and explain each phase with its purpose, inputs, outputs, and completion criteria.
- Trace the artifact chain: how the output of one phase becomes the input of the next.
- Distinguish framework activities from SDLC phases, and reconcile terminology differences between textbooks.
- Explain the role of documentation as the memory of a process, and the basics of software process improvement (SPI) and process maturity.
- Explain why different projects legitimately follow different processes.

## Key Takeaways (recorded)

- A software process is the set of related activities that produces and evolves a software product — the enacted, tailored way a team works, distinct from both the product it yields and the abstract process models it may instantiate. Processes decompose from framework activities into actions, tasks, and work products, governed by roles, milestones, baselines, and checkable entry/exit criteria. Pressman's generic framework — communication, planning, modeling, construction, deployment — is universal; umbrella activities (tracking, risk, SQA, reviews, measurement, configuration management, documentation, reusability) protect the whole project continuously. The SDLC organizes this work into gated phases whose baselined artifacts form a chain: problem statement → feasibility report → SRS → design → code → verified build → live system → change requests, with legitimate backward flows for rework and feedback. Activities are kinds of work; phases are calendar stages — never confuse them. Documentation is the process's memory, right-sized to real consumers. Because processes are engineered artifacts too, they are measured and improved (SPI), and organizations grade their process health with maturity models (SW-CMM/CMMI — mind the naming). The five activities are constant; their arrangement — linear, iterative, evolutionary, parallel — is a deliberate choice driven by project context. Choosing among the named arrangements is the subject of Chapter 3.
- Process = enacted activities producing a product; model = abstract pattern; product = code + data + docs. Three different things.
- Decompose work: activity → action → task → work product; govern it with roles, milestones, baselines, entry/exit criteria.
- Five framework activities are universal: communication, planning, modeling, construction, deployment. Construction includes testing; deployment includes feedback.
- Umbrella activities run from day one across everything — they are not end-stage polish.
- The SDLC is an artifact chain: each phase's baselined output is the next phase's input; the SRS feeds design, planning, and testing.
- Gates (exit criteria) are where defects are caught cheaply; a defective artifact poisons everything downstream.
- Activities are kinds of work; phases are gated stages. Modeling happens in many phases.
- Four flows exist — linear, iterative, evolutionary, parallel; context chooses, not habit.
- Effort is not coding: the 40–20–40 heuristic puts coding at ~20% of engineering effort.

## Self-Assessment (recorded)

- 1 What Is a Software Process?
- 2 Elements of a Software Process
- 3 Characteristics of a Well-Defined Process
- 4 The Generic Process Framework: Five Activities
- 5 Umbrella Activities
- 6 Process Flows: How Activities Can Be Arranged
- 7 What Is the SDLC?
- 8 The Phases of the SDLC
- 9 The Artifact Chain: Outputs Become Inputs
- 10 Framework Activities vs SDLC Phases

