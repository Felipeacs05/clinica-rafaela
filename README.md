# Site — Psicóloga Rafaela Amorim

Site institucional 100% estático da clínica de psicologia em Feira de Santana–BA, construído com **Astro 7**, **TypeScript estrito**, **CSS puro com design tokens** e **JavaScript vanilla sob demanda**, preparado para hospedagem no plano gratuito do **Cloudflare Pages**.

> **Estado atual:** **Modo demonstração** (`PUBLIC_MODO_DEMO=true` por padrão). O site publica `noindex, nofollow`, exibe placeholders `[...]` para dados ainda não confirmados e simula o envio do agendamento localmente (zero dados saem do navegador). Para publicar em produção, consulte [docs/COMO-EDITAR.md](docs/COMO-EDITAR.md) e [docs/DEPLOY-CLOUDFLARE.md](docs/DEPLOY-CLOUDFLARE.md).

---

## Requisitos

- **Node.js** `24.13.0` (ver `.nvmrc`)
- **npm** `>= 11`

## Início rápido

```bash
npm install
npm run dev
```

O servidor local sobe em `http://localhost:4321` (galeria de componentes de desenvolvimento disponível apenas em dev em `/__componentes`).

## Três alavancas de edição (sem mexer em componentes)

| Quero alterar…                                  | Edito apenas…                                   |
| ----------------------------------------------- | ----------------------------------------------- |
| Nome, CRP, endereço, WhatsApp, e-mail, horários | `src/config/site.ts`                            |
| Cores, fontes, tamanhos, espaçamentos e raios   | `src/styles/tokens.css`                         |
| Textos de páginas e diálogos                    | `src/content/paginas/*.ts`                      |
| Artigos do blog                                 | `src/content/blog/*.md`                         |
| Fotos                                           | `src/assets/imagens/` + `src/config/imagens.ts` |
| Vídeo de apresentação                           | `src/config/videos.ts`                          |
| Calendário e horários disponíveis               | `src/config/disponibilidade.ts`                 |
| Itens de menu                                   | `src/config/navegacao.ts`                       |

## Scripts principais

- `npm run dev` — servidor de desenvolvimento local
- `npm run build` — valida pendências (em produção) e gera o site estático em `dist/`
- `npm run preview` — pré-visualiza o build gerado em `dist/`
- `npm run format` — formata o projeto com Prettier
- `npm run lint` — ESLint (`jsx-a11y`) + Stylelint + checagem de cores hex fora de `tokens.css`
- `npm run typecheck` — verificação de tipos (`astro check` + `tsc --noEmit`)
- `npm run test` — testes unitários (Vitest)
- `npm run test:e2e` — testes de aceitação E2E e fidelidade (`F01`–`F30`, Playwright)
- `npm run test:a11y` — auditoria de acessibilidade (`@axe-core/playwright`, WCAG 2.2 AA)
- `npm run test:html` — validação de HTML gerado em `dist/` (`html-validate`)
- `npm run lhci` — auditoria Lighthouse CI nas 6 rotas principais
- `npm run pendencias` — lista `TODO(figma-*)`, `REVISAR-COM-PROFISSIONAL` e placeholders `[...]`
- `npm run paginas:status` — exibe a tabela página × rota × status × branch (`src/config/paginas.ts`)
- `npm run check` — executa toda a esteira (`lint`, `typecheck`, `test`, `build`, `test:e2e`, `test:a11y`)

## Documentação completa

- [Publicação progressiva de páginas (Runbook)](docs/PUBLICACAO-DE-PAGINAS.md)
- [Como trocar logo, cores, fontes e flags](docs/COMO-TROCAR.md)
- [Identidade visual (Inventário, Tokens e Divergências)](docs/identidade-visual/INVENTARIO.md)
- [Arquitetura do projeto](docs/ARQUITETURA.md)
- [Como editar (receitas passo a passo)](docs/COMO-EDITAR.md)
- [Mídias (fotos, vídeos e CSP)](docs/MIDIAS.md)
- [Deploy no Cloudflare Pages](docs/DEPLOY-CLOUDFLARE.md)
- [Testes e qualidade (`F01`–`F30`)](docs/TESTES.md)
- [Decisões técnicas (ADRs)](docs/DECISOES.md)
- [Contribuindo (Git e padrões)](docs/CONTRIBUINDO.md)
- [Mapa de fidelidade ao Figma](docs/FIDELIDADE-FIGMA.md)
- [Pendências com a profissional](docs/PENDENCIAS.md)
