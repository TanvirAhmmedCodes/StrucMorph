/* Encyclopedia: Extended Data Structures, Searching, Graphs, Trees, DP, Backtracking & Math */
(function (SM) {
  SM.data.catalog = SM.data.catalog.concat([
    {
      id: "circular_queue", name: "Circular Queue", category: "Linear Structures", level: "Beginner",
      best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "Fixed-capacity ring buffer wrapping head and tail indices modulo N to eliminate wasted front space.",
      realLife: "OS CPU round-robin scheduling, network packet buffers, audio streaming ring buffers.",
      mistakes: "Confusing full vs empty state when head == tail (reserve one slot or track count).",
      pseudocode: ["ENQUEUE(Q, x): if count == N error; Q[tail] = x; tail = (tail + 1) mod N; count++", "DEQUEUE(Q): if count == 0 error; x = Q[head]; head = (head + 1) mod N; count--"],
      cpp: "tail = (tail + 1) % cap;\ncount++;", java: "tail = (tail + 1) % cap;\ncount++;", python: "tail = (tail + 1) % cap\ncount += 1"
    },
    {
      id: "fenwick_tree", name: "Fenwick Tree (BIT)", category: "Trees & Heaps", level: "Intermediate",
      best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: null,
      summary: "Compact 1-indexed array structure using lowest set bit (i & -i) for fast prefix sums and point updates.",
      realLife: "Live leaderboard ranking, inversion counting, cumulative frequency tables.",
      mistakes: "Using 0-based indexing without offsetting by +1 (infinite loop on i += i & -i when i = 0).",
      pseudocode: ["UPDATE(i, d): while i <= n: bit[i] += d; i += i & -i", "QUERY(i): s = 0; while i > 0: s += bit[i]; i -= i & -i; return s"],
      cpp: "for (; i <= n; i += i & -i) bit[i] += d;", java: "for (; i <= n; i += i & -i) bit[i] += d;", python: "while i <= n:\n    bit[i] += d\n    i += i & -i"
    },
    {
      id: "graph_repr", name: "Adjacency List vs Matrix", category: "Graph Algorithms", level: "Beginner",
      best: "O(1) edge*", avg: "O(V + E) BFS", worst: "O(V^2) space*", space: "O(V+E) / O(V^2)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Two core graph layouts: lists excel for sparse real-world graphs; matrices give O(1) edge checks for dense graphs.",
      realLife: "Road maps and social graphs (lists); dense airline/distance tables (matrices).",
      mistakes: "Using an adjacency matrix for V = 100,000 nodes (requires ~10 GB RAM for 32-bit ints).",
      pseudocode: ["LIST: for each neighbor v of adj[u]: process(u, v)", "MATRIX: for v = 0..V-1: if M[u][v] != INF: process(u, v)"],
      cpp: "vector<vector<pair<int,int>>> adj(V);", java: "List<List<int[]>> adj = new ArrayList<>();", python: "adj = [[] for _ in range(V)]"
    },
    {
      id: "bucket_sort", name: "Bucket Sort", category: "Sorting", level: "Intermediate",
      best: "O(n + k)", avg: "O(n + k)", worst: "O(n^2)", space: "O(n + k)", stable: "Yes", inPlace: "No", targetView: "sorting",
      summary: "Distributes uniformly spread values into k buckets, sorts each bucket individually, then concatenates them.",
      realLife: "Sorting floating-point probabilities in [0, 1), histogram binning, external sort pre-passes.",
      mistakes: "Using Bucket Sort on heavily skewed data where one bucket captures almost all elements.",
      pseudocode: ["for x in A: put x into bucket[floor(k * x)]", "for each bucket B: insertionSort(B)", "concatenate all buckets"],
      cpp: "for (double x : a) buckets[(int)(k * x)].push_back(x);", java: "buckets[(int)(k * x)].add(x);", python: "buckets[int(k * x)].append(x)"
    },
    {
      id: "timsort", name: "TimSort", category: "Sorting", level: "Advanced",
      best: "O(n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: "Yes", inPlace: "No", targetView: "sorting",
      summary: "Adaptive hybrid of Insertion Sort and Merge Sort that detects natural runs and powers Python and Java object sorting.",
      realLife: "Python list.sort() / sorted(), Java Arrays.sort(Object[]), Android standard library.",
      mistakes: "Assuming Quick Sort always beats Merge hybrids on real-world partially ordered data.",
      pseudocode: ["detect natural ascending/descending runs", "extend short runs to minRun via Insertion Sort", "merge runs using invariant stack + galloping"],
      cpp: "// Hybrid Insertion + balanced natural Merge", java: "Arrays.sort(objArray); // Uses TimSort", python: "data.sort()  # Built-in TimSort"
    },
    {
      id: "jump_search", name: "Jump Search", category: "Searching", level: "Beginner",
      best: "O(1)", avg: "O(sqrt(n))", worst: "O(sqrt(n))", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Steps ahead in blocks of sqrt(n) on a sorted array, then performs linear search inside the candidate block.",
      realLife: "Systems where jumping backward is costly compared to stepping forward.",
      mistakes: "Running Jump Search on an unsorted array without sorting first.",
      pseudocode: ["step = floor(sqrt(n)); prev = 0", "while A[min(step, n) - 1] < target: prev = step; step += floor(sqrt(n))", "linear scan from prev to min(step, n)"],
      cpp: "int step = sqrt(n);", java: "int step = (int)Math.sqrt(n);", python: "step = int(len(a) ** 0.5)"
    },
    {
      id: "interpolation_search", name: "Interpolation Search", category: "Searching", level: "Intermediate",
      best: "O(1)", avg: "O(log log n)", worst: "O(n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Estimates probe position proportionally to target value, like opening a dictionary near the letter you want.",
      realLife: "Searching uniformly distributed numeric indexes, phone directories, sorted telemetry.",
      mistakes: "Division by zero when A[hi] == A[lo] in the probe formula.",
      pseudocode: ["pos = lo + floor((target - A[lo]) * (hi - lo) / (A[hi] - A[lo]))"],
      cpp: "int pos = lo + (long long)(t - a[lo]) * (hi - lo) / (a[hi] - a[lo]);", java: "int pos = lo + (t - a[lo]) * (hi - lo) / (a[hi] - a[lo]);", python: "pos = lo + (t - a[lo]) * (hi - lo) // (a[hi] - a[lo])"
    },
    {
      id: "exponential_search", name: "Exponential Search", category: "Searching", level: "Intermediate",
      best: "O(1)", avg: "O(log i)", worst: "O(log n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Doubles search index (1, 2, 4, 8...) to bracket target position i, then runs Binary Search inside [i/2, min(i, n-1)].",
      realLife: "Unbounded/infinite sorted streams and targets located near the beginning of huge arrays.",
      mistakes: "Forgetting to clamp the upper bound to n - 1 before invoking Binary Search.",
      pseudocode: ["i = 1; while i < n and A[i] <= target: i *= 2", "binarySearch(A, i/2, min(i, n-1), target)"],
      cpp: "int i = 1;\nwhile (i < n && a[i] <= t) i *= 2;", java: "int i = 1;\nwhile (i < n && a[i] <= t) i *= 2;", python: "i = 1\nwhile i < len(a) and a[i] <= t: i *= 2"
    },
    {
      id: "ternary_search", name: "Ternary Search", category: "Searching", level: "Intermediate",
      best: "O(1)", avg: "O(log3 n)", worst: "O(log3 n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Splits search range into thirds; primarily used to find the maximum or minimum of unimodal functions.",
      realLife: "Finding optimal parameter peaks in convex optimization and competitive programming.",
      mistakes: "Using Ternary Search instead of Binary Search on plain sorted arrays (more comparisons per step).",
      pseudocode: ["m1 = lo + (hi - lo) / 3; m2 = hi - (hi - lo) / 3", "if f(m1) < f(m2): lo = m1 else: hi = m2"],
      cpp: "double m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;", java: "double m1 = lo + (hi - lo) / 3.0, m2 = hi - (hi - lo) / 3.0;", python: "m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3"
    },
    {
      id: "floyd_warshall", name: "Floyd-Warshall (APSP)", category: "Graph Algorithms", level: "Intermediate",
      best: "O(V^3)", avg: "O(V^3)", worst: "O(V^3)", space: "O(V^2)", stable: "N/A", inPlace: "Yes", targetView: "graphs",
      summary: "Computes shortest paths between every pair of vertices using dynamic programming over intermediate vertex k.",
      realLife: "All-pairs routing tables, transitive closure, negative-cycle checking in small dense graphs.",
      mistakes: "Placing the k loop inside i and j loops instead of as the outermost loop.",
      pseudocode: ["for k = 0..V-1:", "  for i = 0..V-1:", "    for j = 0..V-1:", "      d[i][j] = min(d[i][j], d[i][k] + d[k][j])"],
      cpp: "d[i][j] = min(d[i][j], d[i][k] + d[k][j]);", java: "d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);", python: "d[i][j] = min(d[i][j], d[i][k] + d[k][j])"
    },
    {
      id: "topo_sort", name: "Topological Sort (Kahn's)", category: "Graph Algorithms", level: "Intermediate",
      best: "O(V + E)", avg: "O(V + E)", worst: "O(V + E)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Produces a linear ordering of a DAG such that every directed edge u -> v places u before v.",
      realLife: "Build systems (Make/Bazel), package dependency resolution, task scheduling, spreadsheet formula order.",
      mistakes: "Not checking whether emitted node count < V (which detects a cycle in the graph).",
      pseudocode: ["push all nodes with indegree 0 into queue", "while Q not empty: pop u, append to order, decrement indegree of neighbors"],
      cpp: "if (--indeg[v] == 0) q.push(v);", java: "if (--indeg[v] == 0) q.offer(v);", python: "indeg[v] -= 1\nif indeg[v] == 0: q.append(v)"
    },
    {
      id: "tarjan_scc", name: "Strongly Connected Components", category: "Graph Algorithms", level: "Advanced",
      best: "O(V + E)", avg: "O(V + E)", worst: "O(V + E)", space: "O(V)", stable: "N/A", inPlace: "No", targetView: "graphs",
      summary: "Tarjan's and Kosaraju's algorithms partition directed graphs into maximal mutually reachable subgraphs.",
      realLife: "Compiler call-graph optimization, deadlock detection, 2-SAT solvers, social cluster analysis.",
      mistakes: "Forgetting to check whether a neighbor is currently on the recursion stack during Tarjan low-link updates.",
      pseudocode: ["disc[u] = low[u] = ++timer; push u onto stack", "for v in adj[u]: recurse or update low[u]", "if low[u] == disc[u]: pop SCC until u"],
      cpp: "low[u] = min(low[u], disc[v]); // if onStack[v]", java: "low[u] = Math.min(low[u], disc[v]);", python: "low[u] = min(low[u], disc[v])"
    },
    {
      id: "lca", name: "Lowest Common Ancestor (LCA)", category: "Trees & Heaps", level: "Advanced",
      best: "O(1)*", avg: "O(log n)", worst: "O(log n)", space: "O(n log n)", stable: "N/A", inPlace: "No", targetView: "structures",
      summary: "Finds the deepest node shared as an ancestor of two nodes using binary lifting jump tables.",
      realLife: "Git merge-base computation, DOM event bubbling paths, tree distance queries.",
      mistakes: "Lifting both nodes without first equalizing their depths.",
      pseudocode: ["lift deeper node up by depth diff using powers of 2", "if u == v return u", "for k = LOG downto 0: if up[u][k] != up[v][k]: u = up[u][k], v = up[v][k]"],
      cpp: "up[u][k] = up[up[u][k-1]][k-1];", java: "up[u][k] = up[up[u][k-1]][k-1];", python: "up[u][k] = up[up[u][k-1]][k-1]"
    },
    {
      id: "lis", name: "Longest Increasing Subsequence", category: "Dynamic Programming", level: "Intermediate",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n^2) DP", space: "O(n)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Finds the longest strictly increasing subsequence; O(n^2) DP or O(n log n) patience-sorting with binary search.",
      realLife: "Version diffing, stock trend analysis, bioinformatics alignment.",
      mistakes: "Using upper_bound instead of lower_bound when strict increase is required.",
      pseudocode: ["tails = []", "for x in A: pos = lower_bound(tails, x); replace tails[pos] = x or append"],
      cpp: "auto it = lower_bound(tails.begin(), tails.end(), x);", java: "int pos = Collections.binarySearch(tails, x);", python: "pos = bisect_left(tails, x)"
    },
    {
      id: "coin_change", name: "Coin Change (Min Coins)", category: "Dynamic Programming", level: "Beginner",
      best: "O(n * A)", avg: "O(n * A)", worst: "O(n * A)", space: "O(A)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Determines minimum number of coins required to sum to target amount A when greedy choice fails.",
      realLife: "Currency dispensing machines, vending change logic, resource bundling.",
      mistakes: "Assuming greedy largest-coin-first always succeeds (fails for coins [1, 3, 4], target 6).",
      pseudocode: ["dp[0] = 0; dp[1..A] = INF", "for amt = 1..A: for c in coins: if c <= amt: dp[amt] = min(dp[amt], dp[amt - c] + 1)"],
      cpp: "dp[amt] = min(dp[amt], dp[amt - c] + 1);", java: "dp[amt] = Math.min(dp[amt], dp[amt - c] + 1);", python: "dp[amt] = min(dp[amt], dp[amt - c] + 1)"
    },
    {
      id: "mcm", name: "Matrix Chain Multiplication", category: "Dynamic Programming", level: "Advanced",
      best: "O(n^3)", avg: "O(n^3)", worst: "O(n^3)", space: "O(n^2)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Finds optimal parenthesization of matrix products to minimize scalar multiplications via interval DP.",
      realLife: "Linear algebra compiler optimizers, graphics shader pipelines, query join ordering.",
      mistakes: "Iterating i and j sequentially instead of by increasing chain length len = 2..n.",
      pseudocode: ["for len = 2..n: for i = 1..n-len+1: j = i+len-1", "  dp[i][j] = min over k in [i..j-1] of dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]"],
      cpp: "cost = dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j];", java: "cost = dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j];", python: "cost = dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]"
    },
    {
      id: "edit_distance", name: "Edit Distance (Levenshtein)", category: "Dynamic Programming", level: "Intermediate",
      best: "O(n * m)", avg: "O(n * m)", worst: "O(n * m)", space: "O(min(n,m))*", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Measures minimum insertions, deletions, and substitutions to transform one string into another.",
      realLife: "Spell checkers, DNA sequence alignment, fuzzy search, IDE typo suggestions.",
      mistakes: "Misinitializing base row/column (must be 0..m and 0..n, not all zeros).",
      pseudocode: ["if s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1]", "else: dp[i][j] = 1 + min(ins, del, sub)"],
      cpp: "dp[i][j] = 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});", java: "dp[i][j] = 1 + Math.min(dp[i-1][j], Math.min(dp[i][j-1], dp[i-1][j-1]));", python: "dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])"
    },
    {
      id: "huffman", name: "Huffman Coding", category: "Greedy Algorithms", level: "Intermediate",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: "dp",
      summary: "Builds an optimal prefix-free binary tree from character frequencies using a min-heap.",
      realLife: "ZIP/DEFLATE compression, JPEG entropy coding, MP3 audio encoding.",
      mistakes: "Forgetting that a single-character input needs a 1-bit code instead of an empty string.",
      pseudocode: ["push all (freq, char) into min-heap", "while heap.size > 1: pop a, b; push (a.freq + b.freq, node(a, b))"],
      cpp: "pq.push(new Node(a->f + b->f, a, b));", java: "pq.offer(new Node(a.f + b.f, a, b));", python: "heapq.heappush(pq, (fa + fb, node))"
    },
    {
      id: "strassen", name: "Strassen's Matrix Multiplication", category: "Divide & Conquer", level: "Advanced",
      best: "O(n^2.807)", avg: "O(n^2.807)", worst: "O(n^2.807)", space: "O(n^2)", stable: "N/A", inPlace: "No", targetView: "recurrence",
      summary: "Reduces recursive 2x2 block matrix multiplications from 8 down to 7, improving over naive O(n^3).",
      realLife: "Large-scale scientific linear algebra libraries (hybrid threshold with standard multiply).",
      mistakes: "Using Strassen down to n=1 where constant overhead makes it slower than naive triple loops.",
      pseudocode: ["compute 7 products M1..M7 of submatrix sums/differences", "combine M1..M7 into quadrants C11..C22"],
      cpp: "// T(n) = 7T(n/2) + O(n^2) => O(n^log2(7))", java: "// Switch to standard multiply below threshold", python: "# 7 recursive multiplies instead of 8"
    },
    {
      id: "sudoku", name: "Sudoku Solver (Backtracking)", category: "Backtracking", level: "Intermediate",
      best: "O(1)", avg: "O(9^k)", worst: "O(9^m)", space: "O(m)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Places digits 1-9 into empty cells while pruning invalid rows, columns, and 3x3 subgrids recursively.",
      realLife: "Constraint satisfaction engines, timetabling, combinatorial puzzle solvers.",
      mistakes: "Forgetting to reset board[r][c] = 0 when backtracking after a dead end.",
      pseudocode: ["find empty cell (r, c); if none return true", "for d = 1..9: if valid(r, c, d): set, recurse, undo on fail"],
      cpp: "if (solve()) return true;\nboard[r][c] = 0;", java: "if (solve()) return true;\nboard[r][c] = 0;", python: "if solve(): return True\nboard[r][c] = 0"
    },
    {
      id: "z_algo", name: "Z Algorithm", category: "String Algorithms", level: "Intermediate",
      best: "O(n + m)", avg: "O(n + m)", worst: "O(n + m)", space: "O(n + m)", stable: "N/A", inPlace: "No", targetView: "strings",
      summary: "Computes Z[i], the longest substring starting at i matching the prefix of S, in linear time using a [l, r] Z-box.",
      realLife: "Exact pattern matching (search P + '$' + T), genome motif discovery, duplicate prefix detection.",
      mistakes: "Using a separator character that already appears inside the pattern or text.",
      pseudocode: ["if i <= r: z[i] = min(r - i + 1, z[i - l])", "while s[z[i]] == s[i + z[i]]: z[i]++", "if i + z[i] - 1 > r: l = i; r = i + z[i] - 1"],
      cpp: "if (i <= r) z[i] = min(r - i + 1, z[i - l]);", java: "if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);", python: "if i <= r: z[i] = min(r - i + 1, z[i - l])"
    },
    {
      id: "bit_manip", name: "Bit Manipulation Essentials", category: "Math & Bits", level: "Beginner",
      best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: null,
      summary: "Fast low-level masks for toggling, clearing lowest set bits, XOR deduplication, and power-of-two checks.",
      realLife: "Permissions bitmasks, networking subnet masks, compression, Bloom filters, bitmask DP.",
      mistakes: "Using 1 << 32 on 32-bit signed integers (undefined behavior in C++).",
      pseudocode: ["isPowerOfTwo(n): n > 0 and (n & (n - 1)) == 0", "clearLowestBit(n): n = n & (n - 1)", "lowestSetBit(n): n & -n"],
      cpp: "bool p2 = n > 0 && (n & (n - 1)) == 0;", java: "boolean p2 = n > 0 && (n & (n - 1)) == 0;", python: "p2 = n > 0 and (n & (n - 1)) == 0"
    },
    {
      id: "euclid_gcd", name: "Euclidean GCD & Fast Pow", category: "Math & Bits", level: "Beginner",
      best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: null,
      summary: "Computes greatest common divisor via repeated modulo and modular exponentiation via binary squaring.",
      realLife: "RSA cryptography, rational arithmetic simplification, modular inverses.",
      mistakes: "Overflowing base * base before taking modulo during fast exponentiation.",
      pseudocode: ["GCD(a, b): while b != 0: (a, b) = (b, a mod b); return a", "POW(a, b, m): square a and multiply into res when b is odd"],
      cpp: "while (b) { a %= b; swap(a, b); }", java: "while (b != 0) { long t = a % b; a = b; b = t; }", python: "while b:\n    a, b = b, a % b"
    },
    {
      id: "convex_hull", name: "Convex Hull (Andrew's Chain)", category: "Computational Geometry", level: "Advanced",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: "Yes", inPlace: "No", targetView: null,
      summary: "Finds the smallest convex polygon enclosing a set of 2D points by building lower and upper monotonic hulls.",
      realLife: "Collision detection, GIS boundary mapping, robotics path planning, image processing.",
      mistakes: "Integer overflow in the 2D cross product (use 64-bit integers).",
      pseudocode: ["sort points by (x, y)", "build lower and upper hulls popping non-left turns via cross product"],
      cpp: "long long cross = (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x);", java: "long cross = (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x);", python: "cross = (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])"
    }
  ]);
})(window.StrucMorph);
