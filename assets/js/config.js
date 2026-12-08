/* ==========================================================================
   config.js — configuração e conteúdo (dados) do site
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});

  CDC.config = {
    /** WhatsApp que recebe os envios do formulário (país + DDD + número, só dígitos). */
    whatsapp: "5571983828278"
  };

  CDC.data = {
    filtrosFerramentas: ["Todas", "Proteção", "Dinheiro", "Visibilidade"],

    // cor: "azul" (secundária) ou "vermelho" (terciária)
    ferramentas: [
      {
        nome: "Guia do Trampo",
        categoria: "Proteção",
        cor: "azul",
        icone: "escudo",
        descricao: "SOS, clima e hidratação, direitos do MEI, saúde mental e contestação de penalidades de aplicativos.",
        acao: "Abrir ferramenta",
        url: "https://6b09accad68e8163cfa964c3--guia-do-trampo.netlify.app/"
      },
      {
        nome: "Gerência Aí",
        categoria: "Dinheiro",
        cor: "vermelho",
        icone: "calculadora",
        descricao: "Calculadora de preço para ambulantes: custo real, preço mínimo, metas do dia e Raio-X do cálculo.",
        acao: "Abrir ferramenta",
        url: "https://registraai2026.web.app/"
      },
      {
        nome: "Minas no Corre",
        categoria: "Visibilidade",
        cor: "azul",
        icone: "olho",
        descricao: "Vitrine de mulheres negras empreendedoras do Nordeste, com cursos, histórias e comunidade.",
        acao: "Abrir ferramenta",
        url: "https://minas-no-corre.lovable.app/"
      },
      {
        nome: "Dignitec: A Vitrine da Favela",
        categoria: "Visibilidade",
        cor: "vermelho",
        icone: "loja",
        descricao: "Vitrine digital que reúne negócios e talentos da favela e aproxima quem produz de quem quer comprar por perto.",
        acao: "Abrir ferramenta",
        url: "https://dignitec-conecta-salvador.lovable.app/"
      }
    ],

    parceiros: [
      {
        nome: "Colégio Estadual Góes Calmon",
        tipo: "Apoio",
        cor: "azul",
        icone: "predio",
        descricao: "Onde os projetos fundadores nasceram, no Curso Técnico em Informática."
      },
      {
        nome: "Dignitec: A Vitrine da Favela",
        tipo: "Apoio",
        cor: "vermelho",
        icone: "loja",
        descricao: "Vitrine digital que reúne negócios e talentos da favela e aproxima quem produz de quem quer comprar por perto.",
        acao: "Visitar",
        url: "https://dignitec-conecta-salvador.lovable.app/"
      }
    ]
  };
})(window);
