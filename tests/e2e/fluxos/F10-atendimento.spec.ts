/**
 * Fluxo F10 — Página Atendimento: 4 cartões de modalidade com textos/durações corretos
 * e gatilhos 'Conversar sobre o atendimento' abrindo o diálogo de WhatsApp.
 */
import { expect, test } from "@playwright/test";

test("F10: Dado /atendimento, Quando inspeciono as 4 modalidades e clico em 'Conversar sobre o atendimento', Então textos e diálogo WhatsApp funcionam", async ({
  page,
}) => {
  await page.goto("/atendimento");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  const cartoes = page.locator("article.cartao-modalidade");
  await expect(cartoes).toHaveCount(4);

  await expect(cartoes.nth(0)).toContainText("Psicoterapia individual");
  await expect(cartoes.nth(0)).toContainText("Adultos • cerca de 50 min");
  await expect(cartoes.nth(1)).toContainText("Atendimento online");
  await expect(cartoes.nth(1)).toContainText("Adultos • cerca de 50 min");
  await expect(cartoes.nth(2)).toContainText("Terapia de casal");
  await expect(cartoes.nth(2)).toContainText("Casais • de 60 a 80 min");
  await expect(cartoes.nth(3)).toContainText("Adolescentes");
  await expect(cartoes.nth(3)).toContainText("Adolescentes • cerca de 50 min");

  const dialogo = page.locator("dialog#dialogo-whatsapp");
  for (let i = 0; i < 4; i++) {
    await cartoes.nth(i).getByRole("button", { name: "Conversar sobre o atendimento" }).click();
    await expect(dialogo).toBeVisible();
    await dialogo.getByRole("button", { name: "Fechar" }).click();
    await expect(dialogo).toBeHidden();
  }
});
