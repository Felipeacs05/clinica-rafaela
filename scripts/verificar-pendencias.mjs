/**
 * Lista marcadores pendentes (TODO(figma-*), REVISAR-COM-PROFISSIONAL e placeholders [...])
 * no código-fonte. Quando executado com --modo-build e PUBLIC_MODO_DEMO=false,
 * falha o build de produção caso ainda exista qualquer pendência ou placeholder.
 */
import fs from "node:fs";
import path from "node:path";

const RAIZ_SRC = path.resolve(process.cwd(), "src");
const EXTENSOES = new Set([".ts", ".astro", ".md", ".css", ".mjs"]);
const modoBuild = process.argv.includes("--modo-build");
const modoProducao = process.env.PUBLIC_MODO_DEMO === "false";

const PADROES = [
  { tipo: "TODO_FIGMA", regex: /TODO\(figma-[A-Za-z0-9-]+\)/g },
  { tipo: "REVISAR", regex: /REVISAR-COM-PROFISSIONAL/g },
  {
    tipo: "PLACEHOLDER",
    regex:
      /\[(?:NOME|Nº|ENDEREÇO|ENDEREÇO COMPLETO|BAIRRO|CEP|DIAS E HORÁRIOS|NÚMERO COM DDD|E-MAIL|APRESENTAÇÃO DA TRAJETÓRIA PROFISSIONAL|INSTITUIÇÃO|FORMAÇÃO COMPLEMENTAR OU ESPECIALIZAÇÃO|ABORDAGEM)\]/g,
  },
];

/** @param {string} dir */
function listarArquivos(dir) {
  /** @type {string[]} */
  const resultados = [];
  if (!fs.existsSync(dir)) return resultados;

  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const completo = path.join(dir, entrada.name);
    if (entrada.isDirectory()) {
      resultados.push(...listarArquivos(completo));
    } else if (EXTENSOES.has(path.extname(entrada.name))) {
      resultados.push(completo);
    }
  }
  return resultados;
}

/** @type {Array<{tipo: string, arquivo: string, linha: number, trecho: string}>} */
const achados = [];

for (const arquivo of listarArquivos(RAIZ_SRC)) {
  const linhas = fs.readFileSync(arquivo, "utf-8").split(/\r?\n/);
  linhas.forEach((linha, indice) => {
    for (const padrao of PADROES) {
      const encontrados = linha.match(padrao.regex);
      if (!encontrados) continue;
      for (const trecho of encontrados) {
        achados.push({
          tipo: padrao.tipo,
          arquivo: path.relative(process.cwd(), arquivo),
          linha: indice + 1,
          trecho,
        });
      }
    }
  });
}

if (!modoBuild) {
  console.log(`Total de pendências encontradas em src/: ${achados.length}`);
  for (const item of achados) {
    console.log(`  [${item.tipo}] ${item.arquivo}:${item.linha} — ${item.trecho}`);
  }
  process.exit(0);
}

if (modoProducao && achados.length > 0) {
  console.error(
    `ERRO DE PRODUÇÃO (PUBLIC_MODO_DEMO=false): encontradas ${achados.length} pendências/placeholders em src/.`
  );
  for (const item of achados) {
    console.error(`  [${item.tipo}] ${item.arquivo}:${item.linha} — ${item.trecho}`);
  }
  process.exit(1);
}

console.log(
  modoProducao
    ? "OK: Build de produção liberado — nenhuma pendência ou placeholder encontrado."
    : `OK (modo demonstração): ${achados.length} pendências registradas (permitidas em demonstração).`
);
