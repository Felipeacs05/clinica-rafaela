/**
 * Configuração central da clínica (identidade, contatos, modo de operação, rotas e SEO).
 * Os valores em [COLCHETES] são placeholders do protótipo e permanecem literais até
 * serem preenchidos pela profissional.
 *
 * Refs: DECISAO(D1), DECISAO(D2)
 */
import { esquemaClinica, esquemaMapa, esquemaModo, esquemaVisual } from "./esquemas";

const flagDemoEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.PUBLIC_MODO_DEMO
    : process.env.PUBLIC_MODO_DEMO;

const demonstracaoAtiva = flagDemoEnv !== "false";

const flagContatoRealEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.PUBLIC_CONTATO_ENVIO_REAL
    : process.env.PUBLIC_CONTATO_ENVIO_REAL;

// Permite testar o envio real de e-mail (/api/contato) mesmo enquanto PUBLIC_MODO_DEMO=true
// mantém o site em noindex; em produção (PUBLIC_MODO_DEMO=false), o envio real fica ativo por padrão.
const contatoEnvioRealAtivo = flagContatoRealEnv === "true" || !demonstracaoAtiva;

const flagIndexacaoEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.PUBLIC_INDEXACAO_ATIVA
    : process.env.PUBLIC_INDEXACAO_ATIVA;

// Permite liberar indexação no Google (index,follow + robots.txt + sitemap.xml) apenas para
// páginas ativas; páginas em construção continuam sempre com noindex,nofollow.
const indexacaoAtiva = flagIndexacaoEnv === "true" || !demonstracaoAtiva;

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
  endereco: "Av. Getúlio Vargas, 792 — 6º andar, Sala 602",
  enderecoCompleto: "Avenida Getúlio Vargas, 792 — 6º andar, Sala 602",
  bairro: "Centro",
  cep: "44001-525",
  diasHorarios: "Programação em breve disponível.",
  whatsappExibicao: "(75) 99271-9233",
  whatsappE164: "5575992719233",
  emailExibicao: "rafaela0403@hotmail.com",
  emailReal: "rafaela0403@hotmail.com",
  instagramUsuario: "@entrelinhasespaco",
  instagramUrl: "https://www.instagram.com/entrelinhasespaco/",
});

export const marca = {
  logoPrincipal: "src/assets/marca/logo-principal-colorida.png",
  logoNegativo: "src/assets/marca/logo-principal-negativa.png",
  logoMono: "src/assets/marca/logo-principal-mono.png",
  submarca: "src/assets/marca/submarca.png",
  pattern: "src/assets/marca/pattern-01.png",
  marcaDagua: "src/assets/marca/marca-dagua-01.png",
  altTexto: "Espaço Terapêutico Entrelinhas — Rafaela Amorim, Psicóloga CRP-03/8012",
} as const;

export const visual = esquemaVisual.parse({
  usarPattern: true,
});

export const modo = esquemaModo.parse({
  demonstracao: demonstracaoAtiva,
  contatoEnvioReal: contatoEnvioRealAtivo,
  indexacaoAtiva,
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
