/* Graph Traversal Engines: BFS & DFS */
(function (SM) {
  function edgeKey(u, v, dir) { return dir ? u + "->" + v : [u, v].sort().join("--"); }
  function getAdj(g) {
    var adj = {};
    g.nodes.forEach(function (n) { adj[n.id] = []; });
    g.edges.forEach(function (e) {
      adj[e.u].push({ to: e.v, w: e.w });
      if (!g.directed) adj[e.v].push({ to: e.u, w: e.w });
    });
    return adj;
  }

  SM.algorithms.graphs.edgeKey = edgeKey;
  SM.algorithms.graphs.getAdj = getAdj;
  SM.algorithms.graphs.PSEUDO = {
    bfs: ["enqueue(Q, source); visited[source] = true", "while Q is not empty:", "  u = dequeue(Q)", "  for each neighbor v of u:", "    if !visited[v]: dist[v] = dist[u]+1; enqueue(v)"],
    dfs: ["DFS-VISIT(u):", "  visited[u] = true; disc[u] = ++time", "  for each neighbor v of u:", "    if !visited[v]: DFS-VISIT(v)"],
    dijkstra: ["dist[source] = 0; others = INF; push (0, source)", "while PQ not empty: (d, u) = popMin(PQ)", "  for each edge (u, v, w):", "    if dist[u] + w < dist[v]: relax & push"],
    bellman_ford: ["dist[source] = 0; others = INF", "for pass = 1 to V - 1:", "  for each edge (u, v, w): relax(u, v, w)", "for each edge (u, v, w):", "  if dist[u] + w < dist[v]: NEGATIVE CYCLE"],
    kruskal: ["sort edges by weight ascending", "for each edge (u, v, w):", "  if FIND(u) != FIND(v): accept & UNION(u, v)", "  else: reject (cycle)"],
    prim: ["mark source in MST", "while |MST| < V:", "  pick min edge crossing MST cut", "  add edge and vertex to MST"],
    max_flow: ["maxFlow = 0; residual = capacity", "while BFS finds s->t augmenting path p:", "  bn = min residual capacity on p", "  augment flow by bn along p; maxFlow += bn"]
  };

  SM.algorithms.graphs.bfs = function (g, src) {
    var adj = getAdj(g), frames = [], dist = {};
    g.nodes.forEach(function (n) { dist[n.id] = Infinity; });
    dist[src] = 0;
    var vis = [src], tree = [], q = [src];
    var snap = function (o) {
      frames.push({ activeNode: o.activeNode, visited: vis.slice(), mst: tree.slice(), activeEdge: o.activeEdge, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: o.line, phase: o.phase, note: o.note });
    };
    snap({ activeNode: src, line: 0, phase: "Init", note: "Enqueued source " + src + " (dist=0)." });
    while (q.length) {
      var u = q.shift();
      snap({ activeNode: u, line: 2, phase: "Dequeue", note: "Dequeued " + u + " at level " + dist[u] + "." });
      adj[u].forEach(function (nb) {
        if (vis.indexOf(nb.to) === -1) {
          vis.push(nb.to); dist[nb.to] = dist[u] + 1;
          var k = edgeKey(u, nb.to, g.directed); tree.push(k); q.push(nb.to);
          snap({ activeNode: nb.to, activeEdge: k, line: 4, phase: "Discover", note: "Discovered " + nb.to + " (dist=" + dist[nb.to] + ")." });
        }
      });
    }
    return frames;
  };

  SM.algorithms.graphs.dfs = function (g, src) {
    var adj = getAdj(g), frames = [], dist = {}, vis = [], tree = [], time = 0;
    g.nodes.forEach(function (n) { dist[n.id] = Infinity; });
    var snap = function (o) {
      frames.push({ activeNode: o.activeNode, visited: vis.slice(), mst: tree.slice(), activeEdge: o.activeEdge, badEdge: null, flowMap: null, dist: Object.assign({}, dist), line: o.line, phase: o.phase, note: o.note });
    };
    function dfs(u) {
      vis.push(u); dist[u] = ++time;
      snap({ activeNode: u, line: 1, phase: "Visit", note: "Visiting " + u + " at t=" + time + "." });
      adj[u].forEach(function (nb) {
        if (vis.indexOf(nb.to) === -1) {
          var k = edgeKey(u, nb.to, g.directed); tree.push(k);
          snap({ activeNode: nb.to, activeEdge: k, line: 3, phase: "Dive", note: "Following edge " + u + " -> " + nb.to + "." });
          dfs(nb.to);
        }
      });
    }
    dfs(src);
    snap({ activeNode: null, line: 3, phase: "Done", note: "DFS completed from " + src + "." });
    return frames;
  };
})(window.StrucMorph);
