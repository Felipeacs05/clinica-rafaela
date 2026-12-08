/**
 * Schemas Zod que validam todas as camadas de configuração da clínica.
 * Qualquer configuração inválida interrompe o build com mensagem explícita.
 */
import { z } from "zod";

export const esquemaClinica = z.object({
  nome: z.string().min(1, "Informe o nome da psicóloga"),
  nomeEspaco: z.string().min(1, "Informe o nome do espaço terapêutico"),
  primeiroNome: z.string().min(1, "Informe o primeiro nome"),
  assinatura: z.string().min(1, "Informe a linha de assinatura"),
  crp: z.string().min(1, "Informe o número do CRP ou placeholder"),
  cidade: z.string().min(1),
  uf: z.string().length(2),
  estado: z.string().min(1),
  endereco: z.string().min(1),
  enderecoCompleto: z.string().min(1),
  bairro: z.string().min(1),
  cep: z.string().min(1),
  diasHorarios: z.string().min(1),
  whatsappExibicao: z.string().min(1),
  whatsappE164: z
    .string()
    .regex(/^\d{12,13}$/, "WhatsApp E.164 deve conter DDI + DDD + número (ex.: 5575999999999)")
    .nullable(),
  emailExibicao: z.string().min(1),
  emailReal: z.email("E-mail real inválido").nullable(),
  instagramUsuario: z.string().min(1),
  instagramUrl: z.url("URL do Instagram inválida"),
});

export const esquemaVisual = z.object({
  usarPattern: z.boolean(),
});

export const esquemaModo = z.object({
  demonstracao: z.boolean(),
  contatoEnvioReal: z.boolean().default(false),
  preencherAoTocar: z.boolean(),
  floatingWhatsAppEm: z.array(z.string().startsWith("/")),
});

export const esquemaMapa = z.object({
  provedor: z.enum(["ilustrativo", "externo"]),
  urlExterno: z.url().optional(),
});

export const esquemaSlotImagem = z.object({
  id: z.enum(["ambiente", "natureza", "pausa", "retrato"]),
  alt: z.string().min(5, "Toda imagem de conteúdo exige alt descritivo"),
  largura: z.number().int().positive(),
  altura: z.number().int().positive(),
  focoObjeto: z.string().default("center"),
  formaMoldura: z.enum(["arco-180", "arco-140", "retangular-28", "retangular-24"]),
  legendaPadrao: z.string().optional(),
  marcaDagua: z.boolean().default(false),
});

export const esquemaVideoApresentacao = z
  .object({
    provedor: z.enum(["nenhum", "youtube", "vimeo", "arquivo"]),
    id: z.string().min(1).optional(),
    url: z.string().min(1).optional(),
    urlWebm: z.string().min(1).optional(),
    poster: z.enum(["ambiente", "natureza", "pausa", "retrato"]),
    legendasVtt: z.string().optional(),
    titulo: z.string().min(1),
  })
  .superRefine((dados, ctx) => {
    if ((dados.provedor === "youtube" || dados.provedor === "vimeo") && !dados.id) {
      ctx.addIssue({
        code: "custom",
        message: `Informe o campo 'id' quando provedor for "${dados.provedor}".`,
        path: ["id"],
      });
    }
    if (dados.provedor === "arquivo" && !dados.url) {
      ctx.addIssue({
        code: "custom",
        message: 'Informe o campo "url" quando provedor for "arquivo".',
        path: ["url"],
      });
    }
  });

export const esquemaDiaDisponivel = z.object({
  dia: z.number().int().min(1).max(31),
  horarios: z.array(z.string().min(4)).min(1),
});

export const esquemaModalidadeAgendamento = z.object({
  id: z.enum(["presencial", "online"]),
  rotulo: z.string().min(1),
  nota: z.string().min(1),
});

export const esquemaDisponibilidade = z.object({
  ano: z.number().int().min(2024),
  mesIndice: z.number().int().min(0).max(11),
  mesTitulo: z.string().min(1),
  mesMinusculo: z.string().min(1),
  legendaDemo: z.string().min(1),
  legendaProducao: z.string().min(1),
  totalDiasNoMes: z.number().int().min(28).max(31),
  deslocamentoInicialSegunda: z.number().int().min(0).max(6),
  cabecalhoSemana: z.array(z.string().length(1)).length(7),
  diaInicialSelecionado: z.number().int().min(1).max(31),
  horarioInicialSelecionado: z.string().min(4),
  modalidadeInicial: z.enum(["presencial", "online"]),
  diasDisponiveis: z.array(esquemaDiaDisponivel).min(1),
  modalidades: z.array(esquemaModalidadeAgendamento).length(2),
});

export const esquemaItemNavegacao = z.object({
  rotulo: z.string().min(1),
  href: z.string().min(1),
  dialogoId: z.string().optional(),
  tipo: z.enum(["rota", "dialogo"]).default("rota"),
});

export const esquemaNavegacao = z.object({
  principal: z.array(esquemaItemNavegacao).min(1),
  ctaCabecalho: z.object({
    rotulo: z.string().min(1),
    href: z.string().startsWith("/"),
  }),
  menuMobile: z.object({
    titulo: z.string().min(1),
    itens: z.array(esquemaItemNavegacao).min(1),
  }),
});

export type DadosClinica = z.infer<typeof esquemaClinica>;
export type ConfigModo = z.infer<typeof esquemaModo>;
export type ConfigMapa = z.infer<typeof esquemaMapa>;
export type SlotImagemMeta = z.infer<typeof esquemaSlotImagem>;
export type ConfigVideoApresentacao = z.infer<typeof esquemaVideoApresentacao>;
export type ConfigDisponibilidade = z.infer<typeof esquemaDisponibilidade>;
export type ItemNavegacao = z.infer<typeof esquemaItemNavegacao>;
export type ConfigNavegacao = z.infer<typeof esquemaNavegacao>;
