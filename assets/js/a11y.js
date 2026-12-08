/* ==========================================================================
   a11y.js — barra de acessibilidade (tamanho da letra e alto contraste)
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});

  var PASSOS = [14, 15, 16, 17, 18, 19, 20];
  var PADRAO = 16;
  var CHAVE = "cdc-tamanho-fonte";

  var indexAtual = PASSOS.indexOf(PADRAO);

  function aplicarTamanho(px) {
    document.documentElement.style.fontSize = px + "px";
    try {
      global.localStorage.setItem(CHAVE, String(px));
    } catch (erro) {
      /* armazenamento indisponível — ignora */
    }
  }

  function ajustar(delta) {
    indexAtual = Math.min(Math.max(indexAtual + delta, 0), PASSOS.length - 1);
    aplicarTamanho(PASSOS[indexAtual]);
  }

  function restaurar() {
    indexAtual = PASSOS.indexOf(PADRAO);
    aplicarTamanho(PADRAO);
  }

  function aplicarContraste(ativo) {
    if (ativo) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var botao = document.getElementById("a11y-contrast");
    if (botao) botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    try {
      global.localStorage.setItem("cdc-contraste", ativo ? "1" : "0");
    } catch (erro) {
      /* ignora */
    }
  }

  function ligar(id, aoClicar) {
    var botao = document.getElementById(id);
    if (botao) botao.addEventListener("click", aoClicar);
  }

  function init() {
    ligar("a11y-decrease", function () { ajustar(-1); });
    ligar("a11y-increase", function () { ajustar(1); });
    ligar("a11y-reset", restaurar);

    var contraste = document.getElementById("a11y-contrast");
    if (contraste) {
      contraste.addEventListener("click", function () {
        aplicarContraste(contraste.getAttribute("aria-pressed") !== "true");
      });
    }

    // Reaplica a preferência salva, quando houver
    try {
      var tamanhoSalvo = parseInt(global.localStorage.getItem(CHAVE), 10);
      if (PASSOS.indexOf(tamanhoSalvo) > -1) {
        indexAtual = PASSOS.indexOf(tamanhoSalvo);
        aplicarTamanho(tamanhoSalvo);
      }
      if (global.localStorage.getItem("cdc-contraste") === "1") {
        aplicarContraste(true);
      }
    } catch (erro) {
      /* ignora */
    }
  }

  CDC.a11y = { init: init };
})(window);
