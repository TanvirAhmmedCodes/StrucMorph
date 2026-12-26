/* Global StrucMorph Namespace & Shared Utilities */
window.StrucMorph = window.StrucMorph || {
  data: { catalog: [], graphs: {}, dhaka: {} },
  core: {},
  algorithms: {
    sorting: {},
    structures: {},
    graphs: {},
    dp: {},
    greedy: {},
    dcMath: {},
    searchStrings: {}
  },
  modules: {}
};

(function (SM) {
  SM.core.escapeHtml = function (str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  SM.core.parseNums = function (str, limit) {
    var out = String(str || "")
      .split(/[\s,]+/)
      .map(Number)
      .filter(function (x) { return !Number.isNaN(x); });
    return limit ? out.slice(0, limit) : out;
  };

  SM.core.randInt = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  SM.core.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  };
})(window.StrucMorph);
