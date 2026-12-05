/**
 * Fluxo F21 — Auditoria automatizada de acessibilidade (axe-core WCAG 2.2 AA)
 * em todas as rotas × 3 viewports × cada diálogo aberto + menu mobile.
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

const ROTAS_ATIVAS = [
  ...Object.values(paginas).map((p) => p.rota),
  ...(paginas.blog.status === "ativa" ? ["/blog/o-que-esperar-da-primeira-sessao"] : []),
];

async function checarAxeSemGraves(page: import("@playwright/test").Page) {
  const resultado = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const graves = resultado.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical"
  );

  expect(graves, graves.map((v) => `${v.id} (${v.impact}): ${v.description}`).join("\n")).toEqual(
    []
  );
}

for (const rota of ROTAS_ATIVAS) {
  test(`F21 (axe): rota ${rota} sem violações serious ou critical`, async ({ page }) => {
    await page.goto(rota);
    await checarAxeSemGraves(page);
  });
}

test("F21 (axe): diálogos globais e menu mobile abertos sem violações serious ou critical", async ({
  page,
  viewport,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  for (const dialogoId of [
    "dialogo-privacidade",
    "dialogo-video",
    "dialogo-whatsapp",
    "dialogo-como-chegar",
  ]) {
    await page.evaluate((id) => {
      const dlg = document.getElementById(id);
      if (dlg instanceof HTMLDialogElement) dlg.showModal();
    }, dialogoId);
    await checarAxeSemGraves(page);
    await page.keyboard.press("Escape");
  }

  if (viewport && viewport.width < 1024) {
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await checarAxeSemGraves(page);
    await page.keyboard.press("Escape");
  }
});
