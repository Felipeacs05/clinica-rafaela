/**
 * Testes unitários do modelo de status de páginas (src/config/paginas.ts).
 */
import { describe, expect, it } from "vitest";
import { navegacao } from "@/config/navegacao";
import { listarPaginasPorStatus, paginas } from "@/config/paginas";

describe("Configuração de status das páginas (paginas.ts)", () => {
  it("mantém todas as 7 páginas com status 'ativa' na branch do blog", () => {
    const ativas = listarPaginasPorStatus("ativa").map(([chave]) => chave);
    expect(ativas.sort()).toEqual([
      "agendamento",
      "atendimento",
      "blog",
      "confirmacao",
      "contato",
      "inicio",
      "sobre",
    ]);
  });

  it("registra todas as rotas do menu principal em paginas.ts", () => {
    const rotasRegistradas = new Set(Object.values(paginas).map((p) => p.rota));
    for (const item of navegacao.principal) {
      expect(rotasRegistradas.has(item.href), `Rota ${item.href} ausente em paginas.ts`).toBe(true);
    }
    expect(rotasRegistradas.has(navegacao.ctaCabecalho.href)).toBe(true);
  });
});
