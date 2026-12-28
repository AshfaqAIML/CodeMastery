---
lesson_id: SQL-CH03-L04
title: "Self Joins and Hierarchies"
chapter_id: SQL-CH03
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 4
tags: "sql,self-join,hierarchies,table-aliases,postgresql"
---

# Self Joins and Hierarchies

## Why This Lesson Matters

Not every relationship connects two different tables. In an organisation, one employee may report to another employee. Both people are stored in the same employees table. In a family tree, a person may refer to another person in the same people table. In a category catalogue, a category may have a parent category stored in that same table.

A **self join** is a join in which a table is joined to itself. It may sound unusual, but the idea is simple: read the same table twice, giving each reading a different alias so SQL can treat them as two roles.

Think of a staff directory. One copy answers "who is the employee?" and the other answers "who is that employee's manager?" The rows come from the same table, but they play different roles in the query.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a self join is and why aliases are required.
- Model a direct parent-child relationship in one table.
- Match an employee to their manager.
- Choose between INNER JOIN and LEFT JOIN for hierarchy questions.
- Use a self join to find pairs of rows sharing a relationship.
- Understand what a self join does not do: it does not automatically traverse every level of a hierarchy.

## Prerequisites

You should understand INNER JOIN, LEFT JOIN, table aliases, primary keys, foreign keys, and join conditions from the earlier lessons in this chapter.

## A Table That Refers to Itself

Create a small employee table:

~~~sql
CREATE TABLE employees (
    id integer PRIMARY KEY,
    name text NOT NULL,
    job_title text NOT NULL,
    manager_id integer REFERENCES employees(id)
);
~~~

The important column is manager_id. It stores the ID of another employee who manages this employee. Its values refer back to employees.id in the same table.

Insert a small hierarchy:

~~~sql
INSERT INTO employees (id, name, job_title, manager_id)
VALUES
    (1, 'Nadia', 'Director', NULL),
    (2, 'Omar', 'Engineering Manager', 1),
    (3, 'Rafi', 'Data Analyst', 2),
    (4, 'Sana', 'Software Engineer', 2),
    (5, 'Tariq', 'Operations Manager', 1);
~~~

Nadia is the director and has no manager in this example, so her manager_id is NULL. Omar and Tariq report to Nadia. Rafi and Sana report to Omar.

The table stores each employee once. It does not store the manager's name repeatedly as text in every employee row. It stores a manager ID that points to another employee.

This is an **adjacency-list model**: each row contains a reference to its immediate parent or manager. The same design is used for organisation charts, category trees, folders, and many other parent-child structures.

## Join the Table to Itself

Read this query carefully:

~~~sql
SELECT
    employee.name AS employee_name,
    manager.name AS manager_name
FROM employees AS employee
INNER JOIN employees AS manager
    ON employee.manager_id = manager.id
ORDER BY manager.id, employee.id;
~~~

There is only one physical table, but the query uses it twice:

- employees AS employee gives the employee role.
- employees AS manager gives the manager role.
- ON employee.manager_id = manager.id connects each employee to the row representing their manager.

The output is:

| employee_name | manager_name |
|---|---|
| Omar | Nadia |
| Rafi | Omar |
| Sana | Omar |
| Tariq | Nadia |

This query uses INNER JOIN. Nadia is not listed as an employee with a manager because her manager_id is NULL and therefore no manager row matches her. All other employees have a manager row, so they appear.

## Why Two Aliases Are Necessary

A SQL statement needs to distinguish the two roles. If you refer to employees twice without separate aliases, a column reference such as name would not tell the database which role you mean.

The aliases are not copies of the data. They are two names for two roles played by rows from one table.

Use meaningful aliases. employee and manager are longer than e and m, but they make the relationship very clear for a learner reading this query for the first time.

You can also show the IDs:

~~~sql
SELECT
    employee.id AS employee_id,
    employee.name AS employee_name,
    manager.id AS manager_id,
    manager.name AS manager_name
FROM employees AS employee
LEFT JOIN employees AS manager
    ON employee.manager_id = manager.id
ORDER BY employee.id;
~~~

This version uses LEFT JOIN so that Nadia remains in the output. Her manager_id and manager_name appear as NULL because she has no manager row.

## INNER JOIN or LEFT JOIN?

Choose the join based on the question.

**Question A: "Show employees who have a manager."**

Use INNER JOIN. Employees without a manager are not part of the requested result.

~~~sql
SELECT
    employee.name AS employee_name,
    manager.name AS manager_name
FROM employees AS employee
INNER JOIN employees AS manager
    ON employee.manager_id = manager.id;
~~~

**Question B: "Show every employee and their manager, if one exists."**

Use LEFT JOIN with employee on the left:

~~~sql
SELECT
    employee.name AS employee_name,
    manager.name AS manager_name
FROM employees AS employee
LEFT JOIN employees AS manager
    ON employee.manager_id = manager.id
ORDER BY employee.id;
~~~

Nadia remains, with NULL in manager_name. This is exactly the same preservation rule you learned in the previous lesson: every row from the left table is kept.

## Find Employees Who Report to a Particular Manager

You can filter the self-join result like any other query. For example, find the people who report directly to Omar:

~~~sql
SELECT
    employee.name AS employee_name,
    manager.name AS manager_name
FROM employees AS employee
INNER JOIN employees AS manager
    ON employee.manager_id = manager.id
WHERE manager.name = 'Omar'
ORDER BY employee.id;
~~~

The result contains Rafi and Sana. This is a direct relationship only. It does not include every person at every level below Omar in a larger organisation.

## Find Pairs of Employees with the Same Manager

A self join can compare rows that share a relationship, not only connect a child to a parent.

Question: "Which pairs of employees report to the same manager?"

~~~sql
SELECT
    first_employee.name AS employee_one,
    second_employee.name AS employee_two,
    first_employee.manager_id AS shared_manager_id
FROM employees AS first_employee
INNER JOIN employees AS second_employee
    ON first_employee.manager_id = second_employee.manager_id
   AND first_employee.id < second_employee.id
WHERE first_employee.manager_id IS NOT NULL
ORDER BY shared_manager_id, first_employee.id;
~~~

The two aliases represent two different employee rows. They match when they have the same manager_id.

The condition first_employee.id < second_employee.id avoids returning both directions of the same pair. Without it, the query could return both Omar-and-Tariq and Tariq-and-Omar. It also avoids matching an employee with the same row, because a row's ID is not less than itself.

The WHERE condition excludes employees whose manager_id is NULL. In this example, the director does not share a manager with anyone.

This example demonstrates an important technique: the ON condition can contain more than one rule. The shared manager condition finds the relationship, and the ID comparison keeps each pair only once.

## A Self Join Does Not Automatically Walk Every Level

A self join can connect an employee to their immediate manager. But imagine the question:

"Show everyone who reports to Nadia, including people who report to Omar or Tariq several levels below her."

A simple self join only compares one relationship at a time. It does not automatically keep following manager_id repeatedly.

For multiple levels, SQL has a feature called a **recursive common table expression**, often shortened to recursive CTE. It allows a query to begin with a starting row and repeatedly follow a relationship. The course covers CTEs in Chapter 5, so we will not introduce that syntax here.

For now, separate these two questions:

- Direct manager: one self join.
- Every level below a manager: a recursive query, taught later.

This distinction prevents the common mistake of assuming that one self join returns an entire hierarchy.

## Other Uses of Self Joins

The same method works wherever a row refers to another row in the same table:

- A category row refers to its parent category.
- A folder row refers to its parent folder.
- A person row refers to a parent or guardian row.
- A product row refers to a replacement product stored in the same catalogue.
- A task row refers to a preceding task.

The table name and the ON condition change, but the technique stays the same: use one alias for the first role, another alias for the second role, and compare the columns that represent the relationship.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Joining a table to itself without two aliases | SQL cannot tell which role a column reference represents | Give each occurrence a meaningful alias |
| Comparing employee.id with manager.id | This matches an employee to themselves, not their manager | Match employee.manager_id to manager.id |
| Using INNER JOIN when every employee must remain | Employees without a manager disappear | Use LEFT JOIN with employees on the left |
| Assuming one self join returns the full tree | It only follows the relationship once | Use recursive CTEs for multiple levels |
| Forgetting NULL manager IDs | The root person has no parent row to match | Decide whether the root should remain |
| Returning both directions of every pair | Each pair can appear twice | Use an ordering condition such as first id < second id |

## Practical Exercise

Use the employees table created above.

1. Write a self join that displays each employee and their direct manager.
2. Change INNER JOIN to LEFT JOIN. Which additional employee appears?
3. Show only employees who report directly to Nadia.
4. Show every pair of employees who share the same manager.
5. Remove the ID ordering condition from the pair query. What duplicate pattern appears?
6. Explain why a single self join does not list all employees at every level below Nadia.

### Answer Guidance

A query that preserves every employee is:

~~~sql
SELECT
    employee.name AS employee_name,
    manager.name AS manager_name
FROM employees AS employee
LEFT JOIN employees AS manager
    ON employee.manager_id = manager.id
ORDER BY employee.id;
~~~

Nadia appears with a NULL manager name. To find employees who report directly to Nadia, use INNER JOIN and filter with WHERE manager.name = 'Nadia'. To find each shared-manager pair once, compare the two employee IDs with first_employee.id < second_employee.id and exclude NULL manager IDs.

Removing the ordering condition can return each pair twice, once in each direction. A single self join follows only one direct manager reference; recursively following every level requires a recursive query.

## Knowledge Check

1. What is a self join?
2. Why does the employees table appear twice in the FROM/JOIN section?
3. What does manager_id refer to?
4. Why does the employee-to-manager query use two aliases?
5. Why does INNER JOIN omit Nadia from the direct-manager result?
6. What change keeps Nadia in the result?
7. What does the condition first_employee.id < second_employee.id achieve?
8. Does one self join automatically list every level in an organisation tree?
9. What SQL feature can traverse multiple levels?

### Check Your Understanding

1. A join that uses the same table in two roles.
2. One occurrence represents the employee and the other represents the manager.
3. The ID of another row in the employees table.
4. The aliases distinguish the two roles and make column references clear.
5. Nadia has no manager_id value that can match another employee row.
6. Use LEFT JOIN with the employee role on the left.
7. It prevents matching a row with itself and returns each pair in one direction only.
8. No. It only follows the direct relationship once.
9. A recursive common table expression, covered in Chapter 5.

## Summary

A self join joins one table to itself using two different aliases. It is useful when rows refer to other rows in the same table, such as employees and managers or categories and parent categories. INNER JOIN shows only rows with a matching parent; LEFT JOIN keeps every row, including a top-level employee with no manager. A self join follows one direct relationship. To traverse all levels of a hierarchy, use a recursive CTE.

## Key Terminology

| Term | Meaning |
|---|---|
| Self join | A join that uses one table in two roles |
| Alias | A temporary name for one occurrence of a table in a query |
| Hierarchy | A structure arranged in parent-child levels |
| Parent row | A row that another row refers to as its parent or manager |
| Child row | A row that stores a reference to its parent |
| Adjacency-list model | A table design in which each row stores a reference to its immediate parent |
| Root row | A top-level row with no parent |
| Recursive CTE | A query structure that can repeatedly follow a relationship across multiple levels |

## Further Reading

- [PostgreSQL Documentation: Joined Tables](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- [PostgreSQL Tutorial: PostgreSQL Self Join](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-self-join/)
