/**
 * Conteúdo textual completo da página Blog (/blog) e rótulos do template de Artigo (/blog/[slug]).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seções 5.6 e 5.7.
 *
 * Refs: Figma 3:68 (desktop), 3:74 (mobile), 3:80/3:87 (artigo)
 */
import { z } from "zod";

const esquemaConteudoBlog = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  introducao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    texto: z.string().min(1),
  }),
  listagem: z.object({
    titulo: z.string().min(1),
    textoLinkCartao: z.string().min(1),
    cuidadoEditorialTitulo: z.string().min(1),
    cuidadoEditorialTexto: z.string().min(1),
  }),
  artigo: z.object({
    voltar: z.string().min(1),
    autoriaTemplate: z.string().min(1),
    avisoInformativo: z.string().min(1),
    relacionadosTitulo: z.string().min(1),
  }),
});

export const conteudoBlog = esquemaConteudoBlog.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e subtítulo
    titulo: "Blog — Cuidado em palavras",
    descricao:
      "Reflexões sobre saúde emocional, primeira sessão de terapia, ansiedade e atendimento online.",
  },
  introducao: {
    eyebrow: "BLOG • CUIDADO EM PALAVRAS",
    titulo: "Um respiro entre as palavras.",
    texto:
      "Reflexões para se aproximar do que sente, entender a terapia e fazer pequenas pausas no cotidiano.",
  },
  listagem: {
    titulo: "Leituras para começar",
    textoLinkCartao: "Ler com calma ↗",
    cuidadoEditorialTitulo: "Informação acolhe. A escuta considera você.",
    cuidadoEditorialTexto:
      "Os textos têm caráter informativo e não substituem uma avaliação ou um acompanhamento psicológico individualizado. Evite usar uma leitura para se diagnosticar.",
  },
  artigo: {
    voltar: "← Voltar ao blog",
    autoriaTemplate: "Por psicóloga {primeiroNome} • CRP {crp} • {tempo} min de leitura",
    avisoInformativo:
      "Conteúdo informativo. Não substitui avaliação ou acompanhamento psicológico individualizado.",
    relacionadosTitulo: "Continue lendo, com calma.",
  },
});
