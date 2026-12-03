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
});

export const conteudoContato = esquemaConteudoContato.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e subtítulo
    titulo: "Contato e localização",
    descricao:
      "Canais de contato por WhatsApp, agendamento e e-mail, além das informações de atendimento em Feira de Santana-BA.",
  },
  introducao: {
    eyebrow: "CONTATO",
    titulo: "Pode chegar. Vamos conversar.",
    texto: "Em Feira de Santana ou de onde você estiver, o primeiro contato pode ser simples.",
  },
  localizacao: {
    mapaCidade: "{cidade}-{uf}",
    mapaStatus: "Endereço a confirmar",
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
});
