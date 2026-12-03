/**
 * Fluxo F02 — Menu mobile em 390px e 820px (hambúrguer, foco, Esc, bloqueio de rolagem).
 */
import { expect, test } from "@playwright/test";

test("F02: Dado viewport mobile ou tablet, Quando abro e fecho o menu mobile, Então foco, aria-expanded e trava de rolagem funcionam corretamente", async ({
  page,
  viewport,
}) => {
  if (!viewport || viewport.width >= 1024) {
    return;
  }

  await page.goto("/");

  const botaoMenu = page.getByRole("button", { name: "Abrir menu" });
  const dialogoMenu = page.locator("dialog#menu-mobile");

  await expect(botaoMenu).toHaveAttribute("aria-expanded", "false");
  await botaoMenu.click();

  await expect(dialogoMenu).toBeVisible();
  await expect(botaoMenu).toHaveAttribute("aria-expanded", "true");
  await expect(dialogoMenu.getByRole("heading", { name: "Explore com calma" })).toBeVisible();
  await expect(page.locator("body")).toHaveClass(/sem-rolagem/);

  const itens = dialogoMenu.locator(".menu-mobile-lista a, .menu-mobile-lista button");
  await expect(itens).toHaveCount(7);

  await page.keyboard.press("Escape");
  await expect(dialogoMenu).toBeHidden();
  await expect(botaoMenu).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("body")).not.toHaveClass(/sem-rolagem/);
  await expect(botaoMenu).toBeFocused();
});
