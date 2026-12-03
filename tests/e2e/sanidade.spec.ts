/**
 * Teste E2E inicial de sanidade para validar Astro preview + Playwright.
 */
import { expect, test } from "@playwright/test";

test("Dado o build inicial, Quando acesso a página principal, Então vejo o título da página @smoke", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
});
