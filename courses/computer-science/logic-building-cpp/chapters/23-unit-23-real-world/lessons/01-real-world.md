---
lesson_id: LOGIC-BUILDING-CPP-CH23-L01
title: "Real-World Algorithms"
chapter_id: LOGIC-BUILDING-CPP-CH23
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "ADVANCED"
estimated_minutes: 53
order: 1
tags: "real world, caching, scheduling, lru cache"
original_slug: "real-world"
---

**Summary.** Industry-relevant algorithmic applications.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Translate business requirements from Food Delivery, E-Commerce, Quick Commerce, Logistics, and Social platforms into computational models.
- Select the optimal Data Structure and Algorithm for real-world constraints (latency, scale, memory).
- Implement system-like components: Search Autocomplete (Tries), Driver Assignment (Heaps), Order Batching (Greedy/Bin Packing), and Feed Ranking (Custom Sorting).
- Handle real-world "messiness": GPS drift, out-of-stock items, concurrent requests, and massive scale.
- Communicate your design choices effectively in a system-design-heavy coding interview.

---

# Unit 23: Real-World Algorithms & System-Like Problem Solving

Welcome to the unit where abstract computer science meets the real world.

Up until now, you’ve solved problems involving arrays of integers, binary trees, and abstract graphs. But in a technical interview at a company like Swiggy, Uber, Amazon, or Meesho, the interviewer won't just ask you to "invert a binary tree." They will say: "Design the logic to assign the nearest driver to a food order," or "How would you implement the autocomplete search bar on our e-commerce app?"

This unit bridges the gap between Data Structures & Algorithms (DSA) and System Design. You will learn how to translate messy, real-world business requirements into clean, scalable, and highly optimized C++ code.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Translate business requirements from Food Delivery, E-Commerce, Quick Commerce, Logistics, and Social platforms into computational models.
- Select the optimal Data Structure and Algorithm for real-world constraints (latency, scale, memory).
- Implement system-like components: Search Autocomplete (Tries), Driver Assignment (Heaps), Order Batching (Greedy/Bin Packing), and Feed Ranking (Custom Sorting).
- Handle real-world "messiness": GPS drift, out-of-stock items, concurrent requests, and massive scale.
- Communicate your design choices effectively in a system-design-heavy coding interview.

## 2. Why This Matters

Top product companies don't just want coders; they want software engineers. An engineer understands that an $O(N \log N)$ algorithm might be mathematically beautiful, but if it requires 500ms of latency, it will ruin the user experience on a food delivery app.

This unit proves you can think beyond the "Happy Path" of a LeetCode problem. It shows you understand trade-offs, business impact, and how to build features that actually ship to production.

## 3. Concept Explanation: The 5 Domains

We will break down the five major industry domains and map their core problems to CS models using the required framework: Business Problem → CS Model → Data Structure → Algorithm → Complexity → Implementation.

### Domain 1: Food Delivery (Swiggy, UberEats, Zomato)
- Business Problem: A user places an order. We need to assign the nearest available driver to minimize ETA.
- CS Model: Spatial search and priority-based assignment.
- Data Structure: Min-Heap (Priority Queue) keyed by distance, or a KD-Tree / QuadTree for spatial indexing.
- Algorithm: Calculate Euclidean/Haversine distance. Push available drivers into a Min-Heap. Pop the minimum.
- Complexity: $O(D \log D)$ to build the heap (where $D$ is available drivers), $O(1)$ to find the nearest.

### Domain 2: E-Commerce (Amazon, Flipkart, Meesho)
- Business Problem: As the user types "i ph" in the search bar, show the top 5 most relevant product suggestions instantly.
- CS Model: Prefix matching and frequency ranking.
- Data Structure: Trie (Prefix Tree) where each node stores the top $K$ most searched words/products that pass through it.
- Algorithm: Traverse the Trie character by character. Return the pre-computed top $K$ list at the final node.
- Complexity: $O(L)$ to search (where $L$ is the length of the typed string). $O(1)$ to retrieve the top $K$ suggestions.

### Domain 3: Quick Commerce (Blinkit, Zepto, Instacart)
- Business Problem: A "dark store" (micro-warehouse) receives 50 orders simultaneously. A picker needs to walk the aisles to collect items. How do we batch these orders to minimize walking distance?
- CS Model: The Traveling Salesperson Problem (TSP) / Bin Packing Problem.
- Data Structure: Graph (aisles as nodes, paths as edges) and Greedy Heuristics.
- Algorithm: Since exact TSP is NP-Hard, use a Greedy clustering algorithm: group orders that share the same aisle zones, then use Nearest-Neighbor heuristic to find the walking path.
- Complexity: $O(O \log O)$ for sorting/grouping orders (where $O$ is number of orders). Pathfinding is $O(V + E)$ per batch.

### Domain 4: Social Platforms (Instagram, LinkedIn, Twitter)
- Business Problem: Generate the "Home Feed" for a user. Rank posts based on relevance, recency, and user engagement.
- CS Model: Multi-criteria scoring and top-K selection.
- Data Structure: Max-Heap or Partial QuickSelect.
- Algorithm: Calculate a weighted score for each candidate post: Score = (w1 * recency) + (w2 * engagement) + (w3 * affinity). Use a Max-Heap of size $K$ to find the top posts without sorting the entire feed.
- Complexity: $O(N \log K)$ to find the top $K$ posts (where $N$ is candidate posts).

### Domain 5: Logistics & Supply Chain (Delhivery, Amazon Logistics)
- Business Problem: You have 100 packages of varying sizes and a fleet of trucks with different capacities. Load the trucks to minimize the number of trucks used.
- CS Model: 1D Bin Packing Problem.
- Data Structure: Multiset or Max-Heap (to track remaining truck capacities).
- Algorithm: First Fit Decreasing (FFD) heuristic. Sort packages descending by size. For each package, place it in the first truck that has enough remaining capacity.
- Complexity: $O(P \log P + P \log T)$ (Sorting packages + searching for the best truck).

## 4. Mental Model: The Business Translator

As an engineer, you are a translator.
- The Product Manager says: "We need the search bar to feel instant and show popular items."
- You translate that to: "We need $O(L)$ lookup time and pre-aggregated frequency counts."
- You implement: "A Trie with a Min-Heap of size 5 at each node."

Never start coding immediately. Always ask: "What is the core bottleneck here? Is it memory? Is it CPU? Is it network latency?" Then choose the tool that fixes that specific bottleneck.

## 5. Visual Intuition

### The E-Commerce Trie (Autocomplete)

```cpp
User types: "i p"

          [Root]
         /      \
       [a]      [i] (Top 3: "iphone", "ipad", "ipod")
               /   \
             [p]    [m]
            / | \
     (Top 3: "iphone 14", "iphone 13", "ipad air")
```

Notice how the heavy lifting (sorting by popularity) is done offline. At runtime, we just walk down the tree and grab the pre-saved list. Instant!

### Food Delivery Driver Assignment (Min-Heap)

```cpp
Order at (10, 10). 
Available Drivers: D1(2,2), D2(9,9), D3(15,15).

Distances: D1=128, D2=2, D3=50.

Min-Heap State:
      [D2 (dist 2)]
      /            \
[D3 (dist 50)]  [D1 (dist 128)]

Pop D2. Assign order. Done in O(1).
```

## 6. C++ Implementation

Let's implement the two most critical and frequently asked real-world components: The E-Commerce Search Suggestion Engine (Trie) and The Food Delivery Driver Assigner (Min-Heap).

### Implementation 1: E-Commerce Search Suggestions (Trie)

```cpp
#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <queue>
#include <algorithm>

using namespace std;

struct TrieNode {
    unordered_map<char, TrieNode*> children;
    // Min-Heap to keep track of the Top 3 most frequent products passing through this node
    priority_queue<pair<int, string>, vector<pair<int, string>>, greater<pair<int, string>>> topProducts;

    void addProduct(const string& product, int frequency, int K = 3) {
        topProducts.push({frequency, product});
        if (topProducts.size() > K) {
            topProducts.pop(); // Remove the least frequent if we exceed K
        }
    }

    vector<string> getTopProducts() {
        vector<string> result;
        // Extract from min-heap and reverse to get descending order
        while (!topProducts.empty()) {
            result.push_back(topProducts.top().second);
            topProducts.pop();
        }
        reverse(result.begin(), result.end());
        return result;
    }
};

class SearchEngine {
    TrieNode* root;
    int K;

public:
    SearchEngine(int topK = 3) : K(topK) {
        root = new TrieNode();
    }

    // Called offline when a user searches for a product
    void recordSearch(const string& product, int searchCount) {
        TrieNode* curr = root;
        for (char c : product) {
            if (!curr->children.count(c)) {
                curr->children[c] = new TrieNode();
            }
            curr = curr->children[c];
            curr->addProduct(product, searchCount, K);
        }
    }

    // Called online in real-time as the user types
    vector<string> getSuggestions(const string& prefix) {
        TrieNode* curr = root;
        for (char c : prefix) {
            if (!curr->children.count(c)) return {}; // No suggestions
            curr = curr->children[c];
        }
        return curr->getTopProducts();
    }
};
```

### Implementation 2: Food Delivery Driver Assignment (Min-Heap)

```cpp
#include <cmath>
#include <queue>

struct Driver {
    int id;
    double lat, lon;
    bool isAvailable;
};

struct Order {
    int id;
    double lat, lon;
};

// Custom comparator for Min-Heap based on distance
struct CompareDistance {
    Order order;
    CompareDistance(Order o) : order(o) {}

    bool operator()(const Driver& d1, const Driver& d2) {
        // Calculate squared Euclidean distance (faster than sqrt, preserves order)
        double dist1 = pow(d1.lat - order.lat, 2) + pow(d1.lon - order.lon, 2);
        double dist2 = pow(d2.lat - order.lat, 2) + pow(d2.lon - order.lon, 2);
        return dist1 > dist2; // Greater than makes it a Min-Heap
    }
};

class DispatchSystem {
public:
    int assignNearestDriver(Order order, vector<Driver>& availableDrivers) {
        if (availableDrivers.empty()) return -1;

        // Build Min-Heap in O(D) time
        priority_queue<Driver, vector<Driver>, CompareDistance> pq(
            CompareDistance(order), 
            availableDrivers
        );

        // The nearest driver is at the top
        Driver nearest = pq.top();

        // In a real system, we would mark this driver as unavailable in the DB
        // For this simulation, we remove them from the available list
        availableDrivers.erase(
            remove_if(availableDrivers.begin(), availableDrivers.end(), 
                      [&](const Driver& d) { return d.id == nearest.id; }),
            availableDrivers.end()
        );

        return nearest.id;
    }
};
```

## 7. Dry Run: Search Engine Suggestions

Let's trace recordSearch("iphone", 100) and recordSearch("ipad", 50).
- Insert "iphone" (freq 100):
- Traverse i -> p -> h -> o -> n -> e.
- At node i: topProducts adds {100, "iphone"}.
- At node p: topProducts adds {100, "iphone"}.
- (Continues down to e).
- Insert "ipad" (freq 50):
- Traverse i -> p -> a -> d.
- At node i: topProducts adds {50, "ipad"}. Heap has {100, "iphone"}, {50, "ipad"}.
- At node p: topProducts adds {50, "ipad"}. Heap has {100, "iphone"}, {50, "ipad"}.
- At node a: topProducts adds {50, "ipad"}.
- Query getSuggestions("ip"):
- Traverse to node p.
- Call getTopProducts(). The Min-Heap pops ipad then iphone.
- Reverse the result. Return ["iphone", "ipad"].
- Time taken: $O(L)$ where $L=2$. Blazing fast.

## 8. Complexity Analysis

System Component

Time Complexity

Space Complexity

Why?

Search Suggest (Build)

$O(N \cdot L \cdot \log K)$

$O(N \cdot L)$

$N$ words, length $L$, inserting into heap of size $K$.

Search Suggest (Query)

$O(L + K \log K)$

$O(K)$

Walk tree ($L$), extract $K$ items from heap.

Driver Assignment

$O(D)$

$O(D)$

Building a heap from an array takes $O(D)$ time.

Feed Ranking (Top K)

$O(N \log K)$

$O(K)$

Process $N$ posts, maintain a heap of size $K$.

Order Batching (FFD)

$O(P \log P + P \log T)$

$O(P + T)$

Sort $P$ packages, search $T$ trucks.

## 9. Edge Cases in Production

Real-world systems are messy. Your code must handle:
- GPS Drift (Food Delivery): Drivers' GPS coordinates jump around. Fix: Apply a Kalman filter or simple moving average to coordinates before calculating distance.
- Out of Stock (E-Commerce): A product trends and goes viral, but inventory hits 0. Fix: The Trie should periodically rebuild or use a background job to prune products with stock == 0.
- Concurrent Assignments (Dispatch): Two orders pop at the exact same millisecond, and both try to assign Driver D1. Fix: In C++, you would use std::mutex to lock the driver pool during assignment. In backend systems, you use Redis distributed locks.
- Ties in Distance: Two drivers are exactly the same distance away. Fix: Add a secondary sorting metric to the Min-Heap (e.g., driver's rating, or vehicle type).

## 10. Common Mistakes
- Using sqrt() for Distance:
- Mistake: double dist = sqrt(pow(x2-x1, 2) + pow(y2-y1, 2));
- Why it fails: sqrt() is computationally expensive. Since you only need to compare distances, comparing the squared distances yields the exact same order without the CPU overhead.
- Sorting the Entire Feed:
- Mistake: std::sort(all_posts.begin(), all_posts.end());
- Why it fails: If you have 10,000 candidate posts but only need to show the top 20, sorting takes $O(N \log N)$. Using a Min-Heap takes $O(N \log K)$, which is drastically faster when $K \ll N$.
- Rebuilding the Trie on Every Keystroke:
- Mistake: Filtering the database every time the user types a letter.
- Fix: The Trie is built offline (or updated incrementally). The online query just traverses the existing tree.

## 11. Pattern Recognition: The Business-to-CS Cheat Sheet

When the interviewer describes a feature, map it instantly:

Business Feature / Keyword

Computer Science Model

Data Structure / Algorithm

"Autocomplete", "Typeahead", "Prefix"

Prefix Matching

Trie (with Heaps at nodes for frequency)

"Nearest", "Closest", "Assign Driver"

Spatial Search / Priority

Min-Heap, KD-Tree, QuadTree

"Trending", "Top K", "Leaderboard"

Partial Sorting

Min-Heap of size $K$, QuickSelect

"Feed Ranking", "Recommendations"

Multi-criteria Scoring

Custom Comparator + Heap / Sort

"Batching", "Packing", "Loading Trucks"

Bin Packing / Knapsack

Greedy (First Fit Decreasing), DP

"Shortest Route", "Delivery Path"

Graph Traversal

Dijkstra, A*, TSP Heuristics

"Mutual Friends", "Network"

Graph Connectivity

BFS, Intersection of Adjacency Sets

"Flash Sale", "High Concurrency"

Queueing / Rate Limiting

Token Bucket, Leaky Bucket (Queues)

## 12. Practice Problems

Beginner
- Shopping Cart Logic: Implement a Cart class that supports addItem(id, qty), removeItem(id), and getTotalPrice(). Use an unordered_map for $O(1)$ lookups.
- Basic ETA: Given the coordinates of a restaurant and a user, calculate the straight-line distance and estimate ETA assuming a constant speed of 30 km/h.

Easy 3. Design a Leaderboard (Revisit): Implement a gaming leaderboard that supports addScore(player, score) and top(K). 4. Nearest K Points: Given a list of driver coordinates and a user coordinate, find the $K$ nearest drivers.

Medium 5. Warehouse Picker Route: Given a list of items and their aisle locations, group them by aisle and find the shortest walking path to pick them all (Nearest-Neighbor heuristic). 6. Social Feed Ranker: Given a list of posts with recency_score and engagement_score, write a function to return the top 10 posts using a weighted formula.

Hard 7. Real-Time Inventory Locking: Design a system where 1000 users try to buy the last iPhone at the exact same millisecond. Implement a thread-safe reserveItem() function using C++ std::mutex and std::atomic. 8. Vehicle Routing Problem (VRP): Given a depot and 50 delivery locations, partition the locations among 5 drivers such that the maximum distance any single driver travels is minimized. (Hint: Binary Search on Answer + Greedy Validation).

## 13. Interview Questions
- System Design + DSA: "We need to implement the 'People You May Know' feature on LinkedIn. What data structures would you use, and what is the time complexity of generating suggestions for a user with 1,000 connections?" (Answer: Graph traversal. Find friends of friends. Use Hash Sets to intersect adjacency lists. Time: $O(F \cdot N)$ where $F$ is friends and $N$ is their friends).
- Optimization: "Your Trie for autocomplete is taking up 50GB of RAM. How do you reduce its memory footprint without losing functionality?" (Answer: Use a Radix Tree / Compressed Trie, or use a Ternary Search Tree, or compress the edges using LOUDS/DFUDS representations).
- Trade-offs: "For the driver assignment system, why did you use a Min-Heap instead of just sorting the array of drivers?" (Answer: Sorting is $O(D \log D)$. Building a heap is $O(D)$. Since we only need the single nearest driver, the heap is strictly faster).
- Scale: "If the Quick Commerce order batching algorithm takes 2 seconds to run, but orders are coming in every 100ms, how do you fix the bottleneck?" (Answer: Move from exact optimization to a fast greedy heuristic, or process batches in parallel using multi-threading, or relax the batching window).

## 14. Real-World Applications (How it runs in Production)
- Swiggy/Uber Dispatch: They don't just use Euclidean distance. They use a Graph of the actual road network. They precompute shortest paths using Contraction Hierarchies (an advanced Dijkstra optimization) so that distance queries take $O(1)$ time. The assignment itself uses a Bipartite Matching algorithm to assign $M$ orders to $N$ drivers globally to minimize total ETA.
- Amazon Search: The Trie is too large to hold all products. Instead, they use Elasticsearch (which uses inverted indices and FSTs - Finite State Transducers, a memory-optimized Trie) backed by massive Redis caches for the top suggestions.
- Blinkit/Zepto Batching: They use a concept called "Wave Planning". Orders are grouped into "waves" based on delivery zones. The picking path is optimized using TSP approximations so the warehouse worker walks in a continuous loop without backtracking.

## 15. Unit Summary
- Real-world problems require translating business requirements into Computational Models.
- Autocomplete/Search relies on Tries for $O(L)$ prefix matching.
- Assignment/Nearest Neighbor relies on Min-Heaps or spatial trees for $O(1)$ or $O(\log N)$ extraction.
- Feed Ranking/Top K relies on Heaps to avoid full $O(N \log N)$ sorts.
- Batching/Packing relies on Greedy Heuristics (like First Fit Decreasing) because exact solutions are NP-Hard.
- Always optimize for the real-world constraints: avoid sqrt() for distances, use squared distances, and prefer $O(N \log K)$ over $O(N \log N)$ when $K$ is small.

## 16. Memory Tricks
- The Business Translator: "Feature -> Bottleneck -> Data Structure."
- Distance Trick: "Never sqrt. Just square and compare."
- Top K Rule: "If you need the Top K out of N, and K is small, use a Heap. If K is close to N, use QuickSelect."
- Trie Memory: "Trie is for prefixes. Heap at the node is for frequency."

## 17. YouTube Lesson Mapping

Playlist Title: System Design Meets DSA: Real-World Engineering
- Video 1: "How Swiggy Assigns Drivers: Min-Heaps & Spatial Algorithms"
- Video 2: "Building an Amazon Autocomplete Engine from Scratch (Trie + Heaps)"
- Video 3: "The Math Behind Quick Commerce: Order Batching & Bin Packing"
- Coding Session: "Live Coding: Designing a Thread-Save Flash Sale Inventory Lock"
- Problem Solving Session: "Feed Ranking: How Instagram sorts your posts in milliseconds"
- Short-Form Ideas: "Why you should NEVER use sqrt() for distance", "How to find Top K elements without sorting", "The Trie data structure in 60 seconds".
- Homework: Implement the "Vehicle Routing Problem" using a Greedy approach and visualize the routes on a 2D grid.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-23-real-world/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-23-real-world/food-delivery-dispatch
- /learn/cpp-logic/unit-23-real-world/ecommerce-search-trie
- /learn/cpp-logic/unit-23-real-world/quick-commerce-batching
- /learn/cpp-logic/unit-23-real-world/social-feed-ranking
- /learn/cpp-logic/unit-23-real-world/logistics-routing
- Interactive Elements:
- "Dispatch Simulator": A 2D map where users place orders and drivers. Watch the Min-Heap dynamically assign the nearest driver in real-time.
- "Trie Builder": Type in a list of products and their search frequencies. Watch the Trie build itself, and see the Top-K heaps populate at each node.
- Navigation:
- Previous: Unit 22 - Advanced Problem-Solving Patterns
- Next: Unit 24 - Interview Problem Solving Strategy

End of Unit 23.

*You now know how to build the actual features that power the apps on your phone. You can translate business needs into scalable, optimized C++ code. But having the skills and building the systems is only half the battle. You also need to pass the interview. In the next unit, we will build your ultimate battle plan for the coding interview itself. To continue to UNIT 24 — Interview Problem Solving & Competitive Coding Strategy, please reply with "Next".*

## Learning Objectives (recorded)

- Translate business requirements from Food Delivery, E-Commerce, Quick Commerce, Logistics, and Social platforms into computational models.
- Select the optimal Data Structure and Algorithm for real-world constraints (latency, scale, memory).
- Implement system-like components: Search Autocomplete (Tries), Driver Assignment (Heaps), Order Batching (Greedy/Bin Packing), and Feed Ranking (Custom Sorting).
- Handle real-world "messiness": GPS drift, out-of-stock items, concurrent requests, and massive scale.
- Communicate your design choices effectively in a system-design-heavy coding interview.

## Key Takeaways (recorded)

- Real-world problems require translating business requirements into Computational Models.
- Autocomplete/Search relies on Tries for $O(L)$ prefix matching.
- Assignment/Nearest Neighbor relies on Min-Heaps or spatial trees for $O(1)$ or $O(\log N)$ extraction.
- Feed Ranking/Top K relies on Heaps to avoid full $O(N \log N)$ sorts.
- Batching/Packing relies on Greedy Heuristics (like First Fit Decreasing) because exact solutions are NP-Hard.
- Always optimize for the real-world constraints: avoid sqrt() for distances, use squared distances, and prefer $O(N \log K)$ over $O(N \log N)$ when $K$ is small.

