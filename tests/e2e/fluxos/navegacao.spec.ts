/**
 * Fluxos de aceitação de navegação N01 a N05 (Seção 13).
 */
import { expect, test } from "@playwright/test";

test("N01: Do Início, clicar em cada aba do menu desktop chega na rota certa", async ({
  page,
  viewport,
}) => {
  if (!viewport || viewport.width < 1024) return;

  await page.goto("/");
  for (const [rotulo, rota] of [
    ["Sobre", "/sobre"],
    ["Atendimento", "/atendimento"],
    ["Blog", "/blog"],
    ["Contato", "/contato"],
    ["Início", "/"],
  ]) {
    await page.locator("nav.nav-desktop").getByRole("link", { name: rotulo }).click();
    await expect(page).toHaveURL(new RegExp(`${rota === "/" ? "/$" : `${rota}/?$`}`));
  }
});

test("N02: Menu mobile abre, navega, fecha com ESC e devolve foco ao botão", async ({
  page,
  viewport,
}) => {
  if (!viewport || viewport.width >= 1024) return;

  await page.goto("/");
  const botao = page.getByRole("button", { name: "Abrir menu" });
  const dialogo = page.locator("dialog#menu-mobile");

  await botao.click();
  await expect(dialogo).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialogo).toBeHidden();
  await expect(botao).toBeFocused();

  await botao.click();
  await dialogo.getByRole("link", { name: "Contato" }).click();
  await expect(page).toHaveURL(/\/contato\/?$/);
});

test("N03: Na tela em construção, volta ao Início pelo logo e pelo botão", async ({ page }) => {
  await page.goto("/sobre");
  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/atendimento");
  await page.locator("header.cabecalho a.marca").click();
  await expect(page).toHaveURL(/\/$/);
});

test("N04: Todos os CTAs e links internos do Início retornam HTTP 200 (zero 404)", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const hrefs = await page.locator('main a[href^="/"]').evaluateAll((els) =>
    Array.from(
      new Set(
        els
          .map((a) => a.getAttribute("href") ?? "")
          .filter((h) => h.startsWith("/"))
          .map((h) => h.split("#")[0] || "/")
      )
    )
  );
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    const resp = await request.get(href);
    expect(resp.status(), `CTA do Início ${href} deve retornar 200`).toBe(200);
  }
});

test("N05: Rota inexistente (/blog/qualquer-coisa) exibe 404 oficial com identidade correta", async ({
  page,
}) => {
  const resp = await page.goto("/blog/qualquer-coisa");
  expect(resp?.status()).toBe(404);
  await expect(page.locator("header.cabecalho a.marca img.logo-marca")).toBeVisible();
});
