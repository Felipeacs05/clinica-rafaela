/**
 * Gera /robots.txt de forma estática coerente com o modo de indexação do site.
 * Enquanto indexacaoAtiva for false, bloqueia (Disallow: /); quando ativa, libera e aponta /sitemap.xml.
 */
import type { APIRoute } from "astro";
import { modo, seoBase } from "@/config/site";

export const GET: APIRoute = () => {
  const baseLimpa = seoBase.siteUrl.replace(/\/+$/, "");

  const corpo = !modo.indexacaoAtiva
    ? ["User-agent: *", "Disallow: /", ""].join("\n")
    : [
        "User-agent: *",
        "Allow: /",
        "Disallow: /confirmacao",
        "",
        `Sitemap: ${baseLimpa}/sitemap.xml`,
        "",
      ].join("\n");

  return new Response(corpo, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
