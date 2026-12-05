/**
 * Interatividade do formulário de contato (/contato).
 * Validação acessível (aria-invalid + aria-live), proteção honeypot e zero envio em modo demo.
 */
import { clinica, modo } from "@/config/site";
import { conteudoContato } from "@/content/paginas/contato";
import { construirUrlWhatsApp } from "@/lib/whatsapp";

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

  const erros = conteudoContato.formulario.erros;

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

  form.addEventListener("submit", (ev) => {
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
    botao.textContent = conteudoContato.formulario.botaoEnviando;

    if (modo.demonstracao) {
      statusEl.textContent = conteudoContato.formulario.sucessoDemo;
      statusEl.dataset.estado = "sucesso";
      statusEl.hidden = false;
      form.reset();
      botao.disabled = false;
      botao.textContent = conteudoContato.formulario.botaoEnviar;
      return;
    }

    const texto = `Olá, ${clinica.primeiroNome}. Meu nome é ${nome.value.trim()} (${email.value.trim()}). ${mensagem.value.trim()}`;
    const urlWpp = construirUrlWhatsApp(clinica, modo, texto);
    if (urlWpp) {
      window.open(urlWpp, "_blank", "noopener,noreferrer");
    }
    statusEl.textContent = conteudoContato.formulario.sucessoProducao;
    statusEl.dataset.estado = "sucesso";
    statusEl.hidden = false;
    form.reset();
    botao.disabled = false;
    botao.textContent = conteudoContato.formulario.botaoEnviar;
  });
}

iniciarFormularioContato();
