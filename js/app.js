"use strict";

/* Automação de Atendimentos — modo demo (HTML/CSS/JS puro + localStorage)
   Nenhum dado sai do navegador. As conversas iniciais são exemplos fictícios. */

const CHAVE = "automacao-atendimentos-v1";
const MENU =
  "Olá! Eu sou o assistente automático. Como posso ajudar?\n" +
  "1) Preços e planos\n" +
  "2) Horário de funcionamento\n" +
  "3) Agendar um horário\n" +
  "4) Endereço e localização\n" +
  "5) Formas de pagamento\n" +
  "6) Falar com um humano\n\n" +
  "Digite o número da opção ou escreva sua dúvida (ex.: “qual o preço?”).";

const OPCOES_MENU = [
  { rotulo: "1 · Preços", texto: "1" },
  { rotulo: "2 · Horários", texto: "2" },
  { rotulo: "3 · Agendar", texto: "3" },
  { rotulo: "4 · Endereço", texto: "4" },
  { rotulo: "5 · Pagamento", texto: "5" },
  { rotulo: "6 · Falar com humano", texto: "6" },
];

const FLUXOS = [
  ["Menu inicial", "oi / menu / 0"],
  ["Preços e planos", "1 · preço, valor"],
  ["Horários", "2 · horário, aberto"],
  ["Agendamento", "3 · agendar, marcar"],
  ["Endereço", "4 · onde fica"],
  ["Pagamento", "5 · pix, cartão"],
  ["Transbordo p/ humano", "6 · humano, atendente"],
  ["Encerramento", "obrigado, resolvido"],
];

const NOMES_DEMO = ["Mariana Costa", "João Pedro Almeida", "Fernanda Lima", "Carlos Eduardo Rocha",
  "Beatriz Santos", "Rafael Oliveira", "Juliana Ferreira", "Lucas Martins"];

const $ = (id) => document.getElementById(id);
const agora = () => Date.now();
const minutosAtras = (m) => agora() - m * 60 * 1000;
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);

function msg(autor, texto, em) {
  return { id: uid(), autor, texto, em: em || agora() };
}

function conversaDemo(nome, assunto, prioridade, status, criadoMin, mensagens, extra) {
  const c = Object.assign({
    id: uid(), nome, assunto, prioridade, status,
    resolvidoPor: status === "resolvido" ? "bot" : null,
    criadoEm: minutosAtras(criadoMin),
    atualizadoEm: minutosAtras(Math.max(1, criadoMin - 4)),
    naoEntendeu: 0, aguardandoAgendamento: false,
    tempoRespostaSeg: 3 + Math.floor(Math.random() * 5),
    mensagens,
  }, extra || {});
  return c;
}

function estadoInicial() {
  const conversas = [
    conversaDemo("Mariana Costa", "Dúvida sobre preços", "media", "bot", 25, [
      msg("bot", MENU, minutosAtras(25)),
      msg("cliente", "Qual o preço do plano mensal?", minutosAtras(24)),
      msg("bot", "Nossos planos (valores de exemplo da demo):\n• Básico: R$ 49,90/mês\n• Profissional: R$ 99,90/mês\n• Empresarial: R$ 199,90/mês\n\nQuer agendar uma demonstração? Digite 3. Se já resolveu, digite “obrigado”.", minutosAtras(24)),
    ]),
    conversaDemo("João Pedro Almeida", "Problema urgente no acesso", "alta", "fila", 40, [
      msg("bot", MENU, minutosAtras(40)),
      msg("cliente", "Estou sem acesso e é urgente, preciso de um humano", minutosAtras(38)),
      msg("bot", "Entendi a urgência. Coloquei você na fila com prioridade ALTA. Um atendente assume em instantes — você pode acompanhar o status na lista de conversas.", minutosAtras(38)),
      msg("sistema", "Transbordo para humano · prioridade alta", minutosAtras(38)),
    ]),
    conversaDemo("Fernanda Lima", "Agendamento de demonstração", "media", "humano", 70, [
      msg("bot", MENU, minutosAtras(70)),
      msg("cliente", "Quero agendar para amanhã de manhã", minutosAtras(68)),
      msg("bot", "Perfeito! Anotei seu pedido de agendamento para: “amanhã de manhã”. Nossa equipe confirma o horário exato por aqui.", minutosAtras(68)),
      msg("sistema", "Atendente assumiu a conversa", minutosAtras(60)),
      msg("humano", "Oi, Fernanda! Aqui é o atendimento humano. Consigo amanhã às 10h — funciona para você?", minutosAtras(59)),
    ]),
    conversaDemo("Carlos Eduardo Rocha", "Horário de funcionamento", "baixa", "resolvido", 150, [
      msg("bot", MENU, minutosAtras(150)),
      msg("cliente", "2", minutosAtras(149)),
      msg("bot", "Funcionamos de segunda a sexta, das 8h às 18h, e sábado das 8h às 12h. (Horários de exemplo da demo.)", minutosAtras(149)),
      msg("cliente", "Obrigado, era isso!", minutosAtras(148)),
      msg("bot", "Por nada! Atendimento encerrado pelo bot. Se precisar, é só chamar. 👋", minutosAtras(148)),
      msg("sistema", "Resolvido pelo bot", minutosAtras(148)),
    ]),
    conversaDemo("Beatriz Santos", "Forma de pagamento", "baixa", "fila", 18, [
      msg("bot", MENU, minutosAtras(18)),
      msg("cliente", "Vocês aceitam pagamento parcelado no cartão da empresa?", minutosAtras(17)),
      msg("bot", "Essa eu prefiro confirmar com um atendente para não te passar informação errada. Você entrou na fila de atendimento humano.", minutosAtras(17)),
      msg("sistema", "Transbordo para humano · prioridade baixa", minutosAtras(17)),
    ]),
    conversaDemo("Rafael Oliveira", "Novo atendimento", "media", "bot", 5, [
      msg("bot", MENU, minutosAtras(5)),
    ]),
  ];

  return {
    conversas,
    selecionadaId: conversas[0].id,
    contadorNovos: 0,
    templates: [
      { id: uid(), titulo: "Saudação", texto: "Olá! Aqui é o atendimento humano. Como posso te ajudar?" },
      { id: uid(), titulo: "Aguardando retorno", texto: "Estou verificando isso para você e já retorno por aqui, tudo bem?" },
      { id: uid(), titulo: "Confirmar agendamento", texto: "Seu agendamento foi confirmado. Qualquer imprevisto, é só avisar por aqui." },
      { id: uid(), titulo: "Encerramento", texto: "Fico feliz em ajudar! Se precisar de mais alguma coisa, é só chamar. Obrigado pelo contato." },
    ],
  };
}

let estado = carregar();
let filtroAtual = "todas";

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const dados = JSON.parse(bruto);
      if (dados && Array.isArray(dados.conversas) && Array.isArray(dados.templates)) return dados;
    }
  } catch (e) { /* localStorage indisponível: segue com a demo em memória */ }
  return estadoInicial();
}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* demo em memória */ }
}

function selecionada() {
  return estado.conversas.find((c) => c.id === estado.selecionadaId) || null;
}

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (ch) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

function normalizar(texto) {
  return String(texto).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function formatarHora(ts) {
  return new Date(ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function rotuloStatus(status) {
  return { bot: "Com o bot", fila: "Na fila", humano: "Com humano", resolvido: "Resolvido" }[status] || status;
}

let toastTimer = null;
function toast(texto) {
  const el = $("toast");
  el.textContent = texto;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

/* ---------- Cérebro do chatbot ---------- */

function transbordar(conversa, prioridade, motivo) {
  conversa.status = "fila";
  if (prioridade) conversa.prioridade = prioridade;
  conversa.mensagens.push(msg("sistema",
    "Transbordo para humano · prioridade " + conversa.prioridade + (motivo ? " · " + motivo : "")));
}

function resolver(conversa, por) {
  conversa.status = "resolvido";
  conversa.resolvidoPor = por;
  conversa.aguardandoAgendamento = false;
  conversa.mensagens.push(msg("sistema", por === "bot" ? "Resolvido pelo bot" : "Resolvido por humano"));
}

function respostaDoBot(conversa, textoCliente) {
  const t = normalizar(textoCliente);

  if (conversa.aguardandoAgendamento) {
    conversa.aguardandoAgendamento = false;
    return "Perfeito! Anotei seu pedido de agendamento para: “" + textoCliente.trim() +
      "”. Nossa equipe confirma o horário exato por aqui.\n\nSe precisar de outra coisa, digite “menu”. Se já resolveu, digite “obrigado”.";
  }

  const urgente = /\b(urgente|urgencia|emergencia|reclamacao|parou|sem acesso|nao consigo acessar)\b/.test(t);
  if (urgente) {
    transbordar(conversa, "alta", "urgência detectada");
    return "Entendi a urgência. Coloquei você na fila com prioridade ALTA. Um atendente assume em instantes — você pode acompanhar o status na lista de conversas.";
  }

  if (t === "6" || /\b(humano|atendente|pessoa de verdade|falar com alguem)\b/.test(t)) {
    transbordar(conversa, null, "pedido do cliente");
    return "Claro! Você entrou na fila de atendimento humano (prioridade " + conversa.prioridade +
      "). Enquanto isso, pode me adiantar o assunto por aqui.";
  }

  if (t === "1" || /\b(preco|precos|valor|valores|plano|planos|custa|mensalidade)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    return "Nossos planos (valores de exemplo da demo):\n• Básico: R$ 49,90/mês\n• Profissional: R$ 99,90/mês\n• Empresarial: R$ 199,90/mês\n\nQuer agendar uma demonstração? Digite 3. Formas de pagamento: digite 5.";
  }
  if (t === "2" || /\b(horario|horarios|funcionamento|aberto|abre|fecha|expediente)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    return "Funcionamos de segunda a sexta, das 8h às 18h, e sábado das 8h às 12h. (Horários de exemplo da demo.)\n\nQuer agendar um horário? Digite 3.";
  }
  if (t === "3" || /\b(agendar|agendamento|marcar|remarcar|demonstracao|visita)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    conversa.aguardandoAgendamento = true;
    return "Vamos agendar! 📅 Me diga o dia e o período que prefere (ex.: “amanhã de manhã” ou “sexta às 14h”).";
  }
  if (t === "4" || /\b(endereco|onde fica|localizacao|local|mapa)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    return "Estamos na Av. Exemplo, 1000 — Centro (endereço fictício da demo), com estacionamento no local.\n\nPrecisa de mais alguma coisa? Digite “menu”.";
  }
  if (t === "5" || /\b(pagamento|pagar|pix|cartao|boleto|parcelado|parcela)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    return "Aceitamos Pix, cartão de crédito/débito e boleto. (Informação de exemplo da demo.)\n\nQuer ver os preços? Digite 1.";
  }
  if (/\b(obrigado|obrigada|valeu|era isso|resolvido|resolveu|so isso)\b/.test(t)) {
    resolver(conversa, "bot");
    return "Por nada! Atendimento encerrado pelo bot. Se precisar, é só chamar. 👋";
  }
  if (t === "0" || /\b(menu|inicio|voltar|opcoes)\b/.test(t) || /^(oi|ola|bom dia|boa tarde|boa noite)\b/.test(t)) {
    conversa.naoEntendeu = 0;
    return MENU;
  }

  conversa.naoEntendeu += 1;
  if (conversa.naoEntendeu >= 2) {
    transbordar(conversa, null, "bot não entendeu 2 vezes");
    return "Não consegui entender sua dúvida, então te coloquei na fila para um atendente humano te ajudar melhor. Obrigado pela paciência!";
  }
  return "Hmm, não entendi. Você pode digitar o número de uma opção ou usar palavras como “preço”, “horário”, “agendar” ou “humano”.\n\n" + MENU;
}

/* ---------- Ações ---------- */

function enviarComoCliente(texto) {
  const conversa = selecionada();
  const limpo = String(texto || "").trim();
  if (!conversa || !limpo) return;

  if (conversa.status === "resolvido") {
    conversa.status = "bot";
    conversa.resolvidoPor = null;
    conversa.mensagens.push(msg("sistema", "Conversa reaberta pelo cliente"));
  }
  conversa.mensagens.push(msg("cliente", limpo));
  conversa.atualizadoEm = agora();
  salvar(); renderizar();

  if (conversa.status === "humano" || conversa.status === "fila") {
    toast(conversa.status === "fila"
      ? "Mensagem registrada — a conversa segue na fila aguardando humano."
      : "Mensagem registrada para o atendente humano.");
    return;
  }

  // Resposta automática com um pequeno atraso, como num chat real.
  const inicio = agora();
  setTimeout(() => {
    const resposta = respostaDoBot(conversa, limpo);
    conversa.mensagens.push(msg("bot", resposta));
    conversa.atualizadoEm = agora();
    conversa.tempoRespostaSeg = Math.max(1, Math.round((agora() - inicio) / 1000));
    salvar(); renderizar();
  }, 650);
}

function assumirComoHumano(conversa) {
  if (conversa.status !== "humano") {
    conversa.status = "humano";
    conversa.resolvidoPor = null;
    conversa.mensagens.push(msg("sistema", "Atendente assumiu a conversa"));
  }
}

function novaConversa() {
  estado.contadorNovos += 1;
  const nome = NOMES_DEMO[(estado.contadorNovos + 5) % NOMES_DEMO.length];
  const conversa = {
    id: uid(), nome, assunto: "Novo atendimento", prioridade: "media", status: "bot",
    resolvidoPor: null, criadoEm: agora(), atualizadoEm: agora(),
    naoEntendeu: 0, aguardandoAgendamento: false, tempoRespostaSeg: null,
    mensagens: [msg("bot", MENU)],
  };
  estado.conversas.unshift(conversa);
  estado.selecionadaId = conversa.id;
  salvar(); renderizar();
  mostrarView("chat");
  toast("Nova conversa criada — o bot já enviou o menu. Teste digitando “preço” ou tocando numa opção.");
  $("inputMensagem").focus();
}

/* ---------- Renderização ---------- */

function pesoPrioridade(p) { return { alta: 0, media: 1, baixa: 2 }[p] ?? 1; }

function conversasOrdenadas() {
  const busca = normalizar($("busca").value);
  return estado.conversas
    .filter((c) => filtroAtual === "todas" || c.status === filtroAtual)
    .filter((c) => !busca || normalizar(c.nome + " " + c.assunto).includes(busca))
    .slice()
    .sort((a, b) => {
      const filaA = a.status === "fila" ? 0 : a.status === "resolvido" ? 2 : 1;
      const filaB = b.status === "fila" ? 0 : b.status === "resolvido" ? 2 : 1;
      if (filaA !== filaB) return filaA - filaB;
      if (a.status === "fila" && b.status === "fila") {
        const p = pesoPrioridade(a.prioridade) - pesoPrioridade(b.prioridade);
        if (p !== 0) return p;
        return a.criadoEm - b.criadoEm; // quem espera há mais tempo, primeiro
      }
      return b.atualizadoEm - a.atualizadoEm;
    });
}

function renderizarMetricas() {
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const deHoje = estado.conversas.filter((c) => c.criadoEm >= hoje.getTime()).length;
  const naFila = estado.conversas.filter((c) => c.status === "fila").length;
  const tempos = estado.conversas.map((c) => c.tempoRespostaSeg).filter((v) => typeof v === "number");
  const media = tempos.length ? Math.round(tempos.reduce((s, v) => s + v, 0) / tempos.length) : null;
  const bot = estado.conversas.filter((c) => c.status === "resolvido" && c.resolvidoPor === "bot").length;
  const humano = estado.conversas.filter((c) => c.status === "resolvido" && c.resolvidoPor === "humano").length;
  const totalResolvido = bot + humano;

  $("mHoje").textContent = deHoje;
  $("mFila").textContent = naFila;
  $("mTempo").textContent = media === null ? "—" : media + "s";
  $("mBot").textContent = bot;
  $("mHumano").textContent = humano;
  $("mBotPct").textContent = (totalResolvido ? Math.round((bot / totalResolvido) * 100) : 0) + "% do total resolvido";
  $("mHumanoPct").textContent = (totalResolvido ? Math.round((humano / totalResolvido) * 100) : 0) + "% do total resolvido";
}

function renderizarLista() {
  const lista = conversasOrdenadas();
  $("contadorConversas").textContent = estado.conversas.length;
  $("listaVazia").hidden = lista.length > 0;
  $("listaConversas").innerHTML = lista.map((c) => {
    const ultima = c.mensagens[c.mensagens.length - 1];
    const espera = c.status === "fila"
      ? " · aguardando há " + Math.max(1, Math.round((agora() - c.criadoEm) / 60000)) + " min" : "";
    return `<li><button type="button" class="conversation${c.id === estado.selecionadaId ? " selected" : ""}" data-id="${c.id}">
      <span class="conv-top"><span class="conv-name">${escapar(c.nome)}</span>
      <span class="conv-time">${formatarHora(c.atualizadoEm)}</span></span>
      <span class="conv-preview">${escapar(c.assunto)}${espera}</span>
      <span class="conv-preview">${ultima ? escapar(ultima.texto.split("\n")[0]) : ""}</span>
      <span class="conv-tags">
        <span class="tag ${c.status}">${rotuloStatus(c.status)}</span>
        <span class="tag ${c.prioridade}">Prioridade ${c.prioridade}</span>
      </span>
    </button></li>`;
  }).join("");

  $("listaConversas").querySelectorAll(".conversation").forEach((botao) => {
    botao.addEventListener("click", () => {
      estado.selecionadaId = botao.dataset.id;
      salvar(); renderizar(); mostrarView("chat");
    });
  });
}

function renderizarChat() {
  const conversa = selecionada();
  $("chatVazio").hidden = Boolean(conversa);
  $("chatArea").hidden = !conversa;
  if (!conversa) return;

  $("chatAvatar").textContent = conversa.nome.charAt(0).toUpperCase();
  $("chatNome").textContent = conversa.nome;
  $("chatMeta").textContent = conversa.assunto + " · " + rotuloStatus(conversa.status) +
    " · desde " + formatarHora(conversa.criadoEm);
  $("selPrioridade").value = conversa.prioridade;
  $("btnAssumir").disabled = conversa.status === "humano";
  $("btnResolver").textContent = conversa.status === "resolvido" ? "Reabrir conversa" : "Marcar resolvido";

  const nomes = { cliente: conversa.nome, bot: "Bot", humano: "Atendente", sistema: "Sistema" };
  $("mensagens").innerHTML = conversa.mensagens.map((m) =>
    `<div class="msg ${m.autor}">${escapar(m.texto)}<small>${nomes[m.autor] || m.autor} · ${formatarHora(m.em)}</small></div>`
  ).join("");
  $("mensagens").scrollTop = $("mensagens").scrollHeight;

  $("menuOpcoes").innerHTML = conversa.status === "bot"
    ? OPCOES_MENU.map((o) => `<button type="button" data-texto="${o.texto}">${o.rotulo}</button>`).join("")
    : "";
  $("menuOpcoes").querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => enviarComoCliente(b.dataset.texto)));
}

function renderizarAutomacoes() {
  $("listaFluxos").innerHTML = FLUXOS.map(([nome, gatilho]) =>
    `<li><span>${escapar(nome)}</span><code>${escapar(gatilho)}</code></li>`).join("");

  $("respostasRapidas").innerHTML = estado.templates.map((t) =>
    `<div class="template" role="button" tabindex="0" data-id="${t.id}" title="Enviar como atendente">
       <strong>${escapar(t.titulo)}</strong><span>${escapar(t.texto)}</span>
     </div>`).join("") || '<p class="empty">Nenhum modelo. Adicione um abaixo.</p>';

  $("respostasRapidas").querySelectorAll(".template").forEach((el) => {
    const enviar = () => {
      const conversa = selecionada();
      const template = estado.templates.find((t) => t.id === el.dataset.id);
      if (!conversa) { toast("Selecione uma conversa primeiro."); return; }
      if (!template) return;
      assumirComoHumano(conversa);
      conversa.mensagens.push(msg("humano", template.texto));
      conversa.atualizadoEm = agora();
      salvar(); renderizar(); mostrarView("chat");
      toast("Resposta rápida enviada como atendente.");
    };
    el.addEventListener("click", enviar);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enviar(); } });
  });
}

function renderizar() {
  renderizarMetricas();
  renderizarLista();
  renderizarChat();
  renderizarAutomacoes();
}

function mostrarView(view) {
  document.querySelector(".layout").dataset.view = view;
  document.querySelectorAll(".mobile-tabs .tab").forEach((tab) =>
    tab.classList.toggle("active", tab.dataset.view === view));
}

/* ---------- Eventos ---------- */

$("btnNovaConversa").addEventListener("click", novaConversa);
$("btnNovaConversa2").addEventListener("click", novaConversa);
$("btnReset").addEventListener("click", () => {
  estado = estadoInicial();
  filtroAtual = "todas";
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.filtro === "todas"));
  salvar(); renderizar(); mostrarView("conversas");
  toast("Demo restaurada com as conversas de exemplo.");
});

$("busca").addEventListener("input", renderizarLista);
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    filtroAtual = chip.dataset.filtro;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    renderizarLista();
  });
});

document.querySelectorAll(".mobile-tabs .tab").forEach((tab) =>
  tab.addEventListener("click", () => mostrarView(tab.dataset.view)));

$("formMensagem").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("inputMensagem");
  enviarComoCliente(input.value);
  input.value = "";
  input.focus();
});

$("selPrioridade").addEventListener("change", (e) => {
  const conversa = selecionada();
  if (!conversa) return;
  conversa.prioridade = e.target.value;
  conversa.atualizadoEm = agora();
  salvar(); renderizar();
  toast("Prioridade alterada para " + conversa.prioridade + " — a fila foi reordenada.");
});

$("btnAssumir").addEventListener("click", () => {
  const conversa = selecionada();
  if (!conversa) return;
  assumirComoHumano(conversa);
  conversa.atualizadoEm = agora();
  salvar(); renderizar();
  toast("Você assumiu a conversa. Use as respostas rápidas para responder como atendente.");
});

$("btnResolver").addEventListener("click", () => {
  const conversa = selecionada();
  if (!conversa) return;
  if (conversa.status === "resolvido") {
    conversa.status = "bot";
    conversa.resolvidoPor = null;
    conversa.mensagens.push(msg("sistema", "Conversa reaberta"));
    toast("Conversa reaberta com o bot.");
  } else {
    resolver(conversa, conversa.status === "bot" ? "bot" : "humano");
    toast("Conversa marcada como resolvida.");
  }
  conversa.atualizadoEm = agora();
  salvar(); renderizar();
});

$("formTemplate").addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = $("novoTemplateTitulo").value.trim();
  const texto = $("novoTemplateTexto").value.trim();
  if (!titulo || !texto) { toast("Preencha título e texto do modelo."); return; }
  estado.templates.push({ id: uid(), titulo, texto });
  $("novoTemplateTitulo").value = "";
  $("novoTemplateTexto").value = "";
  salvar(); renderizarAutomacoes();
  toast("Modelo de resposta rápida adicionado.");
});

mostrarView("conversas");
renderizar();
