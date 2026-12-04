# Mapa de Fidelidade ao Figma

| Página / Seção    | Node ID Figma                               | Arquivo / Componente                                      | Status    | Observações / Desvios                                          |
| ----------------- | ------------------------------------------- | --------------------------------------------------------- | --------- | -------------------------------------------------------------- |
| Estrutura inicial | —                                           | Fundação do repositório                                   | Concluído | Esqueleto inicial                                              |
| Layout global     | `4:397`, `4:403`, `4:409`, `4:415`, `4:421` | `src/layouts/LayoutBase.astro`, `src/components/layout/*` | Concluído | P1/P2 aplicados; link da marca conforme WCAG 2.5.3             |
| Home (S1–S8)      | `3:2` (desktop), `3:13` (mobile)            | `src/pages/index.astro`, `src/content/paginas/home.ts`    | Concluído | D1/D2/D5 e P4/P5 aplicados; placeholders SVG (`IMAGENS-REAIS`) |

| Sobre (S1–S5) | `3:24` (desktop), `3:32` (mobile) | `src/pages/sobre.astro`, `VideoApresentacao.astro` | Concluído | Painel `#f1e0d5`, arco `140px`, vídeo sob demanda (`VIDEO-REAL`) |
| Atendimento (S1–S5) | `3:40` (desktop), `3:48` (mobile) | `src/pages/atendimento.astro`, `src/content/paginas/atendimento.ts` | Concluído | Grade 2×2 de modalidades + etapas 01–03 + cuidados |
| Blog (S1–S3) | `3:68` (desktop), `3:74` (mobile) | `src/pages/blog/index.astro`, `src/content/paginas/blog.ts` | Concluído | 3 cartões ordenados + caixa Cuidado editorial (P9 aplicado) |
| Artigo (S1–S4) | `3:80`/`3:87`, `4:2673`, `4:2815` | `src/pages/blog/[slug].astro`, `src/content/blog/*.md` | Concluído | Artigo 1 literal; artigos 2 e 3 rascunho (`P3`); imagem relacionada 100% (`D4`) |
| Contato (S1–S4) | `3:94` (desktop), `3:101` (mobile) | `src/pages/contato.astro`, `MapaIlustrativo.astro` | Concluído | Mapa ilustrativo de 20 quadras por dados + 3 canais + WhatsApp flutuante |
| Agendamento (S1–S3) | `3:56` (desktop), `3:62` (mobile) | `src/pages/agendamento.astro`, `src/components/agendamento/*` | Concluído | Calendário Junho/2026 por dados (`D3`, `P7`), máscara BR, adaptadores demo/WhatsApp |
| Confirmação (S1–S2) | `3:108` (desktop), `3:113` (mobile) | `src/pages/confirmacao.astro`, `src/content/paginas/confirmacao.ts` | Concluído | Sempre `noindex`, sem Convite, caixa Simulação concluída + 3 próximos passos |
