/* World DSA Encyclopedia View Controller (Dedicated Topic View, Copy Code, Recent & Related) */
(function (SM) {
  var RECENT_KEY = "strucmorph_recent_topics";

  function loadRecent() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveRecent(id) {
    var list = loadRecent().filter(function (x) { return x !== id; });
    list.unshift(id);
    if (list.length > 6) list = list.slice(0, 6);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) {}
  }

  SM.modules.initEncyclopediaView = function () {
    var searchEl = document.getElementById("enc-search");
    var catEl = document.getElementById("enc-category");
    var lvlEl = document.getElementById("enc-level");
    var recentEl = document.getElementById("enc-recent");
    var gridEl = document.getElementById("enc-grid");
    var countEl = document.getElementById("enc-count");
    var modal = document.getElementById("enc-modal");
    var body = document.getElementById("enc-modal-body");
    var closeBtn = document.getElementById("enc-modal-close");
    if (!gridEl || !searchEl) return;

    var catalog = SM.data.catalog;
    var cats = ["All"];
    catalog.forEach(function (it) { if (cats.indexOf(it.category) === -1) cats.push(it.category); });
    cats.forEach(function (c) { catEl.add(new Option(c, c)); });

    function levelBadge(lvl) {
      if (lvl === "Beginner") return '<span class="badge badge-green">Beginner</span>';
      if (lvl === "Advanced") return '<span class="badge badge-red">Advanced</span>';
      return '<span class="badge badge-amber">Intermediate</span>';
    }

    function renderRecent() {
      if (!recentEl) return;
      var ids = loadRecent();
      if (!ids.length) { recentEl.style.display = "none"; return; }
      recentEl.style.display = "flex";
      recentEl.innerHTML = '<span class="muted mono" style="font-size:0.72rem;font-weight:700;text-transform:uppercase;">Recent:</span>' +
        ids.map(function (id) {
          var it = catalog.filter(function (x) { return x.id === id; })[0];
          return it ? '<button type="button" class="btn btn-sm" data-recent="' + it.id + '">' + SM.core.escapeHtml(it.name) + "</button>" : "";
        }).join("");
      recentEl.querySelectorAll("[data-recent]").forEach(function (b) {
        b.addEventListener("click", function () {
          var it = catalog.filter(function (x) { return x.id === b.getAttribute("data-recent"); })[0];
          if (it) openDetail(it);
        });
      });
    }

    function openDetail(item) {
      saveRecent(item.id);
      renderRecent();
      var esc = SM.core.escapeHtml;
      var lvl = item.level || "Intermediate";
      var related = catalog.filter(function (x) { return x.category === item.category && x.id !== item.id; }).slice(0, 4);

      body.innerHTML =
        '<div class="mono muted" style="font-size:0.72rem;margin-bottom:8px;">Encyclopedia / ' + esc(item.category) + " / <strong>" + esc(item.name) + "</strong></div>" +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<h2 style="margin:0;">' + esc(item.name) + '</h2>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + levelBadge(lvl) + '<span class="badge badge-neutral">' + esc(item.category) + "</span></div>" +
        "</div>" +
        '<p class="secondary" style="margin-top:0;">' + esc(item.summary) + "</p>" +
        '<div class="table-wrap" style="margin-bottom:14px;"><table class="data-table"><thead><tr><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th><th>In-Place</th></tr></thead><tbody><tr>' +
          "<td><b>" + esc(item.best) + "</b></td><td><b>" + esc(item.avg) + "</b></td><td><b>" + esc(item.worst) + "</b></td><td><b>" + esc(item.space) + "</b></td><td>" + esc(item.stable || "N/A") + "</td><td>" + esc(item.inPlace || "N/A") + "</td>" +
        "</tr></tbody></table></div>" +
        '<div class="note-box" style="margin-bottom:12px;"><div class="note-label">Real-World Applications</div>' + esc(item.realLife) + "</div>" +
        (item.mistakes ? '<div class="note-box" style="margin-bottom:12px;border-left-color:var(--warn);"><div class="note-label" style="color:var(--amber);">Common Mistake to Avoid</div>' + esc(item.mistakes) + "</div>" : "") +
        '<div class="mono muted" style="font-size:0.7rem;font-weight:700;text-transform:uppercase;margin-bottom:5px;">Pseudocode</div>' +
        '<pre class="code-pre" style="margin-bottom:12px;">' + esc(item.pseudocode.join("\n")) + "</pre>" +
        '<div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-sm is-on" data-lang="cpp">C++</button>' +
          '<button type="button" class="btn btn-sm" data-lang="java">Java</button>' +
          '<button type="button" class="btn btn-sm" data-lang="python">Python</button>' +
          '<button type="button" class="btn btn-sm" id="enc-copy-code">Copy Code</button>' +
          '<button type="button" class="btn btn-sm" id="enc-mark-done">' + (SM.core.progress && SM.core.progress.isDone(item.id) ? "Completed" : "Mark Completed") + '</button>' +
          (item.targetView ? '<button type="button" class="btn btn-primary btn-sm" style="margin-left:auto;" id="enc-open-viz">Open Live Visualizer</button>' : "") +
        '</div><pre class="code-pre" id="enc-code">' + esc(item.cpp) + "</pre>" +
        (related.length ? '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);"><div class="mono muted" style="font-size:0.7rem;font-weight:700;text-transform:uppercase;margin-bottom:6px;">Related Topics</div><div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          related.map(function (r) { return '<button type="button" class="btn btn-sm" data-rel="' + r.id + '">' + esc(r.name) + "</button>"; }).join("") + "</div></div>" : "");

      var codeEl = document.getElementById("enc-code");
      body.querySelectorAll("[data-lang]").forEach(function (b) {
        b.addEventListener("click", function () {
          body.querySelectorAll("[data-lang]").forEach(function (x) { x.classList.remove("is-on"); });
          b.classList.add("is-on");
          codeEl.textContent = item[b.getAttribute("data-lang")];
        });
      });
      var doneBtn = document.getElementById("enc-mark-done");
      if (doneBtn && SM.core.progress) {
        if (SM.core.progress.isDone(item.id)) doneBtn.classList.add("is-on");
        doneBtn.addEventListener("click", function () {
          var isNow = SM.core.progress.toggle(item.id);
          doneBtn.classList.toggle("is-on", isNow);
          doneBtn.textContent = isNow ? "Completed" : "Mark Completed";
          render();
        });
      }
      var copyBtn = document.getElementById("enc-copy-code");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codeEl.textContent).then(function () {
              copyBtn.textContent = "Copied!";
              setTimeout(function () { copyBtn.textContent = "Copy Code"; }, 1400);
            });
          }
        });
      }
      var viz = document.getElementById("enc-open-viz");
      if (viz) viz.addEventListener("click", function () { modal.classList.remove("open"); SM.core.switchView(item.targetView); });
      body.querySelectorAll("[data-rel]").forEach(function (rb) {
        rb.addEventListener("click", function () {
          var next = catalog.filter(function (x) { return x.id === rb.getAttribute("data-rel"); })[0];
          if (next) openDetail(next);
        });
      });
      modal.classList.add("open");
    }

    function render() {
      var q = (searchEl.value || "").toLowerCase().trim(), cat = catEl.value;
      var lvl = lvlEl ? lvlEl.value : "All";
      var kind = window._encKind || "all";
      var dsCats = ["Linear", "Trees", "Hashing", "Heap", "Advanced DS", "Data Structures"];
      var filtered = catalog.filter(function (it) {
        var isDS = it.targetView === "structures" || dsCats.some(function (dc) { return (it.category || "").indexOf(dc) !== -1; });
        var kindOk = kind === "all" || (kind === "ds" ? isDS : !isDS);
        var lvlOk = lvl === "All" || (it.level || "Intermediate") === lvl;
        var hay = (it.name + " " + it.category + " " + it.summary + " " + it.realLife + " " + it.best + " " + it.avg + " " + it.worst + " " + it.space).toLowerCase();
        return kindOk && lvlOk && (cat === "All" || it.category === cat) && (!q || hay.indexOf(q) !== -1);
      });
      countEl.textContent = filtered.length + " / " + catalog.length + " topics";
      if (!filtered.length) {
        gridEl.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;padding:28px;"><p style="margin:0;">No topics match your current filter. Try clearing the search query or selecting All.</p></div>';
        return;
      }
      gridEl.innerHTML = filtered.map(function (it) {
        var isDone = SM.core.progress && SM.core.progress.isDone(it.id);
        return '<div class="card module-card" data-enc="' + it.id + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><div class="module-card-kicker">' + it.category + '</div><div style="display:flex;gap:4px;">' + (isDone ? '<span class="badge badge-green">Done</span>' : "") + levelBadge(it.level || "Intermediate") + '</div></div><h3 class="card-title">' + it.name + '</h3><p>' + it.summary + '</p><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:auto;"><span class="badge">Avg ' + it.avg + '</span><span class="badge badge-neutral">Space ' + it.space + "</span></div></div>";
      }).join("");
      gridEl.querySelectorAll("[data-enc]").forEach(function (card) {
        card.addEventListener("click", function () {
          var id = card.getAttribute("data-enc");
          var item = catalog.filter(function (x) { return x.id === id; })[0];
          if (item) openDetail(item);
        });
      });
    }

    document.querySelectorAll("[data-enc-kind]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll("[data-enc-kind]").forEach(function (p) { p.classList.remove("is-on"); });
        pill.classList.add("is-on");
        window._encKind = pill.getAttribute("data-enc-kind");
        render();
      });
    });
    closeBtn.addEventListener("click", function () { modal.classList.remove("open"); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });
    searchEl.addEventListener("input", render);
    catEl.addEventListener("change", render);
    if (lvlEl) lvlEl.addEventListener("change", render);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        modal.classList.remove("open");
        var tm = document.getElementById("tutorial-modal");
        if (tm) tm.classList.remove("open");
      }
    });
    if (SM.core.progress) SM.core.progress.renderBar();
    renderRecent();
    render();
  };
})(window.StrucMorph);
