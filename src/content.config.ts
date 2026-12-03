/**
 * Definição das coleções de conteúdo do Astro (Content Layer API).
 * Valida frontmatter dos artigos do blog com Zod no tempo de build.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    titulo: z.string().min(1),
    slug: z.string().min(1),
    categoria: z.string().min(1),
    tempoLeituraMin: z.number().int().positive(),
    descricaoCartao: z.string().min(1),
    subtitulo: z.string().min(1),
    imagem: z.enum(["ambiente", "natureza", "pausa", "retrato"]),
    ordemDestaque: z.number().int().positive(),
    lembrete: z.string().min(1),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { blog };
