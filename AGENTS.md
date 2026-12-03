# Regras para Agentes e Pessoas — Clínica Rafaela Amorim

1. **Fontes de verdade (ordem de precedência)**: `design-reference/ESPECIFICACAO-FIGMA.md` → `design-reference/screenshots/` → `docs/DECISOES.md`.
2. **Fidelidade textual e ética**: nunca reescreva textos literais da especificação nem invente depoimentos, selos, preços promocionais ou promessas de resultado clínico (regras do CFP).
3. **Três alavancas de edição** (nunca hard-code em componentes):
   - Dados/contatos/modo: `src/config/site.ts`, `imagens.ts`, `videos.ts`, `disponibilidade.ts`, `navegacao.ts`.
   - Visual (cores, fontes, tamanhos, espaços): `src/styles/tokens.css` (nenhum hex fora deste arquivo).
   - Textos e artigos: `src/content/paginas/*.ts` e `src/content/blog/*.md`.
4. **Privacidade (LGPD)**: zero fontes/CDNs externos, zero iframes/vídeos carregando antes de clique, zero envio de dados em modo demonstração.
5. **Idioma**: código (identificadores sem acento), comentários, commits, testes e docs em português do Brasil.
6. **Git**: branches por escopo/página a partir de `main`, commits graduais (Conventional Commits em pt-BR), merge `--no-ff`, proibido `--no-verify` e `--force`.
7. **Qualidade**: antes de mergear, rodar `npm run check` (lint, hex, tipos, unit, build, E2E em 3 viewports, axe).
8. **Documentação**: leia `docs/ARQUITETURA.md`, `docs/COMO-EDITAR.md`, `docs/CONTRIBUINDO.md`, `docs/FIDELIDADE-FIGMA.md` e `docs/PENDENCIAS.md`.
