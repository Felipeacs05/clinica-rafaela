/**
 * Conteúdo textual completo da página Agendamento (/agendamento).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.4.
 *
 * Refs: Figma 3:56 (desktop), 3:62 (mobile) · Pendência P7 · Decisão D3
 */
import { z } from "zod";

const esquemaConteudoAgendamento = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  introducao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    texto: z.string().min(1),
  }),
  etapa1: z.object({
    titulo: z.string().min(1),
    modalidadeTitulo: z.string().min(1),
  }),
  etapa2: z.object({
    titulo: z.string().min(1),
    avisoDemoTopo: z.string().min(1),
    campoNomeRotulo: z.string().min(1),
    campoNomePlaceholder: z.string().min(1),
    campoNomeValorDemo: z.string().min(1),
    campoWhatsAppRotulo: z.string().min(1),
    campoWhatsAppPlaceholder: z.string().min(1),
    campoWhatsAppValorDemo: z.string().min(1),
    campoMotivoRotulo: z.string().min(1),
    campoMotivoPlaceholder: z.string().min(1),
    campoMotivoValorDemo: z.string().min(1),
    autorizacaoRotulo: z.string().min(1),
    linkPrivacidade: z.string().min(1),
    botaoEnviar: z.string().min(1),
    notaDemoRodape: z.string().min(1),
    noscriptAviso: z.string().min(1),
    erros: z.object({
      resumo: z.string().min(1),
      nomeObrigatorio: z.string().min(1),
      whatsappObrigatorio: z.string().min(1),
      whatsappInvalido: z.string().min(1),
      autorizacaoObrigatoria: z.string().min(1),
    }),
  }),
  informacoes: z
    .array(
      z.object({
        titulo: z.string().min(1),
        texto: z.string().min(1),
      })
    )
    .length(3),
});

export const conteudoAgendamento = esquemaConteudoAgendamento.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e introdução
    titulo: "Agendar primeira conversa",
    descricao:
      "Escolha sua preferência de dia, horário e modalidade (presencial em Feira de Santana ou online) para solicitar a primeira conversa.",
  },
  introducao: {
    eyebrow: "PRIMEIRA CONVERSA",
    titulo: "Um começo, no seu tempo.",
    texto:
      "Escolha como prefere conversar. Depois, combinamos os detalhes para que você se sinta à vontade.",
  },
  etapa1: {
    titulo: "1. Escolha um momento",
    modalidadeTitulo: "Como você prefere conversar?",
  },
  etapa2: {
    titulo: "2. Como posso te encontrar?",
    avisoDemoTopo:
      "Protótipo: toque nos campos para usar dados fictícios. Não digite nem envie dados pessoais.",
    campoNomeRotulo: "Nome *",
    campoNomePlaceholder: "Seu nome",
    campoNomeValorDemo: "Ana Silva (exemplo)",
    campoWhatsAppRotulo: "WhatsApp *",
    campoWhatsAppPlaceholder: "(DDD) Seu número",
    campoWhatsAppValorDemo: "(75) 99999-9999",
    campoMotivoRotulo: "O que te trouxe aqui?",
    campoMotivoPlaceholder: "Opcional. Evite informações sensíveis.",
    campoMotivoValorDemo: "Gostaria de conversar sobre a primeira sessão.",
    autorizacaoRotulo:
      "Autorizo o contato sobre este agendamento. Li como meus dados serão tratados (LGPD).",
    linkPrivacidade: "Como seus dados são tratados ↗",
    botaoEnviar: "Solicitar agendamento",
    notaDemoRodape:
      "Demonstração sem envio de dados. No site publicado, o pedido só será confirmado após o retorno da clínica.",
    noscriptAviso:
      "Para solicitar o agendamento sem JavaScript, entre em contato diretamente pelos canais disponíveis na página de Contato.",
    erros: {
      resumo: "Revise os campos destacados antes de continuar:",
      nomeObrigatorio: "Informe seu nome para continuarmos.",
      whatsappObrigatorio: "Informe um número de WhatsApp com DDD.",
      whatsappInvalido: "Digite um WhatsApp válido com DDD (ex.: (75) 99999-9999).",
      autorizacaoObrigatoria:
        "É necessário autorizar o contato sobre este agendamento para prosseguir.",
    },
  },
  informacoes: [
    {
      titulo: "Sem compromisso imediato",
      texto:
        "A primeira conversa também é um espaço para tirar dúvidas e entender se este cuidado faz sentido para você.",
    },
    {
      titulo: "Informações com transparência",
      texto:
        "Honorários, frequência e política de cancelamento são combinados antes do início do atendimento.",
    },
    {
      titulo: "Um cuidado com seus dados",
      texto:
        "O formulário solicita apenas o necessário para responder ao seu contato. Evite detalhes sensíveis.",
    },
  ],
});
