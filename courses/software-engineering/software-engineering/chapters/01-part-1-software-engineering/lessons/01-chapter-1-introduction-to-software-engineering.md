---
lesson_id: SOFTWARE-ENGINEERING-CH01-L01
title: "Chapter 1 — Introduction to Software Engineering"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 63
order: 1
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-1-introduction-to-software-engineering"
---

**Summary.** Chapter 1 — Introduction to Software Engineering
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Define software precisely, and explain why software is more than just programs.
- Distinguish a program from a software product, and explain why the difference matters commercially and technically.
- Describe the characteristics of software that make it different from physical products (it does not wear out, yet it deteriorates).
- Classify software into application domains and types, including products versus services.
- State the formal definition of Software Engineering (IEEE) and explain each word of it.
- Narrate the history and evolution of Software Engineering, including the software crisis, its causes, symptoms, and consequences.
- Explain why programming alone is insufficient for building real-world systems, and compare Software Engineering with Computer Programming and Computer Science.
- List the characteristics of good software and the major quality attributes.
- Identify and refute common software myths.
- Describe the roles and responsibilities of a software engineer, and the central lifecycle mental model that the rest of this course will follow.

---

# Chapter 1 — Introduction to Software Engineering

## Why This Chapter Matters

Every chapter that follows answers a question raised here. When you later study requirements engineering (Chapters 5–6), estimation (Chapter 7), testing (Chapter 14), or maintenance (Chapter 16), you are studying a specific remedy for a specific failure mode of unengineered software. If you do not first understand what software is and why building it systematically is hard, those later techniques will look like arbitrary rules to memorize. This chapter gives you the disease before we study the medicine — and gives you the mental model of the complete lifecycle into which every later topic will fit.

## Prerequisites

No previous Software Engineering knowledge is required. You should be comfortable with basic computer concepts (what a program is, what files and databases roughly are) and ideally have written small programs in any language. No mathematics beyond arithmetic is needed for this chapter.

## Start With a Real-World Problem

### The Weekend Program That Failed

A college library holds about 15,000 books and serves 4,000 members — students and faculty. Everything is manual: issue and return entries in bound registers, a cardboard index for searching, fines calculated by hand, and a shoebox of membership cards. During exam season, the queue at the counter is long, books go missing from the records, and the librarian cannot answer a simple question: "Who currently has this book, and is it overdue?"

A third-year student, confident in programming, offers to fix this over a weekend. He builds a single-file application: a menu-driven program storing records in one text file on the counter computer. It works in his demonstration. The librarian is delighted. The college starts using it.

Within two months:

- Two staff members try to issue books at the same time from two counters. The program was written for one user; one of the two entries silently overwrites the other. Books are "issued" to nobody.

- The fine rule was hard-coded as ₹1 per day, but the college rule is ₹1/day after a 7-day grace period, excluding holidays, capped at the book's price. Nobody had asked. Fines are wrong, students protest, and staff stop trusting the system.

- A power failure corrupts the single text file. There is no backup. A week of records is reconstructed from paper registers — which staff had partially stopped maintaining.

- The student graduates and leaves. There is no documentation, no tests, and the code is one 2,000-line file. Nobody can safely change it.

- By month four, the library is back to paper registers, plus a corrupted database nobody dares delete.

Identify the Problem. Before reading further, list what actually went wrong. Was it a programming failure — bad syntax, wrong algorithms? Or something else? Write down three causes.

Notice: the program's code mostly worked. The failures were about unclear requirements (the fine rule), missing analysis of the real environment (multiple concurrent users), no design for reliability (single file, no backup), no testing against real scenarios, no documentation or handover plan, and no plan for change after the developer left. These are not programming problems. They are engineering problems. This course exists because of exactly this gap.

Predict. The college now wants to try again, properly this time, with a small team and one semester. What should the team do before writing any code? Keep your answer; we will return to it in the Working Principle section.

## Intuition

### From Doghouse to Skyscraper

If you want a doghouse, you need some wood, nails, a hammer, and an afternoon. No blueprint, no permits, no team, no inspections. If you make a mistake, you pull out a few nails and start over. This is programming-in-the-small: one person, small scope, low cost of failure, easy restart.

Now consider a 40-storey building. Nobody sane starts nailing wood together on day one. There is a survey of the site, structural calculations, blueprints, a budget, a schedule, many specialized workers, building codes, and inspections at every stage — because:

- Scale makes mistakes expensive to undo.

- Many people must coordinate, so decisions must be written down.

- Failure harms others, so quality must be verified, not assumed.

- The building must last decades and be modified by people who never met its builders.

Software shows the same transition. A 50-line script is a doghouse. A library system used by thousands, holding years of records, maintained by successive batches of student developers and staff, is a building. The industry learned this the hard way in the 1960s: teams tried to build "skyscrapers" with doghouse habits, and projects collapsed. The systematic, blueprint-and-inspection approach to software is what we call Software Engineering.

The key insight to carry forward:

Engineering is what becomes necessary when scale, cost of failure, teamwork, and longevity make individual intuition insufficient.

## Core Concept

### 1.1 What Is Software?

Simple explanation. Software is everything on a computer that is not physical machinery: the instructions that tell the hardware what to do, the data those instructions organize, and the descriptions that help people use and change them.

Formal definition. Following the classical treatment in Pressman & Maxim, software is:

- Instructions (computer programs) that, when executed, provide desired function and performance;

- Data structures that enable the programs to adequately manipulate information; and

- Descriptive information (documentation) in both hard and soft forms that describes the operation and use of the programs.

The IEEE vocabulary tradition (IEEE Std 610.12-1990, now superseded by ISO/IEC/IEEE 24765) similarly defines software as computer programs, procedures, and possibly associated documentation and data pertaining to the operation of a computer system.

Why the definition includes data and documentation. In our failed library story, the code existed, but the data design (one fragile file) and the documentation (none) were missing — and the system still failed. A deliverable consisting of code alone is incomplete software.

Software is information, not matter. Software is developed and stored as logical configurations — symbols and states — not physical substance. This single fact explains most of software's strange properties: copying it is nearly free, inspecting its "structure" requires reading rather than looking, and it cannot rust or crack. We return to this in §1.3.

Think About It. A mobile banking app downloads a 60 MB update. Did anything physical arrive at your phone? What, then, did you receive — and what does that imply about how software should be inspected for quality, compared to inspecting a bridge?

### 1.2 Programs vs Software Products

A program is code that works, typically for its author, on the author's machine, for the cases the author tried. A software product is software that is fit to be used, trusted, and maintained by other people over time.

Fred Brooks, in The Mythical Man-Month (1975), drew this distinction sharply. To turn a program into a product, it must be generalized (work for inputs and environments beyond the author's), tested thoroughly, documented, and made maintainable. To turn it into a system product, it must additionally work through well-defined interfaces with other components, under resource limits, in real operating environments.

| Aspect | Program (assignment-scale) | Software Product (engineered) |
| --- | --- | --- |
| Intended users | The author | Many users, unknown to the author |
| Correctness evidence | "It ran on my test" | Systematic testing against specified requirements |
| Documentation | Minimal or none | User, operational, and technical documentation |
| Inputs & environment | The author's happy path | Generalized; invalid inputs and failures handled |
| Change | Rewrite freely | Change controlled, tested, traceable |
| Lifespan | Days to weeks | Years; maintained by people who never met the author |
| Effort | Baseline | Several times the baseline (quantified in the Numerical Example) |

The weekend library program was a program. The college needed a product. Almost every disaster in this chapter's history section is, at root, someone shipping a program where a product was required.

### 1.3 Characteristics of Software

Software behaves unlike any physical product. Pressman's classical characterization gives three defining characteristics; we add the practical consequences of each.

(a) Software is developed or engineered, not manufactured. Manufacturing a car involves assembly lines, raw materials, and per-unit cost; most quality problems are introduced on the line. Software has essentially zero marginal production cost — copying a program is trivial. All of software's cost and nearly all of its quality problems live in the engineering phase: understanding, designing, coding, verifying. Consequence: you cannot improve software quality by improving the "production line"; you improve it by improving how it is specified, designed, and verified. This is why the entire discipline focuses on the development process rather than on production.

(b) Software does not "wear out" — but it does deteriorate. Hardware follows the classical bathtub curve: early failures (manufacturing defects), then a long low-failure period, then rising failures as physical parts wear out (dust, heat, fatigue). Software has no physical wear. Its idealized failure curve should be flat: once defects are fixed, the software does not age.

Reality differs. Software is changed constantly — new requirements, new operating systems, new hardware, bug fixes. Every change can introduce new defects, producing spikes in the failure rate, and repeated changes gradually erode the structure of the design ("the code becomes harder to change safely"). This is deterioration due to change, not wear.

- HARDWARE — "bathtub" curve            SOFTWARE — idealized

- Failure                               Failure

- rate                                  rate

- |\                        /           |\

- | \                      /            | \

- |  \                    /             |  \______________________

- |   \__________________/              |

- +---------------------------> time    +---------------------------> time

- early    useful    wear-out           defects fixed early,

- defects  life      failures           then flat: no physical wear

- SOFTWARE — actual (with changes over its life)

- Failure

- rate

- |           /\        /\

- |    /\    /  \   /\ /  \    /\

- |   /  \  /    \ /  V    \  /  \____

- |__/    \/      V         \/

- +------------------------------------> time

- each spike follows a change; the baseline

- slowly rises as structure deteriorates

Reading these schematic diagrams (not to scale): the horizontal axis is the product's lifetime; the vertical axis is how often it fails. The hardware curve rises at the right because matter wears. The idealized software curve stays flat because logic does not wear. The actual software curve spikes after each modification and creeps upward because changes inject defects and disorder. If the "change" dimension were missing from your mental model, you would wrongly conclude software needs no maintenance engineering — yet maintenance is where most lifecycle effort goes (Chapter 16). Modern teams fight deterioration with regression testing and refactoring (Chapters 13–14, 16–17), trying to keep the spikes small and the baseline flat.

(c) Software is still largely custom-built, though reuse is growing. Physical engineering assembles standardized, catalogued components. Software increasingly reuses libraries, frameworks, open-source components, and APIs — but a large share of each system is still newly designed logic fitted to a specific problem, and reused components must be re-validated in the new context (the Ariane 5 disaster in §1.7 is precisely a reuse failure). Consequence: every project carries genuine design risk; you cannot assume "standard parts" make it safe.

Two further practical characteristics follow from software being information:

- Invisibility: you cannot see the structure of a program the way you see a building's frame. We must build models and diagrams (Chapters 9–12) to make structure visible.

- Malleability: software appears infinitely easy to change — it is "just text." In reality, changes ripple through dependencies. This illusion fuels the dangerous customer myth that "requirements can change freely at any time" (§1.10).

### 1.4 Software Applications, Types, Products and Services

Software is classified along several independent axes. A single system carries a label from each axis.

By application domain:

| Domain | Purpose | Examples | Quality emphasis (typical) |
| --- | --- | --- | --- |
| System software | Serve other programs; manage hardware | Operating systems, compilers, device drivers | Performance, correctness, resource efficiency |
| Application software | Solve specific user/business problems | Billing, LibMS, word processors | Functionality, usability, data integrity |
| Embedded software | Control products and devices | Washing-machine controller, car ABS, pacemaker firmware | Reliability, real-time behaviour, safety |
| Web-based software | Deliver functionality over browsers/networks | E-commerce sites, web portals | Availability, security, scalability |
| Mobile applications | Run on phones/tablets, device-integrated | Banking apps, ride-hailing apps | Usability, offline behaviour, battery/network efficiency |
| Enterprise software | Run organization-wide business operations | ERP, hospital information systems | Integration, data consistency, maintainability |
| Scientific/engineering software | Numerical computation and simulation | Weather models, CAD, structural analysis | Numerical accuracy, performance |
| AI-based software | Learn/infer rather than only follow explicit rules | Recommenders, LLM applications | Data quality, evaluation rigour, safety of outputs |

By customer model (Sommerville's distinction):

- Generic products — the vendor owns the specification and sells to many customers (a spreadsheet, an accounting package). The vendor decides features.

- Customized (bespoke) products — a specific customer owns the specification; the software is built for them (our LibMS for one college, an airline's crew-scheduling system). The customer's requirements drive everything.

By delivery model — product vs service:

- A software product is delivered to you: installed, licensed, operated on your machines. You (or your IT staff) handle operation, backups, upgrades.

- A software service (SaaS) is operated by the provider; you access it over a network, usually by subscription. The provider handles uptime, backups, scaling, and continuous updates — and is bound by service-level agreements.

The distinction changes engineering responsibilities, not just billing: a SaaS LibMS must be engineered for continuous deployment, multi-institution data isolation, and monitored availability from day one; an installed LibMS must be engineered for easy installation, local backup, and upgrades performed by non-experts.

Where does LibMS sit? Application software; enterprise-style (it runs an institution's operations); web-based in our chosen scenario; transaction-oriented (issues, returns, fines are short database transactions); bespoke for the college — though we will note in Chapter 4 that a generic multi-college SaaS version is a possible business direction. Classifying the system early is not busywork: each label pulls specific quality attributes and engineering techniques into priority.

### 1.5 What Is Software Engineering?

Simple explanation. Software Engineering is the practice of building and maintaining software the way engineers build anything important: understand the need precisely, plan, design before building, verify at every step, and support the result over its whole life — systematically, with a team, to a stated quality standard, within budget and schedule.

Formal definition (IEEE Std 610.12-1990; carried into ISO/IEC/IEEE 24765):

Software engineering is: (1) The application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software; that is, the application of engineering to software. (2) The study of approaches as in (1).

This definition is worth memorizing verbatim for examinations, and worth unpacking for understanding:

- Systematic — following a defined process with ordered, repeatable steps, not improvisation.

- Disciplined — sticking to the process and standards even under pressure; recording decisions; reviewing work.

- Quantifiable — measuring: estimating effort and cost, tracking defects, checking whether quality targets are met (Chapters 7–8, 15).

- Development, operation, and maintenance — the discipline covers the whole life of software, not just its first release.

- Part (2) — SE is also a field of study: it researches and improves the methods themselves.

The founding definition. At the 1968 NATO conference (§1.6), Fritz Bauer offered the definition still quoted in textbooks:

"The establishment and use of sound engineering principles in order to obtain economically software that is reliable and works efficiently on real machines."

Note the three tensions Bauer placed at the centre of the discipline — economically, reliably, on real machines. Software Engineering is the continual balancing of cost, quality, and real-world constraints. Sommerville's textbook definition echoes this: an engineering discipline concerned with all aspects of software production, from specification through maintenance after it goes into use.

What engineering contributes. Established engineering disciplines offer a template: work from requirements, produce designs/models before construction, use standards and reviews, measure, accept professional and ethical responsibility, and plan for maintenance. Software Engineering adapts each of these to a material that is invisible, infinitely copyable, and endlessly changeable — which is why SE has its own distinctive methods rather than borrowing civil or mechanical practice wholesale.

Process vs product — a distinction to fix now. The software product is what you deliver (programs + data + documentation). The software process is how you produce and evolve it (the organized activities, in some order, with some discipline). Software Engineering studies and improves both. Chapter 2 formalizes the process side.

### 1.6 Evolution of Software Engineering: A Brief History

Software Engineering was not invented in a single moment; it emerged under pressure.

| Era | What happened | Consequence for the discipline |
| --- | --- | --- |
| 1950s | Hardware dominates cost; software is ad hoc, batch-oriented, written by mathematicians/engineers for specific machines | No notion of "software process"; programming seen as an art |
| Early–mid 1960s | Powerful third-generation machines; operating systems and business systems explode in size; software cost overtakes hardware cost; projects overrun massively | The software crisis becomes visible (§1.7) |
| 1968 | NATO conference, Garmisch-Partenkirchen, Germany — the term software engineering is popularized as a deliberate provocation: software should be built with engineering rigour | The discipline acquires a name and a research agenda (the term had been used earlier by practitioners, notably Margaret Hamilton in the Apollo program) |
| 1970s | Structured programming and design; early lifecycle models — Royce's 1970 paper describes sequential phases and warns that pure sequencing is risky (Chapter 3 revisits this); early estimation and metrics research | Process becomes an explicit object of study |
| 1980s | CASE tools; object-oriented methods rise; quality models; Brooks's 1987 essay No Silver Bullet argues no single tool will tame software's essential difficulty | Methods and tools layers mature (§1.8); realism about limits |
| 1990s | The Web explodes; iterative and component-based approaches; design patterns; UML adopted by OMG in 1997 | Modeling standardizes; distribution and change become central |
| 2001 | Agile Manifesto signed by 17 practitioners | Lightweight, feedback-driven processes formalized (Chapter 17) |
| 2000s–2010s | Cloud, DevOps, continuous integration/delivery, microservices, automated testing at scale | Development and operations fuse; delivery becomes continuous (Chapter 17) |
| 2020s | AI-assisted coding, software supply-chain security, platform engineering | Verification of generated code and provenance of components become first-class concerns — the engineering fundamentals matter more, not less |

Two lessons from this history. First, every major method in this course was a response to an observed failure, not an academic fashion — you will learn each one better if you learn the failure it answers. Second, the field is cumulative: Agile did not delete requirements engineering; DevOps did not delete testing. It repackaged and accelerated them.

### 1.7 The Software Crisis

Simple explanation. By the 1960s, organizations discovered that large software projects routinely cost far more than planned, arrived years late, failed in use, or were abandoned — and nobody had a reliable method to prevent this. This persistent pattern was named the software crisis, a term central to the 1968 NATO conference.

Formal characterization. The software crisis refers to the chronic difficulty of developing large, complex software within budget, on schedule, with required functionality and acceptable quality, using the ad hoc practices of early computing. Dijkstra, in his 1972 Turing Award lecture, pointed at the root cause: machines had become orders of magnitude more powerful, and tasks that were trivial on small machines became "gigantic" on large ones — while programming practice had not scaled with them.

Symptoms (what organizations observed):

- Projects exceeding budgets, often by large multiples.

- Schedules slipping by years.

- Software delivered but unreliable, inefficient, or unusable.

- Requirements mismatch — the delivered system solved the wrong problem.

- Code effectively unmaintainable; changes feared.

- Projects abandoned after enormous spending; documentation absent.

Causes. It helps to separate causes inherent in the product from failures of process:

| Inherent in software (product-side) | Failures of practice (process-side) |
| --- | --- |
| Enormous logical complexity — more distinct states than any physical machine | Vague, unrecorded requirements; no agreement on what "done" means |
| Invisibility — progress and structure cannot be seen, so problems hide | No realistic estimation or planning; schedules set by hope or politics |
| Malleability — constant change requests ripple unpredictably | Weak or absent testing; "it ran once" treated as proof |
| Scale — millions of lines exceed any one mind | Poor communication among customers, managers, developers |
| Interdependence — one wrong bit can halt everything | No documentation, no configuration control; hero-dependent code |
|  | Maintenance treated as an afterthought, though it dominates lifetime cost |

Consequences. Economic loss; erosion of trust in computing; and — where software controls physical processes — injury and death. The classic failures below are worth knowing by name; each became a textbook case that shaped the discipline.

| Case | What happened | Engineering lesson |
| --- | --- | --- |
| IBM OS/360 (1960s) | A vast operating-system project suffered severe schedule and cost overruns; manager Fred Brooks wrote The Mythical Man-Month (1975) distilling why | Estimation, coordination, and communication dominate large projects; "adding manpower to a late software project makes it later" (Brooks's Law) |
| Therac-25 (1985–87) | A radiation-therapy machine massively overdosed several patients (some fatally) due to software race conditions; hardware safety interlocks had been removed and software reuse was inadequately reviewed (investigated by Leveson & Turner, 1993) | Safety-critical software demands rigorous analysis, review, testing, and defence-in-depth; software alone must not be trusted as the only safety barrier |
| Ariane 5, Flight 501 (June 1996) | The launcher was destroyed about 37 seconds after liftoff (loss estimated around US$370 million) when inertial-reference code reused from Ariane 4 hit an unhandled data-conversion overflow; both redundant units ran the same faulty software | Reused components must be re-validated in the new context; exception handling and requirements for the actual operating envelope are essential; identical redundancy does not protect against design faults |
| London Ambulance Service CAD (1992) | A new computer-aided dispatch system failed catastrophically on rollout, contributing to severe delays in emergency response; official inquiries cited unrealistic schedules, inadequate requirements and testing, and flawed procurement | Process failures — not just code defects — kill systems; stakeholder reality and operational testing cannot be skipped |

Is the crisis over? The 1968 crisis produced the discipline, and modern practice has tamed many failures. But large IT projects still overrun, and modern incidents (data breaches, outages of critical cloud services, faulty automated updates) show the same root causes wearing new clothes. Treat "software crisis" as both a historical term and a permanent warning: the default outcome of unengineered software at scale is failure.

Analyze This. Return to the weekend library program. Map each of its failures (§Start) to a row of the causes table above. Which were product-side, which process-side? Could a better programmer alone have prevented them?

### 1.8 Software Engineering as a Discipline: The Layered Technology

Pressman presents Software Engineering as a layered technology. The layers, from bedrock upward:

- +--------------------------------------------------+

- |                     TOOLS                        |  automated / semi-automated support

- +--------------------------------------------------+

- |                    METHODS                       |  technical "how-to": requirements, design,

- |                                                  |  coding, testing, maintenance techniques

- +--------------------------------------------------+

- |                    PROCESS                       |  the framework: activities, order, milestones,

- |                                                  |  deliverables, controls

- +--------------------------------------------------+

- |                  QUALITY FOCUS                   |  the bedrock: an organizational commitment

- |                                                  |  to quality and continuous improvement

- +--------------------------------------------------+

What the diagram represents and why it is needed. It answers the beginner's question "is SE a tool, a method, or a mindset?" — it is all of them, in dependency order. Read it bottom-up:

- Quality focus is the foundation: the organization genuinely cares about producing good software and improving how it works. Without this layer, everything above becomes theatre — processes followed on paper only.

- Process is the glue: a defined framework of activities (communication, planning, modeling, construction, deployment — formalized in Chapter 2) that tells a team what to do when, what to produce, and how to control change. Without it, methods are applied in chaotic order.

- Methods are the technical how-to: how to elicit requirements, model with DFDs and UML, design with low coupling, test with boundary values — the bulk of this course.

- Tools provide automated support for methods and process: version control, test frameworks, CI pipelines. Tools sit on top, not at the bottom: buying tools cannot compensate for missing process or quality commitment — a myth we will kill explicitly in §1.10.

If any layer is missing, the layers above it degrade: tools without methods produce fast garbage; methods without process produce isolated excellence that doesn't integrate; process without quality focus produces compliance rituals. The diagram's limitation: real organizations grow the layers iteratively and unevenly — it is a logical dependency model, not a mandate to "finish" one layer before starting the next.

Where the discipline sits academically. Software Engineering draws on computer science (theory, algorithms — the "physics" of computing), management science (planning, estimation, risk), systems engineering (when software is part of a larger hardware/people system), and mathematics (formal specification, reliability). Its body of knowledge is codified in the SWEBOK Guide (IEEE Computer Society) and its processes in standards such as ISO/IEC/IEEE 12207 (software life cycle processes). You do not need these documents now; you need to know the discipline is a structured field, not folklore.

### 1.9 Characteristics of Good Software

"It works" is the minimum, not the definition, of good software. A system that computes correct fines but corrupts data weekly, cannot be modified, or baffles its users is bad software that "works."

Sommerville identifies four essential attributes of professional software:

- Maintability (Maintainability) — software must be able to evolve as the business changes. For LibMS: when the college revises fine rules or adds SMS notifications, the change must be safe and affordable.

- Dependability and security — reliability, availability, and safety; resistance to accidental and malicious harm. For LibMS: records must never silently vanish (recall the overwritten issue entries), and student data must be protected.

- Efficiency — responsiveness and resource usage adequate to the workload. For LibMS: catalogue search should return in about a second even with 15,000 titles and concurrent users.

- Acceptability — understandable, usable, and compatible for the actual users. For LibMS: counter staff who are not computer specialists must operate it confidently under queue pressure.

Beyond these four, engineering practice tracks a wider set of quality attributes (the formal, standardized model — ISO/IEC 25010 — is taught in Chapter 15; here is the working vocabulary):

| Attribute | Plain meaning | LibMS illustration |
| --- | --- | --- |
| Correctness | Conforms to specified requirements | Fine for a 10-day-late return matches the college rule exactly |
| Reliability | Performs consistently over time | No lost transactions across thousands of issues |
| Usability | Easy to learn and operate | New staff productive after brief training |
| Efficiency | Adequate speed and resource use | Search and issue operations feel instant |
| Maintainability | Cheap and safe to change | Fine rule editable in one place, with tests proving nothing else broke |
| Portability | Runs across environments | Works on the library's mixed Windows/Linux machines |
| Reusability | Parts usable in other systems | The fine-calculation module reusable in a hostel-fee system |
| Testability | Behaviour can be observed and checked | Every rule reachable by an automated test |
| Security | Resists misuse; protects data | Only staff can waive fines; student records access-controlled |
| Scalability | Handles growth | Still fast at 50,000 books and 10 counters |

Two beginner clarifications. First, attributes trade off: encryption and audit logging cost performance; extreme optimization can hurt maintainability. Engineering means choosing priorities deliberately (we will choose LibMS's top three in the Case Study). Second, distinguish internal quality (structure, readability — invisible to users but决定ing how cheaply you can change the system) from external quality (what users experience). Users see external quality; teams live with internal quality; good engineering protects both.

### 1.10 Software Myths

Myths are beliefs that sound reasonable, are widely repeated, and lead teams astray. Pressman's classification groups them by who believes them. Learn the reality column — examiners love these.

| Who | Myth | Reality |
| --- | --- | --- |
| Management | "We have a standards-and-procedures book, so quality is handled." | A book on a shelf changes nothing. Are the standards known, used, adapted to modern practice, and their effect measured? |
| Management | "We're behind schedule — add more programmers and catch up." | Brooks's Law: adding people to a late project makes it later — newcomers need training from the very people who are behind, and communication overhead grows faster than headcount. |
| Management | "We'll outsource it; then we can relax about software." | Outsourcing transfers construction, not responsibility. If you cannot specify and verify requirements, you cannot manage a vendor either. |
| Customer | "A general statement of objectives is enough to start coding — details can be filled in later." | Ambiguous objectives are the seed of the crisis. Requirements must be elicited, analyzed, and agreed (Chapters 5–6) — the fine-rule fiasco in our story is exactly this myth. |
| Customer | "Requirements change easily, because software is flexible." | Change is possible at any time but its cost grows as the project advances — a late change can invalidate design, code, tests, and data. Flexibility is not free. |
| Customer | "Once the program runs, our job is done." | A large share of total lifetime effort — commonly cited as roughly 60–80% for long-lived systems — occurs after first delivery, in maintenance and evolution (Chapter 16). |
| Practitioner | "My job is writing code." | Code is one activity in a lifecycle. Requirements, design, verification, documentation, and handover are equally professional duties (§1.11). |
| Practitioner | "Testing proves the software is correct." | As Dijkstra put it: testing shows the presence of defects, never their absence. Testing reduces risk; it cannot deliver proof (Chapter 14). |
| Practitioner | "Quality can only be judged by running the program." | Some of the cheapest defect removal happens before anything runs — reviews and inspections of requirements and designs catch defects that testing misses or finds expensively (Chapter 15). |
| Practitioner | "Software engineering just makes us produce mountains of useless paperwork." | Right-sized documentation is what allows other people — reviewers, testers, maintainers, future you — to work safely. The weekend project died precisely for lack of it. |

Find the Mistake. A team lead says: "Skip the requirements workshop — the client is busy, and anyway Agile means we can change anything later for free. Also, hire three more developers this week to recover our slip." Identify three distinct myths and state the reality for each. (Model answer: the customer flexibility myth + the "general objectives suffice" myth + violation of Brooks's Law; note also the misreading of Agile, corrected fully in Chapter 17.)

### 1.11 The Role and Responsibilities of a Software Engineer

A software engineer is not "a programmer with a better title." The engineer is responsible for the systematic production of a trustworthy product across its lifecycle, of which coding is one part. Concretely, a software engineer:

- Understands the problem: talks to stakeholders, elicits and clarifies requirements, writes them down unambiguously.

- Evaluates and plans: contributes to feasibility judgments, estimates effort, identifies risks.

- Models and designs: produces analysis models and designs before and while coding; records decisions and their reasons.

- Implements: writes readable, standards-compliant, defensively sound code; reviews peers' code.

- Verifies: designs and runs tests, participates in inspections, tracks defects honestly.

- Delivers and supports: participates in deployment, writes documentation, fixes and evolves the system after release.

- Communicates and collaborates: status reporting, handovers, technical writing — software is a team sport.

- Acts ethically: protects users' safety, privacy, and data; acknowledges limits of competence; respects intellectual property (the ACM/IEEE-CS Software Engineering Code of Ethics; Chapter 18).

In larger organizations these duties distribute across specialized roles — requirements analyst, architect, developer, test engineer, project manager, DevOps engineer, technical writer. In small teams one person wears many hats — but the responsibilities do not disappear. Our weekend student implicitly held every role and silently skipped most of them; that, not his coding skill, sank the project.

### 1.12 Why Software Engineering Matters — and Its Enduring Challenges

Why it is necessary, in one consolidated list:

- Scale and complexity exceed individual intuition; process and models make big systems tractable.

- Cost of failure — money, trust, sometimes lives — demands verification instead of hope.

- Teamwork demands written specifications, designs, standards, and version control.

- Longevity: software outlives its authors; maintainability must be engineered in from day one.

- Economics: estimation, planning, and reuse keep projects affordable and predictable.

- Quality attributes (security, reliability, usability) do not emerge accidentally from coding; they must be specified, designed, and measured.

Why it stays hard. Brooks's essay No Silver Bullet (1987) names four essential difficulties of software — inherent, not removable by better tools:

- Complexity: no two parts of a large system are alike; its state space dwarfs any physical machine's.

- Conformity: software must conform to arbitrary human institutions — tax laws, university rules, legacy interfaces — which change for non-technical reasons.

- Changeability: because software can change, everyone demands it change, constantly.

- Invisibility: there is no natural visual representation of software structure; every diagram is a partial, chosen view.

Tools and methods attack accidental difficulties (syntax, builds, boilerplate) — real progress, but no single invention will make the essential difficulties vanish. Modern challenges extend the list: distribution and cloud scale, security and privacy under attack, integrating with decades-old legacy systems, delivering fast without breaking quality, and — newly — verifying AI-generated code and the software supply chain. The engineering fundamentals in this course are exactly the durable weapons against these difficulties.

## Technical Terminology

Each term follows: simple meaning → formal definition → where used → example. Terms marked (preview) are formalized in later chapters; you need only working familiarity now.

| Term | Simple meaning | Formal definition / precise statement | Context & example |
| --- | --- | --- | --- |
| Software | Programs + data + documentation | Computer programs, procedures, rules, and associated documentation and data pertaining to the operation of a computer system (IEEE vocabulary tradition) | LibMS = code + book/member database + user manual |
| Computer program | Code that performs a task | A sequence of instructions executable by a computer to perform a specified function | The student's single-file issue/return code |
| Software product | Software fit for others to use and maintain | A generalized, tested, documented, maintainable software system delivered for use beyond its author | LibMS as the college will actually operate it |
| Software process (preview) | How software is produced and evolved | A structured set of activities for developing and maintaining software, with defined order, deliverables, and controls | "Specify → design → build → test → release, with reviews" — Chapter 2 |
| Software process model (preview) | A named, simplified pattern of a process | An abstract representation of a process from a particular perspective (e.g., Waterfall, Spiral) | Chapter 3 |
| Software Engineering | Engineering applied to software | The application of a systematic, disciplined, quantifiable approach to development, operation, and maintenance of software, and the study of such approaches (IEEE) | The whole discipline of this course |
| SDLC (preview) | The life story of software, phase by phase | Software Development Life Cycle: the sequence of phases from problem definition to retirement | Chapter 2 |
| Stakeholder | Anyone who affects or is affected by the system | Any person or organization with a legitimate interest in the system or its outcomes | Librarian, students, college administration, IT support |
| Quality attribute | A "how well" property of software | A measurable property of a system indicating how well it satisfies stakeholder needs (reliability, usability, …) | "Search returns within 1 s" targets efficiency |
| Defect / failure (preview) | A flaw / a visible misbehaviour | A defect (fault/bug) is a flaw in the software; a failure is an observed departure from required behaviour when the defect executes | Wrong fine rule = defect; student overcharged = failure. Precise chain (error→fault→failure): Chapter 14 |
| Software crisis | The chronic failure pattern of early large projects | The systematic inability, with ad hoc methods, to deliver large software on time, on budget, with required quality | §1.7; NATO 1968 |
| Legacy system | Old software still doing important work | A socio-technical system that remains in use because it delivers essential business value, despite aged technology | The paper registers are "legacy"; a 15-year-old LibMS will be too (Chapter 16) |
| Generic vs bespoke | Built for a market vs built for one customer | Generic: vendor-owned specification sold to many; bespoke: customer-owned specification built to order | Office suite (generic) vs LibMS for one college (bespoke) |
| Software myth | A plausible but harmful belief | A widely held misconception about software development that leads to poor decisions | "Add people to catch up" — §1.10 |

## Working Principle

How does Software Engineering actually work? Beneath every named model you will meet later, the discipline runs on a small, universal engine. Pressman's generic process framework identifies five activities present in every software project, whatever its size or model:

- Communication — understand the problem with the customer and stakeholders before solving it. (Our student skipped this; the fine rule lived only in the college's rulebook.)

- Planning — decide tasks, order, effort, schedule, risks. ("Two counters, one semester, three developers — what fits?")

- Modeling — represent requirements and design before committing to code: sketches, diagrams, models that make the invisible visible. (A one-page data model would have exposed the single-file concurrency disaster.)

- Construction — code and test as one inseparable activity.

- Deployment — deliver to real users, gather feedback, support real operation — then iterate.

Around these run umbrella activities — tracking and control, reviews, measurement, documentation, configuration management — applied throughout, not at the end. (Chapter 2 develops this framework fully.)

The engineering mindset that animates the engine is a loop you should internalize now:

Understand precisely → decide if worth building → specify → plan → model/design → build small pieces → verify each piece → deliver → learn from real use → evolve.

Compare this with your predicted answer from the opening scenario. Before writing code, the library team should: talk to the librarian and staff about actual rules and workflows; write those rules down and get agreement; check the idea is worth its cost; sketch the data and screens; plan who builds what; and decide how they will test and hand over. Notice that none of these steps is programming — yet each one removes a cause of the first attempt's failure. That is Software Engineering in miniature.

## Diagram and Visual Explanation

### The Central Lifecycle Mental Model

This is the diagram to carry through the entire course. It expands the working-principle engine into the full lifecycle this textbook follows:

- flowchart TD

- P[Problem Identification] --> F[Feasibility Analysis]

- F --> R[Requirements Engineering]

- R --> PL[Planning and Estimation]

- PL --> AN[Software Analysis]

- AN --> D[Software Design]

- D --> IM[Implementation]

- T[Testing and Quality Assurance]

- IM --> T

- T --> DEP[Deployment and Delivery]

- DEP --> M[Maintenance and Evolution]

- F -. not viable: stop or reshape .-> X([Project reconsidered])

- T -. defects found: rework .-> IM

- M -. change requests .-> R

What it represents. The complete journey of an engineered software product, from recognizing a problem to evolving the delivered system. Each box is a kind of engineering work, not necessarily a once-only "phase."

Why it is needed. It gives you a place to hang every future topic, and it prevents the beginner's fatal simplification "software development = coding." Implementation is one box out of ten.

What each component means (one line each; later chapters expand):

- Problem identification — what pain exists, for whom? (This chapter's library story.)

- Feasibility analysis — is it technically, economically, operationally worth building? (Chapter 4.)

- Requirements engineering — elicit, analyze, specify, validate what the system must do and how well. (Chapters 5–6.)

- Planning and estimation — effort, cost, schedule, risks. (Chapters 7–8.)

- Software analysis — model the problem: data flows, entities, behaviour. (Chapter 9.)

- Software design — decide the solution's structure: architecture, modules, interfaces. (Chapters 10–11; UML in 12.)

- Implementation — turn design into reviewed, standards-compliant code under version control. (Chapter 13.)

- Testing and QA — verify the build and assure the process quality. (Chapters 14–15.)

- Deployment and delivery — release to real users safely. (Chapters 13, 17.)

- Maintenance and evolution — fix, adapt, improve over years. (Chapter 16.)

How flow moves through it. Solid arrows show the dominant flow of work products: each stage consumes the previous stage's output (the feasibility report justifies requirements work; the SRS feeds planning and analysis; the design feeds code; code feeds testing). Dashed arrows show equally real backward flows: feasibility can kill or reshape a project (the honest outcome "don't build this" is an engineering success, not a failure); testing sends defects back to implementation; maintenance sends new requirements back into requirements engineering. In iterative and Agile processes (Chapters 3, 17) the whole loop runs many times, in small slices, with stages overlapping.

What happens if a component is missing. Remove feasibility → you may build something ruinous to operate. Remove requirements → the fine-rule fiasco. Remove design → the single-file fiasco. Remove testing → failures discovered by angry users. Remove maintenance → the system dies at its first rule change. Each missing box reproduces one failure from our opening story — the diagram is that story's autopsy, generalized.

Its limitation. The picture is drawn top-to-bottom, which can seduce you into thinking real projects run strictly in sequence. They rarely do; Chapter 3 studies exactly how different process models arrange, repeat, and overlap these activities. Hold the boxes as kinds of work, not as a mandated order.

## Step-by-Step Example

### A Tiny Feature, Two Ways: "Calculate the Overdue Fine"

The hacking way (30 minutes). Write fine = days_late * 1. Ship it. (This is what sank attempt one.)

The engineering way — watch the same lifecycle in miniature:

| Step | Activity | What the engineer actually does |
| --- | --- | --- |
| 1 | Problem & communication | Asks the librarian: When does a fine start? Is there a grace period? Do holidays count? Is there a cap? What about lost books? |
| 2 | Feasibility (micro) | Confirms the college rulebook is the authority and the librarian can sign off on the interpretation |
| 3 | Requirements | Writes: "Fine = ₹1 × chargeable days beyond a 7-day grace period; holidays excluded; capped at the book's replacement price; waivers require librarian role." Librarian approves. |
| 4 | Planning (micro) | Half a day to build, half a day to test — recorded, not guessed |
| 5 | Analysis/design | Identifies inputs (issue date, return date, holiday calendar, book price, member role) and isolates the rule in one module so future rule changes touch one place |
| 6 | Construction | Implements the module with clear names and input validation |
| 7 | Testing | Boundary cases: return on day 7 (₹0) vs day 8 (₹1); return on a holiday; fine exceeding book price (cap applies); waiver by non-librarian (rejected) |
| 8 | Delivery & documentation | One paragraph in the manual; the rule and its source noted in code comments |
| 9 | Maintenance-ready | When fines rise to ₹2 next year, one constant changes and the tests re-run |

Same feature. Same language. The difference is everything around the code — and the difference is exactly what makes software survive contact with reality.

Think About It. Which of the nine steps could a clever AI coding assistant do for you, and which still require a human decision? (Hint: step 1's questions have answers only in the college's rulebook and the librarian's head.)

## Practical Software Engineering Example

### LibMS Across the Lifecycle — a Preview of the Course

Here is how the same lifecycle will be executed for real, chapter by chapter, on our running case. This table is your course map; every artifact listed will actually be produced later.

| Lifecycle stage | Key question for LibMS | Artifact produced (later chapter) |
| --- | --- | --- |
| Problem identification | Manual registers lose books, time, and trust | Problem statement (this chapter's Case Study) |
| Feasibility | Can a small team build and the college operate it affordably? | Feasibility report (Ch. 4) |
| Requirements | What exactly must LibMS do; what rules govern fines, reservations, roles? | Elicitation notes → SRS + traceability matrix (Ch. 5–6) |
| Planning & estimation | How many person-months; what schedule; what could go wrong? | WBS, estimates, Gantt/PERT, risk register (Ch. 7–8) |
| Analysis | What data flows and entities exist? | DFDs, ER model, data dictionary (Ch. 9) |
| Design | What structure keeps rules changeable and data safe? | Architecture + detailed design + UML (Ch. 10–12) |
| Implementation | How do three developers share one codebase safely? | Coding standards, Git workflow, builds (Ch. 13) |
| Testing & QA | How do we know issue/return/fine logic is right — and stays right? | Test plan, test cases, coverage analysis, QA plan (Ch. 14–15) |
| Deployment | How do we go live without losing a semester of records? | Migration + release plan (Ch. 13, 17) |
| Maintenance | How does next year's student team change the fine rule safely? | Maintenance plan (Ch. 16) |

Notice the through-line: every artifact exists to prevent a specific failure from the opening story. That is the course in one sentence.

## Numerical Example

Chapter 1 is conceptual, but two classic quantitative ideas belong here. Both are rules of thumb for building intuition — not estimation formulas (formal estimation is Chapter 7).

### Worked Example 1 — Brooks's Rule of Thumb: Program → Product → System Product

Concept and purpose. Brooks (The Mythical Man-Month, 1975) observed that making a program usable by others costs far more than making it run for yourself. His heuristic: productizing multiplies effort by about 3; systemizing (integrating with other components through defined interfaces) multiplies by about 3; a full programming systems product therefore costs about 9× the original program.

Variables. Let  = effort to build the working program (author-only). Then:

Assumptions. The multipliers are empirical approximations from 1960s–70s projects; they express orders of magnitude, not precise constants. Modern reuse and tooling shift them, but the gap remains real.

Substitution. The student's weekend program took 3 person-weeks ().

- Product (generalized, tested, documented, maintainable):  person-weeks.

- Integrated system product (multi-counter concurrency, database, backups, interfaces to the college's member records):  person-weeks.

Interpretation. A team of 3 working for one semester (~9 working weeks each ≈ 27 person-weeks) is exactly the right order of magnitude for what the weekend demo pretended was nearly finished. The demo showed 1/9 of the work and hid the other 8/9. This single calculation explains most "the prototype is basically done!" disasters.

Limits. Never quote 9× as a law or use it in place of a real estimate; it is a sanity check against demo-driven overconfidence.

### Worked Example 2 — Why Defects Get Expensive Later (Illustrative Figures)

Concept. A defect injected early (say, a misunderstood fine rule) but discovered late costs more to fix, because design, code, tests, documentation, and live data may all need repair. Boehm's early empirical work established this escalation trend; the exact multipliers vary by project. The numbers below are hypothetical teaching figures, not measured constants.

Assume (explicitly illustrative) average cost to fix one requirements defect found in:

| Found during | Cost per defect (assumed) |
| --- | --- |
| Requirements review | ₹2,500 |
| Design review | ₹5,000 |
| Coding/unit test | ₹10,000 |
| System test | ₹20,000 |
| After release (data repair, reissue, support) | ₹25,000 |

Calculation. Suppose 4 rule-misunderstanding defects exist. Caught in requirements review: . Caught after release: , plus unpriced damage — student protests, staff abandoning the system.

Interpretation. The ₹90,000 difference buys a lot of review meetings. This is the economic argument for requirements engineering (Ch. 5–6) and early reviews (Ch. 15) — and the quantitative rebuttal to "details can wait until coding."

## Comparison

### Software Engineering vs Computer Programming vs Computer Science

| Dimension | Computer Science | Software Engineering | Computer Programming |
| --- | --- | --- | --- |
| Core question | What is computable, and how efficiently? (theory) | How do we build and evolve dependable systems economically, at scale, in teams? | How do I make the machine perform this task? |
| Nature | Scientific/mathematical foundations | Engineering discipline applying those foundations under real constraints | Craft/skill; one activity within SE |
| Typical output | Theorems, algorithms, proofs, models | A maintained product + its specifications, plans, designs, tests | Working code for a specified task |
| Scale of concern | Any; often abstract | Teams, years, budgets, users, risk | Lines to modules; one developer's scope |
| Success criterion | Correctness/complexity proven | Fitness for use over the lifecycle, within cost/schedule | Program runs correctly on intended cases |
| Example question | "Is this sorting algorithm optimal?" | "Can 3 developers deliver a reliable LibMS in a semester, and who maintains it next year?" | "How do I compute this fine in Python?" |
| Analogy | Physics | Civil engineering | Bricklaying |

Similarities and overlap: all three involve computation and code; a good software engineer uses CS results and programs well. The exam-critical distinction: programming is a subset activity; CS is the foundational science; SE is the discipline of lifecycle production under constraints. Confusing SE with programming is the single most common beginner error — our opening story is its case study.

(Program vs product was compared in §1.2; product vs service in §1.4; process vs product in §1.5. You now hold all four foundational distinctions.)

## Advantages and Limitations

Advantages of the engineering approach:

- Predictability: estimates, plans, and tracking replace hope (Ch. 7–8).

- Quality by construction: requirements agreement, design discipline, and layered verification prevent whole classes of failure.

- Team scalability: written artifacts let many people — including future strangers — work safely on one system.

- Economic control: early defect removal, reuse, and maintainability reduce total lifecycle cost.

- Accountability and safety: traceable decisions, standards, and ethics protect users and organizations.

Limitations and honest costs:

- Overhead is real. For a throwaway 30-line script, full process is waste; engineering effort must be right-sized to scale, lifespan, and risk. (Judging this is itself an engineering skill — Ch. 3–4.)

- No silver bullet. Process and tools reduce accidental difficulty; essential complexity remains (§1.12).

- Process ≠ guarantee. Documents and ceremonies without genuine quality focus become theatre (§1.8).

- Estimates remain estimates. Quantifiable does not mean certain; uncertainty is managed, not abolished (Ch. 7–8).

- Judgment over dogma. No model, standard, or attribute list is universally superior; context decides (a theme from Chapter 3 onward).

## Common Beginner Mistakes

- "Software Engineering is advanced programming." No — it is the discipline surrounding programming: requirements, planning, design, verification, maintenance, teamwork. Reread §1.5 and the Comparison if this still feels odd.

- "Writing code is most of the work." Code is one of ten lifecycle boxes; on long-lived systems, most lifetime effort comes after first delivery.

- "Software doesn't wear out, so it can't degrade." It deteriorates through change (§1.3b). Maintenance engineering exists because of this curve.

- "If the demo works, the project is nearly done." Brooks's 9× (Numerical Example 1) says the demo may be ~1/9 of the work.

- "More developers = faster recovery." Brooks's Law says the opposite on a late project (§1.10).

- "Testing will prove it's correct." Testing shows presence, not absence, of defects (Dijkstra). Verification is broader than testing (Ch. 14–15).

- "Documentation is bureaucracy." The weekend project died with zero documentation and one departing author. Documentation is how software survives people.

- "Requirements can change anytime for free." Change cost escalates with project maturity (Numerical Example 2). Flexibility is engineered, not free.

- "Quality means features work." Quality includes reliability, usability, security, maintainability — the attributes users feel and teams live with (§1.9).

- "SE only matters at big companies." A three-person college project failed for pure SE reasons. Scale changes the amount of process, not its necessity.

## Academic Perspective

This section highlights examination priorities; it does not replace the lesson above.

Definitions to reproduce verbatim: the two-part IEEE definition of Software Engineering (§1.5); Bauer's 1968 definition (attribute it correctly); software as programs + data structures + documentation (§1.1). Examiners frequently ask "Define software engineering. Explain the terms systematic, disciplined, quantifiable." — practice the unpacking.

High-frequency long-answer topics: the software crisis (symptoms, causes, consequences — structure your answer exactly that way); software characteristics with the failure-rate curves (draw all three: hardware bathtub, idealized software, actual software with change spikes); the layered technology diagram (draw bottom-up: quality focus, process, methods, tools — and explain why tools alone fail); program vs product; SE vs CS vs programming; software myths with realities; attributes of good software.

Distinctions examiners love: software vs program vs product; process vs product; crisis causes vs symptoms (do not mix the lists); wear-out vs deterioration; internal vs external quality.

Terminology variance across textbooks (be accurate, not confused): Sommerville lists four essential attributes (maintainability, dependability & security, efficiency, acceptability); Pressman and older ISO/IEC 9126-style lists enumerate more; the current standardized product-quality model is ISO/IEC 25010 (Chapter 15). All are compatible — say which framework you are using in an answer. Similarly, IEEE Std 610.12-1990 (the classic definition source) has been superseded by ISO/IEC/IEEE 24765; citing either is acceptable if identified.

Presentation advice: for 10–15-mark questions, open with the formal definition, give a labelled diagram, explain it, add one concrete example (LibMS or a named historical failure), and close with a limitation. Historical names (NATO 1968 Garmisch; Brooks; Dijkstra; Therac-25; Ariane 5) earn credibility when used accurately and briefly.

## Practical Application

Exercise (Apply). Choose a real application you use daily (college attendance portal, messaging app, food-delivery app). In one page:

- Classify it on all three axes of §1.4 (domain, generic/bespoke, product/service).

- Name its top three quality attributes and justify each with a concrete user consequence if that attribute fails.

- Describe one plausible engineering (not syntax) failure that could occur if it were built "the weekend-program way," and map it to a lifecycle box that would have prevented it.

### Laboratory Exercise 1 — Studying a Real Software Product

- Objective: Experience the program/product distinction and quality-attribute vocabulary on real software.

- Background theory: §1.1–1.4, §1.9.

- Required tools: Any installed application you use; a word processor. No coding.

- Requirements: Access to the app's help/about pages, update history, and settings.

- Procedure: (1) Use the app for one real task; note behaviours. (2) Inspect its documentation, permissions, update mechanism, error messages. (3) Attempt one invalid input and record how it is handled. (4) Complete the analysis sheet below.

- Practical task / expected output: A two-page Product Analysis Sheet: classification (3 axes); evidence of productization (docs, error handling, updates, settings); five quality attributes with observed evidence; one paragraph "what a program-only version would lack."

- Sample reference output (excerpt, messaging app): Domain: application + mobile + web; generic product delivered partly as a service. Productization evidence: in-app help, graceful offline mode, automatic updates, input validation on phone-number entry. Attributes: usability (setup < 2 min), reliability (message retry on reconnect), security (permission prompts), portability (Android/iOS), maintainability evidence (frequent staged updates).

- Viva questions: Why is documentation part of software? Which attribute would you sacrifice first for a banking app — and why is that a trade-off? Is this app a product, a service, or both? What is one myth this app's update history disproves?

- Assessment criteria (10): classification correctness (3), evidence-based attribute analysis (4), program-vs-product reasoning (2), clarity (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define software in its complete (three-component) sense.

- State the IEEE definition of software engineering.

- Where and when was the term "software engineering" popularized?

- Does software wear out? What actually happens to it over time?

- What is Brooks's Law?

- Give one example each of embedded software and enterprise software.

### Short Answer (4–5 marks)

- Distinguish a program from a software product, with four points.

- Explain "systematic, disciplined, quantifiable" in the IEEE definition.

- Why is software said to deteriorate rather than wear out? Sketch the curve.

- Differentiate generic and bespoke software products, with examples.

- Refute any two practitioner myths with reasoning.

### Long Answer (10–15 marks)

- What was the software crisis? Explain its symptoms, causes (product-side and process-side), and consequences, citing two classic failures and their lessons.

- Describe Software Engineering as a layered technology. Draw and explain the layer diagram, and explain why "buying tools" cannot replace the lower layers.

- Compare Software Engineering, Computer Programming, and Computer Science across at least six dimensions. Why is "SE = programming" a misconception? Illustrate with a failure scenario.

- What are the characteristics of good software? Explain Sommerville's four essential attributes and illustrate each on a Library Management System.

### Comparison Questions

- Wear-out (hardware) vs deterioration (software).

- Software product vs software service — engineering responsibilities, not just pricing.

- Internal vs external quality, with one example of each.

### Application-Based Questions

- A startup says: "Our demo works; we'll ship next week and add tests later." Using Brooks's rule of thumb and the cost-of-change idea, write a half-page memo advising them.

- A hospital wants software controlling an infusion pump. Which three quality attributes dominate, and which historical failure from §1.7 is the warning? Justify.

- Your college will hand LibMS to a new student team every year. Which attribute becomes existential, and name two concrete practices that protect it.

### MCQs (with answers and explanations)

- Software consists of: (a) programs only (b) programs + data structures + documentation (c) hardware + programs (d) documentation only.

- The term "software engineering" was popularized at: (a) IEEE 1990 (b) NATO conference, 1968 (c) Agile Manifesto, 2001 (d) OMG, 1997.

- Software failure rates over time, in reality: (a) follow a bathtub curve (b) stay perfectly flat (c) spike after changes and trend upward (d) fall steadily to zero.

- The bedrock layer of SE's layered technology is: (a) tools (b) methods (c) process (d) quality focus.

- "Adding manpower to a late software project makes it later" is: (a) Dijkstra's law (b) Brooks's Law (c) Bauer's principle (d) the No Silver Bullet thesis.

- Which is NOT one of Brooks's essential difficulties? (a) complexity (b) invisibility (c) conformity (d) compilation speed.

- Testing can prove: (a) absence of defects (b) presence of defects (c) total correctness (d) fitness for every use.

- A washing-machine controller is best classified as: (a) system software (b) embedded software (c) enterprise software (d) generic bespoke software.

Answer key: 1-b (§1.1 definition). 2-b (Garmisch-Partenkirchen). 3-c (§1.3b actual curve). 4-d (§1.8). 5-b (§1.10). 6-d — compilation is an accidental difficulty tools can fix (§1.12). 7-b — Dijkstra; presence, never absence. 8-b — software inside a product controlling it (§1.4).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- "Software Engineering is a layered technology." Justify with a neat diagram. (10)

- Explain the software crisis and how Software Engineering emerged as its response. (10)

- Differentiate: (i) program vs product (ii) SE vs programming (iii) wear-out vs deterioration. (3×4)

- Write short notes: software myths; characteristics of good software. (2×5)

## Numerical Exercises

Exercise 1. A working prototype took 4 person-weeks. Using Brooks's rule of thumb, estimate effort for (a) a productized version, (b) a full integrated systems product. State the rule's limitation in one sentence.

- Hint 1 (concept): Productizing and systemizing each multiply effort.

- Hint 2 (method): Use ×3 and ×9 on the base effort.

- Hint 3 (step): ; then .

- Final solution: (a) 12 person-weeks; (b) 36 person-weeks. Limitation: heuristic orders of magnitude from 1975, not a substitute for a real estimate (Ch. 7).

Exercise 2. Using the explicitly hypothetical costs of Worked Example 2, a team can catch 6 requirement defects in review (₹2,500 each) or in system test (₹20,000 each). Compute both totals and the saving. What non-monetary cost is still ignored?

- Hint 1: This is the cost-of-change escalation idea.

- Hint 2: Total = count × per-defect cost, per stage.

- Hint 3:  vs .

- Final solution: ₹15,000 vs ₹1,20,000; saving ₹1,05,000. Ignored: schedule damage and lost user trust. Numbers are illustrative assumptions, not universal constants.

Exercise 3. LibMS costs ₹10 lakh to build and averages ₹1.5 lakh/year to maintain for 8 years. Compute total lifecycle cost and maintenance's share. What myth does the result refute?

- Hint 1: Lifecycle = build + all maintenance.

- Hint 2: Maintenance total = 8 × 1.5.

- Hint 3: Share = maintenance ÷ (build + maintenance).

- Final solution: Maintenance ₹12 lakh; total ₹22 lakh; share ≈ 54.5%. Refutes "once it runs, we're done" — consistent with the commonly cited 60–80% range for long-lived systems (our 8-year example is conservative).

## Diagram-Based Exercises

- Design This: Draw the layered technology diagram from memory, bottom-up, and write one sentence per layer explaining what fails if that layer is missing.

- Interpret: In the actual-software failure curve, what event does each spike correspond to, and why does the baseline rise? What two modern practices try to flatten it?

- Find the Mistake: A classmate draws the lifecycle as: Implementation → Design → Requirements → Testing → Feasibility → Deployment. Correct the ordering, and add the two most important feedback arrows with labels explaining what travels along them.

- Design This: Sketch all three failure-rate curves side by side with labelled axes, marking on the software-actual curve where "fine rule changed" and "OS upgraded" would sit.

## Case Study

### LibMS — Chapter 1 Installment: The Project Charter Sketch

We now formally open the running case study. Everything here will be revisited and refined in later chapters — this is the problem-identification artifact of the lifecycle.

Problem statement. The college library's manual system cannot reliably track issues/returns/fines for 15,000 books and 4,000 members; records are lost, searches are slow, overdue tracking is impractical, and a prior unengineered software attempt failed and destroyed trust.

Stakeholders (first pass):

| Stakeholder | Interest |
| --- | --- |
| Librarian | Authoritative rules (fines, reservations); accurate records; override/waiver authority |
| Counter staff | Fast issue/return under queue pressure; minimal training |
| Students & faculty (members) | Search the catalogue; see their loans/dues; reserve books |
| College administration | Affordable build and operation; accountability for assets |
| IT support / future student teams | Installable, documented, maintainable system |

Success criteria (draft, to be made precise in the SRS): catalogue search ≈ 1 s; a routine issue transaction < 30 s; correct fines per rulebook; safe concurrent use at 2+ counters; recoverable data (backups); a new student team able to make a rule change safely within a week of handover.

Top three quality priorities, with justification: (1) Dependability of records — the first attempt died from silent data loss; (2) Usability — non-technical staff under queue pressure will abandon a confusing tool; (3) Maintainability — developers change every year; the system must survive its authors. Efficiency matters but is subordinate: a slightly slower system that never loses a record beats a fast one that does.

Deliberately undecided yet: architecture, database, language, process model. Deciding these now would repeat the original sin — solution before understanding. They arrive in their proper chapters.

Improve the Design. The charter has no mention of security. Given student personal data and fine waivers, propose one security-related success criterion, and argue where it should rank among the top three priorities. (There is no single right answer — the reasoning is the exercise.)

## Interview Questions

- "Difference between software engineering and programming?" — Programming is one activity; SE is the systematic, disciplined, quantifiable approach to the whole lifecycle (requirements → maintenance), per IEEE. Give the doghouse/skyscraper analogy.

- "Software doesn't wear out — so why does it fail more over time?" — Change-induced deterioration: each modification can inject defects and erode structure; sketch the spiking curve.

- "What was the software crisis?" — 1960s chronic over-budget/late/unreliable large projects; named around NATO 1968; causes split product-inherent vs process failures; SE emerged as the response.

- "Program vs product?" — Generalization, testing, documentation, maintainability; Brooks's ~3×/9× heuristic shows the hidden effort.

- "What is Brooks's Law and why does it happen?" — Adding people to a late project makes it later: ramp-up consumes existing staff time; communication overhead grows combinatorially.

- "Which quality attributes matter most for a banking app vs a mobile game?" — Banking: security, dependability, correctness/auditability; game: usability/engagement, performance, portability. The point: attributes are prioritized by context, not universally ranked.

## Self-Check

Answer without looking back. If any answer is shaky, revisit the noted section.

- Can you state the IEEE definition and explain all three adjectives? (§1.5)

- Can you give three components of software and defend why documentation counts? (§1.1)

- Can you draw and explain all three failure-rate curves? (§1.3)

- Can you separate crisis symptoms from causes, and causes into product-side vs process-side? (§1.7)

- Can you draw the layered technology bottom-up and say what breaks if each layer is missing? (§1.8)

- Can you refute three myths with reasoning, not slogans? (§1.10)

- Can you classify LibMS on all three axes and defend its top-three quality priorities? (§1.4, Case Study)

- Can you sketch the ten-box lifecycle with its two key feedback arrows? (Diagram section)

## Connection With Previous and Next Chapters

There is no previous chapter — this is the foundation. You now know what software is, why it resists ad hoc construction, and what the engineering response covers. The immediate open question is the process layer of the stack: what exactly is a software process, and how do the ten kinds of work organize into phases? That is Chapter 2 — Software Processes and the Software Development Life Cycle — where the generic framework activities introduced in this chapter's Working Principle become a formal model, and the outputs of each phase become the inputs of the next.

## Learning Objectives (recorded)

- Define software precisely, and explain why software is more than just programs.
- Distinguish a program from a software product, and explain why the difference matters commercially and technically.
- Describe the characteristics of software that make it different from physical products (it does not wear out, yet it deteriorates).
- Classify software into application domains and types, including products versus services.
- State the formal definition of Software Engineering (IEEE) and explain each word of it.
- Narrate the history and evolution of Software Engineering, including the software crisis, its causes, symptoms, and consequences.
- Explain why programming alone is insufficient for building real-world systems, and compare Software Engineering with Computer Programming and Computer Science.
- List the characteristics of good software and the major quality attributes.
- Identify and refute common software myths.
- Describe the roles and responsibilities of a software engineer, and the central lifecycle mental model that the rest of this course will follow.

## Key Takeaways (recorded)

- Software is programs plus data structures plus documentation — an invisible, infinitely copyable, endlessly changeable engineered artifact. Because it is developed rather than manufactured, all its cost and quality live in engineering; because it does not wear out but deteriorates through change, maintenance is a first-class concern. The 1960s software crisis — chronic budget, schedule, and quality failure of large projects — exposed that programming skill alone cannot handle scale, teamwork, longevity, and cost of failure. Software Engineering emerged (NATO 1968) as the response: the systematic, disciplined, quantifiable approach to software's entire life (IEEE), built as a layered technology on a quality focus, with process, methods, and tools above it. Good software is maintainable, dependable and secure, efficient, and acceptable — attributes that must be engineered deliberately and traded off consciously. Myths (add people to catch up; change is free; testing proves correctness; coding is the job) are the crisis's surviving folklore; recognizing them is a professional skill. The software engineer's job spans the whole lifecycle, which from now on you will visualize as: problem → feasibility → requirements → planning → analysis → design → implementation → testing/QA → deployment → maintenance, with iteration and feedback throughout. Our LibMS case study is now open, with its problem, stakeholders, and quality priorities on record.
- Software = programs + data + documentation; code alone is not software.
- A program runs for its author; a product is generalized, tested, documented, and maintainable — expect several times the effort (Brooks ~3×/9×).
- Software is engineered, not manufactured; it does not wear out, but it deteriorates through change.
- The software crisis was caused by product-inherent difficulty and process failure; SE is the systematic response (NATO 1968; IEEE definition).
- SE is layered: quality focus → process → methods → tools. Tools cannot fix missing lower layers.
- Good software: maintainability, dependability & security, efficiency, acceptability — prioritized by context, always with trade-offs.
- SE ≠ programming ≠ computer science: discipline vs activity vs foundational science.
- Defects found later cost more; early reviews and precise requirements are economic weapons.
- Myths are failure patterns in disguise — Brooks's Law, "change is free," "testing proves correctness," "once it runs we're done."

## Self-Assessment (recorded)

- 1 What Is Software?
- 2 Programs vs Software Products
- 3 Characteristics of Software
- 4 Software Applications, Types, Products and Services
- 5 What Is Software Engineering?
- 6 Evolution of Software Engineering: A Brief History
- 7 The Software Crisis
- 8 Software Engineering as a Discipline: The Layered Technology
- 9 Characteristics of Good Software
- 10 Software Myths

