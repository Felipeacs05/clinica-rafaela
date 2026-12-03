/**
 * Textos globais compartilhados por todas as páginas (skip-link, cabeçalho, convite,
 * rodapé, aviso de cookies e WhatsApp flutuante).
 *
 * Refs: ESPECIFICACAO-FIGMA.md seção 4
 */
export const conteudoGlobal = {
  skipLink: "Ir para o conteúdo",
  cabecalho: {
    ariaNav: "Navegação principal",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    marcaAria: "Página inicial — {nome}",
  },
  convite: {
    titulo: "Seu primeiro passo pode ser uma conversa.",
    texto: "Você não precisa ter todas as respostas para começar. Vamos no seu ritmo.",
    botao: "Agendar primeira conversa",
  },
  rodape: {
    identificacaoLinha1: "Psicóloga {nome} • CRP {crp}",
    identificacaoLinha2: "Um espaço de escuta e cuidado.",
    ondeQuandoTitulo: "Em {cidade}, {estado}",
    ondeQuandoEndereco: "{endereco} • {bairro}",
    ondeQuandoHoraMarcada: "Atendimento com hora marcada",
    faleComigoBotao: "WhatsApp ↗",
    privacidadeBotao: "Privacidade e proteção de dados",
    emergencia:
      "Este espaço não atende emergências. Em risco imediato, procure o serviço de urgência local ou ligue 192 (SAMU). Para apoio emocional, CVV: 188.",
    copyright: "© {nome} • Psicologia com ética, respeito e sigilo.",
  },
  cookies: {
    titulo: "Seu tempo. Suas escolhas.",
    texto: "Usamos apenas o necessário para a navegação. Você escolhe se aceita cookies opcionais.",
    recusar: "Recusar opcionais",
    aceitar: "Aceitar opcionais",
  },
  whatsappFlutuante: {
    rotulo: "WhatsApp",
    ariaLabel: "Conversar pelo WhatsApp",
  },
} as const;
