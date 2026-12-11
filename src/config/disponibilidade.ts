/**
 * Preferências de agendamento (dias da semana, turnos e modalidades).
 * Modelo perene sem datas fixas: o visitante escolhe suas preferências e envia
 * a solicitação diretamente para o WhatsApp oficial da clínica.
 */
import { esquemaDisponibilidade } from "./esquemas";

export const disponibilidade = esquemaDisponibilidade.parse({
  titulo: "Preferência de dia e turno",
  legenda: "Escolha um ou mais dias da semana e o turno em que costuma ter mais disponibilidade.",
  tituloDias: "Melhores dias da semana",
  tituloTurnos: "Turno de preferência",
  diaInicialSelecionado: "segunda",
  turnoInicialSelecionado: "manha",
  modalidadeInicial: "presencial",
  diasSemana: [
    { id: "segunda", rotulo: "Segunda", sigla: "Seg" },
    { id: "terca", rotulo: "Terça", sigla: "Ter" },
    { id: "quarta", rotulo: "Quarta", sigla: "Qua" },
    { id: "quinta", rotulo: "Quinta", sigla: "Qui" },
    { id: "sexta", rotulo: "Sexta", sigla: "Sex" },
    { id: "sabado", rotulo: "Sábado", sigla: "Sáb" },
  ],
  turnos: [
    { id: "manha", rotulo: "Manhã", detalhe: "08h às 12h" },
    { id: "tarde", rotulo: "Tarde", detalhe: "13h às 18h" },
    { id: "noite", rotulo: "Noite", detalhe: "18h às 20h" },
  ],
  modalidades: [
    {
      id: "presencial",
      rotulo: "Presencial",
      nota: "Av. Getúlio Vargas, 792 — Centro, 6º andar, Sala 602, Feira de Santana.",
    },
    {
      id: "online",
      rotulo: "Online",
      nota: "Por videochamada, com privacidade e sigilo.",
    },
  ],
});
