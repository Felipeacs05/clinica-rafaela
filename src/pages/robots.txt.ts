/**
 * Gera /robots.txt de forma estática coerente com o modo do site.
 * Em demonstração bloqueia indexação (Disallow: /); em produção libera e referencia o sitemap.
 */
import type { APIRoute } from "astro";
import { modo, seoBase } from "@/config/site";

export const GET: APIRoute = () => {
  const baseLimpa = seoBase.siteUrl.replace(/\/+$/, "");

  const corpo = modo.demonstracao
    ? ["User-agent: *", "Disallow: /", ""].join("\n")
    : [
        "User-agent: *",
        "Allow: /",
        "Disallow: /confirmacao",
        "",
        `Sitemap: ${baseLimpa}/sitemap-index.xml`,
        "",
      ].join("\n");

  return new Response(corpo, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
