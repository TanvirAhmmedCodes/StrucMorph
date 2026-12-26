/* Recurrence Master Theorem Solver, Tree Diagram & Growth Chart */
(function (SM) {
  function fmt(x) { return Number.isInteger(x) ? String(x) : x.toFixed(2); }

  function drawChart(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var dark = document.body.classList.contains("dark-theme");
    var W = canvas.width, H = canvas.height, pad = 42, maxN = 32, maxY = 180;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = dark ? "#30363d" : "#cbd5e1";
    ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var gy = pad + ((H - 2 * pad) * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(W - pad, gy); ctx.stroke();
    }
    var curves = [
      { name: "O(log n)", color: "#059669", fn: function (n) { return Math.log2(n + 1) * 4; } },
      { name: "O(n)", color: "#2563eb", fn: function (n) { return n * 2.2; } },
      { name: "O(n log n)", color: "#7c3aed", fn: function (n) { return n * Math.log2(n + 1) * 0.85; } },
      { name: "O(n^2)", color: "#d97706", fn: function (n) { return n * n * 0.22; } },
      { name: "O(2^n)", color: "#dc2626", fn: function (n) { return Math.pow(2, n / 2.2); } }
    ];
    curves.forEach(function (c, idx) {
      ctx.strokeStyle = c.color; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var n = 1; n <= maxN; n += 0.5) {
        var x = pad + ((n - 1) / (maxN - 1)) * (W - 2 * pad);
        var y = H - pad - (Math.min(maxY, c.fn(n)) / maxY) * (H - 2 * pad);
        if (n === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = c.color; ctx.font = "bold 11.5px monospace";
      ctx.fillText(c.name, pad + 6 + idx * 102, 22);
    });
    ctx.fillStyle = dark ? "#9da7b3" : "#475569";
    ctx.font = "11px monospace";
    ctx.fillText("Input Size n ->", W / 2 - 42, H - 12);
  }

  SM.modules.redrawGrowthChart = function () { drawChart(document.getElementById("growth-canvas")); };

  SM.modules.initRecurrenceView = function () {
    var aEl = document.getElementById("rec-a"), bEl = document.getElementById("rec-b"), dEl = document.getElementById("rec-d");
    var outEl = document.getElementById("rec-output"), treeEl = document.getElementById("rec-tree-svg"), canvas = document.getElementById("growth-canvas");
    if (!aEl || !outEl) return;

    function solve() {
      var a = Math.max(1, Number(aEl.value) || 2), b = Math.max(1.5, Number(bEl.value) || 2), d = Math.max(0, Number(dEl.value) || 1);
      var logab = Math.log(a) / Math.log(b), eps = 1e-6, cls, comp, why;
      if (d < logab - eps) {
        cls = "Case 1 (Leaf-Heavy)"; comp = "Theta(n^" + fmt(logab) + ")";
        why = "n^(log_" + b + " " + a + ") dominates f(n) = n^" + fmt(d) + ".";
      } else if (Math.abs(d - logab) <= eps) {
        cls = "Case 2 (Balanced)"; comp = d === 0 ? "Theta(log n)" : d === 1 ? "Theta(n log n)" : "Theta(n^" + fmt(d) + " log n)";
        why = "Every tree level contributes equal work across log_" + b + "(n) levels.";
      } else {
        cls = "Case 3 (Root-Heavy)"; comp = "Theta(n^" + fmt(d) + ")";
        why = "f(n) = n^" + fmt(d) + " dominates polynomially at the root.";
      }
      outEl.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;"><span class="badge">T(n) = ' + a + "T(n/" + b + ") + n^" + fmt(d) + '</span><span class="badge badge-green">' + comp + '</span></div><div class="note-box" style="margin-top:0;"><div class="note-label">Master Theorem ' + cls + "</div>" + why + "</div>";

      var br = Math.min(a, 3), sub = Math.min(br, 2);
      var l1 = [], l2 = [], lines = "", nodes = "";
      for (var i = 0; i < br; i++) {
        var x1 = 320 + (i - (br - 1) / 2) * 180;
        l1.push({ x: x1, y: 108, t: "T(n/" + b + ")" });
        lines += '<line x1="320" y1="34" x2="' + x1 + '" y2="108" stroke="#94a3b8" stroke-width="2"/>';
        for (var j = 0; j < sub; j++) {
          var x2 = x1 + (j - (sub - 1) / 2) * 80;
          l2.push({ x: x2, y: 186, t: "T(n/" + (b * b) + ")" });
          lines += '<line x1="' + x1 + '" y1="108" x2="' + x2 + '" y2="186" stroke="#94a3b8" stroke-width="1.5"/>';
        }
      }
      [{ x: 320, y: 34, t: "T(n)" }].concat(l1, l2).forEach(function (n) {
        nodes += '<rect x="' + (n.x - 32) + '" y="' + (n.y - 15) + '" width="64" height="30" rx="6" fill="#1e293b" stroke="#3b82f6" stroke-width="1.8"/><text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11" font-weight="700">' + n.t + "</text>";
      });
      treeEl.innerHTML = '<svg viewBox="0 0 640 220" style="width:100%;height:auto;display:block;">' + lines + nodes + "</svg>";
      drawChart(canvas);
    }

    document.getElementById("rec-solve").addEventListener("click", solve);
    [aEl, bEl, dEl].forEach(function (el) { el.addEventListener("change", solve); });
    solve();
  };
})(window.StrucMorph);
