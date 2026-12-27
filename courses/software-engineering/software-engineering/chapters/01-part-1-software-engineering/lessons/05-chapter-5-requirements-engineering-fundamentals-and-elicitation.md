---
lesson_id: SOFTWARE-ENGINEERING-CH01-L05
title: "Chapter 5 — Requirements Engineering: Fundamentals and Elicitation"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 50
order: 5
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-5-requirements-engineering-fundamentals-and-elicitation"
---

**Summary.** Chapter 5 — Requirements Engineering: Fundamentals and Elicitation
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Define a software requirement precisely, and distinguish a stakeholder need or statement from an agreed, testable requirement.
- Explain the requirements engineering process and where elicitation sits within it.
- Identify stakeholders and user classes, and uncover the tacit knowledge they never state aloud.
- Classify requirements: business, user, system, software; functional, non-functional, domain, and constraints.
- Apply the major elicitation techniques — interviews, questionnaires/surveys, observation, document analysis, workshops, brainstorming, focus groups, prototyping, use cases, user stories, and scenarios — and choose among them for a given situation.
- Convert informal stakeholder statements into clear, testable requirements, removing ambiguity.
- Detect requirement conflicts and ambiguity during elicitation, and apply basic prioritization (MoSCoW) against real capacity.

---

# Chapter 5 — Requirements Engineering: Fundamentals and Elicitation

Continuity note: Chapter 4 ended with a signed charter — LibMS is a justified, authorized project with a coarse scope baseline, a stakeholder map, and assumptions awaiting validation. The charter says the system will handle "reservations" and "overdue notices." But what do those words actually mean to the librarian, the counter staff, and the accounts office? This chapter turns the stakeholder map into discovered, documented requirements. Chapter 6 will then analyze, specify (SRS), and validate them — milestone M2, week 3.

## Why This Chapter Matters

Every downstream artifact is built from requirements: the design realizes them, the plan estimates them, the tests verify them, the maintenance team evolves them. A defect in a requirement is the most expensive kind — it poisons the entire artifact chain (Chapter 2) and is typically found last, at Chapter 1's highest prices. The examination-scheduling story (Chapter 3) had a signed specification that recorded a misunderstanding perfectly. Elicitation is the discipline that prevents misunderstandings from being signed in the first place. It is also the activity most often skipped by beginners: "the client told us what they want" is not elicitation, it is dictation.

## Prerequisites

Chapter 1: quality attributes, cost-of-change escalation. Chapter 2: artifact chain, baselines, exit criteria. Chapter 3: prototyping and feedback-driven models. Chapter 4: problem statement, stakeholder map, scope/boundaries, constraints vs assumptions. No mathematics beyond arithmetic and percentages.

## Start With a Real-World Problem

### The Meeting Where Everyone Agreed

Week 2 of LibMS. The student team holds a requirements meeting. The librarian says: "The system must send overdue notices." Everyone nods. The student developer writes it down. The accounts office representative nods too. The meeting ends in agreement.

Three weeks later, three incompatible implementations exist in three heads:

- The developer assumed email notices — automatic, nightly, to member email addresses. (Email integration is out of scope per Chapter 4, and half the member records have no email.)

- The librarian meant printed overdue slips handed to members at the counter, plus a wall list — the way the paper system worked, "but faster."

- The accounts office meant a consolidated dues list it could use to block no-dues clearance before exams.

One sentence, three stakeholders, three meanings — and a signature that hid all of them. In the same meeting, the librarian asked for a system that is "user-friendly" and handles "all books", and said reservations should "work properly". Nobody asked what any of those words meant.

Identify the Problem. The fine-rule fiasco of Chapter 1 happened because nobody asked. This failure is different and more dangerous: the team did ask, did get an answer, and did write it down. What exactly went wrong between hearing and writing?

Predict. Suppose the developer had spent ninety seconds asking: "When you say send, who receives it, through what channel, and what do they do with it?" What would each of the three stakeholders have answered? Keep your predictions; §5.9 performs this surgery properly.

## Intuition

### Requirements Are Unearthed, Not Collected

The word "gathering" suggests requirements lie around like pebbles, waiting to be picked up. They do not. Most of what a system must do lives below the waterline of what stakeholders can say:

- what stakeholders SAY when asked

- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ waterline

- what they DO every day (workarounds, pencil marks)

- what they ASSUME is obvious ("of course fines skip holidays")

- what they FORGOT to mention (the exam-time no-dues rush)

- what they DISAGREE about silently (strict fines vs leniency)

- what they CANNOT ARTICULATE ("I'll know it when I see it")

Reading the sketch: the visible tip is the answer to "what do you want?" — a feature wish-list. The submerged mass is tacit knowledge: habits, rules, exceptions, and conflicts. Systems fail on the submerged part. A counter clerk's pencil marks on a shelf label are a reservation requirement nobody ever spoke.

This is why the professional term is elicitation — to draw out — and why the work resembles journalism or detective work more than shopping: investigate, observe, read the documents, cross-check sources, ask "why" and "show me", and play back your understanding for confirmation. A journalist who only asks "what's the news?" gets a press release. A requirements engineer who only asks "what do you want?" gets a wish-list — and builds the meeting above.

## Core Concept

### 5.1 What Is a Software Requirement?

Simple explanation. A requirement is an agreed, precise, testable statement of something the system must do, or a quality it must have, or a limit it must obey — written so that a builder can build it and a tester can check it.

Formal definition (ISO/IEC/IEEE 29148:2018, the requirements engineering standard). A requirement is, in essence:

- A condition or capability needed by a user to solve a problem or achieve an objective;

- A condition or capability that must be met or possessed by a system to satisfy a contract, standard, specification, or other formally imposed document;

- A documented representation of such a condition or capability.

Note the three-part structure: requirements originate in needs, become obligations, and must be documented. An undocumented agreement is not a requirement — it is a future dispute.

Need vs statement vs requirement — the transformation this chapter teaches:

| Stage | Nature | Example |
| --- | --- | --- |
| Need | Stakeholder's goal, in their words | "I need to know who has this book" |
| Raw statement | What they said when asked | "The system must send overdue notices" |
| Requirement | Agreed, unambiguous, testable, sourced | "R-12: The system shall generate a printable overdue list, per member and consolidated, on demand by the librarian" |

The "shall" convention. In professional specifications: shall = binding requirement; should = recommendation; will = statement of fact or intent about the future, not an obligation. "The system shall compute fines per the rulebook" is testable and binding; "the system should be nice" is neither. Examiners and standards expect this convention.

### 5.2 Requirements Engineering: Purpose and Process

Purpose. Requirements engineering (RE) is the systematic process of discovering, analyzing, documenting, validating, and managing what the system must do and how well — so that builders build the right system and everyone can verify it. Its economic justification is Chapter 1's escalation: a requirement defect fixed in elicitation costs a conversation; the same defect fixed after release costs design, code, tests, data, and trust.

The RE process — four activities plus management:

- Elicitation — discover needs, rules, workflows, constraints from stakeholders and artifacts (this chapter).

- Analysis and negotiation — classify, model, resolve conflicts, negotiate scope (Chapter 6).

- Specification — write the SRS: the precise, baselined agreement (Chapter 6).

- Validation — confirm with stakeholders that the SRS describes the right system (Chapter 6).

Running across all four: requirements management — traceability, change control, baselining (Chapters 6, 13). The activities are iterative and overlapping, not a strict pipeline: analysis exposes gaps that send you back to elicitation; validation reopens analysis. This course covers elicitation + fundamentals here and the rest in Chapter 6 — the division is pedagogical, not a wall.

### 5.3 Stakeholders, User Classes, and Needs

Chapter 4 produced the stakeholder map (librarian, counter staff, members, administration, IT cell, future student teams, accounts office, examination office). Elicitation deepens it in three ways:

1. Snowballing to find the missed. End every session with: "Who else touches this work, or is affected by it?" The accounts office and examination office entered LibMS's map exactly this way. The opening story's registrar was never snowballed — and the workflow died.

2. Grouping into user classes (personas, lightly):

| User class | Frequency | Skill profile | What they need |
| --- | --- | --- | --- |
| Counter staff | Constant, under queue pressure | Non-technical | Speed, forgiveness of mistakes, minimal training |
| Librarian | Daily admin, rule authority | Domain expert, moderate tech | Reports, overrides, rule configuration |
| Members (4,000) | Occasional self-service search | Mixed | Simple search, own loans/dues visibility |
| Maintainers (IT cell, next student team) | Weekly/seasonal | Technical | Documentation, backups, safe changeability |

Different classes need different things from the same feature — the overdue notice meeting failed because three classes were silently merged into one sentence.

3. Separating needs from wants, and finding the business level. A want is a proposed solution ("add a fingerprint scanner"); a need is the underlying goal ("prevent members borrowing on lost cards"). Always ask why until you reach the goal — the goal may be satisfiable more cheaply. And above user needs sit business requirements: the organization's reasons for funding the system at all (next section).

Think About It. The librarian asks for "a fingerprint scanner on every counter." Ask why three times. What is the underlying need, and name one cheaper capability that satisfies it? (Hint: member ID card + photo on screen already verifies identity at the counter.)

### 5.4 Types and Levels of Requirements

Two independent classifications — every requirement carries a label from each.

By level of abstraction (Sommerville's distinction, extended):

| Level | Audience | Form | LibMS example |
| --- | --- | --- | --- |
| Business requirements | Sponsor | Goals with measurable outcomes | "Halve unrecovered book losses within one year; produce auditable fine records for accounts" |
| User requirements | Customer/users | Natural-language tasks and qualities | "The librarian can see who holds any book and whether it is overdue" |
| System requirements | Engineers | Detailed, structured statements of system behavior/qualities | "On scanning member card and book barcode, the system shall create an issue record with due date = issue date + loan period (14 days students, 30 days faculty)" |
| Software requirements | Software team | The subset allocated to software (vs hardware/people) | "The software shall read member ID from the barcode scanner input; identity verification is performed by staff checking the photo on screen" |

One need descends through all four levels: business (accountability) → user (know who holds the book) → system (issue records with due dates) → software (barcode-driven record creation). Traceability (Chapter 6) keeps these links visible.

By nature:

| Type | Definition | LibMS examples |
| --- | --- | --- |
| Functional (FR) | What the system shall do — services, behaviors, reactions to inputs | Issue a book; compute fines; place a reservation; search catalogue; enforce role-based waiver |
| Non-functional (NFR) | How well the system shall do it — qualities and limits on the system as a whole or on functions | Search ≈ 1 s at 15,000 titles; issue < 30 s; zero lost transactions; new staff productive after 30-min training; handover-safe documentation |
| Domain | Rules derived from the application domain, not from any one stakeholder's wish | Loan periods; 7-day grace; holidays excluded from chargeable days; fine capped at book price; reference-only books cannot be issued; no-dues clearance before exams |
| Constraints | Imposed limits on solution or process (Chapter 4) | Open-source stack only; existing college server; 10-week window |

Functional vs non-functional — the exam favorite:

| Dimension | Functional | Non-functional |
| --- | --- | --- |
| Answers | What shall it do? | How well / under what limits? |
| Expressed as | Services, inputs → behaviors → outputs | Measurable quality targets |
| Failure looks like | Feature missing or wrong | System unusable, untrusted, or unaffordable even with all features |
| Scope of impact | Usually one feature | Often the whole architecture (Ch. 11) |
| Test style | Input/output against specification | Measurement, load tests, drills, audits |
| Example | "Compute fine per rulebook" | "Search returns in ≈ 1 s with 2 counters active" |

Two warnings. First, NFRs are frequently more critical than FRs: a library system with every feature but lost transactions is worse than a plain one that never loses data (Chapter 1's priority ranking). Second, domain requirements are the silent killers: nobody "requests" the holiday exclusion — it lives in the rulebook and in staff habits. Miss it, and every fine is wrong (Chapter 1's original disaster). Document analysis and observation (§5.6) exist precisely to catch these.

### 5.5 The Elicitation Workflow

Elicitation is run as a campaign of sessions, each with a purpose — not one big meeting. Every session follows the same micro-cycle:

- PREPARE   define the goal, pick participants + technique, draft questions,

- read relevant documents beforehand

- CONDUCT   ask, listen, observe, probe with "why" and "show me",

- capture verbatim statements + concrete examples

- DOCUMENT  elicitation notes: statement, source, date, type guess,

- priority hint, open questions, conflicts spotted

- CONFIRM   play back your understanding to the stakeholder:

- "So when a reserved book is returned, you hold it 3 days — correct?"

- FEED      notes flow into analysis (Ch. 6); open questions schedule the next session

Reading the cycle: CONFIRM is the step beginners skip and the step that would have prevented the opening disaster — playing back "send overdue notices" in concrete terms forces the three meanings to surface in week 2, for free. The cycle's limitation: stakeholders confirm what they think they said; concrete examples and scenarios (§5.8) are stronger confirmation than abstract restatement.

Session outputs are elicitation notes — raw material, not the SRS. Each note carries: verbatim statement, source (who/which document), date, suspected type (FR/NFR/domain/constraint), priority hint, open questions, conflicts. Source attribution is non-negotiable: when two requirements clash in Chapter 6, you must know who wanted each and why.

### 5.6 Techniques I — Direct Elicitation

Interviews. Purposeful conversation with a stakeholder. How: prepare a goal and question list; start broad, funnel to specifics; mix open questions ("walk me through issuing a book"), probing questions ("what happens if the card is lost?"), and closed confirmations ("so grace is 7 days?"); avoid leading questions ("you want email notices, right?") and jargon. LibMS: the librarian interview discovers loan periods (14/30 days), the holiday rule, and the waiver authority. Strengths: depth, rapport, follow-up. Limits: one viewpoint at a time; time-costly; stakeholders state ideals, not actual practice — pair with observation. Bad vs good question: "Should the system be fast?" (useless) vs "How long does an issue take today, at the busiest hour, and what makes it slow?" (elicits a measurable baseline).

Questionnaires and surveys. A questionnaire is the instrument; a survey is the process of administering it to a sample. When: many, dispersed stakeholders where interviews don't scale — LibMS's 4,000 members. How: short, unambiguous items; mix closed (rate/choose) with a few open; pilot-test on 3–5 people first; sample deliberately (students, faculty, frequent vs rare users). LibMS: "How do you currently find whether a book is available?" reveals the catalogue-search pain and the demand for title/author/subject search. Strengths: scale, cheap, quantifiable. Limits: no follow-up probing; non-response bias (respondents may be heavy users — Numerical Example 1); poorly worded items manufacture false consensus.

Observation (contextual inquiry). Watch users do the real work in the real place; optionally apprentice yourself to it. What it reveals: tacit knowledge and workarounds nobody mentions — the clerk's pencil marks on shelf labels meaning "reserved", the shoebox of lost-card declarations, the register's margin notes for holidays. LibMS: one morning at the counter reveals the pencil-mark reservation system (a hidden FR), the queue's peak timing (an NFR baseline), and the ID-photo check (a domain/security rule). Strengths: catches what interviews cannot say. Limits: time; the Hawthorne effect (people behave differently when watched); observation shows what, not why — ask while watching.

Document analysis. Study existing artifacts: rulebooks, registers, forms, reports, the ERP export schema. What it reveals: domain rules and data structures with authority — the fine rule's exact wording, the holiday calendar, reference-only categories, member data fields. LibMS: the rulebook yields the fine formula; the registers yield the data fields for the ER model (Ch. 9); the ERP export sample validates Chapter 4's assumption. Strengths: cheap, authoritative, catches domain requirements. Limits: documents describe the official process, which may differ from practice — cross-check against observation. (Chapter 1's fine rule lived in the rulebook all along; the weekend developer never read it.)

### 5.7 Techniques II — Collaborative Elicitation

Workshops (JAD-style). A facilitated group session with the right stakeholders in one room, working to a timed agenda with a scribe and a "parking lot" for off-topic items. Purpose: surface and resolve cross-viewpoint issues fast — the overdue-notice meeting done right is a workshop: each class states its meaning, the conflict becomes visible, and a multi-part requirement is agreed (§5.10, Case Study). Strengths: conflicts surface early; shared ownership; fast consensus. Limits: needs skilled facilitation; dominant voices can hijack; wrong attendees produce false agreement.

Brainstorming. Rapid idea generation, deliberately separating divergence (many ideas, no criticism allowed) from convergence (group, evaluate, select). Purpose: vision and new possibilities, not rule discovery — "what could the catalogue offer members?" (subject browsing, new-arrival lists, reading history). Strengths: creativity, energy, ownership. Limits: produces wants, not validated needs; must be followed by analysis and feasibility — brainstormed ideas enter the backlog, not the baseline.

Focus groups. A moderated discussion with a representative set of users about attitudes, expectations, and experiences. Purpose: perception-level insight — how members feel about fines, what makes search frustrating, what would make them trust the system again after the first failure. Strengths: rich qualitative insight, group interaction sparks memories. Limits: groupthink and loud voices; not a decision forum; findings are hypotheses to confirm, not requirements to sign.

Prototyping (as an elicitation technique). Build a quick visible approximation and let stakeholders react (Chapter 3's machinery). Purpose: experiential needs — the self-check kiosk workflow, the search screen's behavior with 15,000 titles. LibMS: a three-day mock-up of the issue screen, tried by counter staff, reveals the "scan-first, no typing" requirement that no interview produced. Strengths: cures "I'll know it when I see it". Limits: Chapter 3's dangers apply — the mock-up is a question, not the product; decide throwaway vs evolutionary explicitly.

### 5.8 Techniques III — Scenario and Model-Based Elicitation

Scenarios. A concrete narrative of one usage episode, walked through step by step with stakeholders. Purpose: expose exceptions and edge cases that abstract statements hide. LibMS scenario: "Priya, a student, returns a book 10 days late on a Monday; two of those days were holidays…" — walking it through forces the questions: when does grace start? do holidays inside grace count? who can waive? what if the book is reserved by someone else? Each question is a requirement in embryo. Scenarios are the cheapest exception-finding tool in RE.

Use cases (text form). A structured description of an interaction achieving an actor's goal. Template and a full LibMS example:

- Use case: Issue a Book

- Actor: Counter staff (primary); Member (secondary, present at counter)

- Goal: Record a loan and give the member the book

- Precondition: Member active; book issuable (not reference-only);

- member below loan limit and without blocking dues

- Main flow:

- 1. Staff scans member card; system shows member status + photo

- 2. Staff scans book barcode; system checks issuable status

- 3. System creates issue record, computes due date (14/30 days by type)

- 4. System updates catalogue availability; displays due date

- 5. Staff hands over book; system prints/stamps due slip

- Alternates:

- 2a. Book is reserved by another member -> block, show reservee

- 2b. Book is reference-only -> refuse with reason

- 1a. Member blocked (dues/lost card) -> refuse, show reason

- Postcondition: Issue record exists; availability updated; audit trail written

Use cases capture goals and flows, including the alternates where domain rules live. Here they are elicitation instruments; Chapter 6 models them formally and Chapter 12 draws them as UML. User stories are the lightweight cousin:

- As a member, I want to search the catalogue by title, author, or subject,

- so that I can find whether the library holds a book before walking over.

- Acceptance check: searching "Operating Systems" returns matching titles

- with availability status, in about 1 second.

Stories are placeholders for a conversation (card → conversation → confirmation), not complete specifications — the acceptance check is where testability enters. Stories suit agile backlogs (Ch. 17); use cases suit flows with many alternates; both are elicitation tools here. Scenario vs use case vs story: a scenario is one concrete episode (Priya, Monday, holidays); a use case is the generalized flow with alternates; a story is a one-line promise of value awaiting conversation.

### 5.9 From Statements to Requirements: The Transformation

The core skill of this chapter. The pipeline:

- 1. CAPTURE verbatim, with source and date

- 2. CLARIFY: what exactly? who? when? how measured? what if it fails?

- 3. SPLIT compound statements ("fast and friendly" = two requirements)

- 4. DEFINE terms in the glossary (reservation, grace, chargeable day)

- 5. QUANTIFY qualities; replace vague words with measurable targets

- 6. MAKE TESTABLE: write "The system shall..." + a checkable condition

- 7. RECORD: ID, type, source, priority hint, open questions

Worked conversions (LibMS):

| Raw statement (source) | Clarifying questions asked | Resulting requirement(s) |
| --- | --- | --- |
| "It should be fast" (staff) | Fast where? measured how? under what load? | R-01: Catalogue search shall return results in ≈ 1 s for 15,000 titles with 2 counters active (NFR, performance) |
| "User-friendly" (librarian) | For whom? productive after what training? | R-02: New counter staff shall complete a correct issue after ≤ 30 min training, in ≤ 3 scan/click steps (NFR, usability) |
| "Send overdue notices" (3 sources) | Who receives? which channel? what action follows? | R-12a: printable per-member overdue slip; R-12b: consolidated overdue list for accounts; email excluded v1 (FRs + scope note) |
| "Handle reservations properly" (librarian) | On an issued copy? queue order? what on return? | R-07: reservation = FIFO queue on a title; on return, hold 3 days for first in queue; staff notified at counter (FR + domain rules) |
| "All books" (librarian) | Including reference-only? | R-03: catalogue covers all 15,000 titles; reference-only titles searchable but not issuable (FR + domain) |
| "Never lose data" (sponsor) | Acceptable loss window? proof? | R-20: daily backup with restore drill; zero lost transactions in pilot week (NFR, dependability) |

Ambiguity blacklist — words that must never survive into a requirement unquantified: fast, friendly, robust, flexible, efficient, seamless, state-of-the-art, proper(ly), etc., and/or, all, some, it (unclear referent), and should where shall is meant. Every conversion above killed at least one.

### 5.10 Conflicts and Ambiguity: Detect Now, Resolve Next

Conflict types to spot during elicitation:

| Type | Meaning | LibMS instance |
| --- | --- | --- |
| Viewpoint conflict | Same feature, different meanings/flows | The overdue-notice three-way split |
| Data conflict | Different definitions of the same information | "Member" includes alumni? accounts says dues-blocked members are still members |
| Value/priority conflict | Stakeholders want incompatible emphases | Librarian: strict fines for discipline; student council: lenient grace for fairness |
| Constraint conflict | Wishes collide with imposed limits | "Email everyone" vs no-email-budget and missing addresses |

Ambiguity types: lexical (reservation = hold on shelf vs queue for return), scope (all books — reference-only?), referential (it shall update — update what?). Detection tools: the glossary (one agreed definition per term — the seed of Chapter 9's data dictionary), restating in your own words, asking for a concrete example and a counterexample, and scenarios that force the disagreement into the open.

A LibMS glossary seed:

| Term | Agreed definition |
| --- | --- |
| Member | Active student or faculty with valid library account; alumni excluded v1 |
| Loan period | 14 days (students), 30 days (faculty) from issue date |
| Grace period | 7 days after due date with no fine |
| Chargeable day | Day beyond grace, excluding declared holidays |
| Reservation | FIFO queue on a title; 3-day hold for first in queue on return |
| Waiver | Fine cancellation, librarian role only, recorded with reason |

Boundary with Chapter 6: here you detect, document, and flag conflicts (a conflict log: requirement IDs, sources, nature, options). Systematic negotiation and resolution — trade-offs, win-win agreements, sponsor decisions — is Chapter 6's analysis activity. Do not silently pick a winner in week 2; that is how the developer's email assumption would have "won."

### 5.11 Prioritization Basics: MoSCoW Against Real Capacity

Elicitation always produces more than the budget can build. Prioritization starts during elicitation so expectations form early:

MoSCoW: Must have (release fails without it), Should have (important, painful to omit, workaround exists), Could have (nice, only if capacity remains), Won't have this time (explicitly excluded from this release — not "never"). LibMS:

| Class | Items |
| --- | --- |
| Must | Catalogue + search; member import; issue/return; fine computation; role-based access; backup/restore |
| Should | Reservations; overdue reports; waiver audit log |
| Could | Dashboard charts; cover images |
| Won't (v1) | SMS/email, online payment, mobile app, union catalogue (Chapter 4 exclusions) |

Prioritization must meet capacity, not optimism — the Numerical Example below does this arithmetic and shows the cut line falling inside Should, which becomes a negotiation item for Chapter 6 and a change-control item for the sponsor (Chapter 4's lesson: nothing enters or leaves the baseline silently). Formal estimation of the effort figures is Chapter 7; here they are stated rough inputs.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Requirement | An agreed, testable obligation | Condition/capability needed by a user or that a system must satisfy, documented (29148) | R-01 search ≈ 1 s |
| Need | The stakeholder's underlying goal | Problem or objective behind a stated want | Know who holds a book |
| Elicitation | Drawing requirements out | Discovery of needs, rules, and constraints from people and artifacts | The week-2 campaign |
| Requirements engineering | The whole discipline | Systematic elicitation, analysis, specification, validation, management | Ch. 5–6 |
| Functional requirement | What it shall do | Statement of a service/behavior the system shall provide | Compute fine per rulebook |
| Non-functional requirement | How well | Quality property or limit on the system, measurable | Zero lost transactions in pilot |
| Domain requirement | Rule from the field | Requirement derived from application-domain rules/standards | Holidays excluded from fines |
| Constraint | Imposed limit | Non-negotiable restriction on solution/process | Open-source only |
| User vs system requirements | Customer view vs engineer view | Natural-language tasks vs detailed structured statements | §5.4 table |
| Use case | Goal-driven interaction description | Structured actor–system flow with alternates and postconditions | Issue a Book |
| User story | One-line value promise | As a [role], I want [capability], so that [benefit] + acceptance check | Member search story |
| Scenario | One concrete episode | Narrative walkthrough of a specific usage with real data | Priya's late return |
| Glossary | Agreed term definitions | Single authoritative definition per domain term | Reservation = FIFO queue |
| Conflict log | Recorded disagreements | List of clashing requirements with sources and options | Notices three-way split |
| MoSCoW | Priority classes | Must / Should / Could / Won't-this-time | §5.11 table |
| Non-response bias | Survey skew | Respondents differ systematically from non-respondents | Heavy users over-represented |

## Working Principle

How the LibMS elicitation campaign actually runs (weeks 2–3, feeding M2):

- Plan sessions from the stakeholder map. One technique per goal per class: librarian interview (rules), counter observation (tacit flow), rulebook + registers + ERP sample document analysis (domain + data), member survey (search needs), staff prototype trial (screen flow), one cross-stakeholder workshop (notices, reservations), maintainer interview (handover needs).

- Validate Chapter 4's assumptions inside the sessions. IT cell confirms ERP export format (assumption → fact or risk); librarian confirms Friday availability; scanner compatibility checked during observation.

- Conduct each session with the micro-cycle (§5.5): prepare → conduct → document → confirm. Capture verbatim + source + open questions.

- Grow the glossary and conflict log continuously. Every defined term and every spotted disagreement is written down the same day.

- Transform statements into candidate requirements (§5.9) with IDs, types, and priority hints — candidate, because analysis and validation (Ch. 6) have not run yet.

- Prioritize against rough capacity (§5.11, Numerical Example 2); flag the cut line for negotiation.

- Hand over the package to Chapter 6: elicitation notes, candidate requirements, glossary, conflict log, open questions, priority hints. The SRS is written from this package, not from memory.

## Diagram and Visual Explanation

### The Requirements Engineering Process

- flowchart TD

- ST[Stakeholders, documents, existing systems] --> EL[Elicitation: discover needs and rules]

- EL --> AN[Analysis and negotiation: classify, model, resolve conflicts]

- AN --> SP[Specification: write the SRS]

- SP --> VA[Validation: confirm the right system with stakeholders]

- VA -->|approved| BA[Baselined SRS: feeds design, planning, testing]

- VA -. gaps and errors .-> EL

- VA -. conflicts and inconsistencies .-> AN

- AN -. missing information .-> EL

- MG[Requirements management: traceability, change control] --- EL

- MG --- AN

- MG --- SP

- MG --- VA

What it represents. The full RE process with this chapter's boundary: EL is Chapter 5; AN, SP, VA are Chapter 6; MG spans everything. Why it is needed. It shows elicitation is one activity in a loop, not "the requirements phase" — and that the SRS is an output of validation, not of dictation. Components. Sources feed elicitation; each activity produces the next's input (notes → analyzed model → SRS draft → validated baseline); dashed arrows are the legitimate backward flows (validation finds a gap → re-elicit; analysis finds a clash → negotiate). Flow. Forward flow carries increasing precision; backward flow carries discovered ignorance — a healthy project has both. If a component is missing: no EL loop → the opening story's signed misunderstanding; no VA → an SRS nobody confirmed; no MG → requirements change silently and traceability dies (Ch. 6). How it helps. It tells you where you are: week-2 LibMS is in EL, with notes and a conflict log, not yet entitled to write "the SRS says…". Limitation. Drawn as a loop of four boxes, real work interleaves them daily; the management bar is deliberately not a phase.

## Step-by-Step Example

### One Interview, One Requirement (the Notice-Board Clerk)

Chapter 2's tiny app, elicited properly in twenty minutes:

| Step | What happens |
| --- | --- |
| Prepare | Goal: how notices work today. Questions: who posts, how approved, how long displayed, what goes wrong |
| Conduct (open) | "Walk me through posting a notice." Clerk: "I type it, the HOD signs, I pin it; sometimes old ones stay up for weeks." |
| Probe | "What goes wrong?" → students act on expired notices. "Who may post?" → only clerk, HOD approves |
| Capture verbatim | "Old ones stay up for weeks" (clerk, day 1) |
| Transform | Raw: "remove old notices" → R-1: The system shall expire notices automatically on a poster-set expiry date; expired notices shall not appear in the default list (FR) |
| Confirm | "So a notice for Friday's event disappears Saturday morning, automatically — correct?" Clerk: "Yes, and I want to choose the date." → captured |

Twenty minutes; one ambiguous wish became one testable requirement with a source and a confirmation. Scale this micro-skill to the LibMS campaign and you have the chapter.

## Practical Software Engineering Example

### The LibMS Elicitation Campaign (Weeks 2–3)

Session plan and findings:

| Session | Technique | Key findings |
| --- | --- | --- |
| Librarian, 60 min | Interview | Loan periods 14/30; grace 7; holidays excluded; cap at price; waiver = librarian only; reference-only category exists |
| Counter, one morning | Observation | Pencil-mark reservation workaround; ID-photo check habit; peak queue 12:30–13:30; issue today ≈ 3 min |
| Rulebook, registers, ERP sample | Document analysis | Fine rule verbatim; holiday calendar source; register fields → data model seed; ERP export confirmed (Ch. 4 assumption validated) |
| Members, 400 sampled | Survey | Search by title/author/subject demanded; 35% response (Numerical Example 1); availability status wanted before walking over |
| Counter staff, 3 days | Throwaway prototype | Scan-first, no-typing flow preferred; due-date slip must print/stamp |
| Cross-stakeholder, 90 min | Workshop | Overdue-notice three-way conflict surfaced and split into R-12a/b + accounts list; reservation semantics agreed (FIFO, 3-day hold) |
| IT cell + faculty coordinator | Interview | Handover pack contents; backup window; who owns what after week 10 |

Candidate requirement extract (feeding Chapter 6):

| ID | Requirement (shall) | Type | Source | Priority |
| --- | --- | --- | --- | --- |
| R-01 | Search returns in ≈ 1 s, 15,000 titles, 2 counters active | NFR | Staff + observation | Must |
| R-03 | Catalogue covers all titles; reference-only not issuable | FR+domain | Rulebook | Must |
| R-05 | Issue creates record with due date by member type (14/30) | FR | Librarian | Must |
| R-06 | Fine = ₹1 × chargeable days beyond 7-day grace, holidays excluded, capped at book price | FR+domain | Rulebook | Must |
| R-07 | Reservation = FIFO queue; 3-day hold on return; staff notified | FR | Workshop | Should |
| R-12 | Printable overdue slip per member + consolidated list for accounts | FR | Workshop | Should |
| R-15 | Waiver only by librarian role, recorded with reason | FR+security | Librarian | Must |
| R-20 | Daily backup + restore drill; zero lost transactions in pilot | NFR | Sponsor + Ch. 1 | Must |

Open questions handed to Chapter 6: loan limit per member type? renewal allowed? lost-book procedure and pricing? These are known unknowns — scheduled, not forgotten.

## Numerical Example

### Example 1 — Survey Response Rate and Its Honest Interpretation

Concept/purpose: quantify a survey's reach and understand what it does not prove. Variables: population N = 4,000 members; sample n = 400; responses r = 140.

- Response rate = r / n x 100 = 140 / 400 x 100 = 35%

- Coverage of population = r / N x 100 = 140 / 4000 x 100 = 3.5%

Interpretation: 35% of the sample responded — respectable for a voluntary campus survey, but the 140 respondents are self-selected. If heavy library users are likelier to respond, "members want X" may really mean "frequent users want X." Method rule: report the rate, describe who responded (students vs faculty mix), and treat findings as hypotheses to confirm in interviews/workshops — never as signed requirements. Assumptions/limits: no weighting applied; simple arithmetic, not a statistical guarantee.

### Example 2 — MoSCoW Meets Capacity: Drawing the Cut Line

Concept/purpose: prioritization is arithmetic plus a decision, not wishful ordering. Inputs (rough effort figures — formal estimation is Chapter 7): capacity ≈ 15 person-weeks of build effort (3 developers × ~5 build weeks, weeks 4–8 per Chapter 3). Must = 11 pw; Should = 5 pw (reservations 3, overdue report 1, waiver audit log 1); Could = 4 pw.

- Must + Should = 11 + 5 = 16 pw  >  capacity 15 pw

- Headroom after Must = 15 - 11 = 4 pw

- Overflow inside Should = 5 - 4 = 1 pw

Step-by-step decision: (1) Must fits (11 ≤ 15) — the release is viable. (2) Could → Won't-this-time (4 pw removed). (3) Should overflows by exactly 1 pw → the smallest Should item (waiver audit log, 1 pw) is the candidate to defer. (4) Deferring it lands exactly on 15 — zero buffer, which endangers milestone M5 if anything slips. (5) Therefore the cut line is not silently applied: it goes to Chapter 6 negotiation and to the sponsor as a change/risk decision (accept zero buffer, trim a Should item's scope, or add a week). Interpretation: prioritization surfaces the trade-off; it does not authorize it. Limits: effort figures are initiation-grade; Chapter 7 refines them and may move the cut line.

## Comparison

### Choosing an Elicitation Technique

| Situation | Best-fit technique | Why |
| --- | --- | --- |
| Deep rules from one expert | Interview + document analysis | Depth + authority |
| Tacit daily workflow | Observation | Says what words cannot |
| 4,000 dispersed members | Survey | Scale; accept bias limits |
| Cross-viewpoint disagreement | Workshop | Conflict surfaces in one room |
| Experiential UI needs | Throwaway prototype | "Know it when I see it" |
| Exception-heavy flows | Scenarios + use cases | Alternates become visible |
| Vision / new possibilities | Brainstorming, focus groups | Divergence before analysis |
| Agile backlog seeding | User stories + conversation | Lightweight, value-framed |

### Elicitation vs Analysis (the Chapter 5/6 boundary)

| Dimension | Elicitation (Ch. 5) | Analysis (Ch. 6) |
| --- | --- | --- |
| Goal | Discover what exists in heads/documents | Make it consistent, complete, modeled |
| Output | Notes, candidate requirements, glossary, conflict log | Classified/modelled requirements, resolved conflicts, SRS input |
| Conflict stance | Detect and flag | Negotiate and resolve |
| Failure mode | Missed/tacit knowledge | Inconsistency, infeasibility |

### Use Case vs User Story vs Scenario

| Dimension | Use case | User story | Scenario |
| --- | --- | --- | --- |
| Form | Structured flow + alternates | One-line value promise | Concrete narrative episode |
| Strength | Complete interaction logic | Lightweight, conversational | Exposes edge cases vividly |
| Completeness | High (pre/postconditions) | Deliberately incomplete | One path only |
| Best use | Complex transactional flows | Backlog items | Elicitation and testing seeds |

## Advantages and Limitations

Advantages of systematic elicitation: finds the submerged requirements (domain rules, workarounds, maintainer needs) before they become late defects; converts opinion into testable statements; surfaces conflicts while they are free to fix; builds stakeholder ownership and trust (critical for LibMS after the first failure); produces sourced, prioritized raw material that makes Chapter 6's SRS fast and defensible.

Limitations, honestly: elicitation cannot extract what nobody knows — genuinely novel products need prototyping and iteration, not just questions; stakeholders state ideals over practice, so single-technique campaigns lie; sessions cost time that tight schedules grudge (the 10-week box); findings decay as the organization changes — elicitation is continuous, not a week-2 monument; and facilitation skill matters: a bad workshop manufactures false consensus faster than no workshop at all.

## Common Beginner Mistakes

- "Requirements = the client's feature list." That is the waterline tip; domain rules, NFRs, and tacit flows are the mass below.

- Asking only "what do you want?" Elicits solutions, not needs. Ask why, show me, what if.

- Writing solutions as requirements. "Fingerprint scanner" is a want; "verify member identity at issue" is the requirement.

- Ignoring NFRs until design. Qualities shape architecture (Ch. 11); bolting on "fast and secure" later is rework.

- Missing domain requirements. Nobody requests the holiday rule; read the rulebook, watch the counter.

- One big meeting instead of a campaign. Different classes need different techniques; merged meetings hide merged meanings.

- No source attribution. When requirements clash in Chapter 6, unsourced notes cannot be negotiated.

- Letting blacklist words survive. "Fast, friendly, properly, etc." in a requirement is a scheduled dispute.

- Skipping confirmation. Playback in concrete terms is the cheapest defect removal in RE.

- Eliciting only from the customer. Users, maintainers, and secondary stakeholders (accounts, exams) own requirements the customer cannot speak.

- Treating stories/use cases as complete specs. Stories are conversation placeholders; use cases still need NFRs and domain rules attached.

- Silently resolving conflicts or cut lines. Detect and flag now; negotiate (Ch. 6) and get sponsor decisions (Ch. 4) — never pick a winner alone.

Find the Mistake. Correct each: (a) "The system shall be fast and user-friendly." (b) "The system shall send notices etc." (c) "Reservations should work properly." (d) "The system shall use Python." (e) "All books can be reserved by everyone." (Answers: (a) split + quantify → R-01/R-02 style; (b) kill "etc.", enumerate channels/recipients → R-12a/b; (c) define semantics → FIFO/hold rule; (d) that is a constraint, not a requirement — and "Python" was never imposed, it's a design choice leaking in; (e) conflicts with reference-only domain rule and with queue semantics — rewrite per glossary.)

## Academic Perspective

Definitions to reproduce: requirement (29148 three-part sense); requirements engineering; elicitation vs "gathering" (say why the professional term is elicitation); FR vs NFR with examples; domain requirements; user vs system requirements (Sommerville); MoSCoW. The shall/should/will convention earns precision marks.

High-frequency long answers: "Explain the requirements engineering process" (the loop diagram + four activities + management); "Explain elicitation techniques" (list all, then detail 4–5 with when/how/example/limits — the selection table is your skeleton); "Functional vs non-functional requirements" (the table + the warning that NFRs can dominate); "Types of requirements with examples" (levels + nature, one LibMS-style example each).

Traps that separate grades: domain requirements are discovered from the domain, not requested; NFRs must be measurable ("user-friendly" is not an NFR until quantified); elicitation detects conflicts, analysis resolves them (state the boundary); survey results carry non-response bias; prioritization needs capacity arithmetic, not ordering alone; terminology variance — Pressman's inception/elication work products vs Sommerville's user/system split vs 29148's vocabulary: attribute the framework you use.

Industry perspective: real teams run exactly these techniques under other names — discovery workshops, contextual inquiry, JAD sessions, story mapping, discovery sprints. Tools (Jira, Confluence, Miro) store the artifacts; they do not replace the skills. The overdue-notice failure happens in professional projects weekly; the ninety-second clarifying question is still the cheapest fix in the industry.

## Practical Application

Exercise (Apply). For a campus system of your choice (lab-equipment booking, mess feedback, lost-and-found): build a stakeholder map (≥ 5, incl. a maintainer); plan one session per class with a chosen technique and goal; write five interview questions (no leading questions); draft one use case with ≥ 2 alternates; write two user stories with acceptance checks; run one scenario that exposes an edge case; produce six candidate requirements (≥ 2 NFR, ≥ 1 domain) with sources; list two conflicts and three glossary terms; MoSCoW them against a stated rough capacity.

### Laboratory Exercise 5 — Identify Stakeholders and Gather Requirements

- Objective: Run a real mini-elicitation campaign and produce its artifact package — portfolio item 3.

- Background theory: §5.3–5.11; Chapter 4's stakeholder map.

- Required tools: Word processor/spreadsheet; a willing "customer" (classmate/faculty/staff) or a documented persona; optional paper prototype. No coding.

- Procedure: (1) Stakeholder map + session plan. (2) Conduct a 20-minute interview (record verbatim statements with permission). (3) Perform document analysis on one real artifact (a form, rulebook, or existing app's help page). (4) Observe one real workflow for 15 minutes (or analyze a provided description). (5) Transform ≥ 10 statements into candidate requirements with IDs, types, sources, priorities. (6) Build a glossary (≥ 5 terms), a conflict log (≥ 2), and an open-questions list. (7) Confirm playback with the customer; record corrections.

- Expected output: 4–6 page elicitation package: notes, requirements table, glossary, conflict log, open questions, confirmation record.

- Sample reference output (excerpt): Note N-07 (clerk, interview, day 1): "old ones stay up for weeks." → R-1 (FR): system shall auto-expire notices on poster-set date; expired hidden by default. Confirmed day 2: yes, poster chooses date. Open: may HOD override expiry?

- Viva questions: Why elicitation, not gathering? Which technique finds tacit knowledge and why? What makes a requirement testable? Why must every note carry a source? Where do your conflicts go next?

- Assessment criteria (10): technique variety and fit (2), transformation quality/testability (3), sourcing and confirmation (2), glossary/conflict log (2), clarity (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define a requirement per ISO/IEC/IEEE 29148 (three-part sense).

- What does "shall" signify versus "should"?

- Give one functional and one non-functional requirement for LibMS.

- What is a domain requirement? Give the LibMS holiday example.

- Why is the professional term "elicitation" preferred over "gathering"?

- What does the W in MoSCoW mean — and not mean?

- Name the technique best suited to 4,000 dispersed members.

### Short Answer (4–5 marks)

- Explain the elicitation micro-cycle; why is CONFIRM the step beginners skip?

- Distinguish user requirements from system requirements with one need shown at both levels.

- Explain observation's unique value and two limitations.

- Convert "the system should be robust and flexible" into testable requirements (invent reasonable targets, state assumptions).

- Explain non-response bias with the 35% survey example.

- Why must conflicts be flagged, not silently resolved, during elicitation?

### Long Answer (10–15 marks)

- Explain the requirements engineering process with a diagram; mark elicitation's place and its backward flows.

- Explain any six elicitation techniques with purpose, procedure, example, and limitations; include a selection table.

- Classify requirements by level and by nature; illustrate each type with LibMS examples; explain why NFRs and domain requirements are disproportionately dangerous.

- Demonstrate the statement-to-requirement transformation on five raw statements, showing clarifying questions, glossary terms, and final testable forms.

### Comparison Questions

- Functional vs non-functional requirements (five dimensions).

- Elicitation vs analysis (the Ch. 5/6 boundary).

- Use case vs user story vs scenario.

### Application-Based Questions

- The librarian says "reservations must work like before." Observation shows pencil marks. Reconstruct the actual requirement and write its use-case alternates.

- A survey shows 80% of respondents want email notices; Chapter 4 excludes email. Write the conflict-log entry and the workshop question that resolves it.

- MoSCoW with capacity 12 pw: Must 8, Should 5 (items 2, 2, 1), Could 3. Draw the cut line and state the decision that must go to the sponsor.

### MCQs (with answers and explanations)

- A requirement is best described as: (a) any client wish (b) an agreed, documented, testable condition/capability (c) a design decision (d) a test case.

- "Search returns in ≈ 1 s" is: (a) functional (b) domain (c) non-functional (d) constraint.

- "Holidays are excluded from chargeable days" is primarily a: (a) constraint (b) domain requirement (c) user story (d) NFR.

- Tacit workarounds (pencil marks) are best discovered by: (a) survey (b) observation (c) brainstorming (d) questionnaire.

- "User-friendly" becomes a requirement when: (a) signed by the client (b) quantified and testable (c) written in the SRS (d) repeated twice.

- The overdue-notice three-way split is a: (a) data conflict (b) viewpoint conflict (c) constraint (d) baseline.

- MoSCoW "Won't" means: (a) never ever (b) excluded this release (c) lowest quality (d) optional testing.

- A use case's alternates primarily capture: (a) NFRs (b) exceptions and domain rules (c) UI colors (d) estimates.

- A user story is: (a) a complete specification (b) a placeholder for conversation + confirmation (c) a UML diagram (d) a test plan.

- 140 responses from a 400 sample give: (a) 35% response rate (b) 35% population coverage (c) 3.5% response rate (d) no bias.

Answer key: 1-b (§5.1). 2-c — measurable quality (§5.4). 3-b — from the domain, not a wish (§5.4). 4-b (§5.6). 5-b (§5.9). 6-b — same feature, different meanings (§5.10). 7-b (§5.11). 8-b (§5.8). 9-b (§5.8). 10-a — coverage is 3.5%; bias remains (Numerical Example 1).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is requirements engineering? Explain elicitation techniques in detail. (12)

- Differentiate functional and non-functional requirements with examples; classify: search speed, fine computation, holiday exclusion, open-source-only. (12)

- Write short notes: (i) domain requirements (ii) MoSCoW (iii) use case vs user story. (3×4)

- Convert five informal statements of your chosen system into testable requirements, showing your clarifying questions. (12)

## Numerical Exercises

Exercise 1. A survey samples 500 of 6,000 members; 140 respond. Compute response rate and population coverage; state one bias warning and one method rule.

- Hint 1: Rate = responses ÷ sample; coverage = responses ÷ population.

- Hint 2: 140/500; 140/6000.

- Hint 3: Who self-selects into voluntary surveys?

- Final solution: 28% response; ≈ 2.33% coverage. Respondents likely skew toward engaged users; treat findings as hypotheses to confirm, report the mix, never sign requirements from survey percentages alone.

Exercise 2. Capacity 12 pw; Must 8; Should 5 (items 2, 2, 1); Could 3. Draw the cut line; compare deferring the 1-pw item vs a 2-pw item; recommend with reasoning.

- Hint 1: Headroom after Must = 12 − 8.

- Hint 2: Should overflow = 5 − 4 = 1 pw.

- Hint 3: Deferring 1 → exactly 12 (zero buffer); deferring 2 → 11 (1 pw buffer).

- Final solution: Could → Won't. Overflow 1 pw. Deferring the 1-pw item hits capacity exactly — zero buffer, risky for the test milestone; deferring a 2-pw item leaves 1 pw buffer. Recommend the 2-pw deferral or explicit sponsor acceptance of zero buffer — the decision is the sponsor's via change control, not the team's silently.

## Diagram-Based Exercises

- Design This: Draw the RE loop with all backward flows and the management bar; shade the Chapter 5 region and label the artifact that crosses into Chapter 6.

- Complete: A use case "Return a Book" lists only the main flow. Add three alternates that encode LibMS domain rules (late return, reserved by another, damaged/lost).

- Find the Mistake: An RE diagram shows Elicitation → Specification → Validation with no analysis and no backward arrows. Name the two structural defects and the failure each causes.

- Design This: Draw the iceberg sketch for a hostel-mess system: three said items above the waterline, four tacit items below, and the technique that surfaces each.

## Case Study

### LibMS — Chapter 5 Installment: The Conflict That Became Three Requirements

The workshop replay of the opening disaster, done right. The scribe writes the raw sentence on the board: "send overdue notices." The facilitator asks each class: who receives, through what channel, to do what? The three meanings surface in ninety seconds. The conflict log records: viewpoint conflict; sources librarian/staff/accounts; options email (excluded by Ch. 4), print, consolidated list. The agreed resolution package: R-12a printable per-member slip at the counter; R-12b consolidated overdue/dues list for the accounts office and examination clearance; email explicitly Won't-v1, revisitable via change control. The glossary gains overdue slip and dues list as distinct terms. Nobody's need was "wrong" — they were three requirements wearing one sentence.

The campaign closes with: 30+ candidate requirements (8 shown in the Practical Example), a 12-term glossary, 4 logged conflicts (notices resolved; reservation semantics resolved; strict-vs-lenient fines and loan-limit questions open for Chapter 6 negotiation), 6 open questions, and the capacity cut line flagged. This package — not memory, not the meeting's nodding — is what Chapter 6 turns into the SRS by week 3 (M2).

Improve the Design. The open question "renewal allowed?" has no owner or session date. Assign it a technique, a participant, and a day in week 3, and write the two candidate requirements (renewal allowed with limit vs not allowed) that the answer will select between.

## Interview Questions

- "What is requirements elicitation and why not 'gathering'?" — Drawing out tacit, conflicting, and unarticulated needs via multiple techniques; gathering implies requirements pre-exist as a list, which is the waterline fallacy.

- "Functional vs non-functional, with examples?" — Services vs measurable qualities; NFRs often dominate architecture and trust; give one of each and a measurable NFR.

- "Which technique for which situation?" — Expert rules → interview + documents; tacit flow → observation; dispersed thousands → survey (bias!); cross-viewpoint clash → workshop; experiential UI → prototype; exceptions → scenarios/use cases.

- "How do you make a requirement testable?" — Kill blacklist words, quantify, define terms, write shall + checkable condition, attach acceptance check; show a before/after.

- "How do you handle conflicting requirements?" — Detect and log with sources during elicitation; negotiate in analysis with trade-offs and sponsor decisions; never silently pick.

- "What is MoSCoW and how do you apply it?" — Must/Should/Could/Won't-this-time against real capacity; cut line is a negotiation/change-control item, not a silent drop.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you define a requirement and distinguish need/statement/requirement? (§5.1)

- Can you draw the RE loop and mark this chapter's boundary and backward flows? (§5.2, Diagram)

- Can you classify eight LibMS requirements by level and nature? (§5.4)

- Can you choose and justify a technique for six different situations? (§5.6–5.8, Comparison)

- Can you transform five raw statements into testable requirements, showing questions? (§5.9)

- Can you explain the overdue-notice conflict and its three-requirement resolution? (§5.10, Case Study)

- Can you compute a survey response rate and state its bias limit? (Numerical Example 1)

- Can you draw a MoSCoW cut line against capacity and route the decision correctly? (Numerical Example 2)

## Connection With Previous and Next Chapters

Chapter 4 authorized the project and baselined its coarse scope; this chapter filled that scope with discovered, sourced, prioritized candidate requirements — and validated Chapter 4's assumptions along the way. The package now contains known conflicts and open questions, and candidate requirements are not yet a specification. Chapter 6 — Requirements Analysis, Specification and Validation — classifies and models them, negotiates the conflicts, writes the SRS (milestone M2, week 3), builds the traceability matrix, and validates the whole with stakeholders. The overdue-notice resolution and the fines cut line arrive there for their formal decisions.

## Learning Objectives (recorded)

- Define a software requirement precisely, and distinguish a stakeholder need or statement from an agreed, testable requirement.
- Explain the requirements engineering process and where elicitation sits within it.
- Identify stakeholders and user classes, and uncover the tacit knowledge they never state aloud.
- Classify requirements: business, user, system, software; functional, non-functional, domain, and constraints.
- Apply the major elicitation techniques — interviews, questionnaires/surveys, observation, document analysis, workshops, brainstorming, focus groups, prototyping, use cases, user stories, and scenarios — and choose among them for a given situation.
- Convert informal stakeholder statements into clear, testable requirements, removing ambiguity.
- Detect requirement conflicts and ambiguity during elicitation, and apply basic prioritization (MoSCoW) against real capacity.

## Key Takeaways (recorded)

- A requirement is an agreed, documented, testable condition or capability — not a wish, not a solution, not a vague adjective. Requirements engineering runs elicitation → analysis → specification → validation under continuous management; this chapter covered elicitation and the fundamentals. Requirements live mostly below the waterline of what stakeholders say, so elicitation uses a campaign of techniques — interviews, surveys, observation, document analysis, workshops, brainstorming, focus groups, prototyping, scenarios, use cases, and stories — each suited to a different kind of hidden knowledge. Requirements are classified by level (business, user, system, software) and nature (functional, non-functional, domain, constraints); NFRs and domain rules are the disproportionate killers. The core skill is transformation: capture verbatim with source, clarify, split, define terms, quantify, make testable, record. Conflicts and ambiguity are detected and logged now, resolved in Chapter 6; prioritization (MoSCoW) meets capacity arithmetic and hands its cut line to negotiation and change control. LibMS's week-2 campaign produced sourced candidate requirements, a glossary, a conflict log, and open questions — the raw material from which Chapter 6 builds the SRS.
- Requirements are unearthed, not collected; the submerged mass (tacit, domain, conflicting) is where systems fail.
- A requirement is agreed, documented, testable; "shall" binds, "should" recommends, vague adjectives bind nothing.
- Classify by level (business/user/system/software) and nature (FR/NFR/domain/constraint); NFRs and domain rules dominate risk.
- One technique per goal per stakeholder class; observation finds what interviews cannot say; documents find what nobody requests.
- Transform statements: capture → clarify → split → define → quantify → testable → record with source.
- Confirmation by concrete playback is the cheapest defect removal in RE.
- Detect and log conflicts now; negotiate and resolve in analysis; never pick winners silently.
- The glossary is the seed of the data dictionary; one term, one definition.
- MoSCoW against capacity draws a cut line; the cut line is a sponsor decision, not a team secret.

## Self-Assessment (recorded)

- 1 What Is a Software Requirement?
- 2 Requirements Engineering: Purpose and Process
- 3 Stakeholders, User Classes, and Needs
- 4 Types and Levels of Requirements
- 5 The Elicitation Workflow
- 6 Techniques I — Direct Elicitation
- 7 Techniques II — Collaborative Elicitation
- 8 Techniques III — Scenario and Model-Based Elicitation
- 9 From Statements to Requirements: The Transformation
- 10 Conflicts and Ambiguity: Detect Now, Resolve Next

