---
lesson_id: SQL-CH18-L04
chapter_id: SQL-CH18
course_id: SQL
title: "Bill of Materials and Graph-Like SQL Queries"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 4
tags: [sql, postgresql, bill-of-materials, graph, recursive-cte, aggregation]
---

# Bill of Materials and Graph-Like SQL Queries

![12 bom graph and edges](../assets/12-bom-graph-and-edges.svg)

![13 bom quantity multiplication](../assets/13-bom-quantity-multiplication.svg)

![14 aggregate requirements across paths](../assets/14-aggregate-requirements-across-paths.svg)

![15 bom cycle validation](../assets/15-bom-cycle-validation.svg)

![16 versioned bom costing](../assets/16-versioned-bom-costing.svg)

## Why This Lesson Matters

A bill of materials (BOM) describes which components are needed to build a product. A bicycle may require a frame, two wheels, a chain, and a handlebar assembly. Each wheel may itself contain a rim, spokes, hub, and tyre. A component can be reused in several assemblies, so the structure is not always a simple tree.

Recursive SQL can expand a product into all lower-level components. It can also calculate how many units of each component are required after multiplying quantities along each path. This is a practical example of recursion carrying state, not merely carrying an identifier and depth.

The important modelling distinction is that a BOM is usually represented by an edge table: one row says that a parent assembly uses a child component in a specified quantity. A component may have several parents, making the structure a directed graph. You must therefore consider multiple paths, duplicate component totals, and cycles.

## Learning Objectives

By the end of this lesson, you should be able to:

- Model a BOM with a component table and an assembly edge table.
- Expand a product recursively into leaf and intermediate components.
- Carry required quantity through each recursive step.
- Aggregate component requirements across multiple paths.
- Explain why a BOM is graph-like rather than necessarily a tree.
- Detect or prevent cycles in component relationships.
- Distinguish path rows from unique component totals.
- Validate a BOM before using it for costing or procurement.

## Create a Small BOM

The component table describes items. The bom_line table describes which component is used by an assembly and how many units are required per parent unit.

~~~sql
CREATE TEMP TABLE component (
    component_id integer PRIMARY KEY,
    component_name text NOT NULL,
    is_assembly boolean NOT NULL
);

CREATE TEMP TABLE bom_line (
    parent_id integer NOT NULL REFERENCES component(component_id),
    child_id integer NOT NULL REFERENCES component(component_id),
    quantity_per_parent numeric(12,3) NOT NULL CHECK (quantity_per_parent > 0),
    PRIMARY KEY (parent_id, child_id),
    CHECK (parent_id <> child_id)
);

INSERT INTO component VALUES
(100, 'Desk', true),
(110, 'Desktop panel', false),
(120, 'Leg assembly', true),
(130, 'Leg', false),
(140, 'Fastener pack', false),
(150, 'Support brace', false);

INSERT INTO bom_line VALUES
(100, 110, 1),
(100, 120, 4),
(120, 130, 1),
(120, 140, 2),
(120, 150, 1);
~~~

One Desk needs one Desktop panel and four Leg assemblies. Each Leg assembly needs one Leg, two Fastener packs, and one Support brace. Therefore, one Desk needs four Legs, eight Fastener packs, and four Support braces, in addition to the panel.

## Expand One Product

The anchor represents the requested top-level product with a required quantity of one. Each recursive step follows one BOM edge and multiplies the parent's accumulated quantity by the edge quantity.

~~~sql
WITH RECURSIVE explosion AS (
    SELECT
        c.component_id,
        c.component_name,
        c.is_assembly,
        0 AS depth,
        1::numeric AS required_quantity,
        ARRAY[c.component_id] AS path
    FROM component AS c
    WHERE c.component_id = 100

    UNION ALL

    SELECT
        child.component_id,
        child.component_name,
        child.is_assembly,
        parent.depth + 1,
        parent.required_quantity * line.quantity_per_parent,
        parent.path || child.component_id
    FROM explosion AS parent
    JOIN bom_line AS line
      ON line.parent_id = parent.component_id
    JOIN component AS child
      ON child.component_id = line.child_id
    WHERE NOT child.component_id = ANY(parent.path)
)
SELECT component_id, component_name, depth, required_quantity, path
FROM explosion
WHERE depth > 0
ORDER BY path;
~~~

The required_quantity column is state. At the first level, Desk requires four Leg assemblies. At the next level, each of those assemblies requires two Fastener packs, so the total path quantity becomes 4 × 2 = 8. Multiplication is performed at each edge, not added, because quantities are relative to one unit of the parent.

The path predicate prevents the current route from revisiting a component. This example silently avoids cycle-closing edges. For a production validation query, do not silently discard them: return a cycle marker or run a separate validation pass and reject the BOM until the cycle is resolved.

## Aggregate Requirements Across Paths

If the same component appears in multiple branches, the explosion produces multiple path rows. Procurement usually needs the total quantity by component, not one row per route. Group the exploded rows by component_id and sum required_quantity.

~~~sql
WITH RECURSIVE explosion AS (
    SELECT c.component_id, c.component_name, c.is_assembly,
           0 AS depth, 1::numeric AS required_quantity,
           ARRAY[c.component_id] AS path
    FROM component AS c
    WHERE c.component_id = 100

    UNION ALL

    SELECT child.component_id, child.component_name, child.is_assembly,
           parent.depth + 1,
           parent.required_quantity * line.quantity_per_parent,
           parent.path || child.component_id
    FROM explosion AS parent
    JOIN bom_line AS line ON line.parent_id = parent.component_id
    JOIN component AS child ON child.component_id = line.child_id
    WHERE NOT child.component_id = ANY(parent.path)
)
SELECT component_id, component_name,
       SUM(required_quantity) AS total_required
FROM explosion
WHERE depth > 0
GROUP BY component_id, component_name
ORDER BY component_id;
~~~

For the sample, the result includes Desktop panel = 1, Leg assembly = 4, Leg = 4, Fastener pack = 8, and Support brace = 4. If a component is both an intermediate assembly and a purchased item, the business rule must state whether to procure the assembly, explode it, or do both. Avoid counting both levels as if they were independent purchases unless that is intended.

## Multiple Paths and Graph Semantics

A tree gives each non-root node one parent. A BOM graph can give a component several parents. Suppose both a left assembly and a right assembly use the same screw. The recursive query correctly produces one screw requirement through each route. Summing those path quantities gives the combined demand.

This is why deduplicating by component_id before aggregation is incorrect. The two rows may represent distinct contributions. Deduplication should remove accidental repeated source edges, not legitimate paths in the product structure.

The primary key (parent_id, child_id) prevents duplicate direct edges in this simple model. It does not prevent a longer cycle such as A contains B, B contains C, and C contains A. A separate cycle check is necessary before a BOM is approved.

## Validate the Graph

A useful first validation is to detect direct self-reference. The CHECK constraint already prevents parent_id = child_id. Longer cycles require recursive path tracking. The following query starts at every component and records a cycle-closing row.

~~~sql
WITH RECURSIVE walk AS (
    SELECT parent_id AS start_id, child_id AS current_id,
           ARRAY[parent_id, child_id] AS path,
           false AS is_cycle
    FROM bom_line

    UNION ALL

    SELECT walk.start_id, edge.child_id,
           walk.path || edge.child_id,
           edge.child_id = ANY(walk.path)
    FROM walk
    JOIN bom_line AS edge ON edge.parent_id = walk.current_id
    WHERE NOT walk.is_cycle
)
SELECT start_id, current_id, path
FROM walk
WHERE is_cycle;
~~~

This diagnostic can produce duplicate reports for the same underlying cycle because it starts from multiple edges. For a small BOM, that may be acceptable. For a large production graph, consider normalising cycle reports, limiting the starting set, and running validation when a BOM version changes rather than on every procurement query.

## BOM Versioning and Effective Dates

Real manufacturing data changes. A product may use a different component after an engineering change. Do not overwrite the only record of the old BOM if historical orders must remain reproducible. A more complete model can include bom_version, effective_from, effective_to, approval_status, and revision metadata. The recursive query must select the correct approved version for the requested production date.

The version-selection rule must be applied consistently at every recursive level. Otherwise, one product explosion could combine component relationships from incompatible revisions. This is a data modelling and business-rule issue, not something recursion can infer automatically.

## Estimating Cost

Once required quantities are aggregated, they can be joined to a component price table. A cost estimate is then the sum of required quantity multiplied by unit cost. The price needs a currency, effective date, and sourcing rule. A simple numeric sum across mixed currencies is meaningless.

For a reliable cost result:
- Choose one approved BOM version.
- Choose a price effective on the requested date.
- Decide whether intermediate assemblies are purchased or exploded.
- Include scrap factors or yield loss if the business requires them.
- Preserve precision until the final display rounding.
- Record the calculation inputs so a quote can be reproduced.

## Common Mistakes

- Adding quantities along a path instead of multiplying relative quantities.
- Grouping by component too early and losing distinct path contributions.
- Treating a BOM as a tree when components can have multiple parents.
- Assuming a primary key on direct edges prevents longer cycles.
- Silently skipping a cycle without reporting it during validation.
- Mixing BOM revisions or price dates in one calculation.
- Counting both an assembly and all of its children as purchased demand without a business rule.

## Practice Exercises

1. Add two fastener packs to the Desktop panel and calculate the new total.
2. Add a second assembly that also uses Support brace; explain why the total must include both paths.
3. Write a query that returns only leaf components.
4. Explain why a cycle can make an unbounded BOM explosion invalid.

## Worked Answers

1. Insert a bom_line from Desktop panel to Fastener pack with quantity 2. The explosion will create another path; grouped totals will add it to the existing eight.
2. The component appears once per path. SUM(required_quantity) combines legitimate requirements from both assemblies.
3. From the exploded result, retain rows whose component_id has no outgoing bom_line. Use NOT EXISTS against bom_line where parent_id equals the component.
4. A cycle permits repeated multiplication around a loop. Without a defined business interpretation, the required quantity is not a finite acyclic expansion.

## Summary

A BOM is a directed component graph. Recursive SQL expands the graph while carrying cumulative required quantity and path state. Multiply quantities along each path, then sum contributions by component for procurement totals. Preserve distinct paths, validate cycles, and select one consistent BOM revision before calculating costs.

## Key Terminology

- **Bill of materials:** A structured list of components required to build a product.
- **BOM edge:** A parent-to-child component relationship.
- **Explosion:** Expanding an assembly into its lower-level components.
- **Path quantity:** The cumulative quantity required along one route.
- **Leaf component:** A component with no child components in the selected BOM.
- **Directed graph:** A set of nodes connected by one-way relationships.
- **BOM revision:** A controlled version of the component structure.

## Knowledge Check

1. Why does recursive BOM quantity use multiplication?
2. Why can one component appear several times in the raw explosion?
3. When should those path rows be aggregated?
4. Does the direct-edge primary key prevent all cycles?
5. Why must a cost calculation select a consistent effective BOM version?

**Answers:** 1. Each edge quantity is relative to its parent requirement. 2. Different assemblies can require the same component. 3. After preserving each valid path contribution. 4. No. 5. Otherwise the result may combine incompatible product structures.

## Further Reading

- PostgreSQL documentation: WITH Queries — recursive queries and CYCLE.
- PostgreSQL documentation: Aggregate Functions.
- PostgreSQL documentation: Numeric Types.
