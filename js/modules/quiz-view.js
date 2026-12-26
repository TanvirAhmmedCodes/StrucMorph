/* Exam & Practice Quiz View Controller (Timer, Session Size, Negative Marking, Weak Topic Scorecard) */
(function (SM) {
  SM.modules.initQuizView = function () {
    var box = document.getElementById("quiz-stage");
    var newBtn = document.getElementById("quiz-new");
    if (!box || !newBtn) return;

    var qs = [], idx = 0, score = 0, rawCorrect = 0, wrongCount = 0;
    var timerId = null, secondsLeft = 0;
    var missedTags = {};
    var config = { count: 5, timed: true, negative: false };

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function fmtTime(s) {
      var m = Math.floor(s / 60);
      var r = s % 60;
      return m + ":" + (r < 10 ? "0" : "") + r;
    }

    function buildPool(targetCount) {
      var pool = [];
      var safety = 0;
      while (pool.length < targetCount && safety < 5) {
        var batch = SM.data.generateQuiz();
        for (var i = 0; i < batch.length && pool.length < targetCount; i++) {
          pool.push(batch[i]);
        }
        safety++;
      }
      return pool;
    }

    function startTimer() {
      stopTimer();
      if (!config.timed) return;
      secondsLeft = qs.length * 30;
      timerId = setInterval(function () {
        secondsLeft--;
        var el = document.getElementById("quiz-timer-val");
        if (el) {
          el.textContent = fmtTime(Math.max(0, secondsLeft));
          el.classList.toggle("low", secondsLeft <= 20);
        }
        if (secondsLeft <= 0) {
          stopTimer();
          idx = qs.length;
          renderQ();
        }
      }, 1000);
    }

    function start() {
      stopTimer();
      qs = buildPool(config.count);
      idx = 0;
      score = 0;
      rawCorrect = 0;
      wrongCount = 0;
      missedTags = {};
      startTimer();
      renderQ();
    }

    function renderToolbar() {
      var bn = SM.core.getLang && SM.core.getLang() === "bn";
      return '<div class="quiz-setup-bar">' +
        '<select id="quiz-cfg-count" aria-label="Question count">' +
          '<option value="5"' + (config.count === 5 ? " selected" : "") + '>' + (bn ? "৫ প্রশ্ন" : "5 Questions") + '</option>' +
          '<option value="10"' + (config.count === 10 ? " selected" : "") + '>' + (bn ? "১০ প্রশ্ন" : "10 Questions") + '</option>' +
        '</select>' +
        '<label style="display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;cursor:pointer;">' +
          '<input type="checkbox" id="quiz-cfg-timed"' + (config.timed ? " checked" : "") + '> ' + (bn ? "টাইমার" : "Timer") +
        '</label>' +
        '<label style="display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;cursor:pointer;">' +
          '<input type="checkbox" id="quiz-cfg-neg"' + (config.negative ? " checked" : "") + '> ' + (bn ? "নেগেটিভ মার্ক (-0.25)" : "Negative (-0.25)") +
        '</label>' +
        (config.timed ? '<span class="quiz-timer-pill' + (secondsLeft <= 20 ? " low" : "") + '" id="quiz-timer-val">' + fmtTime(Math.max(0, secondsLeft)) + '</span>' : '') +
      '</div>';
    }

    function bindToolbar() {
      var cEl = document.getElementById("quiz-cfg-count");
      var tEl = document.getElementById("quiz-cfg-timed");
      var nEl = document.getElementById("quiz-cfg-neg");
      if (cEl) cEl.addEventListener("change", function () { config.count = Number(cEl.value); start(); });
      if (tEl) tEl.addEventListener("change", function () { config.timed = tEl.checked; start(); });
      if (nEl) nEl.addEventListener("change", function () { config.negative = nEl.checked; start(); });
    }

    function renderQ() {
      var bn = SM.core.getLang && SM.core.getLang() === "bn";
      if (idx >= qs.length) {
        stopTimer();
        try {
          var prev = JSON.parse(localStorage.getItem("strucmorph_quiz_stats") || '{"sessions":0,"totalCorrect":0,"totalQ":0,"weak":{}}');
          prev.sessions += 1;
          prev.totalCorrect += rawCorrect;
          prev.totalQ += qs.length;
          Object.keys(missedTags).forEach(function (k) { prev.weak[k] = (prev.weak[k] || 0) + missedTags[k]; });
          localStorage.setItem("strucmorph_quiz_stats", JSON.stringify(prev));
          document.dispatchEvent(new CustomEvent("sm:quizdone"));
        } catch (e) {}
        var weakKeys = Object.keys(missedTags);
        var pct = qs.length ? Math.round((rawCorrect / qs.length) * 100) : 0;
        var weakHtml = weakKeys.length
          ? '<div class="note-box" style="text-align:left;margin-top:14px;"><div class="note-label">' + (bn ? "যে টপিকগুলো আবার দেখুন" : "Weak Topics to Review") + '</div>' +
            weakKeys.map(function (k) {
              return '<span class="badge badge-amber" style="margin:3px 4px 0 0;">' + SM.core.escapeHtml(k) + ' (' + missedTags[k] + ')</span>';
            }).join("") +
            '<div style="margin-top:10px;"><button type="button" class="btn btn-sm" id="quiz-open-dry">' + (bn ? "Classroom Dry-Run খুলুন" : "Open Classroom Dry-Run") + '</button></div></div>'
          : '<div class="note-box" style="margin-top:14px;">' + (bn ? "দারুণ! কোনো টপিকে ভুল হয়নি।" : "Perfect run! No weak topics flagged.") + '</div>';

        box.innerHTML = renderToolbar() +
          '<div style="text-align:center;padding:24px 12px;">' +
            '<h2 style="margin-top:0;">' + (bn ? "এক্সাম স্কোরকার্ড" : "Exam Scorecard") + '</h2>' +
            '<div class="kpi-val" style="font-size:2.4rem;">' + score.toFixed(config.negative ? 2 : 0) + ' / ' + qs.length + '</div>' +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0;">' +
              '<span class="badge badge-green">Correct: ' + rawCorrect + '</span>' +
              '<span class="badge badge-red">Wrong: ' + wrongCount + '</span>' +
              '<span class="badge">Accuracy: ' + pct + '%</span>' +
            '</div>' +
            weakHtml +
            '<button type="button" class="btn btn-primary" style="margin-top:14px;" id="quiz-retry">' + (bn ? "আবার চেষ্টা করুন" : "Start New Session") + '</button>' +
          '</div>';
        bindToolbar();
        var retryBtn = document.getElementById("quiz-retry");
        if (retryBtn) retryBtn.addEventListener("click", start);
        var dryBtn = document.getElementById("quiz-open-dry");
        if (dryBtn) dryBtn.addEventListener("click", function () { SM.core.switchView("walkthrough"); });
        return;
      }

      var q = qs[idx];
      box.innerHTML = renderToolbar() +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<span class="badge">' + SM.core.escapeHtml(q.tag) + '</span>' +
            '<span class="step-counter">Q' + (idx + 1) + '/' + qs.length + ' | Score ' + score.toFixed(config.negative ? 2 : 0) + '</span>' +
          '</div>' +
          '<h3 style="margin:6px 0 14px;">' + SM.core.escapeHtml(q.prompt) + '</h3>' +
          '<div style="display:grid;gap:8px;">' +
            q.options.map(function (o, i) {
              return '<button type="button" class="btn quiz-opt" style="justify-content:flex-start;text-align:left;" data-qi="' + i + '">' + String.fromCharCode(65 + i) + '. ' + SM.core.escapeHtml(o) + '</button>';
            }).join("") +
          '</div>' +
          '<div id="quiz-fb" style="margin-top:12px;"></div>' +
        '</div>';
      bindToolbar();

      box.querySelectorAll(".quiz-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var picked = Number(btn.getAttribute("data-qi"));
          var all = box.querySelectorAll(".quiz-opt");
          all.forEach(function (b) { b.disabled = true; });
          all[q.answerIndex].classList.add("correct");
          if (picked === q.answerIndex) {
            rawCorrect++;
            score += 1;
          } else {
            wrongCount++;
            if (config.negative) score -= 0.25;
            btn.classList.add("wrong");
            missedTags[q.tag] = (missedTags[q.tag] || 0) + 1;
          }
          var fb = document.getElementById("quiz-fb");
          fb.innerHTML = '<div class="note-box"><div class="note-label">' + (picked === q.answerIndex ? (bn ? "সঠিক!" : "Correct") : (bn ? "ভুল উত্তর" : "Incorrect")) + '</div>' +
            SM.core.escapeHtml(q.explanation) +
            '<div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" id="quiz-next">' + (idx + 1 < qs.length ? (bn ? "পরবর্তী প্রশ্ন" : "Next Question") : (bn ? "স্কোরকার্ড দেখুন" : "View Scorecard")) + '</button></div></div>';
          document.getElementById("quiz-next").addEventListener("click", function () { idx++; renderQ(); });
        });
      });
    }

    document.addEventListener("sm:langchange", function () {
      if (document.getElementById("view-quiz") && document.getElementById("view-quiz").classList.contains("active")) {
        renderQ();
      }
    });

    newBtn.addEventListener("click", start);
    start();
  };
})(window.StrucMorph);
