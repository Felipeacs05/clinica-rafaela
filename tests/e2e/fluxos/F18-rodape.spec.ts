/**
 * Fluxo F18 — Rodapé completo (3 colunas, aviso de emergência 192/188, copyright e gatilhos de diálogo).
 */
import { expect, test } from "@playwright/test";

test("F18: Dado o rodapé da página, Quando verifico seu conteúdo e gatilhos, Então 3 colunas, emergência e diálogos funcionam", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  const rodape = page.locator("footer.rodape");
  await expect(rodape.locator(".rodape-coluna")).toHaveCount(3);
  await expect(rodape.locator("img.logo-marca")).toBeVisible();
  await expect(rodape).toContainText("Psicóloga Rafaela Amorim • CRP 03/8012");
  await expect(rodape).toContainText("Em Feira de Santana, Bahia");
  await expect(rodape).toContainText("@psi.rafaelamorim");
  await expect(rodape).toContainText("192 (SAMU)");
  await expect(rodape).toContainText("CVV: 188");
  await expect(rodape).toContainText("© Rafaela Amorim • Psicologia com ética, respeito e sigilo.");

  await rodape.getByRole("button", { name: "WhatsApp ↗" }).click();
  const dialogoWhatsApp = page.locator("dialog#dialogo-whatsapp");
  await expect(dialogoWhatsApp).toBeVisible();
  await dialogoWhatsApp.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogoWhatsApp).toBeHidden();

  await rodape.getByRole("link", { name: "Privacidade e proteção de dados" }).click();
  const dialogoPrivacidade = page.locator("dialog#dialogo-privacidade");
  await expect(dialogoPrivacidade).toBeVisible();
  await dialogoPrivacidade.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogoPrivacidade).toBeHidden();
});
