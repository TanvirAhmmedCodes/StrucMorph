/* Presenter Board Annotation & Laser Pointer Overlay */
(function (SM) {
  SM.modules.initBoardDraw = function () {
    if (document.getElementById("sm-draw-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "sm-draw-canvas";
    canvas.className = "draw-canvas";
    document.body.appendChild(canvas);

    var toolbar = document.createElement("div");
    toolbar.id = "sm-draw-toolbar";
    toolbar.className = "draw-toolbar";
    toolbar.setAttribute("role", "toolbar");
    toolbar.setAttribute("aria-label", "Board Annotation Tools");
    toolbar.innerHTML =
      '<button type="button" class="draw-tool-btn active" data-dtool="pen">Pen</button>' +
      '<button type="button" class="draw-tool-btn" data-dtool="highlight">Highlight</button>' +
      '<button type="button" class="draw-tool-btn" data-dtool="laser">Laser</button>' +
      '<span class="draw-sep"></span>' +
      '<button type="button" class="draw-swatch active" data-dcol="#ef4444" style="background:#ef4444;" aria-label="Red"></button>' +
      '<button type="button" class="draw-swatch" data-dcol="#38bdf8" style="background:#38bdf8;" aria-label="Cyan"></button>' +
      '<button type="button" class="draw-swatch" data-dcol="#f59e0b" style="background:#f59e0b;" aria-label="Amber"></button>' +
      '<button type="button" class="draw-swatch" data-dcol="#22c55e" style="background:#22c55e;" aria-label="Green"></button>' +
      '<span class="draw-sep"></span>' +
      '<button type="button" class="draw-tool-btn" id="draw-undo">Undo</button>' +
      '<button type="button" class="draw-tool-btn" id="draw-clear">Clear</button>' +
      '<button type="button" class="draw-tool-btn" id="draw-close">Done</button>';
    document.body.appendChild(toolbar);

    var ctx = canvas.getContext("2d");
    var active = false;
    var drawing = false;
    var tool = "pen";
    var color = "#ef4444";
    var strokes = [];
    var currentStroke = null;
    var laserTrail = [];
    var rafId = null;

    function resize() {
      var dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }

    function drawOneStroke(st) {
      if (!st.pts.length) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.tool === "highlight" ? 18 : 3.5;
      ctx.globalAlpha = st.tool === "highlight" ? 0.28 : 0.96;
      ctx.beginPath();
      ctx.moveTo(st.pts[0].x, st.pts[0].y);
      for (var i = 1; i < st.pts.length; i++) {
        ctx.lineTo(st.pts[i].x, st.pts[i].y);
      }
      if (st.pts.length === 1) {
        ctx.lineTo(st.pts[0].x + 0.5, st.pts[0].y + 0.5);
      }
      ctx.stroke();
      ctx.restore();
    }

    function redraw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = 0; i < strokes.length; i++) drawOneStroke(strokes[i]);
      if (currentStroke) drawOneStroke(currentStroke);

      var now = Date.now();
      laserTrail = laserTrail.filter(function (p) { return now - p.t < 420; });
      if (laserTrail.length > 1) {
        for (var j = 1; j < laserTrail.length; j++) {
          var alpha = 1 - (now - laserTrail[j].t) / 420;
          ctx.save();
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 6 * alpha;
          ctx.lineCap = "round";
          ctx.globalAlpha = alpha * 0.9;
          ctx.beginPath();
          ctx.moveTo(laserTrail[j - 1].x, laserTrail[j - 1].y);
          ctx.lineTo(laserTrail[j].x, laserTrail[j].y);
          ctx.stroke();
          ctx.restore();
        }
        var head = laserTrail[laserTrail.length - 1];
        ctx.save();
        ctx.fillStyle = "#ff2e4c";
        ctx.beginPath();
        ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function tickLaser() {
      redraw();
      if (laserTrail.length > 0) {
        rafId = requestAnimationFrame(tickLaser);
      } else {
        rafId = null;
      }
    }

    function getPos(e) {
      var pt = e.touches && e.touches[0] ? e.touches[0] : e;
      return { x: pt.clientX, y: pt.clientY };
    }

    function startDraw(e) {
      if (!active) return;
      if (e.cancelable) e.preventDefault();
      var p = getPos(e);
      drawing = true;
      if (tool === "laser") {
        laserTrail.push({ x: p.x, y: p.y, t: Date.now() });
        if (!rafId) tickLaser();
      } else {
        currentStroke = { tool: tool, color: color, pts: [p] };
        redraw();
      }
    }

    function moveDraw(e) {
      if (!active || !drawing) return;
      if (e.cancelable) e.preventDefault();
      var p = getPos(e);
      if (tool === "laser") {
        laserTrail.push({ x: p.x, y: p.y, t: Date.now() });
        if (!rafId) tickLaser();
      } else if (currentStroke) {
        currentStroke.pts.push(p);
        redraw();
      }
    }

    function endDraw() {
      if (!drawing) return;
      drawing = false;
      if (currentStroke && currentStroke.pts.length) {
        strokes.push(currentStroke);
      }
      currentStroke = null;
      redraw();
    }

    function setActive(on) {
      active = on;
      canvas.classList.toggle("active", on);
      toolbar.classList.toggle("open", on);
      var btn = document.getElementById("btn-draw");
      if (btn) btn.classList.toggle("btn-primary", on);
    }

    SM.core.toggleBoardDraw = function (forceState) {
      setActive(typeof forceState === "boolean" ? forceState : !active);
    };

    var triggerBtn = document.getElementById("btn-draw");
    if (triggerBtn) {
      triggerBtn.addEventListener("click", function () { setActive(!active); });
    }
    toolbar.querySelectorAll("[data-dtool]").forEach(function (b) {
      b.addEventListener("click", function () {
        tool = b.getAttribute("data-dtool");
        toolbar.querySelectorAll("[data-dtool]").forEach(function (x) {
          x.classList.toggle("active", x === b);
        });
      });
    });
    toolbar.querySelectorAll("[data-dcol]").forEach(function (b) {
      b.addEventListener("click", function () {
        color = b.getAttribute("data-dcol");
        toolbar.querySelectorAll("[data-dcol]").forEach(function (x) {
          x.classList.toggle("active", x === b);
        });
      });
    });
    toolbar.querySelector("#draw-undo").addEventListener("click", function () {
      strokes.pop();
      redraw();
    });
    toolbar.querySelector("#draw-clear").addEventListener("click", function () {
      strokes = [];
      laserTrail = [];
      redraw();
    });
    toolbar.querySelector("#draw-close").addEventListener("click", function () {
      setActive(false);
    });

    canvas.addEventListener("mousedown", startDraw);
    window.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "d" || e.key === "D") {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) setActive(!active);
      } else if (e.key === "Escape" && active) {
        setActive(false);
      }
    });

    resize();
  };
})(window.StrucMorph);
