/* Synchronized Pseudocode Panel Renderer */
(function (SM) {
  SM.core.renderPseudocode = function (container, lines, activeIdx) {
    if (!container) return;
    var esc = SM.core.escapeHtml;
    container.innerHTML = (lines || []).map(function (line, i) {
      var active = i === activeIdx;
      return '<div class="pseudo-line' + (active ? " active" : "") + '">' +
        '<span class="pseudo-ln">' + (i + 1) + "</span>" +
        "<span>" + (active ? "> " : "  ") + esc(line) + "</span>" +
        "</div>";
    }).join("");
  };
})(window.StrucMorph);
