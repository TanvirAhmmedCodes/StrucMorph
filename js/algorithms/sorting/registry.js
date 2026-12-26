/* Sorting Algorithm Registry & Dispatcher */
(function (SM) {
  SM.algorithms.sorting.META = {
    bubble: { name: "Bubble Sort", time: "Best O(n) | Avg/Worst O(n^2)", space: "O(1)", stable: "Yes", pseudo: ["for i = 0 to n - 2:", "  swapped = false", "  for j = 0 to n - 2 - i:", "    if A[j] > A[j+1]: swap(A[j], A[j+1]); swapped = true", "  if not swapped: break"] },
    selection: { name: "Selection Sort", time: "Best/Avg/Worst O(n^2)", space: "O(1)", stable: "No", pseudo: ["for i = 0 to n - 2:", "  minIdx = i", "  for j = i + 1 to n - 1:", "    if A[j] < A[minIdx]: minIdx = j", "  if minIdx != i: swap(A[i], A[minIdx])"] },
    insertion: { name: "Insertion Sort", time: "Best O(n) | Avg/Worst O(n^2)", space: "O(1)", stable: "Yes", pseudo: ["for j = 1 to n - 1:", "  key = A[j]; i = j - 1", "  while i >= 0 and A[i] > key:", "    A[i+1] = A[i]; i--", "  A[i+1] = key"] },
    shell: { name: "Shell Sort", time: "Avg O(n^1.3) | Worst O(n^2)", space: "O(1)", stable: "No", pseudo: ["for gap = floor(n/2); gap > 0; gap = floor(gap/2):", "  for i = gap to n - 1:", "    temp = A[i]; j = i", "    while j >= gap and A[j-gap] > temp: A[j] = A[j-gap]; j -= gap", "    A[j] = temp"] },
    merge: { name: "Merge Sort", time: "Best/Avg/Worst O(n log n)", space: "O(n)", stable: "Yes", pseudo: ["MERGE-SORT(A, l, r):", "  if l >= r: return", "  m = floor((l + r) / 2)", "  MERGE-SORT(A, l, m)", "  MERGE-SORT(A, m + 1, r)", "  MERGE(A, l, m, r)"] },
    quick_lomuto: { name: "Quick Sort (Lomuto Last-Pivot)", time: "Avg O(n log n) | Worst O(n^2)", space: "O(log n)", stable: "No", pseudo: ["QUICK-SORT(A, lo, hi):", "  if lo < hi:", "    pivot = A[hi]; i = lo - 1", "    for j = lo to hi - 1:", "      if A[j] <= pivot: swap(A[++i], A[j])", "    swap(A[i+1], A[hi]); recurse"] },
    quick_random: { name: "Randomized Quick Sort", time: "Expected O(n log n)", space: "O(log n)", stable: "No", pseudo: ["RAND-QUICK-SORT(A, lo, hi):", "  if lo < hi:", "    r = random(lo, hi); swap(A[r], A[hi])", "    p = PARTITION(A, lo, hi)", "    recurse left and right"] },
    heap: { name: "Heap Sort", time: "Best/Avg/Worst O(n log n)", space: "O(1)", stable: "No", pseudo: ["BUILD-MAX-HEAP(A)", "for i = n - 1 downto 1:", "  swap(A[0], A[i])", "  heapSize = heapSize - 1", "  MAX-HEAPIFY(A, 0, heapSize)"] },
    counting: { name: "Counting Sort", time: "O(n + k)", space: "O(n + k)", stable: "Yes", pseudo: ["count frequencies in C[0..k]", "prefix sums: C[i] += C[i-1]", "for j = n - 1 downto 0: out[--C[A[j]]] = A[j]", "copy out[] back to A[]"] },
    radix: { name: "Radix Sort (LSD)", time: "O(d(n + b))", space: "O(n + b)", stable: "Yes", pseudo: ["maxVal = max(A)", "for exp = 1; floor(maxVal/exp) > 0; exp *= 10:", "  STABLE-COUNTING-SORT(A, digit at exp)"] }
  };

  SM.algorithms.sorting.run = function (id, input) {
    var s = SM.algorithms.sorting;
    var fn = s.runners[id];
    return fn ? fn(input.slice()) : [];
  };
  SM.algorithms.sorting.runners = {};
})(window.StrucMorph);
