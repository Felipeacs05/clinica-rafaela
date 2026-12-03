/**
 * Construção de metadados de SEO (title, canonical e robots) coerentes com o modo do site.
 */
import { clinica, modo, seoBase } from "@/config/site";
import { interpolar } from "./texto";

export interface MetadadosSeoEntrada {
  titulo: string;
  descricao: string;
  caminho: string;
  noindex?: boolean;
  tituloExato?: boolean;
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
 * Em modo demonstração (ou quando noindex = true), emite "noindex,nofollow".
 */
export function montarSeo(entrada: MetadadosSeoEntrada): MetadadosSeoSaida {
  const tituloCompleto = entrada.tituloExato
    ? entrada.titulo
    : interpolar(seoBase.padraoTitulo, clinica, { titulo: entrada.titulo });

  const caminhoNormalizado = entrada.caminho === "/" ? "/" : entrada.caminho.replace(/\/+$/, "");
  const baseLimpa = seoBase.siteUrl.replace(/\/+$/, "");
  const canonical = `${baseLimpa}${caminhoNormalizado}`;

  const bloquearIndexacao = modo.demonstracao || Boolean(entrada.noindex);

  return {
    tituloCompleto,
    descricao: entrada.descricao,
    canonical,
    robots: bloquearIndexacao ? "noindex,nofollow" : "index,follow",
    corTema: seoBase.corTema,
    idioma: seoBase.idioma,
  };
}
