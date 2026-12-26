/* Searching, KMP & N-Queens View Controller */
(function (SM) {
  SM.modules.initStringsView = function () {
    var modeSel = document.getElementById("str-mode");
    var inputsEl = document.getElementById("str-inputs");
    var runBtn = document.getElementById("str-run");
    var stage = document.getElementById("str-stage");
    var noteEl = document.getElementById("str-note");
    if (!modeSel || !stage) return;

    function renderInputs() {
      var m = modeSel.value;
      if (m === "binary") inputsEl.innerHTML = '<div class="field"><label>Sorted Array</label><input type="text" id="bs-arr" value="4, 9, 15, 22, 29, 36, 44, 53, 61, 78, 85, 92" style="width:280px"></div><div class="field"><label>Target</label><input type="number" id="bs-target" value="53" style="width:80px"></div>';
      else if (m === "jump") inputsEl.innerHTML = '<div class="field"><label>Sorted Array</label><input type="text" id="js-arr" value="3, 8, 12, 17, 23, 31, 45, 52, 64, 71, 88, 95" style="width:280px"></div><div class="field"><label>Target</label><input type="number" id="js-target" value="64" style="width:80px"></div>';
      else if (m === "rabin") inputsEl.innerHTML = '<div class="field"><label>Text</label><input type="text" id="rk-txt" value="GEEKSFORGEEKS" style="width:220px"></div><div class="field"><label>Pattern</label><input type="text" id="rk-pat" value="GEEK" style="width:140px"></div>';
      else if (m === "kmp") inputsEl.innerHTML = '<div class="field"><label>Text</label><input type="text" id="kmp-txt" value="ABABDABACDABABCABAB" style="width:220px"></div><div class="field"><label>Pattern</label><input type="text" id="kmp-pat" value="ABABCABAB" style="width:140px"></div>';
      else inputsEl.innerHTML = '<div class="field"><label>Board N (4-8)</label><input type="number" id="nq-n" value="6" min="4" max="8" style="width:80px"></div>';
    }

    function run() {
      var m = modeSel.value;
      if (m === "binary") {
        var res = SM.algorithms.searchStrings.binarySearch(SM.core.parseNums(document.getElementById("bs-arr").value), Number(document.getElementById("bs-target").value));
        var t = Number(document.getElementById("bs-target").value);
        stage.innerHTML = '<div class="ds-row" style="min-height:auto;padding-bottom:10px;">' +
          res.arr.map(function (v, i) { return '<div class="ds-node' + (i === res.found ? " active" : "") + '">' + v + '<span class="ds-sub">[' + i + "]</span></div>"; }).join("") +
          '</div><div class="table-wrap"><table class="data-table"><thead><tr><th>Step</th><th>lo</th><th>hi</th><th>mid</th><th>A[mid]</th><th>Action</th></tr></thead><tbody>' +
          res.steps.map(function (s, idx) {
            return "<tr><td>" + (idx + 1) + "</td><td>" + s.lo + "</td><td>" + s.hi + "</td><td><b>" + s.mid + "</b></td><td>" + s.val + "</td><td>" + (s.val === t ? "Found" : s.val < t ? "Move lo right" : "Move hi left") + "</td></tr>";
          }).join("") + "</tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">Binary Search</div>' + (res.found >= 0 ? "Found " + t + " at index <b>" + res.found + "</b> in " + res.steps.length + " steps." : t + " not found.");
      } else if (m === "jump") {
        var jarr = SM.core.parseNums(document.getElementById("js-arr").value).sort(function (a, b) { return a - b; });
        var jt = Number(document.getElementById("js-target").value);
        var n = jarr.length, step = Math.max(1, Math.floor(Math.sqrt(n))), prev = 0, curr = step, checked = [];
        while (prev < n && jarr[Math.min(curr, n) - 1] < jt) {
          checked.push({ idx: Math.min(curr, n) - 1, phase: "Jump" });
          prev = curr; curr += step;
        }
        var found = -1;
        for (var p = prev; p < Math.min(curr, n); p++) {
          checked.push({ idx: p, phase: "Linear" });
          if (jarr[p] === jt) { found = p; break; }
        }
        stage.innerHTML = '<div class="ds-row" style="min-height:auto;padding-bottom:10px;">' +
          jarr.map(function (v, i) { return '<div class="ds-node' + (i === found ? " active" : "") + '">' + v + '<span class="ds-sub">[' + i + "]</span></div>"; }).join("") +
          '</div><div class="table-wrap"><table class="data-table"><thead><tr><th>Step</th><th>Phase</th><th>Index</th><th>Value</th></tr></thead><tbody>' +
          checked.map(function (c, i) { return "<tr><td>" + (i + 1) + "</td><td>" + c.phase + "</td><td><b>" + c.idx + "</b></td><td>" + jarr[c.idx] + "</td></tr>"; }).join("") + "</tbody></table></div>";
        noteEl.innerHTML = '<div class="note-label">Jump Search (O(sqrt(n)), block=' + step + ')</div>' + (found >= 0 ? "Found " + jt + " at index <b>" + found + "</b> in " + checked.length + " checks." : jt + " not found.");
      } else if (m === "rabin") {
        var rtxt = (document.getElementById("rk-txt").value || "").toUpperCase();
        var rpat = (document.getElementById("rk-pat").value || "").toUpperCase();
        if (!rtxt || !rpat || rpat.length > rtxt.length) return;
        var base = 256, mod = 101, mlen = rpat.length, ph = 0, th = 0, hpow = 1, hits = [], setR = {};
        for (var i0 = 0; i0 < mlen - 1; i0++) hpow = (hpow * base) % mod;
        for (var i1 = 0; i1 < mlen; i1++) { ph = (base * ph + rpat.charCodeAt(i1)) % mod; th = (base * th + rtxt.charCodeAt(i1)) % mod; }
        for (var i2 = 0; i2 <= rtxt.length - mlen; i2++) {
          if (ph === th && rtxt.slice(i2, i2 + mlen) === rpat) { hits.push(i2); for (var z = 0; z < mlen; z++) setR[i2 + z] = true; }
          if (i2 < rtxt.length - mlen) { th = (base * (th - rtxt.charCodeAt(i2) * hpow) + rtxt.charCodeAt(i2 + mlen)) % mod; if (th < 0) th += mod; }
        }
        stage.innerHTML = '<div class="muted mono" style="font-size:.72rem;font-weight:700;">PATTERN HASH (mod 101): <b>' + ph + '</b></div><div class="char-row">' +
          rtxt.split("").map(function (c, idx) { return '<div class="char-box' + (setR[idx] ? " match" : "") + '">' + c + "</div>"; }).join("") + "</div>";
        noteEl.innerHTML = '<div class="note-label">Rabin-Karp Rolling Hash</div>' + (hits.length ? "Matches at index: <b>" + hits.join(", ") + "</b>." : "No match found.");
      } else if (m === "kmp") {
        var txt = (document.getElementById("kmp-txt").value || "").toUpperCase();
        var pat = (document.getElementById("kmp-pat").value || "").toUpperCase();
        if (!txt || !pat) return;
        var k = SM.algorithms.searchStrings.kmp(txt, pat);
        var set = {};
        k.matches.forEach(function (pos) { for (var x = 0; x < pat.length; x++) set[pos + x] = true; });
        stage.innerHTML = '<div class="muted" style="font-size:.74rem;font-weight:700;">TEXT</div><div class="char-row">' +
          txt.split("").map(function (c, idx) { return '<div class="char-box' + (set[idx] ? " match" : "") + '">' + c + "</div>"; }).join("") +
          '</div><div class="muted" style="font-size:.74rem;font-weight:700;margin-top:12px;">PATTERN &amp; LPS TABLE</div><div class="char-row">' +
          pat.split("").map(function (c) { return '<div class="char-box pat">' + c + "</div>"; }).join("") + '</div><div class="char-row">' +
          k.lps.map(function (v) { return '<div class="char-box">' + v + "</div>"; }).join("") + "</div>";
        noteEl.innerHTML = '<div class="note-label">KMP Pattern Search (O(n + m))</div>' + (k.matches.length ? "Matches at index: <b>" + k.matches.join(", ") + "</b>." : "No match found.");
      } else {
        var N = Math.max(4, Math.min(8, Number(document.getElementById("nq-n").value) || 6));
        var board = SM.algorithms.searchStrings.nQueens(N);
        var html = "";
        for (var r = 0; r < N; r++) {
          for (var c = 0; c < N; c++) {
            var q = board[r] === c;
            html += '<div class="chess-cell ' + ((r + c) % 2 === 0 ? "light" : "dark") + (q ? " queen" : "") + '">' + (q ? "&#9819;" : "") + "</div>";
          }
        }
        stage.innerHTML = '<div class="chess-board" style="grid-template-columns:repeat(' + N + ', 42px);">' + html + "</div>";
        noteEl.innerHTML = '<div class="note-label">N-Queens Backtracking</div>Placed ' + N + " non-attacking queens. Columns by row: <b>[" + board.join(", ") + "]</b>.";
      }
    }

    modeSel.addEventListener("change", function () { renderInputs(); run(); });
    runBtn.addEventListener("click", run);
    renderInputs();
    run();
  };
})(window.StrucMorph);
