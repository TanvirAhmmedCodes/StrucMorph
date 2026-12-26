/* Quiz View Controller */
(function (SM) {
  SM.modules.initQuizView = function () {
    var box = document.getElementById("quiz-stage");
    var newBtn = document.getElementById("quiz-new");
    if (!box || !newBtn) return;
    var qs = [], idx = 0, score = 0;

    function start() { qs = SM.data.generateQuiz(); idx = 0; score = 0; renderQ(); }
    function renderQ() {
      if (idx >= qs.length) {
        box.innerHTML = '<div class="card" style="text-align:center;padding:28px;"><h2 style="margin-top:0;">Quiz Complete</h2><div class="kpi-val" style="font-size:2.2rem;">' + score + " / " + qs.length + '</div><p class="secondary">Click "New Quiz" to generate another randomized set.</p></div>';
        return;
      }
      var q = qs[idx];
      box.innerHTML = '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span class="badge">' + q.tag + '</span><span class="step-counter">Q' + (idx + 1) + "/" + qs.length + " | Score " + score + '</span></div><h3 style="margin:6px 0 14px;">' + SM.core.escapeHtml(q.prompt) + '</h3>' +
        q.options.map(function (o, i) { return '<button type="button" class="btn quiz-opt" data-qi="' + i + '">' + String.fromCharCode(65 + i) + ". " + SM.core.escapeHtml(o) + "</button>"; }).join("") +
        '<div id="quiz-fb" style="margin-top:10px;"></div></div>';

      box.querySelectorAll(".quiz-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var picked = Number(btn.getAttribute("data-qi"));
          var all = box.querySelectorAll(".quiz-opt");
          all.forEach(function (b) { b.disabled = true; });
          all[q.answerIndex].classList.add("correct");
          if (picked === q.answerIndex) score++; else btn.classList.add("wrong");
          var fb = document.getElementById("quiz-fb");
          fb.innerHTML = '<div class="note-box"><div class="note-label">' + (picked === q.answerIndex ? "Correct" : "Incorrect") + "</div>" + SM.core.escapeHtml(q.explanation) + '<div style="margin-top:8px;"><button type="button" class="btn btn-primary btn-sm" id="quiz-next">' + (idx + 1 < qs.length ? "Next Question" : "Finish Quiz") + "</button></div></div>";
          document.getElementById("quiz-next").addEventListener("click", function () { idx++; renderQ(); });
        });
      });
    }

    newBtn.addEventListener("click", start);
    start();
  };
})(window.StrucMorph);
