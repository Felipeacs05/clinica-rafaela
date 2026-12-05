/**
 * Garante coerência absoluta entre docs/identidade-visual/identidade.json e src/styles/tokens.css:
 * cada cor oficial do JSON deve aparecer em tokens.css com o mesmo HEX.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const identidade = JSON.parse(
  fs.readFileSync(path.resolve("docs/identidade-visual/identidade.json"), "utf8")
) as {
  cores: Record<string, { hex: string }>;
  tipografia: { corpo: { familia: string } };
};

const tokensCss = fs.readFileSync(path.resolve("src/styles/tokens.css"), "utf8");

describe("Coerência identidade.json ↔ tokens.css", () => {
  it("contém todas as cores oficiais da marca com o mesmo código HEX", () => {
    for (const [nome, info] of Object.entries(identidade.cores)) {
      const hexEsperado = info.hex.toLowerCase();
      expect(tokensCss.toLowerCase()).toContain(`--marca-${nome}: ${hexEsperado};`);
    }
  });

  it("declara a família tipográfica oficial da marca (Poppins)", () => {
    expect(identidade.tipografia.corpo.familia.toLowerCase()).toBe("poppins");
    expect(tokensCss.toLowerCase()).toContain("--fonte-texto: poppins");
    expect(tokensCss.toLowerCase()).toContain("--fonte-titulo: poppins");
  });
});
