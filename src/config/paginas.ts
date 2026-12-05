/**
 * Registro central de status das páginas do site ("ativa" × "em-construcao").
 * Cada página ocupa sua própria linha separada por linha em branco para que o merge
 * futuro de qualquer branch de página altere apenas uma linha sem conflito.
 */
export type StatusPagina = "ativa" | "em-construcao";

export interface DefinicaoPagina {
  rota: string;
  titulo: string;
  status: StatusPagina;
  branch: string;
  indexavel?: boolean;
}

export const paginas: Record<string, DefinicaoPagina> = {
  inicio: { rota: "/", titulo: "Início", status: "ativa", branch: "feat/pagina-home" },

  sobre: { rota: "/sobre", titulo: "Sobre", status: "em-construcao", branch: "feat/pagina-sobre" },

  atendimento: {
    rota: "/atendimento",
    titulo: "Atendimento",
    status: "em-construcao",
    branch: "feat/pagina-atendimento",
  },

  agendamento: {
    rota: "/agendamento",
    titulo: "Agendamento",
    status: "em-construcao",
    branch: "feat/pagina-agendamento",
  },

  blog: { rota: "/blog", titulo: "Blog", status: "em-construcao", branch: "feat/pagina-blog" },

  contato: { rota: "/contato", titulo: "Contato", status: "ativa", branch: "feat/pagina-contato" },

  confirmacao: {
    rota: "/confirmacao",
    titulo: "Confirmação",
    status: "em-construcao",
    branch: "feat/pagina-confirmacao",
    indexavel: false,
  },
};

export function listarPaginasPorStatus(status: StatusPagina): Array<[string, DefinicaoPagina]> {
  return Object.entries(paginas).filter(([, def]) => def.status === status);
}
