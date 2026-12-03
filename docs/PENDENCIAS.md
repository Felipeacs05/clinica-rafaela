# Pendências para Validação com a Profissional

> Lista viva de pendências do protótipo (`P1..P11`, `D1..D5`) e ativos aguardando fornecimento pela profissional.

| ID | Descrição | Decisão padrão aplicada | Onde editar |
|---|---|---|---|
| **P1** | Texto completo dos 4 diálogos ("Sua privacidade importa", "Conheça um pouco deste espaço", "Vamos conversar?", "Como chegar") | Mantido início literal do Figma + complemento neutro marcado `REVISAR-COM-PROFISSIONAL` | `src/content/paginas/dialogos.ts` |
| **P2** | Rótulos dos 7 botões do menu mobile e do botão de fechar dos diálogos | 7 itens em `navegacao.ts` + botão `"Fechar"` | `src/config/navegacao.ts`, `src/content/paginas/dialogos.ts` |
| **P3** | Corpo completo dos artigos "Ansiedade: quando buscar apoio?" e "Um espaço para a terapia, onde você estiver" | Rascunhos sóbrios na mesma estrutura (abertura + 4 seções + lembrete), `rascunho: true` | `src/content/blog/*.md` |
| **P4** | Respostas das 4 perguntas frequentes da Home | Respostas construídas com frases já presentes no protótipo (e 1ª resposta validada no screenshot `165317.png`) | `src/content/paginas/home.ts` |
| **P5** | Ícone do cartão "Vida e carreira" (`3:173`) | Screenshot `165247.png` mostra maleta (`briefcase`); sprite contém `briefcase` e `compass`, slot trocável | `src/content/paginas/home.ts` |
| **P6** | Estados de hover, focus-visible, active, disabled e erro | Tokens discretos em `tokens.css` (foco 2px verde-escuro, erro `#9a3b2e`) | `src/styles/tokens.css` |
| **P7** | Horários do dia 18 e nota da modalidade Online | `09h00` e `15h30`; `"Por videochamada, com privacidade e sigilo."` | `src/config/disponibilidade.ts` |
| **P8** | Layout intermediário de tablet (`768–1023px`) | Matriz responsiva da seção 6 da especificação | CSS dos componentes/páginas |
| **P9** | Divergência de imagens entre Home/Blog e largura da imagem em Relacionados | Uma imagem por artigo; imagem preenche 100% do cartão | `src/content/blog/*.md` |
| **P10** | Metas SEO (`title` e `description`) | Gerados no padrão `{H1} — {clinica.nome}` | `src/content/paginas/*.ts` |
| **P11** | Tamanhos tipográficos e raios no mobile | Escala fluida `clamp()` a validar em 390px | `src/styles/tokens.css` |
| **IMAGENS-REAIS** | `design-reference/imagens/` ausente; faltam fotos reais autorizadas | Placeholders SVG sóbrios na paleta do Figma (`ambiente`, `natureza`, `pausa`, `retrato`) | `src/assets/imagens/` + `src/config/imagens.ts` |
| **ICONES-FIGMA** | `design-reference/icons/` ausente | Sprite SVG local com traços equivalentes ao Lucide | `src/assets/icones/sprite.svg` |
| **VIDEO-REAL** | Vídeo de apresentação da página Sobre | `provedor: "nenhum"` (abre `dialogo-video` e exibe nota) | `src/config/videos.ts` |
| **DADOS-CLINICA** | CRP, endereço completo, bairro, CEP, horários, WhatsApp real, e-mail, trajetória, instituição, abordagem | Placeholders `[...]` em `site.ts` e `sobre.ts` | `src/config/site.ts`, `src/content/paginas/sobre.ts` |
