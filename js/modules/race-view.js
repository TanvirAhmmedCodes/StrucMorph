/* Head-to-Head 3-Way Algorithm Race View Controller */
(function (SM) {
  SM.modules.initRaceView = function () {
    var algA = document.getElementById("race-alg-a");
    var algB = document.getElementById("race-alg-b");
    var algC = document.getElementById("race-alg-c");
    var inputEl = document.getElementById("race-input");
    var stageA = document.getElementById("race-stage-a");
    var stageB = document.getElementById("race-stage-b");
    var stageC = document.getElementById("race-stage-c");
    var statsA = document.getElementById("race-stats-a");
    var statsB = document.getElementById("race-stats-b");
    var statsC = document.getElementById("race-stats-c");
    var banner = document.getElementById("race-banner");
    if (!algA || !stageA) return;

    var META = SM.algorithms.sorting.META;
    Object.keys(META).forEach(function (k) {
      algA.add(new Option(META[k].name, k));
      algB.add(new Option(META[k].name, k));
      if (algC) algC.add(new Option(META[k].name, k));
    });
    algA.value = "insertion";
    algB.value = "merge";
    if (algC) algC.value = "heap";
    var timer = null;

    function paint(el, frame) {
      if (!el) return;
      var mx = Math.max.apply(null, frame.arr.map(Math.abs).concat([1]));
      el.innerHTML = frame.arr.map(function (v, i) {
        var h = Math.max(10, Math.round((Math.abs(v) / mx) * 180));
        var cls = "bar-rect";
        if (frame.swpIdx.indexOf(i) !== -1) cls += " swp";
        else if (frame.cmpIdx.indexOf(i) !== -1) cls += " cmp";
        else if (frame.sorted.indexOf(i) !== -1) cls += " srt";
        return '<div class="bar-col"><div class="' + cls + '" style="height:' + h + 'px"></div></div>';
      }).join("");
    }

    function showReady() {
      var initArr = SM.core.parseNums(inputEl.value, 28);
      if (initArr.length < 3) return;
      var f0 = { arr: initArr, cmpIdx: [], swpIdx: [], sorted: [], cmp: 0, swp: 0 };
      paint(stageA, f0); paint(stageB, f0); if (stageC) paint(stageC, f0);
      statsA.innerHTML = '<span class="metric"><b>' + META[algA.value].name + '</b></span><span class="metric">Ready</span>';
      statsB.innerHTML = '<span class="metric"><b>' + META[algB.value].name + '</b></span><span class="metric">Ready</span>';
      if (statsC && algC) statsC.innerHTML = '<span class="metric"><b>' + META[algC.value].name + '</b></span><span class="metric">Ready</span>';
    }

    document.getElementById("race-start").addEventListener("click", function () {
      if (timer) clearInterval(timer);
      var arr = SM.core.parseNums(inputEl.value, 28);
      if (arr.length < 3) return;
      var fA = SM.algorithms.sorting.run(algA.value, arr);
      var fB = SM.algorithms.sorting.run(algB.value, arr);
      var fC = algC ? SM.algorithms.sorting.run(algC.value, arr) : null;
      var step = 0, maxLen = Math.max(fA.length, fB.length, fC ? fC.length : 0);
      banner.innerHTML = '<div class="note-label">Live 3-Way Race</div>Racing <b>' + META[algA.value].name + "</b> vs <b>" + META[algB.value].name + (algC ? "</b> vs <b>" + META[algC.value].name : "") + "</b>.";
      timer = setInterval(function () {
        var fa = fA[Math.min(step, fA.length - 1)];
        var fb = fB[Math.min(step, fB.length - 1)];
        paint(stageA, fa); paint(stageB, fb);
        statsA.innerHTML = '<span class="metric"><b>' + META[algA.value].name + '</b></span><span class="metric">' + Math.min(step + 1, fA.length) + "/" + fA.length + '</span><span class="metric">Cmp:' + fa.cmp + ' Swp:' + fa.swp + "</span>";
        statsB.innerHTML = '<span class="metric"><b>' + META[algB.value].name + '</b></span><span class="metric">' + Math.min(step + 1, fB.length) + "/" + fB.length + '</span><span class="metric">Cmp:' + fb.cmp + ' Swp:' + fb.swp + "</span>";
        if (fC && stageC && statsC) {
          var fc = fC[Math.min(step, fC.length - 1)];
          paint(stageC, fc);
          statsC.innerHTML = '<span class="metric"><b>' + META[algC.value].name + '</b></span><span class="metric">' + Math.min(step + 1, fC.length) + "/" + fC.length + '</span><span class="metric">Cmp:' + fc.cmp + ' Swp:' + fc.swp + "</span>";
        }
        step++;
        if (step >= maxLen) {
          clearInterval(timer);
          var rank = [
            { name: META[algA.value].name, steps: fA.length },
            { name: META[algB.value].name, steps: fB.length }
          ];
          if (fC && algC) rank.push({ name: META[algC.value].name, steps: fC.length });
          rank.sort(function (x, y) { return x.steps - y.steps; });
          banner.innerHTML = '<div class="note-label">Race Finished - Ranking</div>' + rank.map(function (r, idx) {
            return "<b>#" + (idx + 1) + " " + r.name + "</b> (" + r.steps + " steps)";
          }).join(" &middot; ");
        }
      }, 85);
    });

    document.getElementById("race-rand").addEventListener("click", function () {
      var a = []; for (var i = 0; i < 16; i++) a.push(SM.core.randInt(5, 95));
      inputEl.value = a.join(", ");
      showReady();
    });
    algA.addEventListener("change", showReady);
    algB.addEventListener("change", showReady);
    if (algC) algC.addEventListener("change", showReady);
    showReady();
  };
})(window.StrucMorph);
