/**
 * Fluxos F04 a F08 — Página inicial (Home):
 * CTAs para agendamento, âncora #primeiros-passos sem sobreposição do cabeçalho sticky,
 * 4 cartões de tema, 3 cartões de leitura + links auxiliares e 4 acordeões acessíveis.
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

test.describe("Home (/) — Fluxos F04 a F08", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() =>
      localStorage.setItem(
        "consentimento-cookies",
        JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
      )
    );
    await page.reload();
  });

  test("F04: CTAs 'Agendar primeira conversa' no hero e no convite apontam para /agendamento @smoke", async ({
    page,
  }) => {
    const botoes = page.getByRole("link", { name: "Agendar primeira conversa" });
    await expect(botoes).toHaveCount(2);
    await expect(botoes.nth(0)).toHaveAttribute("href", "/agendamento");
    await expect(botoes.nth(1)).toHaveAttribute("href", "/agendamento");
  });

  test("F05: 'Como funciona' rola até #primeiros-passos sem esconder o título sob o cabeçalho sticky", async ({
    page,
  }) => {
    await page.getByRole("link", { name: "Como funciona" }).click();
    await page.waitForTimeout(300);

    const topoCabecalho = await page
      .locator("header.cabecalho")
      .evaluate((el) => el.getBoundingClientRect().bottom);
    const topoTitulo = await page
      .locator("#home-passos-titulo")
      .evaluate((el) => el.getBoundingClientRect().top);

    expect(topoTitulo).toBeGreaterThanOrEqual(topoCabecalho - 2);
  });

  test("F06: Os 4 cartões de tema levam para /atendimento", async ({ page }) => {
    const cartoes = page.locator("a.cartao-tema");
    await expect(cartoes).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(cartoes.nth(i)).toHaveAttribute("href", "/atendimento");
      await expect(cartoes.nth(i)).toContainText("Conhecer o atendimento ↗");
    }
  });

  test("F07: Os 3 cartões de leitura apontam aos artigos corretos e CTAs apontam para /blog e /sobre", async ({
    page,
  }) => {
    const artigos = page.locator("a.cartao-artigo");
    await expect(artigos).toHaveCount(3);
    if (paginas.blog.status === "ativa") {
      await expect(artigos.nth(0)).toHaveAttribute(
        "href",
        "/blog/o-que-esperar-da-primeira-sessao"
      );
      await expect(artigos.nth(1)).toHaveAttribute("href", "/blog/ansiedade-quando-buscar-apoio");
      await expect(artigos.nth(2)).toHaveAttribute(
        "href",
        "/blog/um-espaco-para-a-terapia-onde-voce-estiver"
      );
    } else {
      await expect(artigos.nth(0)).toHaveAttribute("href", "/blog");
      await expect(artigos.nth(1)).toHaveAttribute("href", "/blog");
      await expect(artigos.nth(2)).toHaveAttribute("href", "/blog");
    }

    await expect(page.getByRole("link", { name: "Explorar o blog" })).toHaveAttribute(
      "href",
      "/blog"
    );
    await expect(page.getByRole("link", { name: "Conheça a psicóloga" })).toHaveAttribute(
      "href",
      "/sobre"
    );
  });

  test("F08: 4 acordeões funcionam por clique e teclado (Enter/Espaço) e são independentes", async ({
    page,
  }) => {
    const acordeoes = page.locator("details.acordeao");
    await expect(acordeoes).toHaveCount(4);

    const primeiroResumo = acordeoes.nth(0).locator("summary");
    const segundoResumo = acordeoes.nth(1).locator("summary");

    await expect(primeiroResumo).toHaveAttribute("aria-expanded", "false");
    await primeiroResumo.click();
    await expect(acordeoes.nth(0)).toHaveAttribute("open", "");
    await expect(primeiroResumo).toHaveAttribute("aria-expanded", "true");

    // Abrir o segundo não fecha o primeiro
    await segundoResumo.focus();
    await page.keyboard.press("Enter");
    await expect(acordeoes.nth(1)).toHaveAttribute("open", "");
    await expect(acordeoes.nth(0)).toHaveAttribute("open", "");
    await expect(segundoResumo).toHaveAttribute("aria-expanded", "true");

    // Espaço fecha o segundo
    await page.keyboard.press("Space");
    await expect(acordeoes.nth(1)).not.toHaveAttribute("open", "");
    await expect(segundoResumo).toHaveAttribute("aria-expanded", "false");
  });
});
