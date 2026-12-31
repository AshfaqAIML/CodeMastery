---
chapter_id: DBMS-CH14
chapter_number: 14
title: "Functional Dependencies and Advanced Normal Forms"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 300
order: 14
---

# Chapter 14 — Functional Dependencies and Advanced Normal Forms

## Chapter Overview

Extend practical normalisation into formal reasoning about keys, dependencies and decomposition so complex schemas can be reviewed rigorously.

## Why This Chapter Matters

Extend practical normalisation into formal reasoning about keys, dependencies and decomposition so complex schemas can be reviewed rigorously. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

300 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Represent functional dependencies and compute attribute closures.
- Find candidate keys and evaluate 3NF and BCNF conditions.
- Assess lossless-join and dependency-preservation properties.
- Recognise multivalued and join dependencies and explain 4NF and 5NF.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. functional dependencies and attribute closure
2. candidate-key derivation
3. 3NF and BCNF
4. lossless decomposition and dependency preservation
5. multivalued and join dependencies

## Lesson Architecture

### Lesson 14.1 — Functional Dependencies and Attribute Closure

**Summary:** Read a functional dependency as a rule about facts and compute attribute closure to discover what an attribute set determines.

**Objectives:**
- Explain functional dependencies and attribute closure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- X → Y means equal X values imply equal Y values
- Attribute closure repeatedly applies dependencies until no attributes are added
- Dependencies must come from business meaning, not a small sample

**Teaching sequence:**
1. Begin with the practical problem that functional dependencies and attribute closure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** For CourseRun(CourseID, Term, Room, Instructor), use stated dependencies to compute the closure of (CourseID, Term).

**Practical exercise:** Complete four closure calculations and explain one dependency that cannot be inferred from accidental sample equality.

**Common mistakes:** Memorising the name of functional dependencies and attribute closure without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of functional dependencies and attribute closure without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain functional dependencies and attribute closure, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-functional-dependency-closure.svg` — A starting attribute set gains dependent attributes in successive passes and is compared with the full schema.

### Lesson 14.2 — Candidate Keys, 3NF and BCNF

**Summary:** Derive candidate keys from dependencies and apply the formal tests for Third Normal Form and Boyce–Codd Normal Form.

**Objectives:**
- Explain candidate keys, 3nf and bcnf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A candidate key is a minimal attribute set whose closure contains all attributes
- 3NF checks every non-trivial dependency and prime-attribute status
- BCNF requires every non-trivial determinant to be a superkey

**Teaching sequence:**
1. Begin with the practical problem that candidate keys, 3nf and bcnf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A timetable has overlapping candidate keys and a room-to-instructor dependency; determine whether it satisfies 3NF and BCNF.

**Practical exercise:** Work through a supplied dependency set, submit all candidate keys and classify every dependency.

**Common mistakes:** Memorising the name of candidate keys, 3nf and bcnf without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of candidate keys, 3nf and bcnf without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain candidate keys, 3nf and bcnf, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-3nf-vs-bcnf-test.svg` — A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition.

### Lesson 14.3 — Lossless Decomposition and Dependency Preservation

**Summary:** Evaluate whether decomposed relations can reconstruct the original relation without spurious tuples and whether dependencies remain enforceable.

**Objectives:**
- Explain lossless decomposition and dependency preservation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A lossless join reconstructs exactly the original tuples
- A spurious tuple is an extra combination created by an unsafe join
- Dependency preservation allows constraints to be checked without rejoining

**Teaching sequence:**
1. Begin with the practical problem that lossless decomposition and dependency preservation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Decompose EmployeeDepartment(Employee, Department, Manager) and show how an incorrect join can create an employee-manager combination that never existed.

**Practical exercise:** Classify three proposed decompositions as lossless and dependency-preserving using small relation instances.

**Common mistakes:** Memorising the name of lossless decomposition and dependency preservation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of lossless decomposition and dependency preservation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain lossless decomposition and dependency preservation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-lossless-vs-dependency-preservation.svg` — One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local.

### Lesson 14.4 — Multivalued Dependencies, 4NF and 5NF

**Summary:** Recognise independent multivalued facts and join dependencies, then explain when Fourth and Fifth Normal Form reduce unnecessary combinations.

**Objectives:**
- Explain multivalued dependencies, 4nf and 5nf using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Multivalued dependencies represent independent sets of values
- 4NF requires non-trivial multivalued determinants to be superkeys
- 5NF addresses join dependencies that cannot be decomposed further safely

**Teaching sequence:**
1. Begin with the practical problem that multivalued dependencies, 4nf and 5nf is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A lecturer has independent language and project lists; combining both creates every language-project pair even when the facts are unrelated.

**Practical exercise:** Identify independent facts in two examples and decompose the relation; explain why the split removes a real dependency pattern.

**Common mistakes:** Memorising the name of multivalued dependencies, 4nf and 5nf without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of multivalued dependencies, 4nf and 5nf without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain multivalued dependencies, 4nf and 5nf, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-4nf-5nf-decomposition.svg` — Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs.

## Practical Activities

Analyse a supplier-and-parts schema, derive candidate keys, decompose it and prove that the decomposition preserves intended facts.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Functional Dependencies and Attribute Closure | 01-functional-dependency-closure.svg | A starting attribute set gains dependent attributes in successive passes and is compared with the full schema. |
| Candidate Keys, 3NF and BCNF | 02-3nf-vs-bcnf-test.svg | A dependency is checked for a superkey determinant, then the 3NF prime-attribute exception and stricter BCNF condition. |
| Lossless Decomposition and Dependency Preservation | 03-lossless-vs-dependency-preservation.svg | One panel tests whether decomposed relations rejoin to exactly the original tuples; another checks whether dependencies remain local. |
| Multivalued Dependencies, 4NF and 5NF | 04-4nf-5nf-decomposition.svg | Separate relations store a lecturer's language facts and project facts without generating redundant language-project pairs. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
