# Diário de Reconstrução da Identidade Visual e Estrutura de Branches

Registro cronológico das Fases 0 a 8 de reconstrução do repositório `clinica-rafaela` (**Espaço Terapêutico Entrelinhas — Rafaela Amorim, Psicóloga, CRP-03/8012**).

---

## Fase 0 — Diagnóstico do Git (Somente Leitura)

### Estado inicial capturado em `main` (`f8563a5`)

- **Remote**: `origin → https://github.com/Felipeacs05/clinica-rafaela.git` (já publicado em `origin/main` = `f8563a5`).
- **Branches locais existentes**: 20 branches (`main`, `release/site-completo`, `feat/main-parcial-em-construcao`, `feat/identidade-entrelinhas` + 16 branches históricas de fundação/páginas/testes/docs/deploy).
- **Branches já mergeadas em `main` (`git branch --merged main`)**: todas as branches de página (`feat/pagina-home`, `feat/pagina-sobre`, `feat/pagina-atendimento`, `feat/pagina-blog`, `feat/pagina-artigo`, `feat/pagina-contato`, `feat/pagina-agendamento`, `feat/pagina-confirmacao`) já estavam mergeadas em `main`.
- **Tags de backup criadas antes de qualquer edição**:
  - `backup/antes-da-reconstrucao` → `main` (`f8563a5`)
  - `backup/<branch>` → criada para cada uma das 20 branches locais existentes.
  - `v1.0.0-demo` → mantida intacta em `66b4ebd` (`release/site-completo`).

### Classificação do Cenário: **Cenário B (emaranhado)**

**Motivo:**

1. Todas as páginas (`Sobre`, `Atendimento`, `Blog`, `Artigo`, `Agendamento`, `Confirmação`) já haviam sido mergeadas sequencialmente em `main` na rodada anterior, empilhadas umas sobre as outras.
2. O commit `f8563a5` (`feat/main-parcial-em-construcao`) substituiu os arquivos de rota em `main` por `<EmConstrucao />`, mas deixou os arquivos individuais (`sobre.astro`, `atendimento.astro`, etc.) e os arquivos de conteúdo/componentes das páginas inativas dentro de `main`, além de reduzir `navegacao.ts` para apenas 2 itens.
3. Como `origin/main` já está publicado no GitHub/Cloudflare Pages, **não** faremos `git push --force` nem reescrita de histórico em `main`; toda a reconstrução em `main` será aditiva (commits limpos + merges `--no-ff`), e na Fase 8 reconstruiremos branches limpas para cada página inativa a partir da nova `main` (extraindo somente os arquivos exclusivos de cada página a partir de `backup/release/site-completo`).

### Ferramentas disponíveis no ambiente

- `node`: instalado (`v24.13.0`, com `sharp` disponível via dependências do projeto)
- `python`: instalado
- `pdftocairo`, `inkscape`, `magick`, `gs`: **não instalados** neste ambiente Windows → assets rasterizados de alta resolução da pasta `docs/visual/Marcas D_águas/` (`1080×1079` e `1080×1080` PNG transparente) serão processados com `sharp` (com margem de segurança `≥ 2%` verificada por script), e a exportação vetorial `.svg` a partir dos `.ai` será registrada como pendência opcional para a profissional/designer.

---

## Baseline da Fase 1 (em `main` @ `f8563a5`)

| Verificação                               | Resultado baseline                                    |
| ----------------------------------------- | ----------------------------------------------------- |
| `npm run lint` (ESLint + Stylelint + hex) | PASS (0 erros)                                        |
| `npm run typecheck` (`astro check`)       | PASS (108 arquivos, 0 erros)                          |
| `npm run test` (`vitest run`)             | PASS (12 arquivos, 42 testes)                         |
| `npm run build`                           | PASS (11 páginas geradas, 42 pendências em modo demo) |

---

## Registro de Hashes e Entregas por Fase

- **Fase 0 (Backup)**: `backup/antes-da-reconstrucao` = `f8563a5` | `backup/release/site-completo` = `66b4ebd`
- **Fases 1–2 (`docs/auditoria-e-inventario`)**: `19f76f8` (mergeada na `main`)
- **Fase 3 (`fix/identidade-assets-marca`)**: `64d133a` (mergeada na `main`)
- **Fase 4 (`fix/identidade-tokens`)**: `59bc3cd` (mergeada na `main`)
- **Fase 5 (`fix/identidade-layout-global`)**: `1fe37c8` (mergeada na `main`)
- **Fase 6 (`feat/em-construcao`)**: `4c03aea` (mergeada na `main`)
- **Fase 7 (`feat/pagina-contato` + `feat/pagina-home`)**: `cde2df8` (merge `7e63237`) e `d93b4f4` (merge `93a6be7`)
- **Fase 8 (Branches prontas, NÃO mergeadas na `main`)**:
  - `feat/pagina-sobre`: `7d96e78`
  - `feat/pagina-atendimento`: `ccf1a8d`
  - `feat/pagina-agendamento`: `0301039`
  - `feat/pagina-blog`: `6b60070`
  - `feat/pagina-confirmacao`: `948602e`
