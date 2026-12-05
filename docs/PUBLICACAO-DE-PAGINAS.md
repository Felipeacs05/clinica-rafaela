# Runbook — Publicação Progressiva de Páginas

Este documento controla o estado de publicação de cada página na branch `main` e define o procedimento exato, seguro e sem conflitos para ativar qualquer página no futuro quando solicitado (`"faça o merge da página X"`).

---

## 1. Tabela de Status das Páginas

| Página             | Branch                    | Rota                     | Status na `main` | Arquivos exclusivos                                                                                                                              | Testes que devem passar                                                                      | Último commit validado      | Data       |
| ------------------ | ------------------------- | ------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | --------------------------- | ---------- |
| **Início**         | `feat/pagina-home`        | `/`                      | `ativa`          | `src/pages/index.astro`, `src/content/paginas/home.ts`, `tests/e2e/fluxos/F04-F08-home.spec.ts`                                                  | `npm run check` (`F01`, `F04–F08`, `F22`, `identidade-visual`, `navegacao`)                  | `d93b4f4` (merge `93a6be7`) | 2026-12-05 |
| **Contato**        | `feat/pagina-contato`     | `/contato`               | `ativa`          | `src/pages/contato.astro`, `src/content/paginas/contato.ts`, `src/scripts/contato.ts`, `tests/e2e/fluxos/contato.spec.ts`, `F17-contato.spec.ts` | `npm run check` (`C01–C06`, `F17`, `F22`, `axe`)                                             | `cde2df8` (merge `7e63237`) | 2026-12-05 |
| **Sobre**          | `feat/pagina-sobre`       | `/sobre`                 | `em-construcao`  | `src/pages/sobre.astro`, `tests/e2e/fluxos/F09-sobre-video.spec.ts`                                                                              | `lint`, `typecheck`, `test`, `build`, `test:html`, `F09`, `F22`, `paginas-em-construcao`     | `7d96e78`                   | 2026-12-05 |
| **Atendimento**    | `feat/pagina-atendimento` | `/atendimento`           | `em-construcao`  | `src/pages/atendimento.astro`, `tests/e2e/fluxos/F10-atendimento.spec.ts`                                                                        | `lint`, `typecheck`, `test`, `build`, `test:html`, `F10`, `F22`, `paginas-em-construcao`     | `ccf1a8d`                   | 2026-12-05 |
| **Agendamento**    | `feat/pagina-agendamento` | `/agendamento`           | `em-construcao`  | `src/pages/agendamento.astro`, `tests/e2e/fluxos/F11-F14-agendamento.spec.ts`                                                                    | `lint`, `typecheck`, `test`, `build`, `test:html`, `F11–F14`, `F22`, `paginas-em-construcao` | `0301039`                   | 2026-12-05 |
| **Blog e Artigos** | `feat/pagina-blog`        | `/blog` e `/blog/[slug]` | `em-construcao`  | `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`, `tests/e2e/fluxos/F16-blog.spec.ts`                                                 | `lint`, `typecheck`, `test`, `build`, `test:html`, `F16`, `F22`, `paginas-em-construcao`     | `6b60070`                   | 2026-12-05 |
| **Confirmação**    | `feat/pagina-confirmacao` | `/confirmacao`           | `em-construcao`  | `src/pages/confirmacao.astro`, `tests/e2e/fluxos/F15-confirmacao.spec.ts`                                                                        | `lint`, `typecheck`, `test`, `build`, `test:html`, `F15`, `F22`, `paginas-em-construcao`     | `948602e`                   | 2026-12-05 |

> Consulte rapidamente o status atual pelo terminal com `npm run paginas:status`.

---

## 2. Procedimento Exato para Publicar uma Página (`"faça o merge da página X"`)

1. **Garantir `main` atualizada e limpa**:
   ```powershell
   git switch main
   git pull origin main
   git status
   ```
2. **Atualizar a branch da página com os últimos ajustes de `main`**:
   ```powershell
   git switch <branch-da-pagina>
   git merge main
   ```
   _(Se houver conflito em `src/config/paginas.ts` ou `tests/unit/paginas.test.ts`, mantenha todas as páginas já ativas na `main` + esta página como `"ativa"`.)_
3. **Validar 100% na própria branch antes do merge**:
   ```powershell
   npm run check
   npm run test:html
   ```
4. **Integrar na `main` preservando o histórico (`--no-ff`)**:
   ```powershell
   git switch main
   git merge --no-ff <branch-da-pagina> -m "feat(<escopo>): publica pagina <Nome> na main"
   ```
5. **Conferir ativação, sitemap e zero warning de rota duplicada**:
   - Confirmar que apenas a linha da página em `src/config/paginas.ts` mudou para `status: "ativa"`.
   - Confirmar que `dist/sitemap.xml` passou a incluir a rota (exceto `/confirmacao`, que tem `indexavel: false`).
   - Rodar `npm run check` e `npm run test:html` novamente na `main`.
6. **Atualizar este runbook**:
   - Mudar o status da página na tabela acima para `ativa`, anotar o hash do merge e a data, e commitar:
     ```powershell
     git add docs/PUBLICACAO-DE-PAGINAS.md
     git commit -m "docs(docs): registra publicacao da pagina <Nome>"
     ```
7. **Enviar ao GitHub (dispara deploy automático no Cloudflare Pages)**:
   ```powershell
   git push origin main
   ```

---

## 3. Como Reverter uma Publicação (se necessário)

Caso precise voltar uma página para `"Tela em construção"` imediatamente sem apagar histórico:

```powershell
git revert -m 1 <hash-do-merge>
npm run check
git push origin main
```
