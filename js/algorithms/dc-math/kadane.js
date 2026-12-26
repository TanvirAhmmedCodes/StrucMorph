/* Maximum Subarray (Kadane's O(n) Algorithm) */
(function (SM) {
  SM.algorithms.dcMath.kadane = function (a) {
    var cur = a[0], best = a[0], start = 0, bs = 0, be = 0;
    for (var i = 1; i < a.length; i++) {
      if (a[i] > cur + a[i]) { cur = a[i]; start = i; }
      else cur += a[i];
      if (cur > best) { best = cur; bs = start; be = i; }
    }
    return { best: best, start: bs, end: be };
  };
})(window.StrucMorph);
