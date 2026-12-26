/* Data Structures Studio View Controller */
(function (SM) {
  SM.modules.initStructuresView = function () {
    var dsSel = document.getElementById("ds-type");
    var valIn = document.getElementById("ds-val");
    var stage = document.getElementById("ds-stage");
    var logEl = document.getElementById("ds-log");
    var infoEl = document.getElementById("ds-info");
    if (!dsSel || !stage) return;

    var T = SM.algorithms.structures.trees;
    var A = SM.algorithms.structures.advanced;
    var lin = SM.algorithms.structures.linearOps.createState();

    var state = {
      stack: lin.stack, queue: lin.queue, linked: lin.linked,
      bst: null, avl: null, heap: [85, 62, 74, 30, 45, 50],
      hash: [[], [], [], [], [], [], []],
      trie: { ch: {}, end: false },
      lruCap: 4, lru: [["A", "100"], ["B", "200"], ["C", "300"]],
      dsu: [0, 1, 2, 3, 4, 5, 6, 7], hi: null
    };

    [50, 30, 70, 20, 40, 60, 80].forEach(function (v) { state.bst = T.bstInsert(state.bst, v); });
    [40, 20, 60, 10, 30, 50, 70].forEach(function (v) { state.avl = T.avlInsert(state.avl, v); });
    [14, 21, 10, 35, 17].forEach(function (v) { state.hash[Math.abs(v) % 7].push(v); });
    ["algo", "avl", "array", "graph", "greedy", "trie"].forEach(function (w) { A.trieInsert(state.trie, w); });

    var META = {
      avl: "Guaranteed O(log n) insert/search | Self-balancing rotations (LL, RR, LR, RL)",
      bst: "Avg O(log n), Worst O(n) | Ordered binary tree (left < parent < right)",
      heap: "Insert/Extract O(log n), Peek O(1) | Array-backed complete binary tree",
      stack: "Push/Pop/Peek O(1) | LIFO",
      queue: "Enqueue/Dequeue O(1) | FIFO",
      linked: "Head/Tail O(1), Search O(n) | Doubly linked node chain",
      hash: "Avg O(1) | Separate chaining with m = 7 buckets",
      trie: "O(L) word operations | Shared prefix tree",
      lru: "Get/Put O(1) | Capacity 4 with least-recently-used eviction",
      dsu: "Amortized O(alpha(n)) | Enter 'a,b' (e.g. 0,3) to Union"
    };

    function log(msg) { logEl.innerHTML = '<div class="note-label">Operation Log</div>' + SM.core.escapeHtml(msg); }

    function render() {
      var t = dsSel.value;
      infoEl.innerHTML = '<span class="badge">' + META[t] + "</span>";
      if (t === "stack") {
        stage.innerHTML = '<div class="ds-row" style="flex-direction:column-reverse;align-items:center;gap:6px;min-height:240px;">' +
          (state.stack.length ? state.stack.map(function (v, i) {
            return '<div class="ds-node' + (i === state.stack.length - 1 ? " active" : "") + '" style="min-width:140px;justify-content:space-between;"><span>' + v + '</span><span class="ds-sub">' + (i === state.stack.length - 1 ? "TOP" : "#" + i) + "</span></div>";
          }).join("") : '<span class="muted">Stack empty</span>') + "</div>";
      } else if (t === "queue") {
        stage.innerHTML = '<div class="ds-row"><span class="badge badge-green">FRONT</span>' +
          state.queue.map(function (v, i) {
            return '<div class="ds-node' + (i === 0 ? " warn" : "") + '">' + v + "</div>" + (i < state.queue.length - 1 ? '<span class="ds-arrow">-&gt;</span>' : "");
          }).join("") + '<span class="badge badge-amber">REAR</span></div>';
      } else if (t === "linked") {
        stage.innerHTML = '<div class="ds-row"><span class="badge">HEAD</span>' +
          state.linked.map(function (v, i) {
            return '<div class="ds-node' + (v === state.hi ? " active" : "") + '">' + v + '<span class="ds-sub">#' + i + "</span></div>" + (i < state.linked.length - 1 ? '<span class="ds-arrow">&lt;-&gt;</span>' : "");
          }).join("") + '<span class="badge badge-neutral">NULL</span></div>';
      } else if (t === "bst") {
        stage.innerHTML = T.renderTreeSVG(state.bst, state.hi, false);
      } else if (t === "avl") {
        stage.innerHTML = T.renderTreeSVG(state.avl, state.hi, true);
      } else if (t === "heap") {
        stage.innerHTML = '<div class="ds-row" style="min-height:auto;padding-bottom:6px;">' +
          state.heap.map(function (v, i) { return '<div class="ds-node' + (i === 0 ? " active" : "") + '" style="padding:5px 10px;">' + v + '<span class="ds-sub">[' + i + "]</span></div>"; }).join("") +
          "</div>" + T.renderTreeSVG(T.buildHeapTree(state.heap, 0), state.hi, false);
      } else if (t === "hash") {
        stage.innerHTML = '<div style="padding:16px;display:flex;flex-direction:column;gap:8px;">' +
          state.hash.map(function (b, idx) {
            return '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="badge" style="min-width:64px;justify-content:center;">[' + idx + "]</span>" +
              (b.length ? b.map(function (v, i) { return '<div class="ds-node' + (v === state.hi ? " active" : "") + '" style="padding:4px 10px;">' + v + "</div>" + (i < b.length - 1 ? '<span class="ds-arrow">-&gt;</span>' : ""); }).join("") : '<span class="muted">empty</span>') + "</div>";
          }).join("") + "</div>";
      } else if (t === "trie") {
        var words = []; A.collectTrie(state.trie, "", words);
        stage.innerHTML = '<div style="padding:18px;"><div class="muted" style="font-size:.76rem;margin-bottom:8px;">STORED WORDS (' + words.length + ')</div><div style="display:flex;flex-wrap:wrap;gap:8px;">' +
          words.map(function (w) { return '<span class="badge' + (w === state.hi ? " badge-green" : "") + '" style="font-size:.88rem;padding:5px 10px;">' + w + "</span>"; }).join("") + "</div></div>";
      } else if (t === "lru") {
        stage.innerHTML = '<div class="ds-row"><span class="badge badge-green">MRU</span>' +
          state.lru.map(function (kv, i) {
            return '<div class="ds-node' + (kv[0] === state.hi ? " active" : "") + '">' + kv[0] + ":" + kv[1] + '<span class="ds-sub">#' + i + "</span></div>" + (i < state.lru.length - 1 ? '<span class="ds-arrow">&lt;-&gt;</span>' : "");
          }).join("") + '<span class="badge badge-red">LRU</span></div>';
      } else if (t === "dsu") {
        var groups = {};
        for (var i = 0; i < state.dsu.length; i++) {
          var r = A.dsuFind(state.dsu, i);
          (groups[r] = groups[r] || []).push(i);
        }
        stage.innerHTML = '<div style="padding:16px;display:flex;flex-wrap:wrap;gap:12px;">' +
          Object.keys(groups).map(function (root) {
            return '<div class="card" style="padding:10px 14px;"><span class="badge badge-green" style="margin-bottom:6px;">Root ' + root + '</span><div style="display:flex;gap:5px;flex-wrap:wrap;">' +
              groups[root].map(function (m) { return '<div class="ds-node" style="padding:5px 9px;">' + m + "</div>"; }).join("") + "</div></div>";
          }).join("") + "</div>";
      }
    }

    function insertOp() {
      var raw = valIn.value.trim(), t = dsSel.value;
      state.hi = null;
      if (t === "trie") {
        var w = raw.toLowerCase().replace(/[^a-z]/g, "");
        if (!w) { log("Enter an alphabetic word."); return; }
        A.trieInsert(state.trie, w); state.hi = w; log('Inserted word "' + w + '" into Trie.');
      } else if (t === "lru") {
        var parts = raw.split(/[:=,]/);
        var k = (parts[0] || String(SM.core.randInt(10, 99))).trim();
        var v = (parts[1] || String(SM.core.randInt(100, 999))).trim();
        state.lru = state.lru.filter(function (x) { return x[0] !== k; });
        state.lru.unshift([k, v]);
        var ev = "";
        if (state.lru.length > state.lruCap) ev = " Evicted LRU key " + state.lru.pop()[0] + ".";
        state.hi = k; log("PUT(" + k + ", " + v + ") moved to MRU." + ev);
      } else if (t === "dsu") {
        var pair = SM.core.parseNums(raw);
        if (pair.length < 2 || pair[0] < 0 || pair[1] < 0 || pair[0] > 7 || pair[1] > 7) { log("Enter two indices 0-7 separated by comma, e.g. 0,3"); return; }
        var ra = A.dsuFind(state.dsu, pair[0]), rb = A.dsuFind(state.dsu, pair[1]);
        if (ra !== rb) { state.dsu[rb] = ra; log("UNION(" + pair[0] + ", " + pair[1] + ") merged root " + rb + " into " + ra + "."); }
        else log("Already in the same component (root " + ra + ").");
      } else {
        var num = raw === "" ? SM.core.randInt(5, 95) : Number(raw);
        if (Number.isNaN(num)) { log("Enter a valid integer."); return; }
        state.hi = num;
        if (t === "stack") { state.stack.push(num); log("PUSH(" + num + ")."); }
        else if (t === "queue") { state.queue.push(num); log("ENQUEUE(" + num + ")."); }
        else if (t === "linked") { state.linked.push(num); log("Inserted " + num + " at tail."); }
        else if (t === "bst") { state.bst = T.bstInsert(state.bst, num); log("Inserted " + num + " into BST."); }
        else if (t === "avl") { state.avl = T.avlInsert(state.avl, num); log("Inserted " + num + " into AVL and rebalanced."); }
        else if (t === "heap") {
          state.heap.push(num);
          var i = state.heap.length - 1;
          while (i > 0) {
            var p = Math.floor((i - 1) / 2);
            if (state.heap[p] >= state.heap[i]) break;
            var tmp = state.heap[p]; state.heap[p] = state.heap[i]; state.heap[i] = tmp; i = p;
          }
          log("Inserted " + num + " into Max-Heap.");
        } else if (t === "hash") {
          var b = Math.abs(num) % 7;
          if (state.hash[b].indexOf(num) === -1) state.hash[b].push(num);
          log("hash(" + num + ") = " + num + " mod 7 = " + b + ".");
        }
      }
      valIn.value = "";
      render();
    }

    function removeOp() {
      var t = dsSel.value; state.hi = null;
      if (t === "stack") log(state.stack.length ? "POP() removed " + state.stack.pop() + "." : "Stack empty.");
      else if (t === "queue") log(state.queue.length ? "DEQUEUE() removed " + state.queue.shift() + "." : "Queue empty.");
      else if (t === "linked") log(state.linked.length ? "Removed tail " + state.linked.pop() + "." : "List empty.");
      else if (t === "lru") { var r = state.lru.pop(); log(r ? "Evicted " + r[0] + "." : "Cache empty."); }
      else if (t === "dsu") { state.dsu = [0, 1, 2, 3, 4, 5, 6, 7]; log("Reset DSU to 8 singleton sets."); }
      else if (t === "heap") {
        if (!state.heap.length) { log("Heap empty."); return; }
        var mx = state.heap[0], last = state.heap.pop();
        if (state.heap.length) {
          state.heap[0] = last;
          var i = 0;
          while (true) {
            var largest = i, l = 2 * i + 1, ri = 2 * i + 2;
            if (l < state.heap.length && state.heap[l] > state.heap[largest]) largest = l;
            if (ri < state.heap.length && state.heap[ri] > state.heap[largest]) largest = ri;
            if (largest === i) break;
            var tmp = state.heap[i]; state.heap[i] = state.heap[largest]; state.heap[largest] = tmp; i = largest;
          }
        }
        log("extractMax() removed " + mx + ".");
      } else if (t === "bst") {
        var n = Number(valIn.value);
        if (!Number.isNaN(n) && valIn.value.trim() !== "") { state.bst = T.bstDelete(state.bst, n); log("Deleted " + n + " from BST."); }
        else { state.bst = null; [50, 30, 70, 20, 40, 60, 80].forEach(function (x) { state.bst = T.bstInsert(state.bst, x); }); log("Reset BST."); }
      } else if (t === "avl") { state.avl = null; [40, 20, 60, 10, 30, 50, 70].forEach(function (x) { state.avl = T.avlInsert(state.avl, x); }); log("Reset AVL."); }
      else if (t === "hash") { state.hash = [[], [], [], [], [], [], []]; log("Cleared Hash Table."); }
      else if (t === "trie") { state.trie = { ch: {}, end: false }; ["algo", "avl", "array", "graph", "trie"].forEach(function (w) { A.trieInsert(state.trie, w); }); log("Reset Trie."); }
      render();
    }

    var insBtn = document.getElementById("ds-insert");
    var remBtn = document.getElementById("ds-remove");
    var BTN_MAP = {
      stack: ["Push Value", "Pop Top"],
      queue: ["Enqueue", "Dequeue"],
      linked: ["Insert Tail", "Remove Tail"],
      bst: ["Insert Node", "Delete / Reset"],
      avl: ["Insert & Balance", "Reset AVL"],
      heap: ["Insert Key", "Extract Max"],
      hash: ["Insert Key", "Clear Table"],
      trie: ["Insert Word", "Reset Trie"],
      lru: ["PUT (k:v)", "Evict LRU"],
      dsu: ["Union (a,b)", "Reset Sets"]
    };
    function syncButtons() {
      var pair = BTN_MAP[dsSel.value] || ["Insert", "Remove"];
      if (insBtn) insBtn.textContent = pair[0];
      if (remBtn) remBtn.textContent = pair[1];
    }
    SM.modules.selectStructure = function (type) {
      if (BTN_MAP[type]) { dsSel.value = type; syncButtons(); render(); }
    };
    insBtn.addEventListener("click", insertOp);
    remBtn.addEventListener("click", removeOp);
    dsSel.addEventListener("change", function () { syncButtons(); render(); SM.core.switchView("structures", dsSel.value); });
    valIn.addEventListener("keydown", function (e) { if (e.key === "Enter") insertOp(); });
    syncButtons();
    render();
  };
})(window.StrucMorph);
