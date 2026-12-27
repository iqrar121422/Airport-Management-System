# SkyPort — Architecture

SkyPort is a dependency-free, offline-first web app built with plain HTML, CSS and JavaScript. There is no build step and no framework: the browser loads one stylesheet and five classic scripts, in a fixed order, sharing a single global scope.

## Load Order

```text
index.html
  └── css/style.css
  └── js/data.js          (1) seed data + shared state
  └── js/structures.js    (2) data structures + their views
  └── js/algorithms.js    (3) searching / sorting / graph + views
  └── js/visualizers.js   (4) dashboard charts
  └── js/app.js           (5) shell, CRUD, navigation, init
```

The order matters only for code that runs immediately at load time:

- `data.js` must run first because `structures.js` builds the boarding heap from the flight list as soon as it loads.
- `app.js` runs last: it builds the navigation, defines the `RENDER` dispatch table and calls `show('dash')` to render the first view.

Everything else is function declarations that are only *called* after all scripts have loaded, so cross-file references (for example a structure view calling the `toast()` helper from `app.js`) resolve at call time.

## Modules

### `js/data.js`
- `SEED` — the 16 sample flights.
- `flights` — the live flight list, restored from `localStorage` (key `skyport`) when available, otherwise a deep copy of `SEED`.
- Shared state: `checkinQ` (passenger names), `departedStack`, `routeChain`.
- `save()` — persists `flights` back to `localStorage`.

### `js/structures.js`
Each structure ships with its own render function, so the logic and its visualization stay together:

| Section | State | View |
| --- | --- | --- |
| Queue | `checkinQ` | `renderQueue()` |
| Priority Queue | `heap` (array-based min-heap) | `renderPQueue()` |
| Stack | `departedStack` | `renderStack()` |
| Linked List | `routeChain` | `renderLinked()` |
| Hash Table | derived from `flights` | `renderHash()` |
| BST | rebuilt from `flights` | `renderBST()` |
| AVL | `avlRoot` | `renderAVL()` |

### `js/algorithms.js`
- Searching: pre-computes a list of steps (`srch.steps`) so the UI can step forwards, restart or auto-play without re-running the search.
- Sorting: `recordSteps()` runs the chosen algorithm once and records every comparison/swap as a snapshot; playback is then just walking the snapshot list. This keeps animation timing independent of algorithm speed.
- Graph: builds an adjacency list from the route network and runs BFS, DFS and Dijkstra over it.
- Performance: `bench()` times real operations (search over 50,000 IDs, sorting 2,000 values) on the user's device.

### `js/visualizers.js`
Canvas rendering for the dashboard: `drawBar()` (flights by airline) and `drawDonut()` (flights by status), plus `renderDash()` which aggregates the live flight data.

### `js/app.js`
- Utilities: `esc()` (HTML escaping), `toast()`, `pill()` (status badge).
- Navigation: the `NAV` table drives the sidebar; `show(key)` sets the accent colours, marks the active item, restarts the page animation and dispatches to `RENDER[key]()`.
- Flights CRUD: list/search/filter, add/edit modal, delete, mark-departed (pushes onto the stack), CSV export, demo reset.
- Complexity cheat sheet and About page.
- Init: defines `RENDER` and renders the dashboard.

## Rendering Model

Each view is a function that writes an HTML string into `#view` and then draws any canvas/SVG it needs. Inline `onclick`/`oninput` handlers call global functions directly — simple and effective for a teaching project, and the reason the scripts share one global scope instead of using ES modules.

State changes flow one way: mutate the shared state (`flights`, `checkinQ`, `heap`, …), persist with `save()` where relevant, then re-render the current view. Because the dashboard, hash table, BST and heap all derive from `flights`, a single edit is visible everywhere immediately.

## Styling

`css/style.css` holds the whole theme: a dark glassmorphism look with per-module accent colours (set as CSS variables `--acc`/`--acc2` by `show()`), status pills, node/chain visualizations, sorting bars, modal, toasts and a responsive layout that stacks the sidebar on narrow screens. No external fonts or images are loaded, so the page renders identically offline.

## Data

`data/flights.json` is a reference copy of the seed flights for experimentation. The app does not fetch it — `js/data.js` is the runtime source of truth, which keeps `file://` usage working without a server.
