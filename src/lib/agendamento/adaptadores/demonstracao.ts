/**
 * Adaptador de demonstração: não faz nenhuma requisição de rede e não envia dados pessoais.
 * Apenas encaminha para /confirmacao (modo padrão do protótipo).
 */
import type { AdaptadorEnvio, PedidoAgendamento, ResultadoEnvio } from "../tipos";

export function criarAdaptadorDemonstracao(
  rotaConfirmacao: string = "/confirmacao"
): AdaptadorEnvio {
  return {
    async enviar(_pedido: PedidoAgendamento): Promise<ResultadoEnvio> {
      return {
        ok: true,
        modo: "demonstracao",
        redirecionarPara: rotaConfirmacao,
      };
    },
  };
}
