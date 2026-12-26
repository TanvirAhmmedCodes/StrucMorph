/* 0/1 Knapsack DP Solver */
(function (SM) {
  SM.algorithms.dp.knapsack01 = function (wt, val, W) {
    var n = Math.min(wt.length, val.length);
    var dp = [];
    for (var r = 0; r <= n; r++) dp.push(new Array(W + 1).fill(0));
    for (var i = 1; i <= n; i++) {
      for (var w = 0; w <= W; w++) {
        dp[i][w] = wt[i - 1] <= w ? Math.max(dp[i - 1][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]) : dp[i - 1][w];
      }
    }
    var path = {}, picked = [], cw = W;
    for (var k = n; k > 0; k--) {
      path[k + "," + cw] = true;
      if (dp[k][cw] !== dp[k - 1][cw]) {
        picked.push("Item #" + k + " (w=" + wt[k - 1] + ", v=" + val[k - 1] + ")");
        cw -= wt[k - 1];
      }
    }
    return { dp: dp, n: n, W: W, path: path, maxVal: dp[n][W], picked: picked.reverse() };
  };
})(window.StrucMorph);
