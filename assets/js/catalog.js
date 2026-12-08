/* ==========================================================================
   catalog.js — renderização das ferramentas/parceiros e busca
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});
  var el = CDC.utils.el;
  var clear = CDC.utils.clear;

  // Estado dos filtros aplicados às ferramentas
  var estado = { termo: "", categoria: "Todas" };

  /** Normaliza texto para busca (minúsculas, sem acentos). */
  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function combinaBusca(item) {
    if (!estado.termo) return true;
    var alvo = normalizar([item.nome, item.categoria, item.descricao].join(" "));
    return alvo.indexOf(normalizar(estado.termo)) > -1;
  }

  /**
   * Cria um card no padrão "serviços em destaque".
   * @param {{nome:string,icone:string,descricao:string,cor?:string,rodape:string,acao?:string,url?:string}} dados
   */
  function card(dados) {
    var card = el("article", "servico servico--" + (dados.cor || "azul"));

    var body = el("div", "servico__body");
    var iconWrap = el("span", "servico__icon");
    iconWrap.appendChild(CDC.icons.create(dados.icone));
    body.appendChild(iconWrap);
    body.appendChild(el("h3", "servico__title", dados.nome));
    body.appendChild(el("p", "servico__desc", dados.descricao));
    card.appendChild(body);

    var foot = el("div", "servico__foot");
    var rotulo = el("span", "", dados.rodape);

    if (dados.url) {
      var link = el("a", "servico__go servico__go--wide", (dados.acao || "Ver mais") + " →");
      link.href = dados.url;
      link.target = "_blank";
      link.rel = "noopener";
      foot.appendChild(rotulo);
      foot.appendChild(link);
    } else {
      foot.appendChild(rotulo);
    }

    card.appendChild(foot);
    return card;
  }

  function renderFerramentas() {
    var grid = document.getElementById("tool-grid");
    if (!grid) return;

    clear(grid);
    var itens = CDC.data.ferramentas.filter(function (item) {
      var porCategoria = estado.categoria === "Todas" || item.categoria === estado.categoria;
      return porCategoria && combinaBusca(item);
    });

    itens.forEach(function (item) {
      grid.appendChild(
        card({
          nome: item.nome,
          icone: item.icone,
          descricao: item.descricao,
          cor: item.cor,
          rodape: item.categoria,
          acao: item.acao,
          url: item.url
        })
      );
    });

    var contador = document.getElementById("tool-count");
    if (contador) {
      contador.textContent = itens.length === 1
        ? "1 ferramenta encontrada"
        : itens.length + " ferramentas encontradas";
    }
  }

  function renderParceiros() {
    var grid = document.getElementById("partner-grid");
    if (!grid) return;

    clear(grid);
    CDC.data.parceiros.forEach(function (item) {
      grid.appendChild(
        card({
          nome: item.nome,
          icone: item.icone,
          descricao: item.descricao,
          cor: item.cor,
          rodape: item.tipo,
          acao: item.acao,
          url: item.url
        })
      );
    });
  }

  /** Liga a busca do hero ao grid de ferramentas. */
  function initBusca() {
    var input = document.getElementById("busca");
    if (!input) return;

    input.addEventListener("input", function () {
      estado.termo = input.value;
      renderFerramentas();
    });
  }

  function init() {
    CDC.filterChips.create(
      document.getElementById("tool-filters"),
      CDC.data.filtrosFerramentas,
      function (valor) {
        estado.categoria = valor;
        renderFerramentas();
      }
    );

    initBusca();
    renderFerramentas();
    renderParceiros();
  }

  CDC.catalog = { init: init };
})(window);
