/* ==========================================================================
   icons.js — ícones SVG (traço) usados nos cards de serviço
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});

  var PATHS = {
    escudo:
      '<path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M9.3 12l1.9 1.9 3.6-3.8"/>',
    calculadora:
      '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3"/>' +
      '<path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>',
    olho:
      '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    codigo: '<path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/>',
    loja:
      '<path d="M3.5 9h17l-1.2-4.5a1 1 0 0 0-1-.7H5.7a1 1 0 0 0-1 .7z"/>' +
      '<path d="M5 9v10.5h14V9"/><path d="M10 19.5v-5h4v5"/>',
    livro: '<path d="M4 5a2 2 0 0 1 2-2h11v16H6a2 2 0 0 0-2 2z"/><path d="M6 3v16"/>',
    predio: '<path d="M4 21V6l8-3 8 3v15"/><path d="M9 21v-5h6v5"/><path d="M9 9h.01M15 9h.01"/>'
  };

  /**
   * Cria um <svg> de ícone pelo nome.
   * @param {string} nome
   * @returns {SVGElement}
   */
  function create(nome) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = PATHS[nome] || PATHS.escudo;
    return svg;
  }

  CDC.icons = { create: create };
})(window);
