/**
 * Testes unitários de máscara, normalização e validação de telefone brasileiro (src/lib/telefone.ts).
 */
import { describe, expect, it } from "vitest";
import { aplicarMascaraTelefoneBr, normalizarTelefoneBr, validarTelefoneBr } from "@/lib/telefone";

describe("telefone brasileiro (src/lib/telefone.ts)", () => {
  it("aplica máscara progressivamente para 10 e 11 dígitos", () => {
    expect(aplicarMascaraTelefoneBr("75")).toBe("(75");
    expect(aplicarMascaraTelefoneBr("759999")).toBe("(75) 9999");
    expect(aplicarMascaraTelefoneBr("7533334444")).toBe("(75) 3333-4444");
    expect(aplicarMascaraTelefoneBr("75999999999")).toBe("(75) 99999-9999");
  });

  it("aceita telefones válidos com DDD entre 11 e 99 (10 ou 11 dígitos)", () => {
    expect(validarTelefoneBr("(75) 99999-8888")).toBe(true);
    expect(validarTelefoneBr("7532214455")).toBe(true);
    expect(normalizarTelefoneBr("+55 (75) 99999-8888")).toBe("75999998888");
  });

  it("rejeita números curtos, DDD inválido ou dígitos repetidos", () => {
    expect(validarTelefoneBr("123")).toBe(false);
    expect(validarTelefoneBr("(00) 99999-9999")).toBe(false);
    expect(validarTelefoneBr("(10) 99999-9999")).toBe(false);
    expect(validarTelefoneBr("11111111111")).toBe(false);
  });
});
