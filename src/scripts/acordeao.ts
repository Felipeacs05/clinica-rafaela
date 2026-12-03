/**
 * Progressive enhancement para o componente Acordeao (<details>/<summary>).
 * Mantém aria-expanded coerente para leitores de tela sem impedir o uso sem JS.
 */

export function inicializarAcordeoes(): void {
  const acordeoes = document.querySelectorAll<HTMLDetailsElement>("details.acordeao");
  for (const detalhes of acordeoes) {
    const resumo = detalhes.querySelector("summary");
    if (!resumo) continue;

    const sincronizar = () => {
      resumo.setAttribute("aria-expanded", String(detalhes.open));
    };

    sincronizar();
    detalhes.addEventListener("toggle", sincronizar);
  }
}

inicializarAcordeoes();
