/**
 * Script informativo de conferência visual: captura screenshots das páginas construídas
 * em 390px, 820px e 1440px em relatorios/fidelidade/ para comparação com design-reference/screenshots/.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const SAIDA = path.resolve(process.cwd(), "relatorios/fidelidade");
const PORTA = 4329;
const URL_BASE = `http://127.0.0.1:${PORTA}`;

const ROTAS = [
  { nome: "home", caminho: "/" },
  { nome: "sobre", caminho: "/sobre" },
  { nome: "atendimento", caminho: "/atendimento" },
  { nome: "blog", caminho: "/blog" },
  { nome: "artigo-1", caminho: "/blog/o-que-esperar-da-primeira-sessao" },
  { nome: "contato", caminho: "/contato" },
  { nome: "agendamento", caminho: "/agendamento" },
  { nome: "confirmacao", caminho: "/confirmacao" },
];

const VIEWPORTS = [
  { nome: "mobile-390", width: 390, height: 844 },
  { nome: "tablet-820", width: 820, height: 1180 },
  { nome: "desktop-1440", width: 1440, height: 900 },
];

async function aguardarServidor(url, tentativas = 30) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const res = await globalThis.fetch(url);
      if (res.ok) return;
    } catch {
      // Aguardando servidor subir
    }
    await new Promise((r) => globalThis.setTimeout(r, 500));
  }
  throw new Error(`Servidor preview não respondeu em ${url}`);
}

async function executar() {
  fs.mkdirSync(SAIDA, { recursive: true });

  const comandoNpm = process.platform === "win32" ? "npm.cmd" : "npm";
  const servidor = spawn(
    comandoNpm,
    ["run", "preview", "--", "--host", "127.0.0.1", "--port", String(PORTA)],
    { stdio: "ignore", shell: process.platform === "win32" }
  );

  try {
    await aguardarServidor(URL_BASE);
    const navegador = await chromium.launch();

    for (const vp of VIEWPORTS) {
      const pagina = await navegador.newPage({ viewport: { width: vp.width, height: vp.height } });
      await pagina.goto(URL_BASE);
      await pagina.evaluate(() =>
        globalThis.localStorage.setItem(
          "consentimento-cookies",
          JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
        )
      );

      for (const rota of ROTAS) {
        await pagina.goto(`${URL_BASE}${rota.caminho}`, { waitUntil: "networkidle" });
        const arquivo = path.join(SAIDA, `${rota.nome}-${vp.nome}.png`);
        await pagina.screenshot({ path: arquivo, fullPage: true });
      }
      await pagina.close();
    }

    await navegador.close();
    console.log(`Capturas de fidelidade geradas em ${path.relative(process.cwd(), SAIDA)}.`);
  } finally {
    servidor.kill();
  }
}

executar().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
