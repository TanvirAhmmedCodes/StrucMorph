/* Persistent DSA Mastery Progress Tracker (localStorage) */
(function (SM) {
  var KEY = "strucmorph_completed_topics";

  function loadSet() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
  }
  function saveSet(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
  }

  SM.core.progress = {
    isDone: function (id) {
      return loadSet().indexOf(id) !== -1;
    },
    toggle: function (id) {
      var list = loadSet();
      var idx = list.indexOf(id);
      if (idx === -1) list.push(id);
      else list.splice(idx, 1);
      saveSet(list);
      SM.core.progress.renderBar();
      return idx === -1;
    },
    count: function () {
      return loadSet().length;
    },
    total: function () {
      return (SM.data.catalog || []).length || 64;
    },
    renderBar: function () {
      var done = SM.core.progress.count();
      var total = SM.core.progress.total();
      var pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100));
      document.querySelectorAll("[data-progress-label]").forEach(function (el) {
        el.textContent = done + " / " + total + " completed (" + pct + "%)";
      });
      document.querySelectorAll("[data-progress-fill]").forEach(function (el) {
        el.style.width = pct + "%";
      });
    }
  };

  /* Shareable URL State Helper */
  SM.core.copyShareLink = function (params, btnEl) {
    var base = window.location.href.split("#")[0];
    var q = Object.keys(params).map(function (k) {
      return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
    }).join("&");
    var url = base + "#" + (params.view || "sorting") + (q ? "?" + q : "");
    var done = function () {
      if (!btnEl) return;
      var old = btnEl.textContent;
      btnEl.textContent = "Link Copied!";
      setTimeout(function () { btnEl.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      done();
    }
    return url;
  };
})(window.StrucMorph);
