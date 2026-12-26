/* DP, Greedy, Divide & Conquer, and Number Theory View Controller */
(function (SM) {
  SM.modules.initDpGreedyView = function () {
    var modeSel = document.getElementById("dp-mode");
    var inputsEl = document.getElementById("dp-inputs");
    var runBtn = document.getElementById("dp-run");
    var stage = document.getElementById("dp-stage");
    var noteEl = document.getElementById("dp-note");
    if (!modeSel || !stage) return;

    function renderInputs() {
      var m = modeSel.value;
      if (m === "knapsack") inputsEl.innerHTML = '<div class="field"><label>Weights</label><input type="text" id="dp-w" value="2, 3, 4, 5" style="width:130px"></div><div class="field"><label>Values</label><input type="text" id="dp-v" value="3, 4, 5, 6" style="width:130px"></div><div class="field"><label>Cap W</label><input type="number" id="dp-cap" value="8" min="1" max="15" style="width:74px"></div>';
      else if (m === "lcs") inputsEl.innerHTML = '<div class="field"><label>String X</label><input type="text" id="dp-s1" value="ABCBDAB" maxlength="10" style="width:130px"></div><div class="field"><label>String Y</label><input type="text" id="dp-s2" value="BDCABA" maxlength="10" style="width:130px"></div>';
      else if (m === "rod") inputsEl.innerHTML = '<div class="field"><label>Prices (1..n)</label><input type="text" id="dp-prices" value="1, 5, 8, 9, 10, 17, 17, 20" style="width:220px"></div>';
      else if (m === "activity") inputsEl.innerHTML = '<div class="field"><label>Intervals (s-e, ...)</label><input type="text" id="dp-acts" value="1-4, 3-5, 0-6, 5-7, 3-9, 5-9, 6-10, 8-11" style="width:290px"></div>';
      else if (m === "frac_knap") inputsEl.innerHTML = '<div class="field"><label>Weights</label><input type="text" id="dp-fw" value="10, 20, 30" style="width:115px"></div><div class="field"><label>Values</label><input type="text" id="dp-fv" value="60, 100, 120" style="width:125px"></div><div class="field"><label>Cap</label><input type="number" id="dp-fc" value="50" style="width:78px"></div>';
      else if (m === "coin") inputsEl.innerHTML = '<div class="field"><label>Coins</label><input type="text" id="dp-coins" value="1, 3, 4" style="width:140px"></div><div class="field"><label>Target Amount</label><input type="number" id="dp-amt" value="6" min="1" max="30" style="width:90px"></div>';
      else if (m === "lis") inputsEl.innerHTML = '<div class="field"><label>Sequence</label><input type="text" id="dp-lis-arr" value="10, 9, 2, 5, 3, 7, 101, 18" style="width:240px"></div>';
      else if (m === "kadane") inputsEl.innerHTML = '<div class="field"><label>Array</label><input type="text" id="dp-kad" value="-2, 1, -3, 4, -1, 2, 1, -5, 4" style="width:245px"></div>';
      else inputsEl.innerHTML = '<div class="field"><label>Limit N (10-120)</label><input type="number" id="dp-n" value="60" min="10" max="120" style="width:100px"></div>';
    }

    function run() {
      var m = modeSel.value;
      if (m === "knapsack") {
        var wt = SM.core.parseNums(document.getElementById("dp-w").value, 8);
        var val = SM.core.parseNums(document.getElementById("dp-v").value, wt.length);
        var W = Math.max(1, Math.min(15, Number(document.getElementById("dp-cap").value) || 8));
        var res = SM.algorithms.dp.knapsack01(wt, val, W);
        var h = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Item \\ W</th>';
        for (var w = 0; w <= W; w++) h += "<th>" + w + "</th>";
        h += "</tr></thead><tbody>";
        for (var i = 0; i <= res.n; i++) {
          h += "<tr><td><b>" + (i === 0 ? "0" : "#" + i + " (w=" + wt[i - 1] + ",v=" + val[i - 1] + ")") + "</b></td>";
          for (var c = 0; c <= W; c++) h += '<td class="' + (res.path[i + "," + c] ? "cell-path" : "") + '">' + res.dp[i][c] + "</td>";
          h += "</tr>";
        }
        stage.innerHTML = h + "</tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">0/1 Knapsack Result</div>Max Value = <b>' + res.maxVal + "</b> | Selected: " + (res.picked.join(", ") || "None") + ".";
      } else if (m === "lcs") {
        var s1 = (document.getElementById("dp-s1").value || "ABCBDAB").toUpperCase().slice(0, 10);
        var s2 = (document.getElementById("dp-s2").value || "BDCABA").toUpperCase().slice(0, 10);
        var l = SM.algorithms.dp.lcs(s1, s2);
        var lh = '<div class="table-wrap"><table class="data-table"><thead><tr><th>X \\ Y</th><th>-</th>' + s2.split("").map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>";
        for (var r = 0; r <= s1.length; r++) {
          lh += "<tr><td><b>" + (r === 0 ? "-" : s1[r - 1]) + "</b></td>";
          for (var j = 0; j <= s2.length; j++) lh += '<td class="' + (l.path[r + "," + j] ? "cell-path" : "") + '">' + (l.arrow[r][j] ? l.arrow[r][j] + " " : "") + l.dp[r][j] + "</td>";
          lh += "</tr>";
        }
        stage.innerHTML = lh + "</tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">LCS Result</div>Subsequence: <b>"' + l.seq + '"</b> (length ' + l.len + ").";
      } else if (m === "rod") {
        var prices = SM.core.parseNums(document.getElementById("dp-prices").value, 12);
        var rc = SM.algorithms.dp.rodCutting(prices);
        stage.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Length</th>' + rc.r.map(function (_, idx) { return "<th>" + idx + "</th>"; }).join("") +
          "</tr></thead><tbody><tr><td><b>Best r[j]</b></td>" + rc.r.map(function (v, idx) { return '<td class="' + (idx === prices.length ? "cell-path" : "") + '">' + v + "</td>"; }).join("") +
          "</tr><tr><td><b>First Cut</b></td>" + rc.firstCut.map(function (c) { return "<td>" + (c || "-") + "</td>"; }).join("") + "</tr></tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">Rod Cutting</div>Max revenue: <b>' + rc.best + "</b> using cuts <b>[" + rc.cuts.join(" + ") + "]</b>.";
      } else if (m === "activity") {
        var raw = document.getElementById("dp-acts").value.split(",").map(function (s, idx) {
          var p = s.trim().split("-").map(Number);
          return (!Number.isNaN(p[0]) && !Number.isNaN(p[1]) && p[1] > p[0]) ? { id: "A" + (idx + 1), s: p[0], e: p[1] } : null;
        }).filter(Boolean);
        var act = SM.algorithms.greedy.activitySelection(raw);
        var maxT = Math.max.apply(null, raw.map(function (x) { return x.e; }).concat([1]));
        stage.innerHTML = act.items.map(function (a) {
          return '<div class="gantt-row"><div><b>' + a.id + "</b> [" + a.s + "-" + a.e + ']</div><div class="gantt-track"><div class="gantt-bar ' + (a.ok ? "ok" : "no") + '" style="left:' + (a.s / maxT * 100) + "%;width:" + Math.max(4, (a.e - a.s) / maxT * 100) + '%">' + a.s + "-" + a.e + '</div></div><div><span class="badge ' + (a.ok ? "badge-green" : "badge-red") + '">' + (a.ok ? "Picked" : "Overlap") + "</span></div></div>";
        }).join("");
        noteEl.innerHTML = '<div class="note-label">Activity Selection</div>Picked <b>' + act.count + "</b> maximum non-overlapping activities.";
      } else if (m === "frac_knap") {
        var fw = SM.core.parseNums(document.getElementById("dp-fw").value);
        var fv = SM.core.parseNums(document.getElementById("dp-fv").value);
        var fc = Math.max(1, Number(document.getElementById("dp-fc").value) || 50);
        var fk = SM.algorithms.greedy.fractionalKnapsack(fw, fv, fc);
        stage.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Item</th><th>Weight</th><th>Value</th><th>Ratio</th><th>Taken</th><th>Gain</th></tr></thead><tbody>' +
          fk.rows.map(function (r) { return "<tr><td>#" + r.id + "</td><td>" + r.w + "</td><td>" + r.v + "</td><td><b>" + r.ratio.toFixed(2) + "</b></td><td>" + Math.round(r.frac * 100) + '%</td><td class="' + (r.take > 0 ? "cell-path" : "") + '">' + r.gain.toFixed(2) + "</td></tr>"; }).join("") + "</tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">Fractional Knapsack</div>Total Optimal Value = <b>' + fk.total.toFixed(2) + "</b>.";
      } else if (m === "coin") {
        var coins = SM.core.parseNums(document.getElementById("dp-coins").value, 10).filter(function (c) { return c > 0; });
        var amt = Math.max(1, Math.min(30, Number(document.getElementById("dp-amt").value) || 6));
        var dp = new Array(amt + 1).fill(Infinity), pick = new Array(amt + 1).fill(-1);
        dp[0] = 0;
        for (var a = 1; a <= amt; a++) {
          for (var ci = 0; ci < coins.length; ci++) {
            var c = coins[ci];
            if (c <= a && dp[a - c] + 1 < dp[a]) { dp[a] = dp[a - c] + 1; pick[a] = c; }
          }
        }
        var used = [], cur = amt;
        while (cur > 0 && pick[cur] !== -1) { used.push(pick[cur]); cur -= pick[cur]; }
        var ch = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Amount</th>';
        for (var k = 0; k <= amt; k++) ch += "<th>" + k + "</th>";
        ch += '</tr></thead><tbody><tr><td><b>Min Coins</b></td>';
        for (var k2 = 0; k2 <= amt; k2++) ch += '<td class="' + (k2 === amt && dp[k2] < Infinity ? "cell-path" : "") + '">' + (dp[k2] < Infinity ? dp[k2] : "INF") + "</td>";
        ch += "</tr></tbody></table></div>";
        stage.innerHTML = ch;
        noteEl.innerHTML = '<div class="note-label">Coin Change DP (O(n * A))</div>' + (dp[amt] < Infinity ? "Minimum coins for <b>" + amt + "</b> = <b>" + dp[amt] + "</b> using <b>[" + used.join(" + ") + "]</b>." : "Target amount cannot be formed with given coins.");
      } else if (m === "lis") {
        var seq = SM.core.parseNums(document.getElementById("dp-lis-arr").value, 20);
        if (!seq.length) return;
        var ldp = new Array(seq.length).fill(1), prev = new Array(seq.length).fill(-1), bestI = 0;
        for (var li = 1; li < seq.length; li++) {
          for (var lj = 0; lj < li; lj++) {
            if (seq[lj] < seq[li] && ldp[lj] + 1 > ldp[li]) { ldp[li] = ldp[lj] + 1; prev[li] = lj; }
          }
          if (ldp[li] > ldp[bestI]) bestI = li;
        }
        var chosen = {}, out = [], ptr = bestI;
        while (ptr !== -1) { chosen[ptr] = true; out.unshift(seq[ptr]); ptr = prev[ptr]; }
        stage.innerHTML = '<div class="ds-row">' + seq.map(function (v, idx) {
          return '<div class="ds-node' + (chosen[idx] ? " active" : "") + '">' + v + '<span class="ds-sub">dp=' + ldp[idx] + "</span></div>";
        }).join("") + "</div>";
        noteEl.innerHTML = '<div class="note-label">Longest Increasing Subsequence</div>Length = <b>' + out.length + "</b> | Subsequence: <b>[" + out.join(", ") + "]</b>.";
      } else if (m === "kadane") {
        var a = SM.core.parseNums(document.getElementById("dp-kad").value);
        if (!a.length) return;
        var kd = SM.algorithms.dcMath.kadane(a);
        stage.innerHTML = '<div class="ds-row">' + a.map(function (v, idx) { return '<div class="ds-node' + (idx >= kd.start && idx <= kd.end ? " active" : "") + '">' + v + '<span class="ds-sub">[' + idx + "]</span></div>"; }).join("") + "</div>";
        noteEl.innerHTML = '<div class="note-label">Kadane Maximum Subarray (O(n))</div>Best sum = <b>' + kd.best + "</b> over indices [" + kd.start + ".." + kd.end + "].";
      } else {
        var n = Math.max(10, Math.min(120, Number(document.getElementById("dp-n").value) || 60));
        var sv = SM.algorithms.dcMath.sieve(n);
        var cells = "";
        for (var x = 2; x <= n; x++) cells += '<div class="sieve-cell ' + (sv.isPrime[x] ? "prime" : "comp") + '">' + x + "</div>";
        stage.innerHTML = '<div class="sieve-grid">' + cells + "</div>";
        noteEl.innerHTML = '<div class="note-label">Sieve of Eratosthenes</div>Found <b>' + sv.primes.length + "</b> primes up to " + n + ".";
      }
    }

    modeSel.addEventListener("change", function () { renderInputs(); run(); });
    runBtn.addEventListener("click", run);
    renderInputs();
    run();
  };
})(window.StrucMorph);
