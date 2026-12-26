# Architecture Overview

StrucMorph uses a modular, zero-dependency front-end architecture designed to work identically on local `file://` opens, static HTTP servers, GitHub Pages, Vercel, and Netlify without bundler overhead or CORS module failures.

## Layers

1. **Design System (`css/`)**: Split into tokens, reset/base, shell layout, reusable UI components, visualizer stages, and classroom presenter overrides.
2. **Data Layer (`data/`)**: Separates CLRS graph presets, the 22-intersection Dhaka road network, encyclopedia entries, and randomized quiz generators.
3. **Core Runtime (`js/core/`)**: Provides the global `window.StrucMorph` namespace, hash router, theme/presenter toggles, persistent visit counter, time-travel `SimulationPlayer`, and synchronized pseudocode renderer.
4. **Pure Algorithm Engines (`js/algorithms/`)**: Each algorithm family lives in its own focused file, emitting structured trace snapshots without mutating DOM elements.
5. **View Modules (`js/modules/`)**: Bind DOM controls, custom inputs, SVG/Canvas rendering, and exports to the underlying algorithm engines.

## Design Rationale

Classic ordered `<script defer>` tags attached to a single `window.StrucMorph` namespace ensure every button and visualizer works immediately even when a faculty member or student extracts the archive and double-clicks `index.html` directly from disk.
