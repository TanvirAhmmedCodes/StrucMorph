/* Advanced Studio: Custom Huffman/Knapsack Labs, What-If Sensitivity, Step Prediction, Progress Dashboard, Cheat Sheet & Preset Bookmarks */
(function (SM) {
  var PRESET_KEY = "strucmorph_class_presets";
  var QUIZ_STATS_KEY = "strucmorph_quiz_stats";

  function esc(s) {
    return SM.core.escapeHtml ? SM.core.escapeHtml(String(s)) : String(s);
  }

  function isDark() {
    return document.body.classList.contains("dark-theme");
  }

  /* ---- 1. Custom Huffman Tree Builder ---- */
  function buildHuffman(pairs) {
    var nodes = pairs.map(function (p, idx) {
      return { id: "L" + idx, ch: p.ch, freq: p.freq, left: null, right: null };
    });
    if (!nodes.length) return null;
    if (nodes.length === 1) {
      return { root: nodes[0], codes: (function () { var o = {}; o[nodes[0].ch] = "0"; return o; })() };
    }
    var seq = 0;
    while (nodes.length > 1) {
      nodes.sort(function (a, b) { return a.freq - b.freq; });
      var a = nodes.shift();
      var b = nodes.shift();
      nodes.push({ id: "N" + (seq++), ch: null, freq: a.freq + b.freq, left: a, right: b });
    }
    var codes = {};
    function walk(node, path) {
      if (!node) return;
      if (!node.left && !node.right) { codes[node.ch] = path || "0"; return; }
      walk(node.left, path + "0");
      walk(node.right, path + "1");
    }
    walk(nodes[0], "");
    return { root: nodes[0], codes: codes };
  }

  function renderHuffmanSvg(root) {
    if (!root) return "";
    var dark = isDark();
    var txt = dark ? "#f8fafc" : "#0f172a";
    var bg = dark ? "#151b26" : "#ffffff";
    var bd = dark ? "#475569" : "#cbd5e1";

    var positions = [];
    var edges = [];
    var leafX = 0;
    function layout(node, depth) {
      if (!node) return null;
      var pos = { node: node, depth: depth, x: 0, y: 34 + depth * 58 };
      if (!node.left && !node.right) {
        pos.x = 46 + leafX * 84;
        leafX++;
      } else {
        var lp = layout(node.left, depth + 1);
        var rp = layout(node.right, depth + 1);
        pos.x = lp && rp ? (lp.x + rp.x) / 2 : (lp ? lp.x : rp.x);
        if (lp) edges.push({ x1: pos.x, y1: pos.y, x2: lp.x, y2: lp.y, bit: "0" });
        if (rp) edges.push({ x1: pos.x, y1: pos.y, x2: rp.x, y2: rp.y, bit: "1" });
      }
      positions.push(pos);
      return pos;
    }
    layout(root, 0);
    var maxDepth = positions.reduce(function (m, p) { return Math.max(m, p.depth); }, 0);
    var w = Math.max(360, leafX * 84 + 32);
    var h = Math.max(150, 74 + maxDepth * 58);

    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;max-height:280px;height:auto;display:block;">';
    edges.forEach(function (e) {
      var mx = (e.x1 + e.x2) / 2;
      var my = (e.y1 + e.y2) / 2 - 4;
      svg += '<line x1="' + e.x1 + '" y1="' + e.y1 + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="' + (e.bit === "0" ? "#38bdf8" : "#f59e0b") + '" stroke-width="2"/>';
      svg += '<text x="' + mx + '" y="' + my + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (e.bit === "0" ? "#38bdf8" : "#f59e0b") + '">' + e.bit + '</text>';
    });
    positions.forEach(function (p) {
      var isLeaf = !p.node.left && !p.node.right;
      if (isLeaf) {
        svg += '<rect x="' + (p.x - 28) + '" y="' + (p.y - 15) + '" width="56" height="30" rx="7" fill="' + (dark ? "rgba(34,197,94,0.2)" : "#dcfce7") + '" stroke="#22c55e" stroke-width="1.8"/>';
        svg += '<text x="' + p.x + '" y="' + (p.y + 4) + '" text-anchor="middle" font-size="11" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">' + esc(p.node.ch) + ':' + p.node.freq + '</text>';
      } else {
        svg += '<circle cx="' + p.x + '" cy="' + p.y + '" r="16" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.8"/>';
        svg += '<text x="' + p.x + '" y="' + (p.y + 4) + '" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">' + p.node.freq + '</text>';
      }
    });
    svg += '</svg>';
    return svg;
  }

  /* ---- 2. What-If Sort Counter ---- */
  function countSortOps(alg, arr) {
    var a = arr.slice(), cmp = 0, swp = 0, n = a.length;
    function swap(i, j) { var t = a[i]; a[i] = a[j]; a[j] = t; swp++; }
    if (alg === "insertion") {
      for (var j = 1; j < n; j++) {
        var key = a[j], i = j - 1;
        while (i >= 0) {
          cmp++;
          if (a[i] > key) { a[i + 1] = a[i]; swp++; i--; }
          else break;
        }
        a[i + 1] = key;
      }
    } else if (alg === "bubble") {
      for (var b = 0; b < n - 1; b++) {
        var swapped = false;
        for (var k = 0; k < n - 1 - b; k++) {
          cmp++;
          if (a[k] > a[k + 1]) { swap(k, k + 1); swapped = true; }
        }
        if (!swapped) break;
      }
    } else if (alg === "selection") {
      for (var s = 0; s < n - 1; s++) {
        var m = s;
        for (var r = s + 1; r < n; r++) {
          cmp++;
          if (a[r] < a[m]) m = r;
        }
        if (m !== s) swap(s, m);
      }
    } else if (alg === "merge") {
      function msort(lo, hi) {
        if (lo >= hi) return;
        var mid = (lo + hi) >> 1;
        msort(lo, mid); msort(mid + 1, hi);
        var tmp = [], p = lo, q = mid + 1;
        while (p <= mid && q <= hi) {
          cmp++;
          if (a[p] <= a[q]) tmp.push(a[p++]); else tmp.push(a[q++]);
          swp++;
        }
        while (p <= mid) { tmp.push(a[p++]); swp++; }
        while (q <= hi) { tmp.push(a[q++]); swp++; }
        for (var x = 0; x < tmp.length; x++) a[lo + x] = tmp[x];
      }
      msort(0, n - 1);
    } else if (alg === "quick") {
      function qsort(lo, hi) {
        if (lo >= hi) return;
        var pv = a[hi], qi = lo - 1;
        for (var qj = lo; qj < hi; qj++) {
          cmp++;
          if (a[qj] <= pv) { qi++; swap(qi, qj); }
        }
        swap(qi + 1, hi);
        var mid = qi + 1;
        qsort(lo, mid - 1); qsort(mid + 1, hi);
      }
      qsort(0, n - 1);
    } else if (alg === "heap") {
      function heapify(sz, root) {
        var best = root, l = 2 * root + 1, r = 2 * root + 2;
        if (l < sz) { cmp++; if (a[l] > a[best]) best = l; }
        if (r < sz) { cmp++; if (a[r] > a[best]) best = r; }
        if (best !== root) { swap(root, best); heapify(sz, best); }
      }
      for (var h = Math.floor(n / 2) - 1; h >= 0; h--) heapify(n, h);
      for (var end = n - 1; end > 0; end--) { swap(0, end); heapify(end, 0); }
    }
    return { cmp: cmp, swp: swp };
  }

  /* ---- 3. Step Prediction Challenges ---- */
  var PREDICT_BANK = [
    {
      q: "Insertion Sort on [1, 10, 23, 5, 2], next key = 5. Which index (1-indexed) will 5 be inserted into?",
      opts: ["Index 1", "Index 2", "Index 3", "Index 4"],
      ans: 1,
      exp: "23 and 10 shift right because both are > 5. 1 <= 5 stops the loop, so key = 5 drops into Index 2."
    },
    {
      q: "Quick Sort (Lomuto, last pivot = 6) on [2, 5, 8, 3, 9, 4, 1, 7, 10, 6]. Where does pivot 6 land?",
      opts: ["Index 4", "Index 5", "Index 6", "Index 7"],
      ans: 2,
      exp: "There are 5 elements <= 6 (2, 5, 3, 4, 1), so pivot 6 swaps into 1-indexed position 6."
    },
    {
      q: "In a 1-indexed Max-Heap array, if a node is at index 4, what are its Left and Right children?",
      opts: ["6 and 7", "8 and 9", "9 and 10", "5 and 6"],
      ans: 1,
      exp: "In 1-indexed binary heaps: Left = 2i = 8 and Right = 2i + 1 = 9."
    },
    {
      q: "Merge Sort merges L = [6, 18] and R = [1, 9] with sentinel INF. Which value is written first?",
      opts: ["6", "18", "1", "9"],
      ans: 2,
      exp: "Compare L[0] = 6 with R[0] = 1. Since 1 < 6, 1 is copied to the output first."
    },
    {
      q: "Huffman Coding merges the two lowest frequencies first. From {a:45, b:13, c:12, d:16, e:9, f:5}, which pair merges first?",
      opts: ["c(12) + b(13)", "f(5) + e(9)", "d(16) + a(45)", "e(9) + c(12)"],
      ans: 1,
      exp: "f(5) and e(9) are the two smallest frequencies, forming an internal node of weight 14."
    }
  ];

  /* ---- 4. Print-Ready Complexity Cheat Sheet ---- */
  function openCheatSheet() {
    var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>StrucMorph - DSA Complexity Cheat Sheet</title>' +
      '<style>body{font-family:Inter,Arial,sans-serif;max-width:860px;margin:24px auto;padding:0 20px;color:#0f172a;line-height:1.5;}' +
      'h1{margin:0 0 4px;font-size:1.6rem;}p.sub{margin:0 0 18px;color:#475569;font-size:0.9rem;}' +
      'table{width:100%;border-collapse:collapse;margin-bottom:20px;font-size:0.86rem;}' +
      'th,td{border:1px solid #cbd5e1;padding:7px 10px;text-align:left;}th{background:#f1f5f9;}' +
      '.btn{padding:8px 14px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-bottom:14px;}' +
      '@media print{.btn{display:none;}}</style></head><body>' +
      '<button class="btn" onclick="window.print()">Print / Save as PDF</button>' +
      '<h1>StrucMorph - DSA Complexity Cheat Sheet</h1>' +
      '<p class="sub">Prepared for quick revision | &copy; 2026 MD Tanvir Ahmmed &middot; TANVIR. All rights reserved. (BUBT CSE)</p>' +
      '<h3>Sorting Algorithms</h3><table><thead><tr><th>Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th></tr></thead><tbody>' +
      '<tr><td>Insertion Sort</td><td>O(n)</td><td>O(n^2)</td><td>O(n^2)</td><td>O(1)</td><td>Yes</td></tr>' +
      '<tr><td>Selection Sort</td><td>O(n^2)</td><td>O(n^2)</td><td>O(n^2)</td><td>O(1)</td><td>No</td></tr>' +
      '<tr><td>Bubble Sort</td><td>O(n)</td><td>O(n^2)</td><td>O(n^2)</td><td>O(1)</td><td>Yes</td></tr>' +
      '<tr><td>Merge Sort</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(n)</td><td>Yes</td></tr>' +
      '<tr><td>Quick Sort</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(n^2)</td><td>O(lg n)</td><td>No</td></tr>' +
      '<tr><td>Heap Sort</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(n lg n)</td><td>O(1)</td><td>No</td></tr>' +
      '<tr><td>Counting Sort</td><td>O(n+k)</td><td>O(n+k)</td><td>O(n+k)</td><td>O(k)</td><td>Yes</td></tr>' +
      '<tr><td>Radix Sort</td><td>O(d(n+k))</td><td>O(d(n+k))</td><td>O(d(n+k))</td><td>O(n+k)</td><td>Yes</td></tr></tbody></table>' +
      '<h3>Graphs, Greedy &amp; DP</h3><table><thead><tr><th>Algorithm</th><th>Time</th><th>Space</th><th>Key Property</th></tr></thead><tbody>' +
      '<tr><td>BFS / DFS</td><td>O(V + E)</td><td>O(V)</td><td>Unweighted shortest path / Traversal</td></tr>' +
      '<tr><td>Dijkstra</td><td>O((V + E) lg V)</td><td>O(V)</td><td>Non-negative edge weights</td></tr>' +
      '<tr><td>Bellman-Ford</td><td>O(V * E)</td><td>O(V)</td><td>Negative weights &amp; cycle detection</td></tr>' +
      '<tr><td>Kruskal / Prim MST</td><td>O(E lg V)</td><td>O(V + E)</td><td>Minimum Spanning Tree</td></tr>' +
      '<tr><td>Ford-Fulkerson / Edmonds-Karp</td><td>O(V * E^2)</td><td>O(V + E)</td><td>Max-Flow / Residual Graph G_f</td></tr>' +
      '<tr><td>Huffman Coding</td><td>O(n lg n)</td><td>O(n)</td><td>Optimal prefix-free binary code</td></tr>' +
      '<tr><td>0/1 Knapsack (DP)</td><td>O(n * W)</td><td>O(n * W)</td><td>Optimal substructure + overlapping</td></tr>' +
      '<tr><td>Fractional Knapsack (Greedy)</td><td>O(n lg n)</td><td>O(1)</td><td>Sort by value / weight ratio</td></tr></tbody></table>' +
      '<h3>Order of Growth</h3><p><code>1 &lt;&lt; lg n &lt;&lt; n &lt;&lt; n lg n &lt;&lt; n^2 &lt;&lt; n^3 &lt;&lt; 2^n &lt;&lt; n!</code></p>' +
      '<h3>Master Theorem: T(n) = aT(n/b) + f(n)</h3>' +
      '<ul><li>Case 1: f(n) = O(n^(log_b a - e)) &rarr; Theta(n^(log_b a))</li>' +
      '<li>Case 2: f(n) = Theta(n^(log_b a)) &rarr; Theta(n^(log_b a) * lg n)</li>' +
      '<li>Case 3: f(n) = Omega(n^(log_b a + e)) &rarr; Theta(f(n))</li></ul></body></html>';
    var win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
    } else {
      var blob = new Blob([html], { type: "text/html" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "StrucMorph-DSA-Cheat-Sheet.html";
      a.click();
    }
  }

  /* ---- 5. Class Preset Bookmarks ---- */
  function loadPresets() {
    try { return JSON.parse(localStorage.getItem(PRESET_KEY) || "[]"); } catch (e) { return []; }
  }
  function savePresets(list) {
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(list)); } catch (e) {}
  }

  SM.modules.initAdvancedStudio = function () {
    // Huffman custom lab
    var hufInp = document.getElementById("adv-huf-input");
    var hufBtn = document.getElementById("adv-huf-run");
    var hufOut = document.getElementById("adv-huf-out");
    function runHuf() {
      if (!hufInp || !hufOut) return;
      var pairs = (hufInp.value || "").split(",").map(function (tok) {
        var parts = tok.split(":");
        if (parts.length !== 2) return null;
        var ch = parts[0].trim();
        var freq = Number(parts[1].trim());
        return ch && freq > 0 ? { ch: ch, freq: freq } : null;
      }).filter(Boolean).slice(0, 10);
      if (!pairs.length) {
        hufOut.innerHTML = '<div class="note-box">Enter format like <code>a:45, b:13, c:12, d:16</code>.</div>';
        return;
      }
      var res = buildHuffman(pairs);
      var totalFreq = pairs.reduce(function (s, p) { return s + p.freq; }, 0);
      var fixedBits = Math.max(1, Math.ceil(Math.log(pairs.length) / Math.LN2)) * totalFreq;
      var varBits = pairs.reduce(function (s, p) { return s + p.freq * res.codes[p.ch].length; }, 0);
      var savePct = fixedBits > 0 ? (((fixedBits - varBits) / fixedBits) * 100).toFixed(1) : "0.0";
      var rows = pairs.map(function (p) {
        return '<tr><td><b>' + esc(p.ch) + '</b></td><td>' + p.freq + '</td><td><code>' + res.codes[p.ch] + '</code></td><td>' + (p.freq * res.codes[p.ch].length) + '</td></tr>';
      }).join("");
      hufOut.innerHTML = renderHuffmanSvg(res.root) +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">' +
          '<span class="badge">Fixed: ' + fixedBits + ' bits</span>' +
          '<span class="badge badge-green">Huffman: ' + varBits + ' bits (-' + savePct + '%)</span>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Char</th><th>Freq</th><th>Code</th><th>Total Bits</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    if (hufBtn) hufBtn.addEventListener("click", runHuf);
    runHuf();

    // Fractional Knapsack custom lab
    var knCap = document.getElementById("adv-kn-cap");
    var knInp = document.getElementById("adv-kn-input");
    var knBtn = document.getElementById("adv-kn-run");
    var knOut = document.getElementById("adv-kn-out");
    function runKn() {
      if (!knCap || !knInp || !knOut) return;
      var cap = Math.max(1, Number(knCap.value) || 10);
      var items = (knInp.value || "").split(",").map(function (tok, i) {
        var p = tok.split(":");
        if (p.length !== 2) return null;
        var val = Number(p[0].trim()), wt = Number(p[1].trim());
        return val > 0 && wt > 0 ? { id: "Item " + (i + 1), val: val, wt: wt, ratio: val / wt } : null;
      }).filter(Boolean).sort(function (a, b) { return b.ratio - a.ratio; });
      var rem = cap, total = 0;
      var rows = items.map(function (it) {
        var take = Math.min(rem, it.wt);
        var frac = take / it.wt;
        var gain = it.val * frac;
        rem -= take;
        total += gain;
        return '<tr><td><b>' + it.id + '</b></td><td>' + it.val + '</td><td>' + it.wt + '</td><td>' + it.ratio.toFixed(2) + '</td><td>' + (frac * 100).toFixed(0) + '%</td><td><b>' + gain.toFixed(2) + '</b></td></tr>';
      }).join("");
      knOut.innerHTML = '<div class="note-box" style="margin-bottom:10px;">Max Greedy Value for Capacity <b>' + cap + '</b>: <b>' + total.toFixed(2) + '</b></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Item</th><th>Value</th><th>Weight</th><th>v/w</th><th>Taken</th><th>Gain</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    if (knBtn) knBtn.addEventListener("click", runKn);
    runKn();

    // What-If Input Sensitivity
    var wiAlg = document.getElementById("adv-wi-alg");
    var wiSize = document.getElementById("adv-wi-size");
    var wiBtn = document.getElementById("adv-wi-run");
    var wiOut = document.getElementById("adv-wi-out");
    function runWhatIf() {
      if (!wiAlg || !wiSize || !wiOut) return;
      var alg = wiAlg.value || "insertion";
      var n = Math.min(80, Math.max(8, Number(wiSize.value) || 24));
      var sorted = [], rev = [], rand = [];
      for (var i = 1; i <= n; i++) {
        sorted.push(i);
        rev.push(n - i + 1);
        rand.push(i);
      }
      for (var k = rand.length - 1; k > 0; k--) {
        var r = Math.floor(Math.random() * (k + 1));
        var t = rand[k]; rand[k] = rand[r]; rand[r] = t;
      }
      var res = [
        { label: "Already Sorted (Best)", stats: countSortOps(alg, sorted), col: "#22c55e" },
        { label: "Random Input (Avg)", stats: countSortOps(alg, rand), col: "#38bdf8" },
        { label: "Reverse Sorted (Worst)", stats: countSortOps(alg, rev), col: "#ef4444" }
      ];
      var maxCmp = Math.max(1, res[0].stats.cmp, res[1].stats.cmp, res[2].stats.cmp);
      wiOut.innerHTML = res.map(function (row) {
        var pct = Math.max(6, Math.round((row.stats.cmp / maxCmp) * 100));
        return '<div style="margin-bottom:10px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:4px;">' +
            '<b>' + row.label + '</b>' +
            '<span style="font-family:var(--font-mono);">' + row.stats.cmp + ' comparisons | ' + row.stats.swp + ' writes/swaps</span>' +
          '</div>' +
          '<div style="height:12px;border-radius:999px;background:var(--bg-subtle);border:1px solid var(--border);overflow:hidden;">' +
            '<div style="height:100%;width:' + pct + '%;background:' + row.col + ';border-radius:999px;"></div>' +
          '</div>' +
        '</div>';
      }).join("");
    }
    if (wiBtn) wiBtn.addEventListener("click", runWhatIf);
    if (wiAlg) wiAlg.addEventListener("change", runWhatIf);
    runWhatIf();

    // Active Learning Step Prediction Challenge
    var predOut = document.getElementById("adv-pred-out");
    var pIdx = 0, pStreak = 0;
    function renderPredict() {
      if (!predOut) return;
      var item = PREDICT_BANK[pIdx % PREDICT_BANK.length];
      predOut.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
        '<span class="badge badge-amber">Challenge #' + (pIdx + 1) + '</span>' +
        '<span class="badge badge-green">Streak: ' + pStreak + '</span></div>' +
        '<p style="margin:6px 0 10px;font-weight:600;">' + esc(item.q) + '</p>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">' +
          item.opts.map(function (o, idx) {
            return '<button type="button" class="btn adv-pred-opt" data-pi="' + idx + '">' + esc(o) + '</button>';
          }).join("") +
        '</div><div id="adv-pred-fb" style="margin-top:10px;"></div>';
      predOut.querySelectorAll(".adv-pred-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var picked = Number(btn.getAttribute("data-pi"));
          predOut.querySelectorAll(".adv-pred-opt").forEach(function (b) { b.disabled = true; });
          if (picked === item.ans) { pStreak++; btn.classList.add("correct"); }
          else { pStreak = 0; btn.classList.add("wrong"); }
          document.getElementById("adv-pred-fb").innerHTML = '<div class="note-box">' + (picked === item.ans ? "<b>Correct!</b> " : "<b>Not quite.</b> ") + esc(item.exp) +
            ' <button type="button" class="btn btn-sm btn-primary" style="margin-left:8px;" id="adv-pred-next">Next Challenge</button></div>';
          document.getElementById("adv-pred-next").addEventListener("click", function () { pIdx++; renderPredict(); });
        });
      });
    }
    renderPredict();

    // Progress Dashboard & Cheat Sheet
    var dashOut = document.getElementById("adv-dash-out");
    var cheatBtn = document.getElementById("adv-cheat-btn");
    function renderDash() {
      if (!dashOut) return;
      var doneCount = 0;
      try {
        var raw = localStorage.getItem("strucmorph_progress") || "[]";
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) doneCount = arr.length;
      } catch (e) {}
      var qStats = { sessions: 0, totalCorrect: 0, totalQ: 0, weak: {} };
      try {
        var qs = JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) || "null");
        if (qs) qStats = qs;
      } catch (e) {}
      var acc = qStats.totalQ > 0 ? Math.round((qStats.totalCorrect / qStats.totalQ) * 100) : 0;
      var weakList = Object.keys(qStats.weak || {});
      dashOut.innerHTML = '<div class="kpi-grid" style="margin:0 0 12px;">' +
        '<div class="kpi-box"><div class="kpi-val">' + doneCount + ' / 64</div><div class="kpi-lbl">Topics Completed</div></div>' +
        '<div class="kpi-box"><div class="kpi-val">' + qStats.sessions + '</div><div class="kpi-lbl">Quiz Sessions</div></div>' +
        '<div class="kpi-box"><div class="kpi-val">' + acc + '%</div><div class="kpi-lbl">Quiz Accuracy</div></div>' +
      '</div>' +
      '<div class="note-box"><div class="note-label">Weak Topics</div>' +
        (weakList.length ? weakList.map(function (w) { return '<span class="badge badge-amber" style="margin:2px 4px 0 0;">' + esc(w) + ' (' + qStats.weak[w] + ')</span>'; }).join("") : "No weak topics recorded yet. Complete a Step Quiz session to populate this.") +
      '</div>';
    }
    renderDash();
    if (cheatBtn) cheatBtn.addEventListener("click", openCheatSheet);

    // Class Preset Bookmarks
    var prName = document.getElementById("adv-pr-name");
    var prView = document.getElementById("adv-pr-view");
    var prSave = document.getElementById("adv-pr-save");
    var prExport = document.getElementById("adv-pr-export");
    var prList = document.getElementById("adv-pr-list");
    function renderPresets() {
      if (!prList) return;
      var list = loadPresets();
      if (!list.length) {
        prList.innerHTML = '<div style="font-size:0.84rem;color:var(--text-muted);">No saved class presets yet. Save a topic setup above for instant 1-click recall.</div>';
        return;
      }
      prList.innerHTML = list.map(function (p, i) {
        return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">' +
          '<div><b>' + esc(p.name) + '</b> <span class="badge">' + esc(p.view) + '</span> <span class="badge">' + esc(p.lang.toUpperCase()) + '</span></div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="btn btn-sm btn-primary" data-pr-load="' + i + '">Open</button>' +
            '<button type="button" class="btn btn-sm" data-pr-del="' + i + '">Delete</button>' +
          '</div></div>';
      }).join("");
      prList.querySelectorAll("[data-pr-load]").forEach(function (b) {
        b.addEventListener("click", function () {
          var p = loadPresets()[Number(b.getAttribute("data-pr-load"))];
          if (!p) return;
          if (SM.core.setLang) SM.core.setLang(p.lang || "en");
          SM.core.switchView(p.view || "walkthrough");
        });
      });
      prList.querySelectorAll("[data-pr-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          var arr = loadPresets();
          arr.splice(Number(b.getAttribute("data-pr-del")), 1);
          savePresets(arr);
          renderPresets();
        });
      });
    }
    if (prSave) {
      prSave.addEventListener("click", function () {
        var name = (prName && prName.value.trim()) || "Class Preset";
        var view = (prView && prView.value) || "walkthrough";
        var lang = SM.core.getLang ? SM.core.getLang() : "en";
        var list = loadPresets();
        list.unshift({ name: name, view: view, lang: lang });
        savePresets(list.slice(0, 20));
        if (prName) prName.value = "";
        renderPresets();
      });
    }
    if (prExport) {
      prExport.addEventListener("click", function () {
        var blob = new Blob([JSON.stringify(loadPresets(), null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "strucmorph-class-presets.json";
        a.click();
      });
    }
    renderPresets();
    document.addEventListener("sm:quizdone", renderDash);
  };
})(window.StrucMorph);
