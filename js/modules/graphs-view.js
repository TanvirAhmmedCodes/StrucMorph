/* Graph & Max-Flow Studio View Controller */
(function (SM) {
  SM.modules.initGraphsView = function () {
    var presetSel = document.getElementById("graph-preset");
    var algSel = document.getElementById("graph-alg");
    var srcSel = document.getElementById("graph-src");
    var dstSel = document.getElementById("graph-dst");
    var svgWrap = document.getElementById("graph-svg-wrap");
    var pseudoEl = document.getElementById("graph-pseudo");
    var distEl = document.getElementById("graph-dist-table");
    if (!presetSel || !svgWrap) return;

    var G = SM.algorithms.graphs;
    Object.keys(SM.data.graphs).forEach(function (k) {
      presetSel.add(new Option(SM.data.graphs[k].name, k));
    });
    var current = SM.data.graphs.medium;

    function populateNodes() {
      var opts = current.nodes.map(function (n) { return '<option value="' + n.id + '">' + n.id + "</option>"; }).join("");
      srcSel.innerHTML = opts; dstSel.innerHTML = opts;
      if (current.nodes.length > 1) dstSel.value = current.nodes[current.nodes.length - 1].id;
    }

    function renderSVG(frame) {
      var dark = document.body.classList.contains("dark-theme");
      var bgCol = dark ? "#151b26" : "#f1f5f9";
      var labelBg = dark ? "#0b0e14" : "#ffffff";
      var map = {};
      current.nodes.forEach(function (n) { map[n.id] = n; });

      var lines = "";
      var pills = "";
      current.edges.forEach(function (e) {
        var a = map[e.u], b = map[e.v], k = G.edgeKey(e.u, e.v, current.directed);
        var color = dark ? "#475569" : "#94a3b8", w = 2.2;
        if (frame.badEdge === k) { color = "#dc2626"; w = 4; }
        else if (frame.activeEdge === k) { color = "#d97706"; w = 4; }
        else if (frame.mst.indexOf(k) !== -1) { color = "#059669"; w = 3.8; }
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        var ox = (-dy / len) * 10, oy = (dx / len) * 10;
        var px = mx + ox, py = my + oy;
        var lbl = String(frame.flowMap ? (frame.flowMap[e.u + "->" + e.v] || e.w) : e.w);
        var pw = Math.max(26, lbl.length * 7.5 + 12);
        lines += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + color + '" stroke-width="' + w + '"' + (current.directed ? ' marker-end="url(#smArrow)"' : "") + "/>";
        pills += '<g><rect x="' + (px - pw / 2) + '" y="' + (py - 9) + '" width="' + pw + '" height="18" rx="5" fill="' + labelBg + '" stroke="' + color + '" stroke-width="1.2"/>' +
          '<text x="' + px + '" y="' + (py + 3.5) + '" text-anchor="middle" fill="' + (dark ? "#f1f5f9" : "#0f172a") + '" font-family="monospace" font-size="10.5" font-weight="700">' + lbl + "</text></g>";
      });

      var ns = current.nodes.map(function (n) {
        var fill = "#1e293b", stroke = "#38bdf8";
        if (frame.activeNode === n.id) { fill = "#d97706"; stroke = "#fbbf24"; }
        else if (frame.visited.indexOf(n.id) !== -1) { fill = "#0284c7"; stroke = "#38bdf8"; }
        var dv = frame.dist[n.id];
        var dtxt = dv < Infinity ? String(dv) : "INF";
        return '<g><circle cx="' + n.x + '" cy="' + n.y + '" r="22" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.6"/>' +
          '<text x="' + n.x + '" y="' + (n.y + 4.5) + '" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="13" font-weight="700">' + n.id + "</text>" +
          '<text x="' + n.x + '" y="' + (n.y + 38) + '" text-anchor="middle" fill="' + (dark ? "#e2e8f0" : "#0f172a") + '" stroke="' + bgCol + '" stroke-width="5" stroke-linejoin="round" style="paint-order:stroke;" font-family="monospace" font-size="10.5" font-weight="700">' + dtxt + "</text></g>";
      }).join("");

      svgWrap.innerHTML = '<svg viewBox="0 0 700 405" style="width:100%;height:auto;display:block;"><defs><marker id="smArrow" viewBox="0 0 10 10" refX="27" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="' + (dark ? "#94a3b8" : "#64748b") + '"/></marker></defs>' + lines + pills + ns + "</svg>";
    }

    var player = new SM.core.SimulationPlayer({
      controlsEl: document.getElementById("graph-controls"),
      narrationEl: document.getElementById("graph-narration"),
      onRender: function (frame) {
        renderSVG(frame);
        SM.core.renderPseudocode(pseudoEl, G.PSEUDO[algSel.value] || [], frame.line);
        distEl.innerHTML = '<table class="data-table"><thead><tr><th>Node</th><th>Value</th></tr></thead><tbody>' +
          Object.keys(frame.dist).map(function (k) { return "<tr><td><b>" + k + "</b></td><td>" + (frame.dist[k] < Infinity ? frame.dist[k] : "INF") + "</td></tr>"; }).join("") + "</tbody></table>";
      }
    });

    function run(autoPlay) {
      var alg = algSel.value, src = srcSel.value, dst = dstSel.value;
      var frames = G[alg] ? G[alg](current, src, dst) : [];
      player.load(frames, alg.toUpperCase() + " - " + current.name, autoPlay);
    }

    presetSel.addEventListener("change", function () {
      current = SM.data.graphs[presetSel.value];
      populateNodes();
      if (presetSel.value === "flow_network") algSel.value = "max_flow";
      else if (presetSel.value === "negative_weight" || presetSel.value === "negative_cycle") algSel.value = "bellman_ford";
      run(false);
    });
    algSel.addEventListener("change", function () { run(false); });
    srcSel.addEventListener("change", function () { run(false); });
    dstSel.addEventListener("change", function () { run(false); });
    document.getElementById("graph-run").addEventListener("click", function () { run(true); });

    SM.modules.redrawGraph = function () { run(false); };
    populateNodes();
    run(false);
  };
})(window.StrucMorph);
