---
lesson_id: SQL-CH12-L01
title: "Consolidated Self-Assessment"
chapter_id: SQL-CH12
course_id: SQL
status: completed
difficulty: "advanced"
estimated_minutes: 70
order: 1
tags: "sql,self-assessment,course-review,learning-plan,skill-audit"
---

# Consolidated Self-Assessment

## Why This Lesson Matters

You have reached the final chapter. Before sitting a final assessment or choosing another course, you need to know what you can do independently and what still needs practice.

A **self-assessment** is a structured review of your own knowledge and practical ability. Think of it like checking a map before a long journey: you compare the route you planned with the places you can actually reach. It is not a way to praise yourself or criticise yourself. It is a way to decide what to practise next.

A **consolidated assessment** brings together the important outcomes from several chapters and checks whether you can use them together. It is like a driving test that checks steering, signs, parking, and road awareness in one journey rather than asking only whether you remember the names of the car parts.

This lesson helps you review all twelve chapters, examine the evidence in your capstone project, and build a small, realistic improvement plan before the mock final assessment.

## Learning Objectives

By the end of this lesson, you should be able to:

- Review the main competency from every chapter of the SQL course.
- Distinguish remembering a concept from applying it without help.
- Use a consistent rubric to rate your current ability.
- Support each rating with evidence from a query, exercise, explanation, or project.
- Identify skill gaps that could affect practical SQL work.
- Create a short practice plan with measurable completion checks.
- Decide when you are ready to attempt the mock final assessment.

## Prerequisites

You should have studied Chapters 1–11 and completed the SQL capstone project. You do not need to be perfect in every topic before starting this review. The purpose is to identify weaknesses before the mock assessment, not to hide them.

## Review Evidence, Not Confidence Alone

Confidence is how sure you feel. Evidence is what you can demonstrate. They can differ.

For example, you may feel confident about joins because the examples in a lesson looked familiar. But when asked to predict how many rows a LEFT JOIN returns, you may discover that you are multiplying rows accidentally. Your rating should reflect the query you can write and explain, not how familiar the lesson felt.

For every chapter, collect one piece of evidence:

- A query you wrote without copying the worked answer.
- A small exercise you completed and checked.
- A table design or transaction you can explain.
- A query plan you can read.
- A Python example that safely passes values to SQL.
- A capstone finding that another person can trace to a query and validation check.

Do not mark a skill as mastered because the code ran once. You should be able to explain what it does, recognise a common failure, and adapt it to a slightly different question.

## Use the Four-Level Self-Assessment Rubric

Rate each competency on a scale from 0 to 3:

| Score | Level | What it means | Evidence to look for |
|---:|---|---|---|
| 0 | Not yet | You cannot explain or perform the task yet | You need to restart the topic with a lesson or guided example |
| 1 | Guided | You can follow an example but need notes or help to reproduce it | You can complete it with prompts, corrections, or a reference |
| 2 | Independent | You can complete a normal task without step-by-step help | Your query or design works, and you can explain the main decisions |
| 3 | Transfer | You can adapt the skill to a new situation and explain trade-offs | You solve a changed problem, test the result, and identify limitations |

A score of 3 is not a claim that you know every advanced feature. It means you can transfer the skill to a new but related task. A score of 2 is a strong practical result for a normal beginner-to-intermediate course outcome.

Do not average every score and call the result a professional certification. The rubric is a learning tool. A high average can hide a critical weakness, such as unsafe UPDATE statements or SQL injection risk. Review the important skills individually.

## The Twelve-Chapter Competency Review

Use the following table as your course checklist. For each row, write a score and name the evidence that supports it.

| Chapter | Competency to demonstrate | Evidence you should produce |
|---|---|---|
| 1. What SQL Is | Explain databases, tables, rows, columns, keys, and the role of SQL | Explain a simple customer-and-orders database and identify its relationship |
| 2. Your First Queries, Properly | Select columns, filter, sort, limit, and handle NULL correctly | Write a SELECT with multiple filters, a stable ORDER BY, and a deliberate NULL condition |
| 3. Joining Tables, Properly | Join related tables and predict row counts, unmatched rows, and result grain | Write INNER and LEFT JOIN queries and explain why rows are kept or removed |
| 4. Aggregation, Properly | Use aggregates, GROUP BY, HAVING, and correct NULL behaviour | Produce a grouped report and explain COUNT(*) versus COUNT(column) |
| 5. Subqueries and CTEs | Use scalar, list, correlated, EXISTS, and CTE patterns appropriately | Write a multi-step query and explain why its result shape is correct |
| 6. Modifying Data Safely | Insert, update, delete, and use transactions with preview checks | Run a controlled change in a transaction, verify it, and demonstrate rollback |
| 7. Designing Tables in Practice | Choose data types, keys, constraints, and sensible table grain | Design related tables and enforce a primary key, foreign key, and suitable CHECK or UNIQUE rule |
| 8. Views, Indexes and Query Plans | Use views, understand index trade-offs, and inspect EXPLAIN output | Compare a plan before and after a relevant index without assuming the index must be used |
| 9. Analytical SQL | Use windows, dates, cohorts, and funnel logic | Produce a ranked or running measure and define a cohort or ordered funnel with a clear time window |
| 10. SQL inside Applications | Connect safely, bind parameters, understand ORM trade-offs, and paginate predictably | Write or explain a parameterised application query and identify an injection risk |
| 11. Capstone Project | Choose data, define metrics, write validated queries, and present honest findings | Show the dataset record, ten-query portfolio, validation, and findings summary |
| 12. Final Assessment and Next Steps | Diagnose remaining gaps and choose a reasoned learning path | Complete this review, sit the mock assessment, and write a next-step plan |

A chapter can contain several skills. The table names the main course outcome; use the lesson objectives and your own notes to check the details within each chapter.

## Worked Example: Rate a Join Skill Honestly

Suppose you are asked:

"Show every customer and the number of orders they have, including customers who have never placed an order."

A possible query is:

~~~sql
SELECT
    c.customer_id,
    c.customer_name,
    COUNT(o.order_id) AS order_count
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.customer_id
GROUP BY
    c.customer_id,
    c.customer_name
ORDER BY
    c.customer_id;
~~~

Now review your performance:

- If you copied the query and cannot explain LEFT JOIN or COUNT(o.order_id), score 1.
- If you wrote it yourself, kept customers with no orders, and explained why COUNT(o.order_id) is zero for those customers, score 2.
- If you can also adapt it to count only completed orders without accidentally filtering away customers with no matching orders, explain the ON versus WHERE choice, and validate the row grain, score 3.

Notice that the score is about what you demonstrated. It is not a judgement about whether you are a good or bad learner.

## Worked Example: Turn a Weak Area into a Practice Target

Imagine your first review looks like this:

| Skill | Score | Evidence | Gap |
|---|---:|---|---|
| SELECT and filtering | 3 | Wrote and adapted several queries | None identified |
| Joins | 2 | INNER and LEFT JOIN exercise completed | More practice with multi-table fan-out |
| Transactions | 1 | Followed a BEGIN/ROLLBACK example | Cannot yet plan a safe update independently |
| Window functions | 1 | Recognised ROW_NUMBER but confused it with GROUP BY | Needs practice with partitions and ordering |

Do not write "study SQL more" as your action plan. It is too broad to complete or verify.

Write practical targets instead:

1. Build a three-table join, record the row count after each join, and explain the grain.
2. Create a disposable table, preview an UPDATE with SELECT, run the change in a transaction, verify the rows, and roll back.
3. Write ROW_NUMBER and SUM OVER examples with a PARTITION BY clause; explain why the original rows remain visible.

Each action has a visible completion condition. When you finish it, collect the query or result as new evidence and reassess the score.

## Use the Capstone as a Final Evidence Check

Your Chapter 11 capstone should already include a source and licence record, a documented row grain, raw and typed tables, ten saved queries, validation notes, and a findings report.

Review it against these questions:

- Can another person identify the dataset and understand its licence and coverage?
- Have you documented what one row represents?
- Can you explain the filters used by each important metric?
- Do the SQL files reproduce the results in your report?
- Have you checked for join fan-out and totals that do not reconcile?
- Does the report distinguish findings, interpretations, and recommendations?
- Have you stated the limitations of the dataset?
- Can another person locate the files and repeat at least one query?

A project is not complete merely because its README looks polished. Its queries, definitions, and results must agree.

## Create Your Personal Skill Ledger

A **skill ledger** is a small record of what you can do, the evidence you have, and what you plan to improve. It is like a maintenance log for a machine: the record helps you see what has been checked and what still needs attention.

Use this format:

~~~text
SQL SKILL LEDGER

Review date:
Database used:
Capstone repository or folder:

Chapter:
Score (0–3):
Evidence file or query:
What I can do independently:
What still causes difficulty:
Next practice action:
Completion test:
Review date:
~~~

Create one entry for each chapter or for each skill that needs attention. Keep the evidence link or file path specific. "Chapter 9" is less useful than "window-functions/02-running-total.sql".

A useful plan has a small number of priorities. Start with any safety-critical weakness, then choose the next weakness that blocks other work. You do not need to redo every lesson if only one objective is unclear.

## Decide When to Attempt the Mock Assessment

You are ready to attempt the mock assessment when:

- You have reviewed all twelve chapter outcomes.
- You have evidence for your stronger skills and a written gap list for weaker skills.
- You can write basic SELECT, JOIN, aggregate, and CTE queries without copying a complete answer.
- You understand the difference between previewing a data change and committing it.
- You know why application SQL must use bound parameters for values.
- You can explain the important decisions and limitations in your capstone.

You do not need a score of 3 in every row. The mock final assessment is another diagnostic tool. Use its answer guidance to identify what to revisit.

## Common Mistakes

| Mistake | Why it weakens the review | Better habit |
|---|---|---|
| Rating yourself by confidence only | Familiarity can be mistaken for ability | Attach each score to evidence |
| Giving every topic a score of 3 | It hides areas that need practice | Use the rubric honestly |
| Treating a low score as failure | The review is meant to identify learning needs | Turn each low score into one practice target |
| Averaging away a safety-critical weakness | A high average can hide unsafe data changes | Review transactions and injection prevention separately |
| Repeating whole chapters without a reason | It wastes time on skills already demonstrated | Practise the exact missing objective |
| Claiming a capstone is reproducible without checking it | The project may contain missing steps or stale results | Ask another person to reproduce one query |
| Writing vague improvement goals | There is no clear completion condition | Define an observable test |
| Treating the score as certification | A self-rating is not an external credential | Describe it as a learning record |

## Practical Exercise

Complete your own course-wide review:

1. Read the competency statement for each of the twelve chapters.
2. Give each chapter a score from 0 to 3.
3. Link one piece of evidence to every score of 2 or 3.
4. For each score of 0 or 1, name the exact lesson or task that needs practice.
5. Mark any safety-critical gap involving UPDATE/DELETE, transactions, constraints, credentials, or SQL injection.
6. Review your Chapter 11 capstone against the eight reproducibility questions.
7. Choose no more than three priority gaps for your next practice session.
8. Write a measurable completion test for each priority.
9. Reassess each priority after completing its practice task.
10. Begin the mock final assessment only when you can explain your skill ledger honestly.

### Answer Guidance

There is no single correct set of self-assessment scores. A useful review is specific and supported by evidence. A score of 2 or 3 should point to an actual query, exercise, design, transaction, application example, or capstone result. Scores of 0 or 1 should lead to a named lesson and a practical completion test.

Prioritise unsafe data modification and application security gaps because a mistake in those areas can affect real data or expose an application. Do not interpret the average score as a qualification. Use the ledger to make the next study action clear.

## Knowledge Check

1. What is self-assessment?
2. What is a consolidated assessment?
3. Why should a skill rating be supported by evidence?
4. What is the difference between Guided and Independent on the rubric?
5. Why can a high average score hide an important weakness?
6. Give an example of evidence for the JOIN competency.
7. What should a useful improvement target contain?
8. Why should another person try to reproduce a capstone query?
9. Which types of weakness should be treated as safety-critical?
10. What does a score of 3 mean in this course's rubric?

### Check Your Understanding

1. A structured review of your own knowledge and practical ability.
2. A review or test that combines the outcomes from several chapters.
3. A feeling of confidence does not prove that you can perform and explain the task.
4. Guided means you need notes or help; Independent means you can complete a normal task without step-by-step help.
5. A serious weakness such as unsafe DELETE or SQL injection can be hidden by strong scores in easier topics.
6. A query joining customers and orders, with an explanation of unmatched rows and result grain.
7. A precise action and an observable test showing when it is complete.
8. It checks whether the source, instructions, query, and result are clear and repeatable.
9. Unsafe data changes, transaction handling, constraints, credentials, and injection prevention.
10. You can transfer the skill to a new related situation, validate your result, and explain trade-offs.

## Summary

Self-assessment is useful when it is based on evidence rather than confidence alone. Review the main competency from every chapter, rate each skill from 0 to 3, and keep a record of the query or task that supports the rating. Turn weaknesses into small practice targets with observable completion tests. Give special attention to safe data changes and application security. Use the capstone as proof that your data preparation, queries, validation, and communication fit together. Then attempt the mock final assessment to check how well the skills work together.

## Key Terminology

| Term | Meaning |
|---|---|
| Self-assessment | Structured review of your own knowledge and practical ability |
| Consolidated assessment | Review or test that combines outcomes from several chapters |
| Competency | A skill that can be demonstrated in practice |
| Evidence | A query, exercise, design, explanation, or result that supports a rating |
| Skill ledger | Record of ratings, evidence, gaps, and practice actions |
| Guided | Able to perform a task with notes, prompts, or help |
| Independent | Able to complete a normal task without step-by-step help |
| Transfer | Ability to adapt a skill to a new related situation |
| Safety-critical gap | A weakness that could cause data loss, security exposure, or other serious error |
| Completion test | Observable check that shows a practice target has been achieved |

## Further Reading

- The SQL course chapters 1–11 and the learner's completed capstone portfolio.
- [PostgreSQL Documentation: Tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [PostgreSQL Documentation: SQL Commands](https://www.postgresql.org/docs/current/sql-commands.html)
