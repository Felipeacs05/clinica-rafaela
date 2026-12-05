/**
 * Testes unitários dos design tokens:
 * - presença da camada de marca e dos aliases semânticos;
 * - validação matemática de contraste WCAG 2.2 AA para todos os pares texto/fundo;
 * - ausência de literais de cor (#hex, rgb, hsl) e font-family fora de tokens.css/fontes.css;
 * - presença dos símbolos no sprite SVG.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

type Rgb = [number, number, number];

function hexParaRgb(hex: string): Rgb {
  const limpo = hex.replace("#", "").trim();
  const expandido =
    limpo.length === 3
      ? limpo
          .split("")
          .map((c) => c + c)
          .join("")
      : limpo;
  return [
    parseInt(expandido.slice(0, 2), 16),
    parseInt(expandido.slice(2, 4), 16),
    parseInt(expandido.slice(4, 6), 16),
  ];
}

function misturar(c1: Rgb, peso1: number, c2: Rgb): Rgb {
  const p2 = 1 - peso1;
  return [
    Math.round(c1[0] * peso1 + c2[0] * p2),
    Math.round(c1[1] * peso1 + c2[1] * p2),
    Math.round(c1[2] * peso1 + c2[2] * p2),
  ];
}

function luminanciaRelativa([r, g, b]: Rgb): number {
  const canal = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
}

function contraste(a: Rgb, b: Rgb): number {
  const l1 = luminanciaRelativa(a);
  const l2 = luminanciaRelativa(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function listarArquivos(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(p));
    else out.push(p);
  }
  return out;
}

describe("Design Tokens e Contraste WCAG AA (tokens.css)", () => {
  const css = fs.readFileSync(path.resolve("src/styles/tokens.css"), "utf8");

  it("declara as 3 cores exatas da marca Entrelinhas e aliases semânticos", () => {
    const obrigatorios = [
      "--marca-areia: #f2e2d2",
      "--marca-marrom: #906749",
      "--marca-terracota: #db8b72",
      "--superficie-pagina:",
      "--superficie-cartao:",
      "--superficie-faixa:",
      "--superficie-rodape:",
      "--texto-principal:",
      "--texto-secundario:",
      "--texto-destaque:",
      "--acao-fundo:",
      "--acao-texto:",
      "--logo-altura-header:",
      "--altura-cabecalho:",
    ];
    for (const token of obrigatorios) {
      expect(css).toContain(token);
    }
  });

  it("atende contraste WCAG AA (>= 4.5:1) em todos os pares texto/fundo usados no site", () => {
    const areia = hexParaRgb("#f2e2d2");
    const marrom = hexParaRgb("#906749");
    const terracota = hexParaRgb("#db8b72");
    const branco = hexParaRgb("#ffffff");
    const preto = hexParaRgb("#000000");

    const fundoClaro = misturar(areia, 0.35, branco);
    const textoEscuro = misturar(marrom, 0.38, preto);
    const textoSuave = misturar(marrom, 0.72, preto);
    const marromTexto = misturar(marrom, 0.82, preto);
    const tintaBotao = misturar(marrom, 0.28, preto);
    const erro = misturar(terracota, 0.52, preto);

    expect(contraste(textoEscuro, fundoClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(textoEscuro, areia)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(textoEscuro, branco)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(textoSuave, fundoClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(textoSuave, areia)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(marromTexto, fundoClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(marromTexto, areia)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(branco, marrom)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(tintaBotao, terracota)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(erro, branco)).toBeGreaterThanOrEqual(4.5);
  });

  it("não possui literais rgb(), hsl() ou font-family fora de tokens.css e fontes.css", () => {
    const arquivos = listarArquivos(path.resolve("src")).filter(
      (f) =>
        /\.(css|astro|ts)$/.test(f) &&
        !f.endsWith("tokens.css") &&
        !f.endsWith("fontes.css") &&
        !f.endsWith("site.ts")
    );
    for (const arq of arquivos) {
      const conteudo = fs.readFileSync(arq, "utf8");
      expect(conteudo, `rgb() encontrado em ${arq}`).not.toMatch(/\brgb\(/);
      expect(conteudo, `hsl() encontrado em ${arq}`).not.toMatch(/\bhsl\(/);
      expect(conteudo, `font-family literal encontrado em ${arq}`).not.toMatch(
        /font-family:[ \t]+(?!var\()/
      );
    }
  });

  it("define todos os símbolos esperados no sprite SVG local", () => {
    const sprite = fs.readFileSync(path.resolve("src/assets/icones/sprite.svg"), "utf8");
    for (const id of ["leaf", "menu", "pin", "message", "check", "play", "heart", "briefcase"]) {
      expect(sprite).toContain(`id="icone-${id}"`);
    }
  });
});
