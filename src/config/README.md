# `src/config/`

Primeira alavanca de edição do site, toda validada por schemas Zod (`esquemas.ts`):

- `site.ts` — dados da clínica (`Espaço Terapêutico Entrelinhas`, `CRP 03/8012`, `@entrelinhasespaco`), modo demonstração, rotas, flags visuais (`visual.usarPattern`) e SEO base.
- `marca.ts` — imports otimizados dos assets de `src/assets/marca/`.
- `paginas.ts` — controle de páginas `"ativa"` × `"em-construcao"`.
- `navegacao.ts` — itens do cabeçalho desktop e menu mobile.
- `imagens.ts`, `videos.ts`, `disponibilidade.ts` — slots de mídia e agenda.
