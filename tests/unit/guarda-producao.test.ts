/**
 * Testes unitários e de integração estática para os fluxos F28 (guarda de produção),
 * F29 (troca de identidade centralizada em site.ts) e orçamento de bundle JS/CSS gzip.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { describe, expect, it } from "vitest";
import { clinica } from "@/config/site";
import { conteudoBlog } from "@/content/paginas/blog";
import { conteudoGlobal } from "@/content/paginas/global";
import { conteudoHome } from "@/content/paginas/home";
import { conteudoSobre } from "@/content/paginas/sobre";
import { escolherAdaptadorAgendamento } from "@/lib/agendamento/escolher-adaptador";
import { interpolar } from "@/lib/texto";
import { construirUrlWhatsApp } from "@/lib/whatsapp";

function listarArquivos(dir: string, extensoes: Set<string>): string[] {
  const saida: string[] = [];
  if (!fs.existsSync(dir)) return saida;
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const completo = path.join(dir, entrada.name);
    if (entrada.isDirectory()) {
      saida.push(...listarArquivos(completo, extensoes));
    } else if (extensoes.has(path.extname(entrada.name))) {
      saida.push(completo);
    }
  }
  return saida;
}

describe("F28 — Guarda de produção (PUBLIC_MODO_DEMO=false)", () => {
  it("falha o script de build de produção enquanto existirem placeholders ou TODOs", () => {
    let codigoSaida = 0;
    try {
      execFileSync(process.execPath, ["scripts/verificar-pendencias.mjs", "--modo-build"], {
        env: { ...process.env, PUBLIC_MODO_DEMO: "false" },
        stdio: "pipe",
      });
    } catch (erro) {
      codigoSaida = (erro as { status?: number }).status ?? 1;
    }
    expect(codigoSaida).toBe(1);
  });

  it("em modo produção com dados reais, WhatsApp e adaptador de agendamento usam wa.me", async () => {
    const url = construirUrlWhatsApp({ whatsappE164: "5575999998888" }, { demonstracao: false });
    expect(url).toBe("https://wa.me/5575999998888");

    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao: false },
      { whatsappE164: "5575999998888" }
    );
    const res = await adaptador.enviar({
      diasPreferencia: ["Segunda", "Quarta"],
      turno: "Manhã",
      modalidade: "presencial",
      nome: "Teste",
      whatsapp: "(75) 99999-8888",
      consentimento: true,
    });
    expect(res.modo).toBe("whatsapp");
    expect(res.urlExterna).toContain("https://wa.me/5575999998888?text=");
  });
});

describe("F29 — Troca de identidade sem textos hardcoded", () => {
  it("alterar clinica.nome e primeiroNome propaga para rodapé, Home, Sobre, vídeo e autoria", () => {
    const outraClinica = {
      ...clinica,
      nome: "Clara Mendes",
      primeiroNome: "Clara",
      crp: "03/99999",
    };

    expect(interpolar(conteudoGlobal.rodape.identificacaoLinha1, outraClinica)).toContain(
      "Clara Mendes"
    );
    expect(interpolar(conteudoGlobal.rodape.copyright, outraClinica)).toContain("Clara Mendes");
    expect(interpolar(conteudoHome.apresentacao.paragrafoPrincipal, outraClinica)).toContain(
      "Clara Mendes"
    );
    expect(interpolar(conteudoSobre.introducao.subtitulo, outraClinica)).toContain("Clara Mendes");
    expect(interpolar(conteudoSobre.video.tituloPainel, outraClinica)).toContain("Clara Mendes");
    expect(interpolar(conteudoBlog.artigo.autoriaTemplate, outraClinica, { tempo: 4 })).toBe(
      "Por psicóloga Clara • CRP 03/99999 • 4 min de leitura"
    );
  });

  it("nenhum componente ou página tem 'Rafaela Amorim' hardcoded fora de src/config/site.ts", () => {
    const arquivos = [
      ...listarArquivos(path.resolve(process.cwd(), "src/components"), new Set([".astro", ".ts"])),
      ...listarArquivos(path.resolve(process.cwd(), "src/pages"), new Set([".astro", ".ts"])),
      ...listarArquivos(path.resolve(process.cwd(), "src/layouts"), new Set([".astro", ".ts"])),
    ];

    const violacoes: string[] = [];
    for (const arq of arquivos) {
      const conteudo = fs.readFileSync(arq, "utf-8");
      if (conteudo.includes("Rafaela Amorim")) {
        violacoes.push(path.relative(process.cwd(), arq));
      }
    }

    expect(violacoes).toEqual([]);
  });
});

describe("Orçamento de desempenho — JS <= 30 KB gz e CSS <= 40 KB gz", () => {
  it("mantém o total de JS e CSS gerados em dist/_astro/ dentro do orçamento gzip", () => {
    const dirAstro = path.resolve(process.cwd(), "dist/_astro");
    if (!fs.existsSync(dirAstro)) {
      return;
    }

    let totalJsGz = 0;
    let totalCssGz = 0;

    for (const nome of fs.readdirSync(dirAstro)) {
      const caminho = path.join(dirAstro, nome);
      const conteudo = fs.readFileSync(caminho);
      const tamanhoGz = zlib.gzipSync(conteudo).byteLength;

      if (nome.endsWith(".js")) totalJsGz += tamanhoGz;
      if (nome.endsWith(".css")) totalCssGz += tamanhoGz;
    }

    expect(totalJsGz, `JS gzip excedeu 30 KB: ${totalJsGz} B`).toBeLessThanOrEqual(30 * 1024);
    expect(totalCssGz, `CSS gzip excedeu 40 KB: ${totalCssGz} B`).toBeLessThanOrEqual(40 * 1024);
  });
});
