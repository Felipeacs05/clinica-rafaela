/**
 * Conteúdo textual completo da página Atendimento (/atendimento).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.3.
 *
 * Refs: Figma 3:40 (desktop), 3:48 (mobile)
 */
import { z } from "zod";
import type { NomeIcone } from "@/components/ui/Icone.astro";

const esquemaConteudoAtendimento = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  introducao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    texto: z.string().min(1),
  }),
  modalidades: z.object({
    textoBotao: z.string().min(1),
    nota: z.string().min(1),
    itens: z
      .array(
        z.object({
          icone: z.string().min(1),
          titulo: z.string().min(1),
          descricao: z.string().min(1),
          meta: z.string().min(1),
        })
      )
      .length(4),
  }),
  processo: z.object({
    titulo: z.string().min(1),
    etapas: z
      .array(
        z.object({
          numero: z.string().min(2),
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(3),
  }),
  cuidados: z.object({
    titulo: z.string().min(1),
    itens: z
      .array(
        z.object({
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(2),
  }),
});

export const conteudoAtendimento = esquemaConteudoAtendimento.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e subtítulo
    titulo: "Atendimento psicológico",
    descricao:
      "Psicoterapia individual para adultos e idosos, atendimento online, adolescentes e infância com escuta psicanalítica, ética e acolhedora em Feira de Santana-BA.",
  },
  introducao: {
    eyebrow: "COMO POSSO TE ACOMPANHAR",
    titulo: "O cuidado encontra o seu momento.",
    texto:
      "Meu trabalho começa pelo encontro: uma escuta qualificada, atenta e sem julgamentos que acolhe não apenas o que chega em palavras, mas também os silêncios e aquilo que ainda não conseguiu ser dito.",
  },
  modalidades: {
    textoBotao: "Conversar sobre o atendimento",
    nota: "Sessões com duração aproximada de 50 minutos, nas modalidades presencial e online. Emissão de recibo para reembolso.",
    itens: [
      {
        icone: "sprout" satisfies NomeIcone,
        titulo: "Psicoterapia individual",
        descricao:
          "Um espaço só seu para adultos e idosos cuidarem de ansiedade, depressão, transtorno bipolar, transtornos de personalidade, estresse, vínculos e autoconhecimento.",
        meta: "Adultos e idosos • cerca de 50 min",
      },
      {
        icone: "wind" satisfies NomeIcone,
        titulo: "Atendimento online",
        descricao:
          "O encontro acontece por videochamada, com os mesmos cuidados de privacidade, ética e sigilo do consultório.",
        meta: "Adultos, idosos e adolescentes • cerca de 50 min",
      },
      {
        icone: "shield" satisfies NomeIcone,
        titulo: "Adolescentes",
        descricao:
          "Escuta que considera essa etapa da vida, com combinados de sigilo e participação cuidadosa dos responsáveis.",
        meta: "Adolescentes • cerca de 50 min",
      },
      {
        icone: "heart" satisfies NomeIcone,
        titulo: "Infância e desenvolvimento",
        descricao:
          "Olhar atento às primeiras relações, vínculos parentais, desenvolvimento infantil e acompanhamento a pessoas neurodivergentes.",
        meta: "Infância • cerca de 50 min",
      },
    ],
  },
  processo: {
    titulo: "Antes de começar, a gente combina.",
    etapas: [
      {
        numero: "01",
        titulo: "Primeira conversa",
        texto:
          "Uma primeira escuta para conhecer sua história de vida, seus vínculos e o que trouxe você até a clínica — para além da queixa apresentada.",
      },
      {
        numero: "02",
        titulo: "Combinados claros",
        texto:
          "Falamos sobre honorários (com emissão de recibo para reembolso), frequência, cancelamentos e modalidade, sem surpresas.",
      },
      {
        numero: "03",
        titulo: "Um caminho possível",
        texto:
          "A continuidade é construída em conjunto, respeitando seu tempo e sua singularidade.",
      },
    ],
  },
  cuidados: {
    titulo: "Seu cuidado também está nos detalhes.",
    itens: [
      {
        titulo: "Sigilo e ética",
        texto:
          "O trabalho segue as normas éticas da Psicologia. O sigilo e seus limites são explicados antes do início do acompanhamento.",
      },
      {
        titulo: "Para encontros online",
        texto:
          "Escolha um ambiente privado, use fones se possível e confira sua conexão. Se houver dificuldade técnica, combinamos como retomar o contato.",
      },
    ],
  },
});
