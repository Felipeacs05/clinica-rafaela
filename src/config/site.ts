/**
 * Configuração central da clínica (identidade, contatos, modo de operação, rotas e SEO).
 * Os valores em [COLCHETES] são placeholders do protótipo e permanecem literais até
 * serem preenchidos pela profissional.
 *
 * Refs: DECISAO(D1), DECISAO(D2)
 */
import logoMono from "@/assets/marca/logo-principal-mono.png";
import logoNegativo from "@/assets/marca/logo-principal-negativa.png";
import logoPrincipal from "@/assets/marca/logo-principal-colorida.png";
import marcaDagua from "@/assets/marca/marca-dagua-01.png";
import pattern from "@/assets/marca/pattern-01.png";
import submarca from "@/assets/marca/submarca.png";
import { esquemaClinica, esquemaMapa, esquemaModo, esquemaVisual } from "./esquemas";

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
  nomeEspaco: "Espaço Terapêutico Entrelinhas",
  primeiroNome: "Rafaela",
  assinatura: "ESPAÇO TERAPÊUTICO ENTRELINHAS",
  crp: "03/8012",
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
  instagramUsuario: "@psi.rafaelamorim",
  instagramUrl: "https://www.instagram.com/psi.rafaelamorim/",
});

export const marca = {
  logoPrincipal,
  logoNegativo,
  logoMono,
  submarca,
  pattern,
  marcaDagua,
  altTexto: "Espaço Terapêutico Entrelinhas — Rafaela Amorim, Psicóloga CRP-03/8012",
} as const;

export const visual = esquemaVisual.parse({
  usarPattern: true,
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
  corTema: "#f2e2d2", // hex-permitido: meta theme-color exige literal de --marca-areia
  padraoTitulo: "{titulo} — {nome}",
} as const;
