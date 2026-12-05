/**
 * Fluxo F09 — Página Sobre e painel de vídeo (modo demonstração sem vídeo + garantia
 * de zero iframe/<video> antes do clique e criação do player sob demanda).
 */
import { expect, test } from "@playwright/test";

test("F09: Dado /sobre em modo padrão sem vídeo, Quando clico em 'Ver apresentação', Então abre o diálogo informativo e nenhum iframe/video existe no carregamento", async ({
  page,
}) => {
  await page.goto("/sobre");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.getByText("Vídeo a inserir pela profissional.")).toBeVisible();

  await page.getByRole("button", { name: "Ver apresentação" }).click();
  const dialogo = page.locator("dialog#dialogo-video");
  await expect(dialogo).toBeVisible();
  await expect(dialogo).toContainText("Conheça um pouco deste espaço");
  await expect(dialogo).toContainText("O vídeo de apresentação da psicóloga Rafaela Amorim");

  await dialogo.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogo).toBeHidden();
});
