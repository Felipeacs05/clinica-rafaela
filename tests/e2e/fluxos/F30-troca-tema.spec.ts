/**
 * Fluxo F30 — Troca de tema via tokens.css: alterar uma variável primitiva (--cor-terracota)
 * altera automaticamente o fundo do botão destaque em todas as páginas, provando ausência de hex fixo.
 */
import { expect, test } from "@playwright/test";

const ROTAS_COM_BOTAO_DESTAQUE = ["/", "/sobre", "/agendamento", "/confirmacao"];

test("F30: alterar --marca-terracota no :root muda a cor do botão destaque em todas as páginas", async ({
  page,
}) => {
  for (const rota of ROTAS_COM_BOTAO_DESTAQUE) {
    await page.goto(rota);
    await page.evaluate(() => {
      document.documentElement.style.setProperty("--marca-terracota", "rgb(18, 52, 86)");
    });

    await expect(
      page.locator(".botao-destaque").first(),
      `Botão destaque não respondeu ao token em ${rota}`
    ).toHaveCSS("background-color", "rgb(18, 52, 86)");
  }
});
