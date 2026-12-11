# Decisões Técnicas (ADRs)

## ADR-001 — Stack Estática (Astro + TS + CSS Puro + JS Vanilla)

- **Contexto**: site institucional 100% estático para clínica de psicologia, com foco em desempenho móvel, LGPD, acessibilidade WCAG 2.2 AA e manutenção fácil por pessoas e IA no plano gratuito do Cloudflare Pages.
- **Decisão**: Astro (`output: "static"`), TypeScript strict, CSS puro com `@layer` e custom properties, fontes self-hosted (`@fontsource-variable/*`), Zod para validação e vanilla TS para interações pontuais.
- **Consequências**: bundle JS mínimo (≤ 30 KB gz), zero dependência de CDN de terceiros, edição centralizada em 3 alavancas.

## ADR-002 — Formato de URLs (`directory` + `trailingSlash: "never"`)

- **Contexto**: compatibilidade entre `astro preview` e Cloudflare Pages sem barra final nas URLs.
- **Decisão**: `build.format: "directory"` com `trailingSlash: "never"`.
- **Consequências**: URLs limpas (`/sobre`, `/blog/slug`) cobertas pela varredura de links (F27).

## ADR-003 — Decisões do Protótipo (D1–D5)

- **D1**: `clinica.nome = "Rafaela Amorim"` usado em todas as ocorrências de `[NOME]` via `src/config/site.ts`.
- **D2**: linha da marca usa `"PSICOLOGIA • BAHIA"` (`clinica.assinatura`).
- **D3**: calendário demonstrativo de Junho/2026 modelado como dados em `src/config/disponibilidade.ts`.
- **D4**: imagem dos cartões relacionados preenche 100% da largura do cartão (`588px` no desktop).
- **D5**: eyebrow do hero da Home alterna entre desktop (`"PSICOLOGIA EM FEIRA DE SANTANA • BA"`) e mobile (`"Psicologia em Feira de Santana-BA"`).

## ADR-004 — Separação de Documentos Comerciais

- **Contexto**: a pasta local `apresentacao-proposta/` contém propostas comerciais privadas fora do código do site.
- **Decisão**: ignorar `apresentacao-proposta/` no `.gitignore` para não expor documentos comerciais no repositório GitHub.

## ADR-005 — Fontes Self-Hosted e Eixos Variáveis do Fraunces (`SOFT` / `WONK`)

- **Contexto**: o Figma exige `font-variation-settings: "SOFT" 0, "WONK" 1` em todos os títulos com Fraunces, e o projeto proíbe CDNs externos por LGPD.
- **Decisão**: usar `@fontsource-variable/fraunces` via arquivo `fraunces-latin-full-normal.woff2` (que inclui os eixos `wght`, `opsz`, `SOFT` e `WONK` no subset latino) e `@fontsource-variable/inter` via `inter-latin-wght-normal.woff2`, declarados em `src/styles/fontes.css` com `font-display: swap` e pré-carregados no `LayoutBase.astro`.
- **Consequências**: fidelidade tipográfica completa em português sem baixar subsets desnecessários (`cyrillic`, `greek`, `vietnamese`).

## ADR-006 — CSP Estrita sem `unsafe-inline`

- **Contexto**: `public/_headers` aplica `Content-Security-Policy` restritiva (`script-src 'self'; style-src 'self'`) no Cloudflare Pages.
- **Decisão**: configurar `build.inlineStylesheets: "never"` e `vite.build.assetsInlineLimit: 0` em `astro.config.mjs`, além de substituir estilos inline em `ImagemResponsiva.astro` e `sprite.svg` por classes CSS.
- **Consequências**: todos os estilos e scripts saem em arquivos externos em `/_astro/*` com cache imutável de 1 ano e zero violações de CSP.

## ADR-007 — Identidade Visual Oficial Entrelinhas (`docs/visual/`)

- **Contexto**: os arquivos oficiais da marca **Espaço Terapêutico Entrelinhas** (`docs/visual/`) definem paleta `#F2E2D2` / `#906749` / `#DB8B72`, fonte `Poppins` (+ `Halimun` caligráfica na arte do logo), `CRP-03/8012` e Instagram `@psi.rafaelamorim`.
- **Decisão**: adotar a marca como fonte vencedora sobre o Figma para cores, tipografia, logotipos e dados cadastrais; estruturar `tokens.css` em duas camadas (marca → derivações `color-mix()` + aliases semânticos); remover `@fontsource-variable/inter` e `@fontsource-variable/fraunces` e instalar `@fontsource/poppins` self-hosted; separar os imports de imagem da marca em `src/config/marca.ts` para manter `site.ts` compatível com Node/Playwright.
- **Consequências**: fidelidade integral à identidade da marca com contraste WCAG 2.2 AA provado matematicamente em teste unitário (`tests/unit/tokens.test.ts`), logo sem corte em todos os viewports (`1440/820/390/320px`) e zero dependência de CDN.

## ADR-008 — Modelo de Publicação Progressiva (`paginas.ts` + `[pagina].astro`)

- **Contexto**: a `main` deve publicar inicialmente apenas `/` (Início) e `/contato`, exibindo "Tela em construção" nas demais abas sem perder o menu completo e permitindo ativar cada página futura via merge sem conflito.
- **Decisão**: centralizar o status em `src/config/paginas.ts` (uma linha por página separada por linha em branco), gerar automaticamente todas as rotas `"em-construcao"` via `src/pages/[pagina].astro` com `noindex, nofollow`, filtrar `src/pages/sitemap.xml.ts` por `status === "ativa"` e desacoplar `src/pages/index.astro` da coleção `blog`.
- **Consequências**: qualquer branch de página pode ser mergeada na `main` com alteração de uma única linha em `paginas.ts`, sem colisão de rotas e com suíte de testes 100% adaptável.

## ADR-006 — Streaming HLS Full HD (CRF 18) com `hls.js` self-hosted sob demanda

- **Contexto**: o vídeo mestre de apresentação (`IMG_0482.MOV`, 4K, 353 MB) perde nitidez se comprimido para um único MP4 abaixo do limite de 25 MiB do Cloudflare Pages.
- **Decisão**: fatiar o vídeo em segmentos HLS de 4s (`public/videos/hero/seg-*.ts`, Full HD 1080×1920, CRF 18, máx. ~2–3 MiB por segmento) e copiar `hls.light.min.js` da devDependency `hls.js` para `public/vendor/`, carregado sob demanda apenas quando o visitante clica em reproduzir em navegadores sem HLS nativo (Safari/iOS reproduzem nativamente).
- **Consequências**: qualidade visual de estúdio no plano gratuito do Cloudflare Pages sem cartão de crédito, zero CDN externa (LGPD), início instantâneo e 0 bytes adicionais no carregamento inicial da página.
