/* Tree & Heap Algorithms: BST, AVL Rotations, Max-Heap & SVG Tree Renderer */
(function (SM) {
  function getH(n) { return n ? n.h : 0; }
  function updH(n) { n.h = 1 + Math.max(getH(n.left), getH(n.right)); return n; }
  function rotR(y) { var x = y.left, T2 = x.right; x.right = y; y.left = T2; updH(y); return updH(x); }
  function rotL(x) { var y = x.right, T2 = y.left; y.left = x; x.right = T2; updH(x); return updH(y); }

  function bstInsert(node, val) {
    if (!node) return { val: val, left: null, right: null, h: 1 };
    if (val < node.val) node.left = bstInsert(node.left, val);
    else if (val > node.val) node.right = bstInsert(node.right, val);
    return node;
  }

  function bstDelete(node, val) {
    if (!node) return null;
    if (val < node.val) node.left = bstDelete(node.left, val);
    else if (val > node.val) node.right = bstDelete(node.right, val);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      var cur = node.right; while (cur.left) cur = cur.left;
      node.val = cur.val;
      node.right = bstDelete(node.right, cur.val);
    }
    return node;
  }

  function avlInsert(node, val) {
    if (!node) return { val: val, left: null, right: null, h: 1 };
    if (val < node.val) node.left = avlInsert(node.left, val);
    else if (val > node.val) node.right = avlInsert(node.right, val);
    else return node;
    updH(node);
    var bf = getH(node.left) - getH(node.right);
    if (bf > 1 && val < node.left.val) return rotR(node);
    if (bf < -1 && val > node.right.val) return rotL(node);
    if (bf > 1 && val > node.left.val) { node.left = rotL(node.left); return rotR(node); }
    if (bf < -1 && val < node.right.val) { node.right = rotR(node.right); return rotL(node); }
    return node;
  }

  function buildHeapTree(arr, i) {
    if (i >= arr.length) return null;
    return { val: arr[i], left: buildHeapTree(arr, 2 * i + 1), right: buildHeapTree(arr, 2 * i + 2), h: 1 };
  }

  function renderTreeSVG(root, highlight, showBF) {
    if (!root) return '<div style="padding:36px;text-align:center;color:var(--text-muted)">Tree is empty.</div>';
    var edges = [], nodes = [];
    function layout(n, x, y, dx) {
      if (!n) return;
      nodes.push({ n: n, x: x, y: y });
      if (n.left) { edges.push([x, y, x - dx, y + 66]); layout(n.left, x - dx, y + 66, Math.max(28, dx * 0.52)); }
      if (n.right) { edges.push([x, y, x + dx, y + 66]); layout(n.right, x + dx, y + 66, Math.max(28, dx * 0.52)); }
    }
    layout(root, 340, 40, 155);
    var maxY = Math.max.apply(null, nodes.map(function (o) { return o.y; })) + 50;
    var es = edges.map(function (e) {
      return '<line x1="' + e[0] + '" y1="' + e[1] + '" x2="' + e[2] + '" y2="' + e[3] + '" stroke="#94a3b8" stroke-width="2"/>';
    }).join("");
    var ns = nodes.map(function (o) {
      var bf = showBF ? getH(o.n.left) - getH(o.n.right) : null;
      var active = o.n.val === highlight;
      var fill = active ? "#059669" : "#1e293b";
      var stroke = active ? "#059669" : "#3b82f6";
      return '<g><circle cx="' + o.x + '" cy="' + o.y + '" r="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.4"/>' +
        '<text x="' + o.x + '" y="' + (o.y + 4.5) + '" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="12.5" font-weight="700">' + o.n.val + "</text>" +
        (showBF ? '<rect x="' + (o.x + 22) + '" y="' + (o.y - 24) + '" width="38" height="16" rx="4" fill="' + (document.body.classList.contains("dark-theme") ? "#151b26" : "#ffffff") + '" stroke="' + (Math.abs(bf) > 1 ? "#dc2626" : "#38bdf8") + '" stroke-width="1"/>' +
          '<text x="' + (o.x + 41) + '" y="' + (o.y - 12.5) + '" text-anchor="middle" fill="' + (document.body.classList.contains("dark-theme") ? "#38bdf8" : "#0284c7") + '" font-family="monospace" font-size="9.5" font-weight="700">bf=' + bf + "</text>" : "") +
        "</g>";
    }).join("");
    return '<svg viewBox="-20 -10 730 ' + Math.max(250, maxY) + '" style="width:100%;height:auto;display:block;">' + es + ns + "</svg>";
  }

  SM.algorithms.structures.trees = {
    bstInsert: bstInsert, bstDelete: bstDelete, avlInsert: avlInsert,
    buildHeapTree: buildHeapTree, renderTreeSVG: renderTreeSVG
  };
})(window.StrucMorph);
