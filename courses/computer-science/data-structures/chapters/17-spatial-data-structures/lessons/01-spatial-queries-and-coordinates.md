---
lesson_id: DATA-STRUCTURES-CH17-L01
title: "Spatial Queries and Coordinates"
chapter_id: DATA-STRUCTURES-CH17
course_id: DATA-STRUCTURES
status: completed
order: 1
difficulty: advanced
estimated_minutes: 40
---

# Spatial Queries and Coordinates

## Why this matters

A normal search asks whether an item has a property: whether a product has a certain name, for example. A spatial search asks where an item is and how its position relates to another place or shape. A map application may need every restaurant inside a selected neighbourhood. A game may need nearby objects around a character. A delivery service may need the closest driver to a customer.

The coordinates alone do not answer these questions. We must define what the numbers represent, how distances are measured, what counts as inside a region, and which query is being asked. Those choices become the contract that any spatial index must preserve.

![A point collection with a rectangular query window; points inside the inclusive window are highlighted.](./01-point-cloud-and-window.svg)

## Learning objectives

- Explain a coordinate pair and distinguish a local Cartesian plane from geographic latitude and longitude.
- Define window, radius, nearest-neighbour and spatial-join queries.
- Write a brute-force window query with explicit boundary semantics.
- Explain why a spatial index is an optimisation of a query contract, not a replacement for it.

## Coordinates are measurements in a defined space

A two-dimensional point is commonly written as (x, y). The x coordinate measures position along one axis; y measures position along another. On a simple classroom grid, both may be measured in metres. In a computer-aided design file, they may be millimetres. In a map dataset, the values may be longitude and latitude in degrees.

These values are not interchangeable. A difference of one degree of longitude does not represent the same distance everywhere on Earth, and distances calculated directly from latitude and longitude using the ordinary flat-plane formula can be misleading over large areas. Real geographic systems use a coordinate reference system (CRS) to describe how coordinates relate to the Earth. Many local distance and area queries first transform geographic coordinates into a suitable projected coordinate system whose units and distortion are appropriate for the region.

Before choosing an index, record the coordinate system and its units. Two layers whose coordinates use different reference systems must not be compared as if they were in the same plane. A spatial index usually assumes that the values supplied to it already obey one consistent coordinate model.

## Four common spatial queries

A **window query** asks for every point or object that intersects a rectangular region. An axis-aligned window is described by minimum and maximum values on each axis. xmin and xmax define the horizontal limits; ymin and ymax define the vertical limits.

For an inclusive window, a point (x, y) is inside when xmin ≤ x ≤ xmax and ymin ≤ y ≤ ymax. Inclusive means that points exactly on an edge count as matches. Another system may define a half-open region, so never assume the boundary rule.

A **radius query** asks for every item whose distance from a centre is at most a chosen radius. For ordinary two-dimensional Euclidean distance, the squared distance between points p and q is (px − qx)² + (py − qy)². Comparing squared distances avoids a square-root operation.

A **nearest-neighbour query** asks for the closest item to a query point. A k-nearest-neighbour query asks for the closest k items. Ties need a documented rule: return all items at the tied distance, or return exactly k using a stable tie-breaker.

A **spatial join** relates two collections by a geometric rule. For example, it may find every delivery zone containing a store, or every road segment that intersects a construction area. The result is a set of matching pairs, not merely a list of individual objects.

![A comparison of window, radius, nearest-neighbour and spatial-join query shapes.](./02-spatial-query-types.svg)

## Start with a reference scan

An index should be compared with a simple implementation that checks every item. This scan is easy to inspect and is often fast enough for small data. More importantly, it gives us a trusted answer to test against after adding a tree.

The following function uses inclusive boundaries and checks the window before scanning:

```python
def points_in_window(points, bounds):
    xmin, ymin, xmax, ymax = bounds
    if xmin > xmax or ymin > ymax:
        raise ValueError("Window minimum must not exceed its maximum")

    return [
        point for point in points
        if xmin <= point[0] <= xmax
        and ymin <= point[1] <= ymax
    ]


points = [(1, 2), (4, 5), (5, 5), (8, 3), (4, 9)]
print(points_in_window(points, (4, 3, 8, 5)))
# [(4, 5), (5, 5), (8, 3)]
```

The scan performs O(n) point checks for n stored points and uses O(k) output space when k results are returned. If the caller only needs a count, the implementation can count matches without storing the output list. The scan does not become incorrect merely because n grows; it simply may become too expensive for the workload.

## What an index can and cannot do

A spatial index stores extra organisation so a query can avoid checking every object. A k-d tree partitions points by coordinate values. A quadtree partitions a two-dimensional area into cells. An R-tree groups objects using bounding rectangles. Each structure has a different idea of what can be safely skipped.

An index may first return **candidates**: objects whose bounding regions overlap the query. A more exact geometry test may still be necessary. For instance, a polygon's bounding rectangle may overlap the query window even though the polygon itself does not. Returning the candidate without refinement can produce a false positive.

An index also has a cost. It consumes memory, must be built, and may require updates when objects move. If the collection is tiny or changes constantly, a scan can be a better engineering choice. Measure the entire workload, not just the query step.

## Worked example: a neighbourhood selection

Imagine a small map layer containing the points of six public facilities. A user draws a rectangular map selection. First, confirm that all points and the window share the same coordinate system. Next, read the boundary rule from the application specification. Then apply the four inequalities to each point. Finally, compare the returned point identifiers with a map-based visual check.

If the application later stores hundreds of thousands of facilities and users repeat the same query pattern, test a spatial index. The expected answer must remain the same as the scan for every tested input, including points that lie exactly on xmin, xmax, ymin or ymax. The index changes the route to the answer, not the answer itself.

## Common mistakes

- Treating degrees of latitude/longitude as metres without a projection or suitable distance calculation.
- Mixing coordinate systems or axis order between layers.
- Using strict inequalities in one implementation and inclusive inequalities in another.
- Assuming a bounding-box match proves that two complex shapes intersect.
- Benchmarking only a successful query while ignoring build, update and memory costs.
- Forgetting that a radius or nearest-neighbour query needs a defined distance metric.

## Exercises with answer guidance

1. A window is (2, 3, 7, 9). Does (7, 5) match under inclusive semantics? **Guidance:** yes; it lies on the right edge. Under a half-open convention it may not.
2. Which query returns pairs of stores and delivery zones? **Guidance:** a spatial join, because the output relates two collections.
3. Why keep a brute-force implementation after adding an index? **Guidance:** it is a correctness oracle for tests and a baseline for deciding whether the index is worthwhile.
4. A rectangle overlaps a polygon's bounding box but not the polygon. What should happen? **Guidance:** the index can return the polygon as a candidate, but an exact geometry predicate must reject it.

## Knowledge check

- What must be recorded before calculating spatial distance? **Answer:** the coordinate reference system, units and distance model.
- What is the difference between a window query and a nearest-neighbour query? **Answer:** a window query returns all objects satisfying a region predicate; nearest-neighbour returns the closest object or k closest objects by a stated metric.
- Does an index guarantee sublinear time for every spatial dataset? **Answer:** no. Distribution, dimension, overlap, selectivity and query shape affect performance; worst-case work can approach a scan.

## Summary

Spatial data structures accelerate queries about positions and shapes. Correct work begins with coordinates, units, boundary rules and a precise query type. A simple scan is both a useful baseline and a correctness reference. An index should preserve that query contract, and candidate results may need exact geometric refinement.

## Key terminology

- **Coordinate:** numeric position along one axis of a defined space.
- **Coordinate reference system (CRS):** the rules and reference used to interpret geographic coordinate values.
- **Window query:** a query that returns objects inside or intersecting a specified region.
- **Radius query:** a query that returns objects within a chosen distance from a centre.
- **Nearest neighbour:** the closest object under a defined distance measure.
- **Spatial join:** a query that relates two collections using a geometric condition.
- **Candidate:** an object that may match and needs a more exact test.
- **Bounding box:** an axis-aligned rectangle or box that encloses an object.

## Further reading

- PostGIS documentation, “Spatial Indexing”: https://postgis.net/workshops/postgis-intro/indexing.html
- Open Geospatial Consortium, “Coordinate Reference Systems”: https://www.ogc.org/standard/crs-wkt/
- PostgreSQL documentation, “Geometric Types”: https://www.postgresql.org/docs/current/datatype-geometric.html
