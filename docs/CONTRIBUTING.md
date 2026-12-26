# Contributing to StrucMorph

1. Keep pure algorithm logic inside `js/algorithms/` and DOM interaction inside `js/modules/`.
2. Register new algorithms under `window.StrucMorph` cleanly with zero global pollution.
3. Verify changes work both via direct `file://` open and over HTTP (`python3 -m http.server 8080`).
4. Keep styling aligned with `css/tokens.css` variables so Light Mode, Dark Mode, and Presenter Mode stay consistent.
5. Submit focused pull requests with clear descriptions.
