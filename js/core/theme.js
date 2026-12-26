/* Light/Dark Theme & Classroom Presenter Mode */
(function (SM) {
  SM.core.initTheme = function () {
    var themeBtn = document.getElementById("btn-theme");
    var presBtn = document.getElementById("btn-presenter");

    try {
      if (localStorage.getItem("strucmorph_theme") === "dark") {
        document.body.classList.add("dark-theme");
      }
    } catch (err) { /* ignore storage errors */ }

    var syncLabel = function () {
      if (!themeBtn) return;
      themeBtn.textContent = document.body.classList.contains("dark-theme") ? "White Mode" : "Black Mode";
    };
    syncLabel();

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");
        var isDark = document.body.classList.contains("dark-theme");
        try { localStorage.setItem("strucmorph_theme", isDark ? "dark" : "light"); } catch (e) {}
        syncLabel();
        if (SM.modules.redrawGrowthChart) SM.modules.redrawGrowthChart();
        if (SM.modules.redrawGraph) SM.modules.redrawGraph();
        if (SM.modules.redrawCity) SM.modules.redrawCity();
      });
    }

    function setPresenter(on) {
      document.body.classList.toggle("presenter-mode", on);
      if (presBtn) {
        presBtn.classList.toggle("is-on", on);
        presBtn.classList.toggle("btn-presenter-active", on);
        presBtn.textContent = on ? "Exit Presenter" : "Presenter";
      }
      try {
        if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(function () {});
        } else if (!on && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      } catch (err) { /* ignore fullscreen restrictions */ }
      if (SM.modules.redrawGraph) SM.modules.redrawGraph();
      if (SM.modules.redrawCity) SM.modules.redrawCity();
      if (SM.modules.redrawGrowthChart) SM.modules.redrawGrowthChart();
    }
    SM.core.setPresenter = setPresenter;
    if (presBtn) {
      presBtn.addEventListener("click", function () {
        setPresenter(!document.body.classList.contains("presenter-mode"));
      });
    }
    document.querySelectorAll("[data-exit-presenter]").forEach(function (btn) {
      btn.addEventListener("click", function () { setPresenter(false); });
    });
  };
})(window.StrucMorph);
