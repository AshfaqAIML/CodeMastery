---
lesson_id: DATA-STRUCTURES-CH10-L05
title: "Graphs in the Real World"
chapter_id: DATA-STRUCTURES-CH10
course_id: DATA-STRUCTURES
status: completed
order: 5
---

# Graphs in the Real World

## Why this matters

Graphs are not only classroom drawings. They help model road networks, friendships, web links, package dependencies, communication systems and many other connected systems. Learning to recognise a graph lets you turn a complicated real situation into objects, relationships and questions a program can answer.

## Learning objectives

- Model maps, social networks and dependency systems as graphs.
- Choose vertices, edges, direction and weights to match a real problem.
- Identify useful graph questions and select a suitable representation.
- Recognise modelling assumptions and limitations.

## Start with the question

Before drawing a graph, ask:
1. What are the objects? These become vertices.
2. What relationship connects two objects? These become edges.
3. Does the relationship have a direction?
4. Does each connection need a weight?
5. What question should the graph help answer?

The same real-world system can have multiple valid graph models depending on the question.

![Three practical graph models: roads, social connections and task dependencies.](./05-graphs-in-practice.svg)

## Maps and transport

For a road map, vertices can represent junctions or places, and edges represent roads. A road network may be directed because some streets are one-way. Weights can represent distance, expected travel time, toll or fuel cost.

The best weight depends on the question. A fastest-route service should not silently use kilometres as though they were minutes. If traffic changes, travel-time weights may need regular updates.

Possible questions:
- Is there any route between two places?
- Which route has the least distance?
- Which route has the lowest estimated travel time?
- Which junctions are bottlenecks?

A map model may need extra information such as turn restrictions, road capacity and time-dependent conditions. A simple graph is a useful starting model, not a complete physical simulation.

## Social networks

In a social network, vertices represent accounts or people. Edges represent relationships such as follows, friendship, messaging or collaboration.

A friendship relationship may be undirected if it requires mutual agreement. A follow relationship is usually directed. Weights could represent interaction frequency or another carefully defined measure.

Possible questions:
- Which accounts are directly connected?
- How many connections does each account have?
- Can one account reach another by following links?
- Which groups are densely connected?

Do not assume that a graph edge reveals the full meaning of a human relationship. The model records only the relationship the system has chosen to represent.

## Dependency systems

Software packages and build tasks depend on other tasks. If task B requires task A first, draw A → B. This is a directed graph.

A dependency graph should normally be free of directed cycles if all tasks must be completed in a strict prerequisite order. A cycle means the tasks depend on one another in a circular way. Detecting that cycle helps explain why no valid order exists.

For a directed acyclic graph (DAG), a **topological ordering** is an ordering of vertices in which every directed edge points from an earlier item to a later item. This is the idea behind scheduling tasks after their prerequisites. The full algorithm is covered in the Algorithms course.

## Choosing a representation

- A large road or social network is often sparse, so an adjacency list is usually memory-efficient.
- A small dense network with frequent edge-existence checks may suit an adjacency matrix.
- A weighted route network stores neighbour-weight pairs.
- A dependency graph uses directed edges and may need cycle detection and topological ordering.

The right representation follows the workload, not fashion. Estimate V and E, then consider which operations are frequent.

## Worked example: a small software build

Suppose:
- Compile source requires generated headers.
- Link application requires compiled source and library.
- Run tests requires linked application.

Represent the dependency order as:

~~~text
Generate headers → Compile source → Link application → Run tests
                                      ↑
Build library ────────────────────────┘
~~~

The vertices are tasks. Directed edges mean “must happen before.” There is no cycle in this example, so a valid order exists. If Generate headers were made dependent on Run tests, a cycle would appear and no task order could satisfy every dependency.

## Practical project: model a local system

Choose one:
- A small road network.
- A club's member relationships.
- A set of tasks for a software project.
- A public-transport route map.

Create at least eight vertices and ten edges. State:
1. What a vertex represents.
2. What an edge represents.
3. Whether edges are directed.
4. Whether weights are needed and what they mean.
5. Which representation you chose and why.
6. One question BFS or DFS can answer.
7. One question that requires a shortest-path or other specialised algorithm.

Then implement the graph in Python and test at least one traversal.

### Answer guidance

A transport graph might use stops as vertices, directed edges for one-way services, and travel minutes as weights. An adjacency list is suitable when each stop connects to only a few others. BFS can check reachability or fewest-stop paths when each edge counts equally. A fastest-time route requires a weighted shortest-path algorithm.

## Modelling limitations and ethics

A graph is a simplified model. It may omit context, uncertainty, time and unequal access. Social graphs can expose sensitive relationship patterns; real datasets should be handled with permission, minimisation and appropriate privacy controls. A connection should not be interpreted as proof of a person's intentions or identity.

## Common mistakes

- Choosing vertices that do not match the question being asked.
- Modelling a one-way relationship as undirected.
- Adding weights without defining their units.
- Assuming a graph captures every real-world detail.
- Treating a dependency cycle as merely a traversal problem rather than a contradiction in the task requirements.
- Choosing a matrix without considering its O(V²) memory cost.

## Summary

Road maps, social networks and dependency systems can all be represented as graphs, but their vertices, edges, directions and weights differ. Start by identifying the real objects and relationship, then choose a representation and algorithm that match the question. Graphs are powerful models, but every model simplifies reality.

## Key terminology

- **Modelling:** Representing a real situation in a simplified form.
- **Dependency graph:** A directed graph whose edges express prerequisite relationships.
- **DAG:** Directed acyclic graph; a directed graph with no directed cycle.
- **Topological ordering:** An ordering in which each directed edge goes from an earlier vertex to a later one.
- **Bottleneck:** A part of a network that limits overall flow or capacity.
- **Reachability:** Whether one vertex can be reached from another.
- **Graph density:** How many edges exist compared with the maximum possible.
- **Assumption:** A condition accepted by the model that may not capture every real-world case.

## Knowledge assessment

1. In a road network, what could vertices, edges and weights represent?
2. Why is a follow relationship usually directed?
3. What does a cycle in a dependency graph suggest?
4. What property defines a DAG?
5. What is a topological ordering used for?
6. Give one limitation of a graph model of a real transport system.

## Further reading

- NetworkX documentation: https://networkx.org/documentation/stable/
- OpenStreetMap data model: https://wiki.openstreetmap.org/wiki/Elements
- NetworkX DAG algorithms: https://networkx.org/documentation/stable/reference/algorithms/dag.html
