/**
 * Utilitários puros para formatação das preferências de agendamento (dias da semana e turno).
 */
import type { ConfigDisponibilidade } from "@/config/esquemas";

/**
 * Retorna o rótulo legível de um dia da semana a partir do seu id.
 */
export function obterRotuloDia(config: ConfigDisponibilidade, diaId: string): string {
  return config.diasSemana.find((d) => d.id === diaId)?.rotulo ?? diaId;
}

/**
 * Retorna o rótulo legível de um turno a partir do seu id.
 */
export function obterRotuloTurno(config: ConfigDisponibilidade, turnoId: string): string {
  return config.turnos.find((t) => t.id === turnoId)?.rotulo ?? turnoId;
}

/**
 * Formata o resumo em tempo real da seleção: "Seleção: Segunda, Quarta • Manhã".
 */
export function formatarResumoPreferencia(diasRotulos: string[], turnoRotulo: string): string {
  const diasTexto = diasRotulos.length > 0 ? diasRotulos.join(", ") : "A combinar";
  return `Seleção: ${diasTexto} • ${turnoRotulo}`;
}
