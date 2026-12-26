/* Greedy Activity Selection Solver */
(function (SM) {
  SM.algorithms.greedy.activitySelection = function (acts) {
    var sorted = acts.slice().sort(function (a, b) { return a.e - b.e; });
    var lastEnd = -Infinity, count = 0;
    var out = sorted.map(function (a) {
      var ok = a.s >= lastEnd;
      if (ok) { lastEnd = a.e; count++; }
      return { id: a.id, s: a.s, e: a.e, ok: ok };
    });
    return { items: out, count: count };
  };
})(window.StrucMorph);
