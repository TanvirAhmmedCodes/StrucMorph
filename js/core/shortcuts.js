/* Global Keyboard Shortcuts & Optional Web Audio Tone Engine */
(function (SM) {
  var audioCtx = null;
  SM.core.soundEnabled = false;

  SM.core.playTone = function (value, maxVal) {
    if (!SM.core.soundEnabled) return;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      var ratio = Math.max(0, Math.min(1, value / (maxVal || 100)));
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190 + ratio * 620, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.085);
    } catch (err) {
      /* Ignore audio autoplay blocks */
    }
  };

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  function clickVisiblePlayback(btnTextMatch) {
    var activeSec = document.querySelector(".view-section.active");
    if (!activeSec) return false;
    var bar = activeSec.querySelector(".playback-bar");
    if (!bar) return false;
    var btns = bar.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || "").toLowerCase();
      if (btnTextMatch.some(function (m) { return t.indexOf(m) !== -1; })) {
        btns[i].click();
        return true;
      }
    }
    return false;
  }

  SM.core.exportSVG = function (wrapEl, filename) {
    if (!wrapEl) return;
    var svg = wrapEl.querySelector("svg");
    if (!svg) return;
    var clone = svg.cloneNode(true);
    if (!clone.getAttribute("xmlns")) clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    var blob = new Blob([clone.outerHTML], { type: "image/svg+xml;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename || "strucmorph-diagram.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  SM.core.initShortcuts = function () {
    var soundBtn = document.getElementById("btn-sound");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        SM.core.soundEnabled = !SM.core.soundEnabled;
        soundBtn.classList.toggle("is-on", SM.core.soundEnabled);
        soundBtn.textContent = SM.core.soundEnabled ? "Sound On" : "Sound Off";
        if (SM.core.soundEnabled) SM.core.playTone(60, 100);
      });
    }

    var ge = document.getElementById("graph-export-svg");
    if (ge) ge.addEventListener("click", function () { SM.core.exportSVG(document.getElementById("graph-svg-wrap"), "strucmorph-graph.svg"); });
    var ce = document.getElementById("city-export-svg");
    if (ce) ce.addEventListener("click", function () { SM.core.exportSVG(document.getElementById("city-svg-wrap"), "dhaka-smart-city.svg"); });
    document.addEventListener("keydown", function (e) {
      if (isTypingTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (k === "p" || k === "P") {
        var pb = document.getElementById("btn-presenter");
        if (pb) pb.click();
      } else if (k === "t" || k === "T") {
        var tb = document.getElementById("btn-theme");
        if (tb) tb.click();
      } else if (k === "Escape" && document.body.classList.contains("presenter-mode")) {
        var pb2 = document.getElementById("btn-presenter");
        if (pb2) pb2.click();
      } else if (k === " ") {
        if (clickVisiblePlayback(["play", "pause"])) e.preventDefault();
      } else if (k === "ArrowRight") {
        if (clickVisiblePlayback(["next", "step >", "forward"])) e.preventDefault();
      } else if (k === "ArrowLeft") {
        if (clickVisiblePlayback(["prev", "< step", "back"])) e.preventDefault();
      } else if (k === "r" || k === "R") {
        clickVisiblePlayback(["reset", "restart"]);
      }
    });
  };
})(window.StrucMorph);
