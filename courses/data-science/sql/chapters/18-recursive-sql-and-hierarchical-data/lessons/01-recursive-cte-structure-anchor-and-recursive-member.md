---
lesson_id: SQL-CH18-L01
chapter_id: SQL-CH18
course_id: SQL
title: "Recursive CTE Structure: Anchor and Recursive Member"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 1
tags: [sql, postgresql, recursive-cte, with-recursive, hierarchy]
---

# Recursive CTE Structure: Anchor and Recursive Member

![01 anchor and recursive member](../assets/01-anchor-and-recursive-member.svg)

![02 recursive iteration frontier](../assets/02-recursive-iteration-frontier.svg)

![03 carrying state depth and path](../assets/03-carrying-state-depth-and-path.svg)

## Why This Lesson Matters

Many useful datasets contain relationships that repeat at multiple levels. An employee reports to a manager, who reports to another manager. A folder contains folders, which contain more folders. A product contains assemblies, which contain subassemblies. A normal join can connect a known number of levels, but it becomes awkward when the depth is unknown or changes over time.

A recursive common table expression (recursive CTE) lets a query repeatedly apply a relationship until no more rows are produced. It is a way to describe a walk through a hierarchy using SQL. PostgreSQL evaluates the initial rows, then uses rows found so far to discover the next level. The process stops when the recursive step returns no new rows, unless a cycle or other unbounded pattern prevents termination.

This lesson builds the mental model before introducing complex hierarchy queries. You will learn to separate the starting rows from the repeated step, understand how the working set changes, and control the columns that flow through recursion.

## Learning Objectives

By the end, you should be able to:

- Explain why a recursive CTE is useful when hierarchy depth is variable.
- Identify the anchor member and recursive member.
- Explain how UNION ALL combines the initial and subsequent rows.
- Write a recursive CTE with an explicit column list.
- Track level, parent, and path information through recursion.
- Explain the termination condition and common causes of runaway recursion.
- Distinguish recursion from an ordinary self-join.

## Prerequisites and Dataset

You should understand SELECT, joins, CTEs, and UNION ALL. Our running example is a small employee reporting structure. Each employee has one manager, except the top-level director whose manager_id is NULL.

~~~sql
CREATE TEMP TABLE employee (
    employee_id integer PRIMARY KEY,
    employee_name text NOT NULL,
    manager_id integer REFERENCES employee(employee_id)
);

INSERT INTO employee (employee_id, employee_name, manager_id) VALUES
(1, 'Amina', NULL),
(2, 'Bilal', 1),
(3, 'Sara', 1),
(4, 'Hamza', 2),
(5, 'Zoya', 2),
(6, 'Imran', 3);
~~~

The table stores one edge per employee-to-manager relationship. It does not store a separate column for “level 2” or “level 3”. The level is derived by traversing the relationships.

## The Two Parts of a Recursive CTE

A recursive CTE begins with WITH RECURSIVE. Its query has two logical members:

- The anchor member produces the initial row or rows. It defines where the traversal begins.
- The recursive member reads rows produced by the previous iteration and joins them to the base table to find the next rows.

The two members must return the same number of columns with compatible data types. UNION ALL combines them while preserving every produced row. The explicit CTE column list makes the structure easier to read and avoids depending on inferred names.

~~~sql
WITH RECURSIVE employee_tree (
    employee_id, employee_name, manager_id, depth
) AS (
    -- Anchor: begin at the director.
    SELECT employee_id, employee_name, manager_id, 0
    FROM employee
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive member: find employees reporting to the current row.
    SELECT child.employee_id, child.employee_name,
           child.manager_id, parent.depth + 1
    FROM employee AS child
    JOIN employee_tree AS parent
      ON child.manager_id = parent.employee_id
)
SELECT employee_id, employee_name, manager_id, depth
FROM employee_tree
ORDER BY depth, employee_id;
~~~

The anchor returns Amina at depth zero. The first recursive iteration finds Bilal and Sara at depth one. The next iteration finds Hamza, Zoya, and Imran at depth two. When the current working set contains no employee with a matching child, the recursive member returns zero rows and the query ends.

The value parent.depth + 1 is not magic recursion syntax. It is ordinary arithmetic applied to the row currently being expanded. The CTE name in the recursive member refers to the current working set. This is the key mental model: each iteration takes the previous frontier and looks for its neighbours.

## Follow the Iterations

Imagine the process as a sequence of frontiers:

| Iteration | Current frontier | Newly found rows |
|---|---|---|
| Anchor | none | Amina, depth 0 |
| 1 | Amina | Bilal and Sara, depth 1 |
| 2 | Bilal and Sara | Hamza, Zoya, Imran, depth 2 |
| 3 | Hamza, Zoya, Imran | no rows |
| Stop | empty result | recursion terminates |

The output contains all rows accumulated from the anchor and recursive iterations. The frontier is not the same as the full accumulated result. This distinction matters when reasoning about performance and correctness.

## Choosing the Anchor

The anchor defines the question. To find everyone below the director, begin with the row whose manager_id is NULL. To find everyone below Bilal, anchor on Bilal. To find all ancestors of Hamza, reverse the join direction and begin at Hamza, repeatedly following manager_id upward.

~~~sql
WITH RECURSIVE reports AS (
    SELECT employee_id, employee_name, manager_id, 0 AS depth
    FROM employee
    WHERE employee_id = 2

    UNION ALL

    SELECT child.employee_id, child.employee_name,
           child.manager_id, reports.depth + 1
    FROM employee AS child
    JOIN reports
      ON child.manager_id = reports.employee_id
)
SELECT *
FROM reports
ORDER BY depth, employee_id;
~~~

An anchor that returns multiple rows creates a forest of traversals. For example, anchoring on every employee with no manager starts one traversal for each top-level person. Be careful not to select every row as an anchor unless that is the intended result; doing so can cause the same descendants to appear through multiple paths.

## Recursive Columns Are State

Every column returned by the CTE is carried forward. Besides identifiers and depth, a recursive query may carry a path, accumulated quantity, cost, or other state needed by the next step. Choose only the values needed for the traversal and final result. Carrying wide text or large arrays through thousands of iterations can increase memory and processing costs.

A path can be represented as an integer array. The following example records the employee IDs visited from the root to the current employee.

~~~sql
WITH RECURSIVE employee_tree AS (
    SELECT employee_id, employee_name, manager_id,
           0 AS depth,
           ARRAY[employee_id] AS id_path
    FROM employee
    WHERE manager_id IS NULL

    UNION ALL

    SELECT child.employee_id, child.employee_name, child.manager_id,
           parent.depth + 1,
           parent.id_path || child.employee_id
    FROM employee AS child
    JOIN employee_tree AS parent
      ON child.manager_id = parent.employee_id
)
SELECT employee_name, depth, id_path
FROM employee_tree
ORDER BY id_path;
~~~

The array concatenation operator appends the next identifier. A result path such as {1,2,4} means the traversal reached employee 4 through 1 and 2. This becomes useful in Lesson 3, where path tracking also helps detect cycles.

## UNION ALL, UNION, and Duplicate Behaviour

Recursive examples commonly use UNION ALL because each discovered path should be preserved and because it avoids the duplicate-elimination work performed by UNION. Replacing UNION ALL with UNION does not automatically make a hierarchy safe. If the recursive output includes changing columns such as depth or path, a repeated node may still be a distinct complete row. For example, employee 7 at depth 2 and employee 7 at depth 5 are not duplicates as complete rows.

Do not treat UNION as a substitute for cycle detection. Define what makes a node already visited and prevent that node from being expanded again.

## Termination and Safety

A well-formed tree traversal terminates when it reaches leaf nodes. A malformed parent-child graph may contain a cycle: A points to B, B points to C, and C points back to A. A recursive query that follows these links can keep generating rows.

During development, test on a small known dataset and add a depth cap as a temporary guard:

~~~sql
...
WHERE parent.depth < 20
~~~

A depth cap is not a complete cycle policy. It can silently truncate a valid hierarchy deeper than the cap. Production queries should use a business-appropriate maximum only when that maximum is meaningful, and should track visited identifiers or use PostgreSQL's cycle facilities, covered in Lesson 3.

PostgreSQL also offers statement timeouts as an operational safeguard. A timeout limits resource exposure; it does not correct a flawed traversal definition.

## Common Mistakes

- **Forgetting WITH RECURSIVE.** A self-reference in the CTE requires the recursive form.
- **Mismatched column types.** The anchor's integer depth and recursive depth expression must resolve to compatible types.
- **Wrong join direction.** child.manager_id = parent.employee_id walks down; joining parent.manager_id to child.employee_id walks up.
- **Starting at every row.** This may repeat descendants many times.
- **Assuming UNION removes cycles.** Changing depth or path values make revisits distinct.
- **Omitting a termination strategy.** Test the shape and integrity of the relationship before running a large traversal.

## Practice Exercises

1. Change the anchor to employee 2 and list all employees reporting directly or indirectly to Bilal.
2. Reverse the recursive join to return Hamza's management chain.
3. Add a depth filter so that the final output includes only levels 0, 1, and 2.
4. Explain why UNION may still allow a repeated employee when depth is part of the CTE row.

## Worked Answers

1. Anchor on employee_id = 2 and keep child.manager_id = reports.employee_id. The anchor itself appears at depth zero; descendants appear at later depths.
2. Anchor on Hamza. In the recursive member join the current row to its manager: JOIN employee AS manager ON manager.employee_id = chain.manager_id.
3. Filter the final SELECT with WHERE depth <= 2. Filtering only the final output does not necessarily prevent deeper recursive work; put a suitable predicate in the recursive member if the traversal itself must stop at depth two.
4. UNION compares complete rows. The same employee at a different depth is a different row, so duplicate elimination does not express the business rule “visit each employee only once”.

## Summary

A recursive CTE consists of an anchor and a recursive member combined with UNION ALL. The anchor establishes the starting frontier; each recursive iteration joins that frontier to discover the next level. Columns such as depth and path carry state from one iteration to the next. Correct join direction, a carefully chosen anchor, and an explicit termination strategy are essential.

## Key Terminology

- **Recursive CTE:** A common table expression that refers to itself while producing a result.
- **Anchor member:** The initial query that creates the first rows.
- **Recursive member:** The repeated query that derives the next rows from the current working set.
- **Frontier:** The rows expanded during the current iteration.
- **Depth:** The number of relationship steps from the chosen starting node.
- **Cycle:** A path that eventually returns to a previously visited node.

## Knowledge Check

1. Which member runs first?
2. What does the recursive member join against?
3. Why is UNION ALL commonly used?
4. Does UNION guarantee cycle safety when depth is included?
5. What does an empty recursive iteration indicate?

**Answers:** 1. Anchor. 2. The current recursive working set. 3. It preserves rows and avoids duplicate-elimination overhead. 4. No. 5. No further rows can be discovered, so recursion terminates.

## Further Reading

- PostgreSQL documentation: WITH Queries (Common Table Expressions), including recursive queries and SEARCH/CYCLE clauses.
- PostgreSQL documentation: Array Functions and Operators.
- PostgreSQL documentation: UNION, INTERSECT, and EXCEPT.
