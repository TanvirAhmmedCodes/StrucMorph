/* Interactive Hero Visualization Workspace: Synchronized Bars + Live Pseudocode */
(function (SM) {
  SM.modules.initHeroCanvas = function () {
    var box = document.getElementById("hero-viz-bars");
    var stat = document.getElementById("hero-viz-stat");
    var codeBox = document.getElementById("hero-viz-code");
    var shuffleBtn = document.getElementById("hero-viz-shuffle");
    if (!box) return;

    var PSEUDO = [
      "for i = 0 to n - 2:",
      "  for j = 0 to n - 2 - i:",
      "    if A[j] > A[j + 1]:",
      "      swap(A[j], A[j + 1])"
    ];

    var arr = [48, 22, 86, 35, 64, 15, 78, 42, 95, 29, 57, 71];
    var i = 0, j = 0, done = false, timer = null, comps = 0, swaps = 0;

    function renderCode(activeLine) {
      if (!codeBox) return;
      codeBox.innerHTML = PSEUDO.map(function (ln, idx) {
        return '<div class="hero-code-line' + (idx === activeLine ? " active" : "") + '"><span>' + (idx + 1) + "</span><span>" + ln + "</span></div>";
      }).join("");
    }

    function draw(cmpA, cmpB, sortedFrom, swapped, activeLine) {
      var mx = Math.max.apply(null, arr);
      box.innerHTML = arr.map(function (v, idx) {
        var cls = "hero-bar";
        if (done || idx >= sortedFrom) cls += " srt";
        else if (idx === cmpA || idx === cmpB) cls += swapped ? " swp" : " cmp";
        return '<div class="' + cls + '" style="height:' + Math.max(14, Math.round(v / mx * 100)) + '%;" title="Value: ' + v + '"></div>';
      }).join("");
      if (stat) stat.textContent = (done ? "Sorted" : "Step Active") + " | " + comps + " cmp | " + swaps + " swaps";
      renderCode(activeLine);
    }

    function step() {
      var n = arr.length;
      if (i >= n - 1) {
        done = true;
        draw(-1, -1, 0, false, -1);
        clearInterval(timer);
        timer = setTimeout(resetAndRun, 2500);
        return;
      }
      comps++;
      var a = j, b = j + 1, swapped = false;
      if (arr[a] > arr[b]) {
        var tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
        swaps++; swapped = true;
      }
      draw(a, b, n - i, swapped, swapped ? 3 : 2);
      j++;
      if (j >= n - 1 - i) { j = 0; i++; }
    }

    function resetAndRun() {
      clearInterval(timer);
      clearTimeout(timer);
      arr = [];
      for (var k = 0; k < 12; k++) arr.push(SM.core.randInt(14, 98));
      i = 0; j = 0; done = false; comps = 0; swaps = 0;
      draw(-1, -1, arr.length, false, 0);
      timer = setInterval(step, 200);
    }

    if (shuffleBtn) shuffleBtn.addEventListener("click", resetAndRun);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(-1, -1, arr.length, false, 0);
      return;
    }
    draw(-1, -1, arr.length, false, 0);
    timer = setInterval(step, 200);
  };
})(window.StrucMorph);
