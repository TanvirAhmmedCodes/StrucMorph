/* Binary Search Step Tracer */
(function (SM) {
  SM.algorithms.searchStrings.binarySearch = function (arr, target) {
    var a = arr.slice().sort(function (x, y) { return x - y; });
    var lo = 0, hi = a.length - 1, found = -1, steps = [];
    while (lo <= hi) {
      var mid = lo + Math.floor((hi - lo) / 2);
      steps.push({ lo: lo, hi: hi, mid: mid, val: a[mid] });
      if (a[mid] === target) { found = mid; break; }
      if (a[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return { arr: a, found: found, steps: steps };
  };
})(window.StrucMorph);
