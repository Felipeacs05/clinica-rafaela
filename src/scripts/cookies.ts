/**
 * Controla a exibição do aviso de cookies na primeira visita e persiste a decisão
 * do usuário em localStorage (chave "consentimento-cookies").
 */
import { lerConsentimento, salvarConsentimento } from "@/lib/consentimento";

export function inicializarCookies(): void {
  const aviso = document.getElementById("aviso-cookies");
  if (!aviso) return;

  const existente = lerConsentimento();
  if (existente) {
    aviso.hidden = true;
    document.body.classList.remove("cookies-visivel");
    return;
  }

  aviso.hidden = false;
  document.body.classList.add("cookies-visivel");

  const botaoRecusar = aviso.querySelector<HTMLElement>('[data-acao="recusar-cookies"]');
  const botaoAceitar = aviso.querySelector<HTMLElement>('[data-acao="aceitar-cookies"]');

  const finalizar = (decisao: "recusado" | "aceito") => {
    salvarConsentimento(decisao);
    aviso.hidden = true;
    document.body.classList.remove("cookies-visivel");
  };

  botaoRecusar?.addEventListener("click", () => finalizar("recusado"));
  botaoAceitar?.addEventListener("click", () => finalizar("aceito"));
}

inicializarCookies();
