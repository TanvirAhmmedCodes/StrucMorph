/* Encyclopedia: Sorting, Searching & String Matching */
(function (SM) {
  SM.data.catalog = SM.data.catalog.concat([
    {
      id: "bubble_sort", name: "Bubble Sort", category: "Sorting",
      best: "O(n)", avg: "O(n^2)", worst: "O(n^2)", space: "O(1)", stable: "Yes", inPlace: "Yes", targetView: "sorting",
      summary: "Repeatedly swaps adjacent out-of-order pairs so largest elements bubble to the end.",
      realLife: "Introductory teaching and nearly-sorted tiny arrays with early-exit flag.",
      pseudocode: ["for i=0..n-2: swap adjacent inversions; break if no swaps"],
      cpp: "if (a[j] > a[j+1]) swap(a[j], a[j+1]);", java: "if (a[j] > a[j+1]) swap(a, j, j+1);", python: "if a[j] > a[j+1]: a[j], a[j+1] = a[j+1], a[j]"
    },
    {
      id: "selection_sort", name: "Selection Sort", category: "Sorting",
      best: "O(n^2)", avg: "O(n^2)", worst: "O(n^2)", space: "O(1)", stable: "No", inPlace: "Yes", targetView: "sorting",
      summary: "Selects minimum element from unsorted suffix each pass; performs at most n-1 swaps.",
      realLife: "Memory-constrained flash/EEPROM where writes are costly.",
      pseudocode: ["find minIdx in A[i..n-1]; swap(A[i], A[minIdx])"],
      cpp: "if (a[j] < a[minIdx]) minIdx = j;", java: "if (a[j] < a[minIdx]) minIdx = j;", python: "min_idx = min(range(i, n), key=lambda k: a[k])"
    },
    {
      id: "insertion_sort", name: "Insertion Sort", category: "Sorting",
      best: "O(n)", avg: "O(n^2)", worst: "O(n^2)", space: "O(1)", stable: "Yes", inPlace: "Yes", targetView: "sorting",
      summary: "Shifts sorted prefix elements right to insert each new key. Very fast on small or nearly sorted arrays.",
      realLife: "Base case inside Timsort (Python/Java) and Introsort (C++).",
      pseudocode: ["while i>=0 and A[i]>key: A[i+1]=A[i]; i--; A[i+1]=key"],
      cpp: "while (i>=0 && a[i]>key) { a[i+1]=a[i]; i--; }", java: "while (i>=0 && a[i]>key) { a[i+1]=a[i]; i--; }", python: "while i>=0 and a[i]>key: a[i+1]=a[i]; i-=1"
    },
    {
      id: "shell_sort", name: "Shell Sort", category: "Sorting",
      best: "O(n log n)", avg: "O(n^1.3)", worst: "O(n^2)", space: "O(1)", stable: "No", inPlace: "Yes", targetView: "sorting",
      summary: "Performs gapped insertion passes with shrinking gaps to eliminate long-distance inversions rapidly.",
      realLife: "Embedded sorting in low-RAM systems like older C libraries.",
      pseudocode: ["for gap = n/2 downto 1 by /2: gapped insertion sort"],
      cpp: "for (int g=n/2; g>0; g/=2) ...", java: "for (int g=n/2; g>0; g/=2) ...", python: "gap = n // 2"
    },
    {
      id: "merge_sort", name: "Merge Sort", category: "Sorting",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: "Yes", inPlace: "No", targetView: "sorting",
      summary: "Divide-and-conquer sort with guaranteed worst-case O(n log n) performance and full stability.",
      realLife: "External disk sorting, linked lists, stable database sort keys.",
      pseudocode: ["split mid=(l+r)/2; sort left & right; linear merge"],
      cpp: "mergeSort(a,l,m); mergeSort(a,m+1,r); merge(a,l,m,r);", java: "mergeSort(a,l,m); mergeSort(a,m+1,r); merge(a,l,m,r);", python: "mid = len(a) // 2"
    },
    {
      id: "quick_sort", name: "Quick Sort (Lomuto / Randomized)", category: "Sorting",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n^2)", space: "O(log n)", stable: "No", inPlace: "Yes", targetView: "sorting",
      summary: "Partitions around a pivot in-place. Randomized pivot selection avoids O(n^2) traps on sorted input.",
      realLife: "General in-memory sorting, Introsort core in C++ std::sort.",
      pseudocode: ["p = partition(A, lo, hi); recurse (lo, p-1) and (p+1, hi)"],
      cpp: "int p = partition(a, lo, hi);", java: "int p = partition(a, lo, hi);", python: "p = partition(a, lo, hi)"
    },
    {
      id: "heap_sort", name: "Heap Sort", category: "Sorting",
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)", stable: "No", inPlace: "Yes", targetView: "sorting",
      summary: "Builds a max-heap in O(n), then extracts root repeatedly in O(1) extra space.",
      realLife: "Introsort worst-case fallback, real-time embedded systems.",
      pseudocode: ["buildMaxHeap(A); for i=n-1..1: swap(A[0], A[i]); heapify(0, i)"],
      cpp: "make_heap(a.begin(), a.end()); sort_heap(a.begin(), a.end());", java: "// In-place max-heap sort", python: "# Guaranteed O(n log n), O(1) space"
    },
    {
      id: "counting_sort", name: "Counting Sort", category: "Sorting",
      best: "O(n + k)", avg: "O(n + k)", worst: "O(n + k)", space: "O(n + k)", stable: "Yes", inPlace: "No", targetView: "sorting",
      summary: "Non-comparison linear-time integer sort using frequency counts and prefix sums.",
      realLife: "Grades (0-100), histograms, subroutine for Radix Sort.",
      pseudocode: ["count freqs; prefix sums; write output right-to-left"],
      cpp: "for (int x : a) cnt[x]++;", java: "for (int x : a) cnt[x]++;", python: "for x in a: cnt[x] += 1"
    },
    {
      id: "radix_sort", name: "Radix Sort (LSD)", category: "Sorting",
      best: "O(d(n+b))", avg: "O(d(n+b))", worst: "O(d(n+b))", space: "O(n + b)", stable: "Yes", inPlace: "No", targetView: "sorting",
      summary: "Sorts multi-digit numbers from least significant digit to most significant using stable counting passes.",
      realLife: "GPU parallel sorts, fixed-width telemetry keys, IP address sorting.",
      pseudocode: ["for exp = 1; max/exp > 0; exp *= 10: countingSortByDigit(A, exp)"],
      cpp: "for (int exp=1; mx/exp>0; exp*=10) countSort(a, exp);", java: "for (int exp=1; mx/exp>0; exp*=10) countSort(a, exp);", python: "while mx // exp > 0: exp *= 10"
    },
    {
      id: "binary_search", name: "Binary Search", category: "Searching & Strings",
      best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: "strings",
      summary: "Halves sorted search space every comparison to locate targets logarithmically.",
      realLife: "git bisect, B-tree page search, monotonic answer search.",
      pseudocode: ["mid = lo + (hi - lo) / 2; narrow left or right half"],
      cpp: "int mid = lo + (hi - lo) / 2;", java: "Arrays.binarySearch(a, target);", python: "bisect.bisect_left(a, target)"
    },
    {
      id: "kmp", name: "KMP String Matching", category: "Searching & Strings",
      best: "O(n + m)", avg: "O(n + m)", worst: "O(n + m)", space: "O(m)", stable: "N/A", inPlace: "No", targetView: "strings",
      summary: "Precomputes LPS prefix-suffix table so mismatches never rewind the text index.",
      realLife: "DNA sequence search, text editors, packet signature scanning.",
      pseudocode: ["build LPS[0..m-1]; on mismatch jump j = LPS[j-1]"],
      cpp: "// Guaranteed O(n + m) pattern search", java: "// Uses LPS fallback array", python: "# Never backtracks text pointer"
    },
    {
      id: "rabin_karp", name: "Rabin-Karp Rolling Hash", category: "Searching & Strings",
      best: "O(n + m)", avg: "O(n + m)", worst: "O(nm)", space: "O(1)", stable: "N/A", inPlace: "Yes", targetView: null,
      summary: "Slides a rolling hash window over text, checking exact characters only on hash matches.",
      realLife: "Plagiarism detection, rsync file diffing, multi-pattern search.",
      pseudocode: ["roll hash in O(1) per shift; verify chars on collision"],
      cpp: "h = (d * (h - txt[i]*powD) + txt[i+m]) % mod;", java: "// Rolling polynomial hash", python: "# Fast substring fingerprinting"
    }
  ]);
})(window.StrucMorph);
