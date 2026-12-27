# Software Architecture — Chapter Outline

> Course ID `SOFTWARE-ARCHITECTURE` · domain `backend-systems` · 11 chapters · 43 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn software architecture: layered, hexagonal, microservices, event-driven, and the tradeoffs that shape large systems. The high-level structure of software systems. The course is designed as a complete beginner-to-competency journey: What Software Architecture Is → Structural Thinking → Architectural Styles → Making and Recording Decisions → Designing for Change → Data Architecture → Communication between Components → Cross-Cutting Concerns → Architecture and the Team → Documenting and Evaluating → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what software architecture is: the significant decisions, their trade-offs and their connection to quality attributes.
- Apply the structural styles — layered monoliths, modular monoliths, microservices — with honest selection criteria.
- Design for change: modularity, boundaries, event-driven coupling and data ownership across components.
- Document and evaluate architecture: diagrams that tell the truth, decision records and structured reviews.

## Complete Chapter Index

### Chapter 1 — What Software Architecture Is

- **Directory:** `chapters/01-what-software-architecture-is`
- **Purpose:** Define architecture as the significant decisions and their trade-offs — not diagrams — and anchor everything to quality attributes.
- **Learning objectives:**
  - Explain what software architecture is and why it is not just big diagrams.
  - Separate the significant decisions from the everyday ones.
  - Explain performance, availability, modifiability and friends as measurable goals.
  - Choose a running system and set the review rhythm.
- **Concepts:** architecture defined; quality attributes; trade-off thinking.
- **Lessons:**
  - 1. Introduction to Software Architecture *(published)*
  - 2. Architecture versus Detailed Design *(planned)*
  - 3. Quality Attributes: The Real Requirements *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners take a system they know and extract its five most significant decisions, then name the quality each served.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what software architecture is and why it is not just big diagrams?

### Chapter 2 — Structural Thinking

- **Directory:** `chapters/02-structural-thinking`
- **Purpose:** Learn the vocabulary of structure: layers, coupling, cohesion and the dependencies that decide how hard change will be.
- **Learning objectives:**
  - Explain the classic layering idea and where it genuinely helps.
  - Measure how tightly parts depend on each other and what it costs.
  - Point dependencies at abstractions and keep change local.
  - Explain how team structure leaks into system structure.
- **Concepts:** layers and boundaries; coupling and cohesion; dependency management; Conway's law.
- **Lessons:**
  - 1. Layers and Boundaries *(planned)*
  - 2. Coupling and Cohesion *(planned)*
  - 3. Managing Dependencies *(planned)*
  - 4. Conway's Law, Honestly *(planned)*
- **Practical work:** Learners draw their running system's components and mark every dependency that crosses a boundary for the wrong reason.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Software Architecture Is)
- **Expected competencies:** Can you, in your own words and without notes, explain the classic layering idea and where it genuinely helps?

### Chapter 3 — Architectural Styles

- **Directory:** `chapters/03-architectural-styles`
- **Purpose:** Survey the styles without tribalism: monoliths properly understood, microservices honestly costed, and the choosing between them.
- **Learning objectives:**
  - Explain the single-deployment style's real strengths and failure modes.
  - Explain the style that keeps one deployment with clean internal boundaries.
  - Explain distributed teams' benefits and the very real costs paid for them.
  - Select from attributes, team and domain — with the reasoning written down.
- **Concepts:** monoliths; modular monoliths; microservices; style selection.
- **Lessons:**
  - 1. Monoliths, Properly Understood *(planned)*
  - 2. Modular Monoliths *(planned)*
  - 3. Microservices, Honestly *(planned)*
  - 4. Choosing Your Style *(planned)*
- **Practical work:** Learners argue a real company's monolith-or-services decision twice — once for each side — before writing their verdict.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Structural Thinking)
- **Expected competencies:** Can you, in your own words and without notes, explain the single-deployment style's real strengths and failure modes?

### Chapter 4 — Making and Recording Decisions

- **Directory:** `chapters/04-making-and-recording-decisions`
- **Purpose:** Practise the architect's core routine: identify a significant decision, analyse the trade-off, record it and live with it.
- **Learning objectives:**
  - Recognise the decisions that are hard to reverse and say why.
  - Structure a decision between two good options with attributes as the judge.
  - Write lightweight records that future teammates will actually read.
  - Revisit and, where affordable, reverse decisions deliberately.
- **Concepts:** significant decisions; trade-off analysis; architecture decision records; consequences.
- **Lessons:**
  - 1. What Makes a Decision Architectural *(planned)*
  - 2. Analysing Trade-offs *(planned)*
  - 3. Decision Records (ADRs) *(planned)*
  - 4. Living with Consequences *(planned)*
- **Practical work:** Learners write three real decision records for their running system, each with rejected options kept visible.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Architectural Styles)
- **Expected competencies:** Can you, in your own words and without notes, recognise the decisions that are hard to reverse and say why?

### Chapter 5 — Designing for Change

- **Directory:** `chapters/05-designing-for-change`
- **Purpose:** Structure systems so the likely change is cheap: modularity, plug-in shapes, event-driven looseness and the boundaries that protect you.
- **Learning objectives:**
  - Design modules with contracts wide enough to use and small enough to change.
  - Let behaviour vary without surgery on the core.
  - Decouple producers from consumers with events — and pay the debugging price knowingly.
  - Isolate external systems behind internal boundaries.
- **Concepts:** modularity and interfaces; plugin and strategy shapes; event-driven coupling; boundary protection.
- **Lessons:**
  - 1. Modularity and Interfaces *(planned)*
  - 2. Plug-In and Strategy Shapes *(planned)*
  - 3. Event-Driven Loose Coupling *(planned)*
  - 4. Boundaries That Protect *(planned)*
- **Practical work:** Learners refactor their running design so one forecasted change touches exactly one module.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Making and Recording Decisions)
- **Expected competencies:** Can you, in your own words and without notes, design modules with contracts wide enough to use and small enough to change?

### Chapter 6 — Data Architecture

- **Directory:** `chapters/06-data-architecture`
- **Purpose:** Decide who owns which data: per-service data, the cost of shared tables, and how reporting survives the split.
- **Learning objectives:**
  - Assign each data set a single owning component.
  - Explain the pattern, its integrity costs and where it is worth them.
  - Explain how shared schemas silently couple independent teams.
  - Design analytical data flows that do not break operational boundaries.
- **Concepts:** data ownership; database per service; shared data costs; reporting patterns.
- **Lessons:**
  - 1. Who Owns Which Data *(planned)*
  - 2. Database-per-Service *(planned)*
  - 3. The Cost of Shared Tables *(planned)*
  - 4. Reporting and Aggregation *(planned)*
- **Practical work:** Learners carve a monolithic database into ownership areas and design the reporting path across the split.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Designing for Change)
- **Expected competencies:** Can you, in your own words and without notes, assign each data set a single owning component?

### Chapter 7 — Communication between Components

- **Directory:** `chapters/07-communication-between-components`
- **Purpose:** Choose how the parts talk: in-process calls, synchronous HTTP or RPC, asynchronous messaging — with contracts that survive change.
- **Learning objectives:**
  - Call across modules cleanly inside one process.
  - Use request-response between services with its coupling costs.
  - Decouple with messages, queues and events where timing allows.
  - Publish interfaces that evolve without breaking their consumers.
- **Concepts:** in-process boundaries; REST and RPC; async messaging; contracts and versioning.
- **Lessons:**
  - 1. In-Process Boundaries *(planned)*
  - 2. Synchronous over HTTP and RPC *(planned)*
  - 3. Asynchronous Messaging *(planned)*
  - 4. Contracts and Versioning *(planned)*
- **Practical work:** Learners design one interaction three ways and measure coupling, latency and failure behaviour for each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Data Architecture)
- **Expected competencies:** Can you, in your own words and without notes, call across modules cleanly inside one process?

### Chapter 8 — Cross-Cutting Concerns

- **Directory:** `chapters/08-cross-cutting-concerns`
- **Purpose:** Design the features that cut across every component: observability, security, performance and the failure-first mindset.
- **Learning objectives:**
  - Bake logging, metrics and tracing into the architecture rather than bolt them on.
  - Design trust boundaries, identities and authorisation points up front.
  - Reason about load, bottlenecks and scaling moves before the incident.
  - Design failure modes, fallbacks and graceful degradation deliberately.
- **Concepts:** observability; security architecture; performance and scalability; failure-first design.
- **Lessons:**
  - 1. Observability by Design *(planned)*
  - 2. Security Architecture *(planned)*
  - 3. Performance and Scalability *(planned)*
  - 4. Failure as a First-Class Concern *(planned)*
- **Practical work:** Learners audit their running design for each cross-cutting concern and design one fix per gap.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Communication between Components)
- **Expected competencies:** Can you, in your own words and without notes, bake logging, metrics and tracing into the architecture rather than bolt them on?

### Chapter 9 — Architecture and the Team

- **Directory:** `chapters/09-architecture-and-the-team`
- **Purpose:** Connect structure to the humans: Conway's law in practice, team shapes, governance without bureaucracy and growing architects.
- **Learning objectives:**
  - Align system boundaries with team boundaries deliberately.
  - Match platform and stream team shapes to the architecture.
  - Run lightweight reviews that raise quality instead of gates that stop work.
  - Explain how the role grows from senior engineer to architecture owner.
- **Concepts:** Conway in practice; team topologies, gently; governance; growing architects.
- **Lessons:**
  - 1. Conway's Law in Practice *(planned)*
  - 2. Team Shapes for Software *(planned)*
  - 3. Governance without Bureaucracy *(planned)*
  - 4. Growing Architects *(planned)*
- **Practical work:** Learners redesign an org chart to match a target architecture and write the three friction points they expect.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Cross-Cutting Concerns)
- **Expected competencies:** Can you, in your own words and without notes, align system boundaries with team boundaries deliberately?

### Chapter 10 — Documenting and Evaluating

- **Directory:** `chapters/10-documenting-and-evaluating`
- **Purpose:** Communicate architecture that others can build from: true diagrams, the C4 levels, structured reviews and fitness checks.
- **Learning objectives:**
  - Draw diagrams that survive the codebase and stay maintained.
  - Describe a system at context, container and component zoom levels.
  - Run a structured review that improves decisions instead of defending them.
  - Automate the checks that keep the architecture honest over time.
- **Concepts:** diagram truth; the C4 model; architecture reviews; fitness functions.
- **Lessons:**
  - 1. Diagrams That Tell the Truth *(planned)*
  - 2. The C4 Levels *(planned)*
  - 3. Architecture Reviews *(planned)*
  - 4. Fitness Functions *(planned)*
- **Practical work:** Learners document their capstone in C4 levels and run a peer review against a written rubric.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Architecture and the Team)
- **Expected competencies:** Can you, in your own words and without notes, draw diagrams that survive the codebase and stay maintained?

### Chapter 11 — Capstone and Final Assessment

- **Directory:** `chapters/11-capstone-and-final-assessment`
- **Purpose:** Architect a real system from a brief, defend it in review, then evolve it under a hostile requirement change.
- **Learning objectives:**
  - Produce a complete architecture for a written brief with recorded decisions.
  - Withstand a structured review and adapt where it is right.
  - Absorb a surprise requirement and report honestly what it cost.
- **Concepts:** architecture from a brief; defending decisions; evolving under change.
- **Lessons:**
  - 1. Architect a Real System *(planned)*
  - 2. Defend It in Review *(planned)*
  - 3. Evolve It under Change *(planned)*
- **Practical work:** Learners deliver a documented architecture and a recorded response to a surprise requirement.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Documenting and Evaluating)
- **Expected competencies:** Can you, in your own words and without notes, produce a complete architecture for a written brief with recorded decisions?

## Course Progression Map

```text
START
  ↓ 1. What Software Architecture Is
  ↓ 2. Structural Thinking
  ↓ 3. Architectural Styles
  ↓ 4. Making and Recording Decisions
  ↓ 5. Designing for Change
  ↓ 6. Data Architecture
  ↓ 7. Communication between Components
  ↓ 8. Cross-Cutting Concerns
  ↓ 9. Architecture and the Team
  ↓ 10. Documenting and Evaluating
  ↓ 11. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners take a system they know and extract its five most significant decisions, then name the quality each served.
- Chapter 2: Learners draw their running system's components and mark every dependency that crosses a boundary for the wrong reason.
- Chapter 3: Learners argue a real company's monolith-or-services decision twice — once for each side — before writing their verdict.
- Chapter 4: Learners write three real decision records for their running system, each with rejected options kept visible.
- Chapter 5: Learners refactor their running design so one forecasted change touches exactly one module.
- Chapter 6: Learners carve a monolithic database into ownership areas and design the reporting path across the split.
- Chapter 7: Learners design one interaction three ways and measure coupling, latency and failure behaviour for each.
- Chapter 8: Learners audit their running design for each cross-cutting concern and design one fix per gap.
- Chapter 9: Learners redesign an org chart to match a target architecture and write the three friction points they expect.
- Chapter 10: Learners document their capstone in C4 levels and run a peer review against a written rubric.
- Chapter 11: Learners deliver a documented architecture and a recorded response to a surprise requirement.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Software Architecture terminology (for example: architecture defined, quality attributes, trade-off thinking, layers and boundaries, coupling and cohesion, dependency management, Conway's law, monoliths) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Fundamentals of Software Architecture, by Richards and Ford — the trade-off-first textbook.
- Building Evolutionary Architectures, by Ford, Parsons and Kua — for fitness functions.
- The C4 Model (c4model.com) — for the diagramming chapters.
- The System Design and Object-Oriented Programming courses in this repository — for the interview and class-level layers this course sits above.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches architectural thinking for systems you build. Interview-style scaling exercises belong to the System Design course; class-level design belongs to the OOP course; this course owns the decisions above both.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
