/* Dhaka Smart City 22-Intersection Simulator View Controller */
(function (SM) {
  SM.modules.initSmartCityView = function () {
    var srcSel = document.getElementById("city-src");
    var dstSel = document.getElementById("city-dst");
    var roadSel = document.getElementById("city-road");
    var actSel = document.getElementById("city-action");
    var svgWrap = document.getElementById("city-svg-wrap");
    var reportEl = document.getElementById("city-report");
    if (!srcSel || !svgWrap) return;

    var NODES = SM.data.dhaka.nodes;
    var EDGES = SM.data.dhaka.edges;
    NODES.forEach(function (n) {
      var lbl = n.id.replace(/_/g, " ");
      srcSel.add(new Option(lbl, n.id));
      dstSel.add(new Option(lbl, n.id));
    });
    srcSel.value = "Uttara";
    dstSel.value = "Motijheel";
    EDGES.forEach(function (e, idx) {
      roadSel.add(new Option(e[0].replace(/_/g, " ") + " <-> " + e[1].replace(/_/g, " "), idx));
    });

    var mods = {};
    function buildEdges(useMods) {
      var out = [];
      EDGES.forEach(function (e, idx) {
        var m = useMods && mods[idx];
        if (m && m.closed) return;
        out.push({ u: e[0], v: e[1], t: Math.round(e[2] * (m ? m.tm : 1)), cap: Math.round(e[3] * (m ? m.cm : 1)) });
      });
      return out;
    }

    function dijkstra(edges, src, dst) {
      var adj = {}, dist = {}, prev = {};
      NODES.forEach(function (n) { adj[n.id] = []; dist[n.id] = Infinity; });
      edges.forEach(function (e) { adj[e.u].push({ to: e.v, w: e.t }); adj[e.v].push({ to: e.u, w: e.t }); });
      dist[src] = 0; var pq = [[0, src]];
      while (pq.length) {
        pq.sort(function (a, b) { return a[0] - b[0]; });
        var cur = pq.shift(), d = cur[0], u = cur[1];
        if (d > dist[u]) continue;
        adj[u].forEach(function (nb) {
          if (d + nb.w < dist[nb.to]) { dist[nb.to] = d + nb.w; prev[nb.to] = u; pq.push([dist[nb.to], nb.to]); }
        });
      }
      var path = [], c = dst;
      while (c) { path.unshift(c); if (c === src) break; c = prev[c]; }
      return { time: dist[dst], path: dist[dst] < Infinity ? path : [] };
    }

    function maxFlow(edges, src, dst) {
      var cap = {};
      NODES.forEach(function (n) { cap[n.id] = {}; });
      edges.forEach(function (e) { cap[e.u][e.v] = (cap[e.u][e.v] || 0) + e.cap; cap[e.v][e.u] = (cap[e.v][e.u] || 0) + e.cap; });
      var total = 0;
      while (true) {
        var p = {}; p[src] = null; var q = [src];
        while (q.length && !(dst in p)) {
          var u = q.shift();
          Object.keys(cap[u]).forEach(function (v) { if (!(v in p) && cap[u][v] > 0) { p[v] = u; q.push(v); } });
        }
        if (!(dst in p)) break;
        var bn = Infinity, cur = dst;
        while (cur !== src) { bn = Math.min(bn, cap[p[cur]][cur]); cur = p[cur]; }
        cur = dst;
        while (cur !== src) { cap[p[cur]][cur] -= bn; cap[cur][p[cur]] += bn; cur = p[cur]; }
        total += bn;
      }
      return total;
    }

    function render() {
      var src = srcSel.value, dst = dstSel.value;
      var baseE = buildEdges(false), curE = buildEdges(true);
      var bSP = dijkstra(baseE, src, dst), cSP = dijkstra(curE, src, dst);
      var bMF = maxFlow(baseE, src, dst), cMF = maxFlow(curE, src, dst);

      var active = {};
      for (var i = 0; i < cSP.path.length - 1; i++) active[[cSP.path[i], cSP.path[i + 1]].sort().join("--")] = true;
      var map = {}; NODES.forEach(function (n) { map[n.id] = n; });

      var dark = document.body.classList.contains("dark-theme");
      var es = EDGES.map(function (e, idx) {
        var a = map[e[0]], b = map[e[1]], k = [e[0], e[1]].sort().join("--"), m = mods[idx];
        var col = dark ? "#30363d" : "#cbd5e1", w = 2.2, dash = "";
        if (m && m.closed) { col = "#dc2626"; dash = ' stroke-dasharray="5,5"'; }
        else if (active[k]) { col = "#059669"; w = 4.2; }
        else if (m) { col = "#d97706"; w = 3.2; }
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + col + '" stroke-width="' + w + '"' + dash + "/>";
      }).join("");

      var halo = dark ? "#151b26" : "#f1f5f9";
      var ns = NODES.map(function (n) {
        var end = n.id === src || n.id === dst, inP = cSP.path.indexOf(n.id) !== -1;
        var fill = end ? "#0284c7" : inP ? "#059669" : "#334155";
        var lbl = n.id.replace(/_/g, " ");
        var dy = (n.id === "Gulshan-1" || n.id === "Dhanmondi-32" || n.id === "New_Market" || n.id === "Paltan") ? 19 : -13;
        return '<g class="city-node" data-node="' + n.id + '" style="cursor:pointer;"><title>' + lbl + ' (click to route here)</title>' +
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (end ? 10.5 : 7.5) + '" fill="' + fill + '" stroke="' + (dark ? "#090b10" : "#ffffff") + '" stroke-width="2"/>' +
          '<text x="' + n.x + '" y="' + (n.y + dy) + '" text-anchor="middle" fill="' + (dark ? "#f1f5f9" : "#0f172a") + '" stroke="' + halo + '" stroke-width="4.5" stroke-linejoin="round" style="paint-order:stroke;" font-size="10.2" font-family="sans-serif" font-weight="700">' + lbl + "</text></g>";
      }).join("");

      svgWrap.innerHTML = '<svg viewBox="-16 -10 725 515" style="width:100%;height:auto;display:block;">' + es + ns + "</svg>";
      svgWrap.querySelectorAll("[data-node]").forEach(function (g) {
        g.addEventListener("click", function () {
          var nid = g.getAttribute("data-node");
          if (nid !== srcSel.value) { dstSel.value = nid; render(); }
        });
      });
      var dt = cSP.time < Infinity && bSP.time < Infinity ? cSP.time - bSP.time : "N/A";
      var df = cMF - bMF;
      reportEl.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Metric</th><th>Baseline</th><th>What-If</th><th>Delta</th></tr></thead><tbody>' +
        "<tr><td><b>Travel Time</b></td><td>" + bSP.time + " min</td><td>" + (cSP.time < Infinity ? cSP.time + " min" : "Blocked") + "</td><td>" + (typeof dt === "number" ? (dt >= 0 ? "+" + dt : dt) + " min" : dt) + "</td></tr>" +
        "<tr><td><b>Max Evacuation Flow</b></td><td>" + bMF.toLocaleString() + " veh/hr</td><td>" + cMF.toLocaleString() + " veh/hr</td><td>" + (df >= 0 ? "+" + df : df) + " veh/hr</td></tr>" +
        '</tbody></table></div><div class="note-box"><div class="note-label">Optimal Route</div>' + (cSP.path.length ? cSP.path.map(function (x) { return x.replace(/_/g, " "); }).join(" -> ") : "Route disconnected!") + "</div>";
    }

    document.getElementById("city-apply").addEventListener("click", function () {
      var idx = Number(roadSel.value), act = actSel.value;
      if (act === "close") mods[idx] = { closed: true, tm: 1, cm: 0 };
      else if (act === "jam") mods[idx] = { closed: false, tm: 2.5, cm: 0.5 };
      else if (act === "open") delete mods[idx];
      else mods[idx] = { closed: false, tm: 1.4, cm: 0.35 };
      render();
    });
    document.getElementById("city-reset").addEventListener("click", function () { mods = {}; render(); });
    srcSel.addEventListener("change", render);
    dstSel.addEventListener("change", render);
    SM.modules.redrawCity = render;
    render();
  };
})(window.StrucMorph);
