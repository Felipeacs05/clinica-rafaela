/**
 * Fluxo F16 (listagem) — Blog: 3 cartões na ordem correta e caixa "Informação acolhe...".
 */
import { expect, test } from "@playwright/test";

test("F16 (listagem): Dado /blog, Quando verifico os cartões e cuidado editorial, Então 3 artigos aparecem em ordem correta", async ({
  page,
}) => {
  await page.goto("/blog");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  const cartoes = page.locator("a.cartao-artigo");
  await expect(cartoes).toHaveCount(3);
  await expect(cartoes.nth(0)).toContainText("O que esperar da primeira sessão?");
  await expect(cartoes.nth(0)).toContainText("COMEÇAR TERAPIA • 4 MIN");
  await expect(cartoes.nth(1)).toContainText("Ansiedade: quando buscar apoio?");
  await expect(cartoes.nth(1)).toContainText("EMOÇÕES • 5 MIN");
  await expect(cartoes.nth(2)).toContainText("Um espaço para a terapia, onde você estiver");
  await expect(cartoes.nth(2)).toContainText("TERAPIA ONLINE • 3 MIN");

  await expect(page.getByText("Informação acolhe. A escuta considera você.")).toBeVisible();
});
