/**
 * Interatividade da página de Agendamento:
 * seleção de dia/horário, seletor de modalidade, máscara de telefone BR,
 * preenchimento opcional por toque em demonstração, validação acessível e envio via adaptador.
 */
import { escolherAdaptadorAgendamento } from "@/lib/agendamento/escolher-adaptador";
import { formatarResumoSelecao, formatarTituloHorarios } from "@/lib/calendario";
import { aplicarMascaraTelefoneBr, validarTelefoneBr } from "@/lib/telefone";

interface DiaConfig {
  dia: number;
  horarios: string[];
}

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
  const calendario = document.querySelector<HTMLElement>("[data-calendario]");
  const seletorModalidade = document.querySelector<HTMLElement>("[data-seletor-modalidade]");

  if (!(form instanceof HTMLFormElement) || !calendario || !seletorModalidade) return;
  if (form.dataset.agendamentoInicializado === "true") return;
  form.dataset.agendamentoInicializado = "true";

  const mesMinusculo = calendario.dataset.mesMinusculo || "junho";
  const diasDisponiveis = JSON.parse(calendario.dataset.diasJson || "[]") as DiaConfig[];
  const erros = JSON.parse(form.dataset.errosJson || "{}") as MensagensErro;

  const campoDia = document.getElementById("campo-dia") as HTMLInputElement | null;
  const campoHorario = document.getElementById("campo-horario") as HTMLInputElement | null;
  const campoModalidade = document.getElementById("campo-modalidade") as HTMLInputElement | null;
  const tituloHorarios = document.getElementById("calendario-titulo-horarios");
  const listaHorarios = document.getElementById("calendario-lista-horarios");
  const resumoSelecao = document.getElementById("agendamento-resumo");
  const notaModalidade = document.getElementById("agendamento-nota-modalidade");
  const resumoErros = document.getElementById("form-resumo-erros");

  const inputNome = document.getElementById("campo-nome") as HTMLInputElement | null;
  const inputWhatsApp = document.getElementById("campo-whatsapp") as HTMLInputElement | null;
  const inputMotivo = document.getElementById("campo-motivo") as HTMLTextAreaElement | null;
  const inputAutorizacao = document.getElementById("campo-autorizacao") as HTMLInputElement | null;
  const inputHoneypot = document.getElementById("campo-website") as HTMLInputElement | null;

  if (
    !campoDia ||
    !campoHorario ||
    !campoModalidade ||
    !tituloHorarios ||
    !listaHorarios ||
    !resumoSelecao ||
    !notaModalidade ||
    !inputNome ||
    !inputWhatsApp ||
    !inputMotivo ||
    !inputAutorizacao
  ) {
    return;
  }

  let diaAtual = Number(campoDia.value);
  let horarioAtual = campoHorario.value;
  let modalidadeAtual: "presencial" | "online" =
    campoModalidade.value === "online" ? "online" : "presencial";

  const atualizarResumo = () => {
    campoDia.value = String(diaAtual);
    campoHorario.value = horarioAtual;
    tituloHorarios.textContent = formatarTituloHorarios(diaAtual, mesMinusculo);
    resumoSelecao.textContent = formatarResumoSelecao(diaAtual, mesMinusculo, horarioAtual);
  };

  const renderizarHorarios = (horarios: string[]) => {
    listaHorarios.innerHTML = "";
    horarios.forEach((h, indice) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "horario-pilula";
      botao.dataset.horario = h;
      botao.setAttribute("aria-pressed", indice === 0 ? "true" : "false");
      botao.textContent = h;
      listaHorarios.appendChild(botao);
    });
    horarioAtual = horarios[0] ?? horarioAtual;
    atualizarResumo();
  };

  // Delegação de clique nos dias selecionáveis
  calendario.addEventListener("click", (evento) => {
    const alvo = evento.target instanceof Element ? evento.target : null;

    const botaoDia = alvo?.closest<HTMLButtonElement>("button[data-dia]");
    if (botaoDia) {
      const novoDia = Number(botaoDia.dataset.dia);
      const encontrado = diasDisponiveis.find((d) => d.dia === novoDia);
      if (!encontrado) return;

      const todosDias = calendario.querySelectorAll<HTMLButtonElement>("button[data-dia]");
      for (const btn of todosDias) {
        btn.setAttribute("aria-pressed", btn === botaoDia ? "true" : "false");
      }

      diaAtual = novoDia;
      renderizarHorarios(encontrado.horarios);
      return;
    }

    const botaoHorario = alvo?.closest<HTMLButtonElement>("button[data-horario]");
    if (botaoHorario && botaoHorario.dataset.horario) {
      const todosHorarios =
        listaHorarios.querySelectorAll<HTMLButtonElement>("button[data-horario]");
      for (const btn of todosHorarios) {
        btn.setAttribute("aria-pressed", btn === botaoHorario ? "true" : "false");
      }
      horarioAtual = botaoHorario.dataset.horario;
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

  // Preenchimento opcional ao tocar no modo demonstração (apenas em clique intencional)
  const preencherAoTocar = form.dataset.preencherAoTocar === "true";
  if (preencherAoTocar) {
    for (const campo of [inputNome, inputWhatsApp, inputMotivo]) {
      campo.addEventListener("click", () => {
        const valorDemo = campo.dataset.demoValor;
        if (valorDemo && campo.value.trim() === "" && !campo.hasAttribute("aria-invalid")) {
          campo.value = valorDemo;
          campo.select();
        }
      });
    }
  }

  // Validação acessível e envio via adaptador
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
    const whatsappE164 = form.dataset.whatsappE164 || null;
    const rotaConfirmacao = form.dataset.rotaConfirmacao || "/confirmacao";

    const adaptador = escolherAdaptadorAgendamento(
      { demonstracao },
      { whatsappE164 },
      rotaConfirmacao
    );

    const resultado = await adaptador.enviar({
      dia: diaAtual,
      mesMinusculo,
      horario: horarioAtual,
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
