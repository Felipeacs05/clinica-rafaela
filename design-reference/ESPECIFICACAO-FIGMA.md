# ESPECIFICAÇÃO DO PROTÓTIPO FIGMA — Site de Clínica de Psicologia

> **Fonte da verdade visual e textual do projeto.**
> Este arquivo deve ser copiado para `design-reference/ESPECIFICACAO-FIGMA.md` no repositório.
> Extraído do Figma em 03/12/2026 (arquivo "Rafaela Protótipo", chave `mTN94UaBNiZ9U3e3FhRXye`, página "Page 1").

---

## 0. Como ler este documento

- Texto entre aspas ou em tabela = **literal**, deve aparecer exatamente assim (mesma pontuação, mesmos espaços, mesma caixa).
- `[COLCHETES]` = **placeholder editável**. Permanece literal no site enquanto o valor real não existir, mas **vem sempre de `src/config/site.ts` ou de `src/content/`**, nunca digitado direto no HTML.
- `(inferido)` = não está desenhado no Figma; é a decisão padrão e **deve ficar fácil de trocar**.
- `(estimado)` = medido indiretamente pelas alturas dos quadros; **comparar com os screenshots** em `design-reference/screenshots/`.
- Valores em px são os do quadro desktop 1440 ou mobile 390, salvo indicação.

### 0.1 Quadros do Figma (node IDs)

| Página | Desktop 1440 | Mobile 390 |
|---|---|---|
| Home | `3:2` | `3:13` |
| Sobre | `3:24` | `3:32` |
| Atendimento | `3:40` | `3:48` |
| Agendamento | `3:56` | `3:62` |
| Blog | `3:68` | `3:74` |
| Artigo — "O que esperar da primeira sessão?" | `3:80` | `3:87` |
| Contato | `3:94` | `3:101` |
| Confirmação | `3:108` | `3:113` |
| Artigo — "Ansiedade: quando buscar apoio?" | `4:2673` | `4:2746` |
| Artigo — "Um espaço para a terapia, onde você estiver" | `4:2815` | `4:2888` |
| Aviso "Sua privacidade importa" | `4:397` | — |
| Aviso "Conheça um pouco deste espaço" | `4:403` | — |
| Aviso "Vamos conversar?" | `4:409` | — |
| Aviso "Como chegar" | `4:415` | — |
| Menu mobile "Explore com calma" | `4:421` | — |

### 0.2 Status de completude da extração

Tudo abaixo foi lido diretamente do Figma, **exceto** os itens da seção 9 (Pendências). Para cada pendência há uma decisão padrão já definida; o agente **não deve parar** por causa delas, deve aplicar o padrão e registrar em `docs/PENDENCIAS.md`.

---

## 1. Tokens de design

### 1.1 Cores (variáveis do Figma `cor/*`)

| Token Figma | Hex | Variável CSS (primitiva) | Uso |
|---|---|---|---|
| `cor/creme` | `#faf7f2` | `--cor-creme` | Fundo geral das páginas, cabeçalho, texto sobre verde-escuro |
| `cor/branco` | `#ffffff` | `--cor-branco` | Cartões, inputs, faixa "Relacionados", faixa "Canais" |
| `cor/grafite` | `#3a3a3a` | `--cor-grafite` | Texto principal, títulos |
| `cor/secundario` | `#60645d` | `--cor-secundario` | Legendas, notas, placeholders, texto de apoio |
| `cor/verdeEscuro` | `#435b4a` | `--cor-verde-escuro` | Eyebrows, links "↗", bordas de botão contorno, rodapé (fundo), seleção ativa, H2 do convite |
| `cor/verdeClaro` | `#e8ede5` | `--cor-verde-claro` | Faixas de seção (Confiança, Primeiros passos, Abordagem, Processo, Informações, Convite, Confirmação, Cuidado editorial, Lembrete) |
| `cor/terracota` | `#c98b6b` | `--cor-terracota` | Botão destaque (CTA) |
| `cor/tintaBotao` | `#231f1d` | `--cor-tinta-botao` | Texto do botão destaque |
| `cor/borda` | `#dadbd1` | `--cor-borda` | Bordas de 1px de cartões, inputs, cabeçalho, acordeões |
| `cor/argilaClara` | `#f1e0d5` | `--cor-argila-clara` | Painel do vídeo (Sobre) |
| `cor/salvia` | `#8fa88f` | `--cor-salvia` | Quadras do mapa ilustrativo (Contato) |

> `argilaClara` e `salvia` aparecem no código do Figma com valor de fallback; confirmar visualmente nos screenshots.

**Aliases semânticos** (as páginas e componentes usam SÓ estes; é isso que permite trocar a paleta depois mexendo em um lugar):

```
--superficie-pagina:   var(--cor-creme)
--superficie-cartao:   var(--cor-branco)
--superficie-faixa:    var(--cor-verde-claro)
--superficie-rodape:   var(--cor-verde-escuro)
--superficie-painel:   var(--cor-argila-clara)
--texto-principal:     var(--cor-grafite)
--texto-secundario:    var(--cor-secundario)
--texto-destaque:      var(--cor-verde-escuro)
--texto-sobre-rodape:  var(--cor-creme)
--acao-fundo:          var(--cor-terracota)
--acao-texto:          var(--cor-tinta-botao)
--acao-contorno-borda: var(--cor-verde-escuro)
--acao-contorno-texto: var(--cor-grafite)
--borda-padrao:        var(--cor-borda)
```

### 1.2 Fontes

| Papel | Família | Peso | Observações |
|---|---|---|---|
| Títulos (`fonte/titulo`) | **Fraunces** | 400 | `font-variation-settings: "SOFT" 0, "WONK" 1;` em **todo** texto Fraunces |
| Texto (`fonte/texto`) | **Inter** | 400 (corpo) · 500 (botões) | — |

Variáveis: `--fonte-titulo`, `--fonte-texto`.

### 1.3 Escala tipográfica (variáveis `tipo/tamanho-*`)

Tokens existentes: 16, 18, 20, 22, 24, 25, 26, 28, 32, 40, 44, 48, 68. Também usados no código do Figma (sem variável): 30, 34, 36, 38, 60. Criar `--tipo-tamanho-NN` para todos.

**Uso por elemento (desktop → mobile estimado):**

| Elemento | Família | Desktop | Entrelinha | Mobile (estimado) |
|---|---|---|---|---|
| H1 do hero (Home) | Fraunces | 68 | 1.15 | 42 |
| H1 de páginas internas (Sobre, Atendimento, Agendamento, Blog, Contato, Confirmação, Artigo) | Fraunces | 60 | 1.18 | 42 |
| H2 de seção | Fraunces | 44 | 1.15 (Home) / 1.18 (demais) | 34 |
| H2 do bloco Convite (centralizado, verde-escuro) | Fraunces | 48 | 1.18 | 34 |
| Número de passo (Home) | Fraunces | 40 (1.15) | — | 40 |
| Número de etapa (Atendimento) | Fraunces | 38 (1.18) | — | 38 |
| Título de modalidade | Fraunces | 32 | 1.18 | 32 |
| Título de cartão de tema / passo / etapa / abordagem / cuidados | Fraunces | 26 | 1.15–1.18 | 26 |
| Título de cartão de artigo | Fraunces | 28 | 1.18 | 28 |
| Título de canal (Contato) / "Leituras para começar" / "1. Escolha…" | Fraunces | 28 | 1.18 | 28 |
| Título do painel de vídeo | Fraunces | 30 | 1.18 | 30 |
| H2 "Um lugar para ser acolhido." | Fraunces | 36 | 1.18 | 30 |
| Título de bloco de informação (Agendamento / Confirmação / Trajetória) | Fraunces | 24 | 1.18 | 24 |
| Título de cartão de formação / cookie / mapa | Fraunces | 22 | 1.18 | 22 |
| Marca no cabeçalho | Fraunces | 25 | 1.18 | 25 |
| Marca no rodapé | Fraunces | 32 | 1.18 | 32 |
| Subtítulo de coluna do rodapé / "WhatsApp ↗" | Fraunces | 20 | 1.18 | 20 |
| Título do aviso/diálogo | Fraunces | 30 (estimado) | 1.18 | 30 |
| Corpo grande | Inter | 18 | 1.6 | 18 |
| Corpo | Inter | 16 | 1.6 (1.55 em cartões e rodapé; 1.7 em Blog/Artigo) | 16 |
| Lead do artigo | Inter | 20 | 1.7 | 20 |
| Parágrafo do artigo | Inter | 18 | 1.7 | 18 |
| H2 do artigo | Fraunces | 32 | 1.18 | 28 |
| Lembrete do artigo | Fraunces | 34 | 1.18 | 28 |
| Subtítulo de Confirmação | Inter | 22 | 1.6 | 22 |
| Botões | Inter 500 | 16 | 1.6 | 16 |

Implementar com `clamp()` entre o valor mobile (≈390px) e o desktop (≈1440px).

### 1.4 Espaçamento, raios e bordas

| Item | Valor |
|---|---|
| Largura útil (container) | **1200px** |
| Padding lateral da página | 120 (desktop) · 24 (mobile) · 48 (tablet, inferido) |
| Padding vertical de seção | 88 (Home) · 80 (páginas internas) · 64 (compactas: hero Home, intros de Agendamento/Contato/Informações/Rodapé) · mobile ≈ 52–56 (estimado) |
| Cabeçalho | altura 96 desktop · 80 mobile · fundo creme · borda inferior 1px `--cor-borda` · sticky no topo |
| Botões | raio **100px**; padding 16×24; Inter 500/16/1.6 |
| Cartões grandes (tema, artigo, modalidade, canais, lembrete, cuidado editorial) | raio **24** · borda 1px `--cor-borda` |
| Fotos | raio 28 (hero, apresentação, imagem de abertura, painel de vídeo, mapa) · 24 (foto dentro de cartão e do painel de vídeo) |
| Foto do hero (Home) | arco: `border-radius: 180px 180px 28px 28px` (mobile: ≈ proporcional, estimado ~120px) |
| Retrato (Sobre) | arco: `140px 140px 28px 28px` (mobile ≈ proporcional) |
| Acordeão | raio 18 · borda 1px · padding 24 · largura 840 centralizada |
| Inputs | raio 12 · borda 1px · padding 14×16 · fundo branco |
| Checkbox | 24×24 · raio 6 · borda 1px verde-escuro · fundo branco |
| Aviso de cookies / aviso de simulação | raio 20 · padding 24 |
| Diálogos "Aviso" | largura 342 · padding 28 · raio ≈ 20 (estimado) · borda 1px |
| Calendário | cartão raio 24 · padding 24 · células de dia 40px de altura, raio 100 |
| Botão WhatsApp flutuante | fundo verde-escuro · raio 100 · padding 16 · texto creme |

### 1.5 Ícones (todos 24×24 de traço; exibidos a 28, 32 ou 36)

Nomes no Figma: `Ícone/leaf` (marca), `Ícone/play`, `Ícone/check`, `Ícone/pin`, `Ícone/message`, `Ícone/menu`, `Ícone/wind`, `Ícone/sprout`, `Ícone/heart`, `Ícone/shield`.
São equivalentes aos de mesmo nome da biblioteca **Lucide** (`leaf`, `play`, `check`, `map-pin`, `message-circle`, `menu`, `wind`, `sprout`, `heart`, `shield`). Implementar como **sprite SVG local** (sem biblioteca em runtime). Se houver SVGs exportados em `design-reference/icons/`, eles têm prioridade.

---

## 2. Componentes (variantes e anatomia)

| Componente | Anatomia |
|---|---|
| **Botão/Destaque** | Fundo `--acao-fundo`, texto `--acao-texto`, Inter 500/16, padding 16×24, raio 100, altura natural ≈ 58. Texto padrão: "Agendar primeira conversa". |
| **Botão/Contorno** | Transparente, borda 1px `--acao-contorno-borda`, texto `--acao-contorno-texto`, mesmas medidas (altura ≈ 60 por causa da borda — manter). |
| **Cartão de tema** (4 por linha, 282px, gap 24) | Branco, borda, raio 24, padding 28, gap 20: ícone 32 · título 26 · descrição 16/1.55 · link "Conhecer o atendimento ↗" (verde-escuro). Cartão inteiro é um `<a>` para `/atendimento`. |
| **Cartão de artigo** (384px; no Artigo relacionado 588px) | Imagem 384×228 raio 24 · bloco de texto padding 24, gap 16: categoria (16, verde-escuro, **já em caixa alta no texto**) · título 28 · descrição 16/1.55 · "Ler com calma ↗" (verde-escuro). Cartão inteiro é um `<a>`. |
| **Acordeão** | Botão de largura total, borda, raio 18, padding 24; linha com pergunta (Inter 18/1.6, grafite) e símbolo `+` (24) à direita; aberto: símbolo `−` e resposta abaixo (16/1.6). Somente o estado "Fechado" existe no Figma. |
| **Passo / Etapa** | Número (Fraunces 40/38, verde-escuro) · título (Fraunces 26, grafite) · texto (Inter 16/1.6). Gap 16. 3 colunas de 378, gap 32. |
| **Cartão de modalidade** (588px, gap 24) | Branco, borda, raio 24, padding 40, gap 20: ícone 32 · título 32 · texto 18/1.6 · meta (16, verde-escuro) · botão contorno "Conversar sobre o atendimento". |
| **Cartão de formação** (Sobre) | Branco, borda, raio 18, padding 24, gap 8: título 22 · texto 16/1.6. |
| **Campo de texto** | Rótulo (Inter 16/1.55 grafite) + caixa (branco, borda, raio 12, padding 14×16) com placeholder em `--texto-secundario`. Gap rótulo↔caixa 10. |
| **Autorização de contato** | Checkbox 24 + texto 16/1.55; gap 12. |
| **Calendário de agendamento** | Cartão branco: mês (Fraunces 26) · legenda (16, secundário) · grade 7 colunas · "Horários para …" (Fraunces 20) · botões de horário (pílulas) · "Seleção: …" (16, verde-escuro). Detalhes na seção 5.4. |
| **Modalidade de agendamento** | Título (Fraunces 22) · 2 pílulas "Presencial"/"Online" (selecionada: fundo verde-escuro, texto creme; não selecionada: branco, borda, texto verde-escuro) · nota (16, secundário). |
| **Aviso de cookies** | Fixo; branco; borda; raio 20; padding 24; gap 12. Título (Fraunces 22) · texto 16/1.55 · dois botões contorno. Desktop: largura 750, `left: 32px; bottom: 24px`. Mobile: largura total −48, `left: 24px; right: 24px; bottom: 24px`. |
| **Diálogo/Aviso** | Painel 342px (centralizado), padding 28: título · texto · botão contorno largura total. Ver seção 4.6. |
| **WhatsApp flutuante** | Fixo `right: 24px; bottom: 24px`. Desktop: pílula 170×57 com ícone `message` 24 + "WhatsApp". Mobile: círculo 56×56 só com ícone. Somente na página Contato (configurável por página). |

---

## 3. Estados não desenhados no Figma (criar discretos, via tokens)

Hover, focus-visible, active, disabled, erro de formulário, sucesso, carregando. Regras:
- Focus visível sempre: anel 2px `--cor-verde-escuro` com `outline-offset: 2px`.
- Hover de botão destaque: escurecer levemente (`color-mix`) ou elevar 1px; contorno: fundo `--superficie-faixa`.
- Hover de cartão: borda levemente mais escura. Transições 150–200ms, desligadas em `prefers-reduced-motion`.
- Erro de campo: borda e mensagem em cor de erro nova (`--cor-erro`, sugerido `#9a3b2e`, contraste ≥ 4.5:1), texto em pt-BR, ligado ao campo por `aria-describedby`.
- Tudo isso fica em `tokens.css` (seção "estados") para troca futura.

---

## 4. Estrutura global (presente em todas as páginas)

### 4.1 Cabeçalho (`Cabeçalho`)

**Desktop (≥ 1024):** `[folha] Rafaela Amorim` (Fraunces 25, verde-escuro) com a linha de baixo `PSICOLOGIA • BAHIA` (Inter 16, verde-escuro) → links `Início` · `Sobre` · `Atendimento` · `Blog` · `Contato` (Inter 16, grafite, gap 32) → botão destaque **"Agendar"**. Marca ocupa o espaço restante à esquerda (flex 1); ícone folha 28×28 com gap 10 do nome. Marca = link para `/`.

**Mobile (< 1024):** `[folha] Rafaela Amorim` (somente o nome, sem a linha "PSICOLOGIA • BAHIA") · botão destaque "Agendar" compacto (≈108×48) · botão hambúrguer (ícone `menu` 24, área clicável mínima 44×44, `aria-label="Abrir menu"`, `aria-expanded`, `aria-controls`).

Item da página atual: `aria-current="page"`. No Figma não há destaque visual diferente — manter visual idêntico; deixar um token `--nav-ativo-*` vazio/neutro para o cliente decidir depois.

### 4.2 Menu mobile (`Menu • Mobile`)

Painel com título **"Explore com calma"** (Fraunces ≈ 26–28) e **7 botões contorno** de largura total (286×60, gap 20). Rótulos não visíveis no Figma → **padrão (inferido)**: `Início`, `Sobre`, `Atendimento`, `Blog`, `Contato`, `Agendar primeira conversa`, `Conversar pelo WhatsApp`. Lista vem de `src/config/navegacao.ts`. Comportamento: diálogo modal, trava rolagem do body, foco preso, `Esc` fecha, clicar num item navega e fecha.

### 4.3 Faixa "Convite" (final de Home, Sobre, Atendimento, Blog, Artigo, Contato)

Fundo `--superficie-faixa`, padding 80, centralizado, gap 24:
- H2 (Fraunces 48, verde-escuro): **"Seu primeiro passo pode ser uma conversa."**
- Texto (16/1.55 grafite): **"Você não precisa ter todas as respostas para começar. Vamos no seu ritmo."**
- Botão destaque: **"Agendar primeira conversa"** → `/agendamento`.

**NÃO existe** em Agendamento e Confirmação.

### 4.4 Rodapé (`Rodapé`) — igual em todas as páginas

Fundo `--superficie-rodape`, texto `--texto-sobre-rodape`, padding 64×120, gap 32.

Linha 1 (3 colunas: 420 · 330 · 300, gap 48; mobile empilha, gap 28):
1. **Identificação** — `[NOME]` (Fraunces 32) / "Psicóloga [NOME] • CRP [Nº]" / "Um espaço de escuta e cuidado."
2. **Onde e quando** — "Em Feira de Santana, Bahia" (Fraunces 20) / "[ENDEREÇO] • [BAIRRO]" / "Atendimento com hora marcada" / "[DIAS E HORÁRIOS]"
3. **Fale comigo** — botão "WhatsApp ↗" (Fraunces 20, abre diálogo "Vamos conversar?") / "[NÚMERO COM DDD]" / "[E-MAIL]"

Linha 2: botão de texto **"Privacidade e proteção de dados"** (abre diálogo de privacidade).
Linha 3: **"Este espaço não atende emergências. Em risco imediato, procure o serviço de urgência local ou ligue 192 (SAMU). Para apoio emocional, CVV: 188."**
Linha 4: **"© [NOME] • Psicologia com ética, respeito e sigilo."**

`[NOME]` vem de `clinica.nome` (ver seção 9, decisão D1).

### 4.5 Aviso de cookies

Título **"Seu tempo. Suas escolhas."** · texto **"Usamos apenas o necessário para a navegação. Você escolhe se aceita cookies opcionais."** · botões contorno **"Recusar opcionais"** e **"Aceitar opcionais"**. Aparece na primeira visita (no Figma está aberto na Home). Escolha salva em `localStorage` (chave `consentimento-cookies`, valores `recusado`/`aceito`, com data). **Nenhum script/cookie opcional pode carregar antes de "Aceitar".** Hoje não há opcionais; o mecanismo existe para analytics futuro.

### 4.6 Diálogos "Aviso" (4 no Figma, todos 342px; no desktop centralizados sobre um fundo escurecido)

| ID | Gatilhos | Título | Texto visível no Figma |
|---|---|---|---|
| `dialogo-privacidade` | "Privacidade e proteção de dados" (rodapé) · "Como seus dados são tratados ↗" (Agendamento) | **"Sua privacidade importa"** | Começa com **"Este protótipo não envia nem armazena da…"** (**texto completo não extraído — P1**) |
| `dialogo-video` | "Ver apresentação" (Sobre) quando **não há vídeo configurado** | **"Conheça um pouco deste espaço"** | Começa com **"O vídeo de apresentação da psicóloga [NO…"** (**P1**) |
| `dialogo-whatsapp` | "WhatsApp ↗" (rodapé) · botão WhatsApp flutuante · "Conversar pelo WhatsApp" (Contato) · "Conversar sobre o atendimento" (Atendimento, inferido) | **"Vamos conversar?"** | Começa com **"WhatsApp: [NÚMERO COM DDD]"** + linha em branco + **"O canal será…"** (**P1**) |
| `dialogo-como-chegar` | "Como chegar" (Contato) | **"Como chegar"** | Começa com **"[ENDEREÇO COMPLETO]"** / **"[BAIRRO], Feira de S…"** (**P1**) |

Botão de fechar de cada diálogo: contorno, largura total (rótulo não extraído — **P2**; padrão **"Fechar"**).
Quando o site sair do modo demonstração (`modo.demonstracao = false`) e houver número real, os gatilhos de WhatsApp abrem `https://wa.me/55…` direto, e o diálogo de vídeo é substituído pelo player.

### 4.7 Faixas de título de página interna ("Introdução")

Eyebrow (Inter 16, verde-escuro, caixa alta literal) → H1 (Fraunces 60) → texto (Inter 18/1.6). Gap 32–40. Padding 64–80 em cima.

---

## 5. Páginas

> Ordem das seções = ordem vertical. "Mobile:" lista só o que muda.

### 5.1 HOME — rota `/` (desktop `3:2`, mobile `3:13`)

**S1 · Acolhimento** (padding 64×120). Duas colunas, gap 72, alinhadas ao centro: texto 608 | foto 520.
- Eyebrow: **"PSICOLOGIA EM FEIRA DE SANTANA • BA"** *(mobile exibe "Psicologia em Feira de Santana-BA" — texto diferente no Figma; manter os dois, alternando por breakpoint)*
- H1: **"Um espaço seguro para cuidar de você"**
- Texto 18: **"Não é preciso dar conta de tudo sem apoio. Aqui, você encontra escuta, respeito e tempo para olhar para o que sente."**
- Botões lado a lado (gap 12): destaque **"Agendar primeira conversa"** → `/agendamento`; contorno **"Como funciona"** → âncora `#primeiros-passos`.
- Nota (16, secundário): **"Presencial em Feira de Santana e online para adultos."**
- Foto `ambiente` 520×568 em arco + legenda (16, secundário) **"Imagem ilustrativa de um espaço de cuidado."**
- *Mobile:* texto primeiro, foto depois (342×360); botões empilhados em largura total (gap 12).

**S2 · Confiança** (faixa verde-clara, padding 24×120, texto centralizado 16 verde-escuro):
**"CRP [Nº]  •  Presencial e online  •  Sigilo e ética"** (dois espaços ao redor de cada "•" — preservar com `white-space: pre-wrap`). Mobile: quebra em 2 linhas.

**S3 · Temas** (padding 88, gap 40)
- H2: **"Você não precisa atravessar tudo só."**
- Subtítulo (16, verde-escuro): **"Como posso te ajudar"**
- 4 cartões (4 colunas; mobile 1 coluna, gap 24):

| Ícone | Título | Descrição |
|---|---|---|
| `wind` | Ansiedade | Quando os pensamentos não desaceleram e fica difícil estar no presente. |
| `heart` | Relacionamentos | Para olhar com cuidado para seus vínculos, limites e formas de se relacionar. |
| `sprout` | Luto e mudanças | Um espaço para acolher perdas, saudades e os novos caminhos da vida. |
| *(P5)* | Vida e carreira | Para conversar sobre escolhas, trabalho e o que faz sentido para você. |

Link em todos: **"Conhecer o atendimento ↗"**.

**S4 · Primeiros passos** (faixa verde-clara, `id="primeiros-passos"`, padding 88)
- H2: **"Começar pode ser mais simples do que parece."**
- 3 passos (3 colunas gap 32; mobile 1 coluna gap 32):
  - **01** · Escolha um momento · Selecione a modalidade e um horário que faça sentido para sua rotina.
  - **02** · Vamos nos conhecer · Você pode falar sobre o que te trouxe aqui e perguntar como funciona a terapia.
  - **03** · Encontre seu ritmo · Conversamos sobre os próximos encontros, sem obrigação de continuar.

**S5 · Apresentação** (padding 88). Duas colunas gap 80: foto `natureza` 480×420 (raio 28) | texto 640.
- Eyebrow: **"QUEM VAI TE ESCUTAR"**
- H2: **"Escuta atenta, de pessoa para pessoa."**
- Texto 18: **"Sou [NOME], psicóloga, CRP [Nº]. Este espaço nasce do compromisso com uma escuta respeitosa, que considera sua história e seu jeito de estar no mundo."**
- Texto 16: **"Você não precisa se encaixar em uma expectativa para ser acolhido aqui."**
- Botão contorno **"Conheça a psicóloga"** → `/sobre`.
- *Mobile:* foto primeiro (342×300), texto depois.

**S6 · Leituras** (padding 88, gap 40)
- H2: **"Palavras para fazer companhia."**
- Texto: **"Reflexões sobre saúde emocional, sem receitas prontas."**
- 3 cartões de artigo (os 3 artigos em destaque, ver seção 5.6 para dados) · mobile 1 coluna.
- Botão contorno **"Explorar o blog"** → `/blog`.

**S7 · Dúvidas** (padding 88, centralizado, gap 40)
- H2 centralizado: **"É natural ter dúvidas."**
- 4 acordeões (840px):
  1. **"Preciso saber o que dizer na primeira sessão?"**
  2. **"O que eu falar fica em sigilo?"**
  3. **"Posso fazer terapia online?"**
  4. **"Como funcionam valores e frequência?"**
- **Respostas não existem no Figma (P4).** Padrão: reutilizar frases que já existem no protótipo, sem inventar promessas clínicas:
  1. "A primeira conversa também é um espaço para tirar dúvidas e entender se este cuidado faz sentido para você. Você não precisa ter todas as respostas para começar."
  2. "O trabalho segue as normas éticas da Psicologia. O sigilo e seus limites são explicados antes do início do acompanhamento."
  3. "O encontro acontece por videochamada, com os mesmos cuidados de privacidade e sigilo." (acrescentar: "Atendimento online para adultos.")
  4. "Honorários, frequência e política de cancelamento são combinados antes do início do atendimento."
  As respostas ficam em `src/content/paginas/home.ts` (`duvidas[].resposta`), marcadas `// REVISAR-COM-PROFISSIONAL`.

**S8 · Convite** — seção 4.3. **Rodapé** — 4.4. **Cookies** — 4.5.

### 5.2 SOBRE — rota `/sobre` (desktop `3:24`, mobile `3:32`)

**S1 · Introdução** (padding 80). Duas colunas gap 80: texto 600 | retrato 520.
- Eyebrow **"SOBRE A PSICÓLOGA"**
- H1 (60) **"Antes de tudo, um encontro entre pessoas."**
- Subtítulo (Fraunces 24, verde-escuro) **"Sou Rafaela Amorim, psicóloga, CRP [Nº]."** → `Sou {clinica.nome}, psicóloga, CRP {clinica.crp}.`
- Texto 18: **"Acredito em um cuidado construído com presença, respeito e espaço para a singularidade de cada pessoa. Você não precisa chegar com uma história organizada para ser escutado."**
- Botão destaque **"Agendar primeira conversa"** → `/agendamento`.
- Retrato 520×600 em arco (140px) · legenda **"Retrato ilustrativo • substituir pela foto autorizada da profissional."**
- *Mobile:* texto depois retrato (342×420); legenda quebra em 2 linhas.

**S2 · Trajetória** (padding 80). Duas colunas gap 96: título 380 | conteúdo 724.
- H2 (44, sticky não necessário) **"Uma trajetória feita de estudo e escuta."**
- Fraunces 24: **"Minha trajetória"**
- Texto 16/1.6, duas linhas separadas por linha em branco: **"[APRESENTAÇÃO DA TRAJETÓRIA PROFISSIONAL]"** / **"Este espaço contará como a psicóloga chegou à Psicologia, suas experiências e os temas que atravessam sua prática."**
- 3 cartões de formação (largura 724, gap 24):
  - **Formação** · Graduação em Psicologia • [INSTITUIÇÃO]
  - **Aprofundamento** · [FORMAÇÃO COMPLEMENTAR OU ESPECIALIZAÇÃO]
  - **Prática profissional** · Registro CRP [Nº] • Feira de Santana-BA
- *Mobile:* uma coluna: título, depois conteúdo.

**S3 · Abordagem** (faixa verde-clara, padding 80, gap 40)
- H2 **"Mais escuta. Menos rótulos."**
- Texto 18: **"A abordagem é o caminho que orienta o trabalho clínico. A profissional apresentará aqui sua linha de atuação — [ABORDAGEM] — em palavras simples, explicando como ela aparece nos encontros."**
- 3 colunas (378, gap 32; mobile 1 col):
  - **Sua história importa** · O atendimento considera seu contexto, seus vínculos e o que é importante para você.
  - **Uma construção conjunta** · As dúvidas têm lugar na conversa. Os combinados são feitos com transparência.
  - **Seu ritmo é respeitado** · Não há um roteiro que você precise seguir nem uma forma certa de sentir.

**S4 · Vídeo** (padding 80, gap 40)
- H2 **"Uma apresentação, com calma."**
- Painel `--superficie-painel` (`#f1e0d5`), raio 28, padding 48 (mobile 24), duas colunas gap 32: foto `ambiente` 420×280 (raio 24; é o **poster** do vídeo) | conteúdo 652 (gap 20):
  - ícone `play` 36
  - Fraunces 30 **"Conheça a psicóloga [NOME]"**
  - texto 16 **"Um espaço para apresentar a forma de trabalhar e acolher algumas dúvidas antes da primeira conversa."**
  - botão contorno **"Ver apresentação"**
  - nota (16, secundário) **"Vídeo a inserir pela profissional."**
- *Mobile:* foto 294×220, depois conteúdo, empilhados.
- **Vídeo real:** componente `VideoApresentacao` com provedor configurável (ver prompt principal). Sem vídeo configurado → abre `dialogo-video`; nota "Vídeo a inserir pela profissional." só aparece nesse caso.

**S5 · Convite**, **Rodapé**.

### 5.3 ATENDIMENTO — rota `/atendimento` (desktop `3:40`, mobile `3:48`)

**S1 · Introdução** (padding 80, gap 40)
- Eyebrow **"COMO POSSO TE ACOMPANHAR"** · H1 **"O cuidado encontra o seu momento."** · Texto 18 **"Diferentes formas de encontro, o mesmo compromisso com uma escuta ética e acolhedora. A indicação do atendimento é conversada com você."**

**S2 · Modalidades** (padding-bottom 80, gap 40). Grade 2×2 (cartões 588, gap 24; mobile 1 coluna, gap 24):

| Ícone | Título | Texto | Meta |
|---|---|---|---|
| `sprout` | Psicoterapia individual | Um espaço só seu para conversar sobre emoções, escolhas, relações e o que pede cuidado. | Adultos • cerca de 50 min |
| `wind` | Atendimento online | O encontro acontece por videochamada, com os mesmos cuidados de privacidade e sigilo. | Adultos • cerca de 50 min |
| `heart` | Terapia de casal | Um espaço de diálogo para olhar os vínculos e as formas de se relacionar, sem buscar culpados. | Casais • de 60 a 80 min |
| `shield` | Adolescentes | Escuta que considera essa etapa da vida, com combinados de sigilo e participação dos responsáveis. | Adolescentes • cerca de 50 min |

Botão contorno em todos: **"Conversar sobre o atendimento"** (→ `dialogo-whatsapp`, inferido).
Nota (16, secundário): **"Durações ilustrativas. Modalidades, públicos e tempos de sessão devem ser validados pela profissional antes da publicação."**

**S3 · Processo** (faixa verde-clara, padding 80)
- H2 **"Antes de começar, a gente combina."**
- 3 etapas (número 38):
  - **01** Primeira conversa · Conhecemos sua demanda e conversamos sobre o que você espera deste espaço.
  - **02** Combinados claros · Falamos sobre honorários, frequência, cancelamentos e modalidade, sem surpresas.
  - **03** Um caminho possível · A continuidade é construída em conjunto, de acordo com sua necessidade.

**S4 · Cuidados** (padding 80)
- H2 **"Seu cuidado também está nos detalhes."**
- 2 colunas (576, gap 48; mobile 1 col):
  - **Sigilo e ética** · O trabalho segue as normas éticas da Psicologia. O sigilo e seus limites são explicados antes do início do acompanhamento.
  - **Para encontros online** · Escolha um ambiente privado, use fones se possível e confira sua conexão. Se houver dificuldade técnica, combinamos como retomar o contato.

**S5 · Convite**, **Rodapé**.

### 5.4 AGENDAMENTO — rota `/agendamento` (desktop `3:56`, mobile `3:62`)

**S1 · Introdução** (padding 64, gap 32) — Eyebrow **"PRIMEIRA CONVERSA"** · H1 **"Um começo, no seu tempo."** · Texto 18 **"Escolha como prefere conversar. Depois, combinamos os detalhes para que você se sinta à vontade."**

**S2 · Agenda e formulário** (padding-bottom 64). Duas colunas gap 80: esquerda 544 | direita 576. *Mobile:* empilha (esquerda depois direita, gap 40).

**Coluna esquerda — H2 (28) "1. Escolha um momento"** (gap 28)
- **Calendário** (cartão branco):
  - Mês: **"Junho de 2026"** (Fraunces 26) · legenda **"Agenda demonstrativa • escolha 16 ou 18"** (16, secundário)
  - Cabeçalho de dias: **S T Q Q S S D** (centralizado, secundário)
  - Grade 7×5: dia 1 cai na **primeira coluna (segunda-feira)**; dias 1–30; 5 células vazias no fim. Células 40px de altura, raio 100, gap 2/4.
  - Dias **16** e **18** são os únicos selecionáveis. Dia selecionado: fundo verde-escuro, texto creme. Dia 18 não selecionado: texto verde-escuro (botão). Demais: texto secundário, **não interativos** (`aria-disabled="true"`).
  - Estado inicial: **16 selecionado**.
  - Título **"Horários para 16 de junho"** (Fraunces 20) → `Horários para {dia} de {mês}`.
  - Horários do dia 16: **10h30** (selecionado: verde-escuro/creme) e **14h00** (não selecionado: fundo creme, texto verde-escuro). Horários do dia 18: **P7** — padrão `09h00` e `15h30`, em `src/config/disponibilidade.ts`.
  - Resumo (16, verde-escuro): **"Seleção: 16 de junho • 10h30"** (atualiza com a escolha, `aria-live="polite"`).
  - Estes dados (mês, dias, horários) são **dados em `src/config/disponibilidade.ts`**, não markup, para virar dinâmicos depois.
- **Modalidade:** título (Fraunces 22) **"Como você prefere conversar?"** · pílulas **"Presencial"** (selecionada) / **"Online"** · nota **"Em Feira de Santana, em um espaço reservado."** (para Presencial). Nota para Online (P7): "Por videochamada, com privacidade e sigilo."

**Coluna direita — H2 (28) "2. Como posso te encontrar?"** (gap 24)
- Texto (16/1.6, secundário): **"Protótipo: toque nos campos para usar dados fictícios. Não digite nem envie dados pessoais."** (só aparece em `modo.demonstracao`).
- **Nome \*** — placeholder **"Seu nome"**
- **WhatsApp \*** — placeholder **"(DDD) Seu número"**
- **O que te trouxe aqui?** — placeholder **"Opcional. Evite informações sensíveis."** (textarea)
- Checkbox: **"Autorizo o contato sobre este agendamento. Li como meus dados serão tratados (LGPD)."**
- Link (16, verde-escuro) **"Como seus dados são tratados ↗"** → `dialogo-privacidade`.
- Botão destaque **"Solicitar agendamento"**.
- Nota (16/1.6, secundário) **"Demonstração sem envio de dados. No site publicado, o pedido só será confirmado após o retorno da clínica."** (só em demonstração).
- Em demonstração, tocar num campo **vazio** pode preencher dado fictício (flag `demo.preencherAoTocar`, padrão `true`); os campos continuam sendo `<input>` reais e acessíveis.
- Envio com sucesso → `/confirmacao` (os dados NÃO saem do navegador em demonstração).

**S3 · Informações** (faixa verde-clara, padding 64) — 3 colunas (378, gap 32; mobile 1 col):
- **Sem compromisso imediato** · A primeira conversa também é um espaço para tirar dúvidas e entender se este cuidado faz sentido para você.
- **Informações com transparência** · Honorários, frequência e política de cancelamento são combinados antes do início do atendimento.
- **Um cuidado com seus dados** · O formulário solicita apenas o necessário para responder ao seu contato. Evite detalhes sensíveis.

Sem faixa "Convite". **Rodapé**.

### 5.5 CONFIRMAÇÃO — rota `/confirmacao` (desktop `3:108`, mobile `3:113`)

**S1 · Confirmação** (faixa verde-clara, padding 64, centralizado, gap 32)
- Círculo branco 64×64 com ícone `check` 32.
- H1 (60, verde-escuro) **"Um primeiro passo, com calma."**
- Texto (Inter 22/1.6) **"Assim será a confirmação do seu pedido."**
- Caixa branca 720, raio 20, padding 24: Fraunces 24 **"Simulação concluída"** + texto 16/1.6 **"Nenhum dado foi enviado e nenhum horário foi reservado. No site publicado, você receberá o retorno da clínica para confirmar disponibilidade, modalidade e combinados."** (conteúdo vem de `src/content/paginas/confirmacao.ts`; em produção troca por mensagem de pedido recebido).
- Botões centralizados (gap 12): contorno **"Voltar ao início"** → `/` · destaque **"Rever agendamento"** → `/agendamento`. Mobile: empilhados, largura total.

**S2 · Próximos passos** (padding 64, gap 32)
- H2 (40) **"O que acontece depois?"**
- 3 colunas (378, gap 32):
  - **Um retorno humano** · A clínica entra em contato pelo WhatsApp informado.
  - **Tudo combinado antes** · Você recebe orientações sobre o encontro e pode tirar suas dúvidas.
  - **No seu ritmo** · Você não precisa preparar um discurso. Pode chegar como estiver.

Sem "Convite". **Rodapé**. No protótipo esta é uma tela de exemplo: acessar `/confirmacao` diretamente mostra a mesma tela (não bloquear o acesso). Marcar a página com `noindex`.

### 5.6 BLOG — rota `/blog` (desktop `3:68`, mobile `3:74`)

**S1 · Introdução** (padding 80, gap 40) — Eyebrow **"BLOG • CUIDADO EM PALAVRAS"** · H1 **"Um respiro entre as palavras."** · Texto 18/1.7 **"Reflexões para se aproximar do que sente, entender a terapia e fazer pequenas pausas no cotidiano."**

**S2 · Artigos** (padding-bottom 80, gap 40)
- H2 (28) **"Leituras para começar"**
- Grade de 3 cartões (384, gap 24; mobile 1 col).
- Caixa **Cuidado editorial** (verde-clara, raio 24, padding 28, gap 12, largura 1200): Fraunces 28 **"Informação acolhe. A escuta considera você."** + texto 16/1.7 **"Os textos têm caráter informativo e não substituem uma avaliação ou um acompanhamento psicológico individualizado. Evite usar uma leitura para se diagnosticar."**

**S3 · Convite**, **Rodapé**.

**Os 3 artigos** (dados vêm da coleção `blog`, ver prompt principal):

| # | slug | Categoria · tempo (cartão) | Título | Descrição (cartão) |
|---|---|---|---|---|
| 1 | `o-que-esperar-da-primeira-sessao` | COMEÇAR TERAPIA • 4 MIN | O que esperar da primeira sessão? | Um primeiro encontro para se conhecer, tirar dúvidas e encontrar seu ritmo. |
| 2 | `ansiedade-quando-buscar-apoio` | EMOÇÕES • 5 MIN | Ansiedade: quando buscar apoio? | Reconhecer o que você sente também pode ser uma forma de cuidado. |
| 3 | `um-espaco-para-a-terapia-onde-voce-estiver` | TERAPIA ONLINE • 3 MIN | Um espaço para a terapia, onde você estiver | Pequenos cuidados para uma conversa online com mais privacidade. |

Rodapé de cada cartão: **"Ler com calma ↗"**. Imagens no Figma da Home: 1 = `pausa`, 2 = `natureza`, 3 = `ambiente` (P9: a página Blog usa nós de imagem diferentes para 2 e 3; manter **uma imagem por artigo**, mesma em todos os lugares).

### 5.7 ARTIGO — rota `/blog/[slug]` (desktop `3:80`, mobile `3:87`; variantes `4:2673/4:2746` e `4:2815/4:2888`)

**S1 · Leitura** (padding 48×120×80, gap 40, mobile: topo 32)
- Link **"← Voltar ao blog"** (verde-escuro) → `/blog`
- Categoria (16, verde-escuro, caixa alta) — artigo 1: **"COMEÇAR TERAPIA"**
- H1 (60) — artigo 1: **"O que esperar da primeira sessão?"**
- Subtítulo (Inter 20/1.7) — artigo 1: **"Se o começo traz um frio na barriga, você não está só. Entender esse primeiro encontro pode tornar o caminho mais próximo."**
- Autoria (16, secundário): **"Por psicóloga Rafaela • CRP [Nº] • 4 min de leitura"** → `Por psicóloga {primeiroNome} • CRP {crp} • {tempo} min de leitura`
- Imagem de abertura 1200×440 raio 28 (mobile 342×260) — artigo 1 usa `pausa`.

**S2 · Conteúdo** (coluna de leitura **760px** centralizada, gap 28; sem padding extra no mobile além de 24)
- Abertura (18/1.7): **"A primeira sessão não é uma prova e não exige respostas prontas. É um encontro para conhecer a profissional, falar do que foi possível trazer e compreender como o atendimento pode acontecer."**
- 4 seções (gap 16): H2 (Fraunces 32) + parágrafo (18/1.7):
  1. **Você pode começar de onde conseguir** — "Talvez exista um assunto claro. Talvez seja uma sensação difícil de nomear, um cansaço persistente ou apenas a vontade de se conhecer. Não há uma forma certa de contar sua história. Silêncios e dúvidas também podem fazer parte da conversa."
  2. **O que costuma ser conversado** — "A psicóloga pode perguntar sobre sua rotina, seus vínculos, o motivo da busca e suas expectativas. Você também pode perguntar sobre a forma de trabalhar, o sigilo e a organização dos encontros. Os combinados sobre honorários, frequência e cancelamentos devem ser transparentes."
  3. **Não é preciso decidir tudo agora** — "O primeiro encontro ajuda a perceber como você se sente naquele espaço. A continuidade é uma construção conjunta. Você pode dizer se algo ficou confuso ou desconfortável e conversar sobre outras possibilidades de cuidado."
  4. **Como se preparar, sem se cobrar** — "Se quiser, anote uma ou duas perguntas. Reserve um tempo para chegar com calma; no online, busque privacidade e confira a conexão. Não é necessário organizar toda a sua vida antes da sessão. O cuidado começa a partir do que é possível hoje."
- **Lembrete de cuidado** (caixa verde-clara, raio 24, padding 28, 760): Fraunces 34 verde-escuro **"Você não precisa saber por onde começar para encontrar um espaço de escuta."**
- Aviso (16/1.7, secundário): **"Conteúdo informativo. Não substitui avaliação ou acompanhamento psicológico individualizado."**

**S3 · Relacionados** (fundo branco, padding 80, gap 40)
- H2 (44) **"Continue lendo, com calma."**
- Os **outros dois** artigos (2 colunas de 588, gap 24; mobile 1 col). A imagem do cartão deve **preencher a largura do cartão** (no Figma ela ficou com 384 dentro de 588 — tratar como erro do protótipo, decisão D4).

**S4 · Convite**, **Rodapé**.

**Artigos 2 e 3: corpo não extraído (P3).** Mantêm exatamente a mesma estrutura (categoria, título, subtítulo, autoria, imagem, abertura, 4 seções H2+parágrafo, lembrete, aviso). Criar rascunhos informativos, sóbrios, sem promessa de resultado nem diagnóstico, no tom dos textos acima, com `rascunho: true` no frontmatter e comentário `<!-- REVISAR-COM-PROFISSIONAL -->`.

### 5.8 CONTATO — rota `/contato` (desktop `3:94`, mobile `3:101`)

**S1 · Introdução** (padding 64, gap 32) — Eyebrow **"CONTATO"** · H1 **"Pode chegar. Vamos conversar."** · Texto 18 **"Em Feira de Santana ou de onde você estiver, o primeiro contato pode ser simples."**

**S2 · Localização** (padding-bottom 64). Duas colunas gap 64: mapa 680 | endereço 456. *Mobile:* mapa (342×320) depois endereço.
- **Mapa ilustrativo** (680×440, fundo `--superficie-faixa`, raio 28, overflow hidden): grade de "quadras" 128×88 raio 10 opacidade .45, passo horizontal 152 e vertical 110, começando em (-28,-28) — 5 colunas × 4 linhas. Cor: `--cor-salvia` em (col0,lin0) (col0,lin3) (col1,lin2) (col2,lin1) (col3,lin0) (col3,lin3) (col4,lin2); `--cor-borda` nas demais. Mobile: quadras 70×64, passo 88×84, início (-28,-28). Gerar por script/CSS grid a partir de um array de dados.
  - Cartão central (300 de largura; mobile 250; fundo creme; raio 20; padding 20; gap 12; centralizado): ícone `pin` 32 · Fraunces 22 verde-escuro **"Feira de Santana-BA"** · 16 secundário **"Endereço a confirmar"**.
  - Legenda (16, secundário) **"Mapa ilustrativo. O ponto não representa o endereço da clínica."**
  - Futuro: trocar por mapa real via `mapa.provedor` em `site.ts` (carregamento sob consentimento/clique).
- **Endereço e acesso** (gap 24):
  - Fraunces 36 **"Um lugar para ser acolhido."**
  - 18/1.6 (3 linhas): **"[ENDEREÇO COMPLETO]"** / **"[BAIRRO] • [CEP]"** / **"Feira de Santana, Bahia"**
  - 16/1.6 verde-escuro (2 linhas): **"Atendimento com hora marcada"** / **"[DIAS E HORÁRIOS]"**
  - Botão contorno **"Como chegar"** → `dialogo-como-chegar`
  - Nota (16/1.6, secundário) **"Informações de acesso, estacionamento e acessibilidade serão confirmadas com o endereço."**

**S3 · Canais** (fundo branco, padding 64, gap 32)
- H2 (44) **"Escolha a forma mais confortável."**
- 3 cartões (384, fundo creme, raio 24, padding 24, gap 20; mobile 1 col):
  - **WhatsApp** · "[NÚMERO COM DDD]" / "Para dúvidas sobre horários e atendimento." · botão contorno largura total **"Conversar pelo WhatsApp"**
  - **Agendamento** · "Escolha uma preferência de dia, horário e modalidade." · botão contorno largura total **"Agendar primeira conversa"** → `/agendamento`
  - **E-mail** · "[E-MAIL]" / "Para informações gerais e privacidade." · botão contorno largura total **"Ver canais de contato"** (inferido: `mailto:` quando houver e-mail real; senão rola até este bloco)

**S4 · Convite**, **Rodapé**, **WhatsApp flutuante** (4.7/§2).

---

## 6. Matriz responsiva (Figma só tem 1440 e 390; tablet é inferido)

| Faixa | Regra |
|---|---|
| ≥ 1200 | Layout desktop do Figma, container 1200 |
| 1024–1199 | Mesmo layout; container fluido; gutter 48→120 |
| 768–1023 (tablet) | Cabeçalho **mobile** (hambúrguer). Grades 3-col → 1-col abaixo de 900 e 2-col entre 900–1023 quando couber; Temas 2×2; Artigos 2 col; hero e seções de 2 colunas **empilham** como no mobile |
| < 768 | Layout mobile do Figma (390) |
| 320–389 | Sem estouro horizontal; títulos quebram; botões largura total |
| ≥ 1920 | Conteúdo centralizado, máx. 1200, sem esticar |

Regras gerais: sem rolagem horizontal em nenhuma largura; alvos de toque ≥ 44px; imagens com `width/height` e `aspect-ratio`; texto nunca menor que 16px; respeita zoom 200%.

**Ordem de empilhamento no mobile:** Home hero = texto → foto · Home apresentação = foto → texto · Sobre intro = texto → retrato · Vídeo = foto → texto · Agendamento = calendário/modalidade → formulário · Contato = mapa → endereço.

---

## 7. Mapa de destinos dos CTAs (tudo inferido a partir dos rótulos)

| Rótulo | Destino |
|---|---|
| "Agendar" / "Agendar primeira conversa" / "Solicitar agendamento"(envio) | `/agendamento` (envio → `/confirmacao`) |
| "Como funciona" | `/#primeiros-passos` |
| "Conhecer o atendimento ↗" (cartões de tema) | `/atendimento` |
| "Conheça a psicóloga" | `/sobre` |
| "Explorar o blog" | `/blog` |
| "Ler com calma ↗" / cartões de artigo | `/blog/{slug}` |
| "← Voltar ao blog" | `/blog` |
| "Ver apresentação" | player de vídeo ou `dialogo-video` |
| "Conversar sobre o atendimento", "Conversar pelo WhatsApp", "WhatsApp ↗", flutuante | WhatsApp (`wa.me`) ou `dialogo-whatsapp` |
| "Como chegar" | `dialogo-como-chegar` |
| "Privacidade e proteção de dados", "Como seus dados são tratados ↗" | `dialogo-privacidade` |
| "Voltar ao início" | `/` |
| "Rever agendamento" | `/agendamento` |

---

## 8. Ativos a exportar do Figma (o usuário coloca em `design-reference/`)

- `screenshots/` — PNG de cada quadro da tabela 0.1 (desktop e mobile), nome = `{pagina}-desktop.png` / `{pagina}-mobile.png`.
- `icons/` — SVG dos 10 ícones.
- `imagens/` — `ambiente.png` (hero, poster do vídeo, artigo 3), `natureza.png` (apresentação, artigo 2), `pausa.png` (artigo 1 e abertura do artigo), `retrato-ilustrativo.png`, e as imagens editoriais da página Blog se forem diferentes.
- Os links temporários do Figma expiram em 7 dias; **não usar URLs do Figma no código**.

---

## 9. Pendências e inconsistências do protótipo (decisões padrão)

| ID | Pendência | Decisão padrão |
|---|---|---|
| **P1** | Texto completo dos 4 avisos (só o início foi lido) | Usar exatamente o início lido e completar com texto curto, neutro e coerente, marcado `// REVISAR-COM-PROFISSIONAL`. Ex. privacidade: "Este protótipo não envia nem armazena dados pessoais. No site publicado, as informações do formulário serão usadas apenas para responder ao seu contato, conforme a LGPD. Evite compartilhar detalhes sensíveis." |
| **P2** | Rótulos dos 7 botões do menu mobile e do botão de fechar dos diálogos | Ver 4.2 e 4.6 ("Fechar") |
| **P3** | Corpo dos artigos "Ansiedade…" e "Terapia online" | Rascunho na mesma estrutura, `rascunho: true` |
| **P4** | Respostas do FAQ | Ver 5.1 S7 |
| **P5** | Ícone de "Vida e carreira" (componente `3:173`, não identificado) | Usar `compass` (Lucide) provisório; slot trocável em `cartaoTema.icone` |
| **P6** | Estados hover/focus/erro | Seção 3 |
| **P7** | Horários do dia 18 e nota do modo Online | Valores em 5.4 |
| **P8** | Tablet | Seção 6 |
| **P9** | Imagens dos cartões divergem entre Home e Blog; imagem 384 dentro de cartão 588 em Relacionados | Uma imagem por artigo; imagem preenche o cartão |
| **P10** | Metas SEO (title/description) inexistentes | Gerar a partir de H1 + descrição da página; padrão `{H1} — {clinica.nome}` |
| **P11** | Tamanhos tipográficos/raios mobile estimados | Conferir com screenshots |
| **D1** | `[NOME]` aparece literal no rodapé/cabeçalho de várias páginas, mas "Rafaela Amorim" aparece na marca da Home e em "Sobre"; "Por psicóloga Rafaela" no artigo | `clinica.nome = "Rafaela Amorim"` em um único lugar e usado em **todas** as ocorrências de `[NOME]`. Para voltar ao literal, basta `nome: "[NOME]"` |
| **D2** | Linha da marca: texto real é **"PSICOLOGIA • BAHIA"** (o nome da camada diz "…FEIRA DE SANTANA") | Usar o texto real; vem de `clinica.assinatura` |
| **D3** | Calendário fixo em "Junho de 2026" (data já passou) | Manter como dado de demonstração em `disponibilidade.ts`; estrutura pronta para gerar mês dinâmico |
| **D4** | Imagem do cartão relacionado | Ver P9 |
| **D5** | Home mobile usa eyebrow em caixa mista e com "-BA" | Manter os dois textos por breakpoint |