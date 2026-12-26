/* Advanced Structure Helpers: Trie & Disjoint Set Union */
(function (SM) {
  function trieInsert(root, word) {
    var cur = root;
    for (var i = 0; i < word.length; i++) {
      var c = word[i];
      if (!cur.ch[c]) cur.ch[c] = { ch: {}, end: false };
      cur = cur.ch[c];
    }
    cur.end = true;
  }
  function collectTrie(node, prefix, out) {
    if (node.end) out.push(prefix);
    Object.keys(node.ch).sort().forEach(function (c) { collectTrie(node.ch[c], prefix + c, out); });
  }
  function dsuFind(p, x) { return p[x] === x ? x : (p[x] = dsuFind(p, p[x])); }

  SM.algorithms.structures.advanced = {
    trieInsert: trieInsert, collectTrie: collectTrie, dsuFind: dsuFind
  };
})(window.StrucMorph);
