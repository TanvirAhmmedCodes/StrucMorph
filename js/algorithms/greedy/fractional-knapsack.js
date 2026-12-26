/* Greedy Fractional Knapsack Solver */
(function (SM) {
  SM.algorithms.greedy.fractionalKnapsack = function (wt, val, cap) {
    var items = wt.map(function (w, i) {
      var v = val[i] || 0;
      return { id: i + 1, w: w, v: v, ratio: v / Math.max(1, w) };
    }).sort(function (a, b) { return b.ratio - a.ratio; });
    var rem = cap, total = 0;
    var rows = items.map(function (it) {
      var take = Math.min(it.w, rem);
      var frac = take / Math.max(1, it.w);
      var gain = frac * it.v;
      rem -= take; total += gain;
      return { id: it.id, w: it.w, v: it.v, ratio: it.ratio, take: take, frac: frac, gain: gain };
    });
    return { rows: rows, total: total };
  };
})(window.StrucMorph);
