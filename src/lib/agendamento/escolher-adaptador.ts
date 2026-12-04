/**
 * Seleciona o adaptador de envio de agendamento conforme o modo do site e o telefone configurado.
 */
import type { ConfigModo, DadosClinica } from "@/config/esquemas";
import { criarAdaptadorDemonstracao } from "./adaptadores/demonstracao";
import { criarAdaptadorWhatsApp } from "./adaptadores/whatsapp";
import type { AdaptadorEnvio } from "./tipos";

export function escolherAdaptadorAgendamento(
  configModo: Pick<ConfigModo, "demonstracao">,
  dadosClinica: Pick<DadosClinica, "whatsappE164">,
  rotaConfirmacao: string = "/confirmacao"
): AdaptadorEnvio {
  if (!configModo.demonstracao && dadosClinica.whatsappE164) {
    return criarAdaptadorWhatsApp(dadosClinica.whatsappE164, rotaConfirmacao);
  }
  return criarAdaptadorDemonstracao(rotaConfirmacao);
}
