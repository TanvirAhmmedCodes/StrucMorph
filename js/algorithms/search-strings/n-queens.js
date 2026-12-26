/* N-Queens Backtracking Solver */
(function (SM) {
  SM.algorithms.searchStrings.nQueens = function (N) {
    var cols = {}, d1 = {}, d2 = {}, board = new Array(N).fill(-1);
    function bt(r) {
      if (r === N) return true;
      for (var c = 0; c < N; c++) {
        if (cols[c] || d1[r - c] || d2[r + c]) continue;
        cols[c] = true; d1[r - c] = true; d2[r + c] = true; board[r] = c;
        if (bt(r + 1)) return true;
        delete cols[c]; delete d1[r - c]; delete d2[r + c]; board[r] = -1;
      }
      return false;
    }
    return bt(0) ? board : null;
  };
})(window.StrucMorph);
