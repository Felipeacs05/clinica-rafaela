/**
 * Testes unitários da função interpolar (src/lib/texto.ts).
 */
import { describe, expect, it } from "vitest";
import { clinica } from "@/config/site";
import { interpolar } from "@/lib/texto";

describe("interpolar (src/lib/texto.ts)", () => {
  it("substitui marcadores da clínica corretamente", () => {
    const resultado = interpolar("Sou {nome}, psicóloga, CRP {crp}.", clinica);
    expect(resultado).toBe("Sou Rafaela Amorim, psicóloga, CRP 03/8012.");
  });

  it("reflete alteração de clinica.nome sem alterar o template", () => {
    const resultado = interpolar("© {nome} • Psicologia com ética, respeito e sigilo.", {
      ...clinica,
      nome: "Dra. Clara Mendes",
    });
    expect(resultado).toBe("© Dra. Clara Mendes • Psicologia com ética, respeito e sigilo.");
  });

  it("suporta variáveis extras como tempo de leitura", () => {
    const resultado = interpolar(
      "Por psicóloga {primeiroNome} • CRP {crp} • {tempo} min de leitura",
      clinica,
      { tempo: 4 }
    );
    expect(resultado).toBe("Por psicóloga Rafaela • CRP 03/8012 • 4 min de leitura");
  });

  it("mantém marcadores desconhecidos intactos", () => {
    expect(interpolar("Texto com {desconhecido}", clinica)).toBe("Texto com {desconhecido}");
  });
});
