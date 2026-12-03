/**
 * Verifica que nenhuma cor hexadecimal (#RGB, #RRGGBB, #RRGGBBAA) apareça em arquivos
 * de estilo ou componentes fora de src/styles/tokens.css.
 * Garante a arquitetura de tokens centralizados para troca rápida de tema.
 */
import fs from "node:fs";
import path from "node:path";

const RAIZ_SRC = path.resolve(process.cwd(), "src");
const ARQUIVO_PERMITIDO = path.resolve(RAIZ_SRC, "styles", "tokens.css");
const EXTENSOES = new Set([".css", ".astro", ".ts", ".mjs"]);
const REGEX_HEX = /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;

// Ignora SVGs de placeholder (imagens temporárias) e ícones SVG
const DIRETORIOS_IGNORADOS = new Set(["assets"]);

/** @param {string} dir */
function listarArquivos(dir) {
  /** @type {string[]} */
  const resultados = [];
  if (!fs.existsSync(dir)) return resultados;

  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entrada.isDirectory()) {
      if (DIRETORIOS_IGNORADOS.has(entrada.name)) continue;
      resultados.push(...listarArquivos(path.join(dir, entrada.name)));
    } else if (EXTENSOES.has(path.extname(entrada.name))) {
      resultados.push(path.join(dir, entrada.name));
    }
  }
  return resultados;
}

const violacoes = [];

for (const arquivo of listarArquivos(RAIZ_SRC)) {
  if (path.resolve(arquivo) === ARQUIVO_PERMITIDO) continue;

  const conteudo = fs.readFileSync(arquivo, "utf-8");
  const linhas = conteudo.split(/\r?\n/);

  linhas.forEach((linha, indice) => {
    // Permite meta theme-color explícito com marcador de exceção documentado
    if (linha.includes("hex-permitido:")) return;
    const semComentarios = linha.replace(/\/\/.*$/, "").replace(/\/\*.*?\*\//g, "");
    const encontrados = semComentarios.match(REGEX_HEX);
    if (!encontrados) return;

    for (const cor of encontrados) {
      // Ignora âncoras de URL (#primeiros-passos etc. já não casam com hex puro, mas evita falsos positivos em IDs hex curtos após href=" ou url(#)
      if (new RegExp(`(?:href|id|xlink:href)=["'][^"']*${cor}`).test(semComentarios)) continue;
      violacoes.push({
        arquivo: path.relative(process.cwd(), arquivo),
        linha: indice + 1,
        cor,
      });
    }
  });
}

if (violacoes.length > 0) {
  console.error("ERRO: Cores hexadecimais encontradas fora de src/styles/tokens.css:");
  for (const v of violacoes) {
    console.error(`  - ${v.arquivo}:${v.linha} → ${v.cor}`);
  }
  process.exit(1);
}

console.log("OK: Nenhuma cor hexadecimal encontrada fora de src/styles/tokens.css.");
