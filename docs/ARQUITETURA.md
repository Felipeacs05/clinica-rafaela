# Arquitetura do Projeto

Site institucional 100% estático da clínica de psicologia **Rafaela Amorim** (Feira de Santana–BA), construído com **Astro** (`output: "static"`), **TypeScript estrito**, **CSS puro com `@layer` e tokens** e **JavaScript vanilla** sob demanda (_progressive enhancement_), preparado para hospedagem no plano gratuito do **Cloudflare Pages**.

---

## 1. Princípio das Três Alavancas de Edição

Nenhum componente em `src/components/` ou página em `src/pages/` embute textos de negócio, cores hexadecimais ou caminhos fixos de mídia. Toda edição contínua (por pessoas ou por IA) acontece em exatamente três camadas isoladas:

| Alavanca                      | Onde editar                                                                           | O que controla                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **1. Configuração e dados**   | `src/config/site.ts`, `imagens.ts`, `videos.ts`, `disponibilidade.ts`, `navegacao.ts` | Nome, CRP, contatos, modo demonstração/produção, rotas, slots de fotos, vídeo, agenda e menus          |
| **2. Visual (Design Tokens)** | `src/styles/tokens.css`                                                               | Paleta primitiva, aliases semânticos, fontes, escala tipográfica fluida, espaçamentos, raios e estados |
| **3. Conteúdo editorial**     | `src/content/paginas/*.ts` e `src/content/blog/*.md`                                  | Textos de todas as páginas, diálogos globais e artigos do blog                                         |

Todas as configurações passam por validação de contrato com **Zod** (`src/config/esquemas.ts` e `src/content.config.ts`) durante o build: qualquer dado inválido ou incompleto interrompe o build com mensagem clara.

---

## 2. Mapa de Camadas e Dependências

```mermaid
flowchart TD
  CFG["src/config/*<br/>(site, imagens, videos, disponibilidade, navegacao)"] --> VAL["src/config/esquemas.ts<br/>(validação Zod)"]
  CNT["src/content/*<br/>(paginas/*.ts + blog/*.md)"] --> PAGES["src/pages/*<br/>(rotas estáticas)"]
  VAL --> PAGES
  VAL --> LAYOUT["src/layouts/LayoutBase.astro"]
  TOK["src/styles/tokens.css<br/>fontes.css • base.css • utilitarios.css"] --> LAYOUT
  UI["src/components/ui/*<br/>(componentes puros)"] --> PAGES
  UI --> GLO["src/components/layout/*<br/>(Cabeçalho, MenuMobile, Rodapé, Convite, Cookies, WhatsApp)"]
  UI --> AGD["src/components/agendamento/*<br/>(Calendário, Modalidade, Formulário)"]
  GLO --> LAYOUT
  AGD --> PAGES
  LAYOUT --> PAGES
  LIB["src/lib/*<br/>(regras puras: telefone, calendario, seo, whatsapp, consentimento, video, adaptadores)"] --> PAGES
  LIB --> SCR["src/scripts/*<br/>(progressive enhancement no cliente)"]
  SCR --> LAYOUT
  SCR --> PAGES
  PAGES --> DIST["dist/<br/>(HTML + CSS + JS + fontes + imagens otimizadas)"]
```

---

## 3. Fluxo de Agendamento e Adaptadores

O envio do formulário de `/agendamento` é desacoplado por meio de uma interface de adaptador (`src/lib/agendamento/tipos.ts`), selecionada automaticamente por `escolherAdaptador()` conforme o modo de operação:

```mermaid
flowchart LR
  USR["Visitante preenche /agendamento<br/>(data, horário, modalidade, dados, LGPD)"] --> VAL{"Validação cliente<br/>(src/scripts/agendamento.ts)"}
  VAL -- "Campos inválidos" --> ERR["Mensagens inline + aria-invalid<br/>foco no primeiro erro"]
  VAL -- "Válido" --> ADP{"escolherAdaptador(modo)"}
  ADP -- "modo.demonstracao = true<br/>(padrão atual)" --> DEMO["Adaptador Demonstração<br/>• 0 requisições de rede<br/>• 0 dados pessoais na URL<br/>• Redireciona para /confirmacao"]
  ADP -- "modo.demonstracao = false<br/>(produção)" --> WPP["Adaptador WhatsApp<br/>• Monta mensagem estruturada<br/>• Abre wa.me em nova aba<br/>• Redireciona para /confirmacao"]
```

Quando a profissional desejar integração futura com backend (e-mail, agenda ou Cloudflare Functions + Turnstile), basta adicionar um novo adaptador em `src/lib/agendamento/adaptadores/` sem alterar o formulário ou a página.

---

## 4. Modelo de Publicação Progressiva (`paginas.ts` → `[pagina].astro`)

Na `main`, apenas as páginas marcadas como `status: "ativa"` em `src/config/paginas.ts` possuem arquivo de rota dedicado. Todas as demais são geradas dinamicamente por `src/pages/[pagina].astro` exibindo `<EmConstrucao />` com `noindex, nofollow` e excluídas de `/sitemap.xml`:

```mermaid
flowchart LR
  BR["Branch da página<br/>(ex.: feat/pagina-sobre)"] --> M["git merge --no-ff na main"]
  M --> PG["src/config/paginas.ts<br/>sobre.status = 'ativa'"]
  PG --> DYN["src/pages/[pagina].astro<br/>deixa de gerar /sobre"]
  PG --> REAL["src/pages/sobre.astro<br/>assume a rota /sobre"]
  PG --> MAP["src/pages/sitemap.xml.ts<br/>inclui /sobre no sitemap"]
```

## 5. Decisões de Stack

| Camada         | Tecnologia                                                                                                                            | Motivo                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Framework      | **Astro 7** (`output: "static"`)                                                                                                      | HTML estático puro, zero JS por padrão, otimização nativa de imagens e Content Layer API      |
| Tipagem        | **TypeScript strict**                                                                                                                 | Contratos fortes entre config, conteúdo e componentes                                         |
| Estilos        | **CSS puro** com `@layer` e custom properties                                                                                         | Troca global de identidade em um único arquivo (`tokens.css`) e CSS reduzido                  |
| Interatividade | **TypeScript vanilla** modular                                                                                                        | Apenas o essencial (diálogos, menu mobile, cookies, acordeão, vídeo sob demanda, agendamento) |
| Fontes         | **@fontsource-variable/inter** e **@fontsource-variable/fraunces**                                                                    | 100% self-hosted (LGPD), subset latino com eixos `SOFT`/`WONK` no Fraunces                    |
| Validação      | **Zod**                                                                                                                               | Garantia em tempo de build para config e coleção do blog                                      |
| Qualidade      | ESLint (`jsx-a11y`), Stylelint (`color-no-hex`), Prettier, Vitest, Playwright, `@axe-core/playwright`, `html-validate`, Lighthouse CI | Verificação automatizada em múltiplas camadas                                                 |

As justificativas detalhadas estão registradas em [DECISOES.md](DECISOES.md).

---

## 5. Estratégia de CSS e JavaScript

### CSS em camadas (`@layer`)

Ordem determinística definida em `src/styles/`:

1. `@layer reset` (`base.css`) — normalização mínima e respeito a `prefers-reduced-motion: reduce`.
2. `@layer tokens` (`tokens.css`) — primitivas de cor, aliases semânticos, tipografia fluida (`clamp()`), espaçamentos, raios e estados.
3. `@layer base` (`base.css`) — tipografia padrão, links, foco visível (`:focus-visible`) e `skip-link`.
4. `@layer utilities` (`utilitarios.css`) — `.container`, `.sr-only`, `.pilha`, `.grade`, visibilidade responsiva.
5. Estilos escopados por componente (`.astro`), sempre referenciando exclusivamente variáveis de `tokens.css` (validado por `Stylelint` e `scripts/checar-hex-fora-dos-tokens.mjs`).

> **Nota técnica (escopo CSS do Astro):** em componentes wrapper como `<Container>` e `<ImagemResponsiva>`, evite passar classes de layout do componente pai diretamente na prop `class` quando depender de seletores escopados do pai; envolva o conteúdo interno em uma `<div class="...">` filha dentro do slot.

### JavaScript sob demanda e CSP estrita

- `astro.config.mjs` configura `build.inlineStylesheets: "never"` e `vite.build.assetsInlineLimit: 0`.
- Resultado: **0 `<script>` inline**, **0 `<style>` inline** e **0 atributos `style=""`** no HTML gerado, permitindo `Content-Security-Policy` estrita (`script-src 'self'; style-src 'self'`) sem `unsafe-inline` em `public/_headers`.
- Navegação funciona mesmo com JavaScript desabilitado (`<noscript>` no cabeçalho, links reais em todas as rotas e botões sem dependência de roteador SPA).

---

## 6. Orçamento de Desempenho (Valores Medidos)

Medições sobre o build de produção em `dist/_astro/` (verificadas automaticamente em `tests/unit/guarda-producao.test.ts`):

| Recurso                                              | Orçamento máximo     | Medido atualmente                                                                               | Margem                 |
| ---------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- | ---------------------- |
| JavaScript total (gzip, todas as páginas somadas)    | `≤ 30 KB`            | **`3.90 KB`** (`LayoutBase` 1.03 KB + `agendamento` 2.06 KB + `video` 0.82 KB)                  | 87% abaixo do teto     |
| CSS total (gzip, todas as páginas somadas)           | `≤ 40 KB`            | **`13.55 KB`**                                                                                  | 66% abaixo do teto     |
| Fontes self-hosted (subset latino `.woff2`)          | Apenas subset latino | **`165.30 KB`** (`inter` 47.13 KB + `fraunces` 118.18 KB, com `preload` e `font-display: swap`) | 0 requisições externas |
| Requisições de terceiros antes de clique             | `0`                  | **`0`**                                                                                         | 100% LGPD              |
| Violações de acessibilidade (`axe` serious/critical) | `0`                  | **`0`** (27 cenários em 3 viewports)                                                            | WCAG 2.2 AA            |
| Erros de HTML (`html-validate`)                      | `0`                  | **`0`** em todas as 11 páginas geradas                                                          | HTML válido            |

---

## 7. Privacidade (LGPD) e Ética em Psicologia (CFP)

- **Zero rastreadores**: sem Google Fonts, sem Google Analytics, sem pixels, sem mapas ou players externos carregados automaticamente.
- **Consentimento**: aviso de cookies persistido apenas em `localStorage` (`consentimento-cookies`); o usuário pode recusar e o site continua 100% funcional.
- **Modo demonstração**: o site só publica `noindex, nofollow` e `Disallow: /` em `robots.txt` enquanto `modo.demonstracao = true`. Nenhum dado digitado no formulário sai do navegador.
- **Guarda de produção**: ao definir `PUBLIC_MODO_DEMO=false`, o script `scripts/verificar-pendencias.mjs --modo-build` bloqueia o build caso reste qualquer marcador `[...]`, `TODO(figma-*)` ou `REVISAR-COM-PROFISSIONAL` em `src/`.
- **Ética profissional**: o projeto proíbe depoimentos de pacientes, promessas de resultado/cura, selos artificiais ou preços promocionais.
