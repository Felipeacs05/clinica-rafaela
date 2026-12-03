/**
 * Utilitário de interpolação de textos de conteúdo a partir dos dados de src/config/site.ts.
 * Garante que alterar clinica.nome ou clinica.crp reflita automaticamente em todo o site.
 */
import type { DadosClinica } from "@/config/esquemas";

/**
 * Substitui marcadores `{chave}` em uma string pelos valores de `dados` (padrão: clinica)
 * e campos extras opcionais (como `{tempo}`, `{dia}`, `{mes}`).
 */
export function interpolar(
  texto: string,
  dados: Pick<
    DadosClinica,
    | "nome"
    | "primeiroNome"
    | "assinatura"
    | "crp"
    | "cidade"
    | "uf"
    | "estado"
    | "endereco"
    | "enderecoCompleto"
    | "bairro"
    | "cep"
    | "diasHorarios"
    | "whatsappExibicao"
    | "emailExibicao"
  >,
  extras?: Record<string, string | number>
): string {
  const mapa: Record<string, string> = {
    nome: dados.nome,
    primeiroNome: dados.primeiroNome,
    assinatura: dados.assinatura,
    crp: dados.crp,
    cidade: dados.cidade,
    uf: dados.uf,
    estado: dados.estado,
    endereco: dados.endereco,
    enderecoCompleto: dados.enderecoCompleto,
    bairro: dados.bairro,
    cep: dados.cep,
    diasHorarios: dados.diasHorarios,
    whatsappExibicao: dados.whatsappExibicao,
    emailExibicao: dados.emailExibicao,
  };

  if (extras) {
    for (const [chave, valor] of Object.entries(extras)) {
      mapa[chave] = String(valor);
    }
  }

  return texto.replace(/\{([a-zA-Z0-9_]+)\}/g, (correspondencia, chave: string) =>
    chave in mapa ? mapa[chave] : correspondencia
  );
}
