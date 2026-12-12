/**
 * Fluxos F23 e F24 — SEO e higiene técnica em todas as rotas do site:
 * lang="pt-BR", <title> único por página, description, canonical, noindex em demonstração,
 * robots.txt coerente, 404 do site, zero erros/avisos de console, zero 404 de assets,
 * zero requisições externas e zero inline styles/scripts violando CSP.
 */
import { expect, test } from "@playwright/test";
import { paginas } from "@/config/paginas";

const ROTAS_PRINCIPAIS = [
  ...Object.values(paginas).map((p) => p.rota),
  ...(paginas.blog.status === "ativa"
    ? [
        "/blog/o-que-esperar-da-primeira-sessao",
        "/blog/ansiedade-quando-buscar-apoio",
        "/blog/um-espaco-para-a-terapia-onde-voce-estiver",
      ]
    : []),
];

test("F23: todas as rotas têm lang pt-BR, title único, description, canonical, noindex e robots.txt coerente", async ({
  page,
  request,
}) => {
  const titulosVistos = new Set<string>();

  for (const rota of ROTAS_PRINCIPAIS) {
    await page.goto(rota);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

    const titulo = await page.title();
    expect(titulo.length).toBeGreaterThan(5);
    expect(titulosVistos.has(titulo), `Título duplicado encontrado em ${rota}: ${titulo}`).toBe(
      false
    );
    titulosVistos.add(titulo);

    const descricao = await page.locator('meta[name="description"]').getAttribute("content");
    expect(descricao && descricao.length).toBeGreaterThan(15);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBeTruthy();

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex,nofollow"
    );
  }

  const respostaRobots = await request.get("/robots.txt");
  expect(respostaRobots.status()).toBe(200);
  const textoRobots = await respostaRobots.text();
  expect(textoRobots).toContain("User-agent: *");
  expect(textoRobots).toContain("Disallow: /");

  const resposta404 = await page.goto("/rota-inexistente-para-teste-404");
  expect(resposta404?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("não foi encontrada");
});

test("F24: zero erros no console, zero 404 de assets, zero requisições externas e zero style/script inline inseguro", async ({
  page,
}) => {
  const errosConsole: string[] = [];
  const falhasHttp: string[] = [];
  const externas: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") {
      errosConsole.push(`[${msg.type()}] ${msg.text()}`);
    }
  });
  page.on("pageerror", (erro) => {
    errosConsole.push(`[pageerror] ${erro.message}`);
  });
  page.on("response", (res) => {
    if (res.status() >= 400) {
      falhasHttp.push(`${res.status()} ${res.url()}`);
    }
  });
  page.on("request", (req) => {
    const url = req.url();
    if (url.startsWith("http") && !url.startsWith("http://127.0.0.1")) {
      externas.push(url);
    }
  });

  for (const rota of ROTAS_PRINCIPAIS) {
    await page.goto(rota);
    // Verifica que não há scripts executáveis inline sem src nem atributos style="" inline (CSP estrita);
    // blocos declarativos type="application/ld+json" (Schema.org) não são executados pelo navegador.
    const scriptsInline = await page
      .locator('script:not([src]):not([type="application/ld+json"])')
      .count();
    expect(scriptsInline, `Script inline inesperado em ${rota}`).toBe(0);
    const estilosInline = await page.locator("[style]").count();
    expect(estilosInline, `Atributo style inline inesperado em ${rota}`).toBe(0);
  }

  expect(errosConsole).toEqual([]);
  expect(falhasHttp).toEqual([]);
  expect(externas).toEqual([]);
});
