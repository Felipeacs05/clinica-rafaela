/**
 * Fluxos F11 a F14 — Página Agendamento:
 * F11: caminho feliz completo (calendário -> horários -> modalidade -> preenchimento -> envio -> /confirmacao).
 * F12: validações acessíveis (submit vazio, foco no 1º inválido, WhatsApp inválido, máscara e limpeza ao corrigir).
 * F13: apenas dias 16 e 18 interativos; demais com aria-disabled="true"; operação por teclado.
 * F14: privacidade de dados (zero POST/PUT e zero dado na URL).
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

test.describe("Agendamento (/agendamento) — Fluxos F11 a F14", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/agendamento");
    await page.evaluate(() =>
      localStorage.setItem(
        "consentimento-cookies",
        JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
      )
    );
    await page.reload();
  });

  test("F11 e F14: caminho feliz seleciona dia 18, horário, Online, envia sem POST/PUT e sem dados na URL @smoke", async ({
    page,
  }) => {
    const requisicoesEscrita: string[] = [];
    page.on("request", (req) => {
      if (["POST", "PUT", "PATCH"].includes(req.method())) {
        requisicoesEscrita.push(`${req.method()} ${req.url()}`);
      }
    });

    // Estado inicial: dia 16 + 10h30 + Presencial
    await expect(page.locator('button[data-dia="16"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('button[data-horario="10h30"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator('button[data-modalidade="presencial"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: 16 de junho • 10h30");

    // Selecionar dia 18 troca horários e atualiza resumo
    await page.locator('button[data-dia="18"]').click();
    await expect(page.locator("#calendario-titulo-horarios")).toHaveText(
      "Horários para 18 de junho"
    );
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: 18 de junho • 09h00");

    await page.locator('button[data-horario="15h30"]').click();
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: 18 de junho • 15h30");

    // Selecionar Online troca nota
    await page.locator('button[data-modalidade="online"]').click();
    await expect(page.locator("#agendamento-nota-modalidade")).toContainText("videochamada");

    // Preencher formulário e enviar
    await page.locator("#campo-nome").fill("Maria Oliveira");
    await page.locator("#campo-whatsapp").fill("75999998888");
    await expect(page.locator("#campo-whatsapp")).toHaveValue("(75) 99999-8888");
    await page.locator("#campo-autorizacao").check();

    await page.getByRole("button", { name: "Solicitar agendamento" }).click();
    await page.waitForURL(/\/confirmacao$/);
    if (paginas.confirmacao.status === "ativa") {
      await expect(page.getByText("Simulação concluída")).toBeVisible();
    }

    const urlFinal = new URL(page.url());
    expect(urlFinal.pathname).toBe("/confirmacao");
    expect(urlFinal.search).toBe("");
    expect(requisicoesEscrita).toEqual([]);
  });

  test("F12: validações acessíveis, foco no 1º inválido, WhatsApp inválido, máscara e limpeza de erros", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Solicitar agendamento" }).click();

    await expect(page).toHaveURL(/\/agendamento$/);
    await expect(page.locator("#campo-nome")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#campo-whatsapp")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#campo-autorizacao")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#campo-nome")).toBeFocused();

    // Corrigir nome limpa erro de nome
    await page.locator("#campo-nome").fill("João Santos");
    await expect(page.locator("#campo-nome-erro")).toBeHidden();

    // WhatsApp inválido (123) é rejeitado
    await page.locator("#campo-whatsapp").fill("123");
    await page.locator("#campo-autorizacao").check();
    await page.getByRole("button", { name: "Solicitar agendamento" }).click();
    await expect(page).toHaveURL(/\/agendamento$/);
    await expect(page.locator("#campo-whatsapp")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#campo-whatsapp")).toBeFocused();

    // Corrigir WhatsApp aplica máscara e limpa erro
    await page.locator("#campo-whatsapp").fill("75999999999");
    await expect(page.locator("#campo-whatsapp")).toHaveValue("(75) 99999-9999");
    await expect(page.locator("#campo-whatsapp-erro")).toBeHidden();
  });

  test("F13: somente dias 16 e 18 são interativos e operam via teclado", async ({ page }) => {
    await expect(page.locator("button[data-dia]")).toHaveCount(2);
    await expect(page.locator('.calendario-dia-indisponivel[aria-disabled="true"]')).toHaveCount(
      28
    );

    const dia18 = page.locator('button[data-dia="18"]');
    await dia18.focus();
    await page.keyboard.press("Enter");
    await expect(dia18).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: 18 de junho • 09h00");

    const horario1530 = page.locator('button[data-horario="15h30"]');
    await horario1530.focus();
    await page.keyboard.press("Space");
    await expect(horario1530).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: 18 de junho • 15h30");
  });
});
