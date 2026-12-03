/**
 * Gerenciamento de consentimento de cookies (LGPD) em localStorage.
 * Chave padronizada: "consentimento-cookies".
 */
export const CHAVE_CONSENTIMENTO = "consentimento-cookies";

export type DecisaoConsentimento = "recusado" | "aceito";

export interface RegistroConsentimento {
  decisao: DecisaoConsentimento;
  data: string;
}

/**
 * Lê o registro salvo de consentimento no storage informado (padrão: window.localStorage).
 */
export function lerConsentimento(storage?: Pick<Storage, "getItem">): RegistroConsentimento | null {
  const alvo = storage ?? (typeof localStorage !== "undefined" ? localStorage : undefined);
  if (!alvo) return null;

  try {
    const bruto = alvo.getItem(CHAVE_CONSENTIMENTO);
    if (!bruto) return null;

    const analisado = JSON.parse(bruto) as Partial<RegistroConsentimento>;
    if (
      (analisado.decisao === "aceito" || analisado.decisao === "recusado") &&
      typeof analisado.data === "string"
    ) {
      return { decisao: analisado.decisao, data: analisado.data };
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Salva a decisão do usuário com carimbo de data ISO-8601.
 */
export function salvarConsentimento(
  decisao: DecisaoConsentimento,
  storage?: Pick<Storage, "setItem">,
  dataIso: string = new Date().toISOString()
): RegistroConsentimento {
  const registro: RegistroConsentimento = { decisao, data: dataIso };
  const alvo = storage ?? (typeof localStorage !== "undefined" ? localStorage : undefined);
  if (alvo) {
    try {
      alvo.setItem(CHAVE_CONSENTIMENTO, JSON.stringify(registro));
    } catch {
      // Storage indisponível (modo privado estrito) — segue sem falhar
    }
  }
  return registro;
}

/**
 * Informa se scripts/cookies opcionais estão autorizados.
 */
export function podeCarregarOpcionais(storage?: Pick<Storage, "getItem">): boolean {
  return lerConsentimento(storage)?.decisao === "aceito";
}
