# Como Trocar Elementos da Marca e Conteúdo (Receitas Curtas)

Guias diretos de 1 minuto para trocar qualquer elemento visual ou estrutural sem refatorar componentes.

---

## 1. Trocar a Logomarca ou Submarca

1. Substitua os arquivos em `src/assets/marca/`:
   - `logo-principal-colorida.png` (ou `.svg`) — usada no cabeçalho e na OG image
   - `logo-principal-negativa.png` — usada no rodapé escuro
   - `logo-principal-mono.png` — versão monocromática
   - `submarca.png` — usada na tela "Em construção" e favicons
2. Se mudar a extensão (ex.: de `.png` para `.svg`), atualize o import correspondente em **`src/config/marca.ts`** e o caminho em **`src/config/site.ts`**.
3. Rode `node scripts/validar-margem-logo.mjs` para confirmar margem segura `≥ 2%` em todos os lados.

---

## 2. Trocar Cores da Marca

Edite apenas a seção `1. Camada de Marca` em **`src/styles/tokens.css`**:

```css
--marca-areia: #f2e2d2;
--marca-marrom: #906749;
--marca-terracota: #db8b72;
```

Todos os tons derivados (fundo claro, texto de alto contraste, hover, bordas e erros) são recalculados automaticamente via `color-mix()`. Atualize também `docs/identidade-visual/identidade.json` e rode `npm run test` para validar o contraste WCAG AA.

---

## 3. Trocar a Fonte

1. Instale o novo pacote self-hosted (`npm install @fontsource/<fonte>`).
2. Atualize os `@font-face` em **`src/styles/fontes.css`**, os `<link rel="preload">` em **`src/layouts/LayoutBase.astro`** e `--fonte-titulo` / `--fonte-texto` em **`src/styles/tokens.css`**.

---

## 4. Trocar Fotos

1. Coloque as fotos otimizadas (`≤ 2 MB`) em `src/assets/imagens/`.
2. Atualize os imports, `alt` e `focoObjeto` em **`src/config/imagens.ts`**.

---

## 5. Ligar ou Desligar o Pattern Decorativo

Em **`src/config/site.ts`**, altere uma única linha:

```ts
export const visual = esquemaVisual.parse({
  usarPattern: false, // true = ligado | false = desligado
});
```

---

## 6. Ligar ou Desligar a Marca d'Água em Fotos

Em **`src/config/imagens.ts`**, adicione `marcaDagua: true` no slot desejado (padrão: `false`).

---

## 7. Ativar uma Página "Em Construção"

Siga o procedimento passo a passo em [PUBLICACAO-DE-PAGINAS.md](PUBLICACAO-DE-PAGINAS.md).
