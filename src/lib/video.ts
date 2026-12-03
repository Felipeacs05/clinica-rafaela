/**
 * Utilitário puro para montar a especificação do player de vídeo sob demanda (LGPD).
 * Garante uso de youtube-nocookie.com, Vimeo dnt=1 e carregamento somente após clique.
 */
import type { ConfigVideoApresentacao } from "@/config/esquemas";

export type EspecificacaoPlayer =
  | { tipo: "nenhum" }
  | { tipo: "iframe"; src: string; titulo: string }
  | { tipo: "video"; url: string; urlWebm?: string; legendasVtt?: string; titulo: string };

/**
 * Converte a configuração de vídeo em uma especificação segura de reprodução sob clique.
 */
export function resolverPlayerVideo(
  config: Pick<
    ConfigVideoApresentacao,
    "provedor" | "id" | "url" | "urlWebm" | "legendasVtt" | "titulo"
  >
): EspecificacaoPlayer {
  if (config.provedor === "nenhum") {
    return { tipo: "nenhum" };
  }

  if (config.provedor === "youtube" && config.id) {
    const idLimpo = encodeURIComponent(config.id);
    return {
      tipo: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${idLimpo}?rel=0&autoplay=1`,
      titulo: config.titulo,
    };
  }

  if (config.provedor === "vimeo" && config.id) {
    const idLimpo = encodeURIComponent(config.id);
    return {
      tipo: "iframe",
      src: `https://player.vimeo.com/video/${idLimpo}?dnt=1&autoplay=1`,
      titulo: config.titulo,
    };
  }

  if (config.provedor === "arquivo" && config.url) {
    return {
      tipo: "video",
      url: config.url,
      urlWebm: config.urlWebm,
      legendasVtt: config.legendasVtt,
      titulo: config.titulo,
    };
  }

  return { tipo: "nenhum" };
}
