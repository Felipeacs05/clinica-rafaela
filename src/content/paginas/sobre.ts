/**
 * Conteúdo textual completo da página Sobre (/sobre).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.2.
 *
 * Refs: Figma 3:24 (desktop), 3:32 (mobile) · Decisão D1
 */
import { z } from "zod";

const esquemaConteudoSobre = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  introducao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    subtitulo: z.string().min(1),
    texto: z.string().min(1),
    botao: z.string().min(1),
    legendaRetrato: z.string().min(1),
  }),
  trajetoria: z.object({
    titulo: z.string().min(1),
    subtitulo: z.string().min(1),
    paragrafos: z.array(z.string().min(1)).length(2),
    cartoes: z
      .array(
        z.object({
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(3),
  }),
  abordagem: z.object({
    titulo: z.string().min(1),
    texto: z.string().min(1),
    pilares: z
      .array(
        z.object({
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(3),
  }),
  video: z.object({
    tituloSecao: z.string().min(1),
    tituloPainel: z.string().min(1),
    textoPainel: z.string().min(1),
    botao: z.string().min(1),
    notaSemVideo: z.string().min(1),
  }),
});

export const conteudoSobre = esquemaConteudoSobre.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e introdução
    titulo: "Sobre a psicóloga",
    descricao:
      "Conheça a psicóloga, sua trajetória de estudo e escuta, a forma de conduzir o atendimento e a apresentação do espaço.",
  },
  introducao: {
    eyebrow: "SOBRE A PSICÓLOGA",
    titulo: "Antes de tudo, um encontro entre pessoas.",
    subtitulo: "Sou {nome}, psicóloga, CRP {crp}.",
    texto:
      "Acredito em um cuidado construído com presença, respeito e espaço para a singularidade de cada pessoa. Você não precisa chegar com uma história organizada para ser escutado.",
    botao: "Agendar primeira conversa",
    legendaRetrato: "Retrato ilustrativo • substituir pela foto autorizada da profissional.",
  },
  trajetoria: {
    titulo: "Uma trajetória feita de estudo e escuta.",
    subtitulo: "Minha trajetória",
    paragrafos: [
      "[APRESENTAÇÃO DA TRAJETÓRIA PROFISSIONAL]",
      "Este espaço contará como a psicóloga chegou à Psicologia, suas experiências e os temas que atravessam sua prática.",
    ],
    cartoes: [
      {
        titulo: "Formação",
        texto: "Graduação em Psicologia • [INSTITUIÇÃO]",
      },
      {
        titulo: "Aprofundamento",
        texto: "[FORMAÇÃO COMPLEMENTAR OU ESPECIALIZAÇÃO]",
      },
      {
        titulo: "Prática profissional",
        texto: "Registro CRP {crp} • Feira de Santana-BA",
      },
    ],
  },
  abordagem: {
    titulo: "Mais escuta. Menos rótulos.",
    texto:
      "A abordagem é o caminho que orienta o trabalho clínico. A profissional apresentará aqui sua linha de atuação — [ABORDAGEM] — em palavras simples, explicando como ela aparece nos encontros.",
    pilares: [
      {
        titulo: "Sua história importa",
        texto:
          "O atendimento considera seu contexto, seus vínculos e o que é importante para você.",
      },
      {
        titulo: "Uma construção conjunta",
        texto: "As dúvidas têm lugar na conversa. Os combinados são feitos com transparência.",
      },
      {
        titulo: "Seu ritmo é respeitado",
        texto: "Não há um roteiro que você precise seguir nem uma forma certa de sentir.",
      },
    ],
  },
  video: {
    tituloSecao: "Uma apresentação, com calma.",
    tituloPainel: "Conheça a psicóloga {nome}",
    textoPainel:
      "Um espaço para apresentar a forma de trabalhar e acolher algumas dúvidas antes da primeira conversa.",
    botao: "Ver apresentação",
    notaSemVideo: "Vídeo a inserir pela profissional.",
  },
});
