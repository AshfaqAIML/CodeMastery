---
chapter_id: DBMS-CH11
chapter_number: 11
title: "Relational Model and Algebra"
course_id: DBMS
status: in-progress
difficulty: "intermediate"
estimated_minutes: 240
order: 11
---

# Chapter 11 — Relational Model and Algebra

## Chapter Overview

Move from practical schema design to the formal relational model that explains what tables represent and why relational query operations compose predictably.

## Why This Chapter Matters

Move from practical schema design to the formal relational model that explains what tables represent and why relational query operations compose predictably. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Describe a relation in terms of attributes, domains and tuples.
- Identify candidate keys and integrity rules that make tuples valid.
- Apply selection, projection, rename and set operations to small relations.
- Use joins and division to express multi-table and for-all query requirements.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. relation schemas and tuple sets
2. domains, keys and integrity constraints
3. relational algebra operators
4. joins, semi-joins and division

## Lesson Architecture

### Lesson 11.1 — Relations, Attributes and Tuples

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/01-relations-attributes-and-tuples.md`.

**Summary:** Explain the formal relation model and distinguish a relation schema, a tuple, an attribute, a domain and a relation instance.

**Objectives:**
- Explain relations, attributes and tuples using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A schema defines named attributes and their domains
- A tuple maps each attribute to one value
- The mathematical relation is unordered and set-based; SQL commonly has bag semantics

**Teaching sequence:**
1. Begin with the practical problem that relations, attributes and tuples is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** For Learner(LearnerID, Name, JoinDate), identify the schema, one tuple, each domain and the current relation instance.

**Practical exercise:** Write Course and Enrolment schemas, then classify statements about row order, duplicates and NULL.

**Common mistakes:** Memorising the name of relations, attributes and tuples without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of relations, attributes and tuples without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain relations, attributes and tuples, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-relation-schema-and-tuples.svg` — The diagram separates a relation schema (attribute names and domains) from its current relation instance (tuples), and identifies degree, cardinality and the unordered nature of a mathematical relation.

### Lesson 11.2 — Keys and Integrity in the Relational Model

**Summary:** Explain superkeys, candidate keys, primary keys and referential integrity as formal rules on valid relation instances.

**Objectives:**
- Explain keys and integrity in the relational model using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A superkey uniquely identifies a tuple
- A candidate key is a minimal superkey
- Foreign-key values must resolve to an allowed parent key

**Teaching sequence:**
1. Begin with the practical problem that keys and integrity in the relational model is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** In Enrolment(LearnerID, CourseID, EnrolledAt), determine whether LearnerID alone or the pair (LearnerID, CourseID) identifies one row.

**Practical exercise:** Classify eight candidate tuples as valid or invalid and justify each result using key or reference rules.

**Common mistakes:** Memorising the name of keys and integrity in the relational model without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of keys and integrity in the relational model without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain keys and integrity in the relational model, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-relational-integrity-links.svg` — A parent Learner relation supplies a key; Enrolment rows reference that key. Duplicate identifiers and missing references are invalid.

### Lesson 11.3 — Relational Algebra: Selection, Projection and Sets

**Summary:** Evaluate selection, projection, rename, union, difference and Cartesian product as operations that transform relations.

**Objectives:**
- Explain relational algebra: selection, projection and sets using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Selection filters tuples using a predicate
- Projection retains chosen attributes and removes duplicates under set semantics
- Union and difference require compatible input schemas

**Teaching sequence:**
1. Begin with the practical problem that relational algebra: selection, projection and sets is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Evaluate σCourse='DBMS'(Enrolment), then project LearnerID and CourseID; show each intermediate result.

**Practical exercise:** Complete six relational-algebra expressions and show the intermediate relation after every operator.

**Common mistakes:** Memorising the name of relational algebra: selection, projection and sets without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of relational algebra: selection, projection and sets without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain relational algebra: selection, projection and sets, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-basic-relational-algebra-operators.svg` — The visual shows selection filtering tuples, projection retaining chosen attributes, and set operators combining compatible relations.

### Lesson 11.4 — Joins, Semi-Joins and Relational Division

**Summary:** Use relational joins to combine related tuples and relational division to express requirements involving all members of a set.

**Objectives:**
- Explain joins, semi-joins and relational division using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Joins combine tuples that satisfy a matching predicate
- Semi-joins and anti-joins test whether matches exist
- Division represents a for-all requirement over a related set

**Teaching sequence:**
1. Begin with the practical problem that joins, semi-joins and relational division is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Find every learner enrolled in all three required safety modules and show which learners satisfy every required pair.

**Practical exercise:** Given Learner, Enrolment and RequiredCourse relations, calculate the division result and write the equivalent SQL query shape.

**Common mistakes:** Memorising the name of joins, semi-joins and relational division without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of joins, semi-joins and relational division without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain joins, semi-joins and relational division, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-relational-joins-and-division.svg` — Learner, Enrolment and a required-course set combine to return learners connected to every required course.

## Practical Activities

Use a training-centre dataset to evaluate relational algebra expressions by hand, then translate the expressions into equivalent SQL shapes.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Relations, Attributes and Tuples | 01-relation-schema-and-tuples.svg | The table shows typed attributes, key identity and individual tuples, while a side label distinguishes schema from instance. |
| Keys and Integrity in the Relational Model | 02-relational-integrity-links.svg | A parent Learner relation supplies a key; Enrolment rows reference that key. Duplicate identifiers and missing references are invalid. |
| Relational Algebra: Selection, Projection and Sets | 03-basic-relational-algebra-operators.svg | The visual shows selection filtering tuples, projection retaining chosen attributes, and set operators combining compatible relations. |
| Joins, Semi-Joins and Relational Division | 04-relational-joins-and-division.svg | Learner, Enrolment and a required-course set combine to return learners connected to every required course. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/


### Lesson 11.2 — Keys and Integrity in the Relational Model

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/02-keys-and-integrity-in-the-relational-model.md`.

**Summary:** Explain superkeys, candidate keys, primary and alternate keys, composite keys and foreign keys as formal rules that determine whether relation instances are valid.

**Objectives:**
- Distinguish superkeys, candidate keys, primary keys, alternate keys, composite keys and foreign keys.
- Test whether an attribute set is unique and minimal.
- Explain entity integrity and referential integrity.
- Implement and test key and reference constraints in PostgreSQL.

**Concepts:** Superkeys and minimal candidate keys; selected primary and alternate keys; composite, natural and surrogate keys; functional-dependency intuition; entity integrity; referential integrity; UNIQUE, NOT NULL, CHECK and FOREIGN KEY constraints; nullable references and referential actions.

**Worked example:** In Enrolment(LearnerID, CourseID, EnrolledAt), determine why (LearnerID, CourseID) is a candidate key when one enrolment per learner-course pair is allowed, and why the key must change if re-enrolment is permitted.

**Practical exercise:** Classify eight candidate enrolment rows and a parent deletion operation using composite-key, NOT NULL and foreign-key rules.

**Visual asset:** `assets/svg/02-relational-integrity-links.svg` — Learner and Course parent keys referenced by Enrolment, with valid and rejected cases.

**Assessment:** Ten knowledge-check questions with answer guidance and PostgreSQL constraint-failure demonstrations.
