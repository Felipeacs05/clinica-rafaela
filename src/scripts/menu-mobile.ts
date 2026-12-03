/**
 * Controla o menu mobile modal (#menu-mobile).
 * Mantém aria-expanded sincronizado, trava rolagem do body e devolve foco ao hambúrguer.
 */

function atualizarTravaRolagem(): void {
  const algumAberto = document.querySelector("dialog[open]") !== null;
  document.body.classList.toggle("sem-rolagem", algumAberto);
}

/**
 * Inicializa abertura, fechamento e foco do menu mobile.
 */
export function inicializarMenuMobile(): void {
  const botao = document.getElementById("botao-menu-mobile");
  const menu = document.getElementById("menu-mobile");
  if (!botao || !(menu instanceof HTMLDialogElement)) return;
  if (menu.dataset.menuInicializado === "true") return;
  menu.dataset.menuInicializado = "true";

  let abriuOutroDialogo = false;

  botao.addEventListener("click", () => {
    if (menu.open) {
      menu.close();
      return;
    }
    abriuOutroDialogo = false;
    menu.showModal();
    botao.setAttribute("aria-expanded", "true");
    atualizarTravaRolagem();
  });

  const botaoFechar = menu.querySelector<HTMLElement>("[data-fecha-menu-mobile]");
  botaoFechar?.addEventListener("click", () => {
    menu.close();
  });

  menu.addEventListener("click", (evento) => {
    if (evento.target === menu) {
      menu.close();
      return;
    }

    const alvo = evento.target instanceof Element ? evento.target : null;
    const itemDialogo = alvo?.closest<HTMLElement>("[data-abre-dialogo]");
    if (itemDialogo) {
      abriuOutroDialogo = true;
      return;
    }

    const link = alvo?.closest("a[href]");
    if (link) {
      menu.close();
    }
  });

  menu.addEventListener("close", () => {
    botao.setAttribute("aria-expanded", "false");
    atualizarTravaRolagem();
    if (!abriuOutroDialogo) {
      botao.focus();
    }
    abriuOutroDialogo = false;
  });
}

inicializarMenuMobile();
