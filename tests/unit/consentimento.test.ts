/**
 * Testes unitários do gerenciamento de consentimento de cookies (src/lib/consentimento.ts).
 */
import { describe, expect, it } from "vitest";
import {
  CHAVE_CONSENTIMENTO,
  lerConsentimento,
  podeCarregarOpcionais,
  salvarConsentimento,
} from "@/lib/consentimento";

function criarStorageMemoria() {
  const mapa = new Map<string, string>();
  return {
    getItem: (chave: string) => mapa.get(chave) ?? null,
    setItem: (chave: string, valor: string) => {
      mapa.set(chave, valor);
    },
  };
}

describe("consentimento de cookies (src/lib/consentimento.ts)", () => {
  it("retorna null e bloqueia opcionais quando não há escolha salva", () => {
    const storage = criarStorageMemoria();
    expect(lerConsentimento(storage)).toBeNull();
    expect(podeCarregarOpcionais(storage)).toBe(false);
  });

  it("salva recusa com data ISO e mantém opcionais bloqueados", () => {
    const storage = criarStorageMemoria();
    salvarConsentimento("recusado", storage, "2026-12-03T18:00:00.000Z");
    expect(lerConsentimento(storage)).toEqual({
      decisao: "recusado",
      data: "2026-12-03T18:00:00.000Z",
    });
    expect(podeCarregarOpcionais(storage)).toBe(false);
  });

  it("salva aceite e libera opcionais", () => {
    const storage = criarStorageMemoria();
    salvarConsentimento("aceito", storage, "2026-12-03T18:05:00.000Z");
    expect(podeCarregarOpcionais(storage)).toBe(true);
  });

  it("ignora JSON corrompido no storage", () => {
    const storage = criarStorageMemoria();
    storage.setItem(CHAVE_CONSENTIMENTO, "{invalido");
    expect(lerConsentimento(storage)).toBeNull();
  });
});
