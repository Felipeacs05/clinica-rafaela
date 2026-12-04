/**
 * Contratos do fluxo de envio de agendamento (desacoplado por adaptadores).
 */
export interface PedidoAgendamento {
  dia: number;
  mesMinusculo: string;
  horario: string;
  modalidade: "presencial" | "online";
  nome: string;
  whatsapp: string;
  motivo?: string;
  consentimento: boolean;
}

export interface ResultadoEnvio {
  ok: boolean;
  modo: "demonstracao" | "whatsapp";
  redirecionarPara: string;
  urlExterna?: string;
}

export interface AdaptadorEnvio {
  enviar(pedido: PedidoAgendamento): Promise<ResultadoEnvio>;
}
