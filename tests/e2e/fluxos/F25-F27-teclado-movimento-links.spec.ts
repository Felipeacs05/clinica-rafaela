/**
 * Fluxos F25, F26 e F27:
 * F25: Agendamento completo e navegação somente por teclado.
 * F26: prefers-reduced-motion desliga transições e scroll suave.
 * F27: Varredura de todos os links internos (<a href>) e âncoras sem 404.
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

const ROTAS_SITE = [
  ...Object.values(paginas).map((p) => p.rota),
  ...(paginas.blog.status === "ativa"
    ? [
        "/blog/o-que-esperar-da-primeira-sessao",
        "/blog/ansiedade-quando-buscar-apoio",
        "/blog/um-espaco-para-a-terapia-onde-voce-estiver",
      ]
    : []),
];

test("F25: é possível operar a página principal ou agendamento somente pelo teclado", async ({
  page,
}) => {
  if (paginas.agendamento.status !== "ativa") {
    await page.goto("/");
    const primeiroAcordeao = page.locator("details.acordeao summary").first();
    await primeiroAcordeao.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("details.acordeao").first()).toHaveAttribute("open", "");
    return;
  }

  await page.goto("/agendamento");
  await page.evaluate(() =>
    localStorage.setItem(
      "consentimento-cookies",
      JSON.stringify({ decisao: "recusado", data: "2026-12-03T00:00:00.000Z" })
    )
  );
  await page.reload();

  // Seleciona dia 18 e horário 15h30 via teclado
  await page.locator('button[data-dia="18"]').focus();
  await page.keyboard.press("Enter");
  await page.locator('button[data-horario="15h30"]').focus();
  await page.keyboard.press("Space");

  // Alterna modalidade para Online via teclado
  await page.locator('button[data-modalidade="online"]').focus();
  await page.keyboard.press("Enter");

  // Preenche campos via teclado
  await page.locator("#campo-nome").focus();
  await page.keyboard.type("Carla Souza");
  await page.keyboard.press("Tab");
  await page.keyboard.type("75988887777");
  await page.locator("#campo-autorizacao").focus();
  await page.keyboard.press("Space");

  // Envia pelo teclado
  await page.getByRole("button", { name: "Solicitar agendamento" }).focus();
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/confirmacao$/);
  await expect(page.getByText("Simulação concluída")).toBeVisible();
});

test("F26: com prefers-reduced-motion: reduce, transições são desativadas e scroll-behavior é auto", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const metricas = await page.evaluate(() => {
    const htmlScroll = getComputedStyle(document.documentElement).scrollBehavior;
    const botao = document.querySelector(".botao-destaque");
    const duracao = botao ? parseFloat(getComputedStyle(botao).transitionDuration) : 0;
    return { htmlScroll, duracao };
  });

  expect(metricas.htmlScroll).toBe("auto");
  expect(metricas.duracao).toBeLessThanOrEqual(0.001);
});

test("F27: varredura de todos os links internos e âncoras sem 404", async ({ page, request }) => {
  const destinos = new Set<string>();
  const ancorasPorRota = new Map<string, Set<string>>();

  for (const rota of ROTAS_SITE) {
    await page.goto(rota);
    const links = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]")).map(
        (a) => a.getAttribute("href") || ""
      )
    );

    for (const href of links) {
      if (
        !href ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        continue;
      }

      if (href.startsWith("#")) {
        const id = href.slice(1);
        if (!ancorasPorRota.has(rota)) ancorasPorRota.set(rota, new Set());
        ancorasPorRota.get(rota)?.add(id);
        continue;
      }

      const [caminho, hash] = href.split("#");
      if (caminho) {
        destinos.add(caminho);
        if (hash) {
          if (!ancorasPorRota.has(caminho)) ancorasPorRota.set(caminho, new Set());
          ancorasPorRota.get(caminho)?.add(hash);
        }
      }
    }
  }

  for (const caminho of destinos) {
    const res = await request.get(caminho);
    expect(res.status(), `Link interno quebrado: ${caminho}`).toBe(200);
  }

  for (const [rota, ids] of ancorasPorRota.entries()) {
    await page.goto(rota);
    for (const id of ids) {
      await expect(page.locator(`#${id}`), `Âncora #${id} ausente em ${rota}`).toHaveCount(1);
    }
  }
});
