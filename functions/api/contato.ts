/**
 * Cloudflare Pages Function — POST /api/contato
 * Recebe mensagens do formulário de /contato, valida campos e honeypot no servidor
 * e envia via API do Resend usando segredos configurados no painel do Cloudflare Pages.
 *
 * Variáveis de ambiente esperadas no Cloudflare Pages (Production / Preview):
 * - RESEND_API_KEY (Secret): chave da API do Resend (re_...)
 * - CONTATO_EMAIL_DESTINO: e-mail que recebe as mensagens (ex.: felipedocarmo05@gmail.com ou e-mail da clínica)
 * - CONTATO_EMAIL_REMETENTE: remetente autenticado no Resend (ex.: "Espaço Entrelinhas <onboarding@resend.dev>" ou "<site@entrelinhasespaco.com.br>")
 */

export interface AmbienteContato {
  RESEND_API_KEY?: string;
  CONTATO_EMAIL_DESTINO?: string;
  CONTATO_EMAIL_REMETENTE?: string;
}

export interface ContextoPages {
  request: Request;
  env: AmbienteContato;
}

export interface PayloadContato {
  nome: string;
  email: string;
  mensagem: string;
  consentimento: boolean;
  website?: string;
}

export interface ResultadoValidacao {
  valido: boolean;
  honeypot?: boolean;
  erro?: string;
  dados?: {
    nome: string;
    email: string;
    mensagem: string;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REMETENTE_PADRAO = "Espaço Terapêutico Entrelinhas <onboarding@resend.dev>";

function respostaJson(corpo: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

/** Escapa caracteres especiais HTML para evitar injeção de código no corpo do e-mail. */
export function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Valida os campos recebidos do formulário no servidor (incluindo proteção honeypot). */
export function validarPayloadContato(bruto: unknown): ResultadoValidacao {
  if (!bruto || typeof bruto !== "object") {
    return { valido: false, erro: "Corpo da requisição inválido." };
  }

  const obj = bruto as Record<string, unknown>;
  const website = typeof obj.website === "string" ? obj.website.trim() : "";

  if (website.length > 0) {
    return { valido: true, honeypot: true };
  }

  const nome = typeof obj.nome === "string" ? obj.nome.trim() : "";
  const email = typeof obj.email === "string" ? obj.email.trim() : "";
  const mensagem = typeof obj.mensagem === "string" ? obj.mensagem.trim() : "";
  const consentimento = obj.consentimento === true;

  if (nome.length < 2 || nome.length > 120) {
    return { valido: false, erro: "Informe um nome válido (entre 2 e 120 caracteres)." };
  }

  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { valido: false, erro: "Informe um endereço de e-mail válido." };
  }

  if (mensagem.length < 10 || mensagem.length > 3000) {
    return { valido: false, erro: "A mensagem deve ter entre 10 e 3000 caracteres." };
  }

  if (!consentimento) {
    return { valido: false, erro: "É necessário confirmar o consentimento para envio." };
  }

  return {
    valido: true,
    dados: { nome, email, mensagem },
  };
}

/** Monta a versão HTML limpa e segura do e-mail enviado para a clínica. */
export function montarHtmlEmailContato(dados: {
  nome: string;
  email: string;
  mensagem: string;
}): string {
  const nomeSeguro = escaparHtml(dados.nome);
  const emailSeguro = escaparHtml(dados.email);
  const mensagemSegura = escaparHtml(dados.mensagem).replace(/\r?\n/g, "<br />");

  return [
    "<h2>Nova mensagem recebida pelo site — Espaço Terapêutico Entrelinhas</h2>",
    `<p><strong>Nome:</strong> ${nomeSeguro}</p>`,
    `<p><strong>E-mail:</strong> ${emailSeguro}</p>`,
    "<p><strong>Mensagem:</strong></p>",
    `<p>${mensagemSegura}</p>`,
    "<hr />",
    "<p><small>Responda diretamente a este e-mail para falar com o visitante.</small></p>",
  ].join("\n");
}

/** Handler POST /api/contato executado automaticamente pelo Cloudflare Pages Functions. */
export async function onRequestPost(context: ContextoPages): Promise<Response> {
  let corpo: unknown;
  try {
    corpo = await context.request.json();
  } catch {
    return respostaJson({ ok: false, erro: "Formato de envio inválido." }, 400);
  }

  const validacao = validarPayloadContato(corpo);
  if (!validacao.valido) {
    return respostaJson({ ok: false, erro: validacao.erro }, 400);
  }

  // Bot detectado pelo honeypot: devolve sucesso silencioso sem consumir cota do Resend
  if (validacao.honeypot || !validacao.dados) {
    return respostaJson({ ok: true }, 200);
  }

  const apiKey = context.env.RESEND_API_KEY?.trim();
  const destino = context.env.CONTATO_EMAIL_DESTINO?.trim();
  const remetente = context.env.CONTATO_EMAIL_REMETENTE?.trim() || REMETENTE_PADRAO;

  if (!apiKey || !destino) {
    return respostaJson(
      { ok: false, erro: "Serviço de e-mail ainda não configurado no servidor." },
      500
    );
  }

  const { nome, email, mensagem } = validacao.dados;
  const textoPlano = [
    "Nova mensagem recebida pelo site — Espaço Terapêutico Entrelinhas",
    "",
    `Nome: ${nome}`,
    `E-mail: ${email}`,
    "",
    "Mensagem:",
    mensagem,
  ].join("\n");

  try {
    const respResend = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: remetente,
        to: [destino],
        reply_to: email,
        subject: `Nova mensagem pelo site — ${nome}`,
        text: textoPlano,
        html: montarHtmlEmailContato(validacao.dados),
      }),
    });

    if (!respResend.ok) {
      return respostaJson(
        { ok: false, erro: "Não foi possível entregar a mensagem no momento." },
        502
      );
    }

    return respostaJson({ ok: true }, 200);
  } catch {
    return respostaJson({ ok: false, erro: "Falha de comunicação com o serviço de e-mail." }, 502);
  }
}
