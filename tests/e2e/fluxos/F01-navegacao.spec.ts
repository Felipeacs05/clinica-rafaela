/**
 * Fluxo F01 — Navegação principal e cabeçalho.
 */
import { expect, test } from "@playwright/test";

test("F01: Dado o cabeçalho na página inicial, Quando inspeciono marca, links e CTA, Então atributos e destinos estão corretos @smoke", async ({
  page,
  viewport,
}) => {
  await page.goto("/");

  const cabecalho = page.locator("header.cabecalho");
  await expect(cabecalho).toBeVisible();

  const linkMarca = cabecalho.locator("a.marca");
  await expect(linkMarca).toHaveAttribute("href", "/");
  await expect(linkMarca).toHaveAttribute(
    "aria-label",
    /Espaço Terapêutico Entrelinhas — Rafaela Amorim/
  );
  await expect(linkMarca.locator("img.logo-marca")).toBeVisible();

  if (viewport && viewport.width >= 1024) {
    const navDesktop = cabecalho.locator("nav.nav-desktop");
    await expect(navDesktop.getByRole("link", { name: "Início" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    await expect(navDesktop.getByRole("link", { name: "Sobre" })).toHaveAttribute("href", "/sobre");
    await expect(navDesktop.getByRole("link", { name: "Atendimento" })).toHaveAttribute(
      "href",
      "/atendimento"
    );
    await expect(navDesktop.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
    await expect(navDesktop.getByRole("link", { name: "Contato" })).toHaveAttribute(
      "href",
      "/contato"
    );
    await expect(cabecalho.locator(".cta-desktop a")).toHaveAttribute("href", "/agendamento");
  } else {
    await expect(cabecalho.locator(".cta-mobile a")).toHaveAttribute("href", "/agendamento");
    await expect(cabecalho.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  }
});
