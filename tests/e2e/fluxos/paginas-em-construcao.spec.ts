/**
 * Testes E2E dinâmicos das páginas com status "em-construcao" em src/config/paginas.ts.
 * Lê paginas.ts dinamicamente para nunca quebrar quando futuras páginas forem ativadas.
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { listarPaginasPorStatus } from "@/config/paginas";

const paginasEmConstrucao = listarPaginasPorStatus("em-construcao");

test("Páginas em construção: status 200, h1, noindex, fora do sitemap, menu completo e a11y", async ({
  page,
  request,
  viewport,
}) => {
  const respSitemap = await request.get("/sitemap.xml");
  expect(respSitemap.status()).toBe(200);
  const sitemapXml = await respSitemap.text();

  for (const [, def] of paginasEmConstrucao) {
    const errosConsole: string[] = [];
    page.on("pageerror", (e) => errosConsole.push(e.message));

    const resp = await page.goto(def.rota);
    expect(resp?.status(), `Status 200 em ${def.rota}`).toBe(200);

    await expect(page.getByRole("heading", { level: 1, name: "Tela em construção" })).toBeVisible();
    await expect(page.getByText("Esta página estará disponível em breve.")).toBeVisible();

    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
    expect(robots).toContain("nofollow");

    expect(sitemapXml, `${def.rota} não deve estar no sitemap`).not.toContain(`${def.rota}</loc>`);

    if (viewport && viewport.width >= 1024) {
      const navDesktop = page.locator("nav.nav-desktop");
      await expect(navDesktop.getByRole("link")).toHaveCount(5);
      if (def.rota !== "/agendamento" && def.rota !== "/confirmacao") {
        await expect(navDesktop.locator(`a[href="${def.rota}"]`)).toHaveAttribute(
          "aria-current",
          "page"
        );
      }
    }

    await expect(page.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
    await expect(page.getByRole("link", { name: "Falar comigo" })).toHaveAttribute(
      "href",
      "/contato"
    );

    const a11y = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const graves = a11y.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(graves, `Violações axe em ${def.rota}`).toEqual([]);
    expect(errosConsole, `Erros de console em ${def.rota}`).toEqual([]);
  }
});
