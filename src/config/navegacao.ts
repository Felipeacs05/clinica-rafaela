/**
 * Itens de navegação do cabeçalho desktop e do menu mobile.
 * Exibe todas as abas independentemente do status em src/config/paginas.ts.
 *
 * Refs: ESPECIFICACAO-FIGMA.md 4.1 e 4.2 · Pendência P2
 */
import { esquemaNavegacao } from "./esquemas";
import { rotas } from "./site";

export const navegacao = esquemaNavegacao.parse({
  principal: [
    { rotulo: "Início", href: rotas.inicio, tipo: "rota" },
    { rotulo: "Sobre", href: rotas.sobre, tipo: "rota" },
    { rotulo: "Atendimento", href: rotas.atendimento, tipo: "rota" },
    { rotulo: "Blog", href: rotas.blog, tipo: "rota" },
    { rotulo: "Contato", href: rotas.contato, tipo: "rota" },
  ],
  ctaCabecalho: {
    rotulo: "Agendar",
    href: rotas.agendamento,
  },
  menuMobile: {
    titulo: "Explore com calma",
    // TODO(figma-P2): 7 rótulos inferidos a partir dos fluxos do protótipo
    itens: [
      { rotulo: "Início", href: rotas.inicio, tipo: "rota" },
      { rotulo: "Sobre", href: rotas.sobre, tipo: "rota" },
      { rotulo: "Atendimento", href: rotas.atendimento, tipo: "rota" },
      { rotulo: "Blog", href: rotas.blog, tipo: "rota" },
      { rotulo: "Contato", href: rotas.contato, tipo: "rota" },
      { rotulo: "Agendar primeira conversa", href: rotas.agendamento, tipo: "rota" },
      {
        rotulo: "Conversar pelo WhatsApp",
        href: `${rotas.contato}#canais`,
        dialogoId: "dialogo-whatsapp",
        tipo: "dialogo",
      },
    ],
  },
});
