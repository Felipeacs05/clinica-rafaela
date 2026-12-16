/**
 * Testes unitários do modelo de status de páginas (src/config/paginas.ts).
 */
import { describe, expect, it } from "vitest";
import { navegacao } from "@/config/navegacao";
import { listarPaginasPorStatus, paginas } from "@/config/paginas";

describe("Configuração de status das páginas (paginas.ts)", () => {
  it("mantém todas as páginas ativas na main, exceto blog em construção", () => {
    const ativas = listarPaginasPorStatus("ativa").map(([chave]) => chave);
    expect(ativas.sort()).toEqual([
      "agendamento",
      "atendimento",
      "confirmacao",
      "contato",
      "inicio",
      "sobre",
    ]);

    const emConstrucao = listarPaginasPorStatus("em-construcao").map(([chave]) => chave);
    expect(emConstrucao).toEqual(["blog"]);
  });

  it("registra todas as rotas do menu principal em paginas.ts", () => {
    const rotasRegistradas = new Set(Object.values(paginas).map((p) => p.rota));
    for (const item of navegacao.principal) {
      expect(rotasRegistradas.has(item.href), `Rota ${item.href} ausente em paginas.ts`).toBe(true);
    }
    expect(rotasRegistradas.has(navegacao.ctaCabecalho.href)).toBe(true);
  });
});
