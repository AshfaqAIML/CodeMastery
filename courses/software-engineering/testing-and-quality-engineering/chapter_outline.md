# Testing & Quality Engineering — Chapter Outline

> Course ID `TESTING-AND-QUALITY-ENGINEERING` · domain `software-engineering` · 9 chapters · 35 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master testing and quality engineering: unit, integration, E2E, property-based testing, mutation testing, and the metrics and culture of reliable software. Building software that proves it works. The course is designed as a complete beginner-to-competency journey: What Quality Means → Unit Testing Fundamentals → Test-Driven Development, Honestly → Test Doubles and Boundaries → Beyond Units: Integration and End-to-End → Testing the Awkward Parts → Quality Metrics, Honestly → The Quality Workflow → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what software quality means and write tests that prove behaviour rather than mirror implementation.
- Apply the professional testing toolkit: unit, integration and end-to-end tests, chosen deliberately for each layer.
- Test the hard parts honestly: edge cases, doubles, async code and measuring coverage without worshipping it.
- Run a real quality workflow: CI, code review, debugging from failures and release gates a team can trust.

## Complete Chapter Index

### Chapter 1 — What Quality Means

- **Directory:** `chapters/01-what-quality-means`
- **Purpose:** Define quality in observable terms — correctness, confidence, changeability — and show how tests buy all three.
- **Learning objectives:**
  - Explain what quality engineering is and why it is a discipline, not a chore.
  - Quantify what defects cost at each stage and how tests shift that curve.
  - Explain tests as a way to state what the code promises.
  - Adopt the adversarial thinking that finds bugs before users do.
- **Concepts:** quality defined; the cost of bugs; tests as specifications; the testing mindset.
- **Lessons:**
  - 1. Introduction to Testing & Quality Engineering *(published)*
  - 2. The Real Cost of Bugs *(planned)*
  - 3. Tests as Executable Specifications *(planned)*
  - 4. The Testing Mindset *(planned)*
- **Practical work:** Learners fix a bug twice: once without tests, then again inside a test-first loop, and compare the experiences.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what quality engineering is and why it is a discipline, not a chore?

### Chapter 2 — Unit Testing Fundamentals

- **Directory:** `chapters/02-unit-testing-fundamentals`
- **Purpose:** Learn the craft's core: naming, arranging, asserting and writing tests that survive refactors.
- **Learning objectives:**
  - Structure arrange-act-assert tests that read like specifications.
  - Name tests by behaviour so failures explain the broken promise.
  - Isolate behaviours so a failure points to one broken thing.
  - Assert precisely so a failure message alone starts the diagnosis.
- **Concepts:** test anatomy; naming; one behaviour per test; assertions.
- **Lessons:**
  - 1. Anatomy of a Good Unit Test *(planned)*
  - 2. Naming Tests So They Teach *(planned)*
  - 3. One Behaviour at a Time *(planned)*
  - 4. Assertions That Fail Usefully *(planned)*
- **Practical work:** Learners write a test suite for a small library, then refactor the library and watch which tests survive.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Quality Means)
- **Expected competencies:** Can you, in your own words and without notes, structure arrange-act-assert tests that read like specifications?

### Chapter 3 — Test-Driven Development, Honestly

- **Directory:** `chapters/03-test-driven-development-honestly`
- **Purpose:** Practise the red-green-refactor loop properly, then discuss when TDD earns its ceremony and when it does not.
- **Learning objectives:**
  - Work the loop on a real requirement until it becomes muscle memory.
  - Explain how writing tests first improves interfaces, not just confidence.
  - Choose test-first deliberately for logic-heavy, volatile code.
  - Complete a timed kata cycle and reflect on where you fought the loop.
- **Concepts:** red-green-refactor; design pressure; TDD limits.
- **Lessons:**
  - 1. The Red-Green-Refactor Loop *(planned)*
  - 2. Tests as a Design Tool *(planned)*
  - 3. Where TDD Shines and Where It Fails *(planned)*
  - 4. Practising the Loop *(planned)*
- **Practical work:** Learners implement a small requirement twice — test-first and test-after — and compare designs honestly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Unit Testing Fundamentals)
- **Expected competencies:** Can you, in your own words and without notes, work the loop on a real requirement until it becomes muscle memory?

### Chapter 4 — Test Doubles and Boundaries

- **Directory:** `chapters/04-test-doubles-and-boundaries`
- **Purpose:** Replace slow or unreliable dependencies deliberately: the double family and the design boundaries that make code testable.
- **Learning objectives:**
  - Explain isolating the system under test and the costs of doing it.
  - Choose the right double and know when you are testing nothing but the mock.
  - Inject dependencies so logic can be tested without the world.
  - Recognise brittle mock suites and rebalance toward real collaborators.
- **Concepts:** fakes vs stubs vs mocks; dependency injection; over-mocking dangers.
- **Lessons:**
  - 1. What Test Doubles Are For *(planned)*
  - 2. Stubs, Fakes and Mocks, Sorted *(planned)*
  - 3. Boundaries That Make Testing Possible *(planned)*
  - 4. The Over-Mocking Smell *(planned)*
- **Practical work:** Learners break a test suite with an over-mocked refactor, then rebuild it with fakes at an honest boundary.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Test-Driven Development, Honestly)
- **Expected competencies:** Can you, in your own words and without notes, explain isolating the system under test and the costs of doing it?

### Chapter 5 — Beyond Units: Integration and End-to-End

- **Directory:** `chapters/05-beyond-units-integration-and-end-to-end`
- **Purpose:** Test the whole elephant: layers working together, real dependencies, and the deliberate mix the trophy-shaped strategy recommends.
- **Learning objectives:**
  - Place each test level by what it proves and what it costs.
  - Test seams and contracts with real databases and filesystems.
  - Cover the golden paths with the slowest, most honest level.
  - Adapt the pyramid and trophy debates to your project's real risks.
- **Concepts:** the test pyramid and trophy; integration tests; end-to-end tests; strategy choice.
- **Lessons:**
  - 1. Units, Integration, End-to-End *(planned)*
  - 2. Writing Integration Tests That Matter *(planned)*
  - 3. A Small Number of End-to-End Tests *(planned)*
  - 4. Choosing Your Shape *(planned)*
- **Practical work:** Learners convert an untested web app into a layered suite: units, one integration layer, and one happy-path e2e.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Test Doubles and Boundaries)
- **Expected competencies:** Can you, in your own words and without notes, place each test level by what it proves and what it costs?

### Chapter 6 — Testing the Awkward Parts

- **Directory:** `chapters/06-testing-the-awkward-parts`
- **Purpose:** Face the code every beginner fears testing: time, randomness, async flows and error paths.
- **Learning objectives:**
  - Enumerate boundaries, empties and extremes without guessing.
  - Control nondeterminism with clocks, seeds and doubles.
  - Test asynchronous flows deterministically and diagnose flaky waits.
  - Test errors, retries and rollback so failure is designed, not discovered.
- **Concepts:** edge cases; time and randomness; async testing; error paths.
- **Lessons:**
  - 1. Hunting Edge Cases Systematically *(planned)*
  - 2. Time and Randomness under Test *(planned)*
  - 3. Testing Async Code *(planned)*
  - 4. Proving the Failure Paths *(planned)*
- **Practical work:** Learners write tests for a rate-limiter with a clock double and an async queue with deterministic waits.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Beyond Units: Integration and End-to-End)
- **Expected competencies:** Can you, in your own words and without notes, enumerate boundaries, empties and extremes without guessing?

### Chapter 7 — Quality Metrics, Honestly

- **Directory:** `chapters/07-quality-metrics-honestly`
- **Purpose:** Measure quality without being fooled: coverage's meaning and limits, mutation testing, flakiness and defect analytics.
- **Learning objectives:**
  - Read coverage reports as a map of untested code, not a quality score.
  - Check whether your tests actually notice broken code.
  - Classify flakiness causes and fix them without deleting the test.
  - Analyse escaped bugs and add the test that would have caught each.
- **Concepts:** coverage; mutation testing; flaky tests; defect analysis.
- **Lessons:**
  - 1. Coverage: What It Proves and Doesn't *(planned)*
  - 2. Mutation Testing, Gently *(planned)*
  - 3. Dealing with Flaky Tests *(planned)*
  - 4. Learning from Defects That Escaped *(planned)*
- **Practical work:** Learners measure a suite's real strength with mutation testing and deflake one intentionally flaky test.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Testing the Awkward Parts)
- **Expected competencies:** Can you, in your own words and without notes, read coverage reports as a map of untested code, not a quality score?

### Chapter 8 — The Quality Workflow

- **Directory:** `chapters/08-the-quality-workflow`
- **Purpose:** Wire quality into daily practice: review culture, CI gates, debugging from failures and the release decision.
- **Learning objectives:**
  - Read code for testability, boundaries and missing cases.
  - Run the suite on every push and make the build trustworthy.
  - Triage failures fast and treat a red build as a stop sign.
  - Decide 'ready to ship' from evidence rather than optimism.
- **Concepts:** code review for quality; CI test gates; triage; release readiness.
- **Lessons:**
  - 1. Reviewing with a Quality Eye *(planned)*
  - 2. Continuous Integration Basics *(planned)*
  - 3. When CI Goes Red *(planned)*
  - 4. The Release Gate *(planned)*
- **Practical work:** Learners set up a CI pipeline for a small project with test gates, then practise triaging a failed build.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Quality Metrics, Honestly)
- **Expected competencies:** Can you, in your own words and without notes, read code for testability, boundaries and missing cases?

### Chapter 9 — Capstone and Final Assessment

- **Directory:** `chapters/09-capstone-and-final-assessment`
- **Purpose:** Rescue a deliberately broken project with a proper test suite and close the course with the consolidated assessment.
- **Learning objectives:**
  - Take a broken codebase to a tested, trustworthy state with evidence.
  - Walk through your tests as a specification of the rescued system.
  - Pass the consolidated assessment and choose your quality specialisation.
- **Concepts:** test-suite ownership; quality rescue; consolidated assessment.
- **Lessons:**
  - 1. The Quality Rescue Project *(planned)*
  - 2. Present the Suite *(planned)*
  - 3. Final Assessment and Next Steps *(planned)*
- **Practical work:** Learners take an untested, bug-ridden starter project and deliver it tested, passing and documented.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (The Quality Workflow)
- **Expected competencies:** Can you, in your own words and without notes, take a broken codebase to a tested, trustworthy state with evidence?

## Course Progression Map

```text
START
  ↓ 1. What Quality Means
  ↓ 2. Unit Testing Fundamentals
  ↓ 3. Test-Driven Development, Honestly
  ↓ 4. Test Doubles and Boundaries
  ↓ 5. Beyond Units: Integration and End-to-End
  ↓ 6. Testing the Awkward Parts
  ↓ 7. Quality Metrics, Honestly
  ↓ 8. The Quality Workflow
  ↓ 9. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners fix a bug twice: once without tests, then again inside a test-first loop, and compare the experiences.
- Chapter 2: Learners write a test suite for a small library, then refactor the library and watch which tests survive.
- Chapter 3: Learners implement a small requirement twice — test-first and test-after — and compare designs honestly.
- Chapter 4: Learners break a test suite with an over-mocked refactor, then rebuild it with fakes at an honest boundary.
- Chapter 5: Learners convert an untested web app into a layered suite: units, one integration layer, and one happy-path e2e.
- Chapter 6: Learners write tests for a rate-limiter with a clock double and an async queue with deterministic waits.
- Chapter 7: Learners measure a suite's real strength with mutation testing and deflake one intentionally flaky test.
- Chapter 8: Learners set up a CI pipeline for a small project with test gates, then practise triaging a failed build.
- Chapter 9: Learners take an untested, bug-ridden starter project and deliver it tested, passing and documented.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Testing & Quality Engineering terminology (for example: quality defined, the cost of bugs, tests as specifications, the testing mindset, test anatomy, naming, one behaviour per test, assertions) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Test Driven Development: By Example, by Kent Beck — the classic on the red-green-refactor loop.
- Unit Testing Principles, Practices and Patterns, by Vladimir Khorikov — for what to test and how.
- xUnit Test Patterns (xunitpatterns.com) — the reference on test doubles and smells.
- The Testing Trophy essays by Kent C. Dodds (kentcdodds.com) — for the integration-heavy strategy debate.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches testing and quality as an engineering discipline. Process management and team ceremonies belong to the Software Engineering course; CI/CD platform setup in depth belongs to the DevOps course — this course owns the tests themselves and the quality workflow.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **9** (programme limit is 25 — within limit).
