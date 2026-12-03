# Arquitetura do Projeto

> Documento em evolução contínua — atualizado a cada marco relevante.

## Visão Geral

Site 100% estático em **Astro** (`output: "static"`), com **TypeScript estrito**, **CSS puro com `@layer` e tokens**, e **JavaScript vanilla** sob demanda (*progressive enhancement*), hospedado no plano gratuito do **Cloudflare Pages**.

## As Três Alavancas de Edição

1. **Configuração (`src/config/`)**: dados da clínica, slots de imagem, vídeo, disponibilidade, navegação.
2. **Design Tokens (`src/styles/tokens.css`)**: cores primitivas, aliases semânticos, tipografia fluida, espaçamentos, raios e estados.
3. **Conteúdo (`src/content/`)**: textos de páginas (`paginas/*.ts`) e coleção do blog (`blog/*.md`).
