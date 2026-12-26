/* Edmonds-Karp Maximum Flow Engine */
(function (SM) {
  SM.algorithms.graphs.max_flow = function (g, src, dst) {
    var cap = {}, flowMap = {}, dist = {}, frames = [];
    g.nodes.forEach(function (n) { cap[n.id] = {}; dist[n.id] = Infinity; });
    g.edges.forEach(function (e) {
      cap[e.u][e.v] = (cap[e.u][e.v] || 0) + e.w;
      cap[e.v][e.u] = cap[e.v][e.u] || 0;
      flowMap[e.u + "->" + e.v] = "0/" + e.w;
    });
    var total = 0;
    frames.push({ activeNode: src, visited: [], mst: [], activeEdge: null, badEdge: null, flowMap: Object.assign({}, flowMap), dist: Object.assign({}, dist), line: 0, phase: "Init", note: "Max-Flow initialized from " + src + " to " + dst + "." });
    while (true) {
      var parent = {}; parent[src] = null;
      var q = [src];
      while (q.length && !(dst in parent)) {
        var u = q.shift();
        Object.keys(cap[u]).forEach(function (v) {
          if (!(v in parent) && cap[u][v] > 0) { parent[v] = u; q.push(v); }
        });
      }
      if (!(dst in parent)) break;
      var bn = Infinity, cur = dst;
      while (cur !== src) { bn = Math.min(bn, cap[parent[cur]][cur]); cur = parent[cur]; }
      var pathEdges = [];
      cur = dst;
      while (cur !== src) {
        var pu = parent[cur];
        cap[pu][cur] -= bn; cap[cur][pu] += bn;
        pathEdges.push(pu + "->" + cur); cur = pu;
      }
      total += bn;
      g.edges.forEach(function (e) {
        var used = Math.max(0, e.w - cap[e.u][e.v]);
        flowMap[e.u + "->" + e.v] = used + "/" + e.w;
      });
      frames.push({ activeNode: null, visited: [], mst: pathEdges, activeEdge: null, badEdge: null, flowMap: Object.assign({}, flowMap), dist: Object.assign({}, dist), line: 3, phase: "Augment", note: "Augmented bottleneck +" + bn + ". Max-Flow = " + total + "." });
    }
    frames.push({ activeNode: null, visited: [], mst: [], activeEdge: null, badEdge: null, flowMap: Object.assign({}, flowMap), dist: Object.assign({}, dist), line: 3, phase: "Done", note: "Final Maximum Flow = " + total + "." });
    return frames;
  };
})(window.StrucMorph);
