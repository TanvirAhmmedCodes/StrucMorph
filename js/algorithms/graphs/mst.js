/* Minimum Spanning Tree Engines: Kruskal & Prim */
(function (SM) {
  var edgeKey = SM.algorithms.graphs.edgeKey;

  SM.algorithms.graphs.kruskal = function (g) {
    var parent = {}, dist = {}, mst = [], frames = [], total = 0;
    g.nodes.forEach(function (n) { parent[n.id] = n.id; dist[n.id] = Infinity; });
    function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
    var sorted = g.edges.slice().sort(function (a, b) { return a.w - b.w; });
    frames.push({ activeNode: null, visited: [], mst: [], activeEdge: null, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 0, phase: "Sort", note: "Sorted " + sorted.length + " edges ascending by weight." });
    sorted.forEach(function (e) {
      var k = edgeKey(e.u, e.v, g.directed);
      var ru = find(e.u), rv = find(e.v);
      if (ru !== rv) {
        parent[ru] = rv; mst.push(k); total += e.w; dist[e.v] = e.w;
        frames.push({ activeNode: e.v, visited: [], mst: mst.slice(), activeEdge: k, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 2, phase: "Accept", note: "Accepted (" + e.u + ", " + e.v + ", w=" + e.w + "). Total=" + total + "." });
      } else {
        frames.push({ activeNode: null, visited: [], mst: mst.slice(), activeEdge: null, badEdge: k, flowMap: null, dist: Object.assign({}, dist), line: 3, phase: "Reject", note: "Rejected (" + e.u + ", " + e.v + ", w=" + e.w + ") to avoid cycle." });
      }
    });
    frames.push({ activeNode: null, visited: g.nodes.map(function (n) { return n.id; }), mst: mst.slice(), activeEdge: null, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 2, phase: "Done", note: "Kruskal MST complete. Total weight = " + total + "." });
    return frames;
  };

  SM.algorithms.graphs.prim = function (g, src) {
    var inMST = [src], mst = [], dist = {}, frames = [], total = 0;
    g.nodes.forEach(function (n) { dist[n.id] = Infinity; });
    dist[src] = 0;
    frames.push({ activeNode: src, visited: inMST.slice(), mst: [], activeEdge: null, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 0, phase: "Init", note: "Started Prim MST at " + src + "." });
    while (inMST.length < g.nodes.length) {
      var best = null;
      g.edges.forEach(function (e) {
        var uIn = inMST.indexOf(e.u) !== -1, vIn = inMST.indexOf(e.v) !== -1;
        if (uIn && !vIn && (!best || e.w < best.w)) best = { u: e.u, v: e.v, w: e.w };
        if (!g.directed && vIn && !uIn && (!best || e.w < best.w)) best = { u: e.v, v: e.u, w: e.w };
      });
      if (!best) break;
      var k = edgeKey(best.u, best.v, g.directed);
      inMST.push(best.v); mst.push(k); total += best.w; dist[best.v] = best.w;
      frames.push({ activeNode: best.v, visited: inMST.slice(), mst: mst.slice(), activeEdge: k, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 3, phase: "Grow", note: "Added edge (" + best.u + ", " + best.v + ", w=" + best.w + "). Total=" + total + "." });
    }
    frames.push({ activeNode: null, visited: inMST.slice(), mst: mst.slice(), activeEdge: null, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: 3, phase: "Done", note: "Prim MST complete. Total weight = " + total + "." });
    return frames;
  };
})(window.StrucMorph);
