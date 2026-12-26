/* Divide & Conquer and Heap Sorting Engines: Merge, Quick (Lomuto/Random), Heap */
(function (SM) {
  var R = SM.algorithms.sorting.runners;

  function makeRecorder(a) {
    var frames = [], cmp = 0, swp = 0;
    function push(o) {
      frames.push({
        arr: a.slice(), cmpIdx: o.cmpIdx || [], swpIdx: o.swpIdx || [],
        pivot: o.pivot !== undefined ? o.pivot : -1,
        sorted: o.sorted ? o.sorted.slice() : [],
        line: o.line !== undefined ? o.line : -1,
        stack: o.stack ? o.stack.slice() : [],
        cmp: cmp, swp: swp, phase: o.phase || "Step", note: o.note || ""
      });
    }
    return { frames: frames, push: push, incCmp: function () { cmp++; }, incSwp: function () { swp++; } };
  }

  R.merge = function (a) {
    var rec = makeRecorder(a), stack = [];
    rec.push({ line: 0, phase: "Start", note: "Starting Merge Sort on [" + a.join(", ") + "]." });
    function ms(l, r) {
      if (l >= r) return;
      stack.push("mergeSort(" + l + ", " + r + ")");
      var m = Math.floor((l + r) / 2);
      rec.push({ cmpIdx: [l, m, r], stack: stack, line: 2, phase: "Split", note: "Splitting [" + l + ".." + r + "] at mid=" + m + "." });
      ms(l, m);
      ms(m + 1, r);
      var L = a.slice(l, m + 1), Ri = a.slice(m + 1, r + 1);
      var i = 0, j = 0, k = l;
      while (i < L.length && j < Ri.length) {
        rec.incCmp();
        rec.push({ cmpIdx: [l + i, m + 1 + j], stack: stack, line: 5, phase: "Merge", note: "Comparing " + L[i] + " and " + Ri[j] + " in [" + l + ".." + r + "]." });
        a[k++] = L[i] <= Ri[j] ? L[i++] : Ri[j++];
        rec.incSwp();
        rec.push({ swpIdx: [k - 1], stack: stack, line: 5, phase: "Write", note: "Wrote " + a[k - 1] + " at index " + (k - 1) + "." });
      }
      while (i < L.length) { a[k++] = L[i++]; rec.incSwp(); }
      while (j < Ri.length) { a[k++] = Ri[j++]; rec.incSwp(); }
      var done = []; for (var x = l; x <= r; x++) done.push(x);
      rec.push({ sorted: done, stack: stack, line: 5, phase: "Merged", note: "Merged subarray [" + l + ".." + r + "]." });
      stack.pop();
    }
    ms(0, a.length - 1);
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 5, phase: "Done", note: "Merge Sort completed." });
    return rec.frames;
  };

  function quickImpl(a, randomized) {
    var rec = makeRecorder(a), stack = [], locked = [];
    rec.push({ line: 0, phase: "Start", note: "Starting " + (randomized ? "Randomized " : "") + "Quick Sort." });
    function qs(lo, hi) {
      if (lo > hi) return;
      if (lo === hi) { locked.push(lo); return; }
      stack.push("quickSort(" + lo + ", " + hi + ")");
      if (randomized) {
        var r = lo + Math.floor(Math.random() * (hi - lo + 1));
        if (r !== hi) { var tr = a[r]; a[r] = a[hi]; a[hi] = tr; rec.incSwp(); }
        rec.push({ pivot: hi, sorted: locked, stack: stack, line: 2, phase: "Random Pivot", note: "Selected random pivot " + a[hi] + "." });
      }
      var pivot = a[hi], i = lo - 1;
      for (var j = lo; j < hi; j++) {
        rec.incCmp();
        rec.push({ cmpIdx: [j, hi], pivot: hi, sorted: locked, stack: stack, line: randomized ? 3 : 4, phase: "Partition", note: "Comparing A[" + j + "]=" + a[j] + " with pivot=" + pivot + "." });
        if (a[j] <= pivot) {
          i++;
          if (i !== j) {
            var t = a[i]; a[i] = a[j]; a[j] = t; rec.incSwp();
            rec.push({ swpIdx: [i, j], pivot: hi, sorted: locked, stack: stack, line: randomized ? 3 : 4, phase: "Swap", note: "Moved " + a[i] + " <= pivot to index " + i + "." });
          }
        }
      }
      var tp = a[i + 1]; a[i + 1] = a[hi]; a[hi] = tp; rec.incSwp();
      var p = i + 1;
      locked.push(p);
      rec.push({ pivot: p, sorted: locked, stack: stack, line: randomized ? 4 : 5, phase: "Pivot Fixed", note: "Pivot " + pivot + " fixed at final index " + p + "." });
      qs(lo, p - 1);
      qs(p + 1, hi);
      stack.pop();
    }
    qs(0, a.length - 1);
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: randomized ? 4 : 5, phase: "Done", note: "Quick Sort completed." });
    return rec.frames;
  }

  R.quick_lomuto = function (a) { return quickImpl(a, false); };
  R.quick_random = function (a) { return quickImpl(a, true); };

  R.heap = function (a) {
    var n = a.length, rec = makeRecorder(a);
    function heapify(size, i, sorted) {
      var largest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < size) { rec.incCmp(); if (a[l] > a[largest]) largest = l; }
      if (r < size) { rec.incCmp(); if (a[r] > a[largest]) largest = r; }
      if (largest !== i) {
        rec.push({ cmpIdx: [i, largest], sorted: sorted, line: 4, phase: "Heapify", note: "Swapping parent A[" + i + "]=" + a[i] + " with child A[" + largest + "]=" + a[largest] + "." });
        var t = a[i]; a[i] = a[largest]; a[largest] = t; rec.incSwp();
        rec.push({ swpIdx: [i, largest], sorted: sorted, line: 4, phase: "Swap", note: "Restored heap node at index " + largest + "." });
        heapify(size, largest, sorted);
      }
    }
    for (var i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i, []);
    rec.push({ line: 0, phase: "Heap Built", note: "Max-Heap built. Root is " + a[0] + "." });
    var sorted = [];
    for (var end = n - 1; end > 0; end--) {
      var tx = a[0]; a[0] = a[end]; a[end] = tx; rec.incSwp();
      sorted.push(end);
      rec.push({ swpIdx: [0, end], sorted: sorted, line: 2, phase: "Extract Max", note: "Extracted " + a[end] + " to index " + end + "." });
      heapify(end, 0, sorted);
    }
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Done", note: "Heap Sort completed." });
    return rec.frames;
  };
})(window.StrucMorph);
