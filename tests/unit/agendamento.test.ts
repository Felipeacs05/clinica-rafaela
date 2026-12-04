/**
 * Testes unitários dos adaptadores de agendamento (demonstração e WhatsApp).
 */
import { describe, expect, it } from "vitest";
import { escolherAdaptadorAgendamento } from "@/lib/agendamento/escolher-adaptador";
import type { PedidoAgendamento } from "@/lib/agendamento/tipos";

const pedidoExemplo: PedidoAgendamento = {
  dia: 18,
  mesMinusculo: "junho",
  horario: "09h00",
  modalidade: "online",
  nome: "Maria Oliveira",
  whatsapp: "(75) 99999-8888",
  motivo: "Primeira conversa",
  consentimento: true,
};

describe("Adaptadores de agendamento", () => {
  it("escolhe adaptador de demonstração quando modo.demonstracao = true", async () => {
    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao: true },
      { whatsappE164: "5575999999999" }
    );
    const resultado = await adaptador.enviar(pedidoExemplo);
    expect(resultado).toEqual({
      ok: true,
      modo: "demonstracao",
      redirecionarPara: "/confirmacao",
    });
  });

  it("escolhe adaptador WhatsApp em produção com número válido e monta URL wa.me", async () => {
    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao: false },
      { whatsappE164: "5575999999999" }
    );
    const resultado = await adaptador.enviar(pedidoExemplo);
    expect(resultado.ok).toBe(true);
    expect(resultado.modo).toBe("whatsapp");
    expect(resultado.urlExterna).toContain("https://wa.me/5575999999999?text=");
    expect(decodeURIComponent(resultado.urlExterna ?? "")).toContain(
      "18 de junho • 09h00 (Online)"
    );
  });
});
