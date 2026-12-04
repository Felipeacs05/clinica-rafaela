# Testes e Garantia de Qualidade

Toda alteração relevante no site é validada por uma pirâmide de testes automatizados em português do Brasil, cobrindo lógica pura, 30 fluxos de aceitação (`F01`–`F30`), acessibilidade WCAG 2.2 AA, validade de HTML, fidelidade textual e orçamentos de desempenho.

---

## 1. Comandos Principais

| Comando                                | O que executa                                                                                                   |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                         | ESLint (`jsx-a11y`) + Stylelint (`color-no-hex`) + `scripts/checar-hex-fora-dos-tokens.mjs`                     |
| `npm run typecheck`                    | `astro check` + `tsc --noEmit`                                                                                  |
| `npm run test`                         | Testes unitários com **Vitest** (`tests/unit/*.test.ts`)                                                        |
| `npm run test:e2e`                     | Testes de aceitação E2E e fidelidade com **Playwright** em 5 perfis de navegador/viewport                       |
| `npm run test:a11y`                    | Auditoria automatizada com **`@axe-core/playwright`** (WCAG 2.2 AA) em 3 viewports                              |
| `npm run test:html`                    | Validação estrutural de HTML com **`html-validate`** em `dist/**/*.html`                                        |
| `npm run lhci`                         | Auditoria **Lighthouse CI** nas 6 rotas principais (requer `CHROME_PATH` no Windows)                            |
| `npm run pendencias`                   | Lista todos os marcadores `TODO(figma-*)`, `REVISAR-COM-PROFISSIONAL` e `[...]` em `src/`                       |
| `npm run check`                        | Esteira completa obrigatória antes de merge: `lint` + `typecheck` + `test` + `build` + `test:e2e` + `test:a11y` |
| `node scripts/comparar-fidelidade.mjs` | Gera 24 capturas de tela (8 rotas × 1440px, 820px, 390px) em `relatorios/fidelidade/`                           |

> **Lighthouse CI no Windows (PowerShell):** aponte `CHROME_PATH` para o Chromium já instalado pelo Playwright antes de rodar `lhci`:
>
> ```powershell
> $env:CHROME_PATH = (node -e "import('@playwright/test').then(m => console.log(m.chromium.executablePath()))")
> npm run lhci
> ```

---

## 2. Convenção de Escrita

Todos os testes seguem a convenção **Dado / Quando / Então** em português do Brasil, priorizando seletores acessíveis (`getByRole`, `getByLabel`, `getByText`). É proibido commitar `test.skip`, `.only` ou desativar regras de lint para fazer um teste passar.

---

## 3. Matriz de Navegadores e Viewports (Playwright)

Configurada em `playwright.config.ts`:

- `desktop-1440` — Chromium `1440 × 900` (suíte completa)
- `tablet-820` — Chromium `820 × 1180` (suíte completa)
- `mobile-390` — Chromium `390 × 844` (`isMobile: true`, suíte completa)
- `firefox-desktop` — Firefox `1440 × 900` (testes marcados `@smoke`)
- `webkit-mobile` — WebKit `390 × 844` (testes marcados `@smoke`)

---

## 4. Mapa Completo dos 30 Fluxos de Aceitação (`F01`–`F30`)

| Fluxo   | Escopo                  | Arquivo de teste                                           | O que verifica                                                                                     |
| ------- | ----------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **F01** | Navegação global        | `tests/e2e/fluxos/F01-navegacao.spec.ts`                   | Cabeçalho, marca, 4 links, `aria-current="page"` e CTA                                             |
| **F02** | Menu mobile             | `tests/e2e/fluxos/F02-menu-mobile.spec.ts`                 | Abertura via hambúrguer, 7 itens, trava de rolagem, `Escape` e devolução de foco                   |
| **F03** | Aviso de cookies        | `tests/e2e/fluxos/F03-cookies.spec.ts`                     | Recusar/Aceitar persiste em `localStorage`, diálogo de privacidade, ocultação do WhatsApp mobile   |
| **F04** | Home — CTAs             | `tests/e2e/fluxos/F04-F08-home.spec.ts`                    | Hero e Convite apontam para `/agendamento`; âncora `#como-funciona`                                |
| **F05** | Home — Temas            | `tests/e2e/fluxos/F04-F08-home.spec.ts`                    | 4 cartões de tema com links para `/atendimento`                                                    |
| **F06** | Home — Sobre/Blog       | `tests/e2e/fluxos/F04-F08-home.spec.ts`                    | Links "Conheça a psicóloga", 3 artigos em destaque e "Explorar o blog"                             |
| **F07** | Home — Acordeão FAQ     | `tests/e2e/fluxos/F04-F08-home.spec.ts`                    | 4 perguntas exclusivas, `aria-expanded`, abertura por clique e teclado                             |
| **F08** | Home — Confiança        | `tests/e2e/fluxos/F04-F08-home.spec.ts`                    | Faixa de confiança com textos exatos e rodapé com SAMU 192 / CVV 188                               |
| **F09** | Sobre e Vídeo           | `tests/e2e/fluxos/F09-sobre-video.spec.ts`                 | Zero iframes antes do clique; abertura de `dialogo-video` em modo demonstração                     |
| **F10** | Atendimento             | `tests/e2e/fluxos/F10-atendimento.spec.ts`                 | 4 modalidades, 3 etapas, cuidados e links para `/agendamento` e `/contato`                         |
| **F11** | Agendamento feliz       | `tests/e2e/fluxos/F11-F14-agendamento.spec.ts`             | Seleção de dia 18, horário, modalidade Online, envio válido para `/confirmacao`                    |
| **F12** | Validação formulário    | `tests/e2e/fluxos/F11-F14-agendamento.spec.ts`             | Mensagens inline, `aria-invalid`, foco no 1º campo inválido, máscara de telefone BR                |
| **F13** | Calendário acessível    | `tests/e2e/fluxos/F11-F14-agendamento.spec.ts`             | Dias disponíveis x indisponíveis desabilitados, troca de dia atualiza horários                     |
| **F14** | Privacidade no envio    | `tests/e2e/fluxos/F11-F14-agendamento.spec.ts`             | Zero requisições POST/PUT e zero dados pessoais na URL em modo demonstração                        |
| **F15** | Confirmação             | `tests/e2e/fluxos/F15-confirmacao.spec.ts`                 | Meta `noindex`, ausência de Convite, caixa de simulação e links de retorno                         |
| **F16** | Blog e Artigos          | `tests/e2e/fluxos/F16-blog.spec.ts`                        | Listagem dos 3 artigos, leitura individual, relacionados (2 cartões) e 404 em slug inválido        |
| **F17** | Contato e Mapa          | `tests/e2e/fluxos/F17-contato.spec.ts`                     | 20 quadras ilustrativas, diálogo "Como chegar", 3 canais e WhatsApp flutuante exclusivo            |
| **F18** | Rodapé ético            | `tests/e2e/fluxos/F18-rodape.spec.ts`                      | Aviso de emergência (SAMU 192 / CVV 188), privacidade e dados da clínica                           |
| **F19** | Diálogos globais        | `tests/e2e/fluxos/F19-dialogos.spec.ts`                    | Abertura, fechamento (botão e `Escape`) e devolução de foco dos 4 diálogos                         |
| **F20** | Responsividade          | `tests/e2e/fluxos/F20-responsividade.spec.ts`              | 8 larguras (`320` a `1920px`) × 8 rotas: 0 overflow horizontal, alvos `≥ 44px`, fontes `≥ 16px`    |
| **F21** | Acessibilidade `axe`    | `tests/a11y/acessibilidade.spec.ts`                        | 0 violações `serious`/`critical` WCAG 2.2 AA nas 8 rotas + 4 diálogos + menu mobile (27 execuções) |
| **F22** | Fidelidade textual      | `tests/fidelidade/F22-fidelidade-conteudo.spec.ts`         | Verifica todos os textos literais obrigatórios de `copy-manifest.ts` nas 8 páginas                 |
| **F23** | SEO e `robots.txt`      | `tests/e2e/fluxos/F23-F24-seo-higiene.spec.ts`             | `title`, `description`, `canonical`, `robots` em modo demo, página 404 e `robots.txt`              |
| **F24** | Higiene e LGPD          | `tests/e2e/fluxos/F23-F24-seo-higiene.spec.ts`             | Zero erros de console, zero requisições a terceiros, zero `<script>`/`<style>` inline              |
| **F25** | Navegação por teclado   | `tests/e2e/fluxos/F25-F27-teclado-movimento-links.spec.ts` | Skip-link, foco visível (`outline`), acordeão e diálogo operáveis 100% por teclado                 |
| **F26** | Movimento reduzido      | `tests/e2e/fluxos/F25-F27-teclado-movimento-links.spec.ts` | Respeito a `prefers-reduced-motion: reduce` (transições `≤ 0.01ms`)                                |
| **F27** | Varredura de links      | `tests/e2e/fluxos/F25-F27-teclado-movimento-links.spec.ts` | Todos os links internos e âncoras das 8 rotas retornam HTTP 200 e existem no DOM                   |
| **F28** | Guarda de produção      | `tests/unit/guarda-producao.test.ts`                       | `verificar-pendencias.mjs --modo-build` bloqueia build com `PUBLIC_MODO_DEMO=false`                |
| **F29** | Troca de identidade     | `tests/unit/guarda-producao.test.ts`                       | Garante ausência de nome/CRP/hex hardcoded fora das 3 alavancas + orçamento JS/CSS                 |
| **F30** | Troca de tema via token | `tests/e2e/fluxos/F30-troca-tema.spec.ts`                  | Alterar `--acao-fundo` em `:root` propaga imediatamente aos botões de destaque                     |

---

## 5. Auditoria Lighthouse CI (`lighthouserc.json`)

- **Rotas auditadas**: `/`, `/sobre`, `/atendimento`, `/blog`, `/contato`, `/agendamento`.
- **Metas configuradas**:
  - `accessibility = 1.0` (`error`)
  - `best-practices >= 0.95` (`error`)
  - `largest-contentful-paint <= 2500ms` (`error`)
  - `cumulative-layout-shift <= 0.05` (`error`)
  - `performance >= 0.95` (`warn` localmente devido à ausência de compressão Brotli/HTTP2 no servidor estático local de teste; no Cloudflare Pages com CDN + Brotli a entrega é ainda mais rápida).
- **Observação sobre SEO em demonstração**: `is-crawlable` fica desabilitado em `lighthouserc.json` porque o site está propositalmente em modo demonstração (`noindex, nofollow`). Ao migrar para `PUBLIC_MODO_DEMO=false`, todas as páginas públicas passam a `index, follow` (exceto `/confirmacao` e `/404`).
