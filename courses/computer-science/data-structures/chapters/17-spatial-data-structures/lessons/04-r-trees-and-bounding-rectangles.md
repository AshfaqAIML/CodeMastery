---
lesson_id: DATA-STRUCTURES-CH17-L04
title: "R-Trees and Bounding Rectangles"
chapter_id: DATA-STRUCTURES-CH17
course_id: DATA-STRUCTURES
status: completed
order: 4
difficulty: advanced
estimated_minutes: 45
---

# R-Trees and Bounding Rectangles

## Why this matters

A k-d tree is designed around points and coordinate splits. But many spatial databases store objects that have width and area: buildings, roads, lakes, parcels, floor plans and delivery zones. A single point is not enough to describe these objects. An R-tree is designed to index spatial objects by grouping them inside bounding rectangles.

The key idea is simple: every object or child subtree is enclosed by a **minimum bounding rectangle (MBR)**. Nearby or overlapping rectangles are grouped into parent rectangles. A query compares its search region with these boxes and skips branches that cannot contain a match.

![An R-tree hierarchy groups object rectangles inside larger minimum bounding rectangles.](./07-rtree-bounding-rectangles.svg)

## Learning objectives

- Define a minimum bounding rectangle and explain how R-tree nodes use it.
- Trace an R-tree window query from root to candidate objects.
- Distinguish bounding-box filtering from exact geometry matching.
- Explain insertion, splitting, overlap and bulk-loading trade-offs.

## The R-tree structure

An R-tree is a height-balanced tree designed for spatial objects. Its leaves contain entries that identify real objects and their bounding rectangles. Internal nodes contain entries for child nodes, each paired with a bounding rectangle that encloses every entry below that child. A search starts at the root and visits every child whose rectangle intersects the query region.

The tree is balanced in height, but unlike a classic binary search tree, a node can contain many entries. Its branching factor is usually much larger than two. A node has a maximum capacity based on page size or implementation choice. When an insertion overflows a node, the entries must be split into two groups and the parent bounds updated.

The rectangles of sibling entries may overlap. That is an important difference from a k-d tree's coordinate partition: a query can intersect more than one child rectangle and must visit each candidate branch. If sibling rectangles overlap heavily, pruning becomes weak and the query may examine a large part of the index.

## Window search: filter, then refine

Suppose the query window is a rectangle selected by a user. The R-tree checks the query against each root entry. Disjoint entries are skipped. Intersecting entries lead to their child nodes. At a leaf, an intersecting object bounding rectangle becomes a candidate.

The candidate set is not necessarily the final answer. If a building footprint is an irregular polygon, its MBR may overlap the query while the polygon itself does not. The system must run the exact geometry predicate on candidates before returning final matches. This two-stage process is often called **filter and refine**.

![A window query visits only R-tree branches whose bounding rectangles overlap the window, then refines candidates.](./08-rtree-window-search.svg)

The bounding rectangle is a safe filter when it truly encloses the object. If an object is missing from the rectangle or the rectangle is calculated incorrectly, the index could create a false negative by skipping a real match. A loose rectangle may produce extra false positives, but exact refinement can remove them. This is why geometry bounds must be conservative and correct.

## Why the tree stays balanced

R-trees use node capacities and split strategies to keep the height controlled. During insertion, an algorithm chooses a child whose rectangle needs relatively little enlargement to include the new entry. Different variants consider area, overlap, margin or combinations of these measurements. When a node overflows, a split algorithm divides the entries. The goal is to avoid parent boxes that overlap too much or cover unnecessarily large empty regions.

There is no single universally best split rule. A split that is good for one data distribution may be poor for another. R*-trees, for example, refine insertion and split heuristics to improve search behaviour in many workloads. Bulk loading can be better when a large static dataset is available at once, because entries can be ordered and packed into nodes rather than inserted one by one.

## A conceptual query trace

Use this example:

1. The root contains three child rectangles.
2. The query window overlaps the first and third rectangles but not the second.
3. The search descends into the first and third child nodes only.
4. At the leaf level, it identifies four object rectangles that overlap the query.
5. Exact polygon tests reject one candidate and retain three real intersections.

The search has safely skipped a complete branch and one candidate has been eliminated in refinement. But if every child rectangle overlapped the query, the index would not save much work. The overlap and selectivity of the workload matter.

## Where R-trees are useful

R-trees and their variants are common in geographic databases, CAD systems, spatial file formats and map services. They are useful when indexed objects have extent and their bounding rectangles provide a meaningful filter. Database implementations may expose spatial indexes through a generalised search-tree framework. The application still needs to understand the exact operators supported by its database and geometry library.

R-trees are also useful for spatial joins. One collection can be indexed, and each object in the other collection can query the index for potential matches. The join then applies the exact relation, such as intersects, contains or within, to the candidates. The index reduces comparisons when spatial regions are selective.

## Updates and practical limits

Insertion and deletion change node bounds and can trigger splits, merges or reinsertion. This flexibility is valuable for changing datasets, but updates are not free. Frequent edits may create less favourable node layouts; some systems periodically rebuild or reorganise the index. A read-heavy static collection may benefit from bulk loading. A highly dynamic system should measure insert, delete and query costs together.

An R-tree does not make complex geometry cheap in every case. Huge objects, long thin geometries, overlapping rectangles and very broad queries can lead to many candidates. A broad query that returns most records must still spend time producing those results. No spatial index can make output work disappear.

## Common mistakes

- Assuming sibling MBRs never overlap.
- Returning every candidate without applying the exact geometry predicate.
- Using a bounding rectangle that fails to enclose the object.
- Ignoring the cost of node splits and updates.
- Measuring only a selective query and ignoring broad, low-selectivity queries.
- Expecting an R-tree to be optimal for high-dimensional numeric vectors.

## Exercises with answer guidance

1. What does an internal R-tree entry store? **Guidance:** a child pointer or reference plus an MBR that encloses that child's contents.
2. A polygon's MBR overlaps a query but the polygon does not. Is it an index error? **Guidance:** no; it is a false-positive candidate that exact refinement should reject.
3. Why can overlapping sibling boxes hurt performance? **Guidance:** the search may need to visit multiple branches for the same query.
4. When is bulk loading attractive? **Guidance:** when many objects are available before queries begin and the dataset is mostly static.

## Knowledge check

- What is an MBR? **Answer:** the smallest axis-aligned rectangle that encloses an object or a set of objects.
- Why does an R-tree query sometimes visit more than one branch? **Answer:** child rectangles can overlap, and every intersecting branch remains a possible source of results.
- What is the filter-and-refine pattern? **Answer:** use bounding regions to find candidates, then apply the exact geometry test to each candidate.

## Summary

R-trees organise spatial objects by enclosing them in minimum bounding rectangles. A query prunes branches with disjoint rectangles and gathers candidate objects from intersecting leaves. Because rectangles approximate complex geometry, candidates often require exact refinement. Node overlap, update rate, split strategy and query selectivity determine practical performance.

## Key terminology

- **R-tree:** a balanced spatial index that groups objects using bounding rectangles.
- **Minimum bounding rectangle (MBR):** the smallest axis-aligned rectangle enclosing an object or group of objects.
- **Node capacity:** the maximum or target number of entries stored in a node.
- **Overlap:** the shared area between two bounding regions.
- **Filter and refine:** first find safe candidates, then test their exact geometry.
- **False positive:** a candidate that passes the coarse filter but fails the exact predicate.
- **Bulk loading:** constructing an index from a large collection in batches rather than inserting one object at a time.
- **Spatial join:** matching pairs of geometries by a spatial relationship.

## Further reading

- Guttman, Antonin. “R-Trees: A Dynamic Index Structure for Spatial Searching.” Proceedings of SIGMOD, 1984.
- Beckmann et al. “The R*-Tree: An Efficient and Robust Access Method for Points and Rectangles.” Proceedings of SIGMOD, 1990.
- PostgreSQL documentation, “GiST Indexes”: https://www.postgresql.org/docs/current/gist.html
- Boost.Geometry, “R-tree”: https://www.boost.org/doc/libs/release/libs/geometry/doc/html/geometry/reference/spatial_indexes/boost__geometry__index__rtree.html
