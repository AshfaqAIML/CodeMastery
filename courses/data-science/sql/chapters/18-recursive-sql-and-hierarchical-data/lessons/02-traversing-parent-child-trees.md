---
lesson_id: SQL-CH18-L02
chapter_id: SQL-CH18
course_id: SQL
title: "Traversing Parent-Child Trees"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 2
tags: [sql, postgresql, hierarchy, tree-traversal, recursive-cte]
---

# Traversing Parent-Child Trees

![04 downward tree traversal](../assets/04-downward-tree-traversal.svg)

![05 upward ancestor traversal](../assets/05-upward-ancestor-traversal.svg)

![06 forest and root identity](../assets/06-forest-and-root-identity.svg)

![07 path based depth first order](../assets/07-path-based-depth-first-order.svg)

![08 orphan and unreachable audit](../assets/08-orphan-and-unreachable-audit.svg)

## Why This Lesson Matters

A parent-child table is one of the most common ways to store a hierarchy. Each row represents an entity, and a column points to its parent. Examples include employees and managers, product categories and subcategories, folders and subfolders, and comments and replies.

The table is compact: a node stores its own parent reference rather than repeating the entire path. The challenge is that a query does not know how many levels exist. A category may have two descendants in one branch and eight in another. Recursive CTEs solve this by repeatedly joining children to the current parent.

This lesson focuses on practical traversal: downward to descendants, upward to ancestors, selecting a subtree, preserving root context, and producing useful hierarchy output.

## Learning Objectives

You will learn to:

- Model a parent-child relationship with a self-referencing foreign key.
- Traverse all descendants from a selected root.
- Traverse ancestors from a selected leaf.
- Include root identity, depth, and path in the result.
- Distinguish direct children from all descendants.
- Present hierarchical results in a stable order.
- Handle multiple roots and missing parent references.
- Recognise why tree assumptions must be validated.

## Build a Category Tree

The following table stores a category and its optional parent. The foreign key prevents a non-NULL parent_id from pointing to a category that does not exist. It does not, by itself, prevent a category from becoming its own ancestor through a longer cycle.

~~~sql
CREATE TEMP TABLE category (
    category_id integer PRIMARY KEY,
    category_name text NOT NULL,
    parent_id integer REFERENCES category(category_id)
);

INSERT INTO category VALUES
(10, 'Home', NULL),
(11, 'Furniture', 10),
(12, 'Kitchen', 10),
(13, 'Chairs', 11),
(14, 'Tables', 11),
(15, 'Cookware', 12),
(16, 'Storage', 12),
(17, 'Office Chairs', 13);
~~~

The parent_id column is NULL for the root. Furniture and Kitchen are direct children of Home. Chairs and Tables are children of Furniture. Office Chairs is a deeper descendant under Chairs.

## Traverse Downward: All Descendants

To list the selected category and every category beneath it, anchor on the root and repeatedly find rows whose parent_id matches the current category_id.

~~~sql
WITH RECURSIVE subtree AS (
    SELECT category_id, category_name, parent_id,
           0 AS depth,
           category_id AS root_id
    FROM category
    WHERE category_id = 10

    UNION ALL

    SELECT child.category_id, child.category_name, child.parent_id,
           parent.depth + 1,
           parent.root_id
    FROM category AS child
    JOIN subtree AS parent
      ON child.parent_id = parent.category_id
)
SELECT root_id, category_id, category_name, parent_id, depth
FROM subtree
ORDER BY depth, category_id;
~~~

The root_id column remains the original selected root in every recursive row. It is useful when one query starts from multiple roots, because each result can be traced back to its starting point.

To return only descendants and exclude the root, filter depth > 0 in the outer query. To return only direct children, use a normal SELECT with WHERE parent_id = 10. Recursion is needed when the question includes an unknown number of levels, not merely because a relationship is self-referencing.

## Traverse Upward: Ancestors

The same relationship can be followed in reverse. Starting from Office Chairs, find its parent; then find that parent's parent; continue until the root has no parent.

~~~sql
WITH RECURSIVE ancestors AS (
    SELECT category_id, category_name, parent_id, 0 AS distance
    FROM category
    WHERE category_id = 17

    UNION ALL

    SELECT parent.category_id, parent.category_name,
           parent.parent_id, child.distance + 1
    FROM category AS parent
    JOIN ancestors AS child
      ON parent.category_id = child.parent_id
)
SELECT category_id, category_name, parent_id, distance
FROM ancestors
ORDER BY distance;
~~~

Distance zero is the starting category. Distance one is its immediate parent. Larger distances move towards the root. This orientation is the opposite of a downward traversal, so read the join carefully. A useful practice is to say the relationship in plain language before writing SQL: “Find the parent whose ID equals the current row's parent_id.”

## Multiple Roots and Forests

A dataset may contain several independent trees. Such a collection is called a forest. You can start from all rows whose parent_id is NULL and carry each root ID through recursion.

~~~sql
WITH RECURSIVE all_trees AS (
    SELECT category_id, category_name, parent_id,
           category_id AS root_id, 0 AS depth
    FROM category
    WHERE parent_id IS NULL

    UNION ALL

    SELECT child.category_id, child.category_name, child.parent_id,
           parent.root_id, parent.depth + 1
    FROM category AS child
    JOIN all_trees AS parent
      ON child.parent_id = parent.category_id
)
SELECT root_id, category_id, category_name, depth
FROM all_trees
ORDER BY root_id, depth, category_id;
~~~

If the data contains an orphan whose parent_id refers to a missing row, the foreign key should prevent it in a properly constrained table. Legacy imports or disabled constraints may still contain orphans. A root-based traversal will not reach those rows. A separate integrity query can find them:

~~~sql
SELECT child.*
FROM category AS child
LEFT JOIN category AS parent
  ON parent.category_id = child.parent_id
WHERE child.parent_id IS NOT NULL
  AND parent.category_id IS NULL;
~~~

This is an example of why a traversal query and a data-quality audit answer different questions. The traversal shows reachable nodes. The audit tests whether every non-root node has a valid parent.

## Stable Hierarchical Ordering

ORDER BY depth, category_id groups rows by level, but it does not necessarily display a complete branch before moving to the next branch. If you need a depth-first presentation, carry an ID path.

~~~sql
WITH RECURSIVE subtree AS (
    SELECT category_id, category_name, parent_id,
           ARRAY[category_id] AS path, 0 AS depth
    FROM category
    WHERE category_id = 10

    UNION ALL

    SELECT child.category_id, child.category_name, child.parent_id,
           parent.path || child.category_id, parent.depth + 1
    FROM category AS child
    JOIN subtree AS parent
      ON child.parent_id = parent.category_id
)
SELECT category_id, category_name, depth, path
FROM subtree
ORDER BY path;
~~~

Integer arrays sort element by element, so the path expresses the branch order. If business ordering differs from ID order, carry a sibling sort key or use PostgreSQL's SEARCH clause where appropriate. Do not assume that the order rows happen to be returned is a guaranteed hierarchy order. Always state ORDER BY in the final query.

## Indented Display

For a simple text report, indentation can be generated from depth:

~~~sql
WITH RECURSIVE subtree AS (
    SELECT category_id, category_name, parent_id, 0 AS depth
    FROM category WHERE category_id = 10
    UNION ALL
    SELECT child.category_id, child.category_name, child.parent_id,
           parent.depth + 1
    FROM category AS child
    JOIN subtree AS parent ON child.parent_id = parent.category_id
)
SELECT repeat('  ', depth) || category_name AS hierarchy_label,
       depth
FROM subtree
ORDER BY depth, category_id;
~~~

This produces a readable label, but the label is presentation, not structure. Keep category_id, parent_id, and depth in the result for applications that need to render expandable trees or navigate between nodes.

## Tree Assumptions and Data Integrity

A self-referencing foreign key guarantees that a referenced parent exists. It does not guarantee exactly one root, prevent cycles involving multiple rows, or enforce a maximum depth. A unique constraint on parent_id would be wrong for most trees because a parent normally has many children.

A tree also assumes that each non-root node has at most one parent. The single parent_id column enforces that shape. If a node can belong to multiple parents, the data is a graph and should usually use a separate edge table with one row per relationship. Lesson 4 uses this model for bill-of-materials structures.

## Common Mistakes

- Joining the child to the wrong column and accidentally traversing upward instead of downward.
- Anchoring on all rows when only one subtree is wanted.
- Filtering the root out before recursion, thereby losing the traversal starting point.
- Treating depth order as depth-first order.
- Assuming a foreign key prevents cycles.
- Forgetting that unreachable orphan rows will not appear in a root-based traversal.

## Practice Exercises

1. List all descendants of Furniture, including Furniture at depth zero.
2. Return the ancestors of Office Chairs with the root first.
3. List every root and its descendant count.
4. Find categories that are not reachable from any root.

## Worked Answers

1. Change the downward anchor to category_id = 11. Keep the recursive child join unchanged.
2. Use the upward query and order by distance DESC to show the farthest ancestor first.
3. Build all_trees as above, then GROUP BY root_id and count rows. The count includes each root.
4. Compare all category IDs with IDs returned by the all-roots recursive CTE using NOT EXISTS. A cycle-only component has no root and will also be unreachable.

## Summary

A parent-child table stores one parent reference per node. Downward traversal joins child.parent_id to the current node's ID; upward traversal joins parent.category_id to the current node's parent_id. Carry root identity, depth, and path to make results useful. Stable ordering belongs in the outer SELECT. Foreign keys protect references but do not prove that the structure is a valid tree.

## Key Terminology

- **Node:** One entity in a hierarchy.
- **Parent:** The immediate node above another node.
- **Child:** A node that references a parent.
- **Descendant:** Any node below a selected node.
- **Ancestor:** Any node above a selected node.
- **Root:** A node with no parent.
- **Forest:** A collection of trees.
- **Orphan:** A non-root node whose parent reference is missing or invalid.

## Knowledge Check

1. Which join walks down a hierarchy?
2. How do you exclude the root from the final output?
3. Does a self-referencing foreign key prevent a multi-row cycle?
4. Why carry root_id in a multi-root traversal?
5. Why is an outer ORDER BY necessary?

**Answers:** 1. child.parent_id = current.category_id. 2. Filter depth > 0 in the outer query. 3. No. 4. To identify the tree each row belongs to. 5. Recursive evaluation order is not a presentation-order guarantee.

## Further Reading

- PostgreSQL documentation: WITH Queries and recursive query evaluation.
- PostgreSQL documentation: SEARCH and CYCLE clauses.
- PostgreSQL documentation: Constraints and foreign keys.
