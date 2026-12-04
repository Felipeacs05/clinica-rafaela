/**
 * Testes unitários de metadados SEO (src/lib/seo.ts).
 */
import { describe, expect, it } from "vitest";
import { montarSeo } from "@/lib/seo";

describe("montarSeo (src/lib/seo.ts)", () => {
  it("monta título no padrão '{H1} — {nome}', canonical sem barra final e noindex em demonstração", () => {
    const seo = montarSeo({
      titulo: "Sobre a psicóloga",
      descricao: "Descrição de teste",
      caminho: "/sobre/",
    });

    expect(seo.tituloCompleto).toBe("Sobre a psicóloga — Rafaela Amorim");
    expect(seo.canonical.endsWith("/sobre")).toBe(true);
    expect(seo.robots).toBe("noindex,nofollow");
    expect(seo.idioma).toBe("pt-BR");
  });

  it("preserva barra raiz para a página inicial", () => {
    const seo = montarSeo({
      titulo: "Um espaço seguro para cuidar de você",
      descricao: "Home",
      caminho: "/",
    });

    expect(seo.canonical.endsWith("/")).toBe(true);
  });
});
