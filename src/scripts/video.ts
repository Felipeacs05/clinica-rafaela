/**
 * Script de fachada de vídeo (VideoApresentacao): cria o iframe ou <video>
 * SOMENTE após o clique explícito do usuário, evitando requisições externas no carregamento.
 */
import { resolverPlayerVideo } from "@/lib/video";

export function inicializarVideos(): void {
  const paineis = document.querySelectorAll<HTMLElement>("[data-video-painel]");

  for (const painel of paineis) {
    const provedor = painel.dataset.videoProvedor as
      "nenhum" | "youtube" | "vimeo" | "arquivo" | undefined;

    if (!provedor || provedor === "nenhum") continue;

    const botao = painel.querySelector<HTMLButtonElement>("[data-video-iniciar]");
    const container = painel.querySelector<HTMLElement>("[data-video-container]");
    if (!botao || !container) continue;

    botao.addEventListener("click", () => {
      if (container.dataset.videoCarregado === "true") return;

      const spec = resolverPlayerVideo({
        provedor,
        id: painel.dataset.videoId,
        url: painel.dataset.videoUrl,
        urlWebm: painel.dataset.videoWebm,
        legendasVtt: painel.dataset.videoLegendas,
        titulo: painel.dataset.videoTitulo || "Vídeo de apresentação",
      });

      if (spec.tipo === "nenhum") return;

      container.innerHTML = "";
      container.dataset.videoCarregado = "true";

      if (spec.tipo === "iframe") {
        const iframe = document.createElement("iframe");
        iframe.src = spec.src;
        iframe.title = spec.titulo;
        iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.className = "video-player";
        container.appendChild(iframe);
        return;
      }

      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "none";
      video.setAttribute("aria-label", spec.titulo);
      video.className = "video-player";

      if (spec.urlWebm) {
        const fonteWebm = document.createElement("source");
        fonteWebm.src = spec.urlWebm;
        fonteWebm.type = "video/webm";
        video.appendChild(fonteWebm);
      }

      const fonteMp4 = document.createElement("source");
      fonteMp4.src = spec.url;
      fonteMp4.type = "video/mp4";
      video.appendChild(fonteMp4);

      if (spec.legendasVtt) {
        const trilha = document.createElement("track");
        trilha.kind = "captions";
        trilha.src = spec.legendasVtt;
        trilha.srclang = "pt-BR";
        trilha.label = "Português";
        trilha.default = true;
        video.appendChild(trilha);
      }

      container.appendChild(video);
      void video.play().catch(() => {
        // Reprodução bloqueada pelo navegador — usuário pode acionar os controles nativos
      });
    });
  }
}

inicializarVideos();
