/* Empirical Benchmark & Stress Lab View Controller */
(function (SM) {
  SM.modules.initBenchmarkView = function () {
    var distSel = document.getElementById("bench-dist");
    var sizeEl = document.getElementById("bench-size");
    var tableEl = document.getElementById("bench-table");
    var noteEl = document.getElementById("bench-note");
    if (!distSel || !tableEl) return;
    var lastRows = [];

    function gen(n, d) {
      var a = [];
      for (var i = 0; i < n; i++) {
        if (d === "sorted") a.push(i + 1);
        else if (d === "reverse") a.push(n - i);
        else if (d === "dups") a.push(Math.floor(Math.random() * 10));
        else a.push(Math.floor(Math.random() * n * 5));
      }
      return a;
    }

    var ALGS = [
      { name: "Insertion Sort", est: "O(n^2) worst / O(n) sorted", fn: function (a) {
        var cmp = 0, swp = 0;
        for (var i = 1; i < a.length; i++) {
          var k = a[i], j = i - 1;
          while (j >= 0 && (++cmp && a[j] > k)) { a[j + 1] = a[j]; swp++; j--; }
          a[j + 1] = k;
        }
        return { cmp: cmp, swp: swp };
      }},
      { name: "Selection Sort", est: "O(n^2)", fn: function (a) {
        var cmp = 0, swp = 0;
        for (var i = 0; i < a.length - 1; i++) {
          var m = i;
          for (var j = i + 1; j < a.length; j++) { cmp++; if (a[j] < a[m]) m = j; }
          if (m !== i) { var t = a[i]; a[i] = a[m]; a[m] = t; swp++; }
        }
        return { cmp: cmp, swp: swp };
      }},
      { name: "Merge Sort", est: "O(n log n)", fn: function (a) {
        var cmp = 0, swp = 0;
        function ms(l, r) {
          if (l >= r) return;
          var m = (l + r) >> 1; ms(l, m); ms(m + 1, r);
          var L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1), i = 0, j = 0, k = l;
          while (i < L.length && j < R.length) { cmp++; a[k++] = L[i] <= R[j] ? L[i++] : R[j++]; swp++; }
          while (i < L.length) { a[k++] = L[i++]; swp++; }
          while (j < R.length) { a[k++] = R[j++]; swp++; }
        }
        ms(0, a.length - 1);
        return { cmp: cmp, swp: swp };
      }},
      { name: "Quick Sort (Last Pivot)", est: "O(n log n) / O(n^2) sorted", fn: function (a) {
        var cmp = 0, swp = 0, st = [[0, a.length - 1]];
        while (st.length) {
          var top = st.pop(), lo = top[0], hi = top[1];
          if (lo >= hi) continue;
          var p = a[hi], i = lo - 1;
          for (var j = lo; j < hi; j++) { cmp++; if (a[j] <= p) { i++; var t = a[i]; a[i] = a[j]; a[j] = t; swp++; } }
          var tp = a[i + 1]; a[i + 1] = a[hi]; a[hi] = tp; swp++;
          var m = i + 1;
          if (m - lo < hi - m) { st.push([m + 1, hi]); st.push([lo, m - 1]); }
          else { st.push([lo, m - 1]); st.push([m + 1, hi]); }
        }
        return { cmp: cmp, swp: swp };
      }},
      { name: "Randomized Quick Sort", est: "Expected O(n log n)", fn: function (a) {
        var cmp = 0, swp = 0, st = [[0, a.length - 1]];
        while (st.length) {
          var top = st.pop(), lo = top[0], hi = top[1];
          if (lo >= hi) continue;
          var r = lo + Math.floor(Math.random() * (hi - lo + 1));
          var tr = a[r]; a[r] = a[hi]; a[hi] = tr; swp++;
          var p = a[hi], i = lo - 1;
          for (var j = lo; j < hi; j++) { cmp++; if (a[j] <= p) { i++; var t = a[i]; a[i] = a[j]; a[j] = t; swp++; } }
          var tp = a[i + 1]; a[i + 1] = a[hi]; a[hi] = tp; swp++;
          var m = i + 1;
          st.push([lo, m - 1]); st.push([m + 1, hi]);
        }
        return { cmp: cmp, swp: swp };
      }}
    ];

    function run() {
      var n = Math.max(100, Math.min(4000, Number(sizeEl.value) || 1000)), d = distSel.value;
      var base = gen(n, d);
      lastRows = ALGS.map(function (alg) {
        var t0 = performance.now(), r = alg.fn(base.slice());
        return { name: alg.name, est: alg.est, ms: performance.now() - t0, cmp: r.cmp, swp: r.swp };
      }).sort(function (a, b) { return a.cmp - b.cmp; });

      tableEl.innerHTML = '<table class="data-table"><thead><tr><th>Algorithm</th><th>Time (ms)</th><th>Comparisons</th><th>Swaps/Writes</th><th>Behavior</th></tr></thead><tbody>' +
        lastRows.map(function (r, idx) {
          return '<tr><td class="' + (idx === 0 ? "cell-path" : "") + '"><b>' + r.name + "</b></td><td>" + r.ms.toFixed(2) + "</td><td>" + r.cmp.toLocaleString() + "</td><td>" + r.swp.toLocaleString() + "</td><td>" + r.est + "</td></tr>";
        }).join("") + "</tbody></table>";
      noteEl.innerHTML = '<div class="note-label">Stress Lab Summary (n=' + n + ", " + d + ")</div>Fewest comparisons: <b>" + lastRows[0].name + "</b> (" + lastRows[0].cmp.toLocaleString() + "). Select <b>Sorted</b> input to observe Last-Pivot Quick Sort degrading to O(n^2).";
    }

    document.getElementById("bench-run").addEventListener("click", run);
    document.getElementById("bench-csv").addEventListener("click", function () {
      if (!lastRows.length) return;
      var csv = "Algorithm,TimeMs,Comparisons,Swaps,Behavior\n" + lastRows.map(function (r) {
        return '"' + r.name + '",' + r.ms.toFixed(3) + "," + r.cmp + "," + r.swp + ',"' + r.est + '"';
      }).join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = "strucmorph_benchmark.csv";
      a.click();
    });
    run();
  };
})(window.StrucMorph);
