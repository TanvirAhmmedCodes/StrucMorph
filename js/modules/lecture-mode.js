/* Interactive Classroom Dry-Run Walkthroughs (Analogy -> Step Board + Pseudocode -> Complexity -> Pros/Cons) */
(function (SM) {
  var LESSONS = {
    insertion: {
      title: "Insertion Sort",
      analogy: "Arranging banknotes (5, 50, 10, 20 Tk) or playing cards in your hand: pick the next unsorted card (key), slide larger cards on the left one slot right, and drop key into the open gap.",
      targetView: "sorting",
      targetAlg: "insertion",
      targetArr: "23, 1, 10, 5, 2",
      pseudo: [
        "for j = 2 to A.length:",
        "  key = A[j]",
        "  i = j - 1",
        "  while i > 0 and A[i] > key:",
        "    A[i + 1] = A[i]",
        "    i = i - 1",
        "  A[i + 1] = key"
      ],
      steps: [
        { label: "Initial Array (1-indexed)", key: "-", sortedEnd: 1, arr: [23, 1, 10, 5, 2], hi: [], line: 0, note: "Start with A[1] = 23 considered already sorted. Unsorted region is A[2..5]." },
        { label: "Step 1: key = 1 (j = 2)", key: "1", sortedEnd: 2, arr: [1, 23, 10, 5, 2], hi: [0, 1], line: 6, note: "23 > 1, so 23 shifts right to index 2. key = 1 drops into index 1." },
        { label: "Step 2: key = 10 (j = 3)", key: "10", sortedEnd: 3, arr: [1, 10, 23, 5, 2], hi: [1, 2], line: 6, note: "23 > 10 so shift 23 right. 1 <= 10 so stop and insert 10 at index 2." },
        { label: "Step 3: key = 5 (j = 4)", key: "5", sortedEnd: 4, arr: [1, 5, 10, 23, 2], hi: [1, 2, 3], line: 6, note: "Shift 23 right, then shift 10 right. Insert key = 5 at index 2." },
        { label: "Step 4: key = 2 (j = 5)", key: "2", sortedEnd: 5, arr: [1, 2, 5, 10, 23], hi: [1, 2, 3, 4], line: 6, note: "Shift 23, 10, and 5 right one by one. Insert key = 2 at index 2. Fully sorted!" }
      ],
      complexity: { best: "O(n) - already sorted", avg: "O(n^2)", worst: "O(n^2) - reverse sorted", space: "O(1) - in-place" },
      pros: ["Stable sorting algorithm (preserves equal key order).", "Very fast for small arrays and nearly sorted data.", "In-place: needs only O(1) extra memory."],
      cons: ["Inefficient O(n^2) growth for large random arrays.", "Slower than Merge Sort, Quick Sort, and Heap Sort at scale."]
    },
    merge: {
      title: "Merge Sort (Divide & Conquer)",
      analogy: "Two already-sorted exam mark sheets on a desk: compare only the top number of Left and Right stacks, pick the smaller one into the final sheet, and repeat using sentinel infinity so neither stack runs out unguarded.",
      targetView: "sorting",
      targetAlg: "merge",
      targetArr: "6, 18, 56, 62, 1, 9, 15, 43",
      pseudo: [
        "MergeSort(A, p, r):",
        "  if p < r:",
        "    q = floor((p + r) / 2)",
        "    MergeSort(A, p, q)",
        "    MergeSort(A, q + 1, r)",
        "    Merge(A, p, q, r)  // L[n1+1] = INF, R[n2+1] = INF"
      ],
      steps: [
        { label: "Split into Sorted Halves", key: "L | R", sortedEnd: 0, arr: [6, 18, 56, 62, 1, 9, 15, 43], hi: [0, 4], line: 2, note: "Left half [6, 18, 56, 62] and Right half [1, 9, 15, 43] are already sorted." },
        { label: "Pick 1 (1 < 6)", key: "1", sortedEnd: 1, arr: [1, 6, 18, 56, 62, 9, 15, 43], hi: [0], line: 5, note: "Compare front of L (6) vs front of R (1). Copy 1 to output[0], advance j." },
        { label: "Pick 6 (6 < 9)", key: "6", sortedEnd: 2, arr: [1, 6, 18, 56, 62, 9, 15, 43], hi: [1], line: 5, note: "Compare 6 vs 9. Copy 6 to output[1], advance i." },
        { label: "Pick 9 & 15", key: "9, 15", sortedEnd: 4, arr: [1, 6, 9, 15, 18, 56, 62, 43], hi: [2, 3], line: 5, note: "9 < 18 and 15 < 18, so both come from Right half." },
        { label: "Pick 18, 43, then Sentinels Finish 56, 62", key: "INF", sortedEnd: 8, arr: [1, 6, 9, 15, 18, 43, 56, 62], hi: [4, 5, 6, 7], line: 5, note: "Right half hits sentinel INF, so remaining Left values 56 and 62 drop straight in." }
      ],
      complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n) guaranteed", space: "O(n) auxiliary buffer" },
      pros: ["Guaranteed O(n log n) time even in worst case.", "Stable sort; ideal for linked lists and external disk sorting.", "Predictable performance (no bad pivot risk)."],
      cons: ["Requires O(n) extra memory for L and R merge buffers.", "Slightly slower constant factor than in-place Quick Sort on small arrays."]
    },
    quick: {
      title: "Quick Sort (Lomuto Partition)",
      analogy: "Sorting books around a single divider book (pivot): scan left to right; every book <= pivot moves left of boundary i, every book > pivot stays in the middle, and finally drop the pivot between the two groups.",
      targetView: "sorting",
      targetAlg: "quick",
      targetArr: "2, 5, 8, 3, 9, 4, 1, 7, 10, 6",
      pseudo: [
        "PARTITION(A, p, r):",
        "  x = A[r]          // pivot",
        "  i = p - 1",
        "  for j = p to r - 1:",
        "    if A[j] <= x:",
        "      i = i + 1; swap(A[i], A[j])",
        "  swap(A[i + 1], A[r])",
        "  return i + 1"
      ],
      steps: [
        { label: "Initial (pivot x = 6)", key: "x=6", sortedEnd: 0, arr: [2, 5, 8, 3, 9, 4, 1, 7, 10, 6], hi: [9], line: 1, note: "4 regions: A[p..i] <= pivot, A[i+1..j-1] > pivot, A[j..r-1] unknown, A[r] = pivot." },
        { label: "j scans 2, 5 (both <= 6)", key: "i=1", sortedEnd: 0, arr: [2, 5, 8, 3, 9, 4, 1, 7, 10, 6], hi: [0, 1], line: 4, note: "2 <= 6 and 5 <= 6 expand the left region immediately." },
        { label: "j=3 (3 <= 6): swap with 8", key: "swap", sortedEnd: 0, arr: [2, 5, 3, 8, 9, 4, 1, 7, 10, 6], hi: [2, 3], line: 5, note: "8 was > 6; when 3 <= 6 appears, i advances and swaps A[i] (8) with A[j] (3)." },
        { label: "j=5 (4 <= 6) & j=6 (1 <= 6)", key: "swap", sortedEnd: 0, arr: [2, 5, 3, 4, 1, 8, 9, 7, 10, 6], hi: [3, 4], line: 5, note: "4 and 1 swap into the <= 6 zone. 7 and 10 stay in the > 6 zone." },
        { label: "Final Swap: A[i+1] <-> A[r]", key: "q=5", sortedEnd: 0, arr: [2, 5, 3, 4, 1, 6, 9, 7, 10, 8], hi: [5], line: 6, note: "Pivot 6 lands at index 5 (1-indexed pos 6). Left <= 6, Right > 6. Recurse on both!" }
      ],
      complexity: { best: "O(n log n) - balanced n/2", avg: "O(n log n) - even 9:1 split!", worst: "O(n^2) - already sorted", space: "O(log n) recursion stack" },
      pros: ["In-place partitioning with excellent CPU cache locality.", "Fastest general-purpose comparison sort in practice.", "Even a 1/10 : 9/10 split still yields O(n log n)!"],
      cons: ["Not stable.", "Last-element pivot hits O(n^2) on already sorted or reverse-sorted arrays (use Randomized pivot)."]
    },
    heap: {
      title: "Heap Sort & Priority Queue",
      analogy: "Tournament bracket stored in a flat 1-indexed array with zero holes: root A[1] is always the champion (max). For any node i, Left = 2i, Right = 2i+1, Parent = floor(i/2).",
      targetView: "sorting",
      targetAlg: "heap",
      targetArr: "4, 1, 3, 2, 16, 9, 10, 14, 8, 7",
      pseudo: [
        "BuildMaxHeap(A):           // O(n) tighter bound!",
        "  for i = floor(n/2) downto 1:",
        "    MaxHeapify(A, i)       // O(log n)",
        "HeapSort(A):",
        "  BuildMaxHeap(A)",
        "  for i = n downto 2:",
        "    swap(A[1], A[i]); heapSize--",
        "    MaxHeapify(A, 1)"
      ],
      steps: [
        { label: "Raw Input Array (1..10)", key: "n=10", sortedEnd: 0, arr: [4, 1, 3, 2, 16, 9, 10, 14, 8, 7], hi: [0, 1, 2, 3, 4], line: 1, note: "Indices 6..10 are leaves (already valid heaps). Run MaxHeapify only on i = 5 downto 1." },
        { label: "After BuildMaxHeap(A)", key: "max=16", sortedEnd: 0, arr: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1], hi: [0], line: 4, note: "Every parent >= both children! Root A[1] = 16 is guaranteed maximum." },
        { label: "i = 10: swap(16, 1), heapSize=9", key: "16", sortedEnd: 1, arr: [14, 8, 10, 4, 7, 9, 3, 2, 1, 16], hi: [9], line: 6, note: "16 locks at the end. MaxHeapify(A, 1) floats 1 down and brings 14 to the root." },
        { label: "i = 9: swap(14, 1), heapSize=8", key: "14", sortedEnd: 2, arr: [10, 8, 9, 4, 7, 1, 3, 2, 14, 16], hi: [8, 9], line: 6, note: "14 locks beside 16. MaxHeapify(A, 1) restores heap with 10 at root." },
        { label: "Repeat until Sorted", key: "Done", sortedEnd: 10, arr: [1, 2, 3, 4, 7, 8, 9, 10, 14, 16], hi: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], line: 7, note: "Combines Merge Sort's O(n log n) worst case with Insertion Sort's O(1) space!" }
      ],
      complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n) guaranteed", space: "O(1) in-place" },
      pros: ["Guaranteed O(n log n) worst case AND O(1) extra space.", "Powers Priority Queues (CPU scheduling, Dijkstra).", "BuildMaxHeap runs in tight O(n) time."],
      cons: ["Not stable.", "Poorer cache locality compared to Quick Sort due to tree jumps (2i, 2i+1)."]
    },
    complexity: {
      title: "Time Complexity & Cost Counting",
      analogy: "Hardware speed changes from laptop to server, so we count abstract RAM steps (c1, c2, c3) as input size n grows toward infinity.",
      targetView: "recurrence",
      targetAlg: null,
      targetArr: null,
      pseudo: [
        "1. sum = 0;                       // c1 * 1        -> O(1)",
        "2. for (i=0; i<10000; i++) c++;   // fixed bound   -> O(1)",
        "3. for (i=0; i<N; i++) c++;       // linear loop   -> O(n)",
        "4. for (i=1; i<N; i*=2) c++;      // doubling i    -> O(log n)",
        "5. for (i=0; i<N; i++)",
        "     for (j=0; j<N; j++) sum++;   // nested loop   -> O(n^2)",
        "6. for (i=0; i<strlen(s); i++)    // strlen trap!  -> O(n^2)"
      ],
      steps: [
        { label: "Cost Table: Single Loop", key: "O(n)", sortedEnd: 0, arr: [1, 10, 100, 1000], hi: [2], line: 2, note: "for(i=0; i<N; i++) checks condition (N+1) times + body N times = (c2+c1)N + c2 = O(N)." },
        { label: "Logarithmic Trap: i *= 2", key: "O(log n)", sortedEnd: 0, arr: [1, 2, 4, 8, 16, 32], hi: [0, 1, 2, 3, 4, 5], line: 3, note: "i doubles each iteration (1, 2, 4, 8...): hits N in log2(N) steps (log2(32) = 5)." },
        { label: "Famous Exam Trap: strlen(s) in Loop", key: "O(n^2)", sortedEnd: 0, arr: [10, 100, 1000, 10000], hi: [3], line: 6, note: "Calling strlen(someString) inside the loop condition rescans the string every iteration -> O(n^2)!" },
        { label: "Order of Growth Ranking", key: "1 << n!", sortedEnd: 0, arr: [1, 3, 10, 33, 100, 1024], hi: [5], line: 5, note: "For n=1000: lg(n)=10, n=1000, n*lg(n)=9970, n^2=10^6, 2^n = 1.1 x 10^301!" }
      ],
      complexity: { best: "Omega (lower bound)", avg: "Theta (tight bound)", worst: "Big-O (upper bound)", space: "Auxiliary RAM used" },
      pros: ["Machine-independent comparison of algorithms.", "Tight Theta bound gives both upper and lower guarantees."],
      cons: ["Asymptotic notation ignores constant factors that matter for very small n.", "Does not capture hardware cache misses directly."]
    },
    recurrence: {
      title: "Recurrences & Master Theorem Gaps",
      analogy: "Think of a recursion tree as an accounting ledger: total work = sum of work at every horizontal level from root down to the leaves.",
      targetView: "recurrence",
      targetAlg: null,
      targetArr: null,
      pseudo: [
        "T(n) = aT(n/b) + f(n)   where a >= 1, b > 1",
        "Compare f(n) against n^(log_b a):",
        "Case 1: f(n) = O(n^(log_b a - e))  => Theta(n^(log_b a))",
        "Case 2: f(n) = Theta(n^(log_b a))  => Theta(n^(log_b a) * lg n)",
        "Case 3: f(n) = Omega(n^(log_b a + e)) & regular => Theta(f(n))",
        "Gap Example: T(n) = 2T(n/2) + n*lg(n) => Master N/A!"
      ],
      steps: [
        { label: "Case 1 Example: 9T(n/3) + n", key: "Theta(n^2)", sortedEnd: 0, arr: [1, 9, 81], hi: [2], line: 2, note: "n^(log_3 9) = n^2. f(n) = n is polynomially smaller (e=1) -> Leaves dominate: Theta(n^2)." },
        { label: "Case 2 Example: 2T(n/2) + n", key: "Theta(n lg n)", sortedEnd: 0, arr: [1, 1, 1, 1], hi: [0, 1, 2, 3], line: 3, note: "Every level sums to cn, and tree height is lg n -> Theta(n lg n)." },
        { label: "Case 3 Example: 3T(n/4) + n*lg(n)", key: "Theta(n lg n)", sortedEnd: 0, arr: [4, 3, 2, 1], hi: [0], line: 4, note: "n^(log_4 3) = n^0.793. f(n) dominates polynomially AND regularity holds (c=3/4 < 1)." },
        { label: "Gap Exception: 2T(n/2) + n*lg(n)", key: "GAP!", sortedEnd: 0, arr: [1, 2, 3], hi: [1], line: 5, note: "f(n)/n = lg n, which is smaller than n^e for ANY e > 0. Falls between Case 2 & 3!" }
      ],
      complexity: { best: "Substitution (guess+induct)", avg: "Recursion Tree ([size|cost])", worst: "Master Theorem (3 cases)", space: "Call stack depth" },
      pros: ["Master Method solves most D&C recurrences in seconds.", "Recursion trees build immediate visual intuition."],
      cons: ["Master Method does NOT apply to T(n-1)+n or polynomial-gap cases.", "Always verify Case 3 regularity condition af(n/b) <= c*f(n)!"]
    },
    greedy: {
      title: "Greedy: Activity Selection",
      analogy: "Booking a single university lecture hall for the maximum number of non-overlapping talks: pick the talk that finishes EARLIEST so the room frees up as soon as possible!",
      targetView: "dp",
      targetAlg: null,
      targetArr: null,
      pseudo: [
        "1. Sort activities by finish time f[i] ascending",
        "2. A = { a_1 }; k = 1",
        "3. for m = 2 to n:",
        "4.   if s[m] >= f[k]:",
        "5.     A = A U { a_m }",
        "6.     k = m",
        "7. return A"
      ],
      steps: [
        { label: "Why Earliest Start FAILS", key: "FAIL", sortedEnd: 0, arr: [0, 14, 1, 4, 5, 7], hi: [0, 1], line: 0, note: "One huge talk [0-14] starts first and blocks ALL shorter talks behind it." },
        { label: "Why Shortest Length FAILS", key: "FAIL", sortedEnd: 0, arr: [1, 5, 4, 6, 5, 9], hi: [2, 3], line: 0, note: "Short talk [4-6] sits across the boundary of two valid talks [1-5] and [5-9], reducing max count." },
        { label: "Optimal: Earliest Finish Time", key: "WIN", sortedEnd: 4, arr: [1, 4, 5, 7, 8, 11, 12, 16], hi: [0, 2, 4, 6], line: 4, note: "On lecture set (11 talks), picking earliest finish yields {a1[1-4], a4[5-7], a8[8-11], a11[12-16]} = 4 talks!" }
      ],
      complexity: { best: "O(n) if pre-sorted", avg: "O(n log n) with sort", worst: "O(n log n)", space: "O(1) extra" },
      pros: ["Greedy choice + optimal substructure proven by exchange argument.", "Single pass O(n) once sorted by finish time."],
      cons: ["Sorting by start time or duration fails on counter-examples.", "Does not handle weighted intervals (needs DP for weighted version)."]
    },
    huffman: {
      title: "Fractional Knapsack & Huffman",
      analogy: "Fractional Knapsack = pouring precious liquids (50$/ml down to 3$/ml) into a 10 ml jar for $124 profit. Huffman = giving frequent letter 'a' a 1-bit code ('0') and rare letter 'f' a 4-bit code ('1100').",
      targetView: "dp",
      targetAlg: null,
      targetArr: null,
      pseudo: [
        "HUFFMAN(C):                        // O(n log n)",
        "  Q = min-priority queue of C by frequency",
        "  for i = 1 to n - 1:",
        "    x = EXTRACT-MIN(Q)",
        "    y = EXTRACT-MIN(Q)",
        "    z = new node(x.freq + y.freq, x, y)",
        "    INSERT(Q, z)",
        "  return EXTRACT-MIN(Q)"
      ],
      steps: [
        { label: "Fixed-Length (3 bits/char)", key: "300k bits", sortedEnd: 0, arr: [45, 13, 12, 16, 9, 5], hi: [0, 1, 2, 3, 4, 5], line: 0, note: "100,000 chars * 3 bits = 300,000 bits total." },
        { label: "Merge Least Frequent: f(5) + e(9)", key: "14", sortedEnd: 0, arr: [12, 13, 14, 16, 45], hi: [2], line: 5, note: "Extract f(5) and e(9), combine into internal node 14, re-insert into min-heap Q." },
        { label: "Merge c(12)+b(13)=25 & 14+d(16)=30", key: "25, 30", sortedEnd: 0, arr: [25, 30, 45], hi: [0, 1], line: 5, note: "Keep merging two smallest frequencies until 55 + 45 = 100 root." },
        { label: "Final Prefix-Free Codes", key: "224k bits", sortedEnd: 6, arr: [1, 3, 3, 3, 4, 4], hi: [0], line: 7, note: "a=0, c=100, b=101, d=111, f=1100, e=1101 => 224,000 bits (25.3% saved, unambiguous decoding!)." }
      ],
      complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n) tree + heap" },
      pros: ["Provably optimal prefix-free compression code.", "No codeword is a prefix of another -> instant unambiguous decoding."],
      cons: ["Requires character frequencies in advance (two passes or header).", "Integer-bit rounding limits compression versus arithmetic coding."]
    },
    flow: {
      title: "Ford-Fulkerson Max-Flow",
      analogy: "Water pipes from Source (s) to Sink (t): keep finding any route with spare capacity in the Residual Graph G_f, push the bottleneck amount, and stop when all s->t paths hit a full forward edge or empty backward edge.",
      targetView: "graphs",
      targetAlg: null,
      targetArr: null,
      pseudo: [
        "FORD-FULKERSON(G, s, t):",
        "  for each edge (u, v): f[u,v] = 0",
        "  while exists augmenting path p (s -> t) in G_f:",
        "    cf(p) = min { cf(u, v) : (u, v) in p }",
        "    for each edge (u, v) in p:",
        "      f[u,v] += cf(p);  f[v,u] -= cf(p)"
      ],
      steps: [
        { label: "Initial Flow = 0", key: "0", sortedEnd: 0, arr: [10, 10, 8, 9, 6, 10], hi: [], line: 1, note: "Every edge satisfies 0 <= f(u,v) <= c(u,v). Capacity constraints, skew symmetry, and flow conservation hold." },
        { label: "Path 1: s -> 2 -> 5 -> t (bn = 8)", key: "Flow=8", sortedEnd: 0, arr: [8, 8, 8], hi: [0, 1, 2], line: 3, note: "Bottleneck min(10, 8, 10) = 8. Forward capacities drop; reverse edges open." },
        { label: "Path 2: s -> 2 -> 3 -> 5 -> t (bn = 2)", key: "Flow=10", sortedEnd: 0, arr: [10, 2, 2, 10], hi: [0, 1, 2, 3], line: 5, note: "Push 2 units more. Now edge (s, 2) and (5, t) are completely saturated!" },
        { label: "Continue Augmenting -> Max Flow", key: "Flow=19", sortedEnd: 6, arr: [10, 9, 9, 10], hi: [0, 1, 2, 3], line: 2, note: "After pushing through backward edges (canceling suboptimal flow), no s -> t path remains in G_f. Optimal!" }
      ],
      complexity: { best: "O(E * maxFlow)", avg: "O(V * E^2) Edmonds-Karp", worst: "O(E * |f*|)", space: "O(V + E) residual graph" },
      pros: ["Backward residual edges automatically undo poor greedy path choices.", "Edmonds-Karp (BFS) guarantees polynomial O(VE^2) termination."],
      cons: ["Naive DFS Ford-Fulkerson can be slow if capacities are huge integers.", "Requires non-negative edge capacities."]
    }
  };

  var ANALOGY_BN = {
    insertion: "হাতে নোট বা কার্ড সাজানোর মতো: পরের আনসর্টেড কার্ডটি (key) তুলে নিন, বামের বড় কার্ডগুলো এক ঘর ডানে সরান, আর ফাঁকা জায়গায় key বসিয়ে দিন।",
    merge: "দুটি আগেই সর্ট করা মার্কশিট মেলানোর মতো: শুধু বাম ও ডান স্ট্যাকের ওপরের সংখ্যাটি তুলনা করে ছোটটি নতুন লিস্টে রাখুন; শেষে INF (সেন্টিনেল) থাকলে কোনো স্ট্যাক খালি হলেও এরর হয় না।",
    quick: "একটি ডিভাইডার বই (pivot) ধরে সাজানো: pivot-এর ছোট বা সমান সবকিছু বামে (i এর বামে) যাবে, বড়গুলো মাঝে থাকবে, আর শেষে pivot ঠিক মাঝখানে বসবে।",
    heap: "একটি টুর্নামেন্ট ব্র্যাকেট যা 1-indexed অ্যারেতে কোনো ফাঁকা ছাড়াই থাকে: রুট A[1] সবসময় সবচেয়ে বড়। যেকোনো নোড i-এর Left = 2i, Right = 2i+1, Parent = floor(i/2)।",
    complexity: "কোডের প্রতিটি লাইনের খরচ (c1, c2, c3) গুনে দেখা হয় ইনপুট n বড় হলে সময় কত দ্রুত বাড়ে। লুপের ভেতরে strlen() রাখলে O(n^2) ট্র্যাপে পড়ে!",
    recurrence: "ডিভাইড অ্যান্ড কনকোয়ার অ্যালগরিদমের রিকারেন্স T(n) = aT(n/b) + f(n) সহজে সমাধান করতে Master Theorem-এর ৩টি কেস ও Gap কেস ব্যবহার করা হয়।",
    greedy: "হল-রুম বুকিং সমস্যা: সবচেয়ে আগে শুরু হওয়া বা সবচেয়ে ছোট কাজ নিলে ভুল হয়; যে কাজটি সবচেয়ে আগে শেষ হবে সেটি নিলেই সর্বোচ্চ সংখ্যক কাজ করা যায়।",
    huffman: "যে অক্ষর বেশি আসে তাকে ছোট বাইনারি কোড (যেমন 0) এবং যেটি কম আসে তাকে বড় কোড দিলে মোট বিট অনেক কমে যায় (300,000 থেকে 224,000 বিট)।",
    flow: "পানির পাইপ নেটওয়ার্কের মতো: Residual Graph G_f-এ যতক্ষণ s থেকে t যাওয়ার পথ (augmenting path) পাওয়া যাবে, ততক্ষণ বোতলনেক ফ্লো পাঠানো যাবে।"
  };

  var CODE_LANGS = {
    insertion: {
      cpp: ["for (int j = 1; j < n; j++) {", "  int key = A[j];", "  int i = j - 1;", "  while (i >= 0 && A[i] > key) {", "    A[i + 1] = A[i];", "    i--;", "  } A[i + 1] = key; }"],
      java: ["for (int j = 1; j < n; j++) {", "  int key = A[j];", "  int i = j - 1;", "  while (i >= 0 && A[i] > key) {", "    A[i + 1] = A[i];", "    i--;", "  } A[i + 1] = key; }"],
      py: ["for j in range(1, len(A)):", "  key = A[j]", "  i = j - 1", "  while i >= 0 and A[i] > key:", "    A[i + 1] = A[i]", "    i -= 1", "  A[i + 1] = key"]
    },
    merge: {
      cpp: ["void mergeSort(vector<int>& A, int p, int r) {", "  if (p < r) {", "    int q = (p + r) / 2;", "    mergeSort(A, p, q);", "    mergeSort(A, q + 1, r);", "    merge(A, p, q, r); } }"],
      java: ["void mergeSort(int[] A, int p, int r) {", "  if (p < r) {", "    int q = (p + r) / 2;", "    mergeSort(A, p, q);", "    mergeSort(A, q + 1, r);", "    merge(A, p, q, r); } }"],
      py: ["def merge_sort(A, p, r):", "  if p < r:", "    q = (p + r) // 2", "    merge_sort(A, p, q)", "    merge_sort(A, q + 1, r)", "    merge(A, p, q, r)"]
    },
    quick: {
      cpp: ["int partition(vector<int>& A, int p, int r) {", "  int x = A[r];", "  int i = p - 1;", "  for (int j = p; j < r; j++) {", "    if (A[j] <= x) {", "      swap(A[++i], A[j]); } }", "  swap(A[i + 1], A[r]);", "  return i + 1; }"],
      java: ["int partition(int[] A, int p, int r) {", "  int x = A[r];", "  int i = p - 1;", "  for (int j = p; j < r; j++) {", "    if (A[j] <= x) {", "      swap(A, ++i, j); } }", "  swap(A, i + 1, r);", "  return i + 1; }"],
      py: ["def partition(A, p, r):", "  x = A[r]", "  i = p - 1", "  for j in range(p, r):", "    if A[j] <= x:", "      i += 1; A[i], A[j] = A[j], A[i]", "  A[i + 1], A[r] = A[r], A[i + 1]", "  return i + 1"]
    },
    heap: {
      cpp: ["void buildMaxHeap(vector<int>& A) {", "  for (int i = n/2; i >= 1; i--)", "    maxHeapify(A, i, n);", "}", "void heapSort(vector<int>& A) {", "  for (int i = n; i >= 2; i--) { swap(A[1], A[i]); maxHeapify(A, 1, i-1); } }"],
      java: ["void buildMaxHeap(int[] A, int n) {", "  for (int i = n/2; i >= 1; i--)", "    maxHeapify(A, i, n);", "}", "void heapSort(int[] A, int n) {", "  for (int i = n; i >= 2; i--) { swap(A, 1, i); maxHeapify(A, 1, i-1); } }"],
      py: ["def build_max_heap(A):", "  for i in range(n // 2, 0, -1):", "    max_heapify(A, i, n)", "def heap_sort(A):", "  for i in range(n, 1, -1):", "    A[1], A[i] = A[i], A[1]; max_heapify(A, 1, i - 1)"]
    }
  };

  SM.modules.initLectureMode = function () {
    var sel = document.getElementById("lec-topic");
    var stage = document.getElementById("lec-stage");
    var pseudoEl = document.getElementById("lec-pseudo");
    var prevBtn = document.getElementById("lec-prev");
    var nextBtn = document.getElementById("lec-next");
    var resetBtn = document.getElementById("lec-reset");
    var openVizBtn = document.getElementById("lec-open-viz");
    var customInp = document.getElementById("lec-custom-input");
    var customRun = document.getElementById("lec-custom-run");
    var codeTabsWrap = document.getElementById("lec-code-tabs");
    if (!sel || !stage) return;

    Object.keys(LESSONS).forEach(function (k) {
      sel.add(new Option(LESSONS[k].title, k));
    });

    var stepIdx = 0;
    var activeCodeLang = "pseudo";
    var customSteps = null;
    var heapFocus = 1;

    function getActiveSteps(key, les) {
      return customSteps && customSteps.key === key ? customSteps.steps : les.steps;
    }

    function getCodeLines(key, les) {
      if (activeCodeLang === "pseudo" || !CODE_LANGS[key] || !CODE_LANGS[key][activeCodeLang]) {
        return les.pseudo;
      }
      return CODE_LANGS[key][activeCodeLang];
    }

    function renderDiagram(key, st) {
      var dg = SM.modules.lectureDiagrams;
      if (!dg) return "";
      var html = "";
      var title = "";
      if (key === "merge") {
        title = "Recursion & Merge Stack Diagram";
        html = dg.renderMergeTree(st.arr, stepIdx);
      } else if (key === "heap") {
        title = "Synchronized Binary Heap Tree (Click any node!)";
        html = dg.renderHeapTree(st.arr, Math.min(heapFocus, st.arr.length));
      } else if (key === "huffman") {
        title = "Huffman Prefix-Code Tree (a:45..f:5)";
        html = dg.renderHuffmanTree(stepIdx);
      } else if (key === "flow") {
        title = "Side-by-Side Flow Network (G) & Residual Graph (G_f)";
        html = dg.renderFlowDual(stepIdx);
      }
      if (!html) return "";
      return '<div class="card" style="margin-bottom:14px;"><h3 style="margin-bottom:8px;">' + title + '</h3>' + html + '</div>';
    }

    function render() {
      var key = sel.value || "insertion";
      var les = LESSONS[key] || LESSONS.insertion;
      var steps = getActiveSteps(key, les);
      if (stepIdx >= steps.length) stepIdx = steps.length - 1;
      if (stepIdx < 0) stepIdx = 0;
      var st = steps[stepIdx];
      var isBn = SM.core.getLang && SM.core.getLang() === "bn";

      var cells = st.arr.map(function (v, idx) {
        var isHi = st.hi.indexOf(idx) !== -1;
        var isSorted = st.sortedEnd > 0 && idx < st.sortedEnd;
        var bg = isHi ? "var(--amber-soft)" : isSorted ? "var(--green-soft)" : "var(--surface)";
        var bd = isHi ? "var(--warn)" : isSorted ? "var(--accent-alt)" : "var(--border-strong)";
        var col = isHi ? "var(--amber)" : isSorted ? "var(--green)" : "var(--text)";
        return '<div class="' + (key === "heap" ? "heap-node-hit" : "") + '" data-heap-idx="' + (idx + 1) + '" style="min-width:56px;padding:12px 10px;text-align:center;border:2px solid ' + bd + ';border-radius:8px;background:' + bg + ';color:' + col + ';font-family:var(--font-mono);">' +
          '<div style="font-size:1.15rem;font-weight:800;">' + v + '</div>' +
          '<div style="font-size:0.68rem;color:var(--text-muted);margin-top:2px;">[' + (idx + 1) + ']</div></div>';
      }).join("");

      var analogyText = (isBn && ANALOGY_BN[key]) ? ANALOGY_BN[key] : les.analogy;
      var noteText = (isBn && st.noteBn) ? st.noteBn : st.note;

      stage.innerHTML =
        '<div class="note-box" style="margin-bottom:14px;"><div class="note-label">' + (isBn ? "বাস্তব জীবনের উদাহরণ" : "Real-Life Analogy") + '</div>' + analogyText + '</div>' +
        '<div class="card viz-elevated" style="margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
            '<h3 style="margin:0;">' + st.label + '</h3>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<span class="badge badge-amber">Key / Focus: ' + st.key + '</span>' +
              '<span class="badge">' + (isBn ? "ধাপ " : "Step ") + (stepIdx + 1) + ' / ' + steps.length + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:14px 8px;">' + cells + '</div>' +
          '<div class="note-box" style="margin-top:10px;"><div class="note-label">' + (isBn ? "এই ধাপে কী হলো" : "What Happened") + '</div>' + noteText + '</div>' +
        '</div>' +
        renderDiagram(key, st) +
        '<div class="split-grid">' +
          '<div class="card"><h3 style="margin-bottom:10px;">Complexity Summary</h3><div class="table-wrap"><table class="data-table"><tbody>' +
            '<tr><td><b>Best</b></td><td>' + les.complexity.best + '</td></tr>' +
            '<tr><td><b>Average</b></td><td>' + les.complexity.avg + '</td></tr>' +
            '<tr><td><b>Worst</b></td><td>' + les.complexity.worst + '</td></tr>' +
            '<tr><td><b>Space</b></td><td>' + les.complexity.space + '</td></tr>' +
          '</tbody></table></div></div>' +
          '<div class="card"><h3 style="margin-bottom:10px;">Pros &amp; Cons</h3>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:0.85rem;">' +
              '<div><div class="badge badge-green" style="margin-bottom:6px;">Pros</div><ul style="margin:0;padding-left:16px;color:var(--text-secondary);">' + les.pros.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
              '<div><div class="badge badge-red" style="margin-bottom:6px;">Cons</div><ul style="margin:0;padding-left:16px;color:var(--text-secondary);">' + les.cons.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      if (key === "heap") {
        stage.querySelectorAll("[data-heap-idx]").forEach(function (el) {
          el.addEventListener("click", function () {
            heapFocus = Number(el.getAttribute("data-heap-idx")) || 1;
            render();
          });
        });
      }

      if (pseudoEl) SM.core.renderPseudocode(pseudoEl, getCodeLines(key, les), st.line);
      if (prevBtn) prevBtn.disabled = stepIdx === 0;
      if (nextBtn) nextBtn.disabled = stepIdx >= steps.length - 1;
      if (customInp && customRun) {
        var supportsCustom = key === "insertion" || key === "merge" || key === "quick" || key === "heap";
        customInp.disabled = !supportsCustom;
        customRun.disabled = !supportsCustom;
        customInp.placeholder = supportsCustom ? "e.g. 42, 17, 8, 99, 23" : "Custom input for Sorting topics";
      }
    }

    if (codeTabsWrap) {
      codeTabsWrap.querySelectorAll("[data-clang]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeCodeLang = btn.getAttribute("data-clang");
          codeTabsWrap.querySelectorAll("[data-clang]").forEach(function (b) {
            b.classList.toggle("active", b === btn);
          });
          render();
        });
      });
    }

    if (customRun && customInp) {
      customRun.addEventListener("click", function () {
        var key = sel.value || "insertion";
        var vals = (customInp.value || "").split(/[\s,]+/).map(Number).filter(function (n) { return !isNaN(n); }).slice(0, 12);
        if (vals.length < 3 || !SM.modules.lectureDiagrams) return;
        var built = SM.modules.lectureDiagrams.buildCustomSteps(key, vals);
        if (built && built.length) {
          customSteps = { key: key, steps: built };
          stepIdx = 0;
          render();
        }
      });
    }

    sel.addEventListener("change", function () { customSteps = null; stepIdx = 0; heapFocus = 1; render(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { stepIdx--; render(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepIdx++; render(); });
    if (resetBtn) resetBtn.addEventListener("click", function () { customSteps = null; stepIdx = 0; heapFocus = 1; render(); });
    if (openVizBtn) {
      openVizBtn.addEventListener("click", function () {
        var les = LESSONS[sel.value] || LESSONS.insertion;
        SM.core.switchView(les.targetView || "sorting");
        if (les.targetView === "sorting" && les.targetAlg) {
          var algEl = document.getElementById("sort-alg");
          var inpEl = document.getElementById("sort-input");
          var runEl = document.getElementById("sort-run");
          if (algEl) algEl.value = les.targetAlg;
          if (inpEl && les.targetArr) inpEl.value = les.targetArr;
          if (runEl) runEl.click();
        }
      });
    }
    document.addEventListener("sm:langchange", render);
    render();
  };
})(window.StrucMorph);
