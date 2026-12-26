/* Linear-Time Non-Comparison Sorting Engines: Counting Sort & Radix Sort (LSD) */
(function (SM) {
  var R = SM.algorithms.sorting.runners;

  R.counting = function (a) {
    var n = a.length, frames = [], swp = 0;
    var minV = Math.min.apply(null, a), maxV = Math.max.apply(null, a);
    var offset = Math.min(0, minV);
    var range = Math.min(400, maxV - offset + 1);
    var count = new Array(range).fill(0);
    frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [], pivot: -1, sorted: [], line: 0, stack: [], cmp: 0, swp: 0, phase: "Start", note: "Counting Sort started for range [" + minV + ".." + maxV + "]." });
    for (var i = 0; i < n; i++) {
      var idx = Math.min(range - 1, Math.max(0, a[i] - offset));
      count[idx]++;
      frames.push({ arr: a.slice(), cmpIdx: [i], swpIdx: [], pivot: -1, sorted: [], line: 0, stack: [], cmp: 0, swp: swp, phase: "Count", note: "Counted value " + a[i] + " (freq=" + count[idx] + ")." });
    }
    for (var c = 1; c < range; c++) count[c] += count[c - 1];
    frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [], pivot: -1, sorted: [], line: 1, stack: [], cmp: 0, swp: swp, phase: "Prefix Sum", note: "Built cumulative prefix sum array." });
    var out = new Array(n);
    for (var j = n - 1; j >= 0; j--) {
      var k = Math.min(range - 1, Math.max(0, a[j] - offset));
      out[--count[k]] = a[j]; swp++;
    }
    var srt = [];
    for (var m = 0; m < n; m++) {
      a[m] = out[m]; srt.push(m);
      frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [m], pivot: -1, sorted: srt.slice(), line: 3, stack: [], cmp: 0, swp: swp, phase: "Place", note: "Placed " + a[m] + " at sorted index " + m + "." });
    }
    frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [], pivot: -1, sorted: srt.slice(), line: 3, stack: [], cmp: 0, swp: swp, phase: "Done", note: "Counting Sort completed in O(n + k)." });
    return frames;
  };

  R.radix = function (a) {
    var n = a.length, frames = [], swp = 0;
    var maxV = Math.max.apply(null, a.map(Math.abs));
    frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [], pivot: -1, sorted: [], line: 0, stack: [], cmp: 0, swp: 0, phase: "Start", note: "Starting Radix Sort (LSD), max=" + maxV + "." });
    for (var exp = 1; Math.floor(maxV / exp) > 0; exp *= 10) {
      var out = new Array(n), cnt = new Array(10).fill(0);
      for (var i = 0; i < n; i++) cnt[Math.floor(Math.abs(a[i]) / exp) % 10]++;
      for (var c = 1; c < 10; c++) cnt[c] += cnt[c - 1];
      for (var j = n - 1; j >= 0; j--) {
        var d = Math.floor(Math.abs(a[j]) / exp) % 10;
        out[--cnt[d]] = a[j]; swp++;
      }
      for (var k = 0; k < n; k++) a[k] = out[k];
      frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: a.map(function (_, x) { return x; }), pivot: -1, sorted: [], line: 2, stack: [], cmp: 0, swp: swp, phase: "Pass exp=" + exp, note: "Completed stable pass for digit 10^" + Math.round(Math.log10(exp)) + ": [" + a.join(", ") + "]." });
    }
    frames.push({ arr: a.slice(), cmpIdx: [], swpIdx: [], pivot: -1, sorted: a.map(function (_, x) { return x; }), line: 2, stack: [], cmp: 0, swp: swp, phase: "Done", note: "Radix Sort (LSD) completed." });
    return frames;
  };
})(window.StrucMorph);
