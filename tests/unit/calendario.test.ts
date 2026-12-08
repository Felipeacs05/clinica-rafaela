/**
 * Testes unitários dos utilitários de preferência de agendamento (src/lib/calendario.ts).
 */
import { describe, expect, it } from "vitest";
import { disponibilidade } from "@/config/disponibilidade";
import { formatarResumoPreferencia, obterRotuloDia, obterRotuloTurno } from "@/lib/calendario";

describe("preferências de agendamento (src/lib/calendario.ts)", () => {
  it("resolve rótulos legíveis para dias da semana e turnos", () => {
    expect(obterRotuloDia(disponibilidade, "segunda")).toBe("Segunda");
    expect(obterRotuloDia(disponibilidade, "quarta")).toBe("Quarta");
    expect(obterRotuloTurno(disponibilidade, "manha")).toBe("Manhã");
    expect(obterRotuloTurno(disponibilidade, "tarde")).toBe("Tarde");
  });

  it("formata o resumo da seleção com um ou múltiplos dias e turno", () => {
    expect(formatarResumoPreferencia(["Segunda"], "Manhã")).toBe("Seleção: Segunda • Manhã");
    expect(formatarResumoPreferencia(["Segunda", "Quarta"], "Tarde")).toBe(
      "Seleção: Segunda, Quarta • Tarde"
    );
    expect(formatarResumoPreferencia([], "Noite")).toBe("Seleção: A combinar • Noite");
  });
});
