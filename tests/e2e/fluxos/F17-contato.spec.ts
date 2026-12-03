/**
 * Fluxo F17 — Página Contato: mapa ilustrativo + legenda, diálogo 'Como chegar',
 * 3 canais com botões e botão flutuante de WhatsApp exclusivo desta página.
 */
import { expect, test } from "@playwright/test";

test("F17: Dado /contato, Quando verifico mapa, canais e WhatsApp flutuante, Então tudo responde corretamente e o flutuante não aparece na Home", async ({
  page,
  viewport,
}) => {
  await page.goto("/");
  await expect(page.locator(".whatsapp-flutuante")).toHaveCount(0);

  await page.goto("/contato");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  await expect(
    page.getByText("Mapa ilustrativo. O ponto não representa o endereço da clínica.")
  ).toBeVisible();
  await expect(page.locator(".mapa-quadra")).toHaveCount(20);

  await page.getByRole("button", { name: "Como chegar" }).click();
  const dialogoChegar = page.locator("dialog#dialogo-como-chegar");
  await expect(dialogoChegar).toBeVisible();
  await dialogoChegar.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogoChegar).toBeHidden();

  await expect(page.locator("article.cartao-canal")).toHaveCount(3);
  await expect(
    page.getByRole("link", { name: "Agendar primeira conversa" }).first()
  ).toHaveAttribute("href", "/agendamento");

  const flutuante = page.locator(".whatsapp-flutuante");
  await expect(flutuante).toBeVisible();

  const caixa = await flutuante.boundingBox();
  expect(caixa).not.toBeNull();
  if (caixa && viewport) {
    if (viewport.width >= 768) {
      expect(caixa.width).toBeGreaterThanOrEqual(150);
    } else {
      expect(Math.round(caixa.width)).toBe(56);
      expect(Math.round(caixa.height)).toBe(56);
    }
  }

  await flutuante.click();
  const dialogoWhatsApp = page.locator("dialog#dialogo-whatsapp");
  await expect(dialogoWhatsApp).toBeVisible();
  await dialogoWhatsApp.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogoWhatsApp).toBeHidden();
});
