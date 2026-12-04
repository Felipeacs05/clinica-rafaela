/**
 * Configuração principal do Astro.
 * Define geração 100% estática para Cloudflare Pages, URLs limpas sem barra final
 * e integração condicional de sitemap apenas fora do modo demonstração.
 */
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const modoDemonstracao = process.env.PUBLIC_MODO_DEMO !== "false";
const siteUrl = process.env.PUBLIC_SITE_URL || "https://clinica-rafaela.pages.dev";

export default defineConfig({
  site: siteUrl,
  output: "static",
  trailingSlash: "never",
  build: {
    format: "directory",
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: modoDemonstracao ? [] : [sitemap()],
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
