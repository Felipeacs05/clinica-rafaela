/**
 * Testes unitários dos schemas de configuração (Zod) e dos módulos em src/config/.
 */
import { describe, expect, it } from "vitest";
import { disponibilidade } from "@/config/disponibilidade";
import {
  esquemaClinica,
  esquemaDisponibilidade,
  esquemaVideoApresentacao,
} from "@/config/esquemas";
import { navegacao } from "@/config/navegacao";
import { clinica, modo, rotas } from "@/config/site";
import { videoApresentacao } from "@/config/videos";

describe("Configuração central e schemas Zod", () => {
  it("valida clinica e modo com valores oficiais da identidade Entrelinhas", () => {
    expect(clinica.nome).toBe("Rafaela Amorim");
    expect(clinica.nomeEspaco).toBe("Espaço Terapêutico Entrelinhas");
    expect(clinica.assinatura).toBe("ESPAÇO TERAPÊUTICO ENTRELINHAS");
    expect(clinica.crp).toBe("03/8012");
    expect(clinica.endereco).toBe("Av. Getúlio Vargas, 792 — 6º andar, Sala 602");
    expect(clinica.bairro).toBe("Centro");
    expect(clinica.cep).toBe("44001-525");
    expect(clinica.diasHorarios).toBe("Programação em breve disponível.");
    expect(clinica.whatsappExibicao).toBe("(75) 99271-9233");
    expect(clinica.whatsappE164).toBe("5575992719233");
    expect(clinica.emailExibicao).toBe("rafaela0403@hotmail.com");
    expect(clinica.emailReal).toBe("rafaela0403@hotmail.com");
    expect(clinica.instagramUsuario).toBe("@entrelinhasespaco");
    expect(clinica.instagramUrl).toBe("https://www.instagram.com/entrelinhasespaco/");
    expect(clinica.cidade).toBe("Feira de Santana");
    expect(modo.floatingWhatsAppEm).toContain(rotas.contato);
  });

  it("rejeita WhatsApp E.164 malformado no schema de clínica", () => {
    const resultado = esquemaClinica.safeParse({
      ...clinica,
      whatsappE164: "75999",
    });
    expect(resultado.success).toBe(false);
  });

  it("exige id quando o provedor de vídeo é youtube ou vimeo", () => {
    expect(
      esquemaVideoApresentacao.safeParse({
        provedor: "youtube",
        poster: "ambiente",
        titulo: "Apresentação",
      }).success
    ).toBe(false);

    expect(
      esquemaVideoApresentacao.safeParse({
        provedor: "youtube",
        id: "abc123XYZ",
        poster: "ambiente",
        titulo: "Apresentação",
      }).success
    ).toBe(true);
  });

  it("configura vídeo padrão como nenhum (modo demonstração)", () => {
    expect(videoApresentacao.provedor).toBe("nenhum");
    expect(videoApresentacao.poster).toBe("ambiente");
  });

  it("valida preferências de agendamento por dias da semana, turnos e modalidades", () => {
    expect(esquemaDisponibilidade.safeParse(disponibilidade).success).toBe(true);
    expect(disponibilidade.diasSemana.map((d) => d.id)).toEqual([
      "segunda",
      "terca",
      "quarta",
      "quinta",
      "sexta",
      "sabado",
    ]);
    expect(disponibilidade.turnos.map((t) => t.id)).toEqual(["manha", "tarde", "noite"]);
    expect(disponibilidade.diaInicialSelecionado).toBe("segunda");
    expect(disponibilidade.turnoInicialSelecionado).toBe("manha");
  });

  it("expõe os 5 links principais e os 7 botões do menu mobile", () => {
    expect(navegacao.principal).toHaveLength(5);
    expect(navegacao.menuMobile.titulo).toBe("Explore com calma");
    expect(navegacao.menuMobile.itens).toHaveLength(7);
  });
});
