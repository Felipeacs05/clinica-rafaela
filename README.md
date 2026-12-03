# Site — Psicóloga Rafaela Amorim

Site institucional 100% estático da clínica de psicologia em Feira de Santana–BA, construído com **Astro**, **TypeScript estrito** e **CSS puro com tokens**, preparado para hospedagem no plano gratuito do **Cloudflare Pages**.

## Requisitos

- Node.js `24.13.0` (ver `.nvmrc`)
- npm `>= 11`

## Início rápido

```bash
npm install
npm run dev
```

## Scripts principais

- `npm run dev` — servidor de desenvolvimento local
- `npm run build` — valida pendências (em produção) e gera o site estático em `dist/`
- `npm run preview` — pré-visualiza o build gerado em `dist/`
- `npm run lint` — ESLint + Stylelint + verificação de cores hex fora de `tokens.css`
- `npm run typecheck` — verificação de tipos Astro/TypeScript
- `npm run test` — testes unitários (Vitest)
- `npm run test:e2e` — testes de aceitação E2E (Playwright em desktop, tablet e mobile)
- `npm run test:a11y` — auditoria de acessibilidade (`@axe-core/playwright`)
- `npm run pendencias` — lista `TODO(figma-*)`, `REVISAR-COM-PROFISSIONAL` e placeholders `[...]`
- `npm run check` — executa toda a esteira de validação

## Documentação

- [Arquitetura](docs/ARQUITETURA.md)
- [Como editar (receitas)](docs/COMO-EDITAR.md)
- [Mídias (fotos e vídeos)](docs/MIDIAS.md)
- [Deploy no Cloudflare Pages](docs/DEPLOY-CLOUDFLARE.md)
- [Testes e qualidade](docs/TESTES.md)
- [Decisões técnicas (ADRs)](docs/DECISOES.md)
- [Contribuindo (Git e padrões)](docs/CONTRIBUINDO.md)
- [Mapa de fidelidade ao Figma](docs/FIDELIDADE-FIGMA.md)
- [Pendências com a profissional](docs/PENDENCIAS.md)
