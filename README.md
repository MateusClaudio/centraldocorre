# Central do Corre

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-0-success)
![Site estático](https://img.shields.io/badge/site-est%C3%A1tico-blue)

> **Central do Corre** é uma empresa de impacto que organiza o poder coletivo de quem trabalha por conta própria. Este repositório reúne o site que centraliza ferramentas gratuitas — calculadora de preço, direitos do MEI, visibilidade e proteção — para ambulantes, entregadores, motoristas de aplicativo e microempreendedoras da Bahia.que reúne ferramentas gratuitas para ambulantes, entregadores, autônomos e microempreendedoras da Bahia. Entre outros.

O projeto é **100% estático** (HTML, CSS e JavaScript puro, sem build e sem dependências) e segue o padrão visual institucional do site [ba.gov.br](https://www.ba.gov.br): branco como primário, azul `#0756b1` como secundário e vermelho `#e5231b` como terciário.

---

## Funcionalidades

- **Busca e filtro de ferramentas** por necessidade (Proteção, Dinheiro, Visibilidade).
- **Calculadora de preço** para ambulantes (custo real, preço mínimo e metas do dia).
- **Vitrine de parceiros** que constroem o movimento.
- **Formulário de participação/parceria** em modal, que **abre o WhatsApp** com a mensagem já preenchida.
- **Acessibilidade**: controle A-/A+/A, alto contraste, navegação por teclado, skip-link e atributos ARIA.
- **SEO**: meta tags, Open Graph, Twitter Card e dados estruturados (schema.org).

---

## Tecnologias

- HTML5 semântico (`<dialog>`, `<details>`, etc.)
- CSS modular em camadas (custom properties / design tokens)
- JavaScript vanilla, sem dependências e sem etapa de build
- Sem back-end: o envio do formulário acontece via link `wa.me` do WhatsApp

---

## Estrutura do projeto

```
.
├── index.html              # Página única (todas as seções + modal do formulário)
├── robots.txt              # Diretivas para mecanismos de busca
├── sitemap.xml             # Mapa do site
└── assets/
    ├── css/
    │   ├── tokens.css      # Design tokens (cores, espaçamentos, tipografia, raios)
    │   ├── base.css        # Reset e estilos globais
    │   ├── components.css  # Botões, cards, chips, campos, modal
    │   └── sections.css    # Topbar, cabeçalho, hero, seções e rodapé
    ├── img/
    │   └── og-cover.jpg    # Imagem de compartilhamento (Open Graph)
    └── js/
        ├── utils.js        # Helpers (criação de elementos, limpeza)
        ├── config.js       # Configuração (WhatsApp) e conteúdo (ferramentas/parceiros)
        ├── icons.js        # Ícones SVG em <symbol>
        ├── filter-chips.js # Filtros de categoria das ferramentas
        ├── catalog.js      # Renderização de ferramentas e parceiros
        ├── calculator.js   # Calculadora de preço
        ├── form.js         # Modal do formulário, máscaras e envio por WhatsApp
        ├── a11y.js         # Controles de acessibilidade (fontes e contraste)
        └── main.js         # Ponto de entrada (inicializa os módulos)
```

Os arquivos JS compartilham um único namespace global, `CDC`, e são carregados por múltiplas tags `<script>` no fim do `index.html`.

---

## Como rodar localmente

Por ser estático, basta abrir o `index.html` no navegador. Para um servidor local (recomendado, evita restrições de origem), use qualquer servidor simples:

```bash
# Python
python -m http.server 8000

# Node (http-server)
npx http-server . -p 8000
```

Depois acesse `http://localhost:8000`.

---

## Configuração

Toda a configuração e o conteúdo ficam em [assets/js/config.js](assets/js/config.js).

### WhatsApp do formulário

```js
CDC.config = {
  whatsapp: "55DDDNUMERO" // país + DDD + número, somente dígitos
};
```

> O número real fica em `assets/js/config.js` e não é exposto aqui por privacidade. Ele é necessário no código para montar o link `wa.me`.

Ao enviar o formulário, o site monta um link `https://wa.me/<whatsapp>?text=<dados>` e o abre. O visitante só precisa tocar em **enviar** no WhatsApp. Esse é o caminho recomendado para sites estáticos, pois não exige back-end, chave de API ou credenciais.

### Ferramentas e parceiros

Os itens exibidos nos cards são definidos em `CDC.data.ferramentas` e `CDC.data.parceiros`. Cada item aceita: `nome`, `categoria`, `cor` (`azul` ou `vermelho`), `icone`, `descricao`, `acao` e `url`.

---

## Formulário de participação

Campos **obrigatórios**: Nome, Sobrenome, Cidade, Bairro, Tipo de documento, Número do CPF/RG, Categoria da ferramenta e Descrição da parceria/ferramenta.

- **Telefone ou WhatsApp**: exige ao menos um dos dois (validado via `setCustomValidity`).
- **Máscaras automáticas** durante a digitação:
  - CPF → `000.000.000-00` (máx. 14 caracteres)
  - Telefone/WhatsApp → `(00) 00000-0000` (máx. 15 caracteres)
- Se o tipo de documento for **RG**, o campo deixa de ter máscara e passa a aceitar texto.

---

## Deploy

O site está publicado no Netlify em **https://centraldocorre.netlify.app/** (deploy arrastando a pasta do projeto no Netlify Drop).

Ao trocar de domínio, atualize a URL nas meta tags de SEO (canonical, Open Graph e Twitter Card) e no JSON-LD do `index.html`, além de `robots.txt` e `sitemap.xml`.

---

## Acessibilidade

- Controle de tamanho de fonte (A-, A, A+) e modo alto contraste na barra superior.
- Link de pular para o conteúdo (skip-link).
- Foco visível (`:focus-visible`) e suporte a navegação por teclado.
- Atributos ARIA e textos alternativos nas seções interativas.
