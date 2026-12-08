# Deploy no Cloudflare Pages (Plano Gratuito)

Guia completo para publicar e manter o site 100% estático no plano gratuito do **Cloudflare Pages**, tanto em **modo demonstração** quanto em **produção**.

---

## 1. Limites do Plano Gratuito do Cloudflare Pages

Limites oficiais da plataforma (confirmados na documentação do Cloudflare Pages) respeitados por esta arquitetura:

| Recurso                                      | Limite gratuito                                      | Como o projeto respeita                                                                       |
| -------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Builds**                                   | `500 builds / mês` (1 simultâneo, timeout de 20 min) | Build Astro leva ~10s; apenas commits integrados em `main` disparam produção                  |
| **Arquivos por deploy**                      | `20.000 arquivos`                                    | Build atual gera ~30 arquivos em `dist/`                                                      |
| **Tamanho máximo por arquivo**               | `25 MiB` por arquivo                                 | Fotos originais `≤ 2 MB`; **vídeos nunca entram no repo/deploy** (ver [MIDIAS.md](MIDIAS.md)) |
| **Largura de banda / requisições estáticas** | **Ilimitado**                                        | Site 100% estático em CDN global com compressão Brotli automática                             |

---

## 2. Passo 1 — Enviar o repositório para o GitHub

O repositório local já está vinculado ao remoto `origin` (`https://github.com/Felipeacs05/clinica-rafaela.git`). Para publicar o histórico completo e a tag `v1.0.0-demo`:

```bash
git push -u origin main --tags
```

> Caso deseje publicar também as branches de desenvolvimento para referência histórica: `git push --all origin`.

---

## 3. Passo 2 — Conectar o GitHub ao Cloudflare Pages

1. Acesse o painel do [Cloudflare Dashboard](https://dash.cloudflare.com/) e abra **Workers & Pages → Create → Pages → Connect to Git**.
2. Selecione o repositório **`Felipeacs05/clinica-rafaela`**.
3. Preencha as configurações de build exatamente assim:

| Campo                      | Valor               |
| -------------------------- | ------------------- |
| **Production branch**      | `main`              |
| **Framework preset**       | `Astro` (ou `None`) |
| **Build command**          | `npm run build`     |
| **Build output directory** | `dist`              |

4. Em **Environment variables**, adicione:

### Para publicar em Modo Demonstração (estado atual)

| Variável           | Valor                                                               |
| ------------------ | ------------------------------------------------------------------- |
| `NODE_VERSION`     | `24.13.0`                                                           |
| `PUBLIC_MODO_DEMO` | `true`                                                              |
| `PUBLIC_SITE_URL`  | `https://clinica-rafaela.pages.dev` (ou a URL atribuída pelo Pages) |

> Em modo demonstração, todas as páginas publicam `noindex, nofollow` e `robots.txt` usa `Disallow: /`, evitando indexação acidental no Google enquanto houver placeholders `[...]`.

### Para publicar em Produção (após receber dados, fotos e vídeo reais)

1. Confirme que `npm run pendencias` retorna **0 pendências**.
2. Atualize as variáveis no ambiente **Production** do Cloudflare Pages:

| Variável           | Valor                       |
| ------------------ | --------------------------- |
| `NODE_VERSION`     | `24.13.0`                   |
| `PUBLIC_MODO_DEMO` | `false`                     |
| `PUBLIC_SITE_URL`  | `https://seudominio.com.br` |

3. Dispare um novo deploy. O script `scripts/verificar-pendencias.mjs --modo-build` impedirá automaticamente qualquer deploy de produção se algum placeholder `[...]` ou `REVISAR-COM-PROFISSIONAL` tiver sido esquecido.

---

## 4. Alternativa — Deploy Manual via Wrangler CLI

Se preferir publicar diretamente da sua máquina sem Git integration:

```bash
npm run build
npx wrangler pages deploy dist --project-name=clinica-rafaela
```

---

## 5. Domínio Próprio e HTTPS

1. No projeto criado no Cloudflare Pages, abra **Custom domains → Set up a custom domain**.
2. Informe o domínio (ex.: `rafaelaamorimpsicologia.com.br`) e siga o apontamento de DNS (CNAME automático se o DNS já estiver no Cloudflare).
3. O certificado SSL/TLS é emitido e renovado automaticamente.
4. Opcional: crie uma **Redirect Rule** no Cloudflare para redirecionar `www.seudominio.com.br` → `https://seudominio.com.br` (301) e mantenha `PUBLIC_SITE_URL` apontando para o domínio canônico escolhido.

---

## 6. Cabeçalhos (`public/_headers`) e Redirecionamentos (`public/_redirects`)

O Astro copia automaticamente tudo de `public/` para a raiz de `dist/`, onde o Cloudflare Pages aplica:

- **`public/_headers`**:
  - Cache imutável de 1 ano (`max-age=31536000, immutable`) para `/_astro/*` e `/*.woff2`.
  - Revalidação rápida (`max-age=0, must-revalidate`) para páginas HTML (`/*`).
  - Cabeçalhos de segurança: `Content-Security-Policy` estrita (sem `unsafe-inline`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- **`public/_redirects`**:
  - Redirecionamentos 301 amigáveis (`/inicio`, `/home`, `/agendar`, `/artigos`, `/artigos/:slug`).
  - Rotas inexistentes servem automaticamente `dist/404.html` com status `404`.

> **Lembrete ao ativar vídeo real:** atualize `frame-src` (YouTube/Vimeo) ou `media-src` (Cloudflare R2) em `public/_headers`, conforme [MIDIAS.md](MIDIAS.md).

---

## 7. Envio de E-mail do Formulário `/contato` (Pages Function + Resend)

O formulário da página `/contato` envia mensagens reais por meio da **Cloudflare Pages Function** em `functions/api/contato.ts` (`POST /api/contato`), integrada à API do **Resend** (plano gratuito: até 3.000 e-mails/mês e 100/dia).

### Variáveis de ambiente no Cloudflare Pages (_Settings → Environment variables → Production_)

| Variável                    | Tipo                   | Valor na fase de testes                                  | Valor em produção (com domínio próprio)                          |
| --------------------------- | ---------------------- | -------------------------------------------------------- | ---------------------------------------------------------------- |
| `PUBLIC_CONTATO_ENVIO_REAL` | Text                   | `true`                                                   | `true` (ou automático quando `PUBLIC_MODO_DEMO=false`)           |
| `RESEND_API_KEY`            | **Secret** (Encrypted) | `re_...` (chave criada no Resend)                        | Mesma chave `re_...`                                             |
| `CONTATO_EMAIL_DESTINO`     | Text                   | `felipedocarmo05@gmail.com`                              | E-mail real da clínica (pode ser corporativo ou Gmail)           |
| `CONTATO_EMAIL_REMETENTE`   | Text                   | `Espaço Terapêutico Entrelinhas <onboarding@resend.dev>` | `Espaço Terapêutico Entrelinhas <site@entrelinhasespaco.com.br>` |

> **Observações importantes:**
>
> - Enquanto `PUBLIC_MODO_DEMO=true` e `PUBLIC_CONTATO_ENVIO_REAL` **não** estiver definida (ambiente local / CI / Playwright), o formulário roda em modo simulação local sem disparar requisições `POST`.
> - No modo de testes com `onboarding@resend.dev`, o Resend entrega apenas para o e-mail dono da conta Resend (`felipedocarmo05@gmail.com`).
> - Quando o domínio `entrelinhasespaco.com.br` for comprado e verificado no Resend (_Domains → Add Domain_ + registros DNS), basta atualizar `CONTATO_EMAIL_REMETENTE` e `CONTATO_EMAIL_DESTINO` no painel do Cloudflare Pages e clicar em **Retry deployment** — **sem alterar nenhuma linha de código**.
> - Todo e-mail enviado inclui `reply_to` com o endereço digitado pelo visitante, permitindo responder diretamente pela caixa de entrada.

---

## 8. Caminho Futuro para Agendamento (Opcional — Não Instalado Agora)

Caso a profissional deseje, no futuro, receber pedidos de agendamento diretamente por e-mail ou API sem depender do WhatsApp:

1. Crie uma **Cloudflare Pages Function** em `functions/api/agendamento.ts` (o plano gratuito inclui 100.000 invocações/dia).
2. Proteja o endpoint contra bots com **Cloudflare Turnstile** (gratuito, sem CAPTCHA invasivo) e reutilize a integração com o Resend.
3. Crie um novo adaptador em `src/lib/agendamento/adaptadores/api.ts` implementando a interface `AdaptadorAgendamento` (`src/lib/agendamento/tipos.ts`) e selecione-o em `escolher-adaptador.ts` — sem precisar refatorar o formulário nem os componentes visuais.
