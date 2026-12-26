/* Global Command Palette (Ctrl+K / Cmd+K) - Instant Search Across 64 Topics, Labs & Actions */
(function (SM) {
  var STATIC_ITEMS = [
    { kind: "Page", title: "Home / Welcome Hub", sub: "Landing page & platform overview", view: "welcome" },
    { kind: "Page", title: "DSA Encyclopedia (64 Topics)", sub: "Search algorithms & data structures", view: "encyclopedia" },
    { kind: "DS Lab", title: "Linear Data Structures", sub: "Stack, Queue, Doubly Linked List", view: "structures", ds: "stack" },
    { kind: "DS Lab", title: "Trees & Heaps Studio", sub: "BST, AVL Tree, Max-Heap", view: "structures", ds: "avl" },
    { kind: "DS Lab", title: "Hash, Trie, LRU & DSU", sub: "Hash Table, Trie, LRU Cache, Union-Find", view: "structures", ds: "hash" },
    { kind: "Algorithm", title: "Sorting Visualizer (10)", sub: "Bubble, Merge, Quick, Heap, Counting, Radix", view: "sorting" },
    { kind: "Algorithm", title: "Graphs & Max-Flow Studio (7)", sub: "BFS, DFS, Dijkstra, Bellman-Ford, MST, Flow", view: "graphs" },
    { kind: "Algorithm", title: "DP, Greedy & Math Lab", sub: "Knapsack, LCS, Coin Change, LIS, Kadane, Sieve", view: "dp" },
    { kind: "Algorithm", title: "Search, KMP & N-Queens", sub: "Binary Search, Jump Search, Rabin-Karp, KMP", view: "strings" },
    { kind: "Analysis", title: "Recurrences & Growth Chart", sub: "Master Theorem solver & Big-O curves", view: "recurrence" },
    { kind: "Analysis", title: "Head-to-Head Algorithm Race", sub: "Compare two sorts side by side", view: "race" },
    { kind: "Analysis", title: "Benchmark & Stress Lab", sub: "Live runtime telemetry & CSV export", view: "benchmark" },
    { kind: "Real-World", title: "Dhaka Smart City Simulator", sub: "22 intersections, traffic & closure routing", view: "smart-city" },
    { kind: "Teaching", title: "Classroom Dry-Run Walkthroughs (9)", sub: "Analogy, step board, pseudocode, complexity, pros & cons", view: "walkthrough" },
    { kind: "Frontier", title: "2D Pathfinding, Patterns & Code Sandbox", sub: "A* vs Dijkstra vs BFS grid, Sliding Window, Custom JS", view: "frontier" },
    { kind: "Labs", title: "Advanced Studio & Progress Dashboard", sub: "Custom Huffman, Knapsack, What-If, Cheat Sheet, Presets", view: "studio" },
    { kind: "Practice", title: "Predict-the-Next-Step Quiz", sub: "Randomized classroom quiz generator", view: "quiz" },
    { kind: "Page", title: "About & Developer", sub: "MD Tanvir Ahmmed - CSE Dept., BUBT", view: "about" },
    { kind: "Action", title: "Toggle White / Black Mode", sub: "Switch high-contrast theme", action: "theme" },
    { kind: "Action", title: "Toggle Presenter Mode", sub: "Enlarge UI for classroom projection", action: "presenter" },
    { kind: "Action", title: "Open Quick Tutorial", sub: "Learn how to use StrucMorph", action: "tutorial" }
  ];

  SM.modules.initCommandPalette = function () {
    var modal = document.getElementById("cmd-modal");
    var input = document.getElementById("cmd-input");
    var list = document.getElementById("cmd-list");
    var closeBtn = document.getElementById("cmd-close");
    if (!modal || !input || !list) return;

    var activeIdx = 0;
    var results = [];

    function allItems() {
      var cat = (SM.data.catalog || []).map(function (t) {
        return {
          kind: t.category,
          title: t.name,
          sub: "Avg " + t.avg + " | Space " + t.space + " - " + (t.summary || "").slice(0, 56),
          view: t.targetView || "encyclopedia",
          topicId: t.id
        };
      });
      return STATIC_ITEMS.concat(cat);
    }

    function execute(item) {
      if (!item) return;
      close();
      if (item.action === "theme") {
        var tb = document.getElementById("btn-theme");
        if (tb) tb.click();
        return;
      }
      if (item.action === "presenter") {
        var pb = document.getElementById("btn-presenter");
        if (pb) pb.click();
        return;
      }
      if (item.action === "tutorial") {
        var tm = document.getElementById("tutorial-modal");
        if (tm) tm.classList.add("open");
        return;
      }
      SM.core.switchView(item.view);
      if (item.ds && SM.modules.selectStructure) SM.modules.selectStructure(item.ds);
      if (item.topicId && item.view === "encyclopedia") {
        var se = document.getElementById("enc-search");
        if (se) { se.value = item.title; se.dispatchEvent(new Event("input")); }
      }
    }

    function render() {
      var q = (input.value || "").toLowerCase().trim();
      var pool = allItems();
      results = q ? pool.filter(function (it) {
        return (it.title + " " + it.sub + " " + it.kind).toLowerCase().indexOf(q) !== -1;
      }) : pool.slice(0, 14);
      results = results.slice(0, 16);
      if (activeIdx >= results.length) activeIdx = 0;

      if (!results.length) {
        list.innerHTML = '<div class="cmd-empty">No results for "' + SM.core.escapeHtml(q) + '". Try "Dijkstra", "AVL", or "Quiz".</div>';
        return;
      }
      list.innerHTML = results.map(function (it, idx) {
        return '<button type="button" class="cmd-item' + (idx === activeIdx ? " active" : "") + '" data-cmd-idx="' + idx + '">' +
          '<div><div class="cmd-item-title">' + SM.core.escapeHtml(it.title) + '</div><div class="cmd-item-sub">' + SM.core.escapeHtml(it.sub) + '</div></div>' +
          '<span class="badge badge-neutral">' + SM.core.escapeHtml(it.kind) + "</span></button>";
      }).join("");
      list.querySelectorAll("[data-cmd-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          execute(results[Number(btn.getAttribute("data-cmd-idx"))]);
        });
      });
    }

    function open() {
      modal.classList.add("open");
      input.value = "";
      activeIdx = 0;
      render();
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() { modal.classList.remove("open"); }

    document.querySelectorAll("[data-open-cmd]").forEach(function (b) {
      b.addEventListener("click", open);
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    input.addEventListener("input", function () { activeIdx = 0; render(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = Math.min(results.length - 1, activeIdx + 1); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); render(); }
      else if (e.key === "Enter" && results[activeIdx]) { e.preventDefault(); execute(results[activeIdx]); }
      else if (e.key === "Escape") close();
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.classList.contains("open")) close(); else open();
      } else if (e.key === "Escape" && modal.classList.contains("open")) {
        close();
      }
    });
  };
})(window.StrucMorph);
