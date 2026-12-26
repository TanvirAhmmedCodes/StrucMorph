/* Encyclopedia: Linear Structures, Trees, Heaps & Hashing */
(function (SM) {
  SM.data.catalog = SM.data.catalog.concat([
    {
      id: "array", name: "Dynamic Array", category: "Linear Structures",
      best: "O(1) access", avg: "O(1) push*", worst: "O(n) insert", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "Contiguous memory buffer allowing instant index lookup. Doubles capacity geometrically for amortized O(1) push.",
      realLife: "Pixel buffers, audio samples, JS Array, C++ std::vector, Java ArrayList.",
      pseudocode: ["ACCESS(A, i): return base + i * sizeof(T)", "PUSH(A, x): if size == cap, double buffer; A[size++] = x"],
      cpp: "vector<int> a;\na.push_back(42);", java: "ArrayList<Integer> a = new ArrayList<>();\na.add(42);", python: "a = []\na.append(42)"
    },
    {
      id: "linked_list", name: "Doubly Linked List", category: "Linear Structures",
      best: "O(1) head/tail", avg: "O(n) search", worst: "O(n) search", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "Node chain with prev and next pointers enabling O(1) insertion and removal once a node reference is held.",
      realLife: "Browser back/forward history, music playlists, OS ready queues, LRU cache internals.",
      pseudocode: ["INSERT-TAIL(L, x): link tail.next = node, node.prev = tail, tail = node"],
      cpp: "struct Node { int val; Node *prev, *next; };", java: "LinkedList<Integer> l = new LinkedList<>();", python: "from collections import deque"
    },
    {
      id: "stack", name: "Stack (LIFO)", category: "Linear Structures",
      best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "Last-In, First-Out structure supporting push, pop, and peek strictly from the top end.",
      realLife: "Function call stack, Ctrl+Z undo history, bracket matching, expression evaluation.",
      pseudocode: ["PUSH(S, x): S[++top] = x", "POP(S): if top < 0 error; return S[top--]"],
      cpp: "stack<int> s; s.push(10); s.pop();", java: "Deque<Integer> s = new ArrayDeque<>(); s.push(10);", python: "s = []; s.append(10); s.pop()"
    },
    {
      id: "queue", name: "Queue & Deque (FIFO)", category: "Linear Structures",
      best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "First-In, First-Out queue. Circular deques allow O(1) push and pop at both ends.",
      realLife: "CPU task scheduling, BFS traversal, print spoolers, sliding-window maximum.",
      pseudocode: ["ENQUEUE(Q, x): Q[tail] = x; tail = (tail + 1) mod N", "DEQUEUE(Q): x = Q[head]; head = (head + 1) mod N"],
      cpp: "queue<int> q; q.push(1); q.pop();", java: "Queue<Integer> q = new ArrayDeque<>(); q.offer(1);", python: "from collections import deque\nq = deque(); q.append(1)"
    },
    {
      id: "skip_list", name: "Skip List", category: "Linear Structures",
      best: "O(1)", avg: "O(log n)", worst: "O(n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: null,
      summary: "Probabilistic layered linked list achieving O(log n) search using randomized express lanes instead of rotations.",
      realLife: "Redis Sorted Sets, LevelDB and RocksDB memtables, lock-free concurrent maps.",
      pseudocode: ["for lvl = maxLevel downto 0:", "  while x.next[lvl].key < key: x = x.next[lvl]"],
      cpp: "// Layered forward pointers with p=0.5 promotion", java: "new ConcurrentSkipListMap<>()", python: "# Probabilistic express lanes"
    },
    {
      id: "bst", name: "Binary Search Tree (BST)", category: "Trees & Heaps",
      best: "O(log n)", avg: "O(log n)", worst: "O(n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: "structures",
      summary: "Ordered binary tree maintaining left < parent < right. Inorder traversal outputs keys sorted.",
      realLife: "Dynamic symbol tables, ordered sets, range lookups.",
      pseudocode: ["INSERT(n, k): if !n return Node(k); if k < n.k insert left else right"],
      cpp: "if (k < n->k) n->l = ins(n->l, k);", java: "TreeSet<Integer> s = new TreeSet<>();", python: "# Branch left or right recursively"
    },
    {
      id: "avl", name: "AVL Self-Balancing Tree", category: "Trees & Heaps",
      best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: "structures",
      summary: "Enforces |height(left) - height(right)| <= 1 at every node using LL, RR, LR, and RL rotations.",
      realLife: "Read-heavy database indexes needing strict worst-case O(log n) latency.",
      pseudocode: ["bf = h(left) - h(right)", "if |bf| > 1: perform single or double rotation"],
      cpp: "int bf = height(n->l) - height(n->r);", java: "// Rotate LL/RR/LR/RL after insert", python: "bf = height(n.l) - height(n.r)"
    },
    {
      id: "rbt", name: "Red-Black Tree", category: "Trees & Heaps",
      best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: null,
      summary: "Balanced BST with node coloring guaranteeing no root-to-leaf path is more than twice another. Fewer rotations on writes.",
      realLife: "Linux CFS scheduler, C++ std::map, Java TreeMap.",
      pseudocode: ["recolor when uncle is red; rotate & recolor when uncle is black"],
      cpp: "std::map<int, int> m;", java: "TreeMap<Integer, Integer> m = new TreeMap<>();", python: "# Balanced color invariant"
    },
    {
      id: "heap", name: "Binary Max/Min Heap", category: "Trees & Heaps",
      best: "O(1) peek", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "No", inPlace: "Yes", targetView: "structures",
      summary: "Complete binary tree stored densely in an array supporting fast priority queue operations.",
      realLife: "Dijkstra shortest path, OS priority queues, Huffman coding, Heap Sort.",
      pseudocode: ["SIFT-DOWN(i): swap with largest child until heap property holds"],
      cpp: "priority_queue<int> pq;", java: "PriorityQueue<Integer> pq = new PriorityQueue<>();", python: "import heapq"
    },
    {
      id: "trie", name: "Trie (Prefix Tree)", category: "Trees & Heaps",
      best: "O(L)", avg: "O(L)", worst: "O(L)", space: "O(N * |Sigma|)", stable: "N/A", inPlace: "No", targetView: "structures",
      summary: "Character-by-character prefix tree sharing common string prefixes across dictionary words.",
      realLife: "Search autocomplete, spell checkers, IP longest-prefix routing.",
      pseudocode: ["for ch in word: cur = cur.child[ch] ??= new Node(); cur.end = true"],
      cpp: "struct Node { Node* ch[26]; bool end; };", java: "Node[] ch = new Node[26];", python: "cur = cur.setdefault(ch, {})"
    },
    {
      id: "btree", name: "B-Tree & B+ Tree", category: "Trees & Heaps",
      best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: null,
      summary: "High-branching disk-friendly search tree. B+ Trees link all leaf blocks for fast sequential range scans.",
      realLife: "PostgreSQL, MySQL InnoDB, SQLite, NTFS, ext4, APFS.",
      pseudocode: ["search keys within disk page node, descend to child pointer"],
      cpp: "// Minimizes SSD/HDD page reads", java: "// Core structure of relational DB indexes", python: "# Linked leaves for fast range scans"
    },
    {
      id: "segment_tree", name: "Segment Tree & Fenwick Tree", category: "Trees & Heaps",
      best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(n)", stable: "N/A", inPlace: "No", targetView: null,
      summary: "Answers arbitrary interval sum/min/max queries and point/range updates in logarithmic time.",
      realLife: "Live financial analytics, gaming leaderboards, GIS range aggregates.",
      pseudocode: ["for (; i <= n; i += i & -i) bit[i] += delta;"],
      cpp: "for (; i <= n; i += i & -i) bit[i] += d;", java: "for (; i <= n; i += i & -i) bit[i] += d;", python: "while i <= n: bit[i] += d; i += i & -i"
    },
    {
      id: "dsu", name: "Disjoint Set Union (Union-Find)", category: "Trees & Heaps",
      best: "O(1)", avg: "O(alpha(n))", worst: "O(alpha(n))", space: "O(n)", stable: "N/A", inPlace: "Yes", targetView: "structures",
      summary: "Maintains connected components using Path Compression and Union by Rank.",
      realLife: "Kruskal MST cycle detection, friend circles, image region labeling.",
      pseudocode: ["FIND(x): return p[x] == x ? x : p[x] = FIND(p[x])"],
      cpp: "int find(int x){ return p[x]==x?x:p[x]=find(p[x]); }", java: "int find(int x){ return p[x]==x?x:(p[x]=find(p[x])); }", python: "def find(x): return x if p[x]==x else find(p[x])"
    },
    {
      id: "hash_table", name: "Hash Table", category: "Hashing & Probabilistic",
      best: "O(1)", avg: "O(1)", worst: "O(n)", space: "O(n)", stable: "No", inPlace: "No", targetView: "structures",
      summary: "Maps keys to array buckets using hash functions, resolving collisions via chaining or probing.",
      realLife: "Dictionaries, DNS caches, database hash joins, compiler symbol tables.",
      pseudocode: ["idx = hash(k) mod m; insert/find in bucket[idx]"],
      cpp: "unordered_map<string, int> mp;", java: "HashMap<String, Integer> mp = new HashMap<>();", python: "mp = {}"
    },
    {
      id: "lru_cache", name: "LRU Cache", category: "Hashing & Probabilistic",
      best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(cap)", stable: "N/A", inPlace: "No", targetView: "structures",
      summary: "Pairs a Hash Map with a Doubly Linked List for O(1) lookup, update, and least-recently-used eviction.",
      realLife: "CPU caches, CDN edge nodes, web browser cache, DB buffer pools.",
      pseudocode: ["GET(k): move node to MRU head", "PUT(k,v): insert at head; evict LRU tail if full"],
      cpp: "// unordered_map + std::list", java: "new LinkedHashMap<>(cap, 0.75f, true)", python: "from collections import OrderedDict"
    },
    {
      id: "bloom_filter", name: "Bloom Filter", category: "Hashing & Probabilistic",
      best: "O(k)", avg: "O(k)", worst: "O(k)", space: "O(m bits)", stable: "N/A", inPlace: "No", targetView: null,
      summary: "Bitset structure with k hashes allowing instant membership tests with zero false negatives.",
      realLife: "Chrome Safe Browsing, Cassandra/RocksDB SSTable guards.",
      pseudocode: ["ADD(x): set bits[h_i(x) mod m] = 1 for i=1..k"],
      cpp: "// k hash functions over compact bitset", java: "// Zero false negatives, tunable FPP", python: "# Probabilistic membership guard"
    }
  ]);
})(window.StrucMorph);
