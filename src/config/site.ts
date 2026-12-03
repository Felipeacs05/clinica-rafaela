/**
 * Configuração central da clínica (identidade, contatos, modo de operação, rotas e SEO).
 * Os valores em [COLCHETES] são placeholders do protótipo e permanecem literais até
 * serem preenchidos pela profissional.
 *
 * Refs: DECISAO(D1), DECISAO(D2)
 */
import { esquemaClinica, esquemaMapa, esquemaModo } from "./esquemas";

const flagDemoEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.PUBLIC_MODO_DEMO
    : process.env.PUBLIC_MODO_DEMO;

const demonstracaoAtiva = flagDemoEnv !== "false";

const urlSiteEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.PUBLIC_SITE_URL
    : process.env.PUBLIC_SITE_URL;

export const clinica = esquemaClinica.parse({
  nome: "Rafaela Amorim", // DECISAO(D1): usado em toda ocorrência do nome da psicóloga
  primeiroNome: "Rafaela",
  assinatura: "PSICOLOGIA • BAHIA", // DECISAO(D2)
  crp: "[Nº]",
  cidade: "Feira de Santana",
  uf: "BA",
  estado: "Bahia",
  endereco: "[ENDEREÇO]",
  enderecoCompleto: "[ENDEREÇO COMPLETO]",
  bairro: "[BAIRRO]",
  cep: "[CEP]",
  diasHorarios: "[DIAS E HORÁRIOS]",
  whatsappExibicao: "[NÚMERO COM DDD]",
  whatsappE164: null, // ex.: "5575999999999"
  emailExibicao: "[E-MAIL]",
  emailReal: null,
});

export const modo = esquemaModo.parse({
  demonstracao: demonstracaoAtiva,
  preencherAoTocar: true, // válido somente quando modo.demonstracao = true
  floatingWhatsAppEm: ["/contato"],
});

export const mapa = esquemaMapa.parse({
  provedor: "ilustrativo",
});

export const rotas = {
  inicio: "/",
  sobre: "/sobre",
  atendimento: "/atendimento",
  blog: "/blog",
  contato: "/contato",
  agendamento: "/agendamento",
  confirmacao: "/confirmacao",
} as const;

export const seoBase = {
  siteUrl: urlSiteEnv || "https://clinica-rafaela.pages.dev",
  idioma: "pt-BR",
  corTema: "#faf7f2", // hex-permitido: meta theme-color exige literal de --cor-creme
  padraoTitulo: "{titulo} — {nome}",
} as const;
