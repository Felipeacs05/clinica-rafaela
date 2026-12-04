/**
 * Auditoria automatizada de acessibilidade com axe-core nas rotas do site.
 * Falha diante de qualquer violação de impacto serious ou critical.
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROTAS_ATIVAS = [
  "/",
  "/sobre",
  "/atendimento",
  "/blog",
  "/blog/o-que-esperar-da-primeira-sessao",
  "/contato",
  "/agendamento",
  "/confirmacao",
];

for (const rota of ROTAS_ATIVAS) {
  test(`Acessibilidade (axe): rota ${rota} sem violações serious ou critical`, async ({ page }) => {
    await page.goto(rota);
    const resultado = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const graves = resultado.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );

    expect(graves, graves.map((v) => `${v.id} (${v.impact}): ${v.description}`).join("\n")).toEqual(
      []
    );
  });
}
