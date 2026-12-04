/**
 * Testes unitários do gerador de calendário (src/lib/calendario.ts).
 */
import { describe, expect, it } from "vitest";
import { disponibilidade } from "@/config/disponibilidade";
import {
  formatarResumoSelecao,
  formatarTituloHorarios,
  gerarGradeMes,
  obterHorariosDoDia,
} from "@/lib/calendario";

describe("calendário (src/lib/calendario.ts)", () => {
  it("gera grade 7x5 (35 células) para Junho de 2026 com 5 vazias no final", () => {
    const grade = gerarGradeMes(disponibilidade);
    expect(grade).toHaveLength(35);
    expect(grade[0]?.dia).toBe(1);
    expect(grade[29]?.dia).toBe(30);
    expect(grade.slice(30).every((c) => c.dia === null)).toBe(true);
  });

  it("marca apenas os dias 16 e 18 como disponíveis", () => {
    const grade = gerarGradeMes(disponibilidade);
    const disponiveis = grade.filter((c) => c.disponivel).map((c) => c.dia);
    expect(disponiveis).toEqual([16, 18]);
  });

  it("retorna horários corretos por dia e formata título e resumo", () => {
    expect(obterHorariosDoDia(disponibilidade, 16)).toEqual(["10h30", "14h00"]);
    expect(obterHorariosDoDia(disponibilidade, 18)).toEqual(["09h00", "15h30"]);
    expect(obterHorariosDoDia(disponibilidade, 15)).toEqual([]);
    expect(formatarTituloHorarios(16, "junho")).toBe("Horários para 16 de junho");
    expect(formatarResumoSelecao(16, "junho", "10h30")).toBe("Seleção: 16 de junho • 10h30");
  });
});
