/* KMP String Matching & LPS Array Builder */
(function (SM) {
  SM.algorithms.searchStrings.kmp = function (txt, pat) {
    var lps = new Array(pat.length).fill(0), len = 0, i = 1;
    while (i < pat.length) {
      if (pat[i] === pat[len]) lps[i++] = ++len;
      else if (len !== 0) len = lps[len - 1];
      else lps[i++] = 0;
    }
    var matches = [];
    i = 0; var j = 0;
    while (i < txt.length) {
      if (txt[i] === pat[j]) { i++; j++; }
      if (j === pat.length) { matches.push(i - j); j = lps[j - 1]; }
      else if (i < txt.length && txt[i] !== pat[j]) {
        if (j !== 0) j = lps[j - 1];
        else i++;
      }
    }
    return { lps: lps, matches: matches };
  };
})(window.StrucMorph);
