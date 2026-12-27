---
lesson_id: SOFTWARE-ENGINEERING-CH01-L13
title: "Chapter 13 — Software Implementation, Coding Standards and Configuration"
chapter_id: SOFTWARE-ENGINEERING-CH01
course_id: SOFTWARE-ENGINEERING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 44
order: 13
tags: "software-engineering,sdlc,requirements,design,architecture"
original_slug: "chapter-13-software-implementation-coding-standards-and-configuration"
---

**Summary.** Chapter 13 — Software Implementation, Coding Standards and Configuration
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Transform design into code systematically, and select a programming language against stated criteria.
- Apply coding standards and conventions, write readable, documented code, and structure modular, reusable components.
- Implement exception/error handling, defensive programming, and secure coding fundamentals.
- Run code inspections, peer reviews, and pair programming; apply a systematic debugging method.
- Perform refactoring, recognize and manage technical debt, and assess code quality with static analysis.
- Integrate components and automate builds reproducibly.
- Explain and operate software configuration management: configuration items, identification, change control, baselines, status accounting, and audits.
- Use Git for version control, branching, merging, and conflict resolution; apply release management and documentation practices.

---

# Chapter 13 — Software Implementation, Coding Standards and Configuration

Continuity note: Chapters 9–12 produced the analysis models, the detailed design, the architecture (ADR-001: modular monolith), and a baselined UML model inside the SDD. The question now is practical and unforgiving: how do three developers turn that design into working code without diverging from each other or from the design — and how do they keep it consistent, secure, and traceable as it changes? This chapter covers implementation discipline and software configuration management. Chapter 14 designs the tests; Chapter 17 automates the pipeline into CI/CD.

## Why This Chapter Matters

Chapter 2's Team A did not fail because they could not write code — they failed because three people produced three incompatible versions with no shared control. Implementation is where a good design is either honored or quietly abandoned, and where multi-developer work either stays consistent or silently diverges. Configuration management is the machinery that makes "which version is deployed, who changed it, and why" answerable — the precondition for testing, maintenance, and LibMS's yearly handover. Without it, every later chapter's discipline collapses into archaeology.

## Prerequisites

Chapter 10 (design principles, SOLID, contracts), Chapter 11 (architecture, patterns), Chapter 12 (UML model), Chapter 6 (SRS, RTM, change control), Chapter 8 (control loop). Working knowledge of basic programming; examples use Python.

## Start With a Real-World Problem

### The Week Everyone Overwrote Everyone

Week 6 of a library project. Three students share code by zipping folders into a chat group. The folder is named libms_final_v2_FINAL.

- S1 fixes the fine cap on Tuesday and uploads a zip. S2, working from Monday's copy, uploads their version on Wednesday. S1's fix is silently gone. Nobody notices until a member is overcharged in week 9.

- The database password is hard-coded in db.py — and the folder is pushed to a public repository "for backup."

- The dues report builds its query by string concatenation with a member ID typed into a form. A curious student types ' OR '1'='1 and receives every member's record.

- At the pilot, nobody can answer: which version is running on the counter PC? There is no tag, no build record, no changelog.

Identify the Problem. Classify the four failures: configuration management, secure coding (two kinds), and traceability. Notice that none is "someone cannot code." Which single discipline would have prevented the first and the fourth failures outright?

Predict. If the team had used a shared repository with branches and reviews, would S1's fix still have vanished? What exactly does the tool do that a zip file cannot?

## Intuition

### A Shared Workshop Needs a Parts Cabinet and a Logbook

Three machinists share one workshop. Without a labeled parts cabinet and a logbook, two of them machine the same part to different tolerances, a third installs whichever they find on the bench, and nobody can say which drawing produced the part in the customer's machine. The work is skilled; the coordination is absent.

Implementation discipline is that cabinet and logbook:

- Coding standards are the shared units and tolerances, so parts fit.

- Version control is the logbook: every change recorded, attributed, reversible, and mergeable — and branches are parallel workbenches so two people can work without overwriting each other.

- Configuration management is the cabinet plus the audit: which parts exist, which version is approved, and what is in the shipped assembly.

The zip-file workflow is the unlogged bench. It works for one person for one day, and fails for three people over ten weeks — exactly the opening story.

## Core Concept

### 13.1 Implementation: Transforming Design into Code

Definition. Implementation is the activity of translating the design (SDD, UML model, contracts) into executable, reviewed, tested source code that satisfies the requirements.

It is a translation, not an invention. The design already decided the structure; implementation realizes it faithfully and reports where reality forces a change.

| Design artifact (Ch. 9–12) | Implementation counterpart |
| --- | --- |
| Class diagram, attributes, visibility | Classes, fields, private attributes |
| Operations + contracts | Functions/methods with pre/postconditions |
| Multiplicity + constraints | Schema constraints + validation code |
| Sequence diagram messages | Method calls in that order |
| State machine | State field + guarded transition logic |
| Component interfaces | Modules/packages with explicit APIs |
| Patterns (Adapter, Strategy, Observer) | The corresponding code structures |

- # From the Ch.12 class diagram and Ch.10 contract: Loan encapsulates its rules.

- class Loan:

- def __init__(self, member_id: str, copy_id: str, issue_date, period_days: int):

- self.member_id = member_id

- self.copy_id = copy_id

- self.issue_date = issue_date

- self.due_date = issue_date + timedelta(days=period_days)

- self.return_date = None

- self.renewal_count = 0

- def days_late(self, return_date) -> int:

- return max(0, (return_date - self.due_date).days)

When code must deviate from design (a library cannot do what the design assumed), the deviation goes back through design change control (Ch. 6) — not silently into the code. Otherwise the model becomes a lie (Ch. 12's warning).

### 13.2 Programming Language Selection

Choose against criteria, not fashion:

| Criterion | Question | LibMS assessment |
| --- | --- | --- |
| Problem domain | Transactional web app or real-time control? | CRUD + rules → general-purpose language fine |
| Team skill | What do the 3 developers already know? | Python known → lowest ramp-up risk |
| Ecosystem | Libraries for web, DB, PDF, testing? | Mature web framework, DB drivers, pytest |
| Constraints | C-01 open source; C-02 existing Linux server | Python + open-source stack satisfies both |
| Performance | Does R-01 (≈1 s search) need low-level speed? | No — database indexing dominates, not language |
| Maintainability | Readability for next year's team | Python's readability supports O5 handover |
| Tooling | Linters, formatters, type checkers, CI support | ruff/black/mypy/pytest available |
| Cost/licensing | License fees, runtime licensing | Zero (C-01) |

Rule: language choice is an architectural decision — record it in an ADR (Ch. 11) with the criteria and the rejected alternatives.

### 13.3 Coding Standards and Conventions

Definition. A coding standard is an agreed, written set of rules for how code is written in a project: naming, layout, structure, comments, error handling, and language idioms.

Why they matter here: three authors must produce code that reads as one author's, and next year's team must read it cold (O5).

LibMS standard (extract), Python/PEP 8-based:

- Naming:    snake_case functions/variables; PascalCase classes; UPPER_CASE constants

- Layout:    4-space indent; max line length 100; two blank lines between top-level defs

- Imports:   standard library, third-party, local — separated, alphabetized

- Functions: one purpose (Ch.10 SRP); <= 40 lines as a review trigger, not a law

- Types:     type hints on all public functions

- Errors:    domain exceptions from libms.shared.errors; never bare `except:`

- Docs:      module docstring + public function docstring (purpose, args, returns, refs)

- Trace:     commit messages reference requirement IDs (R-xx)

Enforcement is automated, not remembered: a formatter (black) fixes layout mechanically; a linter (ruff/flake8) flags violations; CI runs them (Ch. 17). A standard nobody enforces is Chapter 1's standards myth.

### 13.4 Code Readability and Documentation

Readable code is a maintenance asset. Names carry meaning; functions are small and single-purpose; control flow is flat (guard clauses, not deep nesting).

- # BEFORE: opaque

- def f(d, h, p):

- x = d - 7

- if x < 0: x = 0

- x = x - h

- if x < 0: x = 0

- return min(x, p)

- # AFTER: intention-revealing, documented, traceable

- def compute_fine(days_late: int, holidays_in_window: int, price: int) -> int:

- """Return the overdue fine in rupees (R-06).

- Chargeable days exclude the 7-day grace period and declared holidays;

- the fine is capped at the copy's replacement price.

- """

- chargeable = max(0, days_late - 7) - holidays_in_window

- return min(max(0, chargeable) * RATE_PER_DAY, price)

Comment the why, not the what. # add 1 to i is noise; # rulebook caps fines at replacement price (R-06) is knowledge that survives.

Documentation set: README (setup, run, test), module/function docstrings, API/interface docs, the SDD (Ch. 10), the user manual, the ops runbook, and the handover pack — the artifact that makes objective O5 achievable.

### 13.5 Modular Programming and Reusable Code

Modules mirror the component diagram (Ch. 12); dependencies point downward (Ch. 11 layering).

- libms/

- ├── pyproject.toml

- ├── README.md

- ├── .gitignore

- ├── src/libms/

- │   ├── domain/      member.py  copy.py  loan.py  reservation.py  fine.py

- │   ├── services/    circulation.py  reservations.py  reports.py

- │   ├── data/        repositories.py  erp_adapter.py

- │   ├── web/         controllers.py  templates/

- │   └── shared/      events.py  audit.py  holidays.py  errors.py

- └── tests/

Rules that keep modules independent: depend on interfaces, not internals (DIP); no circular imports; shared utilities are cohesive, not a utils junk drawer (Ch. 10's coincidental cohesion); reuse by calling compute_fine, never by copying it (DRY).

### 13.6 Exception and Error Handling

Terminology: an error is a defect or an unrecoverable condition; an exception is a signal that normal flow cannot continue and must be handled. (The precise error→fault→failure chain is Chapter 14's.)

Principles:

- Define domain exceptions so callers can react meaningfully.

- Catch specifically; never a bare except: (it swallows bugs and even interrupts).

- Never swallow silently — log with context and re-raise or translate.

- Translate at boundaries: convert low-level errors into domain errors, preserving the cause.

- Fail fast on programmer errors; recover only where recovery is defined.

- class LibMSError(Exception):

- """Base for all LibMS domain errors."""

- class MemberBlockedError(LibMSError): ...

- class LoanLimitError(LibMSError): ...

- class CopyNotIssuableError(LibMSError): ...

- class UnmatchedReturnError(LibMSError): ...

- # BAD: hides every failure, including typos and interrupts

- try:

- repo.save(loan)

- except:

- pass

- # GOOD: specific, logged, propagated

- try:

- repo.save(loan)

- except DatabaseError:

- logger.exception("failed to save loan %s", loan.loan_id)

- raise

- # Boundary translation: keep the cause, speak the domain's language

- try:

- loan = repo.find_open_loan(copy_id)

- except RecordNotFoundError as exc:

- raise UnmatchedReturnError(copy_id) from exc

User-facing messages state the problem and the remedy without leaking internals (stack traces, SQL, paths) — a usability and security requirement.

### 13.7 Defensive Programming

Definition. Writing code that remains correct in the presence of unexpected inputs and states, by validating at trust boundaries and asserting internal invariants.

- def issue_loan(member, copy, period_days: int):

- # Guard clauses: validate at the boundary, then proceed with a clean path.

- if member is None or copy is None:

- raise ValueError("member and copy are required")

- if member.status != "active":

- raise MemberBlockedError(member.member_id)

- if copy.status != "available":            # reference-only / lost / repair

- raise CopyNotIssuableError(copy.copy_id)

- if member.active_loan_count() >= member.loan_limit():   # R-11: 3 or 5

- raise LoanLimitError(member.member_id)

- assert period_days > 0, "loan period must be positive"  # internal invariant

- return create_loan(member, copy, period_days)

Python gotcha worth memorizing:

- # BAD: the default list is created ONCE and shared across calls

- def add_reservation(member, queue=[]):

- queue.append(member)

- return queue

- # GOOD

- def add_reservation(member, queue=None):

- queue = [] if queue is None else queue

- queue.append(member)

- return queue

Balance: validate everything crossing a trust boundary (user input, files, network); use assertions for internal invariants; do not sprinkle redundant checks through trusted internals — that is noise, not safety.

### 13.8 Secure Coding Fundamentals

Aligned with common vulnerability categories (OWASP Top 10 awareness):

| Practice | Rule | LibMS relevance |
| --- | --- | --- |
| Input validation | Allowlist expected formats at boundaries | member_id, copy barcode, dates |
| Parameterized queries | Never concatenate input into SQL | dues/overdue reports (the opening breach) |
| Output encoding | Escape data rendered in HTML | catalogue search results (XSS) |
| Authentication | Strong, salted, slow password hashing | staff/librarian accounts |
| Authorization | Enforce roles server-side, every request | R-15 waiver = librarian only |
| Least privilege | DB user has only needed rights | app user cannot DROP tables |
| Secrets management | Never commit secrets; use environment/secret store | DB password |
| Dependency hygiene | Pin versions; scan for known vulnerabilities | open-source stack (C-01) |
| Safe logging | Log actions, not personal data or credentials | member privacy (Ch. 4 legal) |

- # VULNERABLE: string concatenation -> SQL injection

- cursor.execute("SELECT * FROM member WHERE member_id = '" + user_input + "'")

- # SAFE: parameterized (placeholder style varies by driver: ? or %s)

- cursor.execute("SELECT * FROM member WHERE member_id = ?", (user_input,))

- # BAD: fast, unsalted hash

- password_hash = hashlib.md5(password.encode()).hexdigest()

- # GOOD: purpose-built, salted, deliberately slow KDF

- from argon2 import PasswordHasher

- ph = PasswordHasher()

- hashed = ph.hash(password)        # salt handled internally

- ph.verify(hashed, password)       # raises on mismatch

- # Secrets come from the environment, never from source

- import os

- DB_PASSWORD = os.environ["LIBMS_DB_PASSWORD"]

- # Authorization is enforced on the server, not hidden in the UI

- def waive_fine(actor, fine_id: str, reason: str):

- if actor.role != "librarian":                 # R-15

- raise PermissionDeniedError("waiver requires librarian role")

- ...

Security is a requirement, not a phase (R-23, Ch. 6); Chapter 15 treats it systematically.

### 13.9 Code Inspection, Peer Review, and Pair Programming

| Practice | What it is | Best for |
| --- | --- | --- |
| Code inspection | Formal, checklist-driven, roles + defect log (Fagan-style, Ch. 6) | Critical modules (fines, authorization) |
| Peer code review | A teammate reviews a change before merge (pull request) | Every change; the daily default |
| Pair programming | Two people, one workstation: driver types, navigator reviews continuously | Complex/novel logic; knowledge transfer |

Pull-request review checklist (LibMS):

- [ ] Traces to a requirement ID (R-xx) and updates the RTM row

- [ ] Matches the design/UML contract; deviations raised as design changes

- [ ] Domain exceptions used; no bare except; no swallowed errors

- [ ] Inputs validated at boundaries; SQL parameterized; roles enforced server-side

- [ ] No secrets, credentials, or personal data in code or logs

- [ ] Unit tests added/updated and passing; edge cases covered

- [ ] Names clear; functions single-purpose; no duplication (DRY)

- [ ] Linter/formatter clean; docs/docstrings updated

Review etiquette: review the code, not the person; ask questions rather than issue verdicts; distinguish blocking issues from preferences; keep changes small (a 200-line review is effective; a 2,000-line review is theater).

### 13.10 Debugging

Definition. Debugging is the systematic process of locating and correcting the cause of an observed failure — distinct from testing, which reveals failures (Ch. 14).

Method (do not skip steps):

- 1. Reproduce reliably (exact inputs, environment, data)

- 2. Isolate the region (binary search over code/commits; git bisect)

- 3. Form a hypothesis about the cause (not the symptom)

- 4. Test the hypothesis (log, breakpoint, minimal experiment)

- 5. Fix the cause, not the symptom

- 6. Verify: the failing case passes AND the regression suite passes

- 7. Prevent: add a test that would have caught it; ask "where else?"

Techniques: structured logging with context; breakpoints and step-through; git bisect to find the introducing commit; minimal reproducing example; rubber-duck explanation; diff against the last known-good version.

Anti-pattern: "shotgun debugging" — changing things randomly until the symptom disappears. The defect survives elsewhere and returns.

### 13.11 Refactoring and Technical Debt

Refactoring is changing internal structure without changing external behavior, to improve maintainability (Fowler). Common refactorings: Extract Function, Rename, Move Function, Inline, Replace Conditional with Polymorphism, Introduce Parameter Object, Remove Duplication.

- # BEFORE: one function mixing validation, creation, and notification

- def issue_loan(member, copy, period):

- ...  # 60 lines, three concerns

- # AFTER: extracted, single-purpose, testable units

- def validate_issue(member, copy): ...

- def create_loan(member, copy, period): ...

- def issue_loan(member, copy, period):

- validate_issue(member, copy)

- loan = create_loan(member, copy, period)

- events.publish("book_issued", loan)

- return loan

Safety rule: refactor only with tests as a safety net (Ch. 14); never refactor and add features in the same change — if behavior breaks you cannot tell which edit caused it.

Technical debt (Cunningham's metaphor): a shortcut taken now that imposes extra cost ("interest") on every future change. Debt is not always wrong — a deliberate, recorded shortcut before a deadline can be prudent. What is wrong is unrecorded debt.

| Debt type | Example | Treatment |
| --- | --- | --- |
| Deliberate + prudent | "Ship pilot without waiver audit report; log it" | Record in debt register with a paydown plan |
| Deliberate + reckless | "Skip tests to hit the date" | Escalate; interest compounds fast |
| Inadvertent | Duplicated fine rule discovered later | Refactor at next touch |

Debt register entry (LibMS): item, reason, principal (cost to fix), interest (extra cost per change), trigger/date for paydown. Chapter 16 treats debt and evolution at lifecycle scale.

### 13.12 Code Quality and Static Analysis

Quality attributes of code: correctness, readability, maintainability, testability, security, performance. Static analysis examines code without running it:

| Tool class | Finds | Example |
| --- | --- | --- |
| Formatter | Layout inconsistency | black |
| Linter | Style violations, likely bugs, unused code | ruff / flake8 / pylint |
| Type checker | Type mismatches | mypy |
| Duplication detector | Copy-paste blocks | jscpd / PMD-CPD |
| Security scanner | Known-vulnerable patterns, secrets | bandit, dependency scanners |
| Complexity check | Overly branched functions | (cyclomatic complexity — computed in Ch. 14) |

Quality gate before merge: formatter clean, linter clean, type check clean, unit tests pass, review approved. Automated gates make Chapter 1's "quality focus" real rather than aspirational.

### 13.13 Component Integration and Build Automation

Integration approaches:

| Approach | Description | Risk |
| --- | --- | --- |
| Big-bang | Combine all components at the end | Team A's week-8 disaster; defects arrive together |
| Incremental | Integrate component by component | Earlier feedback; needs stubs/drivers |
| Continuous | Merge and build/test on every change | Fastest feedback; needs automation (Ch. 17) |

A build turns source into a runnable, versioned artifact. Steps: resolve pinned dependencies → static checks → unit tests → package → tag/version the artifact.

- # Makefile — NOTE: recipe lines MUST start with a TAB, not spaces.

- .PHONY: install lint test build

- install:

- pip install -r requirements.lock

- lint:

- ruff check src tests

- black --check src tests

- test:

- pytest -q

- build: lint test

- python -m build

Reproducible builds require pinned dependencies (a lock file), a declared runtime version, and no hidden machine state — otherwise "it works on my machine" is a permanent condition. Full CI/CD pipelines are Chapter 17; here we establish the local build that CI will later run automatically.

### 13.14 Software Configuration Management (SCM)

Definition. SCM is the discipline of identifying, controlling, tracking, and auditing the configuration of a software product throughout its life, so that its integrity and traceability are maintained as it changes.

Configuration item (SCI): any work product placed under configuration control — SRS, SDD, UML model, source module, test case, build script, dependency lock file, user manual, deployment config.

The four SCM functions:

| Function | Question it answers | LibMS artifact |
| --- | --- | --- |
| Configuration identification | What items exist, and how are they named/versioned? | SCI list with IDs and versions |
| Configuration (change) control | Who may change what, and how is it approved? | CR flow (Ch. 6) + PR review |
| Status accounting | What happened, to which item, when, by whom? | Git history + release notes |
| Configuration audit | Is the configuration complete and consistent? | Pre-release checklist: build matches tag, docs match code |

Baseline: a reviewed, agreed set of SCIs changeable only through change control (Ch. 6). LibMS baselines: SRS v1.0 (M2), design/SDD v1.0, code v1.0.0 at release.

Change control, operationalized: a requirement change (CR) → impact via RTM → approval → branch → implement → review → merge → tag → update baseline and notify. The Git workflow is the change-control mechanism at code level.

### 13.15 Git Fundamentals: Version Control, Branching, Merging

Centralized vs distributed: centralized systems keep one authoritative history on a server; Git is distributed — every clone holds the full history, enabling offline work and local branches.

Core model: a repository is a directed graph of commits (snapshots with author, message, parent); a branch is a movable pointer to a commit; HEAD is where you are; a tag is a fixed name for a commit (used for releases); a remote is another copy of the repository.

- git init                              # create a repository

- git clone <url>                       # copy an existing one (full history)

- git status                            # what changed

- git add src/libms/services/fine.py    # stage a change

- git commit -m "R-06: cap fine at replacement price"

- git log --oneline --graph --decorate  # history and branches

- git diff                              # unstaged changes

- git switch -c feature/fine-cap        # create + move to a branch

- git switch main

- git merge feature/fine-cap            # integrate the branch

- git remote add origin <url>

- git push -u origin main

- git pull                              # fetch + merge remote changes

- git tag -a v1.0.0 -m "LibMS release 1.0.0"

- git revert <commit>                   # NEW commit that undoes a change (safe)

- git reset --hard <commit>             # DISCARD local history (dangerous)

Branching and merging, visually:

- main:      A---B---------------M---N

- \             /

- feature:         C---D---E---+

- (fine cap work, reviewed via pull request)

Reading it: C-D-E happened on a parallel workbench; M is the merge commit that integrates them into main. S1's fix cannot be overwritten by S2's zip, because both histories exist and Git reconciles them explicitly.

Merge conflicts occur when both branches changed the same lines:

- <<<<<<< HEAD

- RATE_PER_DAY = 2

- =======

- RATE_PER_DAY = 1

- >>>>>>> feature/fine-rate

Resolution is a human decision, not a tool guess: consult the requirement (R-06 says ₹1 until the college changes it), edit to the correct value, remove the markers, then commit the resolution.

Workflow choice for LibMS: trunk-based with short-lived feature branches and pull-request review — three developers, ten weeks, continuous integration from week 5 (Ch. 7). GitFlow's develop/release/hotfix branches are heavier than this team needs; long-lived branches recreate Team A's divergence.

Golden rules: never rebase or force-push shared branches; commit small and often; write messages that reference requirement IDs; never commit secrets or generated artifacts.

- # .gitignore

- __pycache__/

- *.pyc

- .venv/

- .env            # secrets live here, never in the repo

- dist/

- build/

- *.sqlite3       # local dev databases

Commit message convention (traceability):

- R-06: cap fine at replacement price

- The rulebook caps fines at the copy price; the previous version omitted the

- cap, overcharging long-overdue returns (worked example (c)).

- Refs: R-06, RTM row R-06, tests T-06c

### 13.16 Release Management and Documentation

Semantic versioning: MAJOR.MINOR.PATCH — MAJOR for incompatible changes, MINOR for backward-compatible features, PATCH for backward-compatible fixes.

Release checklist (LibMS v1.0.0, week 10):

- [ ] All planned requirements implemented and traced (RTM complete)

- [ ] Quality gate green: lint, types, unit + system tests

- [ ] No open critical defects; known issues listed

- [ ] Version tagged (v1.0.0); artifact built from that tag (reproducible)

- [ ] Release notes: features, fixes, known issues, migration steps

- [ ] Database migration + rollback procedure documented and rehearsed

- [ ] User manual, ops runbook, handover pack complete (O5)

- [ ] Configuration audit: deployed artifact hash matches the tagged build

Rollback plan: every release states how to return to the previous version (previous tag + database restore, R-25). A release without a rollback plan is a one-way door.

Documentation deliverables: README, docstrings/API docs, SDD, user manual, ops runbook, release notes, handover pack. Chapter 16 explains how these are kept alive during maintenance.

## Technical Terminology

| Term | Simple meaning | Formal definition / precise statement | Example |
| --- | --- | --- | --- |
| Coding standard | Agreed code rules | Documented conventions for naming, layout, structure, errors | PEP 8-based LibMS standard |
| Defensive programming | Survive bad inputs | Boundary validation + internal invariants | guard clauses in issue_loan |
| Exception handling | Manage abnormal flow | Raise/catch/translate signals without losing cause | UnmatchedReturnError |
| Refactoring | Restructure, same behavior | Behavior-preserving internal improvement | Extract Function |
| Technical debt | Cost of shortcuts | Future extra cost incurred by expedient choices | duplicated fine rule |
| Static analysis | Check without running | Tool examination of source for defects/style | ruff, mypy, bandit |
| Build | Source → artifact | Reproducible process producing a versioned deliverable | Makefile build |
| SCM | Configuration discipline | Identification, control, status accounting, audit | §13.14 |
| Configuration item | Controlled work product | Any artifact under configuration control | fine.py, SRS, lock file |
| Baseline | Approved configuration | Reviewed set of SCIs changeable only via change control | SRS v1.0, code v1.0.0 |
| Commit | Recorded snapshot | Versioned change with author, message, parent | R-06 cap fix |
| Branch / merge | Parallel line / integrate | Movable pointer / combining histories | feature/fine-cap → main |
| Merge conflict | Overlapping edits | Same lines changed in both branches; human resolution | RATE_PER_DAY |
| Tag / semver | Release marker / version scheme | Fixed name for a commit / MAJOR.MINOR.PATCH | v1.0.0 |
| Pull request | Review-before-merge | Proposed change reviewed and approved before integration | PR checklist |

## Working Principle

The implementation cycle for one work package (repeat per module, per developer):

- Take a work package from the plan (Ch. 7) with its requirement IDs and design contract.

- Branch from main: git switch -c feature/R-06-fine-cap.

- Implement to the design and standard; write unit tests alongside (Ch. 14).

- Run the local build: format, lint, type-check, test (make build).

- Self-review against the checklist; update docstrings and the RTM row.

- Open a pull request; a teammate reviews; fix findings.

- Merge to main (resolve conflicts by consulting the requirement, not by guessing).

- Integrate with the running system; the build re-runs on main.

- Update status accounting: commit history, RTM, debt register if a shortcut was taken.

- At release: tag, build from the tag, run the configuration audit, publish release notes and the handover pack.

If a step reveals a design problem, loop back through design change control (Ch. 6) — the model must not silently diverge from the code.

## Diagram and Visual Explanation

### From Design to a Controlled Release

- flowchart TD

- SDD[Design: SDD + UML model] --> WP[Work package with requirement IDs]

- WP --> BR[Branch from main]

- BR --> CODE[Implement to standard + unit tests]

- CODE --> BUILD[Local build: format, lint, types, tests]

- BUILD -->|fail| CODE

- BUILD -->|pass| PR[Pull request: peer review checklist]

- PR -->|changes requested| CODE

- PR -->|approved| MERGE[Merge to main; resolve conflicts by requirement]

- MERGE --> INT[Integrate with running system]

- INT --> REL{Release gate}

- REL -->|not yet| WP

- REL -->|ready| TAG[Tag v1.0.0; build from tag]

- TAG --> AUDIT[Configuration audit: artifact matches tag, docs match code]

- AUDIT --> SHIP[Release notes + handover pack + rollback plan]

What it represents. The full path from a design artifact to an audited, tagged release, with the two feedback loops that keep quality and consistency. Why it is needed. It shows that implementation is a controlled pipeline, not "write code and hope," and that SCM is embedded at every step. Components. Design input, work package, branch, code+tests, build gate, review gate, merge, integration, release gate, tag, audit, ship. Flow. Forward arrows carry the change; the two backward arrows carry build failures and review findings — the cheapest places to catch defects. If a component is missing: no branch/review → S1's fix vanishes; no build gate → broken code merges; no tag/audit → nobody knows what is deployed (the opening story's fourth failure); no rollback → a bad release is unrecoverable. How it helps. Anyone can ask "where is R-06?" and get an answer from branch, commit, PR, build, and tag. Limitation. Drawn once, the cycle runs continuously per change; full automation of these gates is CI/CD (Ch. 17).

## Step-by-Step Example

### A Tiny Controlled Change (Notice-Board App)

The clerk reports expired notices still showing. Requirement R-1 says auto-expire.

- git switch -c fix/R-1-expiry

- # edit: filter expired notices in the default list; add a unit test

- make build                 # format, lint, types, tests -> green

- git add src/board/list.py tests/test_expiry.py

- git commit -m "R-1: hide expired notices in the default list"

- git push -u origin fix/R-1-expiry

- # open PR; teammate reviews: "does the poster-set date use local time?" -> fixed

- git switch main && git merge fix/R-1-expiry

- git tag -a v0.1.1 -m "expiry fix"

Twelve commands, one requirement, one test, one review, one tag. Every failure in the opening story is structurally excluded.

## Practical Software Engineering Example

### LibMS Implementation Setup (Weeks 4–8)

Repository and workflow: one Git repository; trunk-based with short feature branches; PR review mandatory; module ownership (S1 data/services, S2 web/UI, S3 tests/integration) with cross-review so no module has a single knowledgeable owner (risk R3, Ch. 8).

Standards and gates: the §13.3 standard; black + ruff + mypy + pytest in make build; no merge on red.

Security baseline: parameterized queries everywhere; argon2 password hashing; server-side role checks for waiver (R-15); secrets in environment variables; .env gitignored; member data excluded from logs.

Integration: continuous from week 5 (Ch. 7's early-integration decision) — the two-counter concurrency proof runs against the integrated build, retiring risk R2.

Debt register: the deferred waiver audit report (Ch. 7/8 cut line) recorded with principal ≈ 1 person-week and interest ≈ small manual reconciliation each month; paydown trigger = v1.1.

Release: v1.0.0 tagged at week 10 after the configuration audit; release notes, migration + rollback procedure, user manual, ops runbook, and the handover pack delivered (O5).

## Numerical Example

### Example 1 — Technical Debt: Break-Even on Paying It Down

Concept: a shortcut saves time now but adds "interest" to every future change. Assumptions (illustrative): taking the shortcut saves 2 days now; it adds 0.5 day to every subsequent change in that area; the area changes 8 times per year; refactoring it properly later costs 3 days.

- Interest per year   = 8 changes x 0.5 day = 4 days/year

- Refactor principal  = 3 days

- Break-even          = 3 / 4 = 0.75 year = 9 months

- Over 3 years: interest = 4 x 3 = 12 days ; net saving = 12 - 3 = 9 days

- Over 5 years: interest = 4 x 5 = 20 days ; net saving = 20 - 3 = 17 days

Interpretation: for a system that will live years (LibMS's handover horizon), paying down the debt is strongly positive after nine months. For a throwaway script, it never pays. Limits: change frequency and interest are estimates; record them in the debt register and revise with actuals.

### Example 2 — The Cost of Reviewing Everything

Assumptions: the team produces 1,200 changed lines per week; effective review speed is 200 lines/hour; three developers work 40 hours/week each.

- Review effort = 1200 / 200 = 6 hours/week

- Team capacity = 3 x 40 = 120 hours/week

- Review share  = 6 / 120 = 5% of capacity

Interpretation: reviewing every change costs about 5% of capacity — compare that with Chapter 1's escalation (a defect found after release costs orders of magnitude more) and Chapter 8's week-5 drift. Limits: 200 lines/hour is a commonly cited effective rate; large changes review poorly, so keep PRs small.

## Comparison

### Refactoring vs Rewriting vs Debugging

| Dimension | Refactoring | Rewriting | Debugging |
| --- | --- | --- | --- |
| Behavior | Preserved | May change | Corrected to intended |
| Scope | Internal structure | Replace implementation | Fix a specific cause |
| Safety net | Existing tests | New tests needed | Reproduce + regression |
| Risk | Low with tests | High | Low if cause is found |

### Merge vs Rebase

| Dimension | Merge | Rebase |
| --- | --- | --- |
| History | Preserves both lines + merge commit | Rewrites commits onto a new base (linear) |
| Shared branches | Safe | Never rebase shared/public history |
| Traceability | Explicit integration point | Cleaner but rewritten |

### Inspection vs Peer Review vs Pairing

| Dimension | Inspection | Peer review (PR) | Pair programming |
| --- | --- | --- | --- |
| Formality | High (roles, checklist, log) | Medium | Continuous, informal |
| Timing | Scheduled on critical items | Before every merge | During writing |
| Cost | Highest | Moderate | Two people continuously |
| Best for | Fines, authorization | Default for all changes | Novel/complex logic, transfer |

### Centralized vs Distributed VCS

| Dimension | Centralized | Distributed (Git) |
| --- | --- | --- |
| History location | Server | Every clone |
| Offline work | Limited | Full |
| Branching cost | Heavier | Cheap, local |

## Advantages and Limitations

Advantages: standards and reviews make three authors read as one and survive handover; defensive and secure coding prevent whole defect classes; SCM makes every change attributable, reversible, and auditable; builds become reproducible; refactoring with tests keeps the deterioration curve flat (Ch. 1).

Limitations, honestly: discipline costs time (review ≈5% of capacity, standards enforcement, build maintenance); over-defensive code adds noise; refactoring without tests is risky; branching strategy misfit creates either chaos (long-lived branches) or churn (excessive ceremony); and tools do not create judgment — Git records a bad decision as faithfully as a good one.

## Common Beginner Mistakes

- "Implementation is where design happens." Design already decided; deviations go through change control.

- "Standards are optional style preferences." They are the shared units that let parts fit and successors read.

- Bare except: / swallowed errors. Hides bugs; the failure resurfaces elsewhere.

- String-concatenated SQL. Injection; always parameterize.

- Secrets in the repository. History is forever; rotate and remove properly.

- Authorization only in the UI. Server-side enforcement on every request (R-15).

- Refactoring and feature work in one change. When behavior breaks, cause is untraceable.

- Refactoring without tests. No safety net; behavior drifts silently.

- Big-bang integration at the end. Team A's week-8 disaster.

- Long-lived branches / zip sharing. Divergence and lost work.

- Rebasing or force-pushing shared branches. Destroys teammates' history.

- No tag, no audit, no rollback. Nobody knows what is deployed or how to undo it.

Find the Mistake. Review this code and name four defects: ```python

def get_member(user_input): try:

q = "SELECT * FROM member WHERE id = '" + user_input + "'"

return cursor.execute(q).fetchone()

except:

return None

```

(Answers: SQL injection via concatenation; bare except:; swallowing the error and returning None so callers cannot distinguish "not found" from "database down"; no input validation/logging.)

```
## Academic Perspective

Definitions to reproduce: SCM and its four functions; configuration item; baseline; refactoring (behavior-preserving); technical debt; defensive programming; coding standard.

High-frequency long answers: "Explain SCM activities with a diagram"; "Explain coding standards and code review"; "Explain exception handling and defensive programming with examples"; "Explain refactoring and technical debt"; "Explain version control and branching strategies."

Traps that separate grades: refactoring ≠ rewriting (behavior preserved); baseline ≠ frozen (change-controlled); merge vs rebase and the shared-history rule; git revert vs git reset --hard; parameterization vs escaping; authentication vs authorization; inspection vs walkthrough vs pairing; debt is not always bad — unrecorded debt is.

Industry perspective: the working set is a Git host with PR review, a formatter/linter/type-checker in CI, pinned dependencies, semantic versioning, and tagged releases with rollback. The vocabulary is universal; the discipline is what distinguishes a maintainable codebase from a legacy nightmare.

## Practical Application

Exercise (Apply). For your project: write a one-page coding standard; implement one module with docstrings, type hints, guard clauses, and domain exceptions; add a security check (parameterized query + server-side role check); create a Git repository with .gitignore, make three commits with requirement-referencing messages on a feature branch, open a self-reviewed PR against the checklist, merge, and tag v0.1.0; write a Makefile build that runs lint and tests; record one technical-debt item with principal, interest, and paydown trigger; compute the debt break-even.

### Laboratory Exercise 13 — Version Control, Standards, and Build

- Objective: Operate Git-based configuration management with standards and an automated local build — portfolio item 18.

- Background theory: §13.3–13.16; Chapters 6, 10–12 artifacts.

- Required tools: Git; Python; a linter/formatter (ruff/black); pytest; a Git host (or a local bare repository).

- Procedure: (1) Initialize the repo; add .gitignore; commit the skeleton. (2) Write the coding standard. (3) Create a feature branch; implement one module to standard with tests. (4) Run make build; fix findings. (5) Open a PR; a classmate reviews against the checklist; address findings. (6) Create a deliberate conflicting change on two branches; resolve the conflict by consulting the requirement. (7) Merge, tag v0.1.0, and write release notes. (8) Run a configuration audit: does the built artifact match the tag? (9) Record one debt item and compute break-even.

- Expected output: repository with ≥ 6 commits and a merge; standard document; PR review record; conflict resolution; tag + release notes; build script; debt entry.

- Sample reference output (excerpt): Commit R-06: cap fine at replacement price; PR checklist all green; conflict on RATE_PER_DAY resolved to 1 per R-06; tag v0.1.0; debt: waiver audit report, principal 1 pw, interest 0.2 day/month, paydown v1.1.

- Viva questions: What are SCM's four functions? Baseline vs frozen? Merge vs rebase on shared branches? Why parameterize SQL? Why is refactoring safe only with tests?

- Assessment criteria (10): repository hygiene and history (2), standards adherence (2), review record (2), conflict resolution correctness (2), build/tag/audit (2).

## Practice Questions

### Very Short Answer (1–2 marks)

- Name the four SCM functions.

- Define a configuration item and a baseline.

- What is refactoring? What must it preserve?

- Define technical debt.

- Why is a bare except: dangerous?

- What does git revert do that git reset --hard does not?

- What do the three parts of semantic versioning mean?

### Short Answer (4–5 marks)

- Explain how design artifacts map to code, with three examples.

- Explain defensive programming with a guard-clause example.

- Explain three secure-coding practices with code.

- Compare inspection, peer review, and pair programming.

- Explain the debugging method and why shotgun debugging fails.

- Explain merge conflicts and how they should be resolved.

### Long Answer (10–15 marks)

- Explain software configuration management in detail: identification, change control, status accounting, audit, baselines, and how Git implements them.

- Explain coding standards, readability, documentation, and code-quality mechanisms including static analysis and reviews.

- Explain exception handling, defensive programming, and secure coding with code examples.

- Explain refactoring and technical debt; describe integration approaches and build automation with a reproducible-build example.

### Comparison Questions

- Refactoring vs rewriting vs debugging.

- Merge vs rebase.

- Centralized vs distributed version control.

### Application-Based Questions

- Two developers overwrite each other's fixes via shared zips. Design the SCM workflow that prevents it.

- A dues report concatenates user input into SQL. Show the vulnerability, the fix, and the review checklist item that catches it.

- A shortcut saves 2 days but adds 0.5 day per change with 8 changes/year; refactoring costs 3 days. Decide and justify with break-even.

### MCQs (with answers and explanations)

- SCM's four functions include: (a) coding, testing, deploying (b) identification, control, status accounting, audit (c) design, review, merge (d) plan, estimate, track.

- A baseline is: (a) frozen forever (b) reviewed and change-controlled (c) a draft (d) a branch.

- Git is: (a) centralized (b) distributed (c) a build tool (d) a linter.

- git commit differs from git push because commit: (a) uploads to the server (b) records locally (c) merges (d) tags.

- A merge conflict occurs when: (a) two branches exist (b) the same lines changed in both (c) tests fail (d) a tag exists.

- SQL injection is prevented primarily by: (a) escaping output (b) parameterized queries (c) HTTPS (d) hashing.

- Refactoring must preserve: (a) performance (b) external behavior (c) file names (d) line count.

- Technical debt is best described as: (a) any bug (b) future cost from expedient choices (c) unpaid invoices (d) missing tests only.

- Authorization must be enforced: (a) in the UI only (b) server-side on every request (c) in the database only (d) by the user.

- In semver, a breaking change increments: (a) PATCH (b) MINOR (c) MAJOR (d) the tag name.

Answer key: 1-b (§13.14). 2-b (§13.14). 3-b (§13.15). 4-b (§13.15). 5-b (§13.15). 6-b (§13.8). 7-b (§13.11). 8-b (§13.11). 9-b (§13.8). 10-c (§13.16).

### University-Examination-Style Questions

(Generated in common undergraduate patterns — not verified past-paper questions.)

- What is software configuration management? Explain its activities and baselines with a diagram. (12)

- Explain coding standards, code reviews, and code quality. (10)

- Explain exception handling and defensive programming with examples. (10)

- Write short notes: (i) refactoring (ii) technical debt (iii) Git branching and merging. (3×4)

## Numerical Exercises

Exercise 1 (Debt). A shortcut saves 1 day; it adds 0.25 day to each of 12 changes/year; refactoring costs 2 days. Compute annual interest, break-even in months, and 5-year net saving.

- Hint 1: Interest = 12 × 0.25.

- Hint 2: Break-even = 2 ÷ interest (years) → ×12.

- Hint 3: 5-year interest − principal.

- Final solution: Interest 3 days/year; break-even 2/3 year = 8 months; 5-year interest 15 days, net saving 13 days. Pay it down for a long-lived system.

Exercise 2 (Review capacity). A team of 4 (40 h/week each) produces 2,000 changed lines/week; review rate 250 lines/hour. Compute weekly review hours and the share of capacity.

- Hint 1: 2000 ÷ 250.

- Hint 2: Capacity = 4 × 40.

- Hint 3: Share = hours ÷ capacity.

- Final solution: 8 hours/week; capacity 160 h; share 5%. Reviewing everything is affordable insurance.

Exercise 3 (Duplication). A 3,000-line codebase is 6% duplicated. Compute duplicated lines. If a rule exists in 3 copies and each edit costs 0.4 day, compare change effort with a single hidden implementation.

- Hint 1: 3000 × 0.06.

- Hint 2: 3 × 0.4 vs 1 × 0.4.

- Hint 3: Ratio.

- Final solution: 180 duplicated lines; 1.2 days vs 0.4 day → 3× effort, plus the risk of missing a copy (Ch. 10's fine-rate disaster).

## Diagram-Based Exercises

- Design This: Draw the design-to-release pipeline with both feedback loops; mark where SCM records exist (branch, commit, PR, tag).

- Design This: Draw a Git commit graph with main and two feature branches, one merge, and a tag; label HEAD.

- Find the Mistake: A workflow shows developers pushing directly to main with no review, no build gate, and long-lived branches. Identify three risks and redraw.

- Interpret: Given conflict markers showing RATE_PER_DAY = 2 vs = 1, explain how you decide the resolution and what artifact authorizes it.

## Case Study

### LibMS — Chapter 13 Installment: The Merge That Did Not Lose the Fix

Week 6. S1 branches feature/R-06-fine-cap and fixes the cap; S2 branches feature/R-12b-dues-phone (CR-01, Ch. 6). Both touch reports.py. Under the zip workflow, one fix would vanish; under Git, both histories exist and the merge surfaces a conflict on the fine-rate constant — S2's branch was cut before a rate discussion. The resolution is not a guess: R-06 says ₹1/day until the college changes it, so the team keeps 1, removes the markers, and commits the resolution with a message citing R-06.

The PR review catches a second issue: S2's dues query concatenates the member filter into SQL — the exact vulnerability from the opening story. It is parameterized before merge, and a checklist line is added so the class of defect is caught at review, not in production.

make build runs black, ruff, mypy, and pytest on every merge; integration from week 5 keeps the two-counter concurrency proof running against the integrated system (risk R2 retired, Ch. 8). The deferred waiver audit report sits in the debt register with principal, interest, and a v1.1 paydown trigger. At week 10, the release gate passes, v1.0.0 is tagged, the artifact is built from that tag, and the configuration audit confirms the deployed hash matches. The handover pack ships with it.

Every failure in the opening story is now structurally impossible: no lost fixes, no committed secrets, no injectable query, and an unambiguous answer to "which version is deployed."

Improve the Design. The team's PR checklist has no line about updating the UML model when a contract changes. Add that line and explain which Chapter 12 consistency rule it protects.

## Interview Questions

- "What is SCM and why does it matter?" — Identification, control, status accounting, audit; makes changes attributable, reversible, and deployable-with-certainty; baselines + change control.

- "How do you keep three developers consistent?" — Standards enforced by tooling, small PRs with checklists, shared build gate, continuous integration, module ownership with cross-review.

- "Refactoring vs rewriting?" — Behavior-preserving structural improvement with tests as a safety net vs replacing implementation; never mix refactor with feature work.

- "How do you handle a merge conflict?" — Understand both intents, consult the authoritative requirement, resolve deliberately, test, commit; never guess or force-push shared history.

- "Top secure-coding practices?" — Parameterized queries, input validation, server-side authorization, salted slow password hashing, secrets outside the repo, safe logging, pinned/scanned dependencies.

- "What is technical debt and when is it acceptable?" — Future interest from expedient choices; acceptable when deliberate, recorded, and scheduled for paydown — with break-even reasoning.

## Self-Check

Answer without notes; revisit the section shown if shaky.

- Can you map five design artifacts to code constructs? (§13.1)

- Can you write a coding standard and explain how it is enforced? (§13.3)

- Can you write correct exception handling and guard clauses? (§13.6–13.7)

- Can you show a SQL injection and its fix, plus server-side authorization? (§13.8)

- Can you run a PR review checklist and the debugging method? (§13.9–13.10)

- Can you refactor safely and compute a debt break-even? (§13.11, Numerical 1)

- Can you name SCM's four functions and explain baselines? (§13.14)

- Can you branch, merge, resolve a conflict by requirement, tag, and audit? (§13.15–13.16)

## Connection With Previous and Next Chapters

Chapters 10–12 decided what to build and how it is structured; this chapter built it under control — standards, reviews, security, builds, Git, releases, and the handover pack. But "the build passes" is not the same as "the software is correct." How do we systematically design tests that reveal defects, measure coverage, and prove the fine rule, the concurrency guard, and the hold-expiry behavior actually work? Chapter 14 — Software Testing and Test Case Design — supplies the testing lifecycle, black-box and white-box techniques, and cyclomatic complexity, turning the worked examples and state transitions of earlier chapters into executable verification.

## Learning Objectives (recorded)

- Transform design into code systematically, and select a programming language against stated criteria.
- Apply coding standards and conventions, write readable, documented code, and structure modular, reusable components.
- Implement exception/error handling, defensive programming, and secure coding fundamentals.
- Run code inspections, peer reviews, and pair programming; apply a systematic debugging method.
- Perform refactoring, recognize and manage technical debt, and assess code quality with static analysis.
- Integrate components and automate builds reproducibly.
- Explain and operate software configuration management: configuration items, identification, change control, baselines, status accounting, and audits.
- Use Git for version control, branching, merging, and conflict resolution; apply release management and documentation practices.

## Key Takeaways (recorded)

- Implementation translates design into code faithfully, in a language chosen against stated criteria, under standards enforced by tooling rather than memory. Readable, documented, modular code with domain exceptions, boundary validation, and secure practices (parameterized queries, server-side authorization, salted hashing, secrets outside the repo) prevents whole defect classes. Reviews — formal inspection for critical modules, PR review for everything, pairing for novel logic — cost about 5% of capacity and catch defects at sentence-price. Debugging is a method, not a guess; refactoring is behavior-preserving and requires tests; technical debt is acceptable only when recorded with principal, interest, and a paydown trigger. Integration is continuous rather than big-bang, and builds are reproducible from pinned dependencies. SCM — identification, change control, status accounting, audit — is realized concretely in Git: branches for parallel work, reviews before merge, conflicts resolved by requirement, tags for releases, and an audit proving the deployed artifact matches the tag. For LibMS, this machinery makes the lost fix, the committed secret, the injectable query, and the unknown deployed version structurally impossible — and produces the handover pack that lets next year's team continue.
- Implementation is translation of design; deviations go through change control, not silently into code.
- Standards + automated gates make three authors read as one and survive handover.
- Handle exceptions specifically; never swallow; translate at boundaries; fail fast on programmer errors.
- Validate at trust boundaries; parameterize SQL; enforce authorization server-side; keep secrets out of the repo.
- Review everything (≈5% of capacity); inspect critical modules; pair on novel logic.
- Debug by method: reproduce, isolate, hypothesize, fix the cause, verify, prevent.
- Refactor only with tests and never alongside feature work; record debt with principal and interest.
- Integrate continuously; build reproducibly from pinned dependencies.
- SCM = identification, control, status accounting, audit; baselines change only through control.

## Self-Assessment (recorded)

- 1 Implementation: Transforming Design into Code
- 2 Programming Language Selection
- 3 Coding Standards and Conventions
- 4 Code Readability and Documentation
- 5 Modular Programming and Reusable Code
- 6 Exception and Error Handling
- 7 Defensive Programming
- 8 Secure Coding Fundamentals
- 9 Code Inspection, Peer Review, and Pair Programming
- 10 Debugging

