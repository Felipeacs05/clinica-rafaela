/**
 * Conteúdo centralizado das telas temporárias "Em construção" na main parcial.
 * Os arquivos originais completos permanecem preservados na branch release/site-completo.
 */
import { rotas } from "@/config/site";

export const conteudoEmConstrucao = {
  eyebrow: "EM CONSTRUÇÃO",
  tituloPadrao: "Esta página está em construção.",
  descricao:
    "Estamos preparando este conteúdo com calma e cuidado. Enquanto isso, você pode falar diretamente pelos canais de contato ou voltar à página inicial.",
  ctaContato: {
    rotulo: "Ir para Contato",
    href: rotas.contato,
  },
  ctaInicio: {
    rotulo: "Voltar ao início",
    href: rotas.inicio,
  },
  seoDescricao: "Página temporariamente em construção. Entre em contato ou volte ao início.",
} as const;
