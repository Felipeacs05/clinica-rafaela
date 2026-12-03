/**
 * Configuração do vídeo de apresentação exibido na página Sobre.
 * Vídeos nunca ficam no repositório (limite de 25 MiB/arquivo no Cloudflare Pages).
 * Quando provedor = "nenhum", o botão "Ver apresentação" abre o diálogo informativo
 * e exibe a nota "Vídeo a inserir pela profissional."
 *
 * TODO(figma-VIDEO-REAL): configurar provedor ("youtube" | "vimeo" | "arquivo") com o vídeo real.
 */
import { esquemaVideoApresentacao } from "./esquemas";

export const videoApresentacao = esquemaVideoApresentacao.parse({
  provedor: "nenhum",
  poster: "ambiente",
  titulo: "Apresentação da psicóloga {nome}",
});
