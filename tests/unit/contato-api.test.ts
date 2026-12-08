import { afterEach, describe, expect, it, vi } from "vitest";
import {
  escaparHtml,
  montarHtmlEmailContato,
  onRequestPost,
  validarPayloadContato,
} from "../../functions/api/contato";

function criarRequisicao(corpo: unknown): Request {
  return new Request("https://clinica-rafaela.pages.dev/api/contato", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });
}

describe("Cloudflare Pages Function /api/contato", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("escapa caracteres HTML perigosos no corpo do e-mail", () => {
    expect(escaparHtml(`<script>alert("x")</script> & 'ok'`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;ok&#39;"
    );
  });

  it("monta HTML do e-mail preservando quebras de linha com segurança", () => {
    const html = montarHtmlEmailContato({
      nome: "Maria <Silva>",
      email: "maria@exemplo.com",
      mensagem: "Linha 1\nLinha 2",
    });

    expect(html).toContain("Maria &lt;Silva&gt;");
    expect(html).toContain("maria@exemplo.com");
    expect(html).toContain("Linha 1<br />Linha 2");
    expect(html).not.toContain("<Silva>");
  });

  it("valida payload correto e rejeita campos inválidos", () => {
    expect(
      validarPayloadContato({
        nome: "Ana Souza",
        email: "ana@exemplo.com",
        mensagem: "Gostaria de saber sobre horários disponíveis.",
        consentimento: true,
      })
    ).toEqual({
      valido: true,
      dados: {
        nome: "Ana Souza",
        email: "ana@exemplo.com",
        mensagem: "Gostaria de saber sobre horários disponíveis.",
      },
    });

    expect(
      validarPayloadContato({
        nome: "A",
        email: "ana@exemplo.com",
        mensagem: "Mensagem válida com mais de dez caracteres.",
        consentimento: true,
      }).valido
    ).toBe(false);

    expect(
      validarPayloadContato({
        nome: "Ana",
        email: "invalido",
        mensagem: "Mensagem válida com mais de dez caracteres.",
        consentimento: true,
      }).valido
    ).toBe(false);

    expect(
      validarPayloadContato({
        nome: "Ana",
        email: "ana@exemplo.com",
        mensagem: "Curta",
        consentimento: true,
      }).valido
    ).toBe(false);

    expect(
      validarPayloadContato({
        nome: "Ana",
        email: "ana@exemplo.com",
        mensagem: "Mensagem válida com mais de dez caracteres.",
        consentimento: false,
      }).valido
    ).toBe(false);
  });

  it("bloqueia silenciosamente (200) quando o honeypot é preenchido sem chamar o Resend", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");

    const resp = await onRequestPost({
      request: criarRequisicao({
        nome: "Bot",
        email: "bot@spam.com",
        mensagem: "Mensagem de spam automática.",
        consentimento: true,
        website: "https://spam.example",
      }),
      env: {
        RESEND_API_KEY: "re_teste",
        CONTATO_EMAIL_DESTINO: "teste@exemplo.com",
      },
    });

    expect(resp.status).toBe(200);
    expect(await resp.json()).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("retorna 400 para payload inválido", async () => {
    const resp = await onRequestPost({
      request: criarRequisicao({
        nome: "A",
        email: "invalido",
        mensagem: "Oi",
        consentimento: false,
      }),
      env: {
        RESEND_API_KEY: "re_teste",
        CONTATO_EMAIL_DESTINO: "teste@exemplo.com",
      },
    });

    expect(resp.status).toBe(400);
    const json = (await resp.json()) as { ok: boolean; erro: string };
    expect(json.ok).toBe(false);
    expect(json.erro).toBeTruthy();
  });

  it("retorna 500 se RESEND_API_KEY ou CONTATO_EMAIL_DESTINO não estiverem configurados", async () => {
    const resp = await onRequestPost({
      request: criarRequisicao({
        nome: "Maria Clara",
        email: "maria@exemplo.com",
        mensagem: "Gostaria de informações sobre atendimento presencial.",
        consentimento: true,
      }),
      env: {},
    });

    expect(resp.status).toBe(500);
    const json = (await resp.json()) as { ok: boolean; erro: string };
    expect(json.ok).toBe(false);
  });

  it("envia o e-mail para a API do Resend com reply_to e retorna 200", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));

    const resp = await onRequestPost({
      request: criarRequisicao({
        nome: "Maria Clara",
        email: "maria@exemplo.com",
        mensagem: "Olá, gostaria de agendar uma primeira conversa.",
        consentimento: true,
      }),
      env: {
        RESEND_API_KEY: "re_chave_secreta",
        CONTATO_EMAIL_DESTINO: "clinica@exemplo.com",
        CONTATO_EMAIL_REMETENTE: "Espaço Entrelinhas <onboarding@resend.dev>",
      },
    });

    expect(resp.status).toBe(200);
    expect(await resp.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init?.method).toBe("POST");
    expect((init?.headers as Record<string, string>).Authorization).toBe("Bearer re_chave_secreta");

    const payloadEnviado = JSON.parse(String(init?.body)) as Record<string, unknown>;
    expect(payloadEnviado.from).toBe("Espaço Entrelinhas <onboarding@resend.dev>");
    expect(payloadEnviado.to).toEqual(["clinica@exemplo.com"]);
    expect(payloadEnviado.reply_to).toBe("maria@exemplo.com");
    expect(payloadEnviado.subject).toContain("Maria Clara");
  });

  it("retorna 502 quando o Resend responde com erro", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ message: "Forbidden" }), { status: 403 })
    );

    const resp = await onRequestPost({
      request: criarRequisicao({
        nome: "Maria Clara",
        email: "maria@exemplo.com",
        mensagem: "Olá, gostaria de agendar uma primeira conversa.",
        consentimento: true,
      }),
      env: {
        RESEND_API_KEY: "re_chave_invalida",
        CONTATO_EMAIL_DESTINO: "clinica@exemplo.com",
      },
    });

    expect(resp.status).toBe(502);
    const json = (await resp.json()) as { ok: boolean; erro: string };
    expect(json.ok).toBe(false);
  });
});
