# `src/styles/`

Segunda alavanca de edição do site (CSS puro em `@layer` sem frameworks):

- `tokens.css` — única fonte de cores hexadecimais (camada da marca → derivações `color-mix()` → aliases semânticos), tipografia `Poppins`, espaçamentos e raios.
- `fontes.css` — `@font-face` self-hosted de `Poppins` (subsets `latin` e `latin-ext`, `font-display: swap`).
- `base.css` e `utilitarios.css` — reset acessível, foco visível, `prefers-reduced-motion` e classes utilitárias de layout.
