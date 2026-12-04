/**
 * Utilitários de máscara, normalização e validação de telefone brasileiro (WhatsApp).
 * Regras: DDD entre 11 e 99, 10 (fixo) ou 11 (celular) dígitos, sem sequências repetidas.
 */

/**
 * Remove qualquer caractere não numérico e limita a 11 dígitos (DDD + número).
 */
export function extrairDigitosTelefone(valor: string): string {
  return valor.replace(/\D/g, "").slice(0, 11);
}

/**
 * Aplica máscara progressiva brasileira: (75) 99999-9999 ou (75) 3333-4444.
 */
export function aplicarMascaraTelefoneBr(valor: string): string {
  const digitos = extrairDigitosTelefone(valor);
  if (digitos.length === 0) return "";
  if (digitos.length <= 2) return `(${digitos}`;
  if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  if (digitos.length <= 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

/**
 * Normaliza e valida telefone brasileiro. Retorna os dígitos limpos ou null se inválido.
 */
export function normalizarTelefoneBr(valor: string): string | null {
  const bruto = valor.replace(/\D/g, "");
  // Permite opcionalmente prefixo 55 quando vier colado com DDI
  const digitos = bruto.length >= 12 && bruto.startsWith("55") ? bruto.slice(2) : bruto;

  if (digitos.length !== 10 && digitos.length !== 11) {
    return null;
  }

  const ddd = Number(digitos.slice(0, 2));
  if (ddd < 11 || ddd > 99) {
    return null;
  }

  // Rejeita sequências triviais como 11111111111
  if (/^(\d)\1+$/.test(digitos)) {
    return null;
  }

  return digitos;
}

/**
 * Informa se o valor corresponde a um telefone/WhatsApp brasileiro válido.
 */
export function validarTelefoneBr(valor: string): boolean {
  return normalizarTelefoneBr(valor) !== null;
}
