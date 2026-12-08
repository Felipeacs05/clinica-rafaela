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
      "Respeitamos a sua privacidade. Os dados informados neste site — como nome, e-mail ou WhatsApp — são utilizados exclusivamente para responder ao seu contato e combinar seu atendimento, conforme a Lei Geral de Proteção de Dados (LGPD).",
      "Nenhuma informação é vendida ou compartilhada com terceiros. Por cuidado e sigilo, evite compartilhar detalhes sensíveis neste primeiro contato.",
    ],
    paragrafosProducao: [
      "Respeitamos a sua privacidade. Os dados informados neste site — como nome, e-mail ou WhatsApp — são utilizados exclusivamente para responder ao seu contato e combinar seu atendimento, conforme a Lei Geral de Proteção de Dados (LGPD).",
      "Nenhuma informação é vendida ou compartilhada com terceiros. Por cuidado e sigilo, evite compartilhar detalhes sensíveis neste primeiro contato.",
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
      "Você pode falar diretamente com o Espaço Terapêutico Entrelinhas pelo WhatsApp ou enviar sua preferência de dia e turno pela página de agendamento.",
    ],
  },
  comoChegar: {
    id: "dialogo-como-chegar",
    titulo: "Como chegar",
    // TODO(figma-P1) REVISAR-COM-PROFISSIONAL
    paragrafos: [
      "{enderecoCompleto}",
      "{cidade}-{uf} • CEP {cep}",
      "Atendimento presencial com hora marcada. Caso precise de orientações de acesso ou estacionamento, fale conosco pelo WhatsApp.",
    ],
  },
} as const;
