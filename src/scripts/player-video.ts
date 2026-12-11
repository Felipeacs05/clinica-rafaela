/**
 * Controlador leve e acessível do player de vídeo personalizado (PlayerVideoHero.astro).
 * Suporta streaming HLS (.m3u8) nativo (Safari/iOS) e via hls.light.min.js self-hosted
 * carregado sob demanda apenas ao clicar em reproduzir (zero CDN externa, zero peso inicial).
 */

interface HlsInstancia {
  loadSource(url: string): void;
  attachMedia(video: HTMLVideoElement): void;
  on(evento: string, callback: () => void): void;
}

interface HlsConstrutor {
  new (config?: Record<string, unknown>): HlsInstancia;
  isSupported(): boolean;
  Events: {
    MANIFEST_PARSED: string;
  };
}

declare global {
  interface Window {
    Hls?: HlsConstrutor;
  }
}

let promessaHls: Promise<HlsConstrutor | null> | null = null;

function carregarHlsSobDemanda(): Promise<HlsConstrutor | null> {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (promessaHls) return promessaHls;

  promessaHls = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "/vendor/hls.light.min.js";
    script.async = true;
    script.onload = () => resolve(window.Hls ?? null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return promessaHls;
}

function formatarTempo(segundos: number): string {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const total = Math.floor(segundos);
  const mins = Math.floor(total / 60);
  const segs = total % 60;
  return `${mins}:${segs < 10 ? "0" : ""}${segs}`;
}

export function inicializarPlayersVideo(): void {
  const containers = document.querySelectorAll<HTMLElement>("[data-player-video]");

  for (const container of containers) {
    if (container.dataset.playerInicializado === "true") continue;
    container.dataset.playerInicializado = "true";

    const video = container.querySelector<HTMLVideoElement>("video");
    const hlsSrc = container.dataset.hlsSrc || "";
    const btnCapa = container.querySelector<HTMLButtonElement>('[data-acao="play-inicial"]');
    const btnPlay = container.querySelector<HTMLButtonElement>('[data-acao="alternar-play"]');
    const btnMudo = container.querySelector<HTMLButtonElement>('[data-acao="alternar-mudo"]');
    const btnTelaCheia = container.querySelector<HTMLButtonElement>('[data-acao="tela-cheia"]');
    const tempoEl = container.querySelector<HTMLElement>("[data-tempo]");
    const progressoEl = container.querySelector<HTMLProgressElement>("[data-progresso]");
    const bufferEl = container.querySelector<HTMLProgressElement>("[data-buffer]");
    const seekEl = container.querySelector<HTMLInputElement>("[data-seek]");

    if (!video || !btnPlay || !tempoEl || !progressoEl || !bufferEl || !seekEl) continue;

    let midiaAnexada = false;

    const anexarMidia = async (): Promise<void> => {
      if (midiaAnexada || !hlsSrc) return;
      midiaAnexada = true;

      if (!hlsSrc.endsWith(".m3u8")) {
        video.src = hlsSrc;
        return;
      }

      // Safari / iOS reproduzem HLS (.m3u8) nativamente sem precisar de JS extra
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = hlsSrc;
        return;
      }

      const Hls = await carregarHlsSobDemanda();
      if (Hls && Hls.isSupported()) {
        await new Promise<void>((resolve) => {
          const hls = new Hls({ startLevel: -1 });
          hls.on(Hls.Events.MANIFEST_PARSED, () => resolve());
          hls.loadSource(hlsSrc);
          hls.attachMedia(video);
        });
      } else {
        video.src = hlsSrc;
      }
    };

    const atualizarTempo = () => {
      const duracao = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const atual = video.currentTime || 0;
      const percentual = duracao > 0 ? (atual / duracao) * 100 : 0;

      tempoEl.textContent = `${formatarTempo(atual)} / ${formatarTempo(duracao)}`;
      progressoEl.value = percentual;
      seekEl.value = percentual.toFixed(1);
    };

    const atualizarBuffer = () => {
      const duracao = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (duracao <= 0 || video.buffered.length === 0) return;
      const fimBuffer = video.buffered.end(video.buffered.length - 1);
      bufferEl.value = Math.min(100, (fimBuffer / duracao) * 100);
    };

    const alternarReproducao = async () => {
      if (video.paused || video.ended) {
        container.dataset.iniciado = "true";
        container.dataset.estado = "carregando";
        try {
          await anexarMidia();
          await video.play();
        } catch {
          container.dataset.estado = "parado";
        }
      } else {
        video.pause();
      }
    };

    btnCapa?.addEventListener("click", () => {
      void alternarReproducao();
    });

    btnPlay.addEventListener("click", () => {
      void alternarReproducao();
    });

    video.addEventListener("click", () => {
      void alternarReproducao();
    });

    btnMudo?.addEventListener("click", () => {
      video.muted = !video.muted;
      container.dataset.mudo = video.muted ? "true" : "false";
    });

    btnTelaCheia?.addEventListener("click", () => {
      if (document.fullscreenElement) {
        void document.exitFullscreen();
      } else if (container.requestFullscreen) {
        void container.requestFullscreen();
      } else if (video.requestFullscreen) {
        void video.requestFullscreen();
      }
    });

    seekEl.addEventListener("input", () => {
      const duracao = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (duracao <= 0) return;
      const destino = (Number(seekEl.value) / 100) * duracao;
      video.currentTime = destino;
      progressoEl.value = Number(seekEl.value);
    });

    video.addEventListener("playing", () => {
      container.dataset.iniciado = "true";
      container.dataset.estado = "tocando";
    });

    video.addEventListener("waiting", () => {
      container.dataset.estado = "carregando";
    });

    video.addEventListener("pause", () => {
      container.dataset.estado = "parado";
    });

    video.addEventListener("ended", () => {
      container.dataset.estado = "parado";
    });

    video.addEventListener("loadedmetadata", atualizarTempo);
    video.addEventListener("timeupdate", atualizarTempo);
    video.addEventListener("progress", atualizarBuffer);
  }
}

inicializarPlayersVideo();
