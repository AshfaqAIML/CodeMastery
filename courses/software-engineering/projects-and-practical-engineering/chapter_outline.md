# Projects & Practical Engineering — Chapter Outline

> Course ID `PROJECTS-AND-PRACTICAL-ENGINEERING` · domain `software-engineering` · 10 chapters · 39 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Apply everything you have learned: scope, design, build, ship, and operate complete software projects — the capstone of practical engineering. Build real systems end to end. The course is designed as a complete beginner-to-competency journey: Why Projects Are Different from Tutorials → From Idea to Specification → Designing before Coding → Building in Small Slices → Working with Existing Codebases → Refactoring as You Go → Reviews, Feedback and Collaboration → Debugging Systems, Not Just Lines → Shipping and Maintaining → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Take a software project from vague idea to a specified, planned and shipped small product.
- Apply the practical engineering skills tutorials skip: requirements, structure, refactoring, reviews and working with existing code.
- Deliver a working project with a README, tests, clean history and an honest retrospective.
- Work with a real codebase: read, navigate, debug and make a safe change without breaking it.

## Complete Chapter Index

### Chapter 1 — Why Projects Are Different from Tutorials

- **Directory:** `chapters/01-why-projects-are-different-from-tutorials`
- **Purpose:** Name the gap honestly: tutorials end where engineering begins, and this course crosses it with a real project as the vehicle.
- **Learning objectives:**
  - Explain what practical engineering adds beyond working code.
  - Explain why following steps differs from building, and how to escape the gap.
  - List the non-code deliverables every shipped project needs.
  - Choose your project vehicle and set up the working agreement.
- **Concepts:** the tutorial trap; what real projects add; how this course runs.
- **Lessons:**
  - 1. Introduction to Projects & Practical Engineering *(published)*
  - 2. The Tutorial Trap *(planned)*
  - 3. What a Real Project Actually Requires *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners audit two of their own tutorial-era projects against a production-readiness checklist and count the gaps.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what practical engineering adds beyond working code?

### Chapter 2 — From Idea to Specification

- **Directory:** `chapters/02-from-idea-to-specification`
- **Purpose:** Convert a vague want into something buildable: scope, user stories, requirements and the honest cut line.
- **Learning objectives:**
  - Move from 'I want to build X' to a written problem and user.
  - Write small, testable statements of what the software must do.
  - Choose what version one genuinely contains and write down what it does not.
  - Specify completion criteria before starting so 'done' is objective.
- **Concepts:** scoping; user stories; requirements; MVP thinking.
- **Lessons:**
  - 1. Turning an Idea into a Plan *(planned)*
  - 2. User Stories and Requirements *(planned)*
  - 3. Scope: The Art of the Cut *(planned)*
  - 4. Defining Done *(planned)*
- **Practical work:** Learners write a one-page specification for their course project and defend its cut line in review.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (Why Projects Are Different from Tutorials)
- **Expected competencies:** Can you, in your own words and without notes, move from 'I want to build X' to a written problem and user?

### Chapter 3 — Designing before Coding

- **Directory:** `chapters/03-designing-before-coding`
- **Purpose:** Sketch the architecture a beginner can actually hold: data model, components, file layout and the plan for change.
- **Learning objectives:**
  - Choose the entities and fields your features need and sketch their relationships.
  - Break the behaviour into parts small enough to build and test alone.
  - Organise a repository so the next change has an obvious home.
  - Predict likely changes and keep the design soft where they will land.
- **Concepts:** data-first design; component sketches; project layout; planning for change.
- **Lessons:**
  - 1. Design the Data First *(planned)*
  - 2. Sketch the Components *(planned)*
  - 3. A File Layout That Scales *(planned)*
  - 4. Planning for What Will Change *(planned)*
- **Practical work:** Learners draw their project's data model and component sketch on paper and walk a feature request across it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (From Idea to Specification)
- **Expected competencies:** Can you, in your own words and without notes, choose the entities and fields your features need and sketch their relationships?

### Chapter 4 — Building in Small Slices

- **Directory:** `chapters/04-building-in-small-slices`
- **Purpose:** Learn the delivery rhythm professionals use: vertical slices, walking skeletons, frequent working versions.
- **Learning objectives:**
  - Build the thinnest end-to-end version that proves the design.
  - Deliver user-visible value slice by slice instead of layer by layer.
  - Apply the small-steps loop so the project is runnable at every point.
  - Track real progress by what works, not by what was written.
- **Concepts:** walking skeleton; vertical slices; iteration; milestones.
- **Lessons:**
  - 1. Start with a Walking Skeleton *(planned)*
  - 2. Slice Work Vertically *(planned)*
  - 3. Keep It Working *(planned)*
  - 4. Milestones and Honest Progress *(planned)*
- **Practical work:** Learners build their project's walking skeleton in week one, then deliver one working slice per session.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Designing before Coding)
- **Expected competencies:** Can you, in your own words and without notes, build the thinnest end-to-end version that proves the design?

### Chapter 5 — Working with Existing Codebases

- **Directory:** `chapters/05-working-with-existing-codebases`
- **Purpose:** Face the fear every beginner has: an unfamiliar project with a thousand files — and learn the systematic way in.
- **Learning objectives:**
  - Get an unfamiliar project running before understanding it.
  - Locate the entry points, data flow and the change you need to make.
  - Read the least code needed to make your change safely.
  - Land a small change with tests and a clean review.
- **Concepts:** codebase orientation; running the thing first; reading strategically; safe first change.
- **Lessons:**
  - 1. Before You Read: Run It *(planned)*
  - 2. Finding Your Way Around *(planned)*
  - 3. Reading Code Strategically *(planned)*
  - 4. Your First Safe Change *(planned)*
- **Practical work:** Learners onboard onto a real open-source project: run it, navigate it, and land a one-line change through its process.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Building in Small Slices)
- **Expected competencies:** Can you, in your own words and without notes, get an unfamiliar project running before understanding it?

### Chapter 6 — Refactoring as You Go

- **Directory:** `chapters/06-refactoring-as-you-go`
- **Purpose:** Keep the project healthy without stopping the world: smells, safe refactorings and the discipline of doing them continuously.
- **Learning objectives:**
  - Name the smells that predict tomorrow's slowdowns.
  - Apply extract-rename-simplify moves safely and one at a time.
  - Refactor only as fast as your tests can confirm behaviour.
  - Recognise when cleaning up is procrastination in disguise.
- **Concepts:** code smells; small refactorings; tests as safety net; when to refactor.
- **Lessons:**
  - 1. Smells: What Bad Code Feels Like *(planned)*
  - 2. Small Refactorings That Add Up *(planned)*
  - 3. Refactor under a Safety Net *(planned)*
  - 4. When Refactoring Is a Mistake *(planned)*
- **Practical work:** Learners refactor their own project three times during the course, with before/after evidence of improved clarity.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Working with Existing Codebases)
- **Expected competencies:** Can you, in your own words and without notes, name the smells that predict tomorrow's slowdowns?

### Chapter 7 — Reviews, Feedback and Collaboration

- **Directory:** `chapters/07-reviews-feedback-and-collaboration`
- **Purpose:** Practise the human side of engineering: asking for help well, receiving review, giving review and writing for teammates.
- **Learning objectives:**
  - Present changes so a reviewer can judge them in minutes.
  - Extract value from criticism and answer it with code or reasons.
  - Give specific, technical, kind reviews that improve the code and the person.
  - Write the README, comments and notes the next person actually needs.
- **Concepts:** code review; asking good questions; giving feedback; documentation.
- **Lessons:**
  - 1. Pull Requests That Invite Review *(planned)*
  - 2. Receiving Feedback like a Professional *(planned)*
  - 3. Reviewing Others Kindly *(planned)*
  - 4. Writing for Your Teammates *(planned)*
- **Practical work:** Learners exchange peer reviews of their project PRs twice during the course with structured checklists.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Refactoring as You Go)
- **Expected competencies:** Can you, in your own words and without notes, present changes so a reviewer can judge them in minutes?

### Chapter 8 — Debugging Systems, Not Just Lines

- **Directory:** `chapters/08-debugging-systems-not-just-lines`
- **Purpose:** Level up from line-debugging to system-debugging: hypothesis discipline, logs, and the tools that find real causes.
- **Learning objectives:**
  - Turn 'it's broken' into a testable guess and a next experiment.
  - Add logs that tell the story of a run and read them like one.
  - Find the failing layer fast by halving the possibilities.
  - Apply the escalation ladder from rubber duck to issue tracker.
- **Concepts:** hypothesis-driven debugging; logging; binary search on behaviour; rubber-duck discipline.
- **Lessons:**
  - 1. Debug with a Hypothesis *(planned)*
  - 2. Logs Are Your Story *(planned)*
  - 3. Narrowing the Search Space *(planned)*
  - 4. When You're Stuck: Getting Unstuck *(planned)*
- **Practical work:** Learners fix three seeded system-level bugs in their project with time-boxed, written hypotheses.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Reviews, Feedback and Collaboration)
- **Expected competencies:** Can you, in your own words and without notes, turn 'it's broken' into a testable guess and a next experiment?

### Chapter 9 — Shipping and Maintaining

- **Directory:** `chapters/09-shipping-and-maintaining`
- **Purpose:** Cross the line from 'works on my machine' to shipped: packaging, deployment basics, versioning and maintenance posture.
- **Learning objectives:**
  - Produce a runnable artefact someone else can start without you.
  - Get the project running where users can reach it, without over-engineering.
  - Tag releases and write notes users can act on.
  - Plan issue handling, backups and the maintenance rhythm.
- **Concepts:** packaging; deployment basics; versioning and releases; maintenance.
- **Lessons:**
  - 1. Packaging Your Project *(planned)*
  - 2. Deploying Simply *(planned)*
  - 3. Releases and Version Notes *(planned)*
  - 4. Life after 1.0 *(planned)*
- **Practical work:** Learners ship their project to a real host, tag a 1.0 release and write a maintenance plan for the next six months.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Debugging Systems, Not Just Lines)
- **Expected competencies:** Can you, in your own words and without notes, produce a runnable artefact someone else can start without you?

### Chapter 10 — Capstone and Final Assessment

- **Directory:** `chapters/10-capstone-and-final-assessment`
- **Purpose:** Finish the course vehicle properly: a shipped, documented, tested project plus a retrospective that proves the learning.
- **Learning objectives:**
  - Assemble the shipped project, documentation and tests into a complete package.
  - Write honestly what worked, what failed and what you would change next time.
  - Pass the consolidated assessment and choose your next specialisation.
- **Concepts:** final delivery; retrospective; portfolio presentation.
- **Lessons:**
  - 1. The Final Deliverable *(planned)*
  - 2. The Retrospective *(planned)*
  - 3. Final Assessment and Next Steps *(planned)*
- **Practical work:** Learners present their project with a demo, a README, a repo history that reads well and an honest retrospective.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Shipping and Maintaining)
- **Expected competencies:** Can you, in your own words and without notes, assemble the shipped project, documentation and tests into a complete package?

## Course Progression Map

```text
START
  ↓ 1. Why Projects Are Different from Tutorials
  ↓ 2. From Idea to Specification
  ↓ 3. Designing before Coding
  ↓ 4. Building in Small Slices
  ↓ 5. Working with Existing Codebases
  ↓ 6. Refactoring as You Go
  ↓ 7. Reviews, Feedback and Collaboration
  ↓ 8. Debugging Systems, Not Just Lines
  ↓ 9. Shipping and Maintaining
  ↓ 10. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners audit two of their own tutorial-era projects against a production-readiness checklist and count the gaps.
- Chapter 2: Learners write a one-page specification for their course project and defend its cut line in review.
- Chapter 3: Learners draw their project's data model and component sketch on paper and walk a feature request across it.
- Chapter 4: Learners build their project's walking skeleton in week one, then deliver one working slice per session.
- Chapter 5: Learners onboard onto a real open-source project: run it, navigate it, and land a one-line change through its process.
- Chapter 6: Learners refactor their own project three times during the course, with before/after evidence of improved clarity.
- Chapter 7: Learners exchange peer reviews of their project PRs twice during the course with structured checklists.
- Chapter 8: Learners fix three seeded system-level bugs in their project with time-boxed, written hypotheses.
- Chapter 9: Learners ship their project to a real host, tag a 1.0 release and write a maintenance plan for the next six months.
- Chapter 10: Learners present their project with a demo, a README, a repo history that reads well and an honest retrospective.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Projects & Practical Engineering terminology (for example: the tutorial trap, what real projects add, how this course runs, scoping, user stories, requirements, MVP thinking, data-first design) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Pragmatic Programmer, 20th anniversary edition (Hunt and Thomas) — the working-engineer classic.
- Refactoring, 2nd edition, by Martin Fowler — for the refactoring chapters.
- The Testing & Quality Engineering course in this domain for testing depth.
- The Git course in this domain for the collaboration fundamentals this course exercises.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course is the integration layer: it assumes basic programming skill from any language course and teaches everything else a real project demands. Agile process management at team scale belongs to the Software Engineering course; algorithms belong to their own courses.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
