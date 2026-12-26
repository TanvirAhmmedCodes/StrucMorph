/* Encyclopedia: Graphs, DP, Greedy, Divide & Conquer, Backtracking & Math */
(function (SM) {
  SM.data.catalog = SM.data.catalog.concat([
    {
      id: "bfs", name: "Breadth-First Search (BFS)", category: "Graphs & Flow",
      best: "O(V+E)", avg: "O(V+E)", worst: "O(V+E)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Explores graph vertices level-by-level with a FIFO queue, finding shortest unweighted paths.",
      realLife: "Social network degrees of separation, web crawlers, broadcast routing.",
      pseudocode: ["enqueue(s); while Q not empty: pop u, visit unvisited neighbors"],
      cpp: "queue<int> q; q.push(s);", java: "Queue<Integer> q = new ArrayDeque<>();", python: "q = deque([s])"
    },
    {
      id: "dfs", name: "Depth-First Search (DFS)", category: "Graphs & Flow",
      best: "O(V+E)", avg: "O(V+E)", worst: "O(V+E)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Explores each branch deeply before backtracking; supports topological sort and cycle checks.",
      realLife: "Cycle detection, garbage collection, maze solving, SCC decomposition.",
      pseudocode: ["mark visited, record disc time, recurse on unvisited neighbors"],
      cpp: "void dfs(int u){ vis[u]=1; for(int v:adj[u]) if(!vis[v]) dfs(v); }", java: "void dfs(int u){ ... }", python: "def dfs(u): ..."
    },
    {
      id: "dijkstra", name: "Dijkstra's Algorithm", category: "Graphs & Flow",
      best: "O((V+E)log V)", avg: "O((V+E)log V)", worst: "O((V+E)log V)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Single-source shortest paths for non-negative edge weights using a Min-Priority Queue.",
      realLife: "Google Maps, Uber navigation, OSPF internet routing.",
      pseudocode: ["pop min (d,u) from PQ; relax all outgoing edges (u,v,w)"],
      cpp: "if (d + w < dist[v]) pq.push({dist[v]=d+w, v});", java: "if (d + w < dist[v]) pq.offer(...);", python: "if d + w < dist[v]: heapq.heappush(pq, (d+w, v))"
    },
    {
      id: "bellman_ford", name: "Bellman-Ford Algorithm", category: "Graphs & Flow",
      best: "O(VE)", avg: "O(VE)", worst: "O(VE)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Handles negative edge weights via V-1 relaxation passes and detects reachable negative cycles.",
      realLife: "Currency arbitrage detection, RIP distance-vector routing.",
      pseudocode: ["repeat V-1 times: relax all edges; extra pass checks cycle"],
      cpp: "for (int i=0; i<V-1; i++) for (auto e : edges) relax(e);", java: "// V-1 relaxation passes", python: "# Supports negative edge weights"
    },
    {
      id: "kruskal_prim", name: "Kruskal & Prim MST", category: "Graphs & Flow",
      best: "O(E log V)", avg: "O(E log V)", worst: "O(E log V)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Builds Minimum Spanning Trees connecting all nodes with minimum total edge weight.",
      realLife: "Fiber-optic networks, electrical grids, road layout design.",
      pseudocode: ["Kruskal: sort edges, accept if find(u) != find(v)"],
      cpp: "if (dsu.find(u)!=dsu.find(v)) dsu.unite(u,v);", java: "if (find(u)!=find(v)) union(u,v);", python: "if find(u)!=find(v): union(u,v)"
    },
    {
      id: "max_flow", name: "Edmonds-Karp Max-Flow", category: "Graphs & Flow",
      best: "O(VE^2)", avg: "O(VE^2)", worst: "O(VE^2)", space: "O(V^2)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Finds shortest augmenting paths via BFS in residual networks until maximum throughput is reached.",
      realLife: "Evacuation routing, pipeline throughput, bipartite matching.",
      pseudocode: ["while BFS finds s->t path: augment by bottleneck capacity"],
      cpp: "cap[u][v] -= bn; cap[v][u] += bn;", java: "cap[u][v] -= bn; cap[v][u] += bn;", python: "cap[u][v] -= bn; cap[v][u] += bn"
    },
    {
      id: "knapsack_01", name: "0/1 Knapsack", category: "Dynamic Programming",
      best: "O(nW)", avg: "O(nW)", worst: "O(nW)", space: "O(nW)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Maximizes item value under weight capacity W when each item is taken at most once.",
      realLife: "Cargo packing, cloud VM scheduling, capital budgeting.",
      pseudocode: ["dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])"],
      cpp: "dp[i][w] = max(dp[i-1][w], v[i]+dp[i-1][w-wt[i]]);", java: "dp[i][w] = Math.max(...);", python: "dp[i][w] = max(dp[i-1][w], v[i]+dp[i-1][w-wt[i]])"
    },
    {
      id: "lcs", name: "Longest Common Subsequence", category: "Dynamic Programming",
      best: "O(mn)", avg: "O(mn)", worst: "O(mn)", space: "O(mn)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Computes longest shared subsequence order between two strings with backtracking arrows.",
      realLife: "git diff, DNA sequence alignment, plagiarism analysis.",
      pseudocode: ["if X[i]==Y[j]: 1+dp[i-1][j-1] else max(up, left)"],
      cpp: "if (x[i-1]==y[j-1]) dp[i][j]=1+dp[i-1][j-1];", java: "if (x.charAt(i-1)==y.charAt(j-1)) ...", python: "if x[i-1]==y[j-1]: dp[i][j]=1+dp[i-1][j-1]"
    },
    {
      id: "activity_selection", name: "Activity Selection", category: "Greedy",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Schedules maximum non-overlapping intervals by picking earliest finish time greedily.",
      realLife: "Classroom scheduling, CPU job scheduling, meeting room booking.",
      pseudocode: ["sort by finish time; accept if start >= lastEnd"],
      cpp: "if (a.start >= lastEnd) lastEnd = a.end;", java: "if (a.start >= lastEnd) lastEnd = a.end;", python: "if s >= last_end: last_end = e"
    },
    {
      id: "kadane", name: "Maximum Subarray (Kadane)", category: "Divide & Conquer",
      best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "dp",
      summary: "Finds contiguous subarray with largest sum in a single linear scan.",
      realLife: "Stock profit windows, genomic peak signal regions.",
      pseudocode: ["cur = max(A[i], cur + A[i]); best = max(best, cur)"],
      cpp: "cur = max(a[i], cur+a[i]); best = max(best, cur);", java: "cur = Math.max(a[i], cur+a[i]);", python: "cur = max(x, cur+x); best = max(best, cur)"
    },
    {
      id: "n_queens", name: "N-Queens Backtracking", category: "Backtracking",
      best: "O(N!)", avg: "O(N!)", worst: "O(N!)", space: "O(N)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Places N non-attacking queens on an NxN chessboard via row-by-row pruning.",
      realLife: "Constraint solvers, VLSI placement, automated exam timetabling.",
      pseudocode: ["if safe(r,c): place; solve(r+1); undo"],
      cpp: "if (!col[c] && !d1[r-c+n] && !d2[r+c]) ...", java: "if (isSafe(r, c)) solve(r + 1);", python: "if c not in cols: ..."
    },
    {
      id: "sieve", name: "Sieve of Eratosthenes", category: "Number Theory & Math",
      best: "O(n log log n)", avg: "O(n log log n)", worst: "O(n log log n)", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "dp",
      summary: "Efficiently enumerates all prime numbers up to n by crossing out multiples from p^2.",
      realLife: "RSA cryptography primes, hash table sizing.",
      pseudocode: ["for p=2..sqrt(n): if prime[p], mark multiples from p*p"],
      cpp: "for (int m=p*p; m<=n; m+=p) prime[m]=false;", java: "for (int m=p*p; m<=n; m+=p) prime[m]=false;", python: "for m in range(p*p, n+1, p): prime[m]=False"
    }
  ]);
})(window.StrucMorph);
