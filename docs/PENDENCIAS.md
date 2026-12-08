# Pendências para Validação com a Profissional

Lista viva de pendências do protótipo (`P1`–`P11`), decisões aplicadas (`D1`–`D5`) e ativos aguardando fornecimento real antes da publicação em produção (`PUBLIC_MODO_DEMO=false`).

> Execute `npm run pendencias` a qualquer momento para obter a contagem e as linhas exatas no código. Enquanto restar qualquer marcador abaixo em `src/`, o build de produção (`PUBLIC_MODO_DEMO=false`) é bloqueado automaticamente por `scripts/verificar-pendencias.mjs --modo-build`.

---

## 1. Pendências do Protótipo (`P1`–`P11`) e Ativos Reais

| ID                | Descrição                                                                                                                                                                       | Decisão padrão aplicada                                                                         | Onde editar                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **P1**            | Texto completo dos 4 diálogos ("Sua privacidade importa", "Conheça um pouco deste espaço", "Vamos conversar?", "Como chegar")                                                   | Mantido início literal do Figma + complemento neutro marcado `REVISAR-COM-PROFISSIONAL`         | `src/content/paginas/dialogos.ts`                                                                                     |
| **P2**            | Rótulos dos 7 botões do menu mobile e do botão de fechar dos diálogos                                                                                                           | 7 itens em `navegacao.ts` + botão `"Fechar"`                                                    | `src/config/navegacao.ts`, `src/content/paginas/dialogos.ts`                                                          |
| **P3**            | Corpo completo dos artigos "Ansiedade: quando buscar apoio?" e "Um espaço para a terapia, onde você estiver"                                                                    | Rascunhos sóbrios na mesma estrutura (abertura + 4 seções + lembrete), `rascunho: true`         | `src/content/blog/ansiedade-quando-buscar-apoio.md`, `src/content/blog/um-espaco-para-a-terapia-onde-voce-estiver.md` |
| **P4**            | Respostas das 4 perguntas frequentes da Home                                                                                                                                    | Respostas construídas com frases do protótipo (1ª resposta validada no screenshot `165317.png`) | `src/content/paginas/home.ts`                                                                                         |
| **P5**            | Ícone do cartão "Vida e carreira" (`3:173`)                                                                                                                                     | Screenshot `165247.png` confirmou maleta (`briefcase`); sprite mantém `briefcase` e `compass`   | `src/content/paginas/home.ts`                                                                                         |
| **P6**            | Estados de hover, focus-visible, active, disabled e erro                                                                                                                        | Tokens discretos em `tokens.css` (foco 2px verde-escuro, erro `#9a3b2e`)                        | `src/styles/tokens.css`                                                                                               |
| **P7**            | Horários do dia 18 e nota da modalidade Online                                                                                                                                  | `09h00` e `15h30`; `"Por videochamada, com privacidade e sigilo."`                              | `src/config/disponibilidade.ts`                                                                                       |
| **P8**            | Layout intermediário de tablet (`768–1023px`)                                                                                                                                   | Matriz responsiva da seção 6 da especificação                                                   | CSS dos componentes/páginas                                                                                           |
| **P9**            | Divergência de imagens entre Home/Blog e largura da imagem em Relacionados                                                                                                      | Uma imagem por artigo; imagem preenche 100% do cartão                                           | `src/content/blog/*.md`                                                                                               |
| **P10**           | Metas SEO (`title` e `description`)                                                                                                                                             | Gerados no padrão `{H1} — {clinica.nome}`                                                       | `src/content/paginas/*.ts`                                                                                            |
| **P11**           | Tamanhos tipográficos e raios no mobile                                                                                                                                         | Escala fluida `clamp()` validada de `320px` a `1920px`                                          | `src/styles/tokens.css`                                                                                               |
| **IMAGENS-REAIS** | `design-reference/imagens/` ausente; faltam fotos reais autorizadas                                                                                                             | 4 placeholders SVG sóbrios na paleta do Figma (`ambiente`, `natureza`, `pausa`, `retrato`)      | `src/assets/imagens/` + `src/config/imagens.ts`                                                                       |
| **ICONES-FIGMA**  | `design-reference/icons/` ausente                                                                                                                                               | Sprite SVG local com traços equivalentes ao Lucide                                              | `src/assets/icones/sprite.svg`                                                                                        |
| **VIDEO-REAL**    | Vídeo de apresentação da página Sobre                                                                                                                                           | `provedor: "nenhum"` (abre `dialogo-video` e exibe nota)                                        | `src/config/videos.ts`                                                                                                |
| **DADOS-CLINICA** | Endereço completo, bairro, CEP e dias/horários presenciais (CRP, WhatsApp, e-mail, trajetória, formação, especializações e abordagem psicanalítica já preenchidos via briefing) | Placeholders `[...]` restantes em `site.ts`                                                     | `src/config/site.ts`                                                                                                  |

---

## 2. Decisões do Protótipo Já Consolidadas (`D1`–`D5`)

Registradas também no `ADR-003` em [DECISOES.md](DECISOES.md):

- **D1**: `clinica.nome = "Rafaela Amorim"` interpolado em todas as ocorrências de `[NOME]`.
- **D2**: Assinatura da marca usa `"PSICOLOGIA • BAHIA"`.
- **D3**: Calendário demonstrativo de Junho/2026 modelado como dados em `src/config/disponibilidade.ts`.
- **D4**: Imagem dos cartões relacionados preenche 100% da largura do cartão.
- **D5**: Eyebrow do hero da Home alterna entre desktop (`"PSICOLOGIA EM FEIRA DE SANTANA • BA"`) e mobile (`"Psicologia em Feira de Santana-BA"`).

---

## 3. Resumo Atual de `npm run pendencias` (após briefing de 08/12/2026)

- **Já preenchidos com o briefing da profissional**:
  - `src/config/site.ts`: `crp` (`03/8012`), `whatsappExibicao` (`(75) 99271-9233`), `whatsappE164` (`5575992719233`), `emailExibicao` / `emailReal` (`rafaela0403@hotmail.com`), `instagramUsuario` (`@psi.rafaelamorim`).
  - `src/content/paginas/sobre.ts`: trajetória completa (15 anos, CRAS, saúde mental, Hospital-Dia, clínica/ambulatório), graduação (FTC), especializações (UFRB, IESFAC, aluna especial Mestrado ISC/UFBA 2024, pós ABA CBI Miami) e abordagem psicanalítica.
  - `src/content/paginas/atendimento.ts` e `src/content/paginas/home.ts`: públicos (adultos, adolescentes, infância/neurodivergência), duração (~50 min), presencial + online e emissão de recibo para reembolso.
- **Placeholders `[...]` ainda pendentes (5 ocorrências em `src/config/site.ts`)**:
  - `[ENDEREÇO]`, `[ENDEREÇO COMPLETO]`, `[BAIRRO]`, `[CEP]`, `[DIAS E HORÁRIOS]`.
- **Ativos ainda pendentes com a profissional**:
  - Fotos profissionais da psicóloga e fotos do consultório (`src/assets/imagens/`).
  - Vídeo de apresentação (`src/config/videos.ts`).
  - Link do Google Maps, estacionamento/acessibilidade e política detalhada de cancelamentos/faltas.
  - Artigos de blog (a profissional indicou interesse _"mais para frente"_ e compartilhou 1 link de publicação externa para referência).
- **Revisões editoriais `REVISAR-COM-PROFISSIONAL` (7 ocorrências)** e **marcadores `TODO(figma-*)` (23 ocorrências)**: mantidos até a validação final de produção (`PUBLIC_MODO_DEMO=false`).
