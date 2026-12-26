# StrucMorph

**Interactive Data Structures & Algorithms Studio**

- **Live Demo:** https://tanvirahmmedcodes.github.io/StrucMorph/
- **GitHub Repository:** https://github.com/TanvirAhmmedCodes/StrucMorph

StrucMorph is a modular, classroom-ready, offline-capable web studio for learning, teaching, visualizing, and benchmarking Data Structures and Algorithms right in the browser. It runs with zero build steps, supports custom user inputs across labs, works on both desktop and mobile screens, and can be installed as an offline PWA or opened directly from disk (`file://`).

## Key Highlights

- **Dual High-Contrast Themes**: Crisp White Mode and layered Black Mode engineered for readability on laptops, phones, and classroom projectors.
- **Classroom Dry-Run Mode (`DR`)**: 9 guided whiteboard-style walkthroughs following the **Analogy -> Step Board + Synchronized Code -> Complexity -> Pros & Cons** flow (Insertion Sort, Merge Sort, Quick Sort, Heap Sort, Time Complexity, Solving Recurrences, Greedy Activity Selection, Fractional Knapsack & Huffman Code, Ford-Fulkerson Max-Flow).
- **Deep Visual Diagrams**: Live Merge Sort recursion stack, interactive click-to-inspect **Binary Heap Tree** (`Parent`, `2i`, `2i+1`), **Huffman Tree** (`0/1` edge labels & bit savings), and side-by-side **Ford-Fulkerson** Flow Network `G` and Residual Graph `G_f`.
- **Custom Dry-Run Generator**: Type your own numbers to generate whiteboard step-by-step traces for Insertion, Merge, Quick, and Heap Sort.
- **Synchronized Code Tabs**: Toggle between `Pseudocode`, `C++`, `Java`, and `Python` with active line highlighting synced to every step.
- **EN / বাংলা Explanation Toggle**: Switch analogies, step explanations, and key labels between English and Bangla (`localStorage` persisted).
- **Presenter Mode & Board Draw Overlay**: Distraction-free full-screen projection with an annotation toolbar (`Draw` button or shortcut `D`) featuring Pen colors, Highlighter, fading Laser Pointer, Undo, and Clear.
- **Advanced Studio & Dashboard (`PRO`)**: Custom Huffman Tree Builder, Custom Fractional Knapsack Solver, **What-If Input Sensitivity** (Already Sorted vs Random vs Reverse Sorted), **Step Prediction Challenge** with Streak Counter, Student Progress & Weak Topic Dashboard, **Print-Ready Complexity Cheat Sheet (PDF)**, and Class Preset Bookmarks (`Save & Recall` + JSON export).
- **Pathfinding, Patterns & Code Sandbox (`LAB`)**: Interactive 2D Grid Pathfinding (`A*`, `Dijkstra`, `BFS`, `DFS` with click/drag walls + **Compare All 4**), Interview Pattern Trainer (`Sliding Window`, `Two Pointers`, `Monotonic Stack`), and safe in-browser Custom JS Sorting Sandbox (`arr`, `compare(i, j)`, `swap(i, j)`).
- **Exam & Practice Quiz**: 5 or 10 question sessions, countdown timer, optional negative marking (`-0.25`), and Weak Topic Scorecard persisted to the dashboard.
- **Dhaka Smart City Simulator**: Shortest-path routing across 22 Dhaka intersections and 28 road segments with live traffic jam and road closure controls.
- **Installable Offline PWA & Mobile-Friendly**: Includes `sw.js`, `site.webmanifest`, and dedicated responsive CSS (`css/mobile.css`) for smooth PC and Android use.

## Modules Included

1. **Welcome Hub & Interactive Tutorial** (with live sorting hero preview)
2. **DSA Encyclopedia** (64 searchable topics with difficulty filter, complexity table, common mistakes, copyable C++/Java/Python code, and progress tracking)
3. **Classroom Dry-Run Mode** (9 guided walkthroughs + custom input generator + deep SVG diagrams)
4. **Data Structures Studio** (Linear: Stack, Queue, Linked List; Trees: BST, AVL, Heap; Hash, Trie, LRU Cache, DSU)
5. **Sorting Studio** (10 algorithms with Live Variable Watch, Web Audio tones, and shareable URL state)
6. **Graph & Max-Flow Studio** (BFS, DFS, Dijkstra, Bellman-Ford, Kruskal, Prim, Edmonds-Karp + click-to-draw Custom Graph Builder + SVG export)
7. **DP, Greedy & Math Lab** (0/1 Knapsack, LCS, Rod Cutting, Coin Change, LIS, Activity Selection, Fractional Knapsack, Kadane's, Sieve of Eratosthenes)
8. **Searching, KMP & N-Queens** (Binary Search, Jump Search, Rabin-Karp, KMP, N-Queens)
9. **Recurrences & Growth Chart** (Master Theorem solver, recursion tree preview, asymptotic canvas chart)
10. **3-Way Algorithm Race** (side-by-side comparison across Lane A, B, and C)
11. **Benchmark & Stress Lab** (live timing telemetry + CSV export)
12. **Dhaka Smart City Simulator** (22 intersections, 28 road segments, click-to-route & SVG export)
13. **Advanced Studio & Dashboard** (`PRO`)
14. **Pathfinding, Patterns & Code Sandbox** (`LAB`)
15. **Exam Quiz Mode** (timer, negative marking, weak topic scorecard)
16. **Global Command Palette (`Ctrl+K` / `Cmd+K`)** & keyboard shortcuts (`Space`, `Left/Right`, `R`, `P`, `D`, `T`, `Esc`)

## Project Structure

```text
StrucMorph/
|-- index.html
|-- sw.js
|-- site.webmanifest
|-- package.json
|-- robots.txt
|-- sitemap.xml
|-- LICENSE
|-- README.md
|-- .gitignore
|-- assets/               # Brand logo & favicon SVGs
|-- css/                  # Design tokens, base, layout, visualizers, presenter, board-draw, mobile
|-- data/                 # Graph presets, Dhaka network, 64-topic catalog, quiz generator
`-- js/
    |-- core/             # Namespace, router, theme, i18n, shortcuts, progress, player, pseudocode
    |-- algorithms/       # Sorting, structures, graphs, DP, greedy, math, strings, search
    |-- modules/          # View controllers, dry-run diagrams, board draw, studio, frontier lab
    `-- app.js            # Safe bootstrap & Service Worker registration
```

## Quick Start

### Option 1: Open Offline (Zero Setup)
Download or clone the repository and double-click `index.html`. Every module uses ordered classic `<script defer>` tags attached to `window.StrucMorph` for full `file://` compatibility.

### Option 2: Local Dev Server (with PWA Service Worker)
```bash
git clone https://github.com/TanvirAhmmedCodes/StrucMorph.git
cd StrucMorph
npx serve .
# or with Python:
python3 -m http.server 8000
```

### Option 3: Deploy to GitHub Pages
1. Push this repository to [TanvirAhmmedCodes/StrucMorph](https://github.com/TanvirAhmmedCodes/StrucMorph).
2. Go to **Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://tanvirahmmedcodes.github.io/StrucMorph/` with offline PWA install support enabled automatically.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Open global command palette |
| `D` | Toggle Board Annotation & Laser Pointer |
| `P` | Toggle Classroom Presenter Mode |
| `T` | Toggle White / Black Mode |
| `Space` | Play / Pause active visualizer |
| `Arrow Left / Right` | Step backward / forward |
| `R` | Reset current visualization |
| `Esc` | Exit modal, Presenter Mode, or Drawing overlay |

## Author

**MD Tanvir Ahmmed**  
Department of Computer Science and Engineering  
Bangladesh University of Business & Technology (BUBT)  
GitHub: [https://github.com/TanvirAhmmedCodes](https://github.com/TanvirAhmmedCodes)  
Portfolio: [https://tanvirahmmedcodes.vercel.app/](https://tanvirahmmedcodes.vercel.app/)

## License

MIT License. Copyright (c) 2026 MD Tanvir Ahmmed · TANVIR. All rights reserved.
