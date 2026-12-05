/**
 * Testes E2E de Identidade Visual (Seção 13):
 * - Logo do header visível, naturalWidth > 0, totalmente contido no header (sem corte),
 *   proporção preservada (±2%) e linha divisória abaixo do bottom do logo em 1440/820/390/320px;
 * - Tokens da marca aplicados no computedStyle (Poppins, #db8b72, #906749);
 * - Fontes carregadas (document.fonts.check);
 * - Favicon, apple-touch-icon, site.webmanifest e og-image respondem HTTP 200.
 */
import { expect, test } from "@playwright/test";

const LARGURAS = [1440, 820, 390, 320];

test("Identidade visual: logo do header inteiro e sem corte em 1440/820/390/320px", async ({
  page,
  viewport,
}) => {
  if (!viewport || viewport.width !== 1440) {
    return;
  }

  for (const largura of LARGURAS) {
    await page.setViewportSize({ width: largura, height: 900 });
    await page.goto("/");

    const header = page.locator("header.cabecalho");
    const logo = header.locator("a.marca img.logo-marca");

    await expect(logo, `Logo visível @ ${largura}px`).toBeVisible();

    const metricas = await logo.evaluate((img: HTMLImageElement) => {
      const rImg = img.getBoundingClientRect();
      const headerEl = img.closest("header")!;
      const rHeader = headerEl.getBoundingClientRect();
      const linkEl = img.closest("a")!;
      const rLink = linkEl.getBoundingClientRect();
      return {
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        imgTop: rImg.top,
        imgBottom: rImg.bottom,
        imgLeft: rImg.left,
        imgRight: rImg.right,
        imgWidth: rImg.width,
        imgHeight: rImg.height,
        headerTop: rHeader.top,
        headerBottom: rHeader.bottom,
        headerLeft: rHeader.left,
        headerRight: rHeader.right,
        linkClip: linkEl.scrollHeight > linkEl.clientHeight + 2,
        overflowHorizontal: document.documentElement.scrollWidth > window.innerWidth + 1,
        linkBottom: rLink.bottom,
      };
    });

    expect(metricas.naturalWidth, `naturalWidth > 0 @ ${largura}px`).toBeGreaterThan(0);
    expect(metricas.imgTop, `Logo não encosta/corta no topo @ ${largura}px`).toBeGreaterThanOrEqual(
      metricas.headerTop + 4
    );
    expect(
      metricas.headerBottom,
      `Linha inferior do header abaixo do bottom do logo @ ${largura}px`
    ).toBeGreaterThanOrEqual(metricas.imgBottom + 4);
    expect(metricas.imgLeft, `Logo dentro da borda esquerda @ ${largura}px`).toBeGreaterThanOrEqual(
      metricas.headerLeft
    );
    expect(metricas.imgRight, `Logo dentro da borda direita @ ${largura}px`).toBeLessThanOrEqual(
      metricas.headerRight
    );
    expect(metricas.linkClip, `Ancestral sem clipping @ ${largura}px`).toBe(false);
    expect(metricas.overflowHorizontal, `Zero overflow horizontal @ ${largura}px`).toBe(false);

    const proporcaoNatural = metricas.naturalWidth / metricas.naturalHeight;
    const proporcaoExibida = metricas.imgWidth / metricas.imgHeight;
    const desvioRelativo = Math.abs(proporcaoExibida - proporcaoNatural) / proporcaoNatural;
    expect(desvioRelativo, `Proporção preservada @ ${largura}px`).toBeLessThanOrEqual(0.02);
  }
});

test("Identidade visual: cores, fonte Poppins e derivados públicos respondem 200", async ({
  page,
  request,
  viewport,
}) => {
  if (!viewport || viewport.width !== 1440) {
    return;
  }

  await page.goto("/");

  const fonteBody = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(fonteBody.toLowerCase()).toContain("poppins");

  const fonteCarregada = await page.evaluate(async () => {
    await document.fonts.ready;
    return document.fonts.check('16px "Poppins"') || document.fonts.check("16px Poppins");
  });
  expect(fonteCarregada).toBe(true);

  const corBotaoPrimario = await page
    .locator(".botao-destaque")
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(corBotaoPrimario).toBe("rgb(219, 139, 114)"); // #db8b72

  const corRodape = await page
    .locator("footer.rodape")
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(corRodape).toBe("rgb(144, 103, 73)"); // #906749

  for (const ativo of [
    "/favicon.ico",
    "/favicon.svg",
    "/apple-touch-icon.png",
    "/icon-192.png",
    "/icon-512.png",
    "/og-image.png",
    "/site.webmanifest",
  ]) {
    const resp = await request.get(ativo);
    expect(resp.status(), `${ativo} deve responder 200`).toBe(200);
  }
});
