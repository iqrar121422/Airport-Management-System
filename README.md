# ✈️ SkyPort — Smart Airport Flight Management System

A Data Structures & Algorithms project that runs a smart airport in the browser: every data structure does a real airport job — queues manage check-in, a min-heap boards VIP passengers first, hashing finds flights instantly, trees keep flight IDs searchable, and a graph routes passengers between cities.

**Developed by Iqrar Hussain (Roll No. 07)**
**University of Layyah** — Data Structures & Algorithms Project

The app is plain HTML, CSS and JavaScript with **no dependencies and no build step**. It works fully offline: open `index.html` and everything runs.

## Features

- **Dashboard** — live flight statistics with canvas bar and donut charts (flights by airline, flights by status, departing-soon board).
- **Flights Management** — full CRUD on flight records with search, status filter, CSV export, demo reset and `localStorage` persistence. Changes reflect instantly in the dashboard, hash table, BST and priority boarding.
- **Searching Visualizer** — step-by-step Linear Search vs Binary Search over flight IDs, with comparison counts.
- **Sorting Visualizer** — animated Bubble, Selection, Insertion, Merge and Quick sort with compare/swap highlighting, step/play controls and speed control.
- **Check-in Queue** — FIFO queue with enqueue/dequeue.
- **Priority Boarding** — binary min-heap; P1 (VIP/emergency) boards before P4 (standby). Insert and extract-min in O(log n).
- **Departed Stack** — LIFO stack of departed flights, with undo.
- **Route Linked List** — city-to-city route chain with insert, delete and reverse.
- **Hash Table** — flight-ID lookup with chaining; watch collisions land in buckets.
- **BST** — binary search tree over flight IDs with insert, delete, search and traversals, drawn as an SVG tree.
- **AVL Tree** — self-balancing BST with rotations, guaranteeing O(log n).
- **Route Graph** — city network with BFS, DFS and Dijkstra's shortest (cheapest) route.
- **Performance Analyzer** — live benchmarks on your own device comparing O(n), O(log n), O(n²) and O(n log n).
- **Complexity Cheat Sheet** — average and worst-case Big-O for every structure used.

## Data Structures & Algorithms Used

| Module | Structure / Algorithm | Airport Job | Key Complexity |
| --- | --- | --- | --- |
| Dashboard | Canvas charts | Live flight statistics | — |
| Flights | Array + CRUD + localStorage | Flight records | Search O(n) |
| Searching | Linear & Binary Search | Find a Flight ID | O(n) / O(log n) |
| Sorting | Bubble, Selection, Insertion, Merge, Quick | Order flight loads | O(n²) / O(n log n) |
| Check-in Queue | Queue (FIFO) | Passenger line | Enqueue/dequeue O(1) |
| Priority Boarding | Min-Heap (Priority Queue) | VIP / emergency first | Insert/extract O(log n) |
| Departed Stack | Stack (LIFO) | Departures + undo | Push/pop O(1) |
| Route Chain | Linked List | City-to-city route | Insert O(1), search O(n) |
| Hash Table | Hashing + chaining | Instant ID lookup | O(1) average |
| BST | Binary Search Tree | IDs in searchable order | O(log n) average |
| AVL | Self-balancing BST | Guaranteed balance | O(log n) |
| Route Graph | BFS, DFS, Dijkstra | Cheapest city route | O(V + E) / O(E log V) |
| Performance | Benchmarking | Proof that Big-O is real | — |

## How to Run

No installation, no server and no internet connection are required.

```bash
git clone https://github.com/<your-username>/skyport-smart-airport.git
cd skyport-smart-airport
```

Then open `index.html` in any modern browser (double-click it, or drag it into a browser window).

Optionally, serve it locally:

```bash
python3 -m http.server 8000
# then visit localhost:8000 in your browser
```

> Replace `<your-username>` in the clone URL above with your own GitHub username after publishing the repository.

## Project Structure

```text
skyport-smart-airport/
├── index.html              # Page shell: hero, navigation, view container
├── css/
│   └── style.css           # All styling (dark glassmorphism theme, animations)
├── js/
│   ├── data.js             # Seed flights, shared state, localStorage persistence
│   ├── structures.js       # Queue, min-heap, stack, linked list, hash table, BST, AVL
│   ├── algorithms.js       # Searching, sorting, graph algorithms, benchmarks
│   ├── visualizers.js      # Dashboard canvas charts
│   └── app.js              # Utilities, navigation, flights CRUD, complexity, about, init
├── data/
│   ├── flights.json        # The 16 sample flights (reference copy of the seed data)
│   └── README.md
├── docs/
│   ├── ARCHITECTURE.md     # How the modules fit together
│   └── algorithms.md       # Algorithm notes and complexity reference
├── screenshots/
│   └── README.md           # Placeholder — add screenshots here
├── LICENSE                 # MIT License
└── .gitignore
```

Scripts are classic (non-module) scripts loaded in the order `data.js → structures.js → algorithms.js → visualizers.js → app.js`, sharing one global scope so inline UI handlers can call the render functions directly. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for details.

## Screenshots

Screenshots will be added to the [`screenshots/`](screenshots/) folder. See [`screenshots/README.md`](screenshots/README.md).

## Future Work

- Real-time flight status updates via a backend API instead of seed data.
- User accounts for airline staff with role-based access (admin, check-in, boarding).
- Seat-map selection and online check-in for passengers.
- Baggage tracking using a hash table keyed by baggage tag.
- Weather and delay prediction for each route.
- Dark/light theme toggle and mobile-first layout refinements.
- Unit tests for the data-structure modules.

## Author

**Iqrar Hussain** — Roll No. 07
University of Layyah
Data Structures & Algorithms Project

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
