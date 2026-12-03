/**
 * Testes unitários dos design tokens e do sprite SVG de ícones.
 * Garante que todas as variáveis primitivas, aliases semânticos, escala tipográfica
 * e símbolos de ícones exigidos pela especificação do Figma existam.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const TOKENS_CSS = fs.readFileSync(path.resolve(process.cwd(), "src/styles/tokens.css"), "utf-8");
const SPRITE_SVG = fs.readFileSync(
  path.resolve(process.cwd(), "src/assets/icones/sprite.svg"),
  "utf-8"
);

describe("Design tokens (src/styles/tokens.css)", () => {
  const primitivasObrigatorias = [
    "--cor-creme",
    "--cor-branco",
    "--cor-grafite",
    "--cor-secundario",
    "--cor-verde-escuro",
    "--cor-verde-claro",
    "--cor-terracota",
    "--cor-tinta-botao",
    "--cor-borda",
    "--cor-argila-clara",
    "--cor-salvia",
    "--cor-erro",
  ];

  const aliasesObrigatorios = [
    "--superficie-pagina",
    "--superficie-cartao",
    "--superficie-faixa",
    "--superficie-rodape",
    "--superficie-painel",
    "--texto-principal",
    "--texto-secundario",
    "--texto-destaque",
    "--texto-sobre-rodape",
    "--acao-fundo",
    "--acao-texto",
    "--acao-contorno-borda",
    "--acao-contorno-texto",
    "--borda-padrao",
  ];

  const tamanhosObrigatorios = [
    16, 18, 20, 22, 24, 25, 26, 28, 30, 32, 34, 36, 38, 40, 44, 48, 60, 68,
  ].map((n) => `--tipo-tamanho-${n}`);

  it("declara todas as variáveis primitivas de cor do Figma", () => {
    for (const token of primitivasObrigatorias) {
      expect(TOKENS_CSS).toContain(`${token}:`);
    }
  });

  it("declara todos os aliases semânticos exigidos", () => {
    for (const token of aliasesObrigatorios) {
      expect(TOKENS_CSS).toContain(`${token}:`);
    }
  });

  it("declara toda a escala tipográfica fixa e variáveis de fontes", () => {
    expect(TOKENS_CSS).toContain("--fonte-titulo:");
    expect(TOKENS_CSS).toContain("--fonte-texto:");
    for (const token of tamanhosObrigatorios) {
      expect(TOKENS_CSS).toContain(`${token}:`);
    }
  });

  it("declara breakpoints e raios do sistema visual", () => {
    for (const token of [
      "--bp-tablet",
      "--bp-desktop",
      "--bp-largo",
      "--container-max",
      "--raio-pilula",
      "--raio-cartao",
      "--raio-foto",
      "--arco-hero",
      "--arco-retrato",
    ]) {
      expect(TOKENS_CSS).toContain(`${token}:`);
    }
  });
});

describe("Sprite SVG de ícones (src/assets/icones/sprite.svg)", () => {
  const iconesObrigatorios = [
    "leaf",
    "play",
    "check",
    "pin",
    "message",
    "menu",
    "wind",
    "sprout",
    "heart",
    "shield",
    "briefcase",
    "compass",
  ];

  it("contém todos os símbolos exigidos pelo protótipo", () => {
    for (const icone of iconesObrigatorios) {
      expect(SPRITE_SVG).toContain(`id="icone-${icone}"`);
    }
  });
});
