/* Global English / Bangla Language Toggle */
(function (SM) {
  var KEY = "strucmorph_lang";
  var current = "en";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "bn" || saved === "en") current = saved;
  } catch (e) {}

  SM.core.getLang = function () {
    return current;
  };

  SM.core.t = function (enText, bnText) {
    return current === "bn" && bnText ? bnText : enText;
  };

  SM.core.setLang = function (lang) {
    current = lang === "bn" ? "bn" : "en";
    try { localStorage.setItem(KEY, current); } catch (e) {}
    document.documentElement.setAttribute("data-lang", current);
    var btn = document.getElementById("btn-lang");
    if (btn) {
      btn.textContent = current === "bn" ? "EN" : "বাং";
      btn.title = current === "bn" ? "Switch explanation language to English" : "ব্যাখ্যার ভাষা বাংলায় পরিবর্তন করুন";
    }
    try {
      document.dispatchEvent(new CustomEvent("sm:langchange", { detail: { lang: current } }));
    } catch (e) {
      /* fallback for older engines */
    }
  };

  SM.core.initI18n = function () {
    SM.core.setLang(current);
    var btn = document.getElementById("btn-lang");
    if (btn) {
      btn.addEventListener("click", function () {
        SM.core.setLang(current === "en" ? "bn" : "en");
      });
    }
  };
})(window.StrucMorph);
