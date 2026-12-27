# SkyPort — Algorithms & Complexity Reference

Notes on every algorithm and data structure in the project: what it does in the airport, how it works, and its Big-O complexity. Average and worst cases are both listed — examiners love the worst case.

## Searching

### Linear Search — O(n)
Checks flight IDs one by one from the start until the target is found or the list ends. Works on unsorted data; in the worst case it checks every flight.

### Binary Search — O(log n)
Requires **sorted** data. Compares the target with the middle element and discards half the list each step: 16 flights need at most 5 comparisons. In SkyPort the ID list is sorted first, then the search is animated step by step.

## Sorting

| Algorithm | Idea | Average | Worst | Notes |
| --- | --- | --- | --- | --- |
| Bubble Sort | Repeatedly swap neighbouring out-of-order pairs | O(n²) | O(n²) | Simple; teaching only |
| Selection Sort | Find the minimum, place it, repeat | O(n²) | O(n²) | Fewest swaps of the O(n²) group |
| Insertion Sort | Insert each value into the sorted part | O(n²) | O(n²) | Fast on nearly-sorted data, O(n) best case |
| Merge Sort | Divide, sort halves, merge | O(n log n) | O(n log n) | Stable; needs O(n) extra space |
| Quick Sort | Partition around a pivot, recurse | O(n log n) | O(n²) | Fast in practice; worst case with bad pivots |

The visualizer records every comparison and swap before playing them back, and shows live comparison/swap counters so the O(n²) vs O(n log n) gap is visible, not just theoretical.

## Data Structures

### Stack (LIFO) — Departed Flights
Push and pop at the top only, both O(1). SkyPort pushes each departed flight onto the stack, so the most recent departure is always on top and can be undone. Classic uses: undo, bracket matching, the call stack.

### Queue (FIFO) — Check-in Line
Enqueue at the rear, dequeue from the front, both O(1). The first passenger in line is served first. Exam trap: a queue built with `list.pop(0)` / `shift()` on a plain array is O(n) because every remaining element moves; a deque or front pointer keeps it O(1).

### Priority Queue / Min-Heap — Priority Boarding
A binary heap stored in an array: the smallest priority sits at index 0 (the root), and the children of index `i` live at `2i + 1` and `2i + 2`. Insert bubbles the new item up; extract-min moves the last item to the root and bubbles it down. Peek is O(1); insert and extract-min are O(log n). P1 (VIP/emergency) therefore boards before P4 (standby) regardless of arrival order.

### Linked List — Route Chain
Each city node points to the next city on the route. Insert/delete at a known position is O(1); searching is O(n) because there is no random access. Reversing the chain (return journey) is a classic pointer exercise, included in the UI.

### Hash Table — Flight ID Lookup
`bucket = id % tableSize`, with chaining (a list per bucket) for collisions. Insert, search and delete are O(1) on average and O(n) in the worst case when many keys collide into one bucket. This is how a flight ID is found instantly instead of scanning the whole list.

### Binary Search Tree (BST) — Searchable Flight IDs
Left subtree < node < right subtree. Search, insert and delete are O(log n) on average but O(n) in the worst case (inserting already-sorted IDs produces a degenerate, linked-list-shaped tree). An inorder traversal visits IDs in sorted order.

### AVL Tree — Guaranteed Balance
A BST that keeps itself balanced: after each insert, balance factors are checked and rotations (LL, RR, LR, RL) restore the invariant that subtree heights differ by at most 1. Search, insert and delete are therefore **always** O(log n).

## Graph Algorithms — Route Network

Cities are vertices; direct flights are weighted edges (weight = fare/distance).

- **BFS (Breadth-First Search)** — explores level by level using a queue. Finds the route with the fewest stops. O(V + E).
- **DFS (Depth-First Search)** — dives down one path first using a stack/recursion. Useful for reachability and exploring all possibilities. O(V + E).
- **Dijkstra's Algorithm** — repeatedly settles the cheapest unvisited city and relaxes its edges, guaranteeing the cheapest route when all weights are non-negative. O(E log V) with a priority queue.

## Complexity Cheat Sheet

| Structure | Operation | Average | Worst | Used Here For |
| --- | --- | --- | --- | --- |
| Stack | push / pop / peek | O(1) | O(1) | Undo, brackets, call stack |
| Queue | enqueue / dequeue | O(1) | O(1) | Check-in line, BFS |
| Priority Queue (Heap) | insert / extract-min | O(log n) | O(log n) | VIP boarding, scheduling |
| Linked List | insert at known node / search | O(1) / O(n) | O(1) / O(n) | Route chain |
| Hash Table | insert / search / delete | O(1) avg | O(n) worst | Flight ID lookup |
| BST | search / insert / delete | O(log n) avg | O(n) worst | Sorted IDs, inorder = sorted |
| AVL Tree | search / insert / delete | O(log n) | O(log n) | Guaranteed balance |
| Graph BFS / DFS | traverse all | O(V + E) | O(V + E) | Routes, networks |
| Linear Search | find one | O(n) | O(n) | Unsorted data |
| Binary Search | find one | O(log n) | O(log n) | Sorted data only |
| Bubble / Selection / Insertion | sort | O(n²) | O(n²) | Teaching, tiny data |
| Merge / Quick Sort | sort | O(n log n) | O(n log n) / O(n²) | Real-world sorting |

**Memory hook:** O(1) instant · O(log n) halving · O(n) touch everything · O(n log n) good sorting · O(n²) everything against everything.
