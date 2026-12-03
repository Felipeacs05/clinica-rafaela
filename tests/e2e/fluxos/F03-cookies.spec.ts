/**
 * Fluxo F03 — Aviso de cookies na primeira visita, persistência em localStorage e zero requisições de terceiros.
 */
import { expect, test } from "@playwright/test";

test("F03: Dado primeira visita, Quando recuso ou aceito cookies opcionais, Então escolha persiste e nenhuma requisição externa ocorre", async ({
  page,
}) => {
  const requisicoesExternas: string[] = [];
  page.on("request", (req) => {
    const url = req.url();
    if (url.startsWith("http") && !url.startsWith("http://127.0.0.1")) {
      requisicoesExternas.push(url);
    }
  });

  await page.goto("/");
  const aviso = page.locator("#aviso-cookies");
  await expect(aviso).toBeVisible();
  await expect(aviso).toContainText("Seu tempo. Suas escolhas.");

  await aviso.getByRole("button", { name: "Recusar opcionais" }).click();
  await expect(aviso).toBeHidden();

  const salvoRecusado = await page.evaluate(() => localStorage.getItem("consentimento-cookies"));
  expect(salvoRecusado).toContain('"recusado"');

  await page.reload();
  await expect(aviso).toBeHidden();

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(aviso).toBeVisible();

  await aviso.getByRole("button", { name: "Aceitar opcionais" }).click();
  await expect(aviso).toBeHidden();
  const salvoAceito = await page.evaluate(() => localStorage.getItem("consentimento-cookies"));
  expect(salvoAceito).toContain('"aceito"');

  await page.reload();
  await expect(aviso).toBeHidden();
  expect(requisicoesExternas).toEqual([]);
});
