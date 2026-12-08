/* ==========================================================================
   filter-chips.js — componente reutilizável de filtro em "chips"
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});
  var el = CDC.utils.el;
  var clear = CDC.utils.clear;

  /**
   * Renderiza um grupo de botões de filtro (single-select).
   * @param {HTMLElement} container
   * @param {string[]} options
   * @param {(value: string) => void} onChange
   */
  function create(container, options, onChange) {
    if (!container) return;

    clear(container);

    options.forEach(function (label, index) {
      var button = el("button", "chip", label);
      button.type = "button";
      button.setAttribute("aria-pressed", index === 0 ? "true" : "false");

      button.addEventListener("click", function () {
        Array.prototype.forEach.call(container.children, function (child) {
          child.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        onChange(label);
      });

      container.appendChild(button);
    });
  }

  CDC.filterChips = { create: create };
})(window);
