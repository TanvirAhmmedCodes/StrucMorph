/* Persistent Visit Counter (localStorage + safe live global counter sync) */
(function (SM) {
  SM.core.initVisitCounter = function () {
    var el = document.getElementById("visit-count");
    if (!el) return;

    var key = "strucmorph_visits_v2";
    var count = 0;
    try {
      count = Number(localStorage.getItem(key) || "0");
      if (!sessionStorage.getItem("strucmorph_counted_v2")) {
        count += 1;
        localStorage.setItem(key, String(count));
        sessionStorage.setItem("strucmorph_counted_v2", "1");
      }
    } catch (err) {
      count = 1;
    }
    el.textContent = count.toLocaleString();

    if (window.location.protocol.indexOf("http") === 0 && typeof fetch === "function") {
      fetch("https://api.counterapi.dev/v1/strucmorph-dsa-lab/visits/up")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && typeof data.count === "number" && data.count > count) {
            el.textContent = data.count.toLocaleString();
          }
        })
        .catch(function () {});
    }
  };
})(window.StrucMorph);
