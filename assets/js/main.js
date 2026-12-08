/* ==========================================================================
   main.js — ponto de entrada: inicializa os módulos após o DOM pronto
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = global.CDC || {};

  /** Menu principal no mobile. */
  function initMenu() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("menu-principal");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var aberto = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      var alvo = event.target;
      if (alvo && alvo.closest && alvo.closest("a, [data-open-form]")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function boot() {
    if (CDC.a11y) CDC.a11y.init();
    if (CDC.catalog) CDC.catalog.init();
    if (CDC.calculator) CDC.calculator.init();
    if (CDC.form) CDC.form.init();
    initMenu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
