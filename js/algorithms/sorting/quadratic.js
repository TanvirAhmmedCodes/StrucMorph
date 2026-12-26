/* Quadratic & Gapped Sorting Engines: Bubble, Selection, Insertion, Shell */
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
    return {
      frames: frames, push: push,
      incCmp: function () { cmp++; },
      incSwp: function () { swp++; }
    };
  }

  R.bubble = function (a) {
    var n = a.length, rec = makeRecorder(a), sorted = [];
    rec.push({ line: 0, phase: "Start", note: "Starting Bubble Sort on [" + a.join(", ") + "]." });
    for (var i = 0; i < n - 1; i++) {
      var swapped = false;
      for (var j = 0; j < n - 1 - i; j++) {
        rec.incCmp();
        rec.push({ cmpIdx: [j, j + 1], sorted: sorted, line: 3, phase: "Compare", note: "Comparing A[" + j + "]=" + a[j] + " and A[" + (j + 1) + "]=" + a[j + 1] + "." });
        if (a[j] > a[j + 1]) {
          var t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
          swapped = true; rec.incSwp();
          rec.push({ swpIdx: [j, j + 1], sorted: sorted, line: 3, phase: "Swap", note: "Swapped " + a[j + 1] + " and " + a[j] + "." });
        }
      }
      sorted.push(n - 1 - i);
      if (!swapped) {
        rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Early Exit", note: "No swaps in pass; array is already sorted." });
        return rec.frames;
      }
    }
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Done", note: "Bubble Sort completed." });
    return rec.frames;
  };

  R.selection = function (a) {
    var n = a.length, rec = makeRecorder(a), sorted = [];
    rec.push({ line: 0, phase: "Start", note: "Starting Selection Sort on [" + a.join(", ") + "]." });
    for (var i = 0; i < n - 1; i++) {
      var minIdx = i;
      rec.push({ pivot: minIdx, sorted: sorted, line: 1, phase: "Pick Min", note: "Assume minimum is A[" + i + "]=" + a[i] + "." });
      for (var j = i + 1; j < n; j++) {
        rec.incCmp();
        rec.push({ cmpIdx: [j, minIdx], pivot: minIdx, sorted: sorted, line: 3, phase: "Scan", note: "Checking A[" + j + "]=" + a[j] + " against min=" + a[minIdx] + "." });
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        var t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
        rec.incSwp();
        rec.push({ swpIdx: [i, minIdx], sorted: sorted, line: 4, phase: "Swap", note: "Placed minimum " + a[i] + " at index " + i + "." });
      }
      sorted.push(i);
    }
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Done", note: "Selection Sort completed." });
    return rec.frames;
  };

  R.insertion = function (a) {
    var n = a.length, rec = makeRecorder(a);
    rec.push({ line: 0, phase: "Start", note: "Starting Insertion Sort on [" + a.join(", ") + "]." });
    for (var j = 1; j < n; j++) {
      var key = a[j], i = j - 1;
      var pref = []; for (var p = 0; p < j; p++) pref.push(p);
      rec.push({ pivot: j, sorted: pref, line: 1, phase: "Pick Key", note: "Inserting key A[" + j + "]=" + key + " into sorted prefix [0.." + (j - 1) + "]." });
      while (i >= 0) {
        rec.incCmp();
        rec.push({ cmpIdx: [i, i + 1], sorted: pref, line: 2, phase: "Compare", note: "Compare A[" + i + "]=" + a[i] + " > key=" + key + "?" });
        if (a[i] > key) {
          a[i + 1] = a[i]; rec.incSwp();
          rec.push({ swpIdx: [i, i + 1], line: 3, phase: "Shift", note: "Shifted " + a[i] + " right to index " + (i + 1) + "." });
          i--;
        } else break;
      }
      a[i + 1] = key; rec.incSwp();
      var pref2 = []; for (var q = 0; q <= j; q++) pref2.push(q);
      rec.push({ pivot: i + 1, sorted: pref2, line: 4, phase: "Insert", note: "Inserted key " + key + " at index " + (i + 1) + "." });
    }
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Done", note: "Insertion Sort completed." });
    return rec.frames;
  };

  R.shell = function (a) {
    var n = a.length, rec = makeRecorder(a);
    rec.push({ line: 0, phase: "Start", note: "Starting Shell Sort on [" + a.join(", ") + "]." });
    for (var gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      rec.push({ line: 0, phase: "Gap " + gap, note: "Gapped insertion pass with gap = " + gap + "." });
      for (var i = gap; i < n; i++) {
        var temp = a[i], j = i;
        while (j >= gap) {
          rec.incCmp();
          rec.push({ cmpIdx: [j - gap, j], line: 3, phase: "Compare", note: "Gap " + gap + ": A[" + (j - gap) + "]=" + a[j - gap] + " vs " + temp + "." });
          if (a[j - gap] > temp) {
            a[j] = a[j - gap]; rec.incSwp();
            rec.push({ swpIdx: [j - gap, j], line: 3, phase: "Shift", note: "Moved " + a[j] + " right by gap " + gap + "." });
            j -= gap;
          } else break;
        }
        a[j] = temp; rec.incSwp();
      }
    }
    rec.push({ sorted: a.map(function (_, k) { return k; }), line: 4, phase: "Done", note: "Shell Sort completed." });
    return rec.frames;
  };
})(window.StrucMorph);
