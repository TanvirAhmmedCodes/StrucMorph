/* Rod Cutting DP Solver */
(function (SM) {
  SM.algorithms.dp.rodCutting = function (prices) {
    var n = prices.length, r = new Array(n + 1).fill(0), firstCut = new Array(n + 1).fill(0);
    for (var j = 1; j <= n; j++) {
      var q = -Infinity;
      for (var i = 1; i <= j; i++) {
        if (prices[i - 1] + r[j - i] > q) { q = prices[i - 1] + r[j - i]; firstCut[j] = i; }
      }
      r[j] = q;
    }
    var cuts = [], rem = n;
    while (rem > 0) { cuts.push(firstCut[rem]); rem -= firstCut[rem]; }
    return { r: r, firstCut: firstCut, cuts: cuts, best: r[n] };
  };
})(window.StrucMorph);
