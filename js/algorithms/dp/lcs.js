/* Longest Common Subsequence (LCS) DP Solver */
(function (SM) {
  SM.algorithms.dp.lcs = function (s1, s2) {
    var n = s1.length, m = s2.length, dp = [], arrow = [];
    for (var r = 0; r <= n; r++) {
      dp.push(new Array(m + 1).fill(0));
      arrow.push(new Array(m + 1).fill(""));
    }
    for (var i = 1; i <= n; i++) {
      for (var j = 1; j <= m; j++) {
        if (s1[i - 1] === s2[j - 1]) { dp[i][j] = 1 + dp[i - 1][j - 1]; arrow[i][j] = "\\"; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) { dp[i][j] = dp[i - 1][j]; arrow[i][j] = "^"; }
        else { dp[i][j] = dp[i][j - 1]; arrow[i][j] = "<"; }
      }
    }
    var path = {}, ci = n, cj = m, seq = "";
    while (ci > 0 && cj > 0) {
      path[ci + "," + cj] = true;
      if (s1[ci - 1] === s2[cj - 1]) { seq = s1[ci - 1] + seq; ci--; cj--; }
      else if (dp[ci - 1][cj] >= dp[ci][cj - 1]) ci--;
      else cj--;
    }
    return { dp: dp, arrow: arrow, path: path, seq: seq, len: dp[n][m] };
  };
})(window.StrucMorph);
