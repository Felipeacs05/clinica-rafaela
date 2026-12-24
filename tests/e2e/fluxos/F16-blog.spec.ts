/**
 * Fluxo F16 — Blog e Artigos:
 * 3 cartões na ordem correta, caixa "Informação acolhe...", leitura completa com categoria,
 * título, subtítulo, autoria, 4 seções, lembrete, aviso, voltar ao blog e 2 relacionados.
 */
import { expect, test } from "@playwright/test";

test.describe("Blog e Artigos — Fluxo F16", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/blog");
    await page.evaluate(() =>
      localStorage.setItem(
        "consentimento-cookies",
        JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
      )
    );
    await page.reload();
  });

  test("F16 (listagem): 3 artigos em ordem correta e caixa Cuidado editorial", async ({ page }) => {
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

  test("F16 (artigo): exibe estrutura completa, 4 seções, lembrete, voltar e 2 relacionados", async ({
    page,
  }) => {
    await page.locator("a.cartao-artigo").nth(0).click();
    await expect(page).toHaveURL(/\/blog\/o-que-esperar-da-primeira-sessao$/);

    await expect(page.getByRole("link", { name: "← Voltar ao blog" })).toHaveAttribute(
      "href",
      "/blog"
    );
    await expect(page.locator("article")).toContainText("COMEÇAR TERAPIA");
    await expect(
      page.getByRole("heading", { level: 1, name: "O que esperar da primeira sessão?" })
    ).toBeVisible();
    await expect(page.locator("article")).toContainText(
      "Por psicóloga Rafaela • CRP 03/8012 • 4 min de leitura"
    );
    await expect(page.locator(".artigo-prose h2")).toHaveCount(4);
    await expect(page.locator(".lembrete-cuidado")).toContainText(
      "Você não precisa saber por onde começar para encontrar um espaço de escuta."
    );
    await expect(page.locator(".artigo-aviso")).toContainText("Conteúdo informativo.");

    const relacionados = page.locator("a.cartao-artigo");
    await expect(relacionados).toHaveCount(2);
    await expect(relacionados.nth(0)).toContainText("Ansiedade: quando buscar apoio?");
    await expect(relacionados.nth(1)).toContainText("Um espaço para a terapia, onde você estiver");
  });

  test("F16 (slug inexistente): retorna status 404", async ({ page }) => {
    const resposta = await page.goto("/blog/artigo-que-nao-existe");
    expect(resposta?.status()).toBe(404);
  });
});
