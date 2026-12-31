# Chapter 18 — Recursive SQL and Hierarchical Data

**Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams.

**Purpose:** Traverse parent-child hierarchies, track paths, detect cycles, and expand nested component structures.

## Learning Outcomes

After this chapter, learners can:

- Explain anchor and recursive members in a PostgreSQL recursive CTE.
- Traverse downward to descendants and upward to ancestors.
- Carry depth, root identity, and path values through recursion.
- Produce stable hierarchy ordering using explicit ordering keys.
- Detect cycles with path state and PostgreSQL's CYCLE clause.
- Explain the difference between cycle detection and a maximum-depth guard.
- Model a bill of materials as a directed graph and calculate component requirements across multiple paths.
- Validate graph structure and select consistent BOM revisions for costing.

## Lesson Index

| Lesson | Title | Manuscript |
|---|---|---|
| 1 | Recursive CTE Structure: Anchor and Recursive Member | [Read lesson](lessons/01-recursive-cte-structure-anchor-and-recursive-member.md) |
| 2 | Traversing Parent-Child Trees | [Read lesson](lessons/02-traversing-parent-child-trees.md) |
| 3 | Paths, Depth, and Cycle Detection | [Read lesson](lessons/03-paths-depth-and-cycle-detection.md) |
| 4 | Bill of Materials and Graph-Like SQL Queries | [Read lesson](lessons/04-bill-of-materials-and-graph-like-sql-queries.md) |

## Visual Asset Index

### Recursive foundations
- [01 — Anchor and recursive member](assets/01-anchor-and-recursive-member.svg)
- [02 — Recursive iteration frontier](assets/02-recursive-iteration-frontier.svg)
- [03 — Depth and path state](assets/03-carrying-state-depth-and-path.svg)

### Parent-child traversal
- [04 — Downward tree traversal](assets/04-downward-tree-traversal.svg)
- [05 — Upward ancestor traversal](assets/05-upward-ancestor-traversal.svg)
- [06 — Forest and root identity](assets/06-forest-and-root-identity.svg)
- [07 — Path-based depth-first ordering](assets/07-path-based-depth-first-order.svg)
- [08 — Orphan and unreachable audit](assets/08-orphan-and-unreachable-audit.svg)

### Paths and cycle safety
- [09 — Path-based cycle detection](assets/09-cycle-detection-by-path.svg)
- [10 — Depth cap versus cycle detection](assets/10-depth-cap-is-not-cycle-check.svg)
- [11 — SEARCH depth-first and breadth-first](assets/11-search-depth-first-and-breadth-first.svg)

### BOM and graph queries
- [12 — BOM graph and edges](assets/12-bom-graph-and-edges.svg)
- [13 — BOM quantity multiplication](assets/13-bom-quantity-multiplication.svg)
- [14 — Aggregate requirements across paths](assets/14-aggregate-requirements-across-paths.svg)
- [15 — BOM cycle validation](assets/15-bom-cycle-validation.svg)
- [16 — Versioned BOM costing](assets/16-versioned-bom-costing.svg)

## Practical Lab

Create a category hierarchy and a bill-of-materials graph. Traverse the category tree from a selected root, then add a malformed relationship and demonstrate cycle detection. Next, expand a sample assembly, carry cumulative required quantity, and aggregate requirements by component. Finish by writing validation queries for missing parents, duplicate direct edges, and cycles.

## Assessment

Learners should be able to explain each recursive CTE's anchor and recursive member, identify the join direction, state its termination rule, and interpret its path and depth columns. For the BOM task, they must explain why quantities multiply along a path and why valid contributions from different paths are summed.

## Dependencies

Chapters 3 and 5 — joins, subqueries, CTEs, and relational relationship modelling.

## References

- [PostgreSQL — WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- [PostgreSQL — Recursive Queries](https://www.postgresql.org/docs/current/queries-with.html#QUERIES-WITH-RECURSIVE)
- [PostgreSQL — Array Functions and Operators](https://www.postgresql.org/docs/current/functions-array.html)
- [PostgreSQL — Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL — Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
