/**
 * Itens de navegação do cabeçalho desktop e do menu mobile.
 *
 * Refs: ESPECIFICACAO-FIGMA.md 4.1 e 4.2 · Pendência P2
 */
import { esquemaNavegacao } from "./esquemas";
import { rotas } from "./site";

export const navegacao = esquemaNavegacao.parse({
  principal: [
    { rotulo: "Início", href: rotas.inicio, tipo: "rota" },
    { rotulo: "Contato", href: rotas.contato, tipo: "rota" },
  ],
  ctaCabecalho: {
    rotulo: "Agendar",
    href: rotas.agendamento,
  },
  menuMobile: {
    titulo: "Explore com calma",
    // TODO(figma-P2): navegação temporariamente restrita a Início e Contato na main
    itens: [
      { rotulo: "Início", href: rotas.inicio, tipo: "rota" },
      { rotulo: "Contato", href: rotas.contato, tipo: "rota" },
      {
        rotulo: "Conversar pelo WhatsApp",
        href: `${rotas.contato}#canais`,
        dialogoId: "dialogo-whatsapp",
        tipo: "dialogo",
      },
    ],
  },
});
