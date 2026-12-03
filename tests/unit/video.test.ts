/**
 * Testes unitários da resolução de player de vídeo sob demanda (src/lib/video.ts).
 */
import { describe, expect, it } from "vitest";
import { resolverPlayerVideo } from "@/lib/video";

describe("resolverPlayerVideo (src/lib/video.ts)", () => {
  it("retorna tipo nenhum quando provedor é nenhum", () => {
    expect(resolverPlayerVideo({ provedor: "nenhum", titulo: "Teste" })).toEqual({
      tipo: "nenhum",
    });
  });

  it("gera URL youtube-nocookie com rel=0 e autoplay=1 (somente sob clique)", () => {
    expect(
      resolverPlayerVideo({ provedor: "youtube", id: "dQw4w9WgXcQ", titulo: "Vídeo" })
    ).toEqual({
      tipo: "iframe",
      src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1",
      titulo: "Vídeo",
    });
  });

  it("gera URL Vimeo com dnt=1", () => {
    expect(resolverPlayerVideo({ provedor: "vimeo", id: "123456789", titulo: "Vídeo" })).toEqual({
      tipo: "iframe",
      src: "https://player.vimeo.com/video/123456789?dnt=1&autoplay=1",
      titulo: "Vídeo",
    });
  });

  it("gera especificação de tag video para provedor arquivo com legendas", () => {
    expect(
      resolverPlayerVideo({
        provedor: "arquivo",
        url: "https://cdn.exemplo.com/apresentacao.mp4",
        urlWebm: "https://cdn.exemplo.com/apresentacao.webm",
        legendasVtt: "https://cdn.exemplo.com/legendas.vtt",
        titulo: "Apresentação",
      })
    ).toEqual({
      tipo: "video",
      url: "https://cdn.exemplo.com/apresentacao.mp4",
      urlWebm: "https://cdn.exemplo.com/apresentacao.webm",
      legendasVtt: "https://cdn.exemplo.com/legendas.vtt",
      titulo: "Apresentação",
    });
  });
});
