/**
 * Seleciona o adaptador de envio de agendamento conforme o modo do site e o telefone configurado.
 */
import type { ConfigModo, DadosClinica } from "@/config/esquemas";
import { criarAdaptadorDemonstracao } from "./adaptadores/demonstracao";
import { criarAdaptadorWhatsApp } from "./adaptadores/whatsapp";
import type { AdaptadorEnvio } from "./tipos";

export interface OpcoesAdaptadorAgendamento extends Pick<ConfigModo, "demonstracao"> {
  whatsappDireto?: boolean;
}

export function escolherAdaptadorAgendamento(
  configModo: OpcoesAdaptadorAgendamento,
  dadosClinica: Pick<DadosClinica, "whatsappE164">,
  rotaConfirmacao: string = "/confirmacao"
): AdaptadorEnvio {
  if (dadosClinica.whatsappE164 && (configModo.whatsappDireto || !configModo.demonstracao)) {
    return criarAdaptadorWhatsApp(dadosClinica.whatsappE164, rotaConfirmacao);
  }
  return criarAdaptadorDemonstracao(rotaConfirmacao);
}
