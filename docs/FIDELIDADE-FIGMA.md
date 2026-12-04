# Mapa de Fidelidade ao Figma

Rastreabilidade entre o protótipo descrito em `design-reference/ESPECIFICACAO-FIGMA.md` (e capturas em `design-reference/screenshots/`) e a implementação no código.

---

## 1. Cobertura por Página, Seção e Componente

| Página / Módulo                                                                  | Node ID Figma                               | Arquivos principais                                                                                             | Status    | Observações / Decisões aplicadas                                                                                            |
| -------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Design Tokens e Base**                                                         | Primitivas + Tipografia                     | `src/styles/tokens.css`, `fontes.css`, `base.css`, `utilitarios.css`                                            | Concluído | `Fraunces` com `SOFT 0, WONK 1` self-hosted (`ADR-005`), `P6` e `P11` aplicados                                             |
| **Layout Global (Cabeçalho, Menu Mobile, Rodapé, Convite, Cookies, 4 Diálogos)** | `4:397`, `4:403`, `4:409`, `4:415`, `4:421` | `src/layouts/LayoutBase.astro`, `src/components/layout/*`, `src/content/paginas/{global,dialogos}.ts`           | Concluído | `P1` e `P2` aplicados; marca ajustada a WCAG 2.5.3; fallback `<noscript>` incluído                                          |
| **Home (S1 Hero → S8 FAQ)**                                                      | `3:2` (desktop), `3:13` (mobile)            | `src/pages/index.astro`, `src/content/paginas/home.ts`                                                          | Concluído | `D1`, `D2`, `D5`, `P4`, `P5` aplicados; `165247.png` confirmou ícone `briefcase`; `165317.png` confirmou 1ª resposta do FAQ |
| **Sobre (S1 Hero → S5 Trajetória/Vídeo)**                                        | `3:24` (desktop), `3:32` (mobile)           | `src/pages/sobre.astro`, `VideoApresentacao.astro`, `src/content/paginas/sobre.ts`                              | Concluído | Painel `#f1e0d5`, retrato arco `140px`, vídeo sob demanda (`VIDEO-REAL`)                                                    |
| **Atendimento (S1 → S5)**                                                        | `3:40` (desktop), `3:48` (mobile)           | `src/pages/atendimento.astro`, `src/content/paginas/atendimento.ts`                                             | Concluído | Grade 2×2 de modalidades, etapas `01–03`, seção de cuidados e convite                                                       |
| **Blog (S1 → S3)**                                                               | `3:68` (desktop), `3:74` (mobile)           | `src/pages/blog/index.astro`, `src/content/paginas/blog.ts`                                                     | Concluído | 3 cartões ordenados com altura de mídia uniforme + caixa "Cuidado editorial" (`P9`)                                         |
| **Artigo do Blog (S1 → S4)**                                                     | `3:80`/`3:87`, `4:2673`, `4:2815`           | `src/pages/blog/[slug].astro`, `src/content/blog/*.md`                                                          | Concluído | Artigo 1 literal; artigos 2 e 3 rascunho sóbrio (`P3`); imagem relacionada 100% (`D4`)                                      |
| **Contato (S1 → S4 + WhatsApp Flutuante)**                                       | `3:94` (desktop), `3:101` (mobile)          | `src/pages/contato.astro`, `MapaIlustrativo.astro`, `WhatsAppFlutuante.astro`, `src/content/paginas/contato.ts` | Concluído | Mapa ilustrativo de 20 quadras por dados, diálogo "Como chegar", 3 canais e flutuante exclusivo em `/contato`               |
| **Agendamento (S1 → S3)**                                                        | `3:56` (desktop), `3:62` (mobile)           | `src/pages/agendamento.astro`, `src/components/agendamento/*`, `src/scripts/agendamento.ts`                     | Concluído | Calendário Junho/2026 por dados (`D3`, `P7`), máscara telefone BR, validação acessível, adaptadores demo/WhatsApp           |
| **Confirmação (S1 → S2)**                                                        | `3:108` (desktop), `3:113` (mobile)         | `src/pages/confirmacao.astro`, `src/content/paginas/confirmacao.ts`                                             | Concluído | Sempre `noindex`, sem faixa de Convite, caixa "Simulação concluída" e 3 próximos passos                                     |
| **Página 404 e SEO/Segurança**                                                   | — (boas práticas)                           | `src/pages/404.astro`, `src/pages/robots.txt.ts`, `public/_headers`                                             | Concluído | Página amigável na mesma identidade visual, `robots.txt` dinâmico e CSP estrita (`ADR-006`)                                 |

---

## 2. Desvios Conscientes e Justificados

Todos os desvios abaixo foram adotados exclusivamente por acessibilidade, privacidade, responsividade extrema ou ausência de ativos na pasta de referência:

1. **Link da marca no cabeçalho (WCAG 2.5.3)**: removido `aria-label` que substituía o texto visível `"Rafaela Amorim"` pelo nome acessível diferente, evitando violação `label-content-name-mismatch` no `axe`.
2. **Cabeçalho em larguras ultra-estreitas (`320px`–`390px`)**: `marca-nome` usa escala fluida no mobile (`16px`–`20px`) e volta exatamente para `25px` a partir de `768px`, garantindo zero rolagem horizontal de `320px` a `1920px` mantendo alvos `≥ 44px`.
3. **Ativos ausentes em `design-reference/`**: as pastas `design-reference/icons/` e `design-reference/imagens/` não estavam presentes. Foram criados sprite SVG local (`src/assets/icones/sprite.svg`) e 4 placeholders SVG na paleta exata do Figma (`src/assets/imagens/`), ambos registrados em [PENDENCIAS.md](PENDENCIAS.md).
4. **Calendário semântico**: usado `role="group"` com botões reais (`disabled aria-disabled="true"` para dias indisponíveis) em vez de `role="grid"` incompleto, garantindo navegação assistiva correta.
5. **CSP estrita sem `unsafe-inline`**: estilos e scripts emitidos como arquivos externos em `/_astro/*` (`ADR-006`).

---

## 3. Inspeção Visual Automatizada

O comando `node scripts/comparar-fidelidade.mjs` gera 24 screenshots completos em `relatorios/fidelidade/` (todas as 8 rotas em `1440px`, `820px` e `390px`) para comparação visual direta lado a lado com `design-reference/screenshots/`. A verificação textual exata de todas as strings obrigatórias é automatizada por `tests/fidelidade/F22-fidelidade-conteudo.spec.ts`.
