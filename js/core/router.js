/* Hash Router & Sidebar Navigation */
(function (SM) {
  var TITLES = {
    welcome: "Welcome to StrucMorph",
    encyclopedia: "World DSA Encyclopedia",
    sorting: "Sorting Visualizer",
    structures: "Data Structures Studio",
    graphs: "Graph & Max-Flow Studio",
    dp: "DP, Greedy & Math Lab",
    strings: "Searching, KMP & N-Queens",
    recurrence: "Recurrences & Growth Chart",
    race: "Head-to-Head Algorithm Race",
    benchmark: "Benchmark & Stress Lab",
    "smart-city": "Dhaka Smart City Simulator",
    walkthrough: "Classroom Dry-Run Mode",
    studio: "Advanced Studio & Dashboard",
    frontier: "Pathfinding, Patterns & Sandbox",
    quiz: "Predict-the-Next-Step Quiz",
    about: "About StrucMorph"
  };

  SM.core.switchView = function (viewId, dsKey) {
    if (!TITLES[viewId]) viewId = "welcome";
    document.querySelectorAll(".view-section").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "view-" + viewId);
    });
    var activeDsGroup = null;
    if (viewId === "structures") {
      if (dsKey === "stack" || dsKey === "queue" || dsKey === "linked") activeDsGroup = "stack";
      else if (dsKey === "bst" || dsKey === "avl" || dsKey === "heap") activeDsGroup = "avl";
      else if (dsKey === "hash" || dsKey === "trie" || dsKey === "lru" || dsKey === "dsu") activeDsGroup = "hash";
      else activeDsGroup = "stack";
    }
    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      var bv = btn.getAttribute("data-view");
      var bd = btn.getAttribute("data-ds");
      var isActive = viewId === "structures"
        ? (bv === "structures" && bd === activeDsGroup)
        : (bv === viewId);
      btn.classList.toggle("active", isActive);
    });
    var titleEl = document.getElementById("topbar-title");
    if (titleEl) titleEl.textContent = TITLES[viewId];

    var sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");

    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + viewId);
      }
    } catch (err) {
      /* Ignore replaceState errors on restricted file:// contexts */
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  SM.core.initRouter = function () {
    document.querySelectorAll("[data-view]").forEach(function (el) {
      el.addEventListener("click", function () {
        var dsJump = el.getAttribute("data-ds");
        SM.core.switchView(el.getAttribute("data-view"), dsJump);
        if (dsJump && SM.modules.selectStructure) SM.modules.selectStructure(dsJump);
      });
    });
    var mobBtn = document.getElementById("mobile-menu-btn");
    var sidebar = document.getElementById("sidebar");
    if (mobBtn && sidebar) {
      mobBtn.addEventListener("click", function () {
        sidebar.classList.toggle("open");
      });
    }
    try {
      if (localStorage.getItem("strucmorph_sidebar_collapsed") === "1") {
        document.body.classList.add("sidebar-collapsed");
      }
    } catch (e) {}
    var colBtn = document.getElementById("sidebar-collapse-btn");
    if (colBtn) {
      colBtn.addEventListener("click", function () {
        document.body.classList.toggle("sidebar-collapsed");
        try { localStorage.setItem("strucmorph_sidebar_collapsed", document.body.classList.contains("sidebar-collapsed") ? "1" : "0"); } catch (e) {}
      });
    }
    var hash = (window.location.hash || "").replace("#", "");
    if (hash && TITLES[hash]) {
      SM.core.switchView(hash);
    }
  };
})(window.StrucMorph);
