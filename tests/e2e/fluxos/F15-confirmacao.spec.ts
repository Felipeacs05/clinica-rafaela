/**
 * Fluxo F15 — Página Confirmação: links de retorno, 3 blocos 'O que acontece depois?',
 * ausência da faixa de Convite e meta noindex.
 */
import { expect, test } from "@playwright/test";

test("F15: Dado /confirmacao, Quando verifico CTAs, blocos e ausência da faixa Convite, Então tudo corresponde à especificação", async ({
  page,
}) => {
  await page.goto("/confirmacao");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  await expect(
    page.getByRole("heading", { level: 1, name: "Um primeiro passo, com calma." })
  ).toBeVisible();
  await expect(page.getByText("Simulação concluída")).toBeVisible();
  await expect(page.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Rever agendamento" })).toHaveAttribute(
    "href",
    "/agendamento"
  );

  await expect(page.getByRole("heading", { name: "O que acontece depois?" })).toBeVisible();
  await expect(page.locator(".proximo-bloco")).toHaveCount(3);
  await expect(page.locator("#convite-titulo")).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,nofollow");
});
