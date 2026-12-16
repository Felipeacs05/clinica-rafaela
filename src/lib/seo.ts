/**
 * Construção de metadados de SEO (title, canonical, robots e JSON-LD Schema.org)
 * coerentes com o modo de indexação do site.
 */
import { clinica, modo, seoBase } from "@/config/site";
import { interpolar } from "./texto";

export interface MetadadosSeoEntrada {
  titulo: string;
  descricao: string;
  caminho: string;
  noindex?: boolean;
  tituloExato?: boolean;
  indexacaoAtiva?: boolean;
}

export interface MetadadosSeoSaida {
  tituloCompleto: string;
  descricao: string;
  canonical: string;
  robots: string;
  corTema: string;
  idioma: string;
}

/**
 * Gera os metadados finais de uma página.
 * Enquanto indexacaoAtiva for false (ou quando noindex = true), emite "noindex,nofollow".
 */
export function montarSeo(entrada: MetadadosSeoEntrada): MetadadosSeoSaida {
  const tituloCompleto = entrada.tituloExato
    ? entrada.titulo
    : interpolar(seoBase.padraoTitulo, clinica, { titulo: entrada.titulo });

  const caminhoNormalizado = entrada.caminho === "/" ? "/" : entrada.caminho.replace(/\/+$/, "");
  const baseLimpa = seoBase.siteUrl.replace(/\/+$/, "");
  const canonical = `${baseLimpa}${caminhoNormalizado}`;

  const podeIndexar = entrada.indexacaoAtiva ?? modo.indexacaoAtiva;
  const bloquearIndexacao = !podeIndexar || Boolean(entrada.noindex);

  return {
    tituloCompleto,
    descricao: entrada.descricao,
    canonical,
    robots: bloquearIndexacao ? "noindex,nofollow" : "index,follow",
    corTema: seoBase.corTema,
    idioma: seoBase.idioma,
  };
}

/**
 * Monta dados estruturados Schema.org (JSON-LD) para SEO local da clínica em Feira de Santana-BA.
 */
export function montarJsonLdClinica(): string {
  const baseLimpa = seoBase.siteUrl.replace(/\/+$/, "");
  const telefoneFormatado = clinica.whatsappE164 ? `+${clinica.whatsappE164}` : undefined;

  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: clinica.nomeEspaco,
        alternateName: ["Entrelinhas", "Espaço Entrelinhas", "Clínica Entrelinhas"],
        url: `${baseLimpa}/`,
      },
      {
        "@type": ["Psychologist", "LocalBusiness"],
        name: `${clinica.nomeEspaco} — ${clinica.nome}, Psicóloga`,
        alternateName: clinica.nomeEspaco,
        url: `${baseLimpa}/`,
        logo: `${baseLimpa}/icon-512.png`,
        image: `${baseLimpa}/og-image.png`,
        description: `Atendimento psicológico presencial em ${clinica.cidade}-${clinica.uf} e online, pela abordagem psicanalítica, com ${clinica.nome} (CRP-${clinica.crp}).`,
        identifier: `CRP-${clinica.crp}`,
        ...(telefoneFormatado ? { telephone: telefoneFormatado } : {}),
        ...(clinica.emailReal ? { email: clinica.emailReal } : {}),
        sameAs: [clinica.instagramUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: `${clinica.enderecoCompleto} - ${clinica.bairro}`,
          addressLocality: clinica.cidade,
          addressRegion: clinica.uf,
          postalCode: clinica.cep,
          addressCountry: "BR",
        },
        areaServed: [clinica.cidade, "Brasil (atendimento online)"],
      },
    ],
  };

  return JSON.stringify(dados);
}
