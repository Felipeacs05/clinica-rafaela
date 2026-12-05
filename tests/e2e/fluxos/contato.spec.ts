/**
 * Fluxos de aceitação C01 a C06 da página Contato (/contato).
 */
import { expect, test } from "@playwright/test";

test.describe("Contato (/contato) — Fluxos C01 a C06", () => {
  test("C01: envio válido exibe sucesso sem enviar dados pela rede em modo demo", async ({
    page,
  }) => {
    const requisicoesPost: string[] = [];
    page.on("request", (req) => {
      if (["POST", "PUT", "PATCH"].includes(req.method())) requisicoesPost.push(req.url());
    });

    await page.goto("/contato");
    await page.getByLabel(/Seu nome/i).fill("Maria Silva");
    await page.getByLabel(/Seu e-mail/i).fill("maria@exemplo.com");
    await page
      .getByRole("textbox", { name: "Mensagem" })
      .fill("Gostaria de saber sobre horários disponíveis.");
    await page.getByLabel(/Concordo com o uso destes dados/i).check();

    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    const status = page.locator("#contato-status");
    await expect(status).toBeVisible();
    await expect(status).toHaveAttribute("data-estado", "sucesso");
    await expect(status).toContainText("Simulação concluída");
    expect(requisicoesPost).toEqual([]);
  });

  test("C02: campos vazios exibem erros acessíveis e focam o primeiro campo inválido", async ({
    page,
  }) => {
    await page.goto("/contato");
    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    await expect(page.locator("#contato-nome")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#contato-nome")).toBeFocused();
    await expect(page.locator("#contato-status")).toHaveAttribute("data-estado", "erro");
  });

  test("C03: e-mail inválido bloqueia envio e marca aria-invalid", async ({ page }) => {
    await page.goto("/contato");
    await page.getByLabel(/Seu nome/i).fill("Maria Silva");
    await page.getByLabel(/Seu e-mail/i).fill("email-invalido");
    await page
      .getByRole("textbox", { name: "Mensagem" })
      .fill("Mensagem válida com mais de dez caracteres.");
    await page.getByLabel(/Concordo com o uso destes dados/i).check();

    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    await expect(page.locator("#contato-email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#contato-email-erro")).toBeVisible();
  });

  test("C04: campo honeypot preenchido bloqueia silenciosamente o envio", async ({ page }) => {
    await page.goto("/contato");
    await page.locator("#contato-website").fill("https://spam.example");
    await page.getByLabel(/Seu nome/i).fill("Bot Teste");
    await page.getByLabel(/Seu e-mail/i).fill("bot@exemplo.com");
    await page
      .getByRole("textbox", { name: "Mensagem" })
      .fill("Mensagem automática de teste de spam.");
    await page.getByLabel(/Concordo com o uso destes dados/i).check();

    await page.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(page.locator("#contato-status")).toHaveAttribute("data-estado", "bloqueado");
  });

  test("C05 e C06: links de canais/Instagram corretos e zero overflow horizontal", async ({
    page,
  }) => {
    await page.goto("/contato");
    await expect(page.getByRole("link", { name: /@psi\.rafaelamorim/i }).first()).toHaveAttribute(
      "href",
      "https://www.instagram.com/psi.rafaelamorim/"
    );
    await expect(
      page.getByRole("link", { name: "Agendar primeira conversa" }).first()
    ).toHaveAttribute("href", "/agendamento");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
  });
});
