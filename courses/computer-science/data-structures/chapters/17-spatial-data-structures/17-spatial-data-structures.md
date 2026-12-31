---
chapter_id: DATA-STRUCTURES-CH17
chapter_number: 17
title: "Spatial Data Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: advanced
order: 17
---

# Chapter 17 — Spatial Data Structures

## Chapter overview

Many data problems are about where rather than only which. A map may need every café inside a neighbourhood. A game may need nearby objects around a moving character. A design tool may need every shape that intersects a selection rectangle. A delivery system may need the closest available driver. These tasks involve coordinates, geometry and relationships between positions.

A normal list can answer such questions by checking every object. That scan is a useful reference implementation, but it becomes expensive when the collection is large or the same spatial questions are asked repeatedly. Spatial data structures organise points, regions or extended objects so that large parts of the collection can sometimes be skipped.

The chapter progresses from the query itself to four families of spatial indexes. Learners first define coordinate spaces and query boundaries. They then partition points with k-d trees, recursively divide regular space with quadtrees and octrees, and index rectangles or other extended objects with R-trees. The final lesson compares these structures by geometry, dimensionality, update frequency, memory and query workload.

## Why this chapter matters

Spatial indexes appear in geographic information systems, database engines, computer-aided design, simulation, robotics, games, image tiling and logistics. Their performance depends strongly on data distribution and dimension. A structure that is excellent for two-dimensional points may be a poor choice for overlapping polygons or high-dimensional feature vectors. Understanding the query and the data is therefore more important than memorising a single best tree.

## Learning objectives

By the end of this chapter, learners can:

- Define a coordinate system and explain why units and coordinate reference systems matter.
- Distinguish window, radius, nearest-neighbour and spatial-join queries.
- Implement a correct brute-force spatial query as a reference.
- Build a balanced two-dimensional k-d tree and trace nearest-neighbour pruning.
- Explain how quadtrees and octrees recursively subdivide space.
- Describe R-tree nodes, minimum bounding rectangles, candidate filtering and update trade-offs.
- Compare spatial indexes using geometry, dimensions, selectivity, update rate and memory.
- Validate indexed query answers against a simple scan and benchmark the complete workload.

## Prerequisites

Learners should know arrays, recursion, binary trees, sorting, Big-O notation and basic coordinate pairs. Chapters 7–10 introduced trees and graphs. Geometry is kept at an introductory level: the lessons define the small number of terms they need.

## Lessons

1. [Spatial Queries and Coordinates](./lessons/01-spatial-queries-and-coordinates.md) — completed
2. [K-D Trees: Partitioning Points](./lessons/02-kd-trees.md) — completed
3. [Quadtrees and Octrees: Dividing Space](./lessons/03-quadtrees-and-octrees.md) — completed
4. [R-Trees and Bounding Rectangles](./lessons/04-r-trees-and-bounding-rectangles.md) — completed
5. [Spatial Index Selection and Case Studies](./lessons/05-spatial-index-selection.md) — completed

## Practical activities

- Define a two-dimensional coordinate window and return every point inside it using a scan.
- Build a k-d tree from a small point collection and trace the nearest-neighbour search.
- Draw a quadtree for a point distribution and show how a range query skips disjoint cells.
- Trace an R-tree window query and distinguish candidate objects from exact matches.
- Select an index for a map, a CAD drawing and a frequently updated game world; defend each choice.
- Compare every indexed result with a brute-force answer, including points on boundaries and duplicate coordinates.

## Assessment design

The practical assessment requires a small k-d tree or quadtree implementation, tests against a brute-force reference, and a short design note. The design note must identify the geometry being indexed, coordinate system, query mix, update rate, dimensionality, expected selectivity and performance risks. Learners must explain why an index can return candidates that still require an exact geometric test.

## Visual assets

Eleven original, dependency-free SVG diagrams are embedded in the lessons. Lessons 1, 2, 4 and 5 have two each; Lesson 3 has a third dedicated range-pruning diagram.

| Lesson | SVG asset | Visual purpose |
|---|---|---|
| 1 | 01-point-cloud-and-window.svg | Point collection and inclusive rectangular query window. |
| 1 | 02-spatial-query-types.svg | Window, radius, nearest-neighbour and spatial-join query shapes. |
| 2 | 03-kd-tree-partitions.svg | Alternating axis-aligned splits and the corresponding tree. |
| 2 | 04-nearest-neighbour-pruning.svg | Near-side search and the split-plane pruning test. |
| 3 | 05-quadtree-subdivision.svg | Repeated four-way subdivision around a point distribution. |
| 3 | 05b-quadtree-range-pruning.svg | Shows a window query visiting intersecting cells and pruning disjoint subtrees. |
| 3 | 06-octree-cells.svg | Eight children of a three-dimensional cell. |
| 4 | 07-rtree-bounding-rectangles.svg | Object rectangles grouped into minimum bounding rectangles. |
| 4 | 08-rtree-window-search.svg | Branch pruning and candidate filtering for a window query. |
| 5 | 09-spatial-index-selection.svg | Structure selection by geometry and workload. |
| 5 | 10-spatial-query-pipeline.svg | Coordinate validation, index lookup and exact refinement. |

Each SVG has a descriptive title and description, readable labels, a responsive viewBox and no external dependencies.

## Further reading

- Bentley, Jon L. “Multidimensional Binary Search Trees Used for Associative Searching.” Communications of the ACM, 1975.
- Finkel, Raphael A., and Jon Louis Bentley. “Quad Trees: A Data Structure for Retrieval on Composite Keys.” Acta Informatica, 1974.
- Guttman, Antonin. “R-Trees: A Dynamic Index Structure for Spatial Searching.” Proceedings of SIGMOD, 1984.
- PostGIS documentation, “Spatial Indexing”: https://postgis.net/workshops/postgis-intro/indexing.html
- PostgreSQL documentation, “GiST Indexes”: https://www.postgresql.org/docs/current/gist.html
- Boost.Geometry, “R-tree”: https://www.boost.org/doc/libs/release/libs/geometry/doc/html/geometry/reference/spatial_indexes/boost__geometry__index__rtree.html
