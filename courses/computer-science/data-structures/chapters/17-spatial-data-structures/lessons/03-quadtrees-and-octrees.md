---
lesson_id: DATA-STRUCTURES-CH17-L03
title: "Quadtrees and Octrees: Dividing Space"
chapter_id: DATA-STRUCTURES-CH17
course_id: DATA-STRUCTURES
status: completed
order: 3
difficulty: advanced
estimated_minutes: 45
---

# Quadtrees and Octrees: Dividing Space

## Why this matters

A city map may contain dense clusters of buildings in the centre and large empty parks at the edge. A game map may contain many objects in one corner and almost none elsewhere. Dividing the entire map into a fixed grid wastes space in empty areas and may leave crowded areas with too many objects in one cell. A quadtree adapts by recursively dividing only the cells that need more detail.

A quadtree is a tree for two-dimensional regions. Each divided cell has four children. An octree applies the same idea to three dimensions and gives a cell eight children. The tree describes space, not just a collection of values.

![A region is divided into four equal quadrants, with dense cells subdivided again.](./05-quadtree-subdivision.svg)

## Learning objectives

- Explain how a quadtree recursively divides a two-dimensional region.
- Describe leaf capacity, maximum depth and the handling of boundary points.
- Explain the corresponding eight-way subdivision used by octrees.
- Trace a range query that skips cells disjoint from the query region.

## The quadtree idea

Start with a root rectangle that covers the complete domain. A leaf cell stores a small number of points. When the number exceeds a chosen capacity, the cell is split into four equal quadrants: northwest, northeast, southwest and southeast. Each point is moved into exactly one child. A child can remain a leaf or split again when it becomes crowded.

The capacity is a design choice. A very small capacity produces a deeper tree and more nodes. A very large capacity keeps the tree shallow but leaves more points to scan inside each leaf. Some implementations use capacity 1; others choose a larger number such as 4, 8 or 16. Measure the actual query workload rather than assuming one value is always best.

A practical implementation also needs a maximum depth or a minimum cell size. Duplicate coordinates can repeatedly land in the same child, so splitting forever is not safe. When a leaf reaches the maximum depth, it must be allowed to hold more than the usual capacity. That rule guarantees that insertion terminates.

## Assign each point to one child

Let the cell span xmin to xmax and ymin to ymax. Its midpoint is mx = (xmin + xmax) / 2 and my = (ymin + ymax) / 2. For a point (x, y), a consistent rule can use x greater than or equal to mx to choose the right half and y greater than or equal to my to choose the upper half. Combining the two choices identifies one of four children.

Boundary rules matter. If all child rectangles are treated as closed, a point on a split line may appear to belong to two children. Most implementations avoid ambiguity by using half-open child intervals, or they explicitly assign equality to exactly one side. The root boundary still needs a clear rule for its outer maximum edge.

The following helper illustrates the four-way assignment. The returned integer is a compact child index; a real implementation would use that index to select a child node and verify that the point lies inside the parent cell.

```python
def quadrant_index(point, midpoint):
    x, y = point
    mx, my = midpoint
    return (1 if x >= mx else 0) + (2 if y >= my else 0)


print(quadrant_index((8, 2), (5, 5)))  # 1: right and lower
print(quadrant_index((2, 8), (5, 5)))  # 2: left and upper
```

## Querying a quadtree

A window query begins at the root. If a cell's rectangle does not intersect the query window, no point inside that cell can match, so the complete subtree can be skipped. If the cell is a leaf, test each stored point using the exact point-in-window condition. If it is divided, visit its children whose cells intersect the query.

This process combines two checks. The cell-rectangle intersection test decides whether a region can contain results. The exact point predicate decides whether an individual stored point qualifies. It is still important to use the same inclusive or half-open boundary semantics as the reference scan.

![Quadtree range search skips disjoint cells and examines points only in intersecting leaves.](./05-quadtree-subdivision.svg)

One common rectangle-intersection test for inclusive axis-aligned bounds is:

```python
def rectangles_intersect(a, b):
    ax1, ay1, ax2, ay2 = a
    bx1, by1, bx2, by2 = b
    return not (
        ax2 < bx1 or bx2 < ax1
        or ay2 < by1 or by2 < ay1
    )
```

If two rectangles merely touch at an edge, this function considers them intersecting. Change the inequalities if the application uses a different boundary convention. For complex objects, the cell test is normally a coarse filter; an exact geometry predicate may still be required.

## From four children to eight

An octree divides a three-dimensional cell by its x, y and z midplanes. Each axis has a lower and upper half, producing 2 × 2 × 2 = 8 octants. A child index can be formed from three bits: one for each axis. The same design principles apply: one unique child assignment, a stopping condition, and region-based pruning.

Octrees are used in 3D graphics, point-cloud processing, collision detection, robotics and simulation. They can group nearby points, make empty volumes cheap to skip and support level-of-detail rendering. A dense cluster may need deeper cells than an empty volume. The tree is adaptive rather than a fixed-resolution voxel grid, although many systems combine octrees with voxel data.

![A cubic region is split at its three midplanes into eight child octants.](./06-octree-cells.svg)

## Storage and trade-offs

A leaf stores points or references to objects. An internal node stores its region bounds and child references. Some variants store aggregate information such as a count, occupancy flag, colour, density or approximation. The aggregate can answer a query without opening every leaf when the requested result permits approximation.

The tree's shape depends on the data distribution. An empty or sparse region needs few nodes. A highly clustered region may create a deep chain of subdivisions unless the maximum depth stops it. Updating moving objects may require removal and reinsertion. Large objects that cross several cells need a policy: store them once in a parent, insert references into multiple children, or use a different structure. Storing copies in multiple cells complicates duplicate elimination during queries.

Quadtrees and octrees fit points, spatial tiles and bounded volumes particularly well. They are not automatically best for arbitrary overlapping rectangles or long irregular shapes. R-trees are often a more natural fit for objects whose bounding boxes overlap and extend across space.

## Common mistakes

- Allowing a point on a split boundary to be assigned to two children.
- Splitting identical points indefinitely without a maximum depth.
- Forgetting to redistribute points after a leaf splits.
- Treating cell intersection as proof that an individual point or shape matches.
- Ignoring large objects that cross several cells.
- Choosing a very small leaf capacity without measuring tree depth and memory overhead.

## Exercises with answer guidance

1. Why does a quadtree create four children? **Guidance:** two dimensions split into lower and upper halves on each axis, producing four combinations.
2. A quadtree leaf is full but already at maximum depth. What should insertion do? **Guidance:** retain the new point in that leaf rather than splitting again.
3. How many children can an octree have? **Guidance:** eight, because each of three axes has two halves.
4. Why can a range query skip a disjoint cell? **Guidance:** the cell encloses all objects assigned to its descendants, so a query that cannot intersect the cell cannot intersect those objects under the same region model.

## Knowledge check

- What is the primary spatial unit represented by a quadtree node? **Answer:** a bounded two-dimensional cell.
- What controls whether a leaf subdivides? **Answer:** usually a capacity or resolution threshold, subject to maximum depth or minimum cell size.
- What is the difference between an octree and a quadtree? **Answer:** an octree partitions three-dimensional volumes into up to eight children; a quadtree partitions two-dimensional regions into up to four.

## Summary

Quadtrees and octrees recursively subdivide space. They keep sparse regions compact and create greater detail where objects cluster. Their effectiveness depends on capacity, depth, boundary rules and object size. Range queries use cell intersection to skip impossible regions, then test individual objects exactly.

## Key terminology

- **Quadtree:** a tree that recursively divides two-dimensional regions into four children.
- **Octree:** a tree that recursively divides three-dimensional regions into eight children.
- **Leaf capacity:** the preferred maximum number of objects stored in a leaf before subdivision.
- **Midplane:** a plane or line halfway across a region on one coordinate axis.
- **Octant:** one of the eight child regions formed by splitting three dimensions.
- **Subdivision:** dividing a region into smaller child regions.
- **Level of detail:** a representation whose precision changes with distance or importance.
- **Occupancy:** whether a cell contains points or objects.

## Further reading

- Finkel, Raphael A., and Jon Louis Bentley. “Quad Trees: A Data Structure for Retrieval on Composite Keys.” Acta Informatica, 1974.
- Samet, Hanan. Foundations of Multidimensional and Metric Data Structures. Morgan Kaufmann, 2006.
- Open3D documentation, point-cloud data structures: https://www.open3d.org/docs/
