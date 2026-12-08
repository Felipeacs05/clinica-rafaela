/**
 * Adaptador via WhatsApp (wa.me): não armazena dados em servidor,
 * monta uma mensagem cordial com as preferências selecionadas e direciona para o WhatsApp oficial.
 */
import { construirUrlWhatsApp } from "@/lib/whatsapp";
import type { AdaptadorEnvio, PedidoAgendamento, ResultadoEnvio } from "../tipos";

/**
 * Gera a mensagem pré-preenchida para o contato inicial por WhatsApp.
 */
export function montarMensagemAgendamento(pedido: PedidoAgendamento): string {
  const modalidadeRotulo = pedido.modalidade === "online" ? "Online" : "Presencial";
  const diasTexto =
    pedido.diasPreferencia.length > 0 ? pedido.diasPreferencia.join(", ") : "A combinar";

  const linhas = [
    `Olá, Rafaela! Gostaria de agendar uma primeira conversa.`,
    `Nome: ${pedido.nome}`,
    `WhatsApp: ${pedido.whatsapp}`,
    `Preferência: ${diasTexto} • ${pedido.turno} (${modalidadeRotulo})`,
  ];

  if (pedido.motivo && pedido.motivo.trim().length > 0) {
    linhas.push(`Observação: ${pedido.motivo.trim()}`);
  }

  return linhas.join("\n");
}

export function criarAdaptadorWhatsApp(
  whatsappE164: string,
  rotaConfirmacao: string = "/confirmacao"
): AdaptadorEnvio {
  return {
    async enviar(pedido: PedidoAgendamento): Promise<ResultadoEnvio> {
      const mensagem = montarMensagemAgendamento(pedido);
      const url = construirUrlWhatsApp({ whatsappE164 }, { demonstracao: false }, mensagem);

      return {
        ok: Boolean(url),
        modo: "whatsapp",
        redirecionarPara: rotaConfirmacao,
        urlExterna: url ?? undefined,
      };
    },
  };
}
