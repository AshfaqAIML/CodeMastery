---
lesson_id: SQL-CH18-L03
chapter_id: SQL-CH18
course_id: SQL
title: "Paths, Depth, and Cycle Detection"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 3
tags: [sql, postgresql, recursive-cte, cycle-detection, arrays, search]
---

# Paths, Depth, and Cycle Detection

![09 cycle detection by path](../assets/09-cycle-detection-by-path.svg)

![10 depth cap is not cycle check](../assets/10-depth-cap-is-not-cycle-check.svg)

![11 search depth first and breadth first](../assets/11-search-depth-first-and-breadth-first.svg)

## Why This Lesson Matters

A hierarchy query often needs more than a list of reachable nodes. A reporting system may need each employee's full management path. A category browser may need depth for indentation. A dependency report may need to identify a loop that makes a build impossible. A recursive query can carry this information as state, but the state must be designed deliberately.

Cycles are especially important. A tree has no route that returns to a node already visited on the same path. Real data can violate that assumption through imports, application bugs, or a mistaken update. If recursion follows a cycle without protection, it may continue generating rows indefinitely until the query is cancelled or a resource limit is reached.

This lesson develops path arrays, depth limits, cycle-safe traversal, PostgreSQL's CYCLE clause, and diagnostics for malformed relationships.

## Learning Objectives

You should be able to:

- Build a path that records the identifiers visited during recursion.
- Use path state to detect a repeated node.
- Distinguish cycle detection from a depth cap.
- Use PostgreSQL SEARCH and CYCLE syntax at a conceptual level.
- Report cycle rows without endlessly expanding them.
- Explain how multiple paths to one node differ from a cycle.
- Choose an appropriate ordering for hierarchy output.

## A Deliberately Imperfect Hierarchy

The following table has a valid parent reference for every non-root row, but its data includes a cycle. A foreign key alone cannot prevent this multi-row loop.

~~~sql
CREATE TEMP TABLE node (
    node_id integer PRIMARY KEY,
    node_name text NOT NULL,
    parent_id integer REFERENCES node(node_id)
);

INSERT INTO node VALUES
(1, 'Root', NULL),
(2, 'Branch A', 1),
(3, 'Branch B', 2),
(4, 'Loop back', 3);
~~~

Now introduce the cycle by making node 2 a child of node 4. The update is allowed because node 4 exists.

~~~sql
UPDATE node SET parent_id = 4 WHERE node_id = 2;
~~~

There is no longer a root in this component. Starting from node 1 will not reach the cycle. For a controlled demonstration, anchor at node 2 and follow children.

## Path-Based Cycle Detection

Carry an array containing every node visited on the current path. Before expanding a child, check whether its identifier is already in the path. If it is, the new row would close a cycle.

~~~sql
WITH RECURSIVE walk AS (
    SELECT node_id, node_name, parent_id,
           ARRAY[node_id] AS path,
           0 AS depth,
           false AS is_cycle
    FROM node
    WHERE node_id = 2

    UNION ALL

    SELECT child.node_id, child.node_name, child.parent_id,
           walk.path || child.node_id,
           walk.depth + 1,
           child.node_id = ANY(walk.path) AS is_cycle
    FROM node AS child
    JOIN walk ON child.parent_id = walk.node_id
    WHERE NOT walk.is_cycle
)
SELECT node_id, node_name, depth, path, is_cycle
FROM walk
ORDER BY depth, path;
~~~

The cycle-closing row is marked. The WHERE NOT walk.is_cycle predicate prevents a cycle row from being expanded further. This distinction is important: detecting a cycle and stopping expansion are separate decisions. If you want a diagnostic row showing the repeated node, retain the row with is_cycle = true but do not recurse from it.

When a node may be reached by different legitimate paths, a path-local test is appropriate. A global “already seen” set would suppress the second path, which may be correct for reachability but wrong when every path is meaningful. Decide whether the question is about nodes or paths.

## Depth Caps Are Not Cycle Detection

A condition such as WHERE walk.depth < 50 guarantees that the query will not expand beyond fifty steps. It does not tell you whether a cycle exists. A legitimate hierarchy deeper than fifty is truncated; a cycle shorter than fifty still repeats many times.

Depth caps are useful as defensive limits when the business domain has a real maximum depth or as a temporary guard while exploring unknown data. They should not silently replace a cycle policy.

For a production query, consider:
- Validating hierarchy changes when they are written.
- Using a path-based cycle test or PostgreSQL's CYCLE clause.
- Defining a maximum depth only when the domain has a justified limit.
- Monitoring execution time and row growth.
- Reporting detected cycles to the data owner rather than hiding them.

## PostgreSQL CYCLE Clause

PostgreSQL supports a CYCLE clause for recursive CTEs. It tracks specified key columns and adds generated columns that indicate whether a cycle was detected and the path used for detection. This can be clearer than manually writing array membership logic.

~~~sql
WITH RECURSIVE walk(node_id, node_name, parent_id, depth) AS (
    SELECT node_id, node_name, parent_id, 0
    FROM node
    WHERE node_id = 2

    UNION ALL

    SELECT child.node_id, child.node_name, child.parent_id,
           walk.depth + 1
    FROM node AS child
    JOIN walk ON child.parent_id = walk.node_id
)
CYCLE node_id SET is_cycle USING cycle_path
SELECT node_id, node_name, depth, is_cycle, cycle_path
FROM walk
ORDER BY cycle_path;
~~~

The key after CYCLE identifies the value whose repetition matters. In this example, a repeated node_id closes a cycle. The generated is_cycle column marks cycle rows and cycle_path records the tracked path. PostgreSQL prevents further recursive expansion from rows already marked as cycles. Verify exact syntax against the PostgreSQL version deployed by your application before using it in version-sensitive code.

## SEARCH Clause and Presentation Order

Recursive evaluation order should not be mistaken for a guaranteed output order. PostgreSQL's SEARCH clause can add a sequence column that supports breadth-first or depth-first presentation.

~~~sql
WITH RECURSIVE tree(node_id, parent_id, depth) AS (
    SELECT node_id, parent_id, 0
    FROM node
    WHERE node_id = 1

    UNION ALL

    SELECT child.node_id, child.parent_id, tree.depth + 1
    FROM node AS child
    JOIN tree ON child.parent_id = tree.node_id
)
SEARCH DEPTH FIRST BY node_id SET traversal_order
SELECT node_id, parent_id, depth
FROM tree
ORDER BY traversal_order;
~~~

SEARCH creates an ordering column; it does not change the meaning of the hierarchy. Use BREADTH FIRST when level grouping is required and DEPTH FIRST when branch-oriented presentation is required. If siblings need a business-specific order, include the relevant ordering key in the SEARCH BY list.

## Diagnose Cycles in a Parent-Child Table

The recursive query can detect cycles from a chosen starting node, but a data-quality audit may need to inspect all components. A useful first diagnostic is to find nodes that are not reachable from any root. That set may include cycles, but can also include orphaned or disconnected records.

Another option is to start a traversal from every node and stop when a cycle is marked. This can be expensive because many paths overlap. For large graphs, consider maintaining a separate edge model and using a dedicated graph-processing approach if full cycle analysis is a frequent workload.

Do not assume that every node outside a root traversal is a cycle. A node can be unreachable because it belongs to a component with no root, because an upstream record is missing, or because the root selection rule is incomplete. Combine recursive results with integrity checks.

## A Path as a Business Result

Paths can answer practical questions:
- Which chain of managers leads to this employee?
- Which category route should a breadcrumb show?
- Which dependency chain caused a package to be included?
- Through which assembly route is a component required?

A path is also a useful debugging artifact. When a repeated key appears, the path shows where the traversal began and which links led to the repetition. Keep path identifiers stable; names can change and may not be unique.

## Common Mistakes

- Checking whether a node appeared anywhere in the full result when the intended rule is path-local.
- Marking a cycle but still expanding the cycle row.
- Treating a maximum depth as proof that the data has no cycle.
- Assuming every unreachable node is cyclic.
- Ordering by depth when a depth-first display is required.
- Using a non-unique name as the cycle key instead of a stable identifier.

## Practice Exercises

1. Add a path array to the category traversal from Lesson 2.
2. Explain why a node can legitimately appear on two different paths in a graph.
3. Rewrite the manual cycle query using CYCLE.
4. Describe the difference between SEARCH DEPTH FIRST and a recursive member that happens to return one child before another.

## Worked Answers

1. Initialise ARRAY[category_id] in the anchor and append child.category_id in the recursive member. Use path in the outer ORDER BY.
2. A graph can contain converging edges. The same node may be reachable from two different parents without either route looping back to an earlier node.
3. Add CYCLE category_id SET is_cycle USING cycle_path after the recursive CTE body, then select the generated columns and order by cycle_path.
4. SEARCH creates a defined ordering key for the final output. Incidental evaluation order is not a contractual result order.

## Summary

Path arrays record the route taken through a hierarchy. Comparing a candidate node against the current path detects a repeated node on that route. A cycle marker must be paired with a rule that prevents further expansion. A depth cap limits work but does not identify cycles. PostgreSQL's CYCLE and SEARCH clauses provide declarative cycle tracking and presentation-order support.

## Key Terminology

- **Path:** The ordered sequence of identifiers visited during traversal.
- **Cycle:** A path that revisits a node already on that same path.
- **Cycle key:** The identifier or columns whose repetition signals a cycle.
- **Depth cap:** A maximum number of recursive steps.
- **SEARCH:** A recursive CTE clause that creates a traversal ordering column.
- **CYCLE:** A recursive CTE clause that tracks repeated key values and marks cycles.

## Knowledge Check

1. What does a path array store?
2. Why is a depth cap not cycle detection?
3. What does CYCLE generate?
4. Can a graph node appear on two non-cyclic paths?
5. Does SEARCH guarantee that the database physically evaluates rows in display order?

**Answers:** 1. The identifiers on the current route. 2. It truncates at a limit but does not identify a repeated node. 3. A cycle marker and path column. 4. Yes. 5. No; it creates an ordering key for the result.

## Further Reading

- PostgreSQL documentation: WITH Queries — SEARCH and CYCLE.
- PostgreSQL documentation: Array Functions and Operators.
- PostgreSQL documentation: EXPLAIN.
