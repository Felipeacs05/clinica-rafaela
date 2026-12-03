/**
 * Conteúdo dos 4 diálogos "Aviso" do protótipo.
 * Inícios preservados literalmente conforme ESPECIFICACAO-FIGMA.md 4.6.
 *
 * Refs: ESPECIFICACAO-FIGMA.md 4.6 · Pendências P1, P2
 */
export const conteudoDialogos = {
  // TODO(figma-P2): rótulo padrão do botão de fechar dos diálogos
  botaoFechar: "Fechar",
  privacidade: {
    id: "dialogo-privacidade",
    titulo: "Sua privacidade importa",
    // TODO(figma-P1) REVISAR-COM-PROFISSIONAL
    paragrafosDemo: [
      "Este protótipo não envia nem armazena dados pessoais. No site publicado, as informações do formulário serão usadas apenas para responder ao seu contato, conforme a LGPD. Evite compartilhar detalhes sensíveis.",
    ],
    paragrafosProducao: [
      "As informações compartilhadas neste site são utilizadas exclusivamente para responder ao seu contato sobre atendimento psicológico, em conformidade com a LGPD. Evite compartilhar detalhes sensíveis no primeiro contato.",
    ],
  },
  video: {
    id: "dialogo-video",
    titulo: "Conheça um pouco deste espaço",
    // TODO(figma-P1) REVISAR-COM-PROFISSIONAL
    paragrafos: [
      "O vídeo de apresentação da psicóloga {nome} será inserido neste espaço antes da publicação, apresentando a forma de trabalho e acolhendo dúvidas iniciais.",
    ],
  },
  whatsapp: {
    id: "dialogo-whatsapp",
    titulo: "Vamos conversar?",
    // TODO(figma-P1) REVISAR-COM-PROFISSIONAL
    paragrafos: [
      "WhatsApp: {whatsappExibicao}",
      "O canal será conectado ao número oficial da clínica na publicação do site. Enquanto isso, você pode conhecer os horários demonstrativos na página de agendamento.",
    ],
  },
  comoChegar: {
    id: "dialogo-como-chegar",
    titulo: "Como chegar",
    // TODO(figma-P1) REVISAR-COM-PROFISSIONAL
    paragrafos: [
      "{enderecoCompleto}",
      "{bairro}, {cidade}-{uf} • {cep}",
      "Informações de acesso, estacionamento e ponto de referência serão confirmadas junto com o endereço oficial da clínica.",
    ],
  },
} as const;
