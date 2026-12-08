/* ==========================================================================
   calculator.js — calculadora de preço justo (lógica em centavos inteiros)
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});
  var utils = CDC.utils;
  var el = utils.el;
  var clear = utils.clear;
  var brl = utils.brlFromCents;

  var CAMPOS = ["calc-custo", "calc-perda", "calc-ganho"];

  function mostrarErro(box, mensagem) {
    clear(box);
    box.classList.add("result--error");
    box.appendChild(el("p", "result__error", mensagem));
  }

  function calcular() {
    var box = document.getElementById("calc-resultado");
    if (!box) return;

    var custo = utils.parseNumber(document.getElementById("calc-custo").value);
    var perda = utils.parseNumber(document.getElementById("calc-perda").value);
    var ganho = utils.parseNumber(document.getElementById("calc-ganho").value);

    if (isNaN(custo) || isNaN(perda) || isNaN(ganho) || perda >= 100) {
      mostrarErro(box, "Confira os valores: preencha os três campos com números e use uma perda abaixo de 100.");
      return;
    }

    var custoCents = Math.round(custo * 100);
    var ganhoCents = Math.round(ganho * 100);
    var custoComPerda = Math.round((custoCents * 100) / (100 - perda));
    var minimoCents = custoComPerda;
    var idealCents = custoComPerda + ganhoCents;
    var precoCents = Math.ceil(idealCents / 50) * 50;

    clear(box);
    box.classList.remove("result--error");
    box.appendChild(el("span", "result__label", "Preço recomendado"));
    box.appendChild(el("span", "result__value", brl(precoCents)));
    box.appendChild(
      el(
        "p",
        "result__note",
        "Arredondado para R$ 0,50. Raio-X: custo " + brl(custoCents) +
          " + perda " + brl(custoComPerda - custoCents) +
          " + seu ganho " + brl(ganhoCents) +
          " = " + brl(idealCents) +
          ". Só para cobrir os gastos, o mínimo é " + brl(minimoCents) + "."
      )
    );
  }

  function init() {
    CAMPOS.forEach(function (id) {
      var campo = document.getElementById(id);
      if (campo) campo.addEventListener("input", calcular);
    });
    calcular();
  }

  CDC.calculator = { init: init };
})(window);
