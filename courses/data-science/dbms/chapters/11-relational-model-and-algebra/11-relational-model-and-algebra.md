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

### Lesson 11.3 — Relational Algebra: Selection, Projection and Sets

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-relational-algebra-selection-projection-and-sets.md`.

**Summary:** Use relational algebra to filter tuples, choose attributes, rename relations and combine compatible sets; translate logical operators into SQL.

**Objectives:**
- Explain relational algebra and its role in relational query processing.
- Distinguish selection, projection, rename, union, intersection, difference and Cartesian product.
- Evaluate expressions step by step and show intermediate relations.
- Check union compatibility and translate basic expressions into SQL.
- Explain SQL bag semantics, NULL behaviour and safe operator rewrites.

**Concepts:** Closure; selection (σ); projection (π); rename (ρ); union (∪); intersection (∩); difference (−); Cartesian product (×); union compatibility; relational set semantics versus SQL bag semantics; logical expressions versus physical execution plans.

**Worked example:** Evaluate π LearnerID, CourseID (σ CourseID = 501 (Enrolment)), showing the original relation, selected tuples and projected result.

**Practical exercise:** Complete six relational-algebra expressions, show each intermediate relation, and explain set compatibility, difference direction and Cartesian-product cardinality.

**Visual asset:** `assets/svg/03-basic-relational-algebra-operators.svg` — An Enrolment relation passes through selection and projection; set-operation results and Cartesian-product cardinality are also illustrated.

**Assessment:** Ten knowledge-check questions with answer guidance, including application and reasoning questions.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Relations, Attributes and Tuples | 01-relation-schema-and-tuples.svg | The diagram separates a relation schema (attribute names and domains) from its current relation instance (tuples), and identifies degree, cardinality and the unordered nature of a mathematical relation. |
| Keys and Integrity in the Relational Model | 02-relational-integrity-links.svg | Learner and Course parent tables expose primary keys. Enrolment references both keys and uses the learner-course pair as a composite primary key. A duplicate pair and a missing learner reference are shown as rejected examples. |
| Relational Algebra: Selection, Projection and Sets | 03-basic-relational-algebra-operators.svg | An Enrolment relation passes through selection and projection; a second panel shows union, intersection and directional difference, while a Cartesian-product panel calculates the number and degree of paired tuples. |
| Joins, Semi-Joins and Relational Division | 04-relational-joins-and-division.svg | Learner, Enrolment and a required-course set combine to return learners connected to every required course. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
