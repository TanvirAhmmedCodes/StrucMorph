/* Interactive Click-to-Draw Custom Graph Builder */
(function (SM) {
  SM.modules.initGraphBuilder = function () {
    var canvas = document.getElementById("gb-svg-wrap");
    var uSel = document.getElementById("gb-u");
    var vSel = document.getElementById("gb-v");
    var wIn = document.getElementById("gb-w");
    var dirChk = document.getElementById("gb-directed");
    var addEdgeBtn = document.getElementById("gb-add-edge");
    var loadBtn = document.getElementById("gb-load");
    var clearBtn = document.getElementById("gb-clear");
    var statusEl = document.getElementById("gb-status");
    if (!canvas || !addEdgeBtn || !loadBtn) return;

    var nodes = [
      { id: "A", x: 110, y: 120 },
      { id: "B", x: 260, y: 70 },
      { id: "C", x: 260, y: 185 },
      { id: "D", x: 430, y: 120 }
    ];
    var edges = [
      { u: "A", v: "B", w: 4 },
      { u: "A", v: "C", w: 2 },
      { u: "B", v: "D", w: 5 },
      { u: "C", v: "D", w: 1 }
    ];

    function syncSelectors() {
      var opts = nodes.map(function (n) { return '<option value="' + n.id + '">' + n.id + "</option>"; }).join("");
      if (uSel) uSel.innerHTML = opts;
      if (vSel) {
        vSel.innerHTML = opts;
        if (nodes.length > 1) vSel.value = nodes[nodes.length - 1].id;
      }
    }

    function nextLabel() {
      var idx = nodes.length;
      if (idx < 26) return String.fromCharCode(65 + idx);
      return "N" + (idx + 1);
    }

    function render() {
      var dark = document.body.classList.contains("dark-theme");
      var map = {};
      nodes.forEach(function (n) { map[n.id] = n; });
      var directed = dirChk && dirChk.checked;
      var es = edges.map(function (e) {
        var a = map[e.u], b = map[e.v];
        if (!a || !b) return "";
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (dark ? "#64748b" : "#94a3b8") + '" stroke-width="2.2"/>' +
          '<rect x="' + (mx - 14) + '" y="' + (my - 9) + '" width="28" height="17" rx="4" fill="' + (dark ? "#0b0e14" : "#ffffff") + '" stroke="#38bdf8" stroke-width="1"/>' +
          '<text x="' + mx + '" y="' + (my + 3.5) + '" text-anchor="middle" fill="' + (dark ? "#f1f5f9" : "#0f172a") + '" font-family="monospace" font-size="10" font-weight="700">' + e.w + "</text>";
      }).join("");
      var ns = nodes.map(function (n) {
        return '<g><circle cx="' + n.x + '" cy="' + n.y + '" r="17" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>' +
          '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="11.5" font-weight="700">' + n.id + "</text></g>";
      }).join("");
      canvas.innerHTML = '<svg id="gb-click-svg" viewBox="0 0 600 240" style="width:100%;height:auto;display:block;cursor:crosshair;">' + es + ns + "</svg>";
      var svg = document.getElementById("gb-click-svg");
      if (svg) {
        svg.addEventListener("click", function (ev) {
          var rect = svg.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = Math.round(((ev.clientX - rect.left) / rect.width) * 600);
          var y = Math.round(((ev.clientY - rect.top) / rect.height) * 240);
          if (nodes.length >= 16) {
            if (statusEl) statusEl.textContent = "Limit reached (16 custom nodes).";
            return;
          }
          nodes.push({ id: nextLabel(), x: Math.max(26, Math.min(574, x)), y: Math.max(26, Math.min(214, y)) });
          syncSelectors();
          render();
          if (statusEl) statusEl.textContent = "Added node " + nodes[nodes.length - 1].id + ". Total: " + nodes.length + " nodes, " + edges.length + " edges.";
        });
      }
      if (statusEl) statusEl.textContent = "Custom Graph: " + nodes.length + " nodes, " + edges.length + " edges (" + (directed ? "Directed" : "Undirected") + "). Click canvas to add nodes.";
    }

    addEdgeBtn.addEventListener("click", function () {
      var u = uSel.value, v = vSel.value, w = Number(wIn.value);
      if (!u || !v || u === v || Number.isNaN(w)) {
        if (statusEl) statusEl.textContent = "Pick two distinct nodes and a numeric weight.";
        return;
      }
      edges.push({ u: u, v: v, w: w });
      render();
    });

    clearBtn.addEventListener("click", function () {
      nodes = []; edges = [];
      syncSelectors();
      render();
    });

    loadBtn.addEventListener("click", function () {
      if (nodes.length < 2 || edges.length < 1) {
        if (statusEl) statusEl.textContent = "Add at least 2 nodes and 1 edge first.";
        return;
      }
      SM.data.graphs.custom = {
        name: "Custom User Graph (" + nodes.length + " Nodes)",
        directed: Boolean(dirChk && dirChk.checked),
        nodes: nodes.map(function (n) { return { id: n.id, x: Math.round(n.x * 1.12), y: Math.round(n.y * 1.5) }; }),
        edges: edges.map(function (e) { return { u: e.u, v: e.v, w: e.w }; })
      };
      var presetSel = document.getElementById("graph-preset");
      if (presetSel) {
        var exists = false;
        for (var i = 0; i < presetSel.options.length; i++) {
          if (presetSel.options[i].value === "custom") { presetSel.options[i].text = SM.data.graphs.custom.name; exists = true; }
        }
        if (!exists) presetSel.add(new Option(SM.data.graphs.custom.name, "custom"));
        presetSel.value = "custom";
        presetSel.dispatchEvent(new Event("change"));
      }
      if (statusEl) statusEl.textContent = "Loaded into Graph Studio! Press Run Trace to visualize.";
    });

    if (dirChk) dirChk.addEventListener("change", render);
    syncSelectors();
    render();
  };
})(window.StrucMorph);
