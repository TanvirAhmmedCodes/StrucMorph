/* Tutorial Modal Controller */
(function (SM) {
  SM.modules.initTutorialModal = function () {
    var modal = document.getElementById("tutorial-modal");
    var closeBtn = document.getElementById("tutorial-close");
    if (!modal) return;
    document.querySelectorAll("[data-open-tutorial]").forEach(function (btn) {
      btn.addEventListener("click", function () { modal.classList.add("open"); });
    });
    if (closeBtn) closeBtn.addEventListener("click", function () { modal.classList.remove("open"); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });
  };
})(window.StrucMorph);
