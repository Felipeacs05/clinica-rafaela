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
    paragrafos: z.array(z.string().min(1)).min(2),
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
  publicacoes: z.object({
    eyebrow: z.string().min(1),
    titulo: z.string().min(1),
    subtitulo: z.string().min(1),
    textoBotao: z.string().min(1),
    itens: z
      .array(
        z.object({
          titulo: z.string().min(1),
          revista: z.string().min(1),
          ano: z.string().min(4),
          autores: z.string().min(1),
          resumo: z.string().min(1),
          url: z
            .string()
            .refine(
              (v) => v.startsWith("/") || v.startsWith("https://"),
              "URL de publicação deve ser caminho local (/) ou https://"
            ),
          textoBotao: z.string().min(1).optional(),
          imagem: z
            .object({
              id: z.enum(["entrevista-janeiro-branco"]),
              alt: z.string().min(1),
              ehVideo: z.boolean().optional(),
            })
            .optional(),
        })
      )
      .min(1),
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
    legendaRetrato: "Rafaela Amorim • Psicóloga, CRP 03/8012",
  },
  trajetoria: {
    titulo: "Uma trajetória feita de estudo e escuta.",
    subtitulo: "Minha trajetória",
    paragrafos: [
      "Há 15 anos, iniciei uma caminhada pela Psicologia que, ao longo do tempo, foi me ensinando que cuidar do outro exige, antes de tudo, disponibilidade para escutar, acolher e reconhecer a singularidade de cada história. Comecei na assistência social, atuando no CRAS, e encontrei depois na saúde mental outro campo profundo de aprendizado — em ambulatório de saúde mental, no Hospital-Dia e, por seis anos, na clínica e no ambulatório como psicóloga clínica.",
      "Cada espaço por onde passei deixou marcas importantes na profissional que sou hoje. Aprendi que não existem histórias iguais, que o sofrimento não pode ser reduzido a um diagnóstico e que, muitas vezes, aquilo que alguém não consegue dizer encontra nas entrelinhas uma forma de se revelar.",
      "Costumo dizer que não fui eu quem escolheu a Psicologia — foi a Psicologia que me escolheu. Ao longo desses 15 anos, fui compreendendo que a escuta é muito mais do que ouvir: é oferecer presença, reconhecer singularidades, acolher contradições e respeitar o tempo de cada sujeito.",
      "“O melhor ainda não foi escrito. O melhor está nas entrelinhas.” — Clarice Lispector, Água Viva.",
    ],
    cartoes: [
      {
        titulo: "Formação",
        texto: "Graduação em Psicologia • Faculdade de Tecnologia e Ciências (FTC)",
      },
      {
        titulo: "Aprofundamento",
        texto:
          "Especializações em Gestão em Saúde (UFRB) e Saúde Mental e Atenção Psicossocial (IESFAC). Aluna especial do Mestrado em Saúde Coletiva (ISC/UFBA, 2024) e pós-graduação em andamento em ABA (CBI Miami).",
      },
      {
        titulo: "Prática profissional",
        texto: "15 anos de atuação • Registro CRP {crp} • Feira de Santana-BA",
      },
    ],
  },
  abordagem: {
    titulo: "Mais escuta. Menos rótulos.",
    texto:
      "Trabalho com a abordagem psicanalítica, em uma escuta qualificada, atenta e sem julgamentos. Antes de olhar para o sintoma, existe uma pessoa; antes de uma queixa, existe uma história — e é por meio dessa história que construímos possibilidades de elaborar vivências e descobrir novos caminhos.",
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
  publicacoes: {
    eyebrow: "PUBLICAÇÕES E ENTREVISTAS",
    titulo: "Artigos e publicações.",
    subtitulo:
      "Artigos publicados em revistas científicas e participações em matérias sobre saúde mental, infância e cuidado emocional.",
    textoBotao: "Ler publicação ↗",
    itens: [
      {
        titulo:
          "Excesso de telas, consumo e perda do brincar tradicional desafiam a infância na era digital, alerta psicóloga Rafaela Amorim",
        revista: "Dia a Dia News • Matéria",
        ano: "2026",
        autores: "Participação de Rafaela Amorim • Outubro de 2026",
        resumo:
          "Reflexão sobre como a presença intensa dos dispositivos eletrônicos na rotina infantil transforma o brincar, os vínculos e a construção dos desejos, reforçando a importância da mediação adulta e das vivências lúdicas.",
        url: "https://diaadianewsba.com.br/2026/10/13/excesso-de-telas-consumo-e-perda-do-brincar-tradicional-desafiam-a-infancia-na-era-digital-alerta-psicologa-rafaela-amorim/",
        textoBotao: "Ler matéria completa ↗",
      },
      {
        titulo: "Entrevista sobre Janeiro Branco e saúde mental no programa Dia a Dia News",
        revista: "Dia a Dia News (Sociedade News 102.1 FM) • Vídeo no Instagram",
        ano: "2026",
        autores: "Entrevista com Rafaela Amorim por Miro Nascimento • 28 de janeiro de 2026",
        resumo:
          "Participação no programa Dia a Dia News sobre a campanha Janeiro Branco, abordando sinais de cansaço emocional, ansiedade e a importância de falar, acolher e cuidar da saúde mental no dia a dia.",
        url: "https://www.instagram.com/reel/DUD93fwjhPe/",
        textoBotao: "Assistir entrevista no Instagram ↗",
        imagem: {
          id: "entrevista-janeiro-branco",
          alt: "Psicóloga Rafaela Amorim sendo entrevistada por Miro Nascimento no estúdio da rádio Sociedade News 102.1 FM, programa Dia a Dia News",
          ehVideo: true,
        },
      },
      {
        titulo: "Janeiro Branco reforça a importância do cuidado com a saúde mental",
        revista: "Dia a Dia News • Matéria",
        ano: "2026",
        autores: "Participação de Rafaela Amorim • Janeiro de 2026",
        resumo:
          "Conversa sobre o sentido da campanha Janeiro Branco como convite à escuta, à prevenção e ao cuidado contínuo com a saúde emocional no início do ano e ao longo da rotina.",
        url: "https://diaadianewsba.com.br/2026/01/28/janeiro-branco-reforca-a-importancia-do-cuidado-com-a-saude-mental/",
        textoBotao: "Ler matéria completa ↗",
      },
      {
        titulo: "Atenção em saúde mental em municípios de pequeno porte",
        revista: "Mudanças – Psicologia da Saúde • v. 27, n. 1, p. 63–68",
        ano: "2019",
        autores: "Rafaela Silva Amorim Suzarte Ferreira, Helena Moraes Cortes e Paula Hayasi Pinho",
        resumo:
          "Revisão narrativa sobre os desafios do cuidado comunitário em saúde mental no SUS, destacando a Reforma Psiquiátrica, o fortalecimento da rede psicossocial (RAPS) e a importância do suporte também às famílias.",
        url: "/documentos/atencao-saude-mental-municipios-pequeno-porte-2019.pdf",
        textoBotao: "Ler artigo em PDF ↗",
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
