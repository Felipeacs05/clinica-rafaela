# Como Editar o Site (Receitas Passo a Passo)

Este guia foi pensado tanto para pessoas quanto para agentes de IA realizarem alterações rotineiras **sem refatorar componentes**. Após qualquer edição, rode `npm run check` para validar estilos, tipos, testes e acessibilidade.

---

## 1. Alterar nome, CRP, endereço, telefone, e-mail ou horários

Edite **`src/config/site.ts`** (objeto `clinica`):

```ts
export const clinica = {
  nome: "Rafaela Amorim",
  profissional: "Psicóloga Rafaela Amorim",
  assinatura: "PSICOLOGIA • BAHIA",
  crp: "CRP 03/00000", // substitua "CRP [Nº]"
  cidade: "Feira de Santana",
  estado: "BA",
  estadoExtenso: "Bahia",
  enderecoCurto: "Rua Exemplo, 123",
  enderecoCompleto: "Rua Exemplo, 123 — Sala 405",
  bairro: "Centro",
  cep: "44000-000",
  horariosAtendimento: "Segunda a sexta, 8h às 19h",
  whatsappExibicao: "(75) 99999-9999",
  whatsappNumero: "5575999999999", // apenas dígitos com DDI 55
  email: "contato@seudominio.com.br",
  // ...
};
```

> **Dica:** todos os textos do site que mencionam `{nome}`, `{crp}`, `{enderecoCurto}`, `{bairro}`, `{horariosAtendimento}`, `{whatsappExibicao}` ou `{email}` são interpolados automaticamente a partir desse único arquivo.

---

## 2. Alterar cores, fontes, tamanhos, espaçamentos ou raios

Edite apenas **`src/styles/tokens.css`**.

- **Cores da marca:** altere as primitivas na seção `1. Primitivas de cor` ou ajuste os aliases na seção `2. Aliases semânticos` (ex.: `--acao-fundo`, `--superficie-pagina`, `--superficie-rodape`, `--texto-principal`).
- **Fontes:** altere `--fonte-titulo` e `--fonte-texto` (se trocar de família, instale o pacote `@fontsource-variable/*` correspondente e atualize `src/styles/fontes.css` e os `<link rel="preload">` em `src/layouts/LayoutBase.astro`).
- **Espaçamentos e raios:** ajuste as variáveis `--espaco-*`, `--raio-*` e `--arco-*`.

> **Regra:** nunca escreva códigos `#hex` fora de `src/styles/tokens.css`. O script `npm run lint:hex` e o Stylelint bloqueiam automaticamente qualquer cor hexadecimal fora desse arquivo.

---

## 3. Substituir os placeholders por fotos reais

1. Coloque as fotos otimizadas (`.jpg`, `.png` ou `.webp`, até **2 MB** cada) em **`src/assets/imagens/`**.
2. Edite **`src/config/imagens.ts`**:
   - Troque os `import` dos arquivos `.svg` pelos novos arquivos de foto.
   - Preencha um texto `alt` descritivo e acolhedor para cada foto (importante para leitores de tela).
   - Ajuste o campo `foco` (`"centro"`, `"topo"`, `"baixo"`, `"esquerda"`, `"direita"`) caso o recorte precise priorizar o rosto ou um detalhe.
   - Remova o comentário `// TODO(figma-IMAGENS-REAIS): ...`.

Consulte [MIDIAS.md](MIDIAS.md) para dimensões e proporções recomendadas de cada slot.

---

## 4. Configurar o vídeo real da página Sobre

Os vídeos **não** devem ser salvos dentro do repositório (o Cloudflare Pages limita arquivos individuais a 25 MiB). Hospede o vídeo no YouTube, Vimeo, Cloudflare R2 ou Cloudflare Stream e configure **`src/config/videos.ts`**:

### Opção A — YouTube (modo privacidade `youtube-nocookie.com`)

```ts
export const videoApresentacao = {
  provedor: "youtube",
  id: "SEU_ID_DO_YOUTUBE", // ex.: dQw4w9WgXcQ
  url: "",
  titulo: "Vídeo de apresentação da psicóloga Rafaela Amorim",
  posterSlot: "sobre",
  legenda: "",
  observacaoIndisponivel: "Apresentação em vídeo indisponível no momento.",
};
```

Em **`public/_headers`**, adicione `https://www.youtube-nocookie.com` à diretiva `frame-src` da `Content-Security-Policy`.

### Opção B — Vimeo (com `dnt=1`)

```ts
export const videoApresentacao = {
  provedor: "vimeo",
  id: "123456789",
  url: "",
  titulo: "Vídeo de apresentação da psicóloga Rafaela Amorim",
  posterSlot: "sobre",
  legenda: "",
  observacaoIndisponivel: "Apresentação em vídeo indisponível no momento.",
};
```

Em **`public/_headers`**, adicione `https://player.vimeo.com` em `frame-src`.

### Opção C — Arquivo MP4/WebM em Cloudflare R2 ou CDN próprio

```ts
export const videoApresentacao = {
  provedor: "arquivo",
  id: "",
  url: "https://midia.seudominio.com.br/apresentacao.mp4",
  titulo: "Vídeo de apresentação da psicóloga Rafaela Amorim",
  posterSlot: "sobre",
  legenda: "https://midia.seudominio.com.br/apresentacao-pt-br.vtt",
  observacaoIndisponivel: "Apresentação em vídeo indisponível no momento.",
};
```

Em **`public/_headers`**, adicione o domínio de mídia em `media-src`.

> **Privacidade garantida:** em todas as opções, o iframe ou `<video>` só é inserido no DOM **após o clique do visitante** no botão "Assistir vídeo de apresentação". Remova o comentário `// TODO(figma-VIDEO-REAL): ...` ao concluir.

---

## 5. Editar textos das páginas e diálogos

Cada página tem seu próprio arquivo tipado em **`src/content/paginas/`**:

- `home.ts` — Página inicial (`/`)
- `sobre.ts` — Sobre (`/sobre`) — inclui `[APRESENTAÇÃO DA TRAJETÓRIA PROFISSIONAL]`, `[INSTITUIÇÃO]`, `[FORMAÇÃO COMPLEMENTAR OU ESPECIALIZAÇÃO]` e `[ABORDAGEM]`
- `atendimento.ts` — Atendimento (`/atendimento`)
- `blog.ts` — Listagem do Blog e caixa "Cuidado editorial" (`/blog`)
- `contato.ts` — Contato (`/contato`)
- `agendamento.ts` — Agendamento (`/agendamento`)
- `confirmacao.ts` — Confirmação (`/confirmacao`)
- `dialogos.ts` — Os 4 diálogos globais (Privacidade, Vídeo, WhatsApp, Como chegar)
- `global.ts` — Rodapé, aviso de emergência (SAMU 192 / CVV 188), faixa de convite, aviso de cookies e acessibilidade

> **Atenção ética (CFP):** evite promessas de resultado/cura, comparativos, preços promocionais ou depoimentos de pacientes.

---

## 6. Adicionar ou editar um artigo do blog

Os artigos ficam em **`src/content/blog/*.md`** com frontmatter validado por Zod (`src/content.config.ts`):

```markdown
---
titulo: "Título do novo artigo"
categoria: "EMOÇÕES"
tempoLeitura: "4 MIN"
resumo: "Resumo curto exibido nos cartões da Home e do Blog."
imagemSlot: "pausa" # opções: "ambiente" | "natureza" | "pausa" | "blog"
dataPublicacao: 2026-12-10
ordem: 4
destaqueHome: false # marque true nos 3 artigos exibidos na Home
rascunho: false
lembrete: "Frase acolhedora exibida na caixa de lembrete ao final do artigo."
---

Parágrafo de abertura do artigo.

## Primeiro subtítulo

Texto do desenvolvimento...
```

O nome do arquivo (sem `.md`) vira automaticamente o slug da URL (`/blog/nome-do-arquivo`).

---

## 7. Atualizar o calendário e horários disponíveis

Edite **`src/config/disponibilidade.ts`**:

- Altere `mesRotulo` (ex.: `"Julho de 2026"`), `ano` e `mes` (`1` a `12`).
- Preencha `diasDisponiveis` com os números dos dias do mês que possuem horários abertos.
- Defina `horariosPorDia` (mapa de dia → lista de horários, ex.: `{ 18: ["09h00", "15h30"] }`) e `horariosPadrao`.
- Ajuste `diaPadrao` e `horarioPadrao` para o estado inicial pré-selecionado, se desejar.

---

## 8. Alterar itens de menu

Edite **`src/config/navegacao.ts`**:

- `principal` — links do cabeçalho desktop (e fallback `<noscript>`).
- `ctaCabecalho` — botão de destaque à direita do cabeçalho.
- `mobile` — lista de itens do menu mobile (`MenuMobile.astro`).
- `rodape` — links adicionais do rodapé.

---

## 9. Sair do modo demonstração e publicar em produção

Quando todos os dados reais, fotos, vídeo e revisões de texto estiverem prontos:

1. Rode `npm run pendencias` e resolva **todos** os itens listados (`PLACEHOLDER`, `TODO_FIGMA` e `REVISAR`).
2. Verifique `src/config/site.ts`: confirme `clinica.whatsappNumero` (com DDI `55`), `clinica.email`, `clinica.crp` e endereço.
3. No ambiente de build (ou Cloudflare Pages → _Settings → Environment Variables_), configure:
   - `PUBLIC_MODO_DEMO=false`
   - `PUBLIC_SITE_URL=https://seudominio.com.br`
4. Teste localmente o build em modo produção:

```powershell
$env:PUBLIC_MODO_DEMO = "false"
$env:PUBLIC_SITE_URL = "https://seudominio.com.br"
npm run build
```

Se ainda existir qualquer placeholder ou pendência em `src/`, o script `verificar-pendencias.mjs --modo-build` encerrará com erro indicando arquivo e linha exatos.

---

## 10. Checklist antes de publicar em produção

- [ ] `npm run pendencias` retorna **0 pendências** em `src/`
- [ ] Fotos reais substituíram todos os SVGs placeholder em `src/assets/imagens/`
- [ ] Vídeo real configurado em `src/config/videos.ts` (e `frame-src`/`media-src` atualizado em `public/_headers`)
- [ ] Textos dos diálogos (especialmente **Privacidade e proteção de dados**) revisados e aprovados pela profissional
- [ ] Respostas do FAQ (`home.ts`) e artigos 2 e 3 (`blog/*.md`) revisados pela profissional (`rascunho: false`)
- [ ] `PUBLIC_MODO_DEMO=false` e `PUBLIC_SITE_URL` configurados no Cloudflare Pages
- [ ] `npm run check` e `npm run test:html` passam 100% verdes
- [ ] Verificação manual do link de WhatsApp e do fluxo de agendamento no celular
