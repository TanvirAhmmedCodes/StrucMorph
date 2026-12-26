/* Shortest Path Engines: Dijkstra & Bellman-Ford */
(function (SM) {
  var edgeKey = SM.algorithms.graphs.edgeKey;
  var getAdj = SM.algorithms.graphs.getAdj;

  SM.algorithms.graphs.dijkstra = function (g, src, dst) {
    var adj = getAdj(g), frames = [], dist = {}, prev = {}, settled = [];
    g.nodes.forEach(function (n) { dist[n.id] = Infinity; });
    dist[src] = 0;
    var pq = [[0, src]];
    var snap = function (o) {
      frames.push({ activeNode: o.activeNode, visited: settled.slice(), mst: o.mst || [], activeEdge: o.activeEdge, badEdge: o.badEdge, flowMap: null, dist: Object.assign({}, dist), line: o.line, phase: o.phase, note: o.note });
    };
    snap({ activeNode: src, line: 0, phase: "Init", note: "Initialized dist[" + src + "]=0, others INF." });
    while (pq.length) {
      pq.sort(function (a, b) { return a[0] - b[0]; });
      var cur = pq.shift(), d = cur[0], u = cur[1];
      if (settled.indexOf(u) !== -1) continue;
      settled.push(u);
      snap({ activeNode: u, line: 1, phase: "Settle", note: "Settled " + u + " at min dist=" + d + "." });
      adj[u].forEach(function (nb) {
        var k = edgeKey(u, nb.to, g.directed);
        if (nb.w < 0) {
          snap({ activeNode: u, badEdge: k, line: 2, phase: "Warning", note: "Negative edge (" + u + "->" + nb.to + ", w=" + nb.w + ")! Use Bellman-Ford." });
        }
        if (d + nb.w < dist[nb.to]) {
          dist[nb.to] = d + nb.w; prev[nb.to] = u; pq.push([dist[nb.to], nb.to]);
          snap({ activeNode: nb.to, activeEdge: k, line: 3, phase: "Relax", note: "Relaxed " + u + "->" + nb.to + ". New dist[" + nb.to + "]=" + dist[nb.to] + "." });
        }
      });
    }
    var pathEdges = [], node = dst;
    while (prev[node]) { pathEdges.push(edgeKey(prev[node], node, g.directed)); node = prev[node]; }
    snap({ mst: pathEdges, line: 3, phase: "Done", note: dist[dst] < Infinity ? "Shortest path " + src + " -> " + dst + " = " + dist[dst] + "." : "No path found." });
    return frames;
  };

  SM.algorithms.graphs.bellman_ford = function (g, src) {
    var frames = [], dist = {}, V = g.nodes.length;
    g.nodes.forEach(function (n) { dist[n.id] = Infinity; });
    dist[src] = 0;
    var snap = function (o) {
      frames.push({ activeNode: o.activeNode, visited: [], mst: [], activeEdge: o.activeEdge, badEdge: o.badEdge, flowMap: null, dist: Object.assign({}, dist), line: o.line, phase: o.phase, note: o.note });
    };
    snap({ activeNode: src, line: 0, phase: "Init", note: "Bellman-Ford started from " + src + " (" + (V - 1) + " passes)." });
    for (var pass = 1; pass < V; pass++) {
      var changed = false;
      g.edges.forEach(function (e) {
        if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
          dist[e.v] = dist[e.u] + e.w; changed = true;
          snap({ activeNode: e.v, activeEdge: edgeKey(e.u, e.v, g.directed), line: 2, phase: "Pass " + pass, note: "Pass " + pass + ": relaxed " + e.u + "->" + e.v + " (w=" + e.w + "), dist[" + e.v + "]=" + dist[e.v] + "." });
        }
      });
      if (!changed) break;
    }
    for (var i = 0; i < g.edges.length; i++) {
      var e = g.edges[i];
      if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
        snap({ badEdge: edgeKey(e.u, e.v, g.directed), line: 4, phase: "Negative Cycle", note: "NEGATIVE CYCLE DETECTED on (" + e.u + " -> " + e.v + ", w=" + e.w + ")!" });
        return frames;
      }
    }
    snap({ line: 4, phase: "Done", note: "Completed with no negative-weight cycles reachable from " + src + "." });
    return frames;
  };
})(window.StrucMorph);
