/**
 * Catálogo de slots de imagem do site.
 * Trocar uma foto = substituir o arquivo em src/assets/imagens/ ou apontar outro import abaixo.
 *
 * TODO(figma-IMAGENS-REAIS): substituir os placeholders SVG pelas fotos reais autorizadas.
 */
import type { ImageMetadata } from "astro";
import ambienteImg from "@/assets/imagens/ambiente.svg";
import naturezaImg from "@/assets/imagens/natureza.svg";
import pausaImg from "@/assets/imagens/pausa.svg";
import retratoImg from "@/assets/imagens/retrato.svg";
import { esquemaSlotImagem, type SlotImagemMeta } from "./esquemas";

export type SlotImagemId = SlotImagemMeta["id"];

export interface SlotImagemConfig extends SlotImagemMeta {
  arquivo: ImageMetadata;
}

const metadados = {
  ambiente: esquemaSlotImagem.parse({
    id: "ambiente",
    alt: "Consultório acolhedor iluminado por luz natural, com duas poltronas claras, mesa lateral de madeira e planta verde",
    largura: 520,
    altura: 568,
    focoObjeto: "center",
    formaMoldura: "arco-180",
    legendaPadrao: "Imagem ilustrativa de um espaço de cuidado.",
  }),
  natureza: esquemaSlotImagem.parse({
    id: "natureza",
    alt: "Ramo de folhas verdes em vaso cerâmico sob luz suave da tarde projetando sombras delicadas na parede clara",
    largura: 480,
    altura: 420,
    focoObjeto: "center",
    formaMoldura: "retangular-28",
  }),
  pausa: esquemaSlotImagem.parse({
    id: "pausa",
    alt: "Mesa de madeira iluminada pelo sol com caderno claro fechado e xícara cerâmica de chá, sugerindo uma pausa tranquila",
    largura: 1200,
    altura: 440,
    focoObjeto: "center",
    formaMoldura: "retangular-28",
  }),
  retrato: esquemaSlotImagem.parse({
    id: "retrato",
    alt: "Retrato ilustrativo de uma psicóloga sorrindo de forma serena em ambiente claro com plantas ao fundo",
    largura: 520,
    altura: 600,
    focoObjeto: "center top",
    formaMoldura: "arco-140",
    legendaPadrao: "Retrato ilustrativo • substituir pela foto autorizada da profissional.",
  }),
} as const;

export const imagens: Record<SlotImagemId, SlotImagemConfig> = {
  ambiente: { ...metadados.ambiente, arquivo: ambienteImg },
  natureza: { ...metadados.natureza, arquivo: naturezaImg },
  pausa: { ...metadados.pausa, arquivo: pausaImg },
  retrato: { ...metadados.retrato, arquivo: retratoImg },
};
