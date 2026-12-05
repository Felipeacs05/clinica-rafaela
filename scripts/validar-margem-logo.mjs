/**
 * Valida que nenhum pixel não-transparente dos arquivos de logo/submarca em src/assets/marca/
 * toca as bordas da imagem e que todos os 4 lados possuem margem de segurança >= 2%.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const LOGOS = [
  "src/assets/marca/logo-principal-colorida.png",
  "src/assets/marca/logo-principal-negativa.png",
  "src/assets/marca/logo-principal-mono.png",
  "src/assets/marca/submarca.png",
  "src/assets/marca/marca-dagua-01.png",
];

const MARGEM_MINIMA = 0.02; // 2%

export async function verificarMargemImagem(caminho) {
  const { data, info } = await sharp(caminho)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = data[(y * width + x) * channels + 3];
      if (alpha > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const margemEsquerda = minX / width;
  const margemDireita = (width - 1 - maxX) / width;
  const margemTopo = minY / height;
  const margemBase = (height - 1 - maxY) / height;

  return {
    caminho,
    width,
    height,
    margemEsquerda,
    margemDireita,
    margemTopo,
    margemBase,
    ok:
      margemEsquerda >= MARGEM_MINIMA &&
      margemDireita >= MARGEM_MINIMA &&
      margemTopo >= MARGEM_MINIMA &&
      margemBase >= MARGEM_MINIMA,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  let falhou = false;
  for (const rel of LOGOS) {
    const res = await verificarMargemImagem(path.resolve(rel));
    const fmt = (v) => `${(v * 100).toFixed(2)}%`;
    console.log(
      `${res.ok ? "OK" : "ERRO"} ${rel} (${res.width}x${res.height}) — E:${fmt(res.margemEsquerda)} D:${fmt(res.margemDireita)} T:${fmt(res.margemTopo)} B:${fmt(res.margemBase)}`
    );
    if (!res.ok) falhou = true;
  }
  if (falhou) process.exit(1);
}
