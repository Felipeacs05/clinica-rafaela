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
      "Psicoterapia individual, atendimento online, terapia de casal e adolescentes com escuta ética e acolhedora.",
  },
  introducao: {
    eyebrow: "COMO POSSO TE ACOMPANHAR",
    titulo: "O cuidado encontra o seu momento.",
    texto:
      "Diferentes formas de encontro, o mesmo compromisso com uma escuta ética e acolhedora. A indicação do atendimento é conversada com você.",
  },
  modalidades: {
    textoBotao: "Conversar sobre o atendimento",
    nota: "Durações ilustrativas. Modalidades, públicos e tempos de sessão devem ser validados pela profissional antes da publicação.",
    itens: [
      {
        icone: "sprout" satisfies NomeIcone,
        titulo: "Psicoterapia individual",
        descricao:
          "Um espaço só seu para conversar sobre emoções, escolhas, relações e o que pede cuidado.",
        meta: "Adultos • cerca de 50 min",
      },
      {
        icone: "wind" satisfies NomeIcone,
        titulo: "Atendimento online",
        descricao:
          "O encontro acontece por videochamada, com os mesmos cuidados de privacidade e sigilo.",
        meta: "Adultos • cerca de 50 min",
      },
      {
        icone: "heart" satisfies NomeIcone,
        titulo: "Terapia de casal",
        descricao:
          "Um espaço de diálogo para olhar os vínculos e as formas de se relacionar, sem buscar culpados.",
        meta: "Casais • de 60 a 80 min",
      },
      {
        icone: "shield" satisfies NomeIcone,
        titulo: "Adolescentes",
        descricao:
          "Escuta que considera essa etapa da vida, com combinados de sigilo e participação dos responsáveis.",
        meta: "Adolescentes • cerca de 50 min",
      },
    ],
  },
  processo: {
    titulo: "Antes de começar, a gente combina.",
    etapas: [
      {
        numero: "01",
        titulo: "Primeira conversa",
        texto: "Conhecemos sua demanda e conversamos sobre o que você espera deste espaço.",
      },
      {
        numero: "02",
        titulo: "Combinados claros",
        texto: "Falamos sobre honorários, frequência, cancelamentos e modalidade, sem surpresas.",
      },
      {
        numero: "03",
        titulo: "Um caminho possível",
        texto: "A continuidade é construída em conjunto, de acordo com sua necessidade.",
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
