---
lesson_id: DATA-STRUCTURES-CH17-L05
title: "Spatial Index Selection and Case Studies"
chapter_id: DATA-STRUCTURES-CH17
course_id: DATA-STRUCTURES
status: completed
order: 5
difficulty: advanced
estimated_minutes: 45
---

# Spatial Index Selection and Case Studies

## Why this matters

Knowing how to draw a k-d tree, quadtree or R-tree is only part of the job. An engineer must decide which structure fits a particular dataset and workload. A two-dimensional map of points, a collection of building polygons and a three-dimensional game world have different shapes and update patterns. A structure that performs well for one may be a poor fit for another.

This lesson brings the chapter together. It turns the query, geometry and update profile into a reasoned choice, then describes a practical test plan that can reveal whether the decision was correct.

![A decision map compares spatial structures using geometry and workload needs.](./09-spatial-index-selection.svg)

## Learning objectives

- Compare k-d trees, quadtrees, octrees and R-trees by the data they organise.
- Explain how dimensionality, distribution, overlap and updates influence query speed.
- Design a test that compares index answers with a brute-force reference.
- Describe the filter-and-refine pipeline used for many complex geometries.

## Start with the data and operations

Before selecting a structure, answer these questions:

1. **What is one stored item?** Is it a point, rectangle, polygon, line segment, 3D object or feature vector?
2. **What queries dominate?** Are they window queries, nearest neighbours, radius searches, collision candidates or spatial joins?
3. **How many dimensions exist?** A low-dimensional map is different from a 64-dimensional feature vector.
4. **How often does data change?** Is the collection static, appended in batches, or continuously updated?
5. **How selective are queries?** Does a typical query return ten objects from a million, or most of the collection?
6. **What is the coordinate model?** Are values planar metres, geographic coordinates, image pixels or another space?
7. **What resources are constrained?** Memory, storage page size, build time, update latency and response-time targets all matter.

The answers describe a workload, not merely a data structure. Keep a written record so that another engineer can understand the decision later.

## Compare the main families

| Structure | Natural data | Strength | Main caution |
|---|---|---|---|
| K-d tree | Points in a modest number of dimensions | Coordinate partitioning and nearest-neighbour search | Worst-case scans; high dimensions weaken pruning |
| Quadtree | 2D points, tiles or bounded regions | Adaptive subdivision of sparse and dense areas | Deep cells, split-boundary rules and large objects |
| Octree | 3D points, volumes or occupancy data | Adaptive 3D spatial subdivision | More child references and memory in dense volumes |
| R-tree | Rectangles and objects with spatial extent | Window filtering and spatial joins | Overlapping MBRs may cause many branches and candidates |

A k-d tree is a reasonable first candidate for a low-dimensional point set with nearest-neighbour queries. A quadtree suits a two-dimensional bounded world where spatial density varies and region queries are common. An octree extends adaptive subdivision to a three-dimensional world. An R-tree is a strong candidate for extended objects such as parcels, building footprints and line or polygon geometries.

These are starting points, not guarantees. A database may already provide a tested spatial index. The first practical choice is often to use the database's documented index and operators rather than implement a tree from scratch. Custom code is appropriate when the application's data model or performance needs justify owning the implementation.

![A spatial-search pipeline validates coordinates, queries an index, refines candidates and checks results.](./10-spatial-query-pipeline.svg)

## Dimensionality and the curse of dimension

Many spatial structures rely on geometric separation. As dimensions increase, points become sparse in a larger volume and distances become less discriminating. The regions that an index must visit can become a large fraction of the dataset. This is one form of the **curse of dimensionality**.

For two or three dimensions, a k-d tree or other spatial partition can prune effectively on suitable data. For dozens or hundreds of dimensions, compare against a scan and consider algorithms designed for vector similarity, approximate nearest neighbours or domain-specific distance metrics. Do not assume that adding more coordinate axes to a 2D index automatically preserves its advantage.

Metric choice also matters. Euclidean distance is not right for every problem. Geographic routing distance may follow a road network. A map may need geodesic distance. A similarity model may use cosine or another metric. The index must support a lower bound that is valid for the chosen query metric, or its pruning logic may be incorrect.

## Three design case studies

**Case A — A regional map of public facilities.** Each facility is a point in a projected coordinate system measured in metres. Users ask for facilities inside the visible map window and for the closest facility to a location. A k-d tree or quadtree is a candidate. If the application already uses a spatial database, its supported point index may be simpler to operate. Test window selectivity, clustered city centres and empty rural regions.

**Case B — A frequently edited CAD drawing.** Objects are rectangles, lines and irregular shapes. Users select a region and ask which objects intersect it. An R-tree is a natural candidate because its MBRs group objects with spatial extent. Use bounding-box filtering followed by exact geometry predicates. Test long thin shapes, large objects and many overlapping boxes.

**Case C — A three-dimensional game world.** The world has moving entities, terrain and collision queries. An octree or a spatial hash/grid may be appropriate, depending on movement and density. A static terrain mesh and dynamic actors may need separate indexes. Rebuilding or updating the index at a fixed simulation step may be safer than trying to optimise every small movement immediately.

## A disciplined validation and benchmark plan

For each test dataset, keep a copy of the original object identifiers. Generate queries from realistic distributions and include edge cases. For every query:

1. Calculate the expected answer using a simple scan and the exact predicate.
2. Run the indexed search.
3. Apply any required exact refinement.
4. Compare sorted identifiers, not just result counts.
5. Record build time, query latency, update latency, memory, candidates examined and final matches.
6. Repeat across sparse, clustered, uniform and adversarial distributions.

Correctness tests should include empty data, one object, duplicate coordinates, points on every boundary, zero-area windows, very broad windows and queries that return no matches. For nearest-neighbour search, test equal-distance ties and a query outside the data bounds. For R-trees, use shapes whose bounding boxes overlap even when the actual shapes do not.

Measure a range of data sizes. A scan may win for small n because it has almost no setup cost. An index may win when many selective queries reuse the same build. If updates are frequent, rebuild cost and update cost may dominate. Record percentiles such as median and high-percentile latency rather than relying on one lucky query.

## Common mistakes

- Selecting a structure before defining the query and geometry.
- Ignoring coordinate systems, units and distance metrics.
- Comparing index output counts instead of exact object identifiers.
- Reporting only average query time while ignoring slow cases.
- Forgetting preprocessing, updates, storage and memory.
- Using a 2D or 3D partition for high-dimensional vectors without testing.
- Assuming all spatial database indexes have identical operators or guarantees.

## Exercises with answer guidance

1. You store two million 2D points and repeatedly ask for the nearest point. Which structure is a candidate? **Guidance:** a k-d tree is a natural candidate; benchmark it against the scan and the database's point index.
2. You index building polygons that change daily and query map windows. Which family is a candidate? **Guidance:** an R-tree is designed for spatial objects with extent; include update and exact-refinement costs.
3. Why test clustered data as well as uniform data? **Guidance:** tree depth, overlap and pruning depend on distribution; uniform-only tests can hide important failure modes.
4. An indexed query returns 34 records and the scan returns 34. Is that enough proof? **Guidance:** no; compare exact identifiers, because two different sets can have the same count.

## Knowledge check

- What is the first question in index selection? **Answer:** what geometry is stored and which queries must be supported.
- Why can high-dimensional nearest-neighbour search be difficult for a k-d tree? **Answer:** geometric pruning becomes less selective and may visit most points.
- What must be measured besides query latency? **Answer:** build time, update cost, memory, candidate count, output size and tail latency.

## Summary

There is no universal spatial index. K-d trees organise low-dimensional points, quadtrees and octrees adaptively subdivide two- and three-dimensional regions, and R-trees group objects by bounding rectangles. The right choice follows from the geometry, query mix, dimensions, data distribution, update profile and resource limits. Validate answers against a brute-force reference and benchmark the complete lifecycle.

## Key terminology

- **Selectivity:** the fraction of the stored collection that a query returns or examines.
- **Curse of dimensionality:** the difficulty of maintaining useful geometric separation as dimensions increase.
- **Spatial hash/grid:** a structure that assigns objects to fixed spatial cells using a hash or grid key.
- **Workload:** the combination of query types, data sizes, updates and performance requirements.
- **Tail latency:** the slower end of a latency distribution, often measured with high percentiles.
- **Candidate filtering:** a fast test that removes objects that cannot match.
- **Exact refinement:** applying the real geometric predicate to candidates.
- **Benchmark:** a controlled measurement used to compare implementations under representative conditions.

## Further reading

- Samet, Hanan. Foundations of Multidimensional and Metric Data Structures. Morgan Kaufmann, 2006.
- PostGIS documentation, “Spatial Indexing”: https://postgis.net/workshops/postgis-intro/indexing.html
- PostgreSQL documentation, “GiST Indexes”: https://www.postgresql.org/docs/current/gist.html
- Boost.Geometry, “R-tree”: https://www.boost.org/doc/libs/release/libs/geometry/doc/html/geometry/reference/spatial_indexes/boost__geometry__index__rtree.html
