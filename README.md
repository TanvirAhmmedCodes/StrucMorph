# StrucMorph

**Interactive Data Structures & Algorithms Studio**

- **Live Demo:** https://tanvirahmmedcodes.github.io/StrucMorph/
- **GitHub Repository:** https://github.com/TanvirAhmmedCodes/StrucMorph

StrucMorph is a modular, classroom-ready web studio for visualizing, teaching, and testing core Data Structures and Algorithms right in the browser. It runs with zero build steps, supports custom user inputs across labs, and works seamlessly whether opened directly from disk (`file://`) or hosted on GitHub Pages, Netlify, or Vercel.

## Highlights

- **Light-First Editorial Design + Graphite Dark Mode**: Clean, high-contrast typography engineered for readability on laptops and classroom projectors.
- **Presenter Mode**: Enlarged projector-friendly layout toggle for faculty lectures and lab demonstrations.
- **75 Organized Files**: Clean separation between design tokens, stylesheets, core runtime, datasets, pure algorithm engines, view controllers, assets, and documentation.
- **Full `file://` Compatibility**: Uses ordered classic `<script defer>` tags attached to `window.StrucMorph` so every button works immediately on double-click without CORS errors.
- **Custom Input Everywhere**: Test sorting arrays, data structure values, DP weights/values, strings, and Dhaka road events live.
- **Dhaka Smart City Simulator**: Interactive shortest-path routing across 22 Dhaka intersections and 28 road segments with live traffic jam and road closure controls.
- **Persistent Visit Counter**: Local session tracking with optional global counter sync.
- **SEO & Google Indexing Ready**: Includes `robots.txt`, `sitemap.xml`, `site.webmanifest`, Open Graph tags, Twitter Card metadata, and JSON-LD `WebApplication` schema.

## Modules Included

1. **Welcome Hub & Interactive Tutorial**
2. **World DSA Encyclopedia** (64 searchable topics with difficulty filter, breadcrumbs, complexity table, common mistakes, copyable C++/Java/Python code, recently explored & related links)
3. **Sorting Studio** (Bubble, Selection, Insertion, Shell, Merge, Quick Lomuto, Quick Random, Heap, Counting, Radix LSD)
4. **Data Structures Studio** (Dynamic Array, Stack, Queue, Singly Linked List, BST, AVL Tree, Min-Heap, Hash Table, Disjoint Set / Union-Find, Trie)
5. **Graph & Max-Flow Studio** (BFS, DFS, Dijkstra, Bellman-Ford, Kruskal, Prim, Edmonds-Karp)
6. **DP, Greedy & Math Lab** (0/1 Knapsack, LCS, Rod Cutting, Activity Selection, Fractional Knapsack, Kadane's Algorithm, Sieve of Eratosthenes)
7. **Searching, KMP & N-Queens**
8. **Recurrences & Growth Chart** (Master Theorem solver, recursion tree preview, asymptotic canvas chart)
9. **Head-to-Head Algorithm Race**
10. **Benchmark & Stress Lab** (with CSV export)
11. **Dhaka Smart City Simulator**
12. **Predict-the-Next-Step Quiz**

## Project Structure

```text
StrucMorph/
|-- index.html
|-- package.json
|-- robots.txt
|-- sitemap.xml
|-- site.webmanifest
|-- LICENSE
|-- .gitignore
|-- .env.example
|-- README.md
|-- assets/
|   |-- favicon.svg
|   |-- logo.svg
|-- css/
|   |-- tokens.css
|   |-- base.css
|   |-- layout.css
|   |-- components.css
|   |-- visualizers.css
|   |-- presenter.css
|   |-- premium.css
|   |-- ui2.css
|   |-- graphics.css
|-- data/
|   |-- catalog/
|   |   |-- linear-and-trees.js
|   |   |-- sorting-and-search.js
|   |   |-- graphs-dp-math.js
|   |   |-- advanced-algorithms.js
|   |-- graphs/
|   |   |-- presets.js
|   |   |-- dhaka-network.js
|   |-- quizzes/
|       |-- question-bank.js
|-- js/
|   |-- app.js
|   |-- core/
|   |   |-- namespace.js
|   |   |-- router.js
|   |   |-- shortcuts.js
|   |   |-- progress.js
|   |   |-- theme.js
|   |   |-- visit-counter.js
|   |   |-- pseudocode.js
|   |   |-- player.js
|   |-- algorithms/
|   |   |-- sorting/
|   |   |-- structures/
|   |   |-- graphs/
|   |   |-- dp/
|   |   |-- greedy/
|   |   |-- dc-math/
|   |   |-- search-strings/
|   |-- modules/
|       |-- sorting-view.js
|       |-- structures-view.js
|       |-- graphs-view.js
|       |-- graph-builder.js
|       |-- dp-greedy-view.js
|       |-- strings-view.js
|       |-- recurrence-view.js
|       |-- race-view.js
|       |-- benchmark-view.js
|       |-- smart-city-view.js
|       |-- quiz-view.js
|       |-- encyclopedia-view.js
|       |-- tutorial-modal.js
|       |-- command-palette.js
|       |-- hero-canvas.js
|-- docs/
    |-- ARCHITECTURE.md
    |-- CONTRIBUTING.md
    |-- DEPLOYMENT.md
```

## Running Locally

### Option 1: Direct Open (No Server Required)
Extract the archive and double-click `index.html` in any modern browser. All interactive controls work offline immediately.

### Option 2: Local HTTP Server
```bash
git clone https://github.com/TanvirAhmmedCodes/StrucMorph.git
cd StrucMorph
npm start
# or
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Deployment & Google Indexing

- **GitHub Pages Live URL:** https://tanvirahmmedcodes.github.io/StrucMorph/
- **Repository:** https://github.com/TanvirAhmmedCodes/StrucMorph

1. Push the repository to `TanvirAhmmedCodes/StrucMorph` on GitHub.
2. Enable **GitHub Pages** from `Settings -> Pages -> Branch: main / root`.
3. `index.html`, `sitemap.xml`, and `robots.txt` are pre-configured for `https://tanvirahmmedcodes.github.io/StrucMorph/`.
4. Verify your property in **Google Search Console** and submit `https://tanvirahmmedcodes.github.io/StrucMorph/sitemap.xml`.

See `docs/DEPLOYMENT.md` for detailed hosting notes.

## Credits

© 2026 MD Tanvir Ahmmed · TANVIR. All rights reserved.
BUBT CSE · Dhaka
[GitHub](https://github.com/TanvirAhmmedCodes) · [Portfolio](https://tanvirahmmedcodes.vercel.app/)

## License

Released under the MIT License. See `LICENSE` for details.
