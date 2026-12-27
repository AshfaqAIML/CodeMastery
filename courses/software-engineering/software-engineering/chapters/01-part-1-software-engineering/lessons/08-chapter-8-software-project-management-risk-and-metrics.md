---
lesson_id: SOFTWARE-ENGINEERING-CH01-L08
title: "Chapter 8 — Software Project Management, Risk and Metrics"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 41
order: 8
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-8-software-project-management-risk-and-metrics"
---

**Summary.** Chapter 8 — Software Project Management, Risk and Metrics
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Describe software project management activities and organize team structures, roles, coordination, and communication.
- Run monitoring, control, and tracking of schedule and cost, including Earned Value Management (EVM) (PV/EV/AC, SV/CV, SPI/CPI, EAC).
- Define software risk, distinguish it from an issue, and run the risk management process: identification, classification, analysis, prioritization, response planning, monitoring.
- Compute risk exposure (RE = P × I), build a probability/impact matrix and a risk register, and evaluate mitigation leverage.
- Apply software measurement fundamentals (GQM) and classify product, process, and project metrics.
- Compute and interpret productivity, defect density, and defect removal efficiency (DRE), and use metrics for management decisions without weaponizing them.

---

# Chapter 8 — Software Project Management, Risk and Metrics

Continuity note: Chapter 7 produced a baseline plan and logged two honest risks — an effort-estimation spread (6 vs 7.6 PM) and a schedule with only ~32% probability of hitting 10 weeks — each with a trigger. A plan and a risk list, however, do not manage themselves. This chapter builds the machinery that runs the project: the team and its communication, the monitoring and control loop (including earned value), the risk process that turns logged risks into owned, mitigated, monitored items, and the metrics that tell a manager whether the project is actually healthy — not merely "green."

## Why This Chapter Matters

Chapter 1's crisis was as much a management failure as a technical one: projects overran because nobody could see drift early, risks were nobody's job, and "progress" was a feeling. This chapter supplies the instruments and the control loop. A project manager who cannot read SPI/CPI, who lists risks without owners, or who rewards lines-of-code written is flying blind — and the team pays for it in overtime, defects, and lost trust. The metrics and risk machinery here are what make the Chapter 7 plan manageable rather than merely written.

## Prerequisites

Chapter 7: baseline plan, budget (₹4.0 lakh estimate, ₹4.4 lakh with contingency, ₹4.5 lakh ceiling), critical path, PERT probability, the two logged risks and the M4 trigger. Chapter 6: requirements volatility, change control. Chapter 4: assumptions-as-risks, contingency. Chapter 1: Brooks's Law, defect-cost economics. Arithmetic, ratios, percentages.

## Start With a Real-World Problem

### The Green Dashboard, the Sinking Project

Every Friday, a project manager reports status: green, on track, ~90% done. The dashboard is a sea of green. In week 9, the project is suddenly three weeks late and ₹50,000 over budget, and everyone is shocked. What happened?

- "Progress" was percent-complete by feeling. The last 10% contained half the work (Chapter 7's 90% syndrome), so "90% done" persisted for a month.

- The risk list existed — it was written in week 1 and never touched again. The concurrency risk had no owner, no trigger, no mitigation. It materialized in week 8 as data loss.

- Nobody measured earned value. Money was being spent (actual cost) faster than work was being completed (earned value), but the dashboard showed only "budget remaining," which looks fine right up until it isn't.

- The one metric everyone tracked — lines of code written — rewarded bloat and told nobody anything about correctness or schedule.

Now the contrast: a second team, at week 4, computes SPI = 0.8 and CPI = 0.9, sees the drift immediately, fires a pre-agreed trigger, trims one feature through change control, and assigns an owner to the concurrency risk with a week-5 proof. They finish slightly smaller, on time, with data intact.

Identify the Problem. Classify each failure: tracking method, risk ownership, cost-vs-progress measurement, metric choice. None is a coding failure. Which single instrument would have exposed the drift at week 4 instead of week 9?

Predict. LibMS at week 5 has spent 45% of its budget but completed 40% of its work, against a plan of 50%. Is it ahead or behind? Over or under budget? Compute before reading §8.5.

## Intuition

### Instruments, Weather Radar, and the Pilot

A pilot does not fly by looking out the window. In fog, the window lies. The pilot flies by instruments — altitude, airspeed, fuel, vertical speed — and by weather radar, which shows storms before the plane reaches them, allowing a course change while it is still cheap.

- Metrics are the instruments. They convert "feels fine" into altitude and fuel: SPI/CPI for schedule and cost, defect density for quality, risk exposure for threat level.

- Risk management is the weather radar. It identifies storms (risks) while they are still uncertain, assigns someone to watch each one, and prepares a course change (mitigation/contingency) before impact.

- Monitoring is reading the instruments; control is moving the yoke. Reading alone does nothing; the control loop closes only when a deviation triggers a corrective action.

And a crucial distinction: a risk is a storm you can still avoid (uncertain, future); an issue is the storm you are already in (happened, now). The green-dashboard team treated risks as a list to file; the second team treated them as weather to navigate. That difference is the whole chapter.

## Core Concept

### 8.1 Software Project Management Activities

Definition. Software project management is the application of knowledge, skills, tools, and techniques to project activities to meet requirements within scope, time, cost, and quality constraints. Its activity groups:

| Activity group | What it does | Where covered |
| --- | --- | --- |
| Planning | Scope, WBS, estimates, schedule, budget | Chapter 7 |
| Organizing & staffing | Team structure, roles, responsibilities | §8.2 |
| Leading & communicating | Coordination, motivation, information flow | §8.3 |
| Monitoring & controlling | Track, compare, correct, re-baseline | §8.4–8.5 |
| Risk management | Identify, analyze, respond, monitor | §8.6–8.10 |
| Measurement & reporting | Metrics, dashboards, status | §8.11–8.12 |
| Closure | Acceptance, handover, lessons learned | Chapter 18 |

Management vs engineering: engineering builds the product right; management ensures the right work happens, in order, with the right people, at the right cost, with risks handled. The project manager owns the plan, the team, the stakeholders, and the control loop; the engineers own the technical solution. In a 3-student team these hats overlap — but the responsibilities do not disappear (Chapter 1's lesson).

### 8.2 Project Organization and Team Structures

Three classical structures (Pressman), chosen by problem characteristics:

| Structure | Communication | Decision-making | Best fit | Main risk |
| --- | --- | --- | --- | --- |
| Controlled Centralized (CC) / chief-programmer | Vertical, leader-centric | Leader decides | Simple, well-defined problems; speed needed | Leader bottleneck; single point of failure |
| Democratic Decentralized (DD) / egoless | Horizontal, peer-to-peer | Consensus | Hard, novel problems; innovation | Slower; needs maturity; groupthink |
| Controlled Decentralized (CD) | Horizontal within groups, vertical across | Leader + sub-team leads | Medium/large projects; balance | Coordination overhead across groups |

Team size and communication cost. The number of pairwise communication paths is:

- paths = n(n - 1) / 2

- n=3 -> 3 ;  n=6 -> 15 ;  n=10 -> 45 ;  n=15 -> 105

Paths grow quadratically with headcount — the mathematical root of Brooks's Law: adding people adds coordination cost faster than productive capacity. This is why "add developers to catch up" fails on a late project.

Roles (large teams specialize; small teams merge): project manager, tech lead/architect, developer, tester/QA, business analyst, DevOps/release, technical writer. A RACI matrix clarifies who is Responsible, Accountable, Consulted, Informed per task:

| Task | PM | Tech lead | Developer | Tester | Librarian |
| --- | --- | --- | --- | --- | --- |
| SRS baseline | A | R | C | C | C/approve |
| Design | C | A/R | R | C | C |
| Code module | I | A | R | C | I |
| System test | A | C | C | R | C |
| Acceptance | A | C | I | R | approve |

LibMS team: 3 co-located students → a democratic/egoless structure with a rotating coordinator; faculty coordinator as mentor; IT cell for operations; librarian as customer. Modern cross-functional agile squads are the contemporary evolution (Chapter 17).

### 8.3 Coordination and Communication

Coordination happens through mutual adjustment (informal talk), direct supervision (one person directs), and standardization (of work processes, outputs, or skills — standards, templates, interfaces). Small co-located teams lean on mutual adjustment; large/distributed teams need standardization and explicit interfaces.

A communication plan states: what information, to whom, how often, in what form, by whom. LibMS: Friday 15-minute librarian checkpoint (customer feedback); daily 10-minute team standup (coordination); weekly written status to sponsor (metrics + risks + decisions); a shared repository and issue tracker (async record). Barriers: jargon, status-filtering (good news up, bad news hidden), time zones, tool fragmentation. The antidote is a culture where bad news travels fast and is rewarded, not punished — the green-dashboard failure is a communication failure as much as a measurement one.

### 8.4 Monitoring, Control, Tracking, and Reporting

Monitoring = collecting actuals and comparing to the baseline. Control = analyzing deviations and taking corrective action (and re-baselining through change control when needed). Tracking covers four dimensions:

| Dimension | Track | Instrument |
| --- | --- | --- |
| Schedule | Milestone completion, critical-path slip | Milestone trend, SPI, Gantt vs actual |
| Cost | Effort hours, spend vs budget | CPI, effort burn, EVM |
| Scope | Approved changes, volatility | CR log, requirements volatility (Ch. 6) |
| Quality | Defects found/escaped, review coverage | Defect density, DRE, review logs |

The 90% trap: percent-complete by feeling is unreliable. Prefer deliverable-based tracking (a work package is done when its deliverable passes its exit criterion — Chapter 2) and milestone-based tracking. Status reporting should be honest and forward-looking: status, accomplishments, next steps, risks/issues, decisions needed — not a green light. Control loop: measure → compare → analyze → act → re-measure.

### 8.5 Earned Value Management (EVM)

EVM integrates scope, schedule, and cost into three numbers at a status date:

- PV (Planned Value)  = budgeted cost of work SCHEDULED to be done by now

- EV (Earned Value)   = budgeted cost of work ACTUALLY completed by now

- AC (Actual Cost)    = actual cost spent for that work

- BAC (Budget at Completion) = total work budget

- Schedule Variance  SV = EV - PV   (negative = behind schedule)

- Cost Variance      CV = EV - AC   (negative = over budget)

- Schedule Perf. Index  SPI = EV / PV   (<1 behind; >1 ahead)

- Cost Perf. Index      CPI = EV / AC   (<1 over budget; >1 under)

- Estimate at Completion  EAC = BAC / CPI   (typical: current CPI continues)

- alternatives: EAC = AC + (BAC - EV)            [remaining at planned rate]

- EAC = AC + (BAC - EV)/(CPI x SPI) [both factors]

- Variance at Completion  VAC = BAC - EAC   (negative = forecast overrun)

- Estimate to Complete    ETC = EAC - AC

Why EVM beats "budget remaining": it separates work completed (EV) from money spent (AC) and work planned (PV). You can spend 45% of the budget while earning only 40% of the value — over budget and behind — which "budget remaining" hides. The full LibMS computation is in Numerical Example 1.

### 8.6 Software Risk: Fundamentals and Process

Definition. A software risk is an uncertain event or condition that, if it occurs, has a negative (threat) or positive (opportunity) effect on project objectives. Management focuses on threats. Risk vs issue: a risk is uncertain and future (probability < 1); an issue is a risk that has materialized (probability = 1, now). "The ERP export might be incompatible" is a risk; "the export is incompatible" is an issue.

Risk exposure quantifies a threat:

- Risk Exposure  RE = Probability (P) x Impact (I)

- P in [0,1]; I in money (Rs) or a severity score; RE in the same units as I.

The risk management process (continuous, not one-shot):

- identify -> analyze (P, I, RE) -> prioritize -> plan responses -> monitor

- ^_______________________________________________________________|

A risk management plan defines how this runs: categories, scales, roles, cadence, thresholds, reserve policy. Known / known-unknown / unknowable: some risks are identifiable (known-unknowns, managed via contingency); some are unknowable (managed via management reserve and resilience). Boehm's principle: risk management is continuous and forward-looking, not a week-1 document.

### 8.7 Risk Identification and Classification

Techniques: brainstorming; checklists (from past projects); assumption analysis (Chapter 4/5's assumptions are risks in disguise — the richest source); interviews; lessons learned; a risk breakdown structure; examining the WBS/estimates/schedule for weak points.

Classification (four categories):

| Category | Examples | LibMS instance |
| --- | --- | --- |
| Technical | Design/implementation/interface/verification difficulty; technology maturity | Concurrency/data-integrity defect |
| Project | Schedule, staffing, resources, estimation, customer availability | Effort underestimation; student leaves; librarian unavailable |
| Business | Market, strategy, management support, budget commitment | Campus ERP replaces library module; funding cut |
| Operational | User adoption, workflow fit, support, environment | Staff reject system under queue pressure; power/network failure |

Identify continuously: new risks emerge each week; the register is living.

### 8.8 Risk Analysis: Probability, Impact, Exposure, Prioritization

Qualitative analysis rates P and I on scales (e.g., Low/Med/High) and places risks on a probability/impact matrix to triage:

- Impact ->   Low         Medium        High

- Probability

- High                  Medium      High          Critical

- Medium                Low         Medium        High

- Low                   Low         Low           Medium

Quantitative analysis computes monetary RE = P × I (expected monetary value), enabling ranking and reserve sizing. Prioritization: sort by RE (or matrix level) → a top-10 risk list gets owners and active management; the rest are watched. The LibMS register (Numerical Example 2) ranks R2 (data loss, ₹60,000) > R1 (effort, ₹48,000) > R6 (creep, ₹36,000) > R3 (₹30,000) > R4 = R5 (₹12,000).

Reserve sizing: total RE is the expected loss of the risk portfolio — used to size contingency reserve (known-unknowns, PM-managed) and management reserve (unknown-unknowns, sponsor-managed). It is not a prediction that all risks occur; it is an actuarial expectation.

### 8.9 Risk Responses and Planning

Four threat strategies:

| Strategy | Meaning | LibMS example |
| --- | --- | --- |
| Avoid | Change the plan to eliminate the threat | Drop a risky unproven technology |
| Mitigate | Reduce probability and/or impact | Early week-5 concurrency proof + backup/restore drill |
| Transfer | Shift impact to a third party | Buy insurance; outsource a risky component with warranty |
| Accept | Acknowledge; active (contingency) or passive | Accept low-RE risks; hold reserve |

Each risk gets an owner, a trigger (the signal that activates the response), a response action, a contingency/fallback plan, and a residual risk (what remains after mitigation). Mitigation leverage evaluates whether a response is worth it:

- Risk Reduction Leverage = (RE_before - RE_after) / cost_of_mitigation

- Leverage > 1 -> the mitigation pays for itself in expected-loss reduction.

### 8.10 Risk Monitoring and the Risk Register

Monitoring: review the register on a cadence (weekly); watch triggers; re-assess P/I as the project evolves; track risk exposure trend (a "risk burndown"); identify new risks; escalate to issue management when a risk materializes.

The risk register is the central artifact:

| ID | Risk | Cat | P | I (₹) | RE (₹) | Owner | Trigger | Response | Residual RE | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Effort underestimated (6→7.6 PM) | Project | 0.6 | 80,000 | 48,000 | PM | Week-4 burn > plan | Calibrate after inc-1; scope-trim trigger | 28,000 | Active |
| R2 | Concurrency/data-loss defect | Technical | 0.3 | 200,000 | 60,000 | Tech lead | Week-5 proof fails | Early proof + daily backup + restore drill | 16,000 | Mitigating |
| R3 | Key student leaves | Project | 0.25 | 120,000 | 30,000 | Coordinator | Any departure signal | Pair work; docs; cross-training | 30,000 | Watch |
| R4 | ERP import incompatible | Technical | 0.2 | 60,000 | 12,000 | S1 | Export sample fails | Validate format wk-2; fallback CSV schema | 12,000 | Watch |
| R5 | Librarian unavailable | Project | 0.3 | 40,000 | 12,000 | PM | Missed Friday | Book alternates; async review | 12,000 | Watch |
| R6 | Scope creep | Project | 0.4 | 90,000 | 36,000 | PM | Any unapproved addition | Baselined scope + CR flow | 9,000 | Mitigating |

### 8.11 Measurement Fundamentals and Metric Categories

Measure vs measurement vs metric: a measure is a raw value (30 defects); measurement is the act of collecting; a metric is a derived indicator used for decisions (defects/KLOC). Why measure: to make the invisible visible (Chapter 1), to replace opinion with evidence, to calibrate estimates, to detect drift.

GQM (Goal–Question–Metric, Basili) derives metrics from intent rather than collecting whatever is easy:

- Goal:     improve schedule predictability

- Question: are we meeting planned progress?   -> Metric: SPI, milestone slip

- Question: is effort tracking the plan?       -> Metric: CPI, effort variance

- Goal:     reduce escaped defects

- Question: how many defects reach users?      -> Metric: post-release defects, DRE

Three metric classes:

| Class | Describes | Examples |
| --- | --- | --- |
| Product | The artifact itself | Size (LOC/FP), complexity, defect density |
| Process | How work is performed | DRE, phase containment, rework %, review effectiveness |
| Project | The project's health | Effort, cost, SPI/CPI, milestone slip, risk exposure, volatility |

Size/effort/productivity metrics: size (LOC, FP, UCP — Chapter 7); effort (person-hours/PM, distribution by phase); productivity (LOC/PM, FP/PM). The LOC productivity trap: rewarding lines written incentivizes bloat and penalizes reuse/refactoring; FP/PM or delivered value is better, still imperfect. Goodhart's law: when a measure becomes a target, it ceases to be a good measure — never weaponize metrics against individuals; use trends, triangulate, and measure what matters, not what is easy.

### 8.12 Quality Metrics and Management Use

Defect density = defects ÷ size (state the convention: total defects per KLOC or per FP):

Defect density = total defects / size(KLOC)   [or / FP]

Defect Removal Efficiency (DRE) measures how well the process removes defects before release:

- DRE = E / (E + D) x 100

- E = defects found BEFORE release (by the team)

- D = defects found AFTER release (by users, over a stated observation window)

- Higher DRE -> fewer escapes -> cheaper (Ch. 1 economics). Depends on the window.

Phase containment / shift-left: finding defects in requirements/design reviews is far cheaper than in production; track where defects are found to push removal earlier. Using metrics for decisions: a dashboard combines SPI/CPI (schedule/cost), milestone slip, defect density/DRE (quality), volatility (scope), and risk-exposure trend (threat) — read as trends, with thresholds that trigger action, triangulated so no single number lies. Numerical Example 3 computes these for LibMS.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Risk | Uncertain future threat/opportunity | Event with probability and impact on objectives | Concurrency defect might occur |
| Issue | Materialized risk | A risk that has occurred (P=1, now) | Export is incompatible |
| Risk exposure | Expected loss | RE = P × I | 0.3 × ₹2,00,000 = ₹60,000 |
| Risk register | The risk database | Table of risks with P/I/RE/owner/trigger/response/status | §8.10 |
| Mitigation | Reduce P or I | Response lowering probability/impact | Early concurrency proof |
| Trigger | Activation signal | Condition that fires a response | Week-5 proof fails |
| Residual risk | What remains | Risk left after response | RE ₹16,000 after mitigation |
| Contingency reserve | Known-unknown buffer | Reserve for identified risks, PM-managed | 10% in Ch. 7 |
| PV / EV / AC | EVM trio | Planned/earned/actual value at status date | §8.5 |
| SPI / CPI | Performance indices | EV/PV; EV/AC | 0.8; 0.89 |
| EAC / VAC | Forecasts | BAC/CPI; BAC−EAC | ₹4.5 lakh; −₹50,000 |
| GQM | Metric derivation | Goal → Question → Metric | §8.11 |
| Product/process/project metrics | Metric classes | Artifact / work-process / project-health indicators | §8.11 |
| Defect density | Defects per size | defects ÷ KLOC (or FP) | 10/KLOC |
| DRE | Removal efficiency | E/(E+D)×100 | 90% |
| RACI | Responsibility map | Responsible/Accountable/Consulted/Informed | §8.2 |

## Working Principle

The weekly management control loop (LibMS rhythm):

- Collect actuals: hours logged per work package; deliverables completed against exit criteria; defects found; spend.

- Compute instruments: EVM (PV/EV/AC → SPI/CPI/EAC); milestone slip; defect metrics; risk-exposure trend.

- Compare to baseline: identify deviations and their causes (not just symptoms).

- Review the risk register: watch triggers; re-assess P/I; escalate materialized risks to issues; add new risks.

- Decide corrective action: re-sequence, level resources, fire a trigger (e.g., scope-trim CR), activate a contingency, or re-baseline via change control.

- Report honestly: status + metrics + risks + decisions needed to sponsor and team; bad news fast.

- Repeat next week; calibrate estimates with actuals (feeds future planning).

This loop is what turns the Chapter 7 plan into a managed project. The Friday librarian checkpoint and daily standup are its communication channels.

## Diagram and Visual Explanation

### The Risk Management Cycle

flowchart TD
    ID[Identify risks: checklists, assumptions, brainstorm] --> AN[Analyze: probability, impact, exposure]
    AN --> PR[Prioritize: top-N by RE / matrix]
    PR --> PL[Plan responses: avoid/mitigate/transfer/accept; owner, trigger]
    PL --> MO[Monitor: watch triggers, re-assess, track RE trend]
    MO -->|new or changed risks| ID
    MO -->|risk materializes| IS[Issue management: corrective action]
    IS --> MO

What it represents. The continuous risk process and its handoff to issue management. Why needed. It shows risk management is a loop, not a week-1 list, and that materialization converts a risk into an issue requiring action. Components. Identification feeds analysis feeds prioritization feeds response planning feeds monitoring; monitoring loops back for new/changed risks and branches to issues. Flow. Forward arrows mature a risk into an owned, mitigated item; the loop keeps it alive; the issue branch handles reality. If a component is missing: no owner/trigger (plan) → the green-dashboard failure; no monitoring → stale register; no issue branch → materialized risks unhandled. Limitation. The cycle's quality depends on honest P/I estimates and a culture where risks are surfaced, not hidden.

### The EVM Snapshot (LibMS, week 5)

- Value (Rs lakh) at week 5

- 4.0 |                         BAC = 4.0

- 2.0 |  PV = 2.0  (planned 50%)

- 1.8 |  AC = 1.8  (spent 45%)

- 1.6 |  EV = 1.6  (earned 40%)

- +--------------------------------

- PV   AC   EV

- SV = EV - PV = -0.4 lakh (behind)   SPI = 0.80

- CV = EV - AC = -0.2 lakh (over)     CPI = 0.89

Reading it: three bars at the status date — planned work (PV), money spent (AC), work earned (EV). EV below PV means behind schedule; EV below AC means over budget. The gap between AC and EV is the cost inefficiency; the gap between PV and EV is the schedule slip. Its limitation: EVM is a snapshot; read SPI/CPI trends over weeks, and remember EV depends on honest completion measurement (deliverable-based, not feeling).

## Step-by-Step Example

### A Tiny Control Loop (Notice-Board App, Day 6)

Budget ₹24,000; by day 6 the plan expected 50% done (PV ₹12,000); actually 33% done (EV ₹8,000); ₹10,000 spent (AC).

- SPI = 8000/12000 = 0.67 (behind) ;  CPI = 8000/10000 = 0.80 (over)

- EAC = 24000/0.80 = Rs 30,000 (forecast Rs 6,000 overrun)

One risk: "clerk unavailable for review" (P=0.4, I=₹4,000 → RE ₹1,600); owner S1; trigger "no review by day 4"; response "book the review on day 1." The control loop in miniature: measure (SPI/CPI), compare (behind/over), act (re-prioritize, secure the review), report. Even a 12-day project benefits from instruments.

## Practical Software Engineering Example

### The LibMS Management Setup

Team & communication: 3 students (democratic, rotating coordinator); faculty mentor; IT cell ops; librarian customer. Daily 10-min standup; Friday librarian checkpoint; weekly written sponsor status; shared repo + issue tracker.

Monitoring baseline: the Chapter 7 plan (10 weeks, ₹4.4 lakh budget). Track milestone completion (M1–M7), effort hours per work package, deliverable exit criteria, defects, and the risk register.

Metrics dashboard (targets and thresholds):

| Metric | Target | Trigger threshold | Current (wk 5) |
| --- | --- | --- | --- |
| SPI | ≥ 0.95 | < 0.90 | 0.80 → action |
| CPI | ≥ 0.95 | < 0.90 | 0.89 → action |
| Milestone slip | 0 weeks | any critical slip | M4 at risk |
| Defect density | track trend | rising 2 wks | baseline forming |
| Requirements volatility | settling | sustained > 20% | 21.9% early, watch |
| Risk exposure (total) | decreasing | rising | ₹1.98L → mitigating |

Risk register: the §8.10 table, reviewed every Friday; the two Chapter 7 risks (R1 effort, and the schedule risk folded into R1/R2) are owned with triggers. The week-5 control moment is the Case Study below.

## Numerical Example

### Example 1 — Earned Value (LibMS, week 5)

Inputs: BAC = ₹4,00,000; planned 50% → PV = ₹2,00,000; earned 40% → EV = ₹1,60,000; AC = ₹1,80,000.

- SV = EV - PV = 1,60,000 - 2,00,000 = -Rs 40,000   (behind schedule)

- CV = EV - AC = 1,60,000 - 1,80,000 = -Rs 20,000   (over budget)

- SPI = EV/PV = 0.80 ;  CPI = EV/AC = 0.889

- EAC = BAC/CPI = 4,00,000/0.889 = Rs 4,50,000

- VAC = BAC - EAC = -Rs 50,000 ;  ETC = EAC - AC = Rs 2,70,000

- % complete = EV/BAC = 40% ;  % spent = AC/BAC = 45%

Interpretation: behind schedule (SPI 0.8) and over budget (CPI 0.89); forecast ₹4.5 lakh — exactly the ceiling, and above the ₹4.4 lakh budget. This is Chapter 7's estimation risk materializing into an issue, and it fires the M4 scope-trim trigger. Limits: EAC assumes current CPI continues; the alternative EAC = AC + (BAC−EV) = ₹4.2 lakh (remaining at planned rate) is more optimistic — present a range, not one number.

### Example 2 — Risk Exposure, Prioritization, and Mitigation Leverage

Register RE = P × I (from §8.10):

- R1 effort      0.60 x 80,000  = Rs 48,000

- R2 data-loss   0.30 x 200,000 = Rs 60,000

- R3 leave       0.25 x 120,000 = Rs 30,000

- R4 ERP         0.20 x 60,000  = Rs 12,000

- R5 customer    0.30 x 40,000  = Rs 12,000

- R6 creep       0.40 x 90,000  = Rs 36,000

- Total RE = Rs 1,98,000

- Priority order: R2 > R1 > R6 > R3 > R4 = R5

Mitigation of R2 (early week-5 concurrency proof + daily backup + restore drill), cost ≈ ₹25,000, reduces P from 0.30 to 0.08:

- RE_after = 0.08 x 200,000 = Rs 16,000

- Reduction = 60,000 - 16,000 = Rs 44,000

- Leverage = 44,000 / 25,000 = 1.76  (>1: pays for itself)

- Net expected benefit = 44,000 - 25,000 = Rs 19,000

After mitigating R1, R2, R6: total RE falls from ₹1,98,000 to ₹1,07,000 (reduction ₹91,000). Interpretation: mitigation is an investment with measurable expected return; prioritize high-RE risks with high-leverage responses. Limits: P/I are estimates; RE is an expected value, not a guarantee; compare against the ₹40,000 contingency to judge reserve adequacy honestly.

### Example 3 — Productivity, Defect Density, and DRE (LibMS, post-release)

Inputs: delivered custom size 3 KLOC (148 FP); actual effort 6.5 PM; defects found: requirements review 8, design review 6, code/unit 9, system test 4 (= 27 pre-release), post-release first month 3.

- Productivity = 3000 LOC / 6.5 PM = 461.5 LOC/PM

- = 148 FP / 6.5 PM = 22.77 FP/PM   (vs assumed 25 -> calibrate down)

- Total defects = 27 + 3 = 30

- Defect density = 30 / 3 KLOC = 10 defects/KLOC

- DRE = 27 / (27 + 3) x 100 = 90%

Interpretation: actual productivity (22.8 FP/PM) is below the 25 assumption — the calibration Chapter 7 promised; effort landed at 6.5 PM (between FP's 5.9 and COCOMO's 7.6), validating the triangulation range. DRE 90% means 10% of defects escaped to users; the phase distribution (14 of 27 found in reviews, before any code ran) is the cheap-removal economics of Chapter 1 working. Limits: density benchmarks vary by domain — track your own trend; DRE depends on the post-release observation window; LOC productivity is gameable, FP/PM is the better lens.

## Comparison

### Risk vs Issue

| Dimension | Risk | Issue |
| --- | --- | --- |
| Timing | Uncertain, future | Happened, now |
| Probability | < 1 | = 1 |
| Management | Mitigate/contingency | Corrective action / workaround |
| Example | Export might be incompatible | Export is incompatible |

### Risk Response Strategies

| Strategy | Acts on | When |
| --- | --- | --- |
| Avoid | Eliminates threat | Change plan/scope/tech |
| Mitigate | Reduces P or I | Most common; early proof, redundancy |
| Transfer | Shifts impact | Insurance, outsourcing, warranty |
| Accept | Bears it | Low RE; active (reserve) or passive |

### Product vs Process vs Project Metrics

| Class | Subject | Example |
| --- | --- | --- |
| Product | Artifact | Defect density, size, complexity |
| Process | Work method | DRE, phase containment, rework |
| Project | Project health | SPI/CPI, effort, risk exposure |

### Qualitative vs Quantitative Risk Analysis

| Dimension | Qualitative | Quantitative |
| --- | --- | --- |
| Scales | L/M/H levels | Numeric P, monetary I |
| Tool | Probability/impact matrix | RE = P×I, EMV, simulation |
| Use | Fast triage | Ranking, reserve sizing, leverage |

## Advantages and Limitations

Advantages: instruments expose drift weeks before it becomes a crisis; owned risks with triggers prevent the "list-and-forget" failure; EVM separates spend from progress; metrics calibrate estimates and push defect removal earlier; the control loop makes the plan manageable; honest reporting builds stakeholder trust.

Limitations, honestly: metrics can be gamed (Goodhart) or measure the easy-not-important; P/I estimates are subjective and can be politically inflated; EVM needs honest completion measurement and a real baseline; risk registers decay without a review cadence; reserves are expectations, not guarantees; and no instrument replaces judgment, courage, and a culture where bad news travels fast. Measure to learn and act, not to punish or perform.

## Common Beginner Mistakes

- "Risk = issue." Risk is uncertain/future; issue is happened/now; different management.

- "List risks once, then file them." Risks need owners, triggers, responses, and weekly review.

- "RE = P + I" or ignoring one factor. RE = P × I; a high-impact low-probability risk can outrank a frequent trivial one.

- "Green status = healthy." Percent-complete feelings hide drift; use deliverables and EVM.

- "Budget remaining tells progress." It conflates spend with earned value; use SPI/CPI.

- "More people = faster." Communication paths grow n(n−1)/2; Brooks's Law.

- "Reward lines of code." Incentivizes bloat, penalizes reuse; measure value/FP, not volume.

- "One metric is the truth." Triangulate; read trends; a single number lies.

- "Mitigation is free." Evaluate leverage = ΔRE/cost; spend where it pays.

- "DRE 100% is achievable/provable." It depends on the observation window; testing shows presence, not absence (Ch. 1).

- "Contingency = all risks will occur." RE is an expected value; reserves are actuarial, not prophetic.

- "Metrics are for blaming individuals." Weaponizing metrics destroys honesty; use them to improve the system.

Find the Mistake. A status report says: "Green — 90% done. Budget remaining ₹2 lakh, so we're fine. Risks: see week-1 list. We added 2 developers to catch up. Productivity is up — 5,000 LOC this week." Identify five errors. (Answers: 90%-by-feeling; budget-remaining ≠ progress (need EV); stale risk list; Brooks's-Law violation; LOC rewarded as productivity.)

## Academic Perspective

Definitions/formulas to reproduce: risk vs issue; RE = P×I; risk response strategies; EVM (PV/EV/AC, SV/CV, SPI/CPI, EAC=BAC/CPI, VAC); DRE = E/(E+D)×100; defect density; communication paths n(n−1)/2; GQM; product/process/project metrics.

High-frequency numericals: EVM from a status snapshot (compute SPI/CPI/EAC and interpret); risk exposure ranking + mitigation leverage; defect density + DRE; communication paths. State conventions and units; interpret, don't just compute.

High-frequency theory: "Explain the risk management process"; "Explain team structures and communication overhead"; "Explain EVM"; "Classify software metrics with examples"; "Explain DRE and defect density."

Traps that separate grades: risk vs issue; RE multiplicative; SPI<1 behind, CPI<1 over; EAC formula variants; DRE window dependence; LOC productivity trap; Goodhart's law; contingency vs management reserve; qualitative vs quantitative analysis.

Industry perspective: real teams run this as weekly status with burn-down/burn-up and velocity (Chapter 17), risk RAID logs (Risks, Assumptions, Issues, Dependencies), and EVM in formal/regulated programs. The vocabulary shifts; the control loop, owned risks, and honest instruments are universal.

## Practical Application

Exercise (Apply). For your project: define a team structure + RACI for 5 tasks; write a communication plan; build a risk register (≥ 6 risks across all four categories) with P/I/RE/owner/trigger/response; rank and compute mitigation leverage for the top risk; construct an EVM snapshot at a chosen status date (state BAC/PV/EV/AC) and compute SPI/CPI/EAC/VAC; build a metrics dashboard (≥ 5 metrics with targets/thresholds); compute defect density and DRE from a stated defect distribution.

### Laboratory Exercise 8 — Risk Register and Project Monitoring Dashboard

- Objective: Build the management machinery — risk register + monitoring dashboard + EVM snapshot.

- Background theory: §8.2–8.12; Chapters 6–7 artifacts.

- Required tools: Spreadsheet; calculator. No coding.

- Procedure: (1) Team structure + RACI + communication plan. (2) Risk register: ≥ 6 risks, four categories, P/I/RE, owner, trigger, response, residual RE; rank; compute leverage for the top mitigation. (3) EVM: define BAC and a status-date PV/EV/AC; compute SV/CV/SPI/CPI/EAC/VAC; interpret. (4) Dashboard: ≥ 5 metrics (SPI, CPI, milestone slip, defect density, DRE, volatility, risk-RE trend) with targets and action thresholds. (5) Defect metrics from a stated phase distribution. (6) Write one weekly status report (honest, forward-looking).

- Expected output: 4–6 pages: RACI/comm plan, risk register, EVM workings, dashboard, defect metrics, status report.

- Sample reference output (excerpt): R2 data-loss P=0.3 I=₹2,00,000 RE=₹60,000; owner tech lead; trigger week-5 proof fails; mitigate via early proof + backup drill (cost ₹25,000, leverage 1.76); residual RE ₹16,000. EVM wk5: SPI 0.80, CPI 0.89, EAC ₹4.5L → fire scope-trim trigger.

- Viva questions: Risk vs issue? Why RE = P×I not P+I? What does SPI 0.8 mean? Why is LOC a bad productivity target? When is a mitigation worth its cost?

- Assessment criteria (10): register completeness + ownership (3), EVM correctness + interpretation (3), dashboard thresholds (2), defect metrics (1), report honesty/clarity (1).

## Practice Questions

### Very Short Answer (1–2 marks)

- Define software risk. How does it differ from an issue?

- Write the risk-exposure formula.

- Define SPI and CPI; what does SPI < 1 mean?

- Write the DRE formula.

- How many communication paths in a 6-person team?

- What does GQM stand for?

- Name the four risk response strategies.

### Short Answer (4–5 marks)

- Explain the three team structures and their best-fit problems.

- Explain monitoring vs control with the control loop.

- Explain the four risk categories with one example each.

- Why is "budget remaining" a poor progress indicator? What replaces it?

- Explain Goodhart's law and the LOC productivity trap.

- Distinguish product, process, and project metrics with examples.

### Long Answer (10–15 marks)

- Explain the risk management process in detail; build a risk register for a project and compute exposures, prioritization, and mitigation leverage.

- Explain Earned Value Management with formulas; for a given snapshot compute SV/CV/SPI/CPI/EAC/VAC and interpret project health.

- Explain software metrics: classification, GQM, productivity, defect density, DRE; discuss pitfalls and management use.

- Explain project organization, team structures, communication overhead, and the monitoring/control/reporting cycle.

### Comparison Questions

- Risk vs issue.

- Qualitative vs quantitative risk analysis.

- Product vs process vs project metrics.

### Application-Based Questions

- A project reports "green, 90% done" for a month while SPI = 0.75. Diagnose and prescribe a tracking fix.

- A high-impact/low-probability risk and a low-impact/high-probability risk compete for attention. Use RE to prioritize and justify.

- Management proposes rewarding developers by LOC written. Predict the dysfunction and propose better metrics.

### MCQs (with answers and explanations)

- A risk is: (a) a happened problem (b) an uncertain event with impact (c) a defect (d) a baseline.

- RE = (a) P + I (b) P × I (c) P / I (d) I − P.

- SPI = 0.8 means: (a) ahead (b) behind schedule (c) under budget (d) complete.

- CPI = EV/AC; CPI < 1 means: (a) under budget (b) over budget (c) ahead (d) done.

- EAC (typical) = (a) BAC × CPI (b) BAC / CPI (c) EV / PV (d) AC − EV.

- DRE = (a) E/(E+D)×100 (b) D/E×100 (c) defects/KLOC (d) E×D.

- Defect density = (a) defects × size (b) defects ÷ size (c) size ÷ defects (d) E + D.

- GQM stands for: (a) Goal-Question-Metric (b) General-Quality-Model (c) Goal-Quality-Measure (d) Group-Question-Metric.

- Communication paths for n=10: (a) 10 (b) 45 (c) 90 (d) 100.

- "Buy insurance" is which response? (a) Avoid (b) Mitigate (c) Transfer (d) Accept.

Answer key: 1-b (§8.6). 2-b (§8.6). 3-b (§8.5). 4-b (§8.5). 5-b (§8.5). 6-a (§8.12). 7-b (§8.12). 8-a (§8.11). 9-b — 10×9/2=45. 10-c (§8.9).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is software risk? Explain the risk management process and risk exposure with a numerical example. (12)

- Explain Earned Value Management. Given BAC=₹5,00,000, PV=₹2,50,000, EV=₹2,00,000, AC=₹2,40,000, compute SPI, CPI, EAC, VAC and interpret. (12)

- Explain software metrics classification. Compute defect density and DRE for 50 defects (42 pre-release, 8 post) in 4 KLOC. (10)

- Write short notes: (i) team structures (ii) GQM (iii) risk response strategies. (3×4)

(Exam Q2 key: SPI=0.8, CPI=0.833, EAC=₹6,00,000, VAC=−₹1,00,000 → behind and over. Exam Q3 key: density=50/4=12.5/KLOC; DRE=42/50=84%.)

## Numerical Exercises

Exercise 1 (EVM). BAC=₹6,00,000; PV=₹3,00,000; EV=₹2,40,000; AC=₹2,80,000. Compute SV, CV, SPI, CPI, EAC, VAC; interpret.

- Hint 1: SV=EV−PV; CV=EV−AC.

- Hint 2: SPI=EV/PV; CPI=EV/AC.

- Hint 3: EAC=BAC/CPI; VAC=BAC−EAC.

- Final solution: SV=−₹60,000; CV=−₹40,000; SPI=0.80; CPI≈0.857; EAC=₹7,00,000; VAC=−₹1,00,000. Behind schedule and over budget; forecast ₹1 lakh overrun.

Exercise 2 (Risk). R_a: P=0.5, I=₹1,00,000; R_b: P=0.2, I=₹3,00,000; R_c: P=0.8, I=₹20,000. Compute RE, rank; mitigate R_b (P→0.05, cost ₹20,000): compute leverage.

- Hint 1: RE=P×I each.

- Hint 2: 50,000; 60,000; 16,000.

- Hint 3: Leverage=(60,000−15,000)/20,000.

- Final solution: RE: R_b ₹60,000 > R_a ₹50,000 > R_c ₹16,000. R_b after=₹15,000; reduction ₹45,000; leverage 2.25 (>1, worth it).

Exercise 3 (Defects). 40 defects total: 34 pre-release, 6 post; size 5 KLOC. Compute defect density and DRE.

- Hint 1: Density=total/size.

- Hint 2: 40/5.

- Hint 3: DRE=34/(34+6).

- Final solution: Density=8 defects/KLOC; DRE=85%. 15% escaped; push removal earlier.

Exercise 4 (Communication). Team grows from 5 to 9. Compute paths before/after and the increase; relate to Brooks's Law.

- Hint 1: n(n−1)/2.

- Hint 2: 10; 36.

- Hint 3: Increase 26.

- Final solution: 10 → 36 paths (+26). Coordination cost grows quadratically; adding people to a late project can make it later.

## Diagram-Based Exercises

- Design This: Draw the risk management cycle with the issue-management branch; label the artifact produced at each stage.

- Design This: Draw a 3×3 probability/impact matrix and place the six LibMS risks; compare the qualitative placement with the monetary RE ranking.

- Interpret: In the EVM snapshot, EV < AC < PV. State the schedule and cost status and which gap measures which.

- Find the Mistake: A dashboard tracks only "LOC written" and "budget remaining." Add three instruments that would actually reveal health, and say what each detects.

## Case Study

### LibMS — Chapter 8 Installment: The Week-5 Control Moment

Friday, week 5. The coordinator collects actuals: 40% of work earned, 45% of budget spent, plan expected 50%. EVM: SPI 0.80, CPI 0.89, EAC ₹4.5 lakh — behind, over, forecast at the ceiling. Chapter 7's estimation risk (R1) has materialized into an issue. The pre-agreed trigger fires.

Simultaneously, the week-5 concurrency proof (Chapter 3's risk-first borrowing) runs: two counters issuing the same copy — exactly one succeeds, zero lost transactions across 20 repetitions. R2's probability drops from 0.30 to 0.08; its RE falls ₹60,000 → ₹16,000 (leverage 1.76). The backup/restore drill passes. The biggest technical threat is retired early, cheaply, exactly as planned.

The control decision: the sponsor, librarian, and lead meet. Options: (a) trim reservation notifications (a Should sub-item) via CR to recover schedule; (b) accept the overrun against contingency; (c) add effort (rejected — Brooks). They choose (a): a scoped CR trims ~0.5 PM, re-baselines the plan to v1.1, updates the RTM and risk register, and notifies all. The dashboard's SPI threshold (<0.90) is logged as the trigger that fired; the weekly status to the sponsor is honest: "behind at week 5, corrective CR applied, concurrency risk retired, forecast back within budget."

The lesson: the green-dashboard team would have discovered this in week 9. The instrumented team discovered it in week 5, while a small trim could still recover the plan. That four-week difference — bought by EVM, owned risks, and a pre-agreed trigger — is the entire value of project management.

Improve the Design. The trigger watched SPI but the team also wants an effort-burn early warning that fires before SPI visibly drops. Define a cumulative-hours-vs-plan threshold at week 4 that would pre-empt the week-5 slip, and explain why effort burn leads schedule slip.

## Interview Questions

- "Risk vs issue, and how do you manage each?" — Uncertain future (mitigate/contingency, owner+trigger) vs happened now (corrective action); register vs issue log.

- "How do you track project health?" — Deliverable/milestone-based progress + EVM (SPI/CPI/EAC) + defect metrics + risk-RE trend; trends not feelings; honest reporting.

- "What is EVM and why better than budget remaining?" — PV/EV/AC separate plan, earned work, spend; SPI/CPI reveal schedule/cost drift early; budget remaining conflates spend with progress.

- "How do you prioritize risks?" — RE = P×I; matrix triage + monetary ranking; top-N owned; mitigation leverage = ΔRE/cost.

- "What metrics do you use and avoid?" — FP/PM, defect density, DRE, SPI/CPI, volatility; avoid LOC-as-productivity and vanity metrics; Goodhart's law; triangulate.

- "Why does adding people slow a late project?" — Communication paths n(n−1)/2, ramp-up, sequential dependencies; Brooks's Law.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you explain the three team structures and compute communication paths? (§8.2)

- Can you run an EVM snapshot and interpret SPI/CPI/EAC? (§8.5, Numerical 1)

- Can you distinguish risk from issue and run the risk cycle? (§8.6, Diagram)

- Can you build a risk register, rank by RE, and compute mitigation leverage? (§8.10, Numerical 2)

- Can you classify metrics and apply GQM? (§8.11)

- Can you compute defect density and DRE and interpret them? (§8.12, Numerical 3)

- Can you explain the LOC trap and Goodhart's law? (§8.11)

- Can you narrate the week-5 control moment and why instruments mattered? (Case Study)

## Connection With Previous and Next Chapters

Chapter 7 gave the plan and logged the risks; this chapter gave the machinery to run it — team, communication, EVM tracking, the risk process, and the metrics — and demonstrated the week-5 control moment where drift was caught early and the biggest risk retired cheaply. The project is now managed. But management governs the work; it does not yet model the problem. The SRS says what LibMS must do; the next step is to represent the problem's structure — its data flows, entities, and processes — before designing a solution. Chapter 9 — Software Analysis and Modeling — builds DFDs, ER diagrams, data dictionaries, and decision tables: the analysis models that bridge requirements (Chapters 5–6) to design (Chapters 10–11).

## Learning Objectives (recorded)

- Describe software project management activities and organize team structures, roles, coordination, and communication.
- Run monitoring, control, and tracking of schedule and cost, including Earned Value Management (EVM) (PV/EV/AC, SV/CV, SPI/CPI, EAC).
- Define software risk, distinguish it from an issue, and run the risk management process: identification, classification, analysis, prioritization, response planning, monitoring.
- Compute risk exposure (RE = P × I), build a probability/impact matrix and a risk register, and evaluate mitigation leverage.
- Apply software measurement fundamentals (GQM) and classify product, process, and project metrics.
- Compute and interpret productivity, defect density, and defect removal efficiency (DRE), and use metrics for management decisions without weaponizing them.

## Key Takeaways (recorded)

- Project management runs the plan through people, instruments, and a control loop. Team structure (CC/CD/DD) and the quadratic communication cost n(n−1)/2 explain why headcount is not free speed; RACI and a communication plan make coordination explicit. Monitoring collects actuals; control acts on deviations; deliverable-based tracking and EVM (PV/EV/AC → SPI/CPI/EAC) replace "90% done" feelings with instruments — LibMS at week 5 shows SPI 0.8, CPI 0.89, EAC at the ceiling, firing the pre-agreed trigger. Risk management is a continuous cycle: identify (assumptions are risks), classify (technical/project/business/operational), analyze (RE = P×I), prioritize (top-N), respond (avoid/mitigate/transfer/accept with owner, trigger, residual), and monitor (register, RE trend, issue escalation); mitigation leverage proves the early concurrency proof pays 1.76×. Measurement, derived via GQM, spans product/process/project metrics; productivity (FP/PM), defect density (10/KLOC), and DRE (90%) calibrate estimates and push defect removal earlier — while Goodhart's law warns against weaponizing metrics. The week-5 control moment — drift caught four weeks early, a small trim applied, the biggest risk retired cheaply — is the difference between managing a project and merely watching it.
- Management = people + instruments + control loop; monitoring reads, control acts.
- Communication path cost grows n(n−1)/2; adding people to a late project makes it later.
- Track deliverables and EVM, not percent-complete feelings; SPI<1 behind, CPI<1 over.
- Risk ≠ issue; RE = P×I; prioritize by RE; give every risk an owner and a trigger.
- Respond by avoid/mitigate/transfer/accept; evaluate mitigation leverage = ΔRE/cost.
- The risk register is living; review weekly; materialization escalates to issue management.
- Derive metrics via GQM; classify product/process/project; read trends, triangulate.
- FP/PM beats LOC/PM; defect density and DRE reveal quality and cheap-removal progress.
- Goodhart's law: a measure turned target stops being good; never weaponize metrics.

## Self-Assessment (recorded)

- 1 Software Project Management Activities
- 2 Project Organization and Team Structures
- 3 Coordination and Communication
- 4 Monitoring, Control, Tracking, and Reporting
- 5 Earned Value Management (EVM)
- 6 Software Risk: Fundamentals and Process
- 7 Risk Identification and Classification
- 8 Risk Analysis: Probability, Impact, Exposure, Prioritization
- 9 Risk Responses and Planning
- 10 Risk Monitoring and the Risk Register

