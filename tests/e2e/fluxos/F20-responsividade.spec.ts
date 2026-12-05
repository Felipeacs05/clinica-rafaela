/**
 * Fluxo F20 — Responsividade em 8 larguras (320, 390, 768, 820, 1024, 1280, 1440 e 1920px):
 * zero rolagem horizontal, alvos clicáveis >= 44px, imagens dentro da viewport e texto >= 16px.
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

const LARGURAS = [320, 390, 768, 820, 1024, 1280, 1440, 1920];
const ROTAS = [
  ...Object.values(paginas).map((p) => p.rota),
  ...(paginas.blog.status === "ativa" ? ["/blog/o-que-esperar-da-primeira-sessao"] : []),
];

test("F20: em 8 larguras (320 a 1920px), zero rolagem horizontal, alvos >= 44px e fontes >= 16px", async ({
  page,
}, testInfo) => {
  // Executa apenas no projeto desktop-1440 para evitar triplicar o loop das 8 larguras
  if (testInfo.project.name !== "desktop-1440") {
    return;
  }

  test.setTimeout(90_000);

  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );

  for (const largura of LARGURAS) {
    await page.setViewportSize({ width: largura, height: 900 });

    for (const rota of ROTAS) {
      await page.goto(rota);

      const relatorio = await page.evaluate((w) => {
        const overflow =
          document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;

        const imagensEstourando: string[] = [];
        for (const img of document.querySelectorAll("img")) {
          const rect = img.getBoundingClientRect();
          if (rect.width > 0 && rect.right > w + 1) {
            imagensEstourando.push(`${img.alt} (right=${Math.round(rect.right)} > ${w})`);
          }
        }

        const textosPequenos: string[] = [];
        for (const p of document.querySelectorAll("main p")) {
          const estilo = getComputedStyle(p);
          if (estilo.display === "none" || estilo.visibility === "hidden") continue;
          const rect = p.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          const tamanho = parseFloat(estilo.fontSize);
          if (tamanho < 15.9) {
            textosPequenos.push(`${tamanho}px: ${(p.textContent || "").slice(0, 30)}`);
          }
        }

        const alvosPequenos: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(
          "header a, header button, main a, main button, footer button, footer a"
        )) {
          if (
            el.hasAttribute("disabled") ||
            el.closest("dialog:not([open])") ||
            el.closest("[hidden]")
          ) {
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.height < 43.5) {
            alvosPequenos.push(
              `${Math.round(rect.width)}x${Math.round(rect.height)}: ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 25)}`
            );
          }
        }

        return { overflow, imagensEstourando, textosPequenos, alvosPequenos };
      }, largura);

      expect(relatorio.overflow, `Overflow horizontal em ${rota} @ ${largura}px`).toBe(false);
      expect(relatorio.imagensEstourando, `Imagens estourando em ${rota} @ ${largura}px`).toEqual(
        []
      );
      expect(relatorio.textosPequenos, `Texto < 16px em ${rota} @ ${largura}px`).toEqual([]);
      expect(relatorio.alvosPequenos, `Alvos < 44px em ${rota} @ ${largura}px`).toEqual([]);
    }
  }
});
