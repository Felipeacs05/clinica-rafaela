/**
 * Teste unitário inicial de sanidade para validar a configuração do Vitest.
 */
import { describe, expect, it } from "vitest";

describe("Sanidade do ambiente de testes unitários", () => {
  it("executa asserções básicas em TypeScript", () => {
    expect(1 + 1).toBe(2);
  });
});
