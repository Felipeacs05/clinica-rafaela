# Guia de Mídias (Fotos e Vídeos)

Diretrizes técnicas para substituir os placeholders atuais por fotos e vídeos reais mantendo o site rápido em redes móveis, compatível com LGPD e dentro dos limites do plano gratuito do **Cloudflare Pages**.

---

## 1. Fotos (armazenadas no repositório)

As fotos originais ficam em `src/assets/imagens/` e são registradas em `src/config/imagens.ts`. No build, o Astro (`astro:assets` com `sharp`) gera automaticamente versões otimizadas em **AVIF/WebP** com múltiplos tamanhos (`srcset`), carregamento `lazy` (e `eager` + `fetchpriority="high"` na imagem do hero).

### Especificações recomendadas por slot

| Slot (`src/config/imagens.ts`) | Uso no site                                                | Proporção           | Largura ideal (original) | Tamanho máximo do arquivo |
| ------------------------------ | ---------------------------------------------------------- | ------------------- | ------------------------ | ------------------------- |
| `hero`                         | Hero da página inicial (arco superior `180px`)             | `4:5` (vertical)    | `1200 × 1500 px`         | `≤ 2 MB`                  |
| `retrato`                      | Seção "Quem vai te escutar" (Home) e seção "Sobre"         | `4:5` (vertical)    | `1200 × 1500 px`         | `≤ 2 MB`                  |
| `sobre`                        | Poster do vídeo de apresentação em `/sobre`                | `16:9` (horizontal) | `1600 × 900 px`          | `≤ 2 MB`                  |
| `ambiente`                     | Artigo 1 ("O que esperar da primeira sessão?") e listagens | `16:10` ou `3:2`    | `1400 × 930 px`          | `≤ 2 MB`                  |
| `natureza`                     | Artigo 2 ("Ansiedade: quando buscar apoio?")               | `16:10` ou `3:2`    | `1400 × 930 px`          | `≤ 2 MB`                  |
| `pausa`                        | Artigo 3 ("Um espaço para a terapia, onde você estiver")   | `16:10` ou `3:2`    | `1400 × 930 px`          | `≤ 2 MB`                  |

### Boas práticas para fotos

- **Formatos de entrada**: JPG (qualidade 82–88%), PNG (apenas se precisar de transparência) ou WebP.
- **Tamanho do original**: máximo **2 MB** por arquivo para manter o repositório leve e o build rápido.
- **Enquadramento**: prefira fotos com iluminação natural quente (alinhadas à paleta bege/sálvia/terracota do protótipo). Use a propriedade `foco` em `src/config/imagens.ts` (`"topo"`, `"centro"`, etc.) para retratos.
- **Acessibilidade**: escreva `alt` descritivo e conciso para cada foto; nunca deixe `alt` genérico como `"foto"` ou `"imagem"`.
- **Ética profissional (CFP)**: use apenas fotos reais do consultório/profissional ou imagens abstratas/ambientais autorizadas; nunca use fotos de pacientes nem bancos de imagens sensacionalistas.

---

## 2. Vídeos (sempre fora do repositório)

> **Por que vídeos NÃO ficam no Git nem em `public/`?**
> O plano gratuito do Cloudflare Pages impõe o limite de **25 MiB por arquivo** e **20.000 arquivos por deploy**. Além disso, vídeos versionados no Git inflam o repositório rapidamente e não oferecem streaming adaptativo em redes móveis.

Todo vídeo é configurado apenas por referência em **`src/config/videos.ts`** e **só carrega após clique do visitante** (fachada estática + poster local = 0 bytes de vídeo e 0 cookies de terceiros no carregamento inicial).

### Comparativo de provedores suportados

| Provedor (`videos.ts`) | Quando escolher                                                                            | Custo                                      | Privacidade                                           |
| ---------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ | ----------------------------------------------------- |
| `"youtube"`            | Mais simples; usa automaticamente `https://www.youtube-nocookie.com/embed/{id}?rel=0`      | Gratuito                                   | Carrega apenas após clique; domínio sem cookies       |
| `"vimeo"`              | Player mais discreto; usa `https://player.vimeo.com/video/{id}?dnt=1`                      | Plano gratuito ou pago                     | Carrega apenas após clique; `dnt=1` ativo             |
| `"arquivo"`            | Controle total sem marca de terceiros (Cloudflare R2, Cloudflare Stream ou bucket público) | Cloudflare R2 tem camada gratuita generosa | 100% sob seu domínio; suporta legendas `.vtt` nativas |
| `"nenhum"`             | Modo demonstração atual (sem vídeo gravado ainda)                                          | Gratuito                                   | Abre o diálogo informativo `dialogo-video`            |

### Especificações recomendadas ao exportar o vídeo (`provedor: "arquivo"`)

- **Resolução**: `1280 × 720` (720p) ou `1920 × 1080` (1080p), proporção `16:9`.
- **Codec principal**: MP4 (`H.264 / AVC`, perfil `High`, `faststart` habilitado via `ffmpeg -movflags +faststart`) + áudio `AAC 128 kbps`.
- **Bitrate alvo**: `2 a 4 Mbps` (vídeo de 1–2 minutos fica entre `15` e `45 MB`, carregando rapidamente em 4G).
- **Legendas (acessibilidade WCAG)**: arquivo `.vtt` (WebVTT) em português do Brasil referenciado no campo `legenda` de `src/config/videos.ts`.
- **Poster**: frame nítido em `16:9` salvo como slot `sobre` em `src/assets/imagens/`.

---

## 3. Atualização da CSP em `public/_headers` ao ativar vídeo externo

O site aplica uma `Content-Security-Policy` estrita por padrão (`frame-src 'none'; media-src 'self'`). Ao ativar um vídeo real, libere **apenas** a origem escolhida em `public/_headers`:

- **YouTube (`youtube-nocookie`)**: trocar `frame-src 'none'` por `frame-src https://www.youtube-nocookie.com`
- **Vimeo**: trocar `frame-src 'none'` por `frame-src https://player.vimeo.com`
- **Cloudflare R2 / domínio próprio**: trocar `media-src 'self'` por `media-src 'self' https://midia.seudominio.com.br`

> Nunca use `*` nem adicione `unsafe-inline` à CSP.

---

## 4. Ícones

Todos os ícones da interface estão reunidos em um único sprite SVG inline em **`src/assets/icones/sprite.svg`** e renderizados pelo componente **`src/components/ui/Icone.astro`** (`aria-hidden="true"`). Nenhum pacote externo de ícones ou CDN é carregado no cliente.
