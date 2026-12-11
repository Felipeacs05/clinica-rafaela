/**
 * Controlador leve e acessível do player de vídeo personalizado (PlayerVideoHero.astro).
 * Atualiza barra de progresso, buffer, tempo, mudo, tela cheia e estado de carregamento
 * sem usar estilos inline (100% compatível com CSP estrita).
 */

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
    const btnCapa = container.querySelector<HTMLButtonElement>('[data-acao="play-inicial"]');
    const btnPlay = container.querySelector<HTMLButtonElement>('[data-acao="alternar-play"]');
    const btnMudo = container.querySelector<HTMLButtonElement>('[data-acao="alternar-mudo"]');
    const btnTelaCheia = container.querySelector<HTMLButtonElement>('[data-acao="tela-cheia"]');
    const tempoEl = container.querySelector<HTMLElement>("[data-tempo]");
    const progressoEl = container.querySelector<HTMLProgressElement>("[data-progresso]");
    const bufferEl = container.querySelector<HTMLProgressElement>("[data-buffer]");
    const seekEl = container.querySelector<HTMLInputElement>("[data-seek]");

    if (!video || !btnPlay || !tempoEl || !progressoEl || !bufferEl || !seekEl) continue;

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
