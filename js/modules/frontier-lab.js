/* Frontier Lab: 2D Grid Pathfinding (BFS/DFS/Dijkstra/A*), Contest Pattern Trainer, & Custom JS Sandbox */
(function (SM) {
  var ROWS = 12, COLS = 22;
  var START = [5, 2], END = [5, 19];

  function key(r, c) { return r + "," + c; }

  function runGridAlg(alg, walls) {
    var visited = [];
    var seen = {};
    var prev = {};
    var startK = key(START[0], START[1]);
    var endK = key(END[0], END[1]);
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    function h(r, c) { return Math.abs(r - END[0]) + Math.abs(c - END[1]); }

    if (alg === "bfs" || alg === "dfs") {
      var bag = [START];
      seen[startK] = true;
      while (bag.length) {
        var cur = alg === "bfs" ? bag.shift() : bag.pop();
        var ck = key(cur[0], cur[1]);
        visited.push(cur);
        if (ck === endK) break;
        for (var i = 0; i < dirs.length; i++) {
          var nr = cur[0] + dirs[i][0], nc = cur[1] + dirs[i][1];
          var nk = key(nr, nc);
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !walls[nk] && !seen[nk]) {
            seen[nk] = true;
            prev[nk] = ck;
            bag.push([nr, nc]);
          }
        }
      }
    } else {
      // Dijkstra or A*
      var open = [{ r: START[0], c: START[1], g: 0, f: alg === "astar" ? h(START[0], START[1]) : 0 }];
      var dist = {};
      dist[startK] = 0;
      while (open.length) {
        open.sort(function (a, b) { return a.f - b.f; });
        var node = open.shift();
        var k = key(node.r, node.c);
        if (seen[k]) continue;
        seen[k] = true;
        visited.push([node.r, node.c]);
        if (k === endK) break;
        for (var d = 0; d < dirs.length; d++) {
          var rr = node.r + dirs[d][0], cc = node.c + dirs[d][1];
          var rk = key(rr, cc);
          if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && !walls[rk] && !seen[rk]) {
            var ng = node.g + 1;
            if (dist[rk] === undefined || ng < dist[rk]) {
              dist[rk] = ng;
              prev[rk] = k;
              open.push({ r: rr, c: cc, g: ng, f: ng + (alg === "astar" ? h(rr, cc) : 0) });
            }
          }
        }
      }
    }

    var path = [];
    if (seen[endK]) {
      var p = endK;
      while (p && p !== startK) {
        var sp = p.split(",").map(Number);
        path.unshift(sp);
        p = prev[p];
      }
    }
    return { visited: visited, path: path };
  }

  SM.modules.initFrontierLab = function () {
    /* ---- 1. 2D Grid Pathfinding ---- */
    var gridEl = document.getElementById("pf-grid");
    var algSel = document.getElementById("pf-alg");
    var runBtn = document.getElementById("pf-run");
    var cmpBtn = document.getElementById("pf-cmp");
    var clrBtn = document.getElementById("pf-clear");
    var statsEl = document.getElementById("pf-stats");
    var walls = { "3,9": true, "4,9": true, "5,9": true, "6,9": true, "7,9": true, "4,14": true, "5,14": true, "6,14": true };
    var painting = false;
    var timer = null;

    function buildGrid() {
      if (!gridEl) return;
      gridEl.innerHTML = "";
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var div = document.createElement("div");
          var k = key(r, c);
          div.className = "pf-cell";
          div.setAttribute("data-r", r);
          div.setAttribute("data-c", c);
          if (r === START[0] && c === START[1]) div.classList.add("start");
          else if (r === END[0] && c === END[1]) div.classList.add("end");
          else if (walls[k]) div.classList.add("wall");
          gridEl.appendChild(div);
        }
      }
    }

    function toggleCell(target) {
      if (!target || !target.classList.contains("pf-cell")) return;
      var r = Number(target.getAttribute("data-r"));
      var c = Number(target.getAttribute("data-c"));
      if ((r === START[0] && c === START[1]) || (r === END[0] && c === END[1])) return;
      var k = key(r, c);
      if (walls[k]) { delete walls[k]; target.classList.remove("wall"); }
      else { walls[k] = true; target.classList.add("wall"); }
    }

    if (gridEl) {
      buildGrid();
      gridEl.addEventListener("pointerdown", function (e) { painting = true; toggleCell(e.target); });
      gridEl.addEventListener("pointerover", function (e) { if (painting) toggleCell(e.target); });
      window.addEventListener("pointerup", function () { painting = false; });
    }

    function animatePath(alg) {
      if (timer) { clearInterval(timer); timer = null; }
      buildGrid();
      var res = runGridAlg(alg, walls);
      var vi = 0, pi = 0;
      timer = setInterval(function () {
        if (vi < res.visited.length) {
          var v = res.visited[vi++];
          var el = gridEl.querySelector('[data-r="' + v[0] + '"][data-c="' + v[1] + '"]');
          if (el && !el.classList.contains("start") && !el.classList.contains("end")) el.classList.add("visited");
        } else if (pi < res.path.length) {
          var p = res.path[pi++];
          var pe = gridEl.querySelector('[data-r="' + p[0] + '"][data-c="' + p[1] + '"]');
          if (pe && !pe.classList.contains("end")) pe.classList.add("path");
        } else {
          clearInterval(timer);
          timer = null;
          if (statsEl) {
            statsEl.innerHTML = '<b>' + alg.toUpperCase() + '</b> finished: Visited <b>' + res.visited.length + '</b> nodes | Path Length: <b>' + (res.path.length || "No Path") + '</b>';
          }
        }
      }, 12);
    }

    if (runBtn && algSel) runBtn.addEventListener("click", function () { animatePath(algSel.value); });
    if (clrBtn) clrBtn.addEventListener("click", function () {
      if (timer) { clearInterval(timer); timer = null; }
      walls = {};
      buildGrid();
      if (statsEl) statsEl.textContent = "Walls cleared. Click or drag on the grid to draw obstacles.";
    });
    if (cmpBtn && statsEl) {
      cmpBtn.addEventListener("click", function () {
        var algs = ["bfs", "dfs", "dijkstra", "astar"];
        var rows = algs.map(function (a) {
          var r = runGridAlg(a, walls);
          return '<tr><td><b>' + a.toUpperCase() + '</b></td><td>' + r.visited.length + '</td><td>' + (r.path.length || "None") + '</td></tr>';
        }).join("");
        statsEl.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Algorithm</th><th>Visited Nodes</th><th>Path Length</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      });
    }

    /* ---- 2. Interview & Contest Pattern Trainer ---- */
    var patSel = document.getElementById("pat-type");
    var patInp = document.getElementById("pat-input");
    var patK = document.getElementById("pat-k");
    var patBtn = document.getElementById("pat-run");
    var patOut = document.getElementById("pat-out");

    function runPattern() {
      if (!patSel || !patOut) return;
      var nums = (patInp.value || "2, 1, 5, 1, 3, 2").split(/[\s,]+/).map(Number).filter(function (x) { return !isNaN(x); }).slice(0, 12);
      var kVal = Number(patK.value) || 3;
      var mode = patSel.value;

      if (mode === "window") {
        var k = Math.max(1, Math.min(kVal, nums.length));
        var best = -Infinity, bestIdx = 0, rows = "";
        for (var i = 0; i <= nums.length - k; i++) {
          var slice = nums.slice(i, i + k);
          var sum = slice.reduce(function (s, x) { return s + x; }, 0);
          if (sum > best) { best = sum; bestIdx = i; }
          rows += '<tr><td>[' + i + '..' + (i + k - 1) + ']</td><td><code>[' + slice.join(", ") + ']</code></td><td><b>' + sum + '</b></td></tr>';
        }
        patOut.innerHTML = '<div class="note-box" style="margin-bottom:8px;">Best window of size <b>k=' + k + '</b>: <code>[' + nums.slice(bestIdx, bestIdx + k).join(", ") + ']</code> with max sum <b>' + best + '</b> (O(n) Sliding Window).</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Range</th><th>Window</th><th>Sum</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      } else if (mode === "twoptr") {
        var sorted = nums.slice().sort(function (a, b) { return a - b; });
        var l = 0, r = sorted.length - 1, log = "", found = null;
        while (l < r) {
          var s = sorted[l] + sorted[r];
          log += '<tr><td>L=' + l + ' (' + sorted[l] + ')</td><td>R=' + r + ' (' + sorted[r] + ')</td><td>' + s + '</td><td>' + (s === kVal ? "MATCH!" : s < kVal ? "L++" : "R--") + '</td></tr>';
          if (s === kVal) { found = [sorted[l], sorted[r]]; break; }
          if (s < kVal) l++; else r--;
        }
        patOut.innerHTML = '<div class="note-box" style="margin-bottom:8px;">Target <b>' + kVal + '</b> on sorted <code>[' + sorted.join(", ") + ']</code>: ' + (found ? '<b>Found [' + found.join(", ") + ']</b>' : 'No pair found') + '.</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Left</th><th>Right</th><th>Sum</th><th>Action</th></tr></thead><tbody>' + log + '</tbody></table></div>';
      } else {
        // Monotonic Stack - Next Greater Element
        var res = new Array(nums.length).fill(-1);
        var st = [];
        for (var j = 0; j < nums.length; j++) {
          while (st.length && nums[st[st.length - 1]] < nums[j]) {
            res[st.pop()] = nums[j];
          }
          st.push(j);
        }
        var ngeRows = nums.map(function (v, idx) {
          return '<tr><td>' + idx + '</td><td><b>' + v + '</b></td><td><code>' + res[idx] + '</code></td></tr>';
        }).join("");
        patOut.innerHTML = '<div class="note-box" style="margin-bottom:8px;"><b>Monotonic Stack (Next Greater Element)</b> solved in O(n).</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Index</th><th>Value</th><th>Next Greater</th></tr></thead><tbody>' + ngeRows + '</tbody></table></div>';
      }
    }
    if (patBtn) patBtn.addEventListener("click", runPattern);
    if (patSel) patSel.addEventListener("change", runPattern);
    runPattern();

    /* ---- 3. Custom Code Sandbox ---- */
    var codeArea = document.getElementById("sb-code");
    var sbInp = document.getElementById("sb-input");
    var sbRun = document.getElementById("sb-run");
    var sbBars = document.getElementById("sb-bars");
    var sbStat = document.getElementById("sb-stat");
    var sbTimer = null;

    function drawBars(arr, cmpPair, swpPair) {
      if (!sbBars) return;
      var maxV = Math.max.apply(null, arr.concat([1]));
      sbBars.innerHTML = arr.map(function (v, i) {
        var h = Math.max(10, Math.round((v / maxV) * 100));
        var cls = "sandbox-bar";
        if (swpPair && (i === swpPair[0] || i === swpPair[1])) cls += " swp";
        else if (cmpPair && (i === cmpPair[0] || i === cmpPair[1])) cls += " cmp";
        return '<div class="' + cls + '" style="height:' + h + '%;" title="' + v + '"></div>';
      }).join("");
    }

    if (sbRun && codeArea && sbInp) {
      var initArr = [42, 18, 75, 11, 56, 29, 63, 7];
      drawBars(initArr);
      sbRun.addEventListener("click", function () {
        if (sbTimer) { clearInterval(sbTimer); sbTimer = null; }
        var arr = (sbInp.value || "42, 18, 75, 11, 56, 29, 63, 7").split(/[\s,]+/).map(Number).filter(function (x) { return !isNaN(x); }).slice(0, 20);
        if (arr.length < 2) return;
        var trace = [];
        var ops = 0, cmps = 0, swps = 0;
        function guard() { if (++ops > 4000) throw new Error("Step limit (4000) reached."); }
        function compare(i, j) {
          guard(); cmps++;
          trace.push({ a: arr.slice(), c: [i, j], s: null });
          return arr[i] - arr[j];
        }
        function swap(i, j) {
          guard(); swps++;
          var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
          trace.push({ a: arr.slice(), c: null, s: [i, j] });
        }
        try {
          var fn = new Function("arr", "compare", "swap", codeArea.value);
          fn(arr, compare, swap);
          trace.push({ a: arr.slice(), c: null, s: null });
          if (sbStat) sbStat.innerHTML = 'Recorded <b>' + trace.length + '</b> frames | Comparisons: <b>' + cmps + '</b> | Swaps: <b>' + swps + '</b>';
          var ti = 0;
          sbTimer = setInterval(function () {
            if (ti >= trace.length) { clearInterval(sbTimer); sbTimer = null; return; }
            var f = trace[ti++];
            drawBars(f.a, f.c, f.s);
          }, 90);
        } catch (err) {
          if (sbStat) sbStat.innerHTML = '<span style="color:#ef4444;">Error: ' + (err.message || err) + '</span>';
        }
      });
    }
  };
})(window.StrucMorph);
