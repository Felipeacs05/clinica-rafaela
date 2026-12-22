/**
 * Interatividade do formulário de contato (/contato).
 * Validação acessível (aria-invalid + aria-live), proteção honeypot,
 * zero envio em modo demo local e envio real via POST /api/contato quando ativado.
 *
 * Lê textos e flag de envio via atributos data-* do formulário para evitar
 * empacotar Zod no bundle de cliente.
 */

interface ConfigFormularioContato {
  botaoEnviar: string;
  botaoEnviando: string;
  sucessoDemo: string;
  sucessoProducao: string;
  erroEnvio: string;
  erros: {
    nome: string;
    email: string;
    mensagem: string;
    consentimento: string;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function definirErro(campo: HTMLInputElement | HTMLTextAreaElement, mensagem: string): void {
  const erroEl = document.getElementById(`${campo.id}-erro`);
  if (mensagem) {
    campo.setAttribute("aria-invalid", "true");
    if (erroEl) {
      erroEl.textContent = mensagem;
      erroEl.hidden = false;
    }
  } else {
    campo.removeAttribute("aria-invalid");
    if (erroEl) {
      erroEl.textContent = "";
      erroEl.hidden = true;
    }
  }
}

export function iniciarFormularioContato(): void {
  const form = document.querySelector<HTMLFormElement>("#formulario-contato");
  if (!form) return;

  const nome = form.querySelector<HTMLInputElement>("#contato-nome");
  const email = form.querySelector<HTMLInputElement>("#contato-email");
  const mensagem = form.querySelector<HTMLTextAreaElement>("#contato-mensagem");
  const consentimento = form.querySelector<HTMLInputElement>("#contato-consentimento");
  const honeypot = form.querySelector<HTMLInputElement>("#contato-website");
  const botao = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const statusEl = form.querySelector<HTMLElement>("#contato-status");

  if (!nome || !email || !mensagem || !consentimento || !botao || !statusEl) return;

  const envioReal = form.dataset.envioReal === "true";
  const configBruta = form.dataset.config;
  if (!configBruta) return;

  const config = JSON.parse(configBruta) as ConfigFormularioContato;
  const erros = config.erros;

  const validar = (): (HTMLInputElement | HTMLTextAreaElement) | null => {
    let primeiroInvalido: HTMLInputElement | HTMLTextAreaElement | null = null;

    if (nome.value.trim().length < 2) {
      definirErro(nome, erros.nome);
      primeiroInvalido ??= nome;
    } else {
      definirErro(nome, "");
    }

    if (!EMAIL_RE.test(email.value.trim())) {
      definirErro(email, erros.email);
      primeiroInvalido ??= email;
    } else {
      definirErro(email, "");
    }

    if (mensagem.value.trim().length < 10) {
      definirErro(mensagem, erros.mensagem);
      primeiroInvalido ??= mensagem;
    } else {
      definirErro(mensagem, "");
    }

    if (!consentimento.checked) {
      definirErro(consentimento, erros.consentimento);
      primeiroInvalido ??= consentimento;
    } else {
      definirErro(consentimento, "");
    }

    return primeiroInvalido;
  };

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();

    // Proteção honeypot: bots que preenchem o campo oculto são bloqueados silenciosamente
    if (honeypot && honeypot.value.trim().length > 0) {
      statusEl.textContent = "";
      statusEl.hidden = true;
      statusEl.dataset.estado = "bloqueado";
      return;
    }

    const primeiroErro = validar();
    if (primeiroErro) {
      statusEl.textContent = "Verifique os campos destacados antes de enviar.";
      statusEl.dataset.estado = "erro";
      statusEl.hidden = false;
      primeiroErro.focus();
      return;
    }

    botao.disabled = true;
    botao.textContent = config.botaoEnviando;

    if (!envioReal) {
      statusEl.textContent = config.sucessoDemo;
      statusEl.dataset.estado = "sucesso";
      statusEl.hidden = false;
      form.reset();
      botao.disabled = false;
      botao.textContent = config.botaoEnviar;
      return;
    }

    try {
      const resposta = await fetch("/api/contato", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nome: nome.value.trim(),
          email: email.value.trim(),
          mensagem: mensagem.value.trim(),
          consentimento: consentimento.checked,
          website: honeypot?.value ?? "",
        }),
      });

      const dados = (await resposta.json().catch(() => null)) as {
        ok?: boolean;
        erro?: string;
      } | null;

      if (resposta.ok && dados?.ok) {
        statusEl.textContent = config.sucessoProducao;
        statusEl.dataset.estado = "sucesso";
        statusEl.hidden = false;
        form.reset();
      } else {
        statusEl.textContent = dados?.erro || config.erroEnvio;
        statusEl.dataset.estado = "erro";
        statusEl.hidden = false;
      }
    } catch {
      statusEl.textContent = config.erroEnvio;
      statusEl.dataset.estado = "erro";
      statusEl.hidden = false;
    } finally {
      botao.disabled = false;
      botao.textContent = config.botaoEnviar;
    }
  });
}

iniciarFormularioContato();
