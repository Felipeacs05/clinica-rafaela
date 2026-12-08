/**
 * Manifesto literal de fidelidade textual extraído de design-reference/ESPECIFICACAO-FIGMA.md.
 * Usado pelo teste F22 para garantir que nenhum texto literal seja perdido ou reescrito.
 */
import { clinica } from "@/config/site";
import { interpolar } from "@/lib/texto";

export interface EntradaManifesto {
  rota: string;
  textosExatos: string[];
  textosDesktop?: string[];
  textosMobile?: string[];
  preservarEspacosExatos?: string[];
}

const i = (texto: string, extras?: Record<string, string | number>) =>
  interpolar(texto, clinica, extras);

export const manifestoFidelidade: EntradaManifesto[] = [
  {
    rota: "/",
    textosDesktop: ["PSICOLOGIA EM FEIRA DE SANTANA • BA"],
    textosMobile: ["Psicologia em Feira de Santana-BA"],
    preservarEspacosExatos: [i("CRP {crp}  •  Presencial e online  •  Sigilo e ética")],
    textosExatos: [
      "Um espaço seguro para cuidar de você",
      "Não é preciso dar conta de tudo sem apoio. Aqui, você encontra escuta, respeito e tempo para olhar para o que sente.",
      "Agendar primeira conversa",
      "Como funciona",
      "Presencial em Feira de Santana e atendimento online.",
      "Imagem ilustrativa de um espaço de cuidado.",
      "Você não precisa atravessar tudo só.",
      "Como posso te ajudar",
      "Ansiedade",
      "Relacionamentos",
      "Luto e mudanças",
      "Vida e carreira",
      "Conhecer o atendimento ↗",
      "Começar pode ser mais simples do que parece.",
      "Escolha um momento",
      "Vamos nos conhecer",
      "Encontre seu ritmo",
      "QUEM VAI TE ESCUTAR",
      "Escuta atenta, de pessoa para pessoa.",
      i(
        "Sou {nome}, psicóloga, CRP {crp}, com 15 anos de caminhada na Psicologia e atuação pela abordagem psicanalítica. Este espaço nasce do compromisso com uma escuta respeitosa, que reconhece a singularidade de cada história."
      ),
      "Conheça a psicóloga",
      "Palavras para fazer companhia.",
      "Reflexões sobre saúde emocional, sem receitas prontas.",
      "Explorar o blog",
      "É natural ter dúvidas.",
      "Preciso saber o que dizer na primeira sessão?",
      "O que eu falar fica em sigilo?",
      "Posso fazer terapia online?",
      "Como funcionam valores e frequência?",
      "Seu primeiro passo pode ser uma conversa.",
    ],
  },
  {
    rota: "/sobre",
    textosExatos: [
      "SOBRE A PSICÓLOGA",
      "Antes de tudo, um encontro entre pessoas.",
      i("Sou {nome}, psicóloga, CRP {crp}."),
      "Retrato ilustrativo • substituir pela foto autorizada da profissional.",
      "Uma trajetória feita de estudo e escuta.",
      "Minha trajetória",
      "Formação",
      "Aprofundamento",
      "Prática profissional",
      "Mais escuta. Menos rótulos.",
      "Sua história importa",
      "Uma construção conjunta",
      "Seu ritmo é respeitado",
      "Uma apresentação, com calma.",
      i("Conheça a psicóloga {nome}"),
      "Ver apresentação",
      "Vídeo a inserir pela profissional.",
    ],
  },
  {
    rota: "/atendimento",
    textosExatos: [
      "COMO POSSO TE ACOMPANHAR",
      "O cuidado encontra o seu momento.",
      "Psicoterapia individual",
      "Adultos • cerca de 50 min",
      "Atendimento online",
      "Adolescentes",
      "Adolescentes • cerca de 50 min",
      "Infância e desenvolvimento",
      "Infância • cerca de 50 min",
      "Conversar sobre o atendimento",
      "Sessões com duração aproximada de 50 minutos, nas modalidades presencial e online. Emissão de recibo para reembolso.",
      "Antes de começar, a gente combina.",
      "Primeira conversa",
      "Combinados claros",
      "Um caminho possível",
      "Seu cuidado também está nos detalhes.",
      "Sigilo e ética",
      "Para encontros online",
    ],
  },
  {
    rota: "/blog",
    textosExatos: [
      "BLOG • CUIDADO EM PALAVRAS",
      "Um respiro entre as palavras.",
      "Leituras para começar",
      "O que esperar da primeira sessão?",
      "COMEÇAR TERAPIA • 4 MIN",
      "Ansiedade: quando buscar apoio?",
      "EMOÇÕES • 5 MIN",
      "Um espaço para a terapia, onde você estiver",
      "TERAPIA ONLINE • 3 MIN",
      "Ler com calma ↗",
      "Informação acolhe. A escuta considera você.",
    ],
  },
  {
    rota: "/blog/o-que-esperar-da-primeira-sessao",
    textosExatos: [
      "← Voltar ao blog",
      "COMEÇAR TERAPIA",
      "O que esperar da primeira sessão?",
      i("Por psicóloga {primeiroNome} • CRP {crp} • {tempo} min de leitura", { tempo: 4 }),
      "Você pode começar de onde conseguir",
      "O que costuma ser conversado",
      "Não é preciso decidir tudo agora",
      "Como se preparar, sem se cobrar",
      "Você não precisa saber por onde começar para encontrar um espaço de escuta.",
      "Conteúdo informativo. Não substitui avaliação ou acompanhamento psicológico individualizado.",
      "Continue lendo, com calma.",
    ],
  },
  {
    rota: "/contato",
    textosExatos: [
      "CONTATO",
      "Pode chegar. Vamos conversar.",
      "Feira de Santana-BA",
      "Endereço a confirmar",
      "Mapa ilustrativo. O ponto não representa o endereço da clínica.",
      "Um lugar para ser acolhido.",
      "Atendimento com hora marcada",
      "Como chegar",
      "Escolha a forma mais confortável.",
      "WhatsApp",
      "Conversar pelo WhatsApp",
      "Agendamento",
      "E-mail",
      "Ver canais de contato",
    ],
  },
  {
    rota: "/agendamento",
    textosExatos: [
      "PRIMEIRA CONVERSA",
      "Um começo, no seu tempo.",
      "1. Escolha um momento",
      "Junho de 2026",
      "Agenda demonstrativa • escolha 16 ou 18",
      "Horários para 16 de junho",
      "Seleção: 16 de junho • 10h30",
      "Como você prefere conversar?",
      "Presencial",
      "Online",
      "Em Feira de Santana, em um espaço reservado.",
      "2. Como posso te encontrar?",
      "Autorizo o contato sobre este agendamento. Li como meus dados serão tratados (LGPD).",
      "Como seus dados são tratados ↗",
      "Solicitar agendamento",
      "Sem compromisso imediato",
      "Informações com transparência",
      "Um cuidado com seus dados",
    ],
  },
  {
    rota: "/confirmacao",
    textosExatos: [
      "Um primeiro passo, com calma.",
      "Assim será a confirmação do seu pedido.",
      "Simulação concluída",
      "Voltar ao início",
      "Rever agendamento",
      "O que acontece depois?",
      "Um retorno humano",
      "Tudo combinado antes",
      "No seu ritmo",
    ],
  },
];
