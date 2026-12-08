/**
 * Testes unitários dos adaptadores de agendamento (demonstração e WhatsApp).
 */
import { describe, expect, it } from "vitest";
import { escolherAdaptadorAgendamento } from "@/lib/agendamento/escolher-adaptador";
import type { PedidoAgendamento } from "@/lib/agendamento/tipos";

const pedidoExemplo: PedidoAgendamento = {
  diasPreferencia: ["Segunda", "Quarta"],
  turno: "Manhã",
  modalidade: "online",
  nome: "Maria Oliveira",
  whatsapp: "(75) 99999-8888",
  motivo: "Primeira conversa",
  consentimento: true,
};

describe("Adaptadores de agendamento", () => {
  it("escolhe adaptador de demonstração quando demonstracao = true e whatsappDireto não está ativo", async () => {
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

  it("escolhe adaptador WhatsApp quando whatsappDireto = true ou em produção e monta URL wa.me", async () => {
    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao: true, whatsappDireto: true },
      { whatsappE164: "5575992719233" }
    );
    const resultado = await adaptador.enviar(pedidoExemplo);
    expect(resultado.ok).toBe(true);
    expect(resultado.modo).toBe("whatsapp");
    expect(resultado.urlExterna).toContain("https://wa.me/5575992719233?text=");
    expect(decodeURIComponent(resultado.urlExterna ?? "")).toContain(
      "Segunda, Quarta • Manhã (Online)"
    );
  });
});
