/**
 * Testes unitários da montagem de URL do WhatsApp (src/lib/whatsapp.ts).
 */
import { describe, expect, it } from "vitest";
import { construirUrlWhatsApp } from "@/lib/whatsapp";

describe("construirUrlWhatsApp (src/lib/whatsapp.ts)", () => {
  it("retorna null em modo demonstração mesmo com número preenchido", () => {
    expect(
      construirUrlWhatsApp({ whatsappE164: "5575999999999" }, { demonstracao: true }, "Olá")
    ).toBeNull();
  });

  it("retorna null quando não há número E.164 configurado", () => {
    expect(construirUrlWhatsApp({ whatsappE164: null }, { demonstracao: false })).toBeNull();
  });

  it("monta URL wa.me codificada quando está em produção com número válido", () => {
    const url = construirUrlWhatsApp(
      { whatsappE164: "5575999999999" },
      { demonstracao: false },
      "Olá, gostaria de agendar."
    );
    expect(url).toBe("https://wa.me/5575999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar.");
  });
});
