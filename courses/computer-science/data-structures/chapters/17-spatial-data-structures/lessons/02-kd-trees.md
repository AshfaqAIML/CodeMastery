---
lesson_id: DATA-STRUCTURES-CH17-L02
title: "K-D Trees: Partitioning Points"
chapter_id: DATA-STRUCTURES-CH17
course_id: DATA-STRUCTURES
status: completed
order: 2
difficulty: advanced
estimated_minutes: 50
---

# K-D Trees: Partitioning Points

## Why this matters

Imagine a game world containing thousands of two-dimensional objects. Each time a character moves, the game needs to find the closest object. Checking every point is correct, but it performs a distance calculation for every object. A k-d tree organises points into a binary tree so that a search can sometimes rule out an entire region at once.

The name means **k-dimensional tree**. The value k is the number of coordinate dimensions. A two-dimensional k-d tree stores (x, y) points; a three-dimensional one stores (x, y, z) points. The lesson uses two dimensions so that every split can be drawn.

![Alternating x and y splits partition a point collection and map to a binary tree.](./03-kd-tree-partitions.svg)

## Learning objectives

- Explain the split axis stored at each k-d tree node.
- Build a balanced two-dimensional tree using medians.
- Trace a nearest-neighbour search and its pruning condition.
- State the typical and worst-case performance honestly.

## A binary tree that divides coordinate space

A k-d tree node stores one point and a split axis. In two dimensions, the axis is either x or y. At an x-node, points on one side have smaller x coordinates and points on the other side have larger or equal x coordinates, according to the chosen tie rule. At the next level, the tree normally splits on y. The following level returns to x, then y again.

This alternating choice divides the plane into rectangular regions. A node is not simply a parent of two lists: its split also tells us where all descendants can lie. That geometric information is what makes pruning possible.

A simple construction chooses the median point on the current axis. The median is the middle point after sorting by that coordinate. Points before it go to the left child; points after it go to the right child. Repeating the process creates a reasonably balanced tree when coordinates are not pathological. A deterministic second-coordinate tie-breaker makes the result reproducible when several points have the same x value.

The Python implementation below sorts at each recursive call. It is easy to understand, but repeated sorting makes its construction roughly O(n log² n) in this straightforward form. More advanced builders presort dimensions or use selection algorithms to reduce the cost.

## Build a small k-d tree

```python
class KDNode:
    def __init__(self, point, axis, left=None, right=None):
        self.point = point
        self.axis = axis
        self.left = left
        self.right = right


def build_kd(points, depth=0):
    if not points:
        return None

    axis = depth % 2
    other = 1 - axis
    ordered = sorted(points, key=lambda p: (p[axis], p[other]))
    middle = len(ordered) // 2

    return KDNode(
        ordered[middle],
        axis,
        build_kd(ordered[:middle], depth + 1),
        build_kd(ordered[middle + 1:], depth + 1),
    )


points = [
    (2, 3), (5, 4), (9, 6), (4, 7),
    (8, 1), (7, 2), (1, 8), (3, 5),
]
root = build_kd(points)
```

The root splits on x because depth is zero. Its children split on y. A point belongs to one side of each split according to the same rule used during construction. When duplicate coordinates occur on the split axis, the complete tuple tie-breaker and median position keep the construction deterministic. A production implementation should also decide whether identical points are stored as duplicates, combined into one node with a count, or identified by distinct object IDs.

## Nearest-neighbour search

A nearest-neighbour query starts at the root and compares the stored point with the query point. It keeps the best candidate found so far. The split axis tells the search which child is on the query point's side of the dividing line. That child is visited first because it is more likely to contain a close point.

After returning from the near child, the algorithm asks whether the far child could contain a better answer. In two dimensions, the shortest possible distance from the query point to the split line is the absolute difference between their coordinates on the split axis. If the square of that difference is greater than the current best squared distance, the entire far side can be skipped. Even its closest possible point cannot beat the candidate already found.

![The search visits the near side and prunes a far region only when the split-plane lower bound is too large.](./04-nearest-neighbour-pruning.svg)

The test uses a lower bound, not a guess. If the distance to the splitting plane is small enough, the far side must still be examined because it may contain a point close to the plane. The algorithm also uses squared distances so it can compare values without repeatedly taking square roots.

## A readable nearest-neighbour implementation

```python
def nearest_kd(root, target):
    best_distance_squared = float("inf")
    best_point = None

    def visit(node):
        nonlocal best_distance_squared, best_point
        if node is None:
            return

        x, y = node.point
        dx = target[0] - x
        dy = target[1] - y
        distance_squared = dx * dx + dy * dy

        if (
            distance_squared < best_distance_squared
            or (
                distance_squared == best_distance_squared
                and (best_point is None or node.point < best_point)
            )
        ):
            best_distance_squared = distance_squared
            best_point = node.point

        delta = target[node.axis] - node.point[node.axis]
        near = node.left if delta < 0 else node.right
        far = node.right if delta < 0 else node.left

        visit(near)
        if delta * delta <= best_distance_squared:
            visit(far)

    visit(root)
    if best_point is None:
        return None
    return best_point, best_distance_squared ** 0.5


print(nearest_kd(root, (6, 3)))
```

The function returns None for an empty tree. When distances tie, it selects the lexicographically smaller coordinate tuple, giving this example a stable result. A real application may instead break ties by a unique object ID or return all equally close objects.

## Performance and limitations

A balanced k-d tree often answers low-dimensional point queries much faster than a full scan. Nearest-neighbour searches can visit only a small part of the tree when the best candidate quickly makes distant regions impossible. However, O(log n) is not a universal guarantee for nearest-neighbour queries. A poor distribution, many ties, an unfavourable query point or a high dimension can force the algorithm to visit most nodes. The worst case is O(n).

The structure is most natural for points described by a modest number of numeric dimensions. It is less natural for complex polygons, long rectangles or shapes whose bounding regions overlap heavily. Updates also require care: inserting points into an existing tree may make it unbalanced. Rebuilding in batches is often simpler than repeatedly applying complicated rotations to preserve balance.

## Worked trace

Suppose the query lies just to the right of the root's x-split. Visit the right child first. If that branch reveals a candidate at distance 2, the algorithm only explores the left child if the query's distance to the root split plane is at most 2. If the plane is 5 units away, no point on the left can be closer than 5 units, so the candidate at distance 2 is already better. If the plane is 1 unit away, the left region remains possible and must be checked.

## Common mistakes

- Forgetting to store the split axis at a node.
- Building with one tie rule and searching with another.
- Always searching both children, which preserves correctness but loses pruning.
- Pruning because the far side looks empty rather than using a valid distance lower bound.
- Assuming a balanced tree guarantees logarithmic nearest-neighbour work.
- Ignoring the effect of high dimensionality and frequent updates.

## Exercises with answer guidance

1. What axis is used at depth 4 in a two-dimensional tree if the root is depth 0 and axes alternate? **Guidance:** x, because even depths use x.
2. The current best distance is 3 and the query is 5 units from the split plane. Can the far side improve the answer? **Guidance:** no; the plane distance is already larger than the best possible distance.
3. What changes for a three-dimensional tree? **Guidance:** the axis cycles through x, y and z, and the lower-bound distance is measured on the current axis.
4. Why may a scan beat a k-d tree for 40 points? **Guidance:** building and traversing an index adds overhead; a scan is simple and cache-friendly for small collections.

## Knowledge check

- What does k represent? **Answer:** the number of coordinate dimensions.
- Why visit the near child first? **Answer:** it is more likely to produce a useful candidate and tighten the best-distance bound early.
- When is the far child safely pruned? **Answer:** when the minimum possible distance to that side, bounded by the split-plane distance, exceeds the current best distance.

## Summary

A k-d tree partitions point space with alternating coordinate splits. Median construction can create a balanced tree. Nearest-neighbour search visits the likely side first and uses a distance lower bound to decide whether the other side can be skipped. The structure is useful for low-dimensional point data, but its actual performance depends on data distribution, dimension and update strategy.

## Key terminology

- **K-d tree:** a binary search tree that partitions k-dimensional points by coordinate values.
- **Split axis:** the coordinate dimension used at a node to divide space.
- **Median:** the middle value after ordering a collection.
- **Nearest neighbour:** the stored point with minimum distance to a query point.
- **Pruning:** skipping a region because it cannot contain a better answer.
- **Distance lower bound:** a minimum distance that every point in a region must satisfy.
- **Balanced tree:** a tree whose subtrees have similar sizes or heights.
- **Dimensionality:** the number of coordinate values used to describe each point.

## Further reading

- Bentley, Jon L. “Multidimensional Binary Search Trees Used for Associative Searching.” Communications of the ACM, 1975.
- Open Data Structures, spatial search and geometric data structures: https://opendatastructures.org/
