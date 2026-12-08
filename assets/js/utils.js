/* ==========================================================================
   utils.js — helpers de DOM e formatação (namespace global CDC)
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});

  /**
   * Cria um elemento com classe e texto opcionais.
   * @param {string} tag
   * @param {string} [className]
   * @param {string} [text]
   * @returns {HTMLElement}
   */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /** Remove todos os filhos de um nó. */
  function clear(node) {
    if (node) node.textContent = "";
  }

  /**
   * Converte um valor digitado em número não negativo.
   * Aceita formato brasileiro (1.234,56) e formato simples (3.50).
   * @returns {number} NaN quando inválido.
   */
  function parseNumber(value) {
    var raw = String(value == null ? "" : value).trim();
    if (!raw) return NaN;

    var normalized = raw.indexOf(",") > -1
      ? raw.replace(/\./g, "").replace(",", ".")
      : raw;

    var parsed = parseFloat(normalized);
    return isFinite(parsed) && parsed >= 0 ? parsed : NaN;
  }

  /** Formata centavos em Real brasileiro (ex.: 350 -> "R$ 3,50"). */
  function brlFromCents(cents) {
    return "R$ " + (cents / 100).toFixed(2).replace(".", ",");
  }

  CDC.utils = {
    el: el,
    clear: clear,
    parseNumber: parseNumber,
    brlFromCents: brlFromCents
  };
})(window);
