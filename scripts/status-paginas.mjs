/**
 * Imprime a tabela página × rota × status × branch esperada a partir de src/config/paginas.ts.
 */
import fs from "node:fs";
import path from "node:path";

const arquivo = fs.readFileSync(path.resolve("src/config/paginas.ts"), "utf8");
const regex =
  /(\w+):\s*\{\s*rota:\s*"([^"]+)",\s*titulo:\s*"([^"]+)",\s*status:\s*"([^"]+)",\s*branch:\s*"([^"]+)"/g;

const linhas = [];
let match;
while ((match = regex.exec(arquivo)) !== null) {
  linhas.push({
    chave: match[1],
    rota: match[2],
    titulo: match[3],
    status: match[4],
    branch: match[5],
  });
}

console.log("\nStatus das páginas (src/config/paginas.ts):\n");
console.table(linhas);
