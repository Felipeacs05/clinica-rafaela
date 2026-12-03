/**
 * Dados de disponibilidade da página Agendamento.
 * Separado como dado puro (não markup) para permitir troca rápida de mês, dias e horários.
 *
 * Refs: ESPECIFICACAO-FIGMA.md 5.4 · DECISAO(D3) · Pendência P7
 */
import { esquemaDisponibilidade } from "./esquemas";

export const disponibilidade = esquemaDisponibilidade.parse({
  ano: 2026,
  mesIndice: 5, // Junho (0-indexed)
  mesTitulo: "Junho de 2026",
  mesMinusculo: "junho",
  legendaDemo: "Agenda demonstrativa • escolha 16 ou 18",
  legendaProducao: "Escolha um dia disponível para sugerir sua preferência",
  totalDiasNoMes: 30,
  deslocamentoInicialSegunda: 0, // 1º de junho de 2026 cai em uma segunda-feira
  cabecalhoSemana: ["S", "T", "Q", "Q", "S", "S", "D"],
  diaInicialSelecionado: 16,
  horarioInicialSelecionado: "10h30",
  modalidadeInicial: "presencial",
  diasDisponiveis: [
    {
      dia: 16,
      horarios: ["10h30", "14h00"],
    },
    {
      dia: 18,
      // TODO(figma-P7): horários padrão para o dia 18 (não abertos no Figma)
      horarios: ["09h00", "15h30"],
    },
  ],
  modalidades: [
    {
      id: "presencial",
      rotulo: "Presencial",
      nota: "Em Feira de Santana, em um espaço reservado.",
    },
    {
      id: "online",
      rotulo: "Online",
      // TODO(figma-P7): nota padrão para a modalidade Online
      nota: "Por videochamada, com privacidade e sigilo.",
    },
  ],
});
