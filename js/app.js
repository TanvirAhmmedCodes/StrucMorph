/* StrucMorph Application Bootstrap */
(function (SM) {
  function runSafe(name, fn) {
    try {
      if (typeof fn === "function") fn();
    } catch (err) {
      if (window.console && console.error) console.error("[StrucMorph] Failed to init " + name + ":", err);
    }
  }

  function boot() {
    runSafe("VisitCounter", SM.core.initVisitCounter);
    runSafe("Theme", SM.core.initTheme);
    runSafe("Router", SM.core.initRouter);
    runSafe("Shortcuts", SM.core.initShortcuts);
    runSafe("TutorialModal", SM.modules.initTutorialModal);
    runSafe("CommandPalette", SM.modules.initCommandPalette);
    runSafe("HeroCanvas", SM.modules.initHeroCanvas);
    runSafe("EncyclopediaView", SM.modules.initEncyclopediaView);
    runSafe("SortingView", SM.modules.initSortingView);
    runSafe("StructuresView", SM.modules.initStructuresView);
    runSafe("GraphsView", SM.modules.initGraphsView);
    runSafe("GraphBuilder", SM.modules.initGraphBuilder);
    runSafe("DpGreedyView", SM.modules.initDpGreedyView);
    runSafe("StringsView", SM.modules.initStringsView);
    runSafe("RecurrenceView", SM.modules.initRecurrenceView);
    runSafe("RaceView", SM.modules.initRaceView);
    runSafe("BenchmarkView", SM.modules.initBenchmarkView);
    runSafe("SmartCityView", SM.modules.initSmartCityView);
    runSafe("QuizView", SM.modules.initQuizView);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window.StrucMorph);
