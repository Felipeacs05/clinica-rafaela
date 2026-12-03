/**
 * Fluxo F19 — Comportamento acessível dos diálogos (abertura, aria-labelledby, Esc, botão fechar, clique no backdrop e devolução de foco).
 */
import { expect, test } from "@playwright/test";

test("F19: Dado um diálogo aberto pelo gatilho, Quando fecho por Esc, botão ou backdrop, Então foco retorna ao gatilho e aria-labelledby está correto", async ({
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

  const gatilho = page.locator("footer.rodape").getByRole("link", {
    name: "Privacidade e proteção de dados",
  });
  const dialogo = page.locator("dialog#dialogo-privacidade");

  await expect(dialogo).toHaveAttribute("aria-labelledby", "dialogo-privacidade-titulo");

  // 1) Fechamento via Esc
  await gatilho.click();
  await expect(dialogo).toBeVisible();
  await expect(dialogo.getByRole("heading", { name: "Sua privacidade importa" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialogo).toBeHidden();
  await expect(gatilho).toBeFocused();

  // 2) Fechamento via botão Fechar
  await gatilho.click();
  await expect(dialogo).toBeVisible();
  await dialogo.getByRole("button", { name: "Fechar" }).click();
  await expect(dialogo).toBeHidden();
  await expect(gatilho).toBeFocused();

  // 3) Fechamento via clique no fundo (backdrop)
  await gatilho.click();
  await expect(dialogo).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialogo).toBeHidden();
  await expect(gatilho).toBeFocused();
});
