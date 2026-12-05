/**
 * Garante que todos os arquivos de logo/submarca em src/assets/marca/ possuem margem
 * transparente >= 2% em todos os 4 lados (nenhum pixel de arte toca as bordas).
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import { verificarMargemImagem } from "../../scripts/validar-margem-logo.mjs";

const ARQUIVOS_MARCA = [
  "src/assets/marca/logo-principal-colorida.png",
  "src/assets/marca/logo-principal-negativa.png",
  "src/assets/marca/logo-principal-mono.png",
  "src/assets/marca/submarca.png",
  "src/assets/marca/marca-dagua-01.png",
];

describe("Assets da marca (margem de segurança >= 2%)", () => {
  for (const rel of ARQUIVOS_MARCA) {
    it(`${rel} não toca nenhuma borda e mantém margem >= 2%`, async () => {
      const res = await verificarMargemImagem(path.resolve(rel));
      expect(res.margemEsquerda).toBeGreaterThanOrEqual(0.02);
      expect(res.margemDireita).toBeGreaterThanOrEqual(0.02);
      expect(res.margemTopo).toBeGreaterThanOrEqual(0.02);
      expect(res.margemBase).toBeGreaterThanOrEqual(0.02);
      expect(res.ok).toBe(true);
    });
  }
});
