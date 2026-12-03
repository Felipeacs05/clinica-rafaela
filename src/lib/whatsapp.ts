/**
 * Construção segura de links do WhatsApp (wa.me) respeitando o modo demonstração.
 */
import type { ConfigModo, DadosClinica } from "@/config/esquemas";

/**
 * Retorna a URL https://wa.me/... quando o site está fora do modo demonstração
 * e possui número E.164 válido; caso contrário, retorna null (sinalizando abertura do diálogo).
 */
export function construirUrlWhatsApp(
  dadosClinica: Pick<DadosClinica, "whatsappE164">,
  configModo: Pick<ConfigModo, "demonstracao">,
  mensagem?: string
): string | null {
  if (configModo.demonstracao || !dadosClinica.whatsappE164) {
    return null;
  }

  const base = `https://wa.me/${dadosClinica.whatsappE164}`;
  if (!mensagem) return base;

  return `${base}?text=${encodeURIComponent(mensagem)}`;
}
