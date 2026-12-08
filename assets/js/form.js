/* ==========================================================================
   form.js — formulário de participação e parceria (modal + envio por WhatsApp)
   ========================================================================== */
(function (global) {
  "use strict";

  var CDC = (global.CDC = global.CDC || {});

  var dialog = null;
  var form = null;
  var status = null;
  var rotuloDoc = null;
  var ultimoFoco = null;

  function setStatus(mensagem, tipo) {
    if (!status) return;
    status.textContent = mensagem || "";
    status.className = "form-status" + (tipo ? " form-status--" + tipo : "");
  }

  /* ---- Máscaras ---- */

  function apenasDigitos(valor) {
    return String(valor || "").replace(/\D/g, "");
  }

  /** Telefone/WhatsApp: (00) 00000-0000 (celular, 11 dígitos) ou (00) 0000-0000 (fixo, 10). */
  function mascararTelefone(valor) {
    var d = apenasDigitos(valor).slice(0, 11);
    if (d.length === 0) return "";
    if (d.length <= 2) return "(" + d;
    var ddd = d.slice(0, 2);
    var resto = d.slice(2);
    if (resto.length <= 4) return "(" + ddd + ") " + resto;
    var corte = d.length > 10 ? 5 : 4;
    return "(" + ddd + ") " + resto.slice(0, corte) + "-" + resto.slice(corte);
  }

  /** CPF: 000.000.000-00 (11 dígitos). */
  function mascararCPF(valor) {
    var d = apenasDigitos(valor).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + "." + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6);
    return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9);
  }

  /** Aplica a máscara preservando a posição do cursor pelos dígitos digitados. */
  function aplicarMascara(campo, formatador) {
    var inicio = campo.selectionStart;
    var digitosAntes = apenasDigitos(campo.value.slice(0, inicio)).length;
    var novo = formatador(campo.value);
    if (novo === campo.value) return;
    campo.value = novo;

    var posicao = 0;
    var contados = 0;
    while (posicao < novo.length && contados < digitosAntes) {
      if (/\d/.test(novo.charAt(posicao))) contados++;
      posicao++;
    }
    if (typeof campo.setSelectionRange === "function") campo.setSelectionRange(posicao, posicao);
  }

  /** Abre o modal e registra de qual botão o formulário foi acionado. */
  function abrir(origem) {
    if (!dialog) return;
    var campoOrigem = form.querySelector('[name="Origem"]');
    if (campoOrigem) campoOrigem.value = origem || "Participar agora";

    setStatus("", "");
    ultimoFoco = document.activeElement;

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");

    var primeiro = form.querySelector("input, select, textarea");
    if (primeiro) primeiro.focus();
  }

  function fechar() {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    if (ultimoFoco && typeof ultimoFoco.focus === "function") ultimoFoco.focus();
  }

  /** Ajusta rótulo, limite e formato do campo de documento conforme CPF ou RG. */
  function atualizarRotuloDocumento() {
    if (!rotuloDoc) return;
    var tipo = form.querySelector('[name="Tipo de documento"]');
    var campo = document.getElementById("f-documento");
    var cpf = !tipo || tipo.value === "CPF";

    rotuloDoc.textContent = cpf ? "Número do CPF" : "Número do RG";
    if (campo) {
      campo.setAttribute("inputmode", cpf ? "numeric" : "text");
      campo.setAttribute("maxlength", cpf ? "14" : "20");
      campo.setAttribute("placeholder", cpf ? "000.000.000-00" : "Número do RG");
    }
  }

  /** Coleta os campos preenchidos em um objeto simples. */
  function coletar() {
    var dados = {};
    new FormData(form).forEach(function (valor, chave) {
      if (chave.charAt(0) === "_") return;
      var texto = String(valor).trim();
      if (texto) dados[chave] = texto;
    });
    return dados;
  }

  /** Regra: ao menos Telefone ou WhatsApp deve ser preenchido. */
  function aplicarRegraContato() {
    var tel = form.querySelector('[name="Telefone"]');
    var wa = form.querySelector('[name="WhatsApp"]');
    var mensagem = "";

    if (tel && wa && !tel.value.trim() && !wa.value.trim()) {
      mensagem = "Informe ao menos um contato: Telefone ou WhatsApp.";
    }
    if (tel) tel.setCustomValidity(mensagem);
    if (wa) wa.setCustomValidity(mensagem);
  }

  /** Monta a mensagem enviada ao WhatsApp com todos os dados do formulário. */
  function montarMensagem(dados) {
    var linhas = ["*Central do Corre* — novo contato pelo site", ""];
    Object.keys(dados).forEach(function (chave) {
      linhas.push(chave + ": " + dados[chave]);
    });
    return linhas.join("\n");
  }

  function enviar(event) {
    event.preventDefault();
    aplicarRegraContato();
    if (!form.reportValidity()) return;

    var numero = (CDC.config && CDC.config.whatsapp) || "";
    if (!numero) {
      setStatus("Envio indisponível: WhatsApp de destino não configurado.", "erro");
      return;
    }

    var dados = coletar();
    var link = "https://wa.me/" + numero + "?text=" + encodeURIComponent(montarMensagem(dados));

    // Abre o WhatsApp com a mensagem pronta (app no celular, WhatsApp Web no computador).
    // Se a nova aba for bloqueada, seguimos pelo mesmo caminho na aba atual.
    var janela = global.open(link, "_blank", "noopener");
    if (!janela) global.location.href = link;

    if (status) {
      status.className = "form-status form-status--ok";
      status.textContent = "Abrimos o WhatsApp com sua mensagem — é só tocar em enviar! ";
      var manual = CDC.utils.el("a", "", "Abrir o WhatsApp");
      manual.href = link;
      manual.target = "_blank";
      manual.rel = "noopener";
      status.appendChild(manual);
    }

    form.reset();
    atualizarRotuloDocumento();
  }

  function init() {
    dialog = document.getElementById("form-dialog");
    form = document.getElementById("form-participar");
    if (!dialog || !form) return;

    status = document.getElementById("form-status");
    rotuloDoc = document.getElementById("f-documento-label");

    form.addEventListener("submit", enviar);
    form.querySelector('[name="Tipo de documento"]').addEventListener("change", atualizarRotuloDocumento);
    atualizarRotuloDocumento();

    // Máscaras: telefone/WhatsApp e CPF.
    [form.querySelector('[name="Telefone"]'), form.querySelector('[name="WhatsApp"]')].forEach(function (campo) {
      if (!campo) return;
      campo.addEventListener("input", function () {
        aplicarMascara(campo, mascararTelefone);
        campo.setCustomValidity("");
      });
    });

    var campoDoc = document.getElementById("f-documento");
    if (campoDoc) {
      campoDoc.addEventListener("input", function () {
        var tipo = form.querySelector('[name="Tipo de documento"]');
        if (!tipo || tipo.value === "CPF") aplicarMascara(campoDoc, mascararCPF);
      });
    }

    document.querySelectorAll("[data-open-form]").forEach(function (gatilho) {
      gatilho.addEventListener("click", function (event) {
        event.preventDefault();
        abrir(gatilho.getAttribute("data-open-form"));
      });
    });

    dialog.querySelectorAll("[data-close-form]").forEach(function (botao) {
      botao.addEventListener("click", fechar);
    });

    // Fechar ao clicar no fundo escuro (fora do conteúdo do modal)
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) fechar();
    });
  }

  CDC.form = { init: init };
})(window);
