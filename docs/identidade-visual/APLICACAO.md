# Aplicação da Identidade Visual no Site

Registro exato de onde cada elemento da marca **Espaço Terapêutico Entrelinhas** é aplicado na interface.

## 1. Logomarca (`src/components/marca/Logo.astro`)

| Variante    | Arquivo (`src/assets/marca/`) | Onde é aplicada                                                                                                    | Altura configurada (`tokens.css`)                                        |
| ----------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `principal` | `logo-principal-colorida.png` | Cabeçalho global (`Cabecalho.astro`) e `public/og-image.png`                                                       | `44px` (`≤374px`) / `48px` (mobile) / `60px` (tablet) / `68px` (desktop) |
| `negativa`  | `logo-principal-negativa.png` | Rodapé global (`Rodape.astro`, sobre fundo `--marca-marrom`)                                                       | `68px` (`--logo-altura-footer`)                                          |
| `mono`      | `logo-principal-mono.png`     | Disponível para impressão / variantes monocromáticas                                                               | Configurável via prop `tamanho`                                          |
| `submarca`  | `submarca.png`                | Tela "Em construção" (`EmConstrucao.astro`), `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | `96px` (`tamanho="destaque"`)                                            |

## 2. Pattern Decorativo (`src/components/marca/Pattern.astro`)

Controlado globalmente pela flag `visual.usarPattern` em `src/config/site.ts` (padrão: `true`):

- **Faixa de Convite (`SecaoConvite.astro`)**: variante `suave`, opacidade `10%`, `aria-hidden="true"`, `pointer-events: none`.
- **Rodapé (`Rodape.astro`)**: variante `sobre-escuro`, opacidade `7%`, `aria-hidden="true"`, `pointer-events: none`.
- **Tela "Em construção" (`EmConstrucao.astro`)**: variante `suave`, opacidade `10%`, ao fundo da seção.

## 3. Marca d'água (`src/components/marca/MarcaDagua.astro`)

- Integrada ao componente `ImagemResponsiva.astro` e controlada individualmente por slot em `src/config/imagens.ts` via `marcaDagua: true | false`.
- **Estado padrão**: `false` (desligada), conforme o protótipo do Figma.
