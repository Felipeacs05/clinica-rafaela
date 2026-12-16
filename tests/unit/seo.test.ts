/**
 * Testes unitários de metadados SEO e JSON-LD Schema.org (src/lib/seo.ts).
 */
import { describe, expect, it } from "vitest";
import { montarJsonLdClinica, montarSeo } from "@/lib/seo";

describe("montarSeo e JSON-LD (src/lib/seo.ts)", () => {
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

  it("libera index,follow quando indexacaoAtiva = true e mantém noindex em páginas inativas", () => {
    const ativa = montarSeo({
      titulo: "Contato",
      descricao: "Contato",
      caminho: "/contato",
      indexacaoAtiva: true,
    });
    expect(ativa.robots).toBe("index,follow");

    const emConstrucao = montarSeo({
      titulo: "Em construção",
      descricao: "Em breve",
      caminho: "/sobre",
      noindex: true,
      indexacaoAtiva: true,
    });
    expect(emConstrucao.robots).toBe("noindex,nofollow");
  });

  it("preserva barra raiz para a página inicial", () => {
    const seo = montarSeo({
      titulo: "Psicóloga em Feira de Santana",
      descricao: "Home",
      caminho: "/",
    });

    expect(seo.canonical.endsWith("/")).toBe(true);
  });

  it("gera JSON-LD Schema.org válido com WebSite, logo, CRP, endereço e contato da clínica", () => {
    const json = JSON.parse(montarJsonLdClinica()) as {
      "@context": string;
      "@graph": Array<Record<string, unknown>>;
    };
    expect(json["@context"]).toBe("https://schema.org");
    expect(json["@graph"]).toHaveLength(2);

    const site = json["@graph"][0];
    expect(site["@type"]).toBe("WebSite");
    expect(site.name).toBe("Espaço Terapêutico Entrelinhas");

    const clinicaLd = json["@graph"][1];
    expect(clinicaLd["@type"]).toEqual(["Psychologist", "LocalBusiness"]);
    expect(clinicaLd.identifier).toBe("CRP-03/8012");
    expect(clinicaLd.telephone).toBe("+5575992719233");
    expect(String(clinicaLd.logo)).toContain("/icon-512.png");
    expect((clinicaLd.address as Record<string, string>).addressLocality).toBe("Feira de Santana");
    expect((clinicaLd.address as Record<string, string>).postalCode).toBe("44001-525");
  });
});
