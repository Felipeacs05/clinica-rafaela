/**
 * Controla a abertura e o fechamento acessíveis dos diálogos nativos (<dialog>).
 * Garante foco preso (nativo de showModal), fechamento por Esc/botão/backdrop,
 * bloqueio de rolagem do body e devolução de foco ao elemento gatilho.
 */

const gatilhosPorDialogo = new WeakMap<HTMLDialogElement, HTMLElement>();

function atualizarTravaRolagem(): void {
  const algumAberto = document.querySelector("dialog[open]") !== null;
  document.body.classList.toggle("sem-rolagem", algumAberto);
}

/**
 * Inicializa listeners de abertura, fechamento e devolução de foco para todos os diálogos.
 */
export function inicializarDialogos(): void {
  const dialogos = document.querySelectorAll<HTMLDialogElement>("dialog.dialogo-aviso");

  for (const dialogo of dialogos) {
    if (dialogo.dataset.dialogoInicializado === "true") continue;
    dialogo.dataset.dialogoInicializado = "true";

    dialogo.addEventListener("click", (evento) => {
      if (evento.target === dialogo) {
        dialogo.close();
      }
    });

    dialogo.addEventListener("close", () => {
      atualizarTravaRolagem();
      const gatilho = gatilhosPorDialogo.get(dialogo);
      if (gatilho && document.contains(gatilho)) {
        gatilho.focus();
      }
    });

    const botoesFechar = dialogo.querySelectorAll<HTMLElement>("[data-fecha-dialogo]");
    for (const botao of botoesFechar) {
      botao.addEventListener("click", () => {
        dialogo.close();
      });
    }
  }

  document.addEventListener("click", (evento) => {
    const alvo = evento.target instanceof Element ? evento.target : null;
    const gatilho = alvo?.closest<HTMLElement>("[data-abre-dialogo]");
    if (!gatilho) return;

    const idDialogo = gatilho.dataset.abreDialogo;
    if (!idDialogo) return;

    const dialogo = document.getElementById(idDialogo);
    if (!(dialogo instanceof HTMLDialogElement)) return;

    evento.preventDefault();

    const menuMobile = document.getElementById("menu-mobile");
    let elementoRetorno: HTMLElement = gatilho;
    if (
      menuMobile instanceof HTMLDialogElement &&
      menuMobile.open &&
      menuMobile.contains(gatilho)
    ) {
      menuMobile.close();
      const botaoHamburguer = document.getElementById("botao-menu-mobile");
      if (botaoHamburguer) {
        elementoRetorno = botaoHamburguer;
      }
    }

    gatilhosPorDialogo.set(dialogo, elementoRetorno);
    if (!dialogo.open) {
      dialogo.showModal();
    }
    atualizarTravaRolagem();
  });
}

inicializarDialogos();
