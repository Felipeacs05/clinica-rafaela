/**
 * Conteúdo textual completo da página inicial (Home — rota /).
 * Textos literais preservados da ESPECIFICACAO-FIGMA.md seção 5.1.
 *
 * Refs: Figma 3:2 (desktop), 3:13 (mobile) · Pendências P4, P5 · Decisões D1, D5
 */
import { z } from "zod";
import type { NomeIcone } from "@/components/ui/Icone.astro";

const esquemaConteudoHome = z.object({
  seo: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
  }),
  acolhimento: z.object({
    eyebrowDesktop: z.string().min(1),
    eyebrowMobile: z.string().min(1),
    titulo: z.string().min(1),
    texto: z.string().min(1),
    ctaPrimario: z.string().min(1),
    ctaSecundario: z.string().min(1),
    nota: z.string().min(1),
    legendaFoto: z.string().min(1),
  }),
  confianca: z.object({
    texto: z.string().min(1),
  }),
  temas: z.object({
    titulo: z.string().min(1),
    subtitulo: z.string().min(1),
    textoLinkCartao: z.string().min(1),
    itens: z
      .array(
        z.object({
          icone: z.string().min(1),
          titulo: z.string().min(1),
          descricao: z.string().min(1),
        })
      )
      .min(4),
  }),
  primeirosPassos: z.object({
    titulo: z.string().min(1),
    itens: z
      .array(
        z.object({
          numero: z.string().min(2),
          titulo: z.string().min(1),
          texto: z.string().min(1),
        })
      )
      .length(3),
  }),
  apresentacao: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    paragrafoPrincipal: z.string().min(1),
    paragrafoApoio: z.string().min(1),
    botao: z.string().min(1),
  }),
  leituras: z.object({
    titulo: z.string().min(1),
    texto: z.string().min(1),
    textoLinkCartao: z.string().min(1),
    botao: z.string().min(1),
    destaques: z
      .array(
        z.object({
          slug: z.string().min(1),
          imagem: z.enum(["ambiente", "natureza", "pausa", "retrato"]),
          categoriaTempo: z.string().min(1),
          titulo: z.string().min(1),
          descricao: z.string().min(1),
        })
      )
      .length(3),
  }),
  duvidas: z.object({
    titulo: z.string().min(1),
    itens: z
      .array(
        z.object({
          pergunta: z.string().min(1),
          resposta: z.string().min(1),
        })
      )
      .length(4),
  }),
});

export const conteudoHome = esquemaConteudoHome.parse({
  seo: {
    // TODO(figma-P10): meta title e description derivados do H1 e subtítulo
    titulo: "Psicóloga em Feira de Santana | Entrelinhas",
    descricao:
      "Psicóloga em Feira de Santana-BA e atendimento online. Rafaela Amorim (CRP-03/8012), abordagem psicanalítica para adultos, adolescentes, idosos e pessoas neurodivergentes.",
  },
  acolhimento: {
    // DECISAO(D5): eyebrow alterna entre desktop e mobile conforme protótipo
    eyebrowDesktop: "PSICOLOGIA EM FEIRA DE SANTANA • BA",
    eyebrowMobile: "Psicologia em Feira de Santana-BA",
    titulo: "Um espaço seguro para cuidar de você",
    texto:
      "Não é preciso dar conta de tudo sem apoio. Aqui, você encontra escuta, respeito e tempo para olhar para o que sente.",
    ctaPrimario: "Agendar primeira conversa",
    ctaSecundario: "Como funciona",
    nota: "Presencial em Feira de Santana e atendimento online.",
    legendaFoto: "Imagem ilustrativa de um espaço de cuidado.",
  },
  confianca: {
    // Espaços duplos ao redor de cada "•" preservados literalmente com white-space: pre-wrap
    texto: "CRP {crp}  •  Presencial e online  •  Sigilo e ética",
  },
  temas: {
    titulo: "Você não precisa atravessar tudo só.",
    subtitulo: "Como posso te ajudar",
    textoLinkCartao: "Conhecer o atendimento ↗",
    itens: [
      {
        icone: "wind" satisfies NomeIcone,
        titulo: "Ansiedade",
        descricao: "Quando os pensamentos não desaceleram e fica difícil estar no presente.",
      },
      {
        icone: "sprout" satisfies NomeIcone,
        titulo: "Depressão",
        descricao:
          "Um espaço de escuta acolhedora para atravessar momentos de dor, cansaço e perda de sentido.",
      },
      {
        icone: "heart" satisfies NomeIcone,
        titulo: "Relacionamentos",
        descricao: "Para olhar com cuidado para seus vínculos, limites e formas de se relacionar.",
      },
      {
        icone: "briefcase" satisfies NomeIcone,
        titulo: "Estresse e burnout",
        descricao:
          "Quando o esgotamento físico e emocional pede pausa, cuidado e novos limites no dia a dia.",
      },
      {
        icone: "compass" satisfies NomeIcone,
        titulo: "Autoconhecimento",
        descricao:
          "Para elaborar sua história, reconhecer seus caminhos e descobrir novas formas de existir.",
      },
      {
        icone: "shield" satisfies NomeIcone,
        titulo: "Pessoas neurodivergentes",
        descricao:
          "Escuta atenta e acolhedora às singularidades neurodivergentes, ao desenvolvimento e aos vínculos.",
      },
      {
        icone: "message" satisfies NomeIcone,
        titulo: "Transtornos de Personalidade",
        descricao:
          "Acompanhamento clínico ético e continuado para compreender padrões afetivos, relacionais e de sofrimento.",
      },
      {
        icone: "leaf" satisfies NomeIcone,
        titulo: "Transtorno Bipolar",
        descricao:
          "Cuidado psicológico que acolhe as oscilações de humor e fortalece a construção de estabilidade e autonomia.",
      },
    ],
  },
  primeirosPassos: {
    titulo: "Começar pode ser mais simples do que parece.",
    itens: [
      {
        numero: "01",
        titulo: "Escolha um momento",
        texto: "Selecione a modalidade e um horário que faça sentido para sua rotina.",
      },
      {
        numero: "02",
        titulo: "Vamos nos conhecer",
        texto: "Você pode falar sobre o que te trouxe aqui e perguntar como funciona a terapia.",
      },
      {
        numero: "03",
        titulo: "Encontre seu ritmo",
        texto: "Conversamos sobre os próximos encontros, sem obrigação de continuar.",
      },
    ],
  },
  apresentacao: {
    eyebrow: "QUEM VAI TE ESCUTAR",
    titulo: "Escuta atenta, de pessoa para pessoa.",
    paragrafoPrincipal:
      "Sou {nome}, psicóloga, CRP {crp}, com 15 anos de caminhada na Psicologia e atuação pela abordagem psicanalítica. Este espaço nasce do compromisso com uma escuta respeitosa, que reconhece a singularidade de cada história.",
    paragrafoApoio:
      "Antes de olhar para o sintoma, existe uma pessoa. Antes de uma queixa, existe uma história.",
    botao: "Conheça a psicóloga",
  },
  leituras: {
    titulo: "Palavras para fazer companhia.",
    texto: "Reflexões sobre saúde emocional, sem receitas prontas.",
    textoLinkCartao: "Ler com calma ↗",
    botao: "Explorar o blog",
    destaques: [
      {
        slug: "o-que-esperar-da-primeira-sessao",
        imagem: "ambiente",
        categoriaTempo: "COMEÇAR TERAPIA • 4 MIN",
        titulo: "O que esperar da primeira sessão?",
        descricao: "Um primeiro encontro para se conhecer, tirar dúvidas e encontrar seu ritmo.",
      },
      {
        slug: "ansiedade-quando-buscar-apoio",
        imagem: "natureza",
        categoriaTempo: "EMOÇÕES • 5 MIN",
        titulo: "Ansiedade: quando buscar apoio?",
        descricao: "Reconhecer o que você sente também pode ser uma forma de cuidado.",
      },
      {
        slug: "um-espaco-para-a-terapia-onde-voce-estiver",
        imagem: "pausa",
        categoriaTempo: "TERAPIA ONLINE • 3 MIN",
        titulo: "Um espaço para a terapia, onde você estiver",
        descricao: "Pequenos cuidados para uma conversa online com mais privacidade.",
      },
    ],
  },
  duvidas: {
    titulo: "É natural ter dúvidas.",
    // TODO(figma-P4) REVISAR-COM-PROFISSIONAL
    itens: [
      {
        pergunta: "Preciso saber o que dizer na primeira sessão?",
        resposta:
          "Não. Você pode chegar com dúvidas, silêncios ou sem saber por onde começar. A conversa acontece no seu ritmo.",
      },
      {
        pergunta: "O que eu falar fica em sigilo?",
        resposta:
          "O trabalho segue as normas éticas da Psicologia. O sigilo e seus limites são explicados antes do início do acompanhamento.",
      },
      {
        pergunta: "Posso fazer terapia online?",
        resposta:
          "Sim. O encontro acontece por videochamada, com duração aproximada de 50 minutos e os mesmos cuidados de privacidade e sigilo do atendimento presencial.",
      },
      {
        pergunta: "Como funcionam valores e frequência?",
        resposta:
          "As sessões duram aproximadamente 50 minutos, com emissão de recibo para reembolso. Honorários, frequência e política de cancelamento são combinados antes do início do atendimento.",
      },
    ],
  },
});
