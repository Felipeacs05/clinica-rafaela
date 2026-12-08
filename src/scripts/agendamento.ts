/**
 * Interatividade da página de Agendamento:
 * seleção de dias da semana (multi-seleção) e turno, seletor de modalidade,
 * máscara de telefone BR, validação acessível e abertura do WhatsApp oficial com mensagem pronta.
 */
import { escolherAdaptadorAgendamento } from "@/lib/agendamento/escolher-adaptador";
import { formatarResumoPreferencia } from "@/lib/calendario";
import { aplicarMascaraTelefoneBr, validarTelefoneBr } from "@/lib/telefone";

interface MensagensErro {
  resumo: string;
  nomeObrigatorio: string;
  whatsappObrigatorio: string;
  whatsappInvalido: string;
  autorizacaoObrigatoria: string;
}

function definirErroCampo(
  controle: HTMLInputElement | HTMLTextAreaElement,
  mensagem: string | null
): void {
  const erroEl = document.getElementById(`${controle.id}-erro`);
  if (!erroEl) return;

  if (mensagem) {
    controle.setAttribute("aria-invalid", "true");
    erroEl.textContent = mensagem;
    erroEl.hidden = false;
  } else {
    controle.removeAttribute("aria-invalid");
    erroEl.textContent = "";
    erroEl.hidden = true;
  }
}

export function inicializarAgendamento(): void {
  const form = document.getElementById("form-agendamento");
  const seletorPreferencias = document.querySelector<HTMLElement>("[data-calendario]");
  const seletorModalidade = document.querySelector<HTMLElement>("[data-seletor-modalidade]");

  if (!(form instanceof HTMLFormElement) || !seletorPreferencias || !seletorModalidade) return;
  if (form.dataset.agendamentoInicializado === "true") return;
  form.dataset.agendamentoInicializado = "true";

  const erros = JSON.parse(form.dataset.errosJson || "{}") as MensagensErro;

  const campoDias = document.getElementById("campo-dias") as HTMLInputElement | null;
  const campoTurno = document.getElementById("campo-turno") as HTMLInputElement | null;
  const campoModalidade = document.getElementById("campo-modalidade") as HTMLInputElement | null;
  const resumoSelecao = document.getElementById("agendamento-resumo");
  const notaModalidade = document.getElementById("agendamento-nota-modalidade");
  const resumoErros = document.getElementById("form-resumo-erros");

  const inputNome = document.getElementById("campo-nome") as HTMLInputElement | null;
  const inputWhatsApp = document.getElementById("campo-whatsapp") as HTMLInputElement | null;
  const inputMotivo = document.getElementById("campo-motivo") as HTMLTextAreaElement | null;
  const inputAutorizacao = document.getElementById("campo-autorizacao") as HTMLInputElement | null;
  const inputHoneypot = document.getElementById("campo-website") as HTMLInputElement | null;

  if (
    !campoDias ||
    !campoTurno ||
    !campoModalidade ||
    !resumoSelecao ||
    !notaModalidade ||
    !inputNome ||
    !inputWhatsApp ||
    !inputMotivo ||
    !inputAutorizacao
  ) {
    return;
  }

  let turnoAtual = campoTurno.value || "Manhã";
  let modalidadeAtual: "presencial" | "online" =
    campoModalidade.value === "online" ? "online" : "presencial";

  const obterDiasSelecionados = (): string[] => {
    const botoes = seletorPreferencias.querySelectorAll<HTMLButtonElement>(
      'button[data-dia-semana][aria-pressed="true"]'
    );
    return Array.from(botoes)
      .map((b) => b.dataset.rotulo || b.textContent?.trim() || "")
      .filter(Boolean);
  };

  const atualizarResumo = () => {
    const dias = obterDiasSelecionados();
    campoDias.value = dias.join(", ");
    campoTurno.value = turnoAtual;
    resumoSelecao.textContent = formatarResumoPreferencia(dias, turnoAtual);
  };

  // Delegação de clique nos dias da semana (multi-seleção, mantendo ao menos 1 ativo) e nos turnos
  seletorPreferencias.addEventListener("click", (evento) => {
    const alvo = evento.target instanceof Element ? evento.target : null;

    const botaoDia = alvo?.closest<HTMLButtonElement>("button[data-dia-semana]");
    if (botaoDia) {
      const ativo = botaoDia.getAttribute("aria-pressed") === "true";
      const totalAtivos = obterDiasSelecionados().length;

      // Garante que sempre reste pelo menos 1 dia selecionado
      if (ativo && totalAtivos <= 1) return;

      botaoDia.setAttribute("aria-pressed", ativo ? "false" : "true");
      atualizarResumo();
      return;
    }

    const botaoTurno = alvo?.closest<HTMLButtonElement>("button[data-turno]");
    if (botaoTurno) {
      const todosTurnos =
        seletorPreferencias.querySelectorAll<HTMLButtonElement>("button[data-turno]");
      for (const btn of todosTurnos) {
        btn.setAttribute("aria-pressed", btn === botaoTurno ? "true" : "false");
      }
      turnoAtual = botaoTurno.dataset.rotulo || turnoAtual;
      atualizarResumo();
    }
  });

  // Seletor de modalidade
  seletorModalidade.addEventListener("click", (evento) => {
    const alvo = evento.target instanceof Element ? evento.target : null;
    const botao = alvo?.closest<HTMLButtonElement>("button[data-modalidade]");
    if (!botao || !botao.dataset.modalidade) return;

    const botoes = seletorModalidade.querySelectorAll<HTMLButtonElement>("button[data-modalidade]");
    for (const btn of botoes) {
      btn.setAttribute("aria-pressed", btn === botao ? "true" : "false");
    }

    modalidadeAtual = botao.dataset.modalidade === "online" ? "online" : "presencial";
    campoModalidade.value = modalidadeAtual;
    if (botao.dataset.nota) {
      notaModalidade.textContent = botao.dataset.nota;
    }
  });

  // Máscara em tempo real e limpeza de erros ao corrigir
  inputNome.addEventListener("input", () => {
    if (inputNome.value.trim().length > 0) {
      definirErroCampo(inputNome, null);
    }
  });

  inputWhatsApp.addEventListener("input", () => {
    inputWhatsApp.value = aplicarMascaraTelefoneBr(inputWhatsApp.value);
    if (validarTelefoneBr(inputWhatsApp.value)) {
      definirErroCampo(inputWhatsApp, null);
    }
  });

  inputAutorizacao.addEventListener("change", () => {
    if (inputAutorizacao.checked) {
      definirErroCampo(inputAutorizacao, null);
    }
  });

  // Validação acessível e abertura do WhatsApp com mensagem pré-preenchida
  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    // Proteção silenciosa por honeypot
    if (inputHoneypot && inputHoneypot.value.trim().length > 0) {
      return;
    }

    const listaErros: Array<{ campo: HTMLInputElement | HTMLTextAreaElement; mensagem: string }> =
      [];

    if (inputNome.value.trim().length < 2) {
      definirErroCampo(inputNome, erros.nomeObrigatorio);
      listaErros.push({ campo: inputNome, mensagem: erros.nomeObrigatorio });
    } else {
      definirErroCampo(inputNome, null);
    }

    if (inputWhatsApp.value.trim().length === 0) {
      definirErroCampo(inputWhatsApp, erros.whatsappObrigatorio);
      listaErros.push({ campo: inputWhatsApp, mensagem: erros.whatsappObrigatorio });
    } else if (!validarTelefoneBr(inputWhatsApp.value)) {
      definirErroCampo(inputWhatsApp, erros.whatsappInvalido);
      listaErros.push({ campo: inputWhatsApp, mensagem: erros.whatsappInvalido });
    } else {
      definirErroCampo(inputWhatsApp, null);
    }

    if (!inputAutorizacao.checked) {
      definirErroCampo(inputAutorizacao, erros.autorizacaoObrigatoria);
      listaErros.push({ campo: inputAutorizacao, mensagem: erros.autorizacaoObrigatoria });
    } else {
      definirErroCampo(inputAutorizacao, null);
    }

    if (listaErros.length > 0) {
      if (resumoErros) {
        resumoErros.textContent = `${erros.resumo} ${listaErros.map((e) => e.mensagem).join(" ")}`;
        resumoErros.hidden = false;
      }
      listaErros[0]?.campo.focus();
      return;
    }

    if (resumoErros) {
      resumoErros.textContent = "";
      resumoErros.hidden = true;
    }

    const demonstracao = form.dataset.modoDemo !== "false";
    const whatsappDireto = form.dataset.whatsappDireto === "true";
    const whatsappE164 = form.dataset.whatsappE164 || null;
    const rotaConfirmacao = form.dataset.rotaConfirmacao || "/confirmacao";

    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao, whatsappDireto },
      { whatsappE164 },
      rotaConfirmacao
    );

    const resultado = await adaptador.enviar({
      diasPreferencia: obterDiasSelecionados(),
      turno: turnoAtual,
      modalidade: modalidadeAtual,
      nome: inputNome.value.trim(),
      whatsapp: inputWhatsApp.value.trim(),
      motivo: inputMotivo.value.trim() || undefined,
      consentimento: inputAutorizacao.checked,
    });

    if (resultado.ok) {
      if (resultado.urlExterna) {
        window.open(resultado.urlExterna, "_blank", "noopener,noreferrer");
      }
      window.location.assign(resultado.redirecionarPara);
    }
  });
}

inicializarAgendamento();
