/* Sorting Lab View Controller */
(function (SM) {
  SM.modules.initSortingView = function () {
    var algSel = document.getElementById("sort-alg");
    var presetSel = document.getElementById("sort-preset");
    var inputEl = document.getElementById("sort-input");
    var stage = document.getElementById("sort-stage");
    var pseudoEl = document.getElementById("sort-pseudo");
    var stackEl = document.getElementById("sort-stack");
    var watchEl = document.getElementById("sort-watch");
    var metaEl = document.getElementById("sort-meta");
    var metricsEl = document.getElementById("sort-metrics");
    if (!algSel || !stage) return;

    var META = SM.algorithms.sorting.META;
    Object.keys(META).forEach(function (k) { algSel.add(new Option(META[k].name, k)); });

    function renderBars(frame) {
      var mx = Math.max.apply(null, frame.arr.map(Math.abs).concat([1]));
      stage.innerHTML = frame.arr.map(function (v, i) {
        var h = Math.max(12, Math.round((Math.abs(v) / mx) * 225));
        var cls = "bar-rect";
        if (frame.swpIdx.indexOf(i) !== -1) cls += " swp";
        else if (i === frame.pivot) cls += " piv";
        else if (frame.cmpIdx.indexOf(i) !== -1) cls += " cmp";
        else if (frame.sorted.indexOf(i) !== -1) cls += " srt";
        return '<div class="bar-col"><div class="' + cls + '" style="height:' + h + 'px">' + (frame.arr.length <= 22 ? v : "") + '</div><span class="bar-idx">' + i + "</span></div>";
      }).join("");
    }

    var player = new SM.core.SimulationPlayer({
      controlsEl: document.getElementById("sort-controls"),
      narrationEl: document.getElementById("sort-narration"),
      onRender: function (frame) {
                if (watchEl) {
          var idxs = (frame.swpIdx && frame.swpIdx.length ? frame.swpIdx : frame.cmpIdx) || [];
          var vals = idxs.map(function (ix) { return frame.arr[ix]; }).join(", ") || "-";
          watchEl.innerHTML = '<table class="data-table"><thead><tr><th>Variable</th><th>Current Value</th></tr></thead><tbody>' +
            '<tr><td><b>Phase</b></td><td>' + (frame.phase || "Step") + '</td></tr>' +
            '<tr><td><b>Active Indices</b></td><td>' + (idxs.length ? idxs.join(", ") : "-") + '</td></tr>' +
            '<tr><td><b>Active Values</b></td><td>' + vals + '</td></tr>' +
            '<tr><td><b>Comparisons</b></td><td>' + (frame.cmp || 0) + '</td></tr>' +
            '<tr><td><b>Swaps / Writes</b></td><td>' + (frame.swp || 0) + '</td></tr>' +
            '<tr><td><b>Sorted Elements</b></td><td>' + ((frame.sorted && frame.sorted.length) || 0) + ' / ' + frame.arr.length + '</td></tr>' +
            '</tbody></table>';
        }
        if (SM.core.playTone && frame.arr && frame.arr.length) {
          var ti = frame.swpIdx && frame.swpIdx.length ? frame.swpIdx[0] : (frame.cmpIdx && frame.cmpIdx.length ? frame.cmpIdx[0] : -1);
          if (ti >= 0) SM.core.playTone(Math.abs(frame.arr[ti]), Math.max.apply(null, frame.arr.map(Math.abs).concat([1])));
        }
        var m = META[algSel.value];
        renderBars(frame);
        SM.core.renderPseudocode(pseudoEl, m.pseudo, frame.line);
        metricsEl.innerHTML =
          '<span class="metric">Phase: <b>' + frame.phase + "</b></span>" +
          '<span class="metric">Comparisons: <b>' + frame.cmp + "</b></span>" +
          '<span class="metric">Swaps/Writes: <b>' + frame.swp + "</b></span>" +
          '<span class="metric">n = <b>' + frame.arr.length + "</b></span>";
        if (frame.stack && frame.stack.length) {
          stackEl.innerHTML = '<div style="font-size:.7rem;font-weight:700;text-transform:uppercase;color:var(--text-muted)">Call Stack (Depth ' + frame.stack.length + ")</div>" +
            frame.stack.slice().reverse().map(function (s, idx) {
              return '<div class="stack-frame' + (idx === 0 ? " top" : "") + '">' + (idx === 0 ? "> " : "") + s + "</div>";
            }).join("");
        } else {
          stackEl.innerHTML = '<div style="font-size:.7rem;font-weight:700;text-transform:uppercase;color:var(--text-muted)">Call Stack</div><div class="muted" style="margin-top:4px;">Iterative / idle.</div>';
        }
      }
    });

    function run(autoPlay) {
      var arr = SM.core.parseNums(inputEl.value, 32);
      if (arr.length < 2) { arr = [38, 14, 72, 29, 91, 46, 18, 63, 55, 24]; inputEl.value = arr.join(", "); }
      var m = META[algSel.value];
      metaEl.innerHTML = '<span class="badge">' + m.time + '</span><span class="badge badge-neutral">Space: ' + m.space + '</span><span class="badge badge-green">Stable: ' + m.stable + "</span>";
      player.load(SM.algorithms.sorting.run(algSel.value, arr), m.name, autoPlay);
    }

    function makePreset() {
      var t = presetSel.value, arr = [];
      if (t === "random") for (var i = 0; i < 12; i++) arr.push(SM.core.randInt(8, 95));
      else if (t === "sorted") arr = [8, 15, 22, 31, 40, 48, 55, 62, 70, 79, 86, 94];
      else if (t === "reverse") arr = [94, 86, 79, 70, 62, 55, 48, 40, 31, 22, 15, 8];
      else arr = [45, 20, 45, 70, 20, 10, 70, 45, 30, 10, 20, 60];
      inputEl.value = arr.join(", ");
      run(false);
    }

    document.getElementById("sort-run").addEventListener("click", function () { run(true); });
    document.getElementById("sort-gen").addEventListener("click", makePreset);
    algSel.addEventListener("change", function () { run(false); });
    presetSel.addEventListener("change", makePreset);

    inputEl.value = "38, 14, 72, 29, 91, 46, 18, 63, 55, 24";
    var shareBtn = document.getElementById("sort-share");
    if (shareBtn && SM.core.copyShareLink) {
      shareBtn.addEventListener("click", function () {
        SM.core.copyShareLink({ view: "sorting", alg: algSel.value, arr: inputEl.value.trim() }, shareBtn);
      });
    }
    var hq = (window.location.hash || "").split("?")[1];
    if (hq) {
      var hp = {};
      hq.split("&").forEach(function (pair) {
        var kv = pair.split("=");
        if (kv.length === 2) hp[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1]);
      });
      if (hp.alg && META[hp.alg]) algSel.value = hp.alg;
      if (hp.arr) inputEl.value = hp.arr;
    }
    run(false);
  };
})(window.StrucMorph);
