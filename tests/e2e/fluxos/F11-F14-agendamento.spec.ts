/**
 * Fluxos F11 a F14 — Página Agendamento:
 * F11: caminho feliz completo (dias da semana -> turno -> modalidade -> preenchimento -> WhatsApp + /confirmacao).
 * F12: validações acessíveis (submit vazio, foco no 1º inválido, WhatsApp inválido, máscara e limpeza ao corrigir).
 * F13: operação por teclado nos botões de dias da semana e turnos, mantendo sempre ao menos 1 dia ativo.
 * F14: privacidade de dados (zero POST/PUT e zero dado na URL de /confirmacao).
 */
import { expect, test } from "@playwright/test";

test.describe("Agendamento (/agendamento) — Fluxos F11 a F14", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const urlsAbertas: string[] = [];
      (window as unknown as { __urlsAbertas?: string[] }).__urlsAbertas = urlsAbertas;
      window.open = ((url?: string | URL) => {
        if (url) urlsAbertas.push(String(url));
        return null;
      }) as typeof window.open;
    });

    await page.goto("/agendamento");
    await page.evaluate(() =>
      localStorage.setItem(
        "consentimento-cookies",
        JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
      )
    );
    await page.reload();
  });

  test("F11 e F14: seleciona dias, turno e Online, monta link wa.me oficial sem POST/PUT @smoke", async ({
    page,
  }) => {
    const requisicoesEscrita: string[] = [];
    page.on("request", (req) => {
      if (["POST", "PUT", "PATCH"].includes(req.method())) {
        requisicoesEscrita.push(`${req.method()} ${req.url()}`);
      }
    });

    // Estado inicial: Segunda + Manhã + Presencial
    await expect(page.locator('button[data-dia-semana="segunda"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator('button[data-turno="manha"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator('button[data-modalidade="presencial"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: Segunda • Manhã");

    // Adicionar Quarta e trocar turno para Tarde
    await page.locator('button[data-dia-semana="quarta"]').click();
    await expect(page.locator("#agendamento-resumo")).toHaveText(
      "Seleção: Segunda, Quarta • Manhã"
    );

    await page.locator('button[data-turno="tarde"]').click();
    await expect(page.locator("#agendamento-resumo")).toHaveText(
      "Seleção: Segunda, Quarta • Tarde"
    );

    // Selecionar Online troca nota
    await page.locator('button[data-modalidade="online"]').click();
    await expect(page.locator("#agendamento-nota-modalidade")).toContainText("videochamada");

    // Preencher formulário e enviar
    await page.locator("#campo-nome").fill("Maria Oliveira");
    await page.locator("#campo-whatsapp").fill("75999998888");
    await expect(page.locator("#campo-whatsapp")).toHaveValue("(75) 99999-8888");
    await page.locator("#campo-autorizacao").check();

    // Captura a URL do WhatsApp antes da navegação para /confirmacao
    const promessaUrlWpp = page.evaluate(
      () =>
        new Promise<string>((resolve) => {
          const originalOpen = window.open;
          window.open = ((url?: string | URL) => {
            if (url) resolve(String(url));
            return originalOpen(url);
          }) as typeof window.open;
        })
    );

    await page.getByRole("button", { name: "Solicitar agendamento" }).click();
    const urlWpp = await promessaUrlWpp;
    expect(urlWpp).toContain("https://wa.me/5575992719233?text=");
    expect(decodeURIComponent(urlWpp)).toContain("Segunda, Quarta • Tarde (Online)");
    expect(decodeURIComponent(urlWpp)).toContain("Maria Oliveira");

    await page.waitForURL(/\/confirmacao$/);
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

  test("F13: dias da semana e turnos operam via teclado e mantêm ao menos 1 dia selecionado", async ({
    page,
  }) => {
    await expect(page.locator("button[data-dia-semana]")).toHaveCount(6);
    await expect(page.locator("button[data-turno]")).toHaveCount(3);

    // Tentar desmarcar o único dia selecionado mantém Segunda ativa
    const segunda = page.locator('button[data-dia-semana="segunda"]');
    await segunda.click();
    await expect(segunda).toHaveAttribute("aria-pressed", "true");

    const sexta = page.locator('button[data-dia-semana="sexta"]');
    await sexta.focus();
    await page.keyboard.press("Enter");
    await expect(sexta).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: Segunda, Sexta • Manhã");

    const noite = page.locator('button[data-turno="noite"]');
    await noite.focus();
    await page.keyboard.press("Space");
    await expect(noite).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#agendamento-resumo")).toHaveText("Seleção: Segunda, Sexta • Noite");
  });
});
