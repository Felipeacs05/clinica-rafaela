/**
 * Conteúdo textual completo da página Confirmação (/confirmacao).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.5.
 *
 * Refs: Figma 3:108 (desktop), 3:113 (mobile)
 */
import { z } from "zod";

const esquemaConteudoConfirmacao = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  topo: z.object({
    titulo: z.string().min(1),
    subtituloDemo: z.string().min(1),
    subtituloProducao: z.string().min(1),
    caixaDemoTitulo: z.string().min(1),
    caixaDemoTexto: z.string().min(1),
    caixaProducaoTitulo: z.string().min(1),
    caixaProducaoTexto: z.string().min(1),
    botaoInicio: z.string().min(1),
    botaoRever: z.string().min(1),
  }),
  proximosPassos: z.object({
    titulo: z.string().min(1),
    itens: z
      .array(
        z.object({
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(3),
  }),
});

export const conteudoConfirmacao = esquemaConteudoConfirmacao.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1
    titulo: "Confirmação do pedido",
    descricao: "Orientações sobre os próximos passos após a solicitação da primeira conversa.",
  },
  topo: {
    titulo: "Um primeiro passo, com calma.",
    subtituloDemo: "Assim será a confirmação do seu pedido.",
    subtituloProducao: "Recebemos sua solicitação de primeira conversa.",
    caixaDemoTitulo: "Simulação concluída",
    caixaDemoTexto:
      "Nenhum dado foi enviado e nenhum horário foi reservado. No site publicado, você receberá o retorno da clínica para confirmar disponibilidade, modalidade e combinados.",
    caixaProducaoTitulo: "Pedido encaminhado",
    caixaProducaoTexto:
      "Você receberá o retorno da clínica pelo WhatsApp informado para confirmar disponibilidade, modalidade e combinados.",
    botaoInicio: "Voltar ao início",
    botaoRever: "Rever agendamento",
  },
  proximosPassos: {
    titulo: "O que acontece depois?",
    itens: [
      {
        titulo: "Um retorno humano",
        texto: "A clínica entra em contato pelo WhatsApp informado.",
      },
      {
        titulo: "Tudo combinado antes",
        texto: "Você recebe orientações sobre o encontro e pode tirar suas dúvidas.",
      },
      {
        titulo: "No seu ritmo",
        texto: "Você não precisa preparar um discurso. Pode chegar como estiver.",
      },
    ],
  },
});
