/**
 * Sitemap XML estático gerado dinamicamente a partir de src/config/paginas.ts.
 * Inclui apenas páginas com status "ativa" e indexáveis (exclui "em-construcao" e /confirmacao).
 */
import type { APIRoute } from "astro";
import { listarPaginasPorStatus } from "@/config/paginas";
import { seoBase } from "@/config/site";

export const GET: APIRoute = () => {
  const base = seoBase.siteUrl.replace(/\/+$/, "");
  const ativas = listarPaginasPorStatus("ativa").filter(([, def]) => def.indexavel !== false);

  const itens = ativas
    .map(([, def]) => {
      const loc = def.rota === "/" ? `${base}/` : `${base}${def.rota}`;
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${itens}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
