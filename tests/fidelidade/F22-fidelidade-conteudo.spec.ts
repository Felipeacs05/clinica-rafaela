/**
 * Fluxo F22 — Fidelidade de conteúdo: confere todos os textos do manifesto
 * em desktop e mobile, incluindo espaços duplos literais na faixa de confiança.
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";
import { manifestoFidelidade } from "./copy-manifest";

function rotaEstaAtiva(rota: string): boolean {
  if (rota.startsWith("/blog/")) return paginas.blog.status === "ativa";
  return Object.values(paginas).some((p) => p.rota === rota && p.status === "ativa");
}

test("F22: todos os textos literais da especificação estão presentes em cada rota ativa", async ({
  page,
  viewport,
}) => {
  const ehDesktop = (viewport?.width ?? 1440) >= 1024;
  const ehMobile = (viewport?.width ?? 1440) < 768;

  for (const entrada of manifestoFidelidade.filter((e) => rotaEstaAtiva(e.rota))) {
    await page.goto(entrada.rota);

    const textoNormalizado = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ")
    );

    for (const esperado of entrada.textosExatos) {
      const esperadoNorm = esperado.replace(/\s+/g, " ");
      expect(textoNormalizado, `Texto ausente em ${entrada.rota}: "${esperado}"`).toContain(
        esperadoNorm
      );
    }

    if (ehDesktop && entrada.textosDesktop) {
      for (const esperado of entrada.textosDesktop) {
        expect(textoNormalizado, `Texto desktop ausente em ${entrada.rota}`).toContain(esperado);
      }
    }

    if (ehMobile && entrada.textosMobile) {
      for (const esperado of entrada.textosMobile) {
        expect(textoNormalizado, `Texto mobile ausente em ${entrada.rota}`).toContain(esperado);
      }
    }

    if (entrada.preservarEspacosExatos) {
      const textoBruto = await page.locator(".faixa-confianca-texto").textContent();
      for (const exato of entrada.preservarEspacosExatos) {
        expect(textoBruto, `Espaçamento literal divergente em ${entrada.rota}`).toBe(exato);
      }
    }
  }
});
