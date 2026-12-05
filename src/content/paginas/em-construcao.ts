/**
 * Textos editáveis da tela "Em construção" para páginas com status "em-construcao" em paginas.ts.
 */
import { rotas } from "@/config/site";

export const conteudoEmConstrucao = {
  titulo: "Tela em construção",
  descricao: "Esta página estará disponível em breve.",
  ctaInicio: {
    rotulo: "Voltar ao início",
    href: rotas.inicio,
  },
  ctaContato: {
    rotulo: "Falar comigo",
    href: rotas.contato,
  },
  seoDescricao: "Esta página estará disponível em breve. Volte ao início ou entre em contato.",
} as const;
