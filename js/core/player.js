/* Time-Travel SimulationPlayer with Standalone HTML Trace Export */
(function (SM) {
  function SimulationPlayer(opts) {
    this.frames = [];
    this.index = 0;
    this.timer = null;
    this.speedMs = opts.speedMs || 480;
    this.onRender = opts.onRender;
    this.controlsEl = opts.controlsEl;
    this.narrationEl = opts.narrationEl;
    this.title = "StrucMorph Trace";
    this.bindUI();
  }

  SimulationPlayer.prototype.bindUI = function () {
    var self = this;
    if (!this.controlsEl) return;
    this.controlsEl.innerHTML =
      '<button type="button" class="btn btn-sm" data-act="start" title="First Step">|&lt;</button>' +
      '<button type="button" class="btn btn-sm" data-act="prev" title="Previous Step">&lt;</button>' +
      '<button type="button" class="btn btn-primary btn-sm" data-act="play">Play</button>' +
      '<button type="button" class="btn btn-sm" data-act="next" title="Next Step">&gt;</button>' +
      '<button type="button" class="btn btn-sm" data-act="end" title="Last Step">&gt;|</button>' +
      '<input type="range" class="playback-scrub" min="0" max="0" value="0" data-act="scrub" aria-label="Step timeline">' +
      '<span class="step-counter" data-act="counter">0 / 0</span>' +
      '<select data-act="speed" aria-label="Speed" style="padding:4px 7px;font-size:0.76rem;">' +
        '<option value="1100">0.5x</option>' +
        '<option value="650">0.8x</option>' +
        '<option value="450" selected>1x</option>' +
        '<option value="220">2x</option>' +
        '<option value="90">4x</option>' +
      "</select>" +
      '<button type="button" class="btn btn-sm" data-act="export">Export HTML</button>';

    this.playBtn = this.controlsEl.querySelector('[data-act="play"]');
    this.slider = this.controlsEl.querySelector('[data-act="scrub"]');
    this.counterText = this.controlsEl.querySelector('[data-act="counter"]');
    this.speedSel = this.controlsEl.querySelector('[data-act="speed"]');

    this.controlsEl.querySelector('[data-act="start"]').addEventListener("click", function () { self.pause(); self.goTo(0); });
    this.controlsEl.querySelector('[data-act="prev"]').addEventListener("click", function () { self.pause(); self.goTo(self.index - 1); });
    this.controlsEl.querySelector('[data-act="next"]').addEventListener("click", function () { self.pause(); self.goTo(self.index + 1); });
    this.controlsEl.querySelector('[data-act="end"]').addEventListener("click", function () { self.pause(); self.goTo(self.frames.length - 1); });
    this.playBtn.addEventListener("click", function () { self.togglePlay(); });
    this.slider.addEventListener("input", function (e) { self.pause(); self.goTo(Number(e.target.value)); });
    this.speedSel.addEventListener("change", function (e) {
      self.speedMs = Number(e.target.value);
      if (self.timer) { self.pause(); self.play(); }
    });
    this.controlsEl.querySelector('[data-act="export"]').addEventListener("click", function () { self.exportHTML(); });
  };

  SimulationPlayer.prototype.load = function (frames, title, autoPlay) {
    this.pause();
    this.frames = frames || [];
    this.title = title || "StrucMorph Trace";
    this.index = 0;
    if (this.slider) {
      this.slider.max = Math.max(0, this.frames.length - 1);
      this.slider.value = 0;
    }
    this.renderCurrent();
    if (autoPlay && this.frames.length > 1) this.play();
  };

  SimulationPlayer.prototype.goTo = function (idx) {
    if (!this.frames.length) return;
    this.index = Math.max(0, Math.min(this.frames.length - 1, idx));
    this.renderCurrent();
  };

  SimulationPlayer.prototype.play = function () {
    var self = this;
    if (this.frames.length <= 1) return;
    if (this.index >= this.frames.length - 1) this.index = 0;
    if (this.playBtn) this.playBtn.textContent = "Pause";
    this.timer = setInterval(function () {
      if (self.index < self.frames.length - 1) {
        self.index++;
        self.renderCurrent();
      } else {
        self.pause();
      }
    }, this.speedMs);
  };

  SimulationPlayer.prototype.pause = function () {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.playBtn) this.playBtn.textContent = "Play";
  };

  SimulationPlayer.prototype.togglePlay = function () {
    if (this.timer) this.pause();
    else this.play();
  };

  SimulationPlayer.prototype.renderCurrent = function () {
    var total = this.frames.length;
    var frame = this.frames[this.index];
    if (this.slider) this.slider.value = this.index;
    if (this.counterText) this.counterText.textContent = total ? (this.index + 1) + " / " + total : "0 / 0";
    if (this.narrationEl) {
      this.narrationEl.innerHTML = frame
        ? '<div class="note-label">Step Explanation</div>' + SM.core.escapeHtml(frame.note || "Ready.")
        : '<div class="note-label">Step Explanation</div>Enter an input and click Run.';
    }
    if (this.onRender && frame) this.onRender(frame, this.index, total);
  };

  SimulationPlayer.prototype.exportHTML = function () {
    if (!this.frames.length) return;
    var esc = SM.core.escapeHtml;
    var rows = this.frames.map(function (f, i) {
      return "<tr><td>" + (i + 1) + "</td><td>" + esc(f.phase || "Step") + "</td><td>" + esc(f.note || "") + "</td></tr>";
    }).join("");
    var html = "<!DOCTYPE html><html lang='en'><head><meta charset='UTF-8'><title>" + esc(this.title) + "</title>" +
      "<style>body{font-family:system-ui,sans-serif;max-width:920px;margin:28px auto;padding:0 16px;color:#0f172a}" +
      "table{width:100%;border-collapse:collapse;margin-top:14px}th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left;font-size:.88rem}" +
      "th{background:#f1f5f9}footer{margin-top:24px;font-size:.8rem;color:#64748b;border-top:1px solid #e2e8f0;padding-top:10px}</style></head><body>" +
      "<h1>" + esc(this.title) + "</h1><p>StrucMorph exported trace (" + this.frames.length + " steps)</p>" +
      "<table><thead><tr><th>#</th><th>Phase</th><th>Explanation</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      "<footer>Credit: MD Tanvir Ahmmed, CSE Department, Bangladesh University of Business &amp; Technology (BUBT)</footer></body></html>";
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = this.title.toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_trace.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  SM.core.SimulationPlayer = SimulationPlayer;
})(window.StrucMorph);
