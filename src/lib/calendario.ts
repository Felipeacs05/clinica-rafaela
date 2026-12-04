/**
 * Utilitários puros para geração da grade mensal e textos dinâmicos do calendário
 * a partir dos dados de src/config/disponibilidade.ts.
 */
import type { ConfigDisponibilidade } from "@/config/esquemas";

export interface CelulaCalendario {
  dia: number | null;
  disponivel: boolean;
  horarios: string[];
}

/**
 * Gera a grade de 7 colunas (múltiplo de 7 células) começando na segunda-feira.
 */
export function gerarGradeMes(config: ConfigDisponibilidade): CelulaCalendario[] {
  const mapaDisponiveis = new Map<number, string[]>();
  for (const item of config.diasDisponiveis) {
    mapaDisponiveis.set(item.dia, [...item.horarios]);
  }

  const celulas: CelulaCalendario[] = [];

  for (let i = 0; i < config.deslocamentoInicialSegunda; i++) {
    celulas.push({ dia: null, disponivel: false, horarios: [] });
  }

  for (let dia = 1; dia <= config.totalDiasNoMes; dia++) {
    const horarios = mapaDisponiveis.get(dia) ?? [];
    celulas.push({
      dia,
      disponivel: horarios.length > 0,
      horarios,
    });
  }

  const resto = celulas.length % 7;
  if (resto !== 0) {
    for (let i = 0; i < 7 - resto; i++) {
      celulas.push({ dia: null, disponivel: false, horarios: [] });
    }
  }

  return celulas;
}

/**
 * Retorna os horários configurados para um dia específico do mês.
 */
export function obterHorariosDoDia(config: ConfigDisponibilidade, dia: number): string[] {
  const encontrado = config.diasDisponiveis.find((d) => d.dia === dia);
  return encontrado ? [...encontrado.horarios] : [];
}

/**
 * Formata o subtítulo de horários do calendário: "Horários para 16 de junho".
 */
export function formatarTituloHorarios(dia: number, mesMinusculo: string): string {
  return `Horários para ${dia} de ${mesMinusculo}`;
}

/**
 * Formata o resumo em tempo real da seleção: "Seleção: 16 de junho • 10h30".
 */
export function formatarResumoSelecao(dia: number, mesMinusculo: string, horario: string): string {
  return `Seleção: ${dia} de ${mesMinusculo} • ${horario}`;
}
