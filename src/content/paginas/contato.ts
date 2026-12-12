/**
 * Conteúdo textual completo da página Contato (/contato).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.8.
 *
 * Refs: Figma 3:94 (desktop), 3:101 (mobile)
 */
import { z } from "zod";

const esquemaConteudoContato = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  introducao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    texto: z.string().min(1),
  }),
  localizacao: z.object({
    mapaCidade: z.string().min(1),
    mapaStatus: z.string().min(1),
    mapaLegenda: z.string().min(1),
    tituloEndereco: z.string().min(1),
    linhaCidadeEstado: z.string().min(1),
    horaMarcada: z.string().min(1),
    botaoComoChegar: z.string().min(1),
    notaAcesso: z.string().min(1),
  }),
  canais: z.object({
    titulo: z.string().min(1),
    whatsapp: z.object({
      titulo: z.string().min(1),
      descricao: z.string().min(1),
      botao: z.string().min(1),
    }),
    agendamento: z.object({
      titulo: z.string().min(1),
      descricao: z.string().min(1),
      botao: z.string().min(1),
    }),
    email: z.object({
      titulo: z.string().min(1),
      descricao: z.string().min(1),
      botao: z.string().min(1),
    }),
  }),
  formulario: z.object({
    titulo: z.string().min(1),
    subtitulo: z.string().min(1),
    nomeRotulo: z.string().min(1),
    nomePlaceholder: z.string().min(1),
    emailRotulo: z.string().min(1),
    emailPlaceholder: z.string().min(1),
    mensagemRotulo: z.string().min(1),
    mensagemPlaceholder: z.string().min(1),
    consentimento: z.string().min(1),
    botaoEnviar: z.string().min(1),
    botaoEnviando: z.string().min(1),
    sucessoDemo: z.string().min(1),
    sucessoProducao: z.string().min(1),
    erroEnvio: z.string().min(1),
    erros: z.object({
      nome: z.string().min(1),
      email: z.string().min(1),
      mensagem: z.string().min(1),
      consentimento: z.string().min(1),
    }),
  }),
});

export const conteudoContato = esquemaConteudoContato.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e subtítulo
    titulo: "Contato e localização em Feira de Santana",
    descricao:
      "Fale com o Espaço Terapêutico Entrelinhas (Rafaela Amorim, CRP-03/8012) na Av. Getúlio Vargas, 792 — Centro, Feira de Santana-BA, ou agende atendimento online.",
  },
  introducao: {
    eyebrow: "CONTATO",
    titulo: "Pode chegar. Vamos conversar.",
    texto: "Em Feira de Santana ou de onde você estiver, o primeiro contato pode ser simples.",
  },
  localizacao: {
    mapaCidade: "{cidade}-{uf}",
    mapaStatus: "Av. Getúlio Vargas, 792 — Centro",
    mapaLegenda: "Mapa ilustrativo. O ponto não representa o endereço da clínica.",
    tituloEndereco: "Um lugar para ser acolhido.",
    linhaCidadeEstado: "{cidade}, {estado}",
    horaMarcada: "Atendimento com hora marcada",
    botaoComoChegar: "Como chegar",
    notaAcesso:
      "Informações de acesso, estacionamento e acessibilidade serão confirmadas com o endereço.",
  },
  canais: {
    titulo: "Escolha a forma mais confortável.",
    whatsapp: {
      titulo: "WhatsApp",
      descricao: "Para dúvidas sobre horários e atendimento.",
      botao: "Conversar pelo WhatsApp",
    },
    agendamento: {
      titulo: "Agendamento",
      descricao: "Escolha uma preferência de dia, horário e modalidade.",
      botao: "Agendar primeira conversa",
    },
    email: {
      titulo: "E-mail",
      descricao: "Para informações gerais e privacidade.",
      botao: "Ver canais de contato",
    },
  },
  formulario: {
    titulo: "Envie uma mensagem com calma.",
    subtitulo:
      "Se preferir escrever antes de agendar, deixe sua mensagem. Retorno assim que possível.",
    nomeRotulo: "Seu nome",
    nomePlaceholder: "Como prefere ser chamado(a)",
    emailRotulo: "Seu e-mail",
    emailPlaceholder: "nome@exemplo.com",
    mensagemRotulo: "Mensagem",
    mensagemPlaceholder: "Conte brevemente como posso ajudar",
    consentimento: "Concordo com o uso destes dados apenas para responder ao meu contato.",
    botaoEnviar: "Enviar mensagem",
    botaoEnviando: "Enviando...",
    sucessoDemo:
      "Simulação concluída: em modo demonstração, sua mensagem não é enviada nem armazenada.",
    sucessoProducao: "Mensagem enviada com sucesso. Em breve retornaremos pelo e-mail informado.",
    erroEnvio: "Não foi possível enviar sua mensagem agora. Tente novamente em instantes.",
    erros: {
      nome: "Informe seu nome para que possamos responder.",
      email: "Informe um endereço de e-mail válido.",
      mensagem: "Escreva uma breve mensagem (mínimo de 10 caracteres).",
      consentimento: "Confirme o consentimento para enviar a mensagem.",
    },
  },
});
